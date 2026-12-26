/* Rules with no DOM: parsing the bank, judging answers, dealing prompts, scoring. */
const Engine = (() => {
  const POINTS = [20, 40, 60, 80, 100];
  const SET = 7;
  const MAX = SET * 100;
  const COATS = [
    { id: 'horse', name: 'Horse', at: 100 },
    { id: 'donkey', name: 'Donkey', at: 200 },
    { id: 'zorse', name: 'Zorse', at: 300 },
    { id: 'zebra', name: 'Zebra', at: 450 },
    { id: 'golden', name: 'Golden zebra', at: 600 },
  ];
  const EPOCH = Date.UTC(2026, 11, 24); // day 1
  const GENERIC = /\s(nerves?|arter(y|ies)|veins?|muscles?|bones?|disease|syndrome|virus|sinus|cartilages?|ligaments?|cells?|signs?|tests?|fractures?|hernias?|glands?|shock|joints?|lesions?|stones?)$/;
  // Nouns players repeat after the name, as in "Apgar score". Dropped only when the full guess matches nothing.
  const TAIL = /\s(aphasias?|lymphomas?|cardiomyopathy|dementia|strokes?|infarcts?|tracts?|arteritis|vasculitis|granulomatosis|macroglobulinaemia|macroglobulinemia|glomerulonephritis|anaemia|anemia|leukaemia|leukemia|scores?|scales?|index|criteria|scans?|reflex(es)?|jerks?|points?|positions?|agar|stains?|medium|incisions?|knots?|sutures?|law|deformity)$/;
  const KIND = /(nerve|arter|vein|muscle|bone)/;
  const kind = s => (/aorta$/.test(s) ? 'arter' : (s.match(KIND) || [])[1]);
  const ROMAN = { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7, viii: 8, ix: 9, x: 10, xi: 11, xii: 12, xiii: 13 };
  // Prompts reworded since launch, so saved progress still finds them.
  const RENAMED = {
    "Name a type of stroke or stroke syndrome": "Name a type, syndrome or cause of stroke",
    "Name a class of antiarrhythmic, or a drug in one": "Name an antiarrhythmic drug or class",
    "Name a drug that commonly causes gynaecomastia": "Name a drug that can cause gynaecomastia",
    "Name an organism that commonly causes meningitis": "Name an organism that can cause meningitis",
    "Name a tumour or gland involved in the MEN syndromes": "Name a tumour seen in the MEN syndromes",
    "Name a cancer that commonly spreads to bone": "Name a cancer that can spread to bone",
    "Name an eponymous fracture": "Name a fracture with its own name",
    "Name a drug used in rheumatoid arthritis": "Name a drug used to treat rheumatoid arthritis",
    "Name a named abdominal sign or point": "Name an abdominal examination sign or point",
    "Name a primary skin lesion": "Name a word for a skin lesion",
  };

  // strip = false keeps words like "nerve", for prompts where "femoral" alone could be three things.
  function words(s, strip = true) {
    let t = String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
      .replace(/['’`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
      .replace(/\b(factor|type|class|mobitz|angiotensin|nerve|cn|polymerase) (x?i{1,3}|i?[vx]|vi{1,3}|xi{0,3})\b/g, (m, w, n) => (ROMAN[n] ? `${w} ${ROMAN[n]}` : m))
      .replace(/ and /g, ' ').replace(/^(the|an?) (?=\S{2})/, '').replace(/^vitamin (?=\S)/, '');
    if (strip) for (let cut; (cut = t.replace(GENERIC, '')) !== t;) t = cut;
    return t.replace(/ae|oe/g, 'e').replace(/our\b/g, 'or');
  }
  const norm = (s, strip) => words(s, strip).replace(/ /g, '');
  const singular = t => (t.length > 4 && /[^s]s$/.test(t) ? t.replace(/ies$/, 'ys').slice(0, -1) : t);

  const keysFor = names => [...new Set(names.flatMap(n => [norm(n, false), norm(n)]))];
  // "Staphylococcus aureus" can be typed "S. aureus".
  const GENERA = /^(staphylococcus|streptococcus|neisseria|haemophilus|campylobacter|pseudomonas|bacillus|enterococcus|listeria|chlamydia|taenia|klebsiella|clostridium|clostridioides|legionella|helicobacter|salmonella|bordetella|treponema|corynebacterium|moraxella|vibrio|yersinia|proteus|trichomonas|mycobacterium|cryptococcus|borrelia|entamoeba|giardia|ascaris|schistosoma|mycoplasma|acinetobacter|serratia|plasmodium) ([a-z]{4,})$/i;
  const initials = names => names.map(n => n.match(GENERA)).filter(Boolean).map(m => `${m[1][0]} ${m[2]}`);

  function parse(text, aliases = '') {
    const extra = new Map(aliases.trim().split('\n').filter(Boolean).map(l => {
      const [name, list] = l.split(/=(.*)/);
      return [norm(name, false), list.split(';').map(x => x.trim())];
    }));
    return text.trim().split(/\n\s*\n/).map(block => {
      const [head, ...lines] = block.split('\n');
      const [topic, prompt] = head.split(' | ');
      const vague = new Set();
      const answers = lines.flatMap((line, tier) => {
        if (line[0] === '?') { line.slice(1).split(';').forEach(v => vague.add(norm(v, false))); return []; }
        return line.trim() === '-' ? [] : line.split(';').map(a => {
          const names = a.split('=').map(n => n.trim());
          return { name: names[0], id: norm(names[0], false), tier, names };
        });
      });
      const own = new Map();
      for (const a of answers) { a.keys = keysFor(a.names); for (const k of a.keys) own.set(k, (own.get(k) || 0) + 1); }
      // A short form shared by two answers identifies neither.
      for (const a of answers) a.keys = a.keys.filter(k => own.get(k) === 1 || (vague.add(k), false));
      // Shared aliases and initials never override a prompt's own answers.
      const wanted = answers.map(a => {
        const more = [...a.names.flatMap(n => extra.get(norm(n, false)) || []), ...initials(a.names)];
        return keysFor(more).filter(k => !own.has(k) && !vague.has(k));
      });
      const count = new Map();
      for (const ks of wanted) for (const k of ks) count.set(k, (count.get(k) || 0) + 1);
      answers.forEach((a, i) => {
        for (const k of wanted[i]) if (count.get(k) === 1) a.keys.push(k); else vague.add(k);
        a.spoken = a.keys.map(k => [k, words([...a.names, ...a.names.flatMap(n => extra.get(norm(n, false)) || [])].find(n => norm(n, false) === k || norm(n) === k) || k, false)]);
      });
      return { id: norm(prompt), topic, prompt, answers, vague, kind: kind(prompt.toLowerCase()) };
    });
  }

  // Edit distance where swapping two neighbouring letters counts once.
  function distance(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 0; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      const c = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }
  const slack = n => (n < 5 ? 0 : n < 12 ? 1 : 2);
  const single = t => t.replace(/(.)\1/g, '$1');
  // Words that change the meaning. A guess holding one the answer lacks is a different thing, not a typo.
  const TELL = /^(internal|external|anterior|posterior|superior|inferior|medial|lateral|major|minor|alpha|beta|gamma|delta|wave|segment|interval|primary|secondary|tertiary|total|left|right|upper|lower|abductor|adductor|[a-z])$/;
  const prefixes = s => s.split(' ').map(w => (/^hypo/.test(w) ? 'o' : /^hyper/.test(w) ? 'r' : '')).join('');
  const differs = (said, key) => {
    const have = key.split(' ');
    return prefixes(said) !== prefixes(key) || said.split(' ').some(w => (w.length < 4 || TELL.test(w)) && !have.includes(w));
  };
  // Real terms one or two letters away from an answer. Never treated as typos of it.
  const DECOYS = new Set(`pirprofen carprofen ampiroxicam meclofenoxate nalorphine bambuterol delorazepam meclonazepam clonazolam haloxazolam
    metizolam cinazepam ravuconazole flutrimazole tebuconazole cefbuperazone lenampicillin tulathromycin enrofloxacin clinafloxacin rifamycin
    nimustine semustine pirarubicin aldoxorubicin sapacitabine tromantadine valomaciclovir taribavirin ciglitazone rivoglitazone tenivastatin
    ibutamide niguldipine elgodipine phenindamine temelastine conatumumab robatumumab namilumab dalotuzumab spartalizumab amatuximab glumetinib
    bozitinib macroglia endomorphin glutamine aspartame glucosidase nucleotidase erythropoiesis gastric secretion malonicacid maleicacid
    onychocryptosis anonychia nailbiting venography renography trypsinogen hyperkalemia hypokalemia hypercalcemia hypocalcemia hypernatremia
    hyponatremia macrocyte microcyte siderocyte androstenediol pyruvatedecarboxylase deoxycortisone`.split(/\s+/));

  // "Breast cancer" is "breast" only where the prompt is about cancer.
  const forms = (input, question) => {
    const out = [];
    for (let t = String(input).toLowerCase().trim().replace(/[.!?]+$/, ''), i = 0; i < 3; i++) {
      out.push(t);
      const cut = t.replace(TAIL, '').replace(/ cancer/.test(question.prompt) ? /\s(cancers?|carcinoma)$/ : /$^/, '');
      if (cut === t) break;
      t = cut;
    }
    return out;
  };
  // known: every key in the bank. A real term from another prompt is never treated as a typo.
  function judge(question, input, known) {
    const full = norm(input, false), raw = norm(input), one = singular(raw);
    if (!raw) return null;
    const exact = t => question.answers.find(a => a.keys.includes(t)) || question.answers.find(a => a.keys.some(k => singular(k) === singular(t)));
    const direct = question.answers.find(a => a.keys.includes(full));
    if (direct) return direct;
    // "Renal vein" must not pass as the renal artery.
    const said = raw !== full && kind(String(input).toLowerCase());
    if (said && question.kind && said !== question.kind) return null;
    if ([full, raw, one].some(t => question.vague.has(t))) return null;
    for (const f of forms(input, question)) {
      const n = norm(f);
      if (question.vague.has(n)) return null;
      const a = exact(norm(f, false)) || exact(n);
      if (a) return a;
    }
    if (/\d/.test(raw) || DECOYS.has(raw) || DECOYS.has(one) || (known && (known.has(raw) || known.has(one)))) return null;
    for (const f of forms(input, question)) {
      const { best, tie, over } = nearest(question, f);
      if (best && !tie && over <= 0) return best;
    }
    return null;
  }
  function nearest(question, input) {
    const raw = norm(input), said = words(input, false);
    let best = null, low = Infinity, tie = false, over = Infinity;
    for (const a of question.answers) for (const [k, spoken] of a.spoken || a.keys.map(k => [k, k])) {
      if (/\d/.test(k) || Math.abs(k.length - raw.length) > 3 || differs(said, spoken)) continue;
      const n = Math.min(distance(raw, k), distance(single(raw), single(k))), o = n - slack(Math.min(k.length, raw.length));
      if (o > 1) continue;
      if (n < low) { low = n; best = a; tie = false; over = o; }
      else if (n === low && a !== best) tie = true;
    }
    return { best, tie, over };
  }
  // Why a guess failed: 'vague', 'other' (a term the game knows, on another list), 'close' or 'no'.
  function why(question, input, known) {
    const raw = norm(input);
    if ([norm(input, false), raw, singular(raw), ...forms(input, question).map(f => norm(f))].some(t => question.vague.has(t))) return 'vague';
    if (known.has(raw) || known.has(singular(raw)) || DECOYS.has(raw)) return 'other';
    return raw.length > 5 && !/\d/.test(raw) && nearest(question, input).best ? 'close' : 'no';
  }
  const knownKeys = bank => new Set(bank.flatMap(q => q.answers.flatMap(a => a.keys.flatMap(k => [k, singular(k)]))));

  function rng(seed) {
    return () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(list, rand) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const dayNumber = now => Math.floor((now - EPOCH) / 864e5) + 1;
  const dayDate = n => new Date(EPOCH + (n - 1) * 864e5);

  // The bank splits in two by topic. Everything outside these topics is medicine.
  const PHARMACY = ['Heart and blood medicines', 'Brain and pain medicines', 'Infection medicines', 'Hormone, gut and lung medicines', 'Cancer and immune medicines', 'Safety and practice'];
  const TRACKS = [{ id: 'all', name: 'Combined', key: '' }, { id: 'medicine', name: 'Medicine', key: 'm' }, { id: 'pharmacy', name: 'Pharmacy', key: 'p' }];
  const trackOf = q => (PHARMACY.includes(q.topic) ? 'pharmacy' : 'medicine');
  const inTrack = (bank, track) => (track === 'all' ? bank : bank.filter(q => trackOf(q) === track));

  // Which prompts the daily draws from. Add prompts to the end of the bank, then add a row here
  // with a future start day, so rounds already played stay the same.
  const SCHEDULE = [{ day: 1, count: 258 }];
  const daily = (bank, n, track = 'all') => {
    const era = SCHEDULE.filter(s => s.day <= n).pop() || SCHEDULE[0];
    return planned(bank, era, Math.max(n, era.day))[track].map(q => q.id);
  };
  // Too few answers to be worth a daily round. They still turn up in unlimited and stampede.
  const SHORT = new Set(['nameatarsal', 'namearotatorcuff', 'nameamusclethatmovestheeye', 'nameaparanasal', 'nameanarteryofthecircleofwillisorfeedingit', 'nameafeatureoftetralogyoffallot', 'nameanessentialaminoacid']);
  // The first combined round, dealt on launch day from the prompts there were then. Kept so it never changes.
  const firstRound = bank => shuffle(bank.slice(0, 91), rng(101)).slice(0, SET);
  // Every round: at most two prompts a topic, no repeats in that track for the last REST days, nothing the other
  // tracks have used in the last three days, and always a full 700 to aim for. Combined is never more than 4 of either kind.
  const REST = { all: 14, medicine: 14, pharmacy: 10 }, plans = new Map();
  function planned(bank, era, n) {
    if (!plans.has(era.day)) plans.set(era.day, { days: [], queues: {}, cycle: 0 });
    const plan = plans.get(era.day), full = bank.slice(0, era.count).filter(q => !SHORT.has(q.id));
    while (plan.days.length <= n - era.day) {
      const today = {}, near = plan.days.slice(-2);
      for (const { id } of TRACKS) {
        if (id === 'all' && era.day + plan.days.length === 1) { today.all = firstRound(bank); continue; }
        const others = [...near, today].flatMap(d => (id === 'all' ? [d.medicine, d.pharmacy] : [d.all])).flat();
        const taken = new Set([...plan.days.slice(-REST[id]).flatMap(d => d[id]), ...others]), round = [], queue = plan.queues[id] ??= [];
        while (round.length < SET) {
          const i = queue.findIndex(q => !taken.has(q) && !round.includes(q) && round.filter(r => r.topic === q.topic).length < 2
            && (id !== 'all' || round.filter(r => trackOf(r) === trackOf(q)).length < 4));
          if (i >= 0) round.push(...queue.splice(i, 1));
          else queue.push(...shuffle(inTrack(full, id), rng(plan.cycle++ * 7919 + 211)));
        }
        today[id] = round;
      }
      plan.days.push(today);
    }
    return plan.days[n - era.day];
  }

  // Unlimited: anything unseen in the chosen topics; when they run out, start again.
  function deal(bank, topics, seen, last, rand = Math.random) {
    const pool = bank.filter(q => !topics.length || topics.includes(q.topic));
    let fresh = pool.filter(q => !seen.includes(q.id)), next = seen;
    if (!fresh.length) {
      next = seen.filter(id => !pool.some(q => q.id === id));
      fresh = pool.filter(q => q.id !== last);
    }
    const q = fresh[Math.floor(rand() * fresh.length)];
    return { id: q.id, seen: [...next, q.id] };
  }

  const score = log => log.reduce((s, r) => s + (r.tier == null ? 0 : POINTS[r.tier]), 0);
  const coat = points => COATS.filter(c => points >= c.at).pop() || null;

  return { RENAMED, words, DECOYS, POINTS, SET, MAX, COATS, norm, parse, judge, knownKeys, distance, why, keysFor, SCHEDULE, PHARMACY, TRACKS, trackOf, inTrack, dayNumber, dayDate, daily, deal, score, coat, rng };
})();
if (typeof module !== 'undefined') module.exports = Engine;
