{
  const E = Engine, KEY = 'hoofbeats.v1', LIMIT = 30000, STAMPEDE = 60000;
  const bank = E.parse(BANK, ALIASES), byId = new Map(bank.map(q => [q.id, q])), known = E.knownKeys(bank);
  const topics = [...new Set(bank.map(q => q.topic))];
  // Medicine, Pharmacy and Combined each have their own daily rounds and unfinished games. Their saves are
  // told apart by a letter: round 5 is '5' in Combined, 'm5' in Medicine and 'p5' in Pharmacy.
  const trackById = id => E.TRACKS.find(t => t.id === id) || E.TRACKS[0];
  const dayParts = key => ({ track: E.TRACKS.find(t => t.key === String(key).replace(/\d+/, '')), n: +String(key).replace(/\D/, '') });
  const DAY = /^[mp]?[1-9]\d*$/;
  const topicsIn = track => topics.filter(t => track === 'all' || E.trackOf({ topic: t }) === track);
  const main = document.getElementById('main'), sayBox = document.getElementById('say');
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  // Ids come from the prompt's words, so a reworded prompt needs its old id mapped to the new one.
  const moved = Object.fromEntries(Object.entries(E.RENAMED).map(([was, now]) => [E.norm(was), E.norm(now)]));
  // A prompt plus the answers this player has added to it. The daily round ignores those.
  const withMine = q => ({ ...q, answers: [...q.answers, ...(S.mine[q.id] || []).map(name => ({ name, id: E.norm(name, false), tier: 1, keys: E.keysFor([name]), mine: true }))] });
  // Finds an answer by its id, or by the name an older save kept.
  const lookup = (q, saved) => { const k = E.norm(saved, false); return q?.answers.find(a => a.id === k) || q?.answers.find(a => a.keys.includes(k)); };
  function find(q, a) { const f = S.found[q.id] ??= []; if (!f.includes(a.id)) f.push(a.id); }
  const WHY = {
    vague: w => `"${w}" could be more than one thing here. Be more specific.`,
    other: w => `"${w}" isn't on my list for this one. Try another.`,
    close: w => `"${w}" is close to an answer. Check the spelling.`,
    no: w => `"${w}" isn't on my list. Try another.`,
  };
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const TIERS = ['horse', 'donkey', 'zorse', 'zebra', 'golden'];
  const fresh = () => ({ scale: 100, days: {}, herd: {}, seen: [], un: { asked: 0, hit: 0, points: 0, row: 0, bestRow: 0 }, opts: { track: 'all', timed: true, topics: [], pick: 'all', hard: false, sound: false },
    found: {}, mine: {}, missed: [], st: { plays: 0, bests: {}, seen: [] }, bestSet: 0, runs: {}, open: null });
  // S.runs holds unfinished games by mode and track: 'unlimited', 'stampedep', 'day1', 'daym2'... S.open names the one on screen.
  let S = fresh(), tick = 0, demo = null; // demo holds the player's real state while a demo runs
  let view = '';

  const save = () => { if (!demo) try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
  const today = () => E.dayNumber(Date.now());
  const dayLabel = n => E.dayDate(n).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
  // Only rounds finished on their own day count towards the streak.
  const streak = () => {
    let n = today(), c = 0;
    const played = d => E.TRACKS.some(t => S.days[t.key + d]?.onTime);
    if (!played(n)) n--;
    while (played(n)) { c++; n--; }
    return c;
  };
  const say = t => { sayBox.textContent = t; };
  // Speaks the last ten and five seconds for screen readers.
  const warn = ms => { const n = Math.ceil(ms / 1000); if (n === 10 || n === 5) say(`${n} seconds left`); };
  const on = (id, fn, ev = 'click') => document.getElementById(id)?.addEventListener(ev, fn);

  // Each screen gets its own #name, so the browser's Back button works. swap replaces the current entry.
  function mark(name, swap) {
    if (demo) return;
    view = name;
    if (location.hash.slice(1) === name) return;
    try { swap ? location.replace(location.href.split('#')[0] + '#' + name) : location.hash = name; } catch {}
  }
  function route() {
    const name = location.hash.slice(1);
    if (name === 'demo') return playDemo();
    if (demo || name === view) return;
    const day = name.match(/^round-([mp]?\d+)$/)?.[1];
    if (name === 'guide') guide();
    else if (name === 'play' && last && S.runs[last]) { S.open = last; play(); }
    else if (day && S.days[day]) result(day);
    else home(true);
  }

  let last = null;
  const run = () => S.runs[S.open];
  const close = () => { delete S.runs[S.open]; S.open = null; };
  const dayRun = n => S.runs['day' + n];

  function show(html, focus) {
    clearInterval(tick);
    main.innerHTML = html;
    document.getElementById('sound').textContent = S.opts.sound ? 'Sound on' : 'Sound off';
    const s = streak();
    document.getElementById('streak').textContent = s ? `${s}-day streak` : '';
    if (!demo) (focus ? document.getElementById(focus) : main).focus({ preventScroll: true });
    scrollTo(0, 0);
  }

  function herd() {
    return `<ul class="herd">${E.COATS.map(c => `<li class="${S.herd[c.id] ? '' : 'no'}">${Art.head(c.id)}<br><b>${c.name}</b><br>${S.herd[c.id] ? `caught ${S.herd[c.id]}×` : `${c.at} points`}</li>`).join('')}</ul>`;
  }

  const slot = mode => mode + trackById(S.opts.track).key;
  const countIn = qs => qs.reduce((n, q) => n + q.answers.length, 0);
  const foundIn = q => q.answers.filter(a => S.found[q.id]?.includes(a.id));
  const foundCount = qs => qs.reduce((n, q) => n + foundIn(q).length, 0);

  function backup() {
    const box = document.getElementById('code'), note = t => { document.getElementById('code-note').textContent = t; };
    const code = () => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify({ ...S, open: null }))));
    on('code-copy', async () => {
      box.value = code(); box.select();
      try { await navigator.clipboard.writeText(box.value); note('Copied'); } catch { note('Select the code above and copy it'); }
    });
    let sure = '';
    on('code-load', () => {
      const text = box.value.trim();
      let got = null;
      try { got = clean(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(text), c => c.charCodeAt(0))))); } catch {}
      if (!got) return note("That isn't a Hoofbeats code");
      if (sure !== text) { sure = text; return note('This replaces the progress on this device. Press again to go ahead.'); }
      S = got; save(); home();
    });
  }
  // Fits saved or pasted data to the current shape and drops anything of the wrong type.
  function clean(raw) {
    if (!raw || typeof raw !== 'object' || !raw.days || typeof raw.days !== 'object') return null;
    const base = fresh(), out = fresh();
    const obj = v => v && typeof v === 'object' && !Array.isArray(v);
    const num = (v, d) => Number.isFinite(v) ? v : d;
    const id = i => moved[i] || String(i);
    // Saves from before scores were out of 100 kept only totals here, on a scale where the best answer earned 8.
    // This is the lowest the same answers could total now, so no old best becomes unbeatable.
    const pts = v => raw.scale === 100 ? num(v, 0) : Math.floor(num(v, 0) * 12.5 / 20) * 20;
    const text = v => typeof v === 'string' && E.norm(v) ? v.slice(0, 80) : null;
    const entry = l => ({ id: id(l?.id), name: text(l?.name), tier: E.POINTS[l?.tier] ? l.tier : null, mine: !!l?.mine, skipped: !!l?.skipped });
    for (const k of ['herd', 'un']) if (obj(raw[k])) for (const [i, v] of Object.entries(raw[k])) if (i in base.un || E.COATS.some(c => c.id === i)) out[k][i] = i === 'points' ? pts(v) : num(v, 0);
    for (const [n, d] of Object.entries(raw.days)) if (DAY.test(n) && Array.isArray(d?.log)) { const log = d.log.map(entry); out.days[n] = { score: E.score(log), onTime: !!d.onTime, log }; }
    const ids = v => Array.isArray(v) ? [...new Set(v.map(id))].filter(i => byId.has(i)) : [];
    const lists = (v, each) => {
      const all = {};
      for (const [i, l] of Object.entries(obj(v) ? v : {})) if (byId.has(id(i)) && Array.isArray(l))
        all[id(i)] = [...new Set([...(all[id(i)] || []), ...l.map(text).filter(Boolean).map(x => each(byId.get(id(i)), x)).filter(Boolean)])];
      return all;
    };
    const found = (q, x) => lookup(q, x)?.id;
    out.seen = ids(raw.seen); out.missed = ids(raw.missed); out.found = lists(raw.found, found);
    // An answer the player added may since have joined the real list.
    out.mine = lists(raw.mine, (q, x) => lookup(q, x) ? null : x);
    if (obj(raw.st)) {
      out.st = { plays: num(raw.st.plays, 0), bests: {}, seen: ids(raw.st.seen) };
      for (const [i, v] of Object.entries(obj(raw.st.bests) ? raw.st.bests : { [raw.st.bestId]: raw.st.best })) if (byId.has(id(i))) out.st.bests[id(i)] = pts(v);
    }
    out.bestSet = pts(raw.bestSet);
    if (obj(raw.opts)) {
      for (const k of ['timed', 'hard', 'sound']) if (typeof raw.opts[k] === 'boolean') out.opts[k] = raw.opts[k];
      out.opts.track = trackById(raw.opts.track).id;
      out.opts.topics = topics.filter(t => raw.opts.topics?.includes?.(t));
      if (raw.opts.pick === 'missed') out.opts.pick = 'missed';
    }
    if (!raw.found) for (const d of Object.values(out.days)) for (const l of d.log) { const a = l.name && lookup(byId.get(l.id), l.name); if (a) (out.found[l.id] ??= []).push(a.id); }
    // Older saves kept a single run.
    const runs = obj(raw.runs) ? Object.values(raw.runs) : [raw.run];
    for (const r of runs) {
      if (!obj(r) || !Array.isArray(r.log) || !byId.has(id(r.now)) || !['day', 'unlimited', 'stampede'].includes(r.mode)) continue;
      if (r.mode === 'day' && (!DAY.test(r.day) || out.days[r.day])) continue;
      const strings = v => Array.isArray(v) ? v.map(text).filter(Boolean) : [];
      const track = trackById(r.track), day = r.mode === 'day' && dayParts(r.day), key = r.mode === 'day' ? 'day' + r.day : r.mode + track.key;
      out.runs[key] = { mode: r.mode, track: day ? day.track.id : track.id, now: id(r.now), log: r.log.map(entry), phase: r.phase === 'reveal' && r.log.length ? 'reveal' : 'ask', timed: r.timed !== false, ends: num(r.ends, 0),
        draft: text(r.draft ?? raw.draft) || '', tries: strings(r.tries), got: strings(r.got), topics: topics.filter(t => r.topics?.includes?.(t)), pick: r.pick === 'missed' ? 'missed' : 'all', hard: !!r.hard,
        points: pts(r.points), asked: num(r.asked, 0), top: pts(r.top), ...(r.mode === 'day' ? { day: r.day, deck: E.daily(bank, day.n, day.track.id) } : {}) };
    }
    if (out.runs[raw.open]) out.open = raw.open;
    return out;
  }

  function home(back) {
    S.open = null; save(); mark('home', back === true);
    const n = today(), track = trackById(S.opts.track), key = track.key + n, done = S.days[key], going = dayRun(key);
    const un = S.runs[slot('unlimited')], stamp = S.runs[slot('stampede')], u = S.un, qs = E.inTrack(bank, track.id), mineTopics = topicsIn(track.id);
    const kind = track.id === 'all' ? '' : track.name.toLowerCase() + ' ', missed = qs.filter(q => S.missed.includes(q.id)).length;
    if (!missed) S.opts.pick = 'all';
    const past = Array.from({ length: 7 }, (_, i) => n - 1 - i).filter(d => d >= 1);
    const ticking = [going, un, stamp].some(r => r && (r.timed || r.mode === 'stampede') && r.phase !== 'reveal' && r.ends > Date.now());
    const picked = () => { const o = S.opts; return 'Now: ' + [o.pick === 'missed' && 'ones I missed', o.hard && '60 points or more', o.timed ? '30-second clock' : 'no clock', o.topics.filter(t => mineTopics.includes(t)).join(', ') || `all ${kind}topics`].filter(Boolean).join('; '); };
    const best = Object.entries(S.st.bests).filter(([id]) => qs.includes(byId.get(id))).sort((a, b) => b[1] - a[1])[0];
    show(`
    <div class="hero"><div>
      <h1>Think zebras, not horses</h1>
      <p>Name one thing that fits the medical prompt. The obvious answer scores ${E.POINTS[0]} out of 100. The one nobody else would think of scores the full 100.</p>
      <fieldset class="chips tracks"><legend>What do you want to be asked about?</legend>${E.TRACKS.map(t => `<label><input type="radio" name="track" id="track-${t.id}" ${t === track ? 'checked' : ''}><span>${t.name}</span></label>`).join('')}</fieldset>
      <div class="row">
        <button class="go" id="daily">${done ? `Today's result: ${done.score} out of ${E.MAX}` : going ? "Resume today's round" : "Play today's round"}</button>
        <button class="alt" id="quick">${un ? 'Resume unlimited' : 'Play unlimited'}</button>
        <button class="text" id="watch">Watch a demo</button>
      </div>
      <p>${ticking ? 'The clock is still running on the prompt you left.' : done ? 'A new round opens at midnight UTC.' : `Seven ${kind || 'medicine and pharmacy '}prompts, 100 points each, 700 in all. You get 30 seconds a prompt. You get one go, and the clock keeps running if you leave.`}</p>
      </div>${Art.head('zebra')}</div>
    <div class="band land"><div class="modes">
      <section><h2>${track.name} daily round</h2>
        <p>The same seven prompts for everyone, new at midnight UTC. Wrong guesses are free, so keep trying until the clock runs out.</p>
        <p>Today is round ${n}: ${[...new Set(E.daily(bank, n, track.id).map(id => byId.get(id).topic.toLowerCase()))].join('; ')}.</p>
        ${past.length ? `<div class="days">${past.map(d => [d, track.key + d]).map(([d, k]) => `<button data-day="${k}"><b>${dayLabel(d)}</b>${S.days[k] ? `${S.days[k].score} / ${E.MAX}` : dayRun(k) ? 'Resume' : 'Not played'}</button>`).join('')}</div>` : ''}
      </section>
      <section><h2>${track.id === 'all' ? 'Unlimited' : `Unlimited ${kind}`}</h2>
        <p>Prompts keep coming until you stop. Skip any you don't fancy. Every seven prompts you catch an animal for your herd.</p>
        <details class="opts"><summary><span>Change the settings<small id="picked">${esc(picked())}</small></span></summary>
        <fieldset class="chips"><legend>Prompts</legend>${[['all', 'Everything'], ['missed', `Ones I missed (${missed})`]].map(([v, t]) => `<label><input type="radio" name="pick" id="pick-${v}" ${S.opts.pick === v ? 'checked' : ''} ${v === 'missed' && !missed ? 'disabled' : ''}><span>${t}</span></label>`).join('')}</fieldset>
        <fieldset class="chips"><legend>Answers that count</legend>${[['any', 'Any', false], ['rare', 'Only 60 points or more', true]].map(([v, t, b]) => `<label><input type="radio" name="hard" id="hard-${v}" ${S.opts.hard === b ? 'checked' : ''}><span>${t}</span></label>`).join('')}</fieldset>
        <fieldset class="chips"><legend>Clock</legend>${[['on', '30 seconds', true], ['off', 'No clock', false]].map(([v, t, b]) => `<label><input type="radio" name="clock" id="clock-${v}" ${S.opts.timed === b ? 'checked' : ''}><span>${t}</span></label>`).join('')}</fieldset>
        <fieldset class="chips"><legend>Topics (leave blank for all)</legend>${topics.map((t, i) => !mineTopics.includes(t) ? '' : `<label><input type="checkbox" id="topic-${i}" ${S.opts.topics.includes(t) ? 'checked' : ''}><span>${t}</span></label>`).join('')}</fieldset></details>
        <div><button class="alt" id="start">Start a new run</button></div>
        ${un ? `<p>This ends the run you have going (${plural(un.asked, 'prompt')}, ${plural(un.points, 'point')}).</p>` : ''}
      </section></div></div>
    <div class="band stamp"><div class="split"><div><h2>${track.id === 'all' ? 'Stampede' : `${track.name} stampede`}</h2>
      <p>One prompt, 60 seconds. Name as many as you can. Every answer adds its points, so this one isn't out of 100.</p>
      <div class="row"><button class="go" id="stampede">${stamp ? 'Back to your stampede' : 'Start a stampede'}</button></div>
      ${best ? `<p>Your best: ${plural(best[1], 'point')} on "${esc(byId.get(best[0]).prompt)}"</p>` : ''}</div>
      <div><h2>Field guide</h2>
      <p>You've found ${foundCount(qs)} of ${countIn(qs)} ${kind}answers across ${qs.length} prompts. Every new one is kept here.</p>
      <div class="bar"><i style="width:${Math.max(1, 100 * foundCount(qs) / countIn(qs))}%"></i></div>
      <div class="row"><button class="alt" id="guide">Open the field guide</button></div></div></div></div>
    <div class="band land"><h2>Your herd</h2>
      <p>A set of seven prompts is worth up to ${E.MAX} points. You catch the best animal your total reaches.</p>${herd()}
      ${u.asked ? `<div class="stats"><div><b>${u.asked}</b>unlimited prompts</div><div><b>${Math.round(100 * u.hit / u.asked)}%</b>answered</div><div><b>${u.points}</b>points</div><div><b>${u.bestRow}</b>best run in a row</div>${S.bestSet ? `<div><b>${S.bestSet}</b>best set of seven</div>` : ''}</div>` : ''}
      <details class="keep"><summary>Back up or move your progress</summary>
        <p>Progress is saved in this browser only. Copy this code and paste it into Hoofbeats on another device.</p>
        <textarea id="code" aria-label="Progress code" spellcheck="false"></textarea>
        <div class="row"><button class="alt" id="code-copy">Copy my code</button><button class="alt" id="code-load">Load a pasted code</button><span id="code-note" role="status"></span></div>
      </details>
    </div>`);
    const set = (el, fn) => on(el, e => { fn(e); save(); document.getElementById('picked').textContent = picked(); }, 'change');
    for (const v of ['all', 'missed']) set('pick-' + v, () => { S.opts.pick = v; });
    set('hard-any', () => { S.opts.hard = false; }); set('hard-rare', () => { S.opts.hard = true; });
    set('clock-on', () => { S.opts.timed = true; }); set('clock-off', () => { S.opts.timed = false; });
    topics.forEach((t, i) => set('topic-' + i, e => { S.opts.topics = topics.filter(x => x === t ? e.target.checked : S.opts.topics.includes(x)); }));
    for (const t of E.TRACKS) on('track-' + t.id, () => { S.opts.track = t.id; const y = scrollY; home(); scrollTo(0, y); document.getElementById('track-' + t.id).focus({ preventScroll: true }); say(`${t.name} chosen`); }, 'change');
    backup();
    on('stampede', () => stamp ? resume(slot('stampede')) : startStampede());
    on('guide', guide);
    on('daily', () => openDay(key));
    on('watch', playDemo);
    on('quick', () => un ? resume(slot('unlimited')) : startUnlimited());
    on('start', startUnlimited);
    main.querySelectorAll('[data-day]').forEach(b => b.addEventListener('click', () => openDay(b.dataset.day)));
  }

  function resume(key) { S.open = key; play(); }
  // A day has one go: finished rounds show their result and unfinished ones carry on where they were.
  function openDay(n) {
    const day = dayParts(n);
    if (S.days[n]) return result(n);
    S.open = 'day' + n;
    if (run()) return play();
    S.runs[S.open] = { mode: 'day', day: n, track: day.track.id, deck: E.daily(bank, day.n, day.track.id), log: [], timed: true };
    ask();
  }
  function startUnlimited() {
    S.open = slot('unlimited');
    S.runs[S.open] = { mode: 'unlimited', track: S.opts.track, log: [], timed: S.opts.timed, topics: S.opts.topics.filter(t => topicsIn(S.opts.track).includes(t)), pick: S.opts.pick, hard: S.opts.hard, points: 0, asked: 0, top: 0 };
    ask();
  }
  // Put the next prompt up and start its clock.
  function ask() {
    const r = run();
    if (r.mode === 'unlimited') {
      if (r.script) r.now = r.script[r.asked];
      else {
        let from = E.inTrack(bank, r.track).filter(q => !r.topics.length || r.topics.includes(q.topic));
        if (r.pick === 'missed') {
          const again = from.filter(q => S.missed.includes(q.id));
          if (again.length) from = again; else { r.pick = 'all'; r.cleared = true; }
        }
        if (r.hard) from = from.filter(q => q.answers.some(a => a.tier >= 2));
        const d = E.deal(from, [], S.seen, r.now);
        S.seen = d.seen; r.now = d.id;
      }
    } else r.now = r.deck[r.log.length];
    r.phase = 'ask'; r.ends = Date.now() + LIMIT; r.tries = []; r.draft = ''; r.back = false;
    save(); play();
  }
  function settle(answer, skipped) {
    const r = run(), tier = answer ? answer.tier : null;
    clearInterval(tick);
    r.fresh = !!answer && !answer.mine && !S.found[r.now]?.includes(answer.id);
    if (answer) { if (!answer.mine) find(byId.get(r.now), answer); S.missed = S.missed.filter(i => i !== r.now); }
    else if (!S.missed.includes(r.now)) S.missed.push(r.now);
    if (S.opts.sound && !demo) answer ? Sound.hit(tier) : Sound.miss();
    r.log.push({ id: r.now, name: answer?.name ?? null, tier, mine: !!answer?.mine, skipped: !!skipped });
    r.phase = 'reveal'; r.caught = null; r.draft = '';
    if (r.mode === 'unlimited') {
      const p = tier == null ? 0 : E.POINTS[tier], u = S.un;
      r.points += p; r.asked++; u.points += p; u.asked++;
      if (answer) { u.hit++; u.row++; u.bestRow = Math.max(u.bestRow, u.row); } else u.row = 0;
      if (r.asked % E.SET === 0) {
        const set = r.log.slice(-E.SET), c = E.coat(E.score(set));
        r.caught = { score: E.score(set), id: c?.id ?? null };
        if (c) S.herd[c.id] = (S.herd[c.id] || 0) + 1;
        r.top = Math.max(r.top, E.score(set));
        // Answers the player added themselves don't count towards a best.
        S.bestSet = Math.max(S.bestSet, E.score(set.filter(l => !l.mine)));
        r.log = set;
      } else r.log = r.log.slice(-E.SET);
    }
    save(); play();
  }
  const named = r => (r.track === 'all' ? '' : `${trackById(r.track).name}: `);
  const place = r => named(r) + (r.mode === 'unlimited' ? `Prompt ${r.asked + (r.phase === 'ask' ? 1 : 0)}` : `Prompt ${r.log.length + (r.phase === 'ask' ? 1 : 0)} of ${E.SET}`);
  const tot = r => r.mode === 'unlimited' ? plural(r.points, 'point') : `${E.score(r.log)} / ${E.MAX}`;

  function play() {
    const r = run(), q = r && (r.mode === 'day' ? byId.get(r.now) : byId.has(r.now) && withMine(byId.get(r.now)));
    if (!q) { if (S.open) close(); save(); return home(true); }
    last = S.open; save(); mark('play');
    if (r.mode === 'stampede') return stampede();
    if (r.phase === 'reveal') return reveal();
    const right = said => { const a = said && E.judge(q, said, known); return a && r.hard && a.tier < 2 && !a.mine ? null : a; };
    const miss = said => { if (said && !r.tries.includes(said) && r.tries.length < 8) r.tries.push(said); };
    // Out of time: whatever is already in the box still counts.
    const expire = () => { const said = r.draft.trim(), a = right(said); if (!a) miss(said); r.cleared = false; settle(a || null); };
    if (r.timed && Date.now() >= r.ends) return expire();
    show(`<div class="play">
      <div class="top"><span>${place(r)}, ${esc(q.topic)}</span><span>${tot(r)}</span></div>
      ${r.timed ? '<div class="top"><div class="bar" style="flex:1" aria-hidden="true"><i id="fill"></i></div><span id="left" style="width:3ch;text-align:right"></span></div>' : ''}
      ${r.cleared ? "<p>That's every prompt you'd missed. Back to the full set.</p>" : ''}<h1>${esc(q.prompt)}</h1>
      <form class="ans" id="form"><input id="answer" aria-label="Your answer" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go" maxlength="80"><button class="go">Enter</button></form>
      <div class="note" id="note">${r.back ? 'The clock kept running while you were away.' : ''}</div>
      <div class="row"><button class="text" id="skip">${r.mode === 'unlimited' ? 'Skip this one' : 'Give up on this one'}</button>${r.mode === 'unlimited' ? '<button class="text" id="stop">End run</button>' : ''}</div>
    </div>`, 'answer');
    const box = document.getElementById('answer'), note = document.getElementById('note');
    box.value = r.draft;
    box.addEventListener('input', () => { if (!r.timed || Date.now() < r.ends) { r.draft = box.value; save(); } });
    on('form', e => {
      e.preventDefault();
      if (r.timed && Date.now() >= r.ends) return expire();
      const said = box.value.trim();
      if (!said) return;
      const hit = E.judge(q, said, known);
      if (hit && !right(said)) note.textContent = `${cap(hit.name)} is too common for this run. Go rarer.`;
      else if (hit) { r.cleared = false; return settle(hit); }
      else {
        note.textContent = WHY[E.why(q, said, known)](said);
        miss(said); save();
      }
      say(note.textContent);
      box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake');
      box.select();
    }, 'submit');
    on('skip', () => { r.cleared = false; settle(null, true); });
    on('stop', finish);
    if (r.timed) {
      const fill = document.getElementById('fill'), left = document.getElementById('left');
      const draw = () => {
        const ms = r.ends - Date.now();
        if (ms <= 0) return expire();
        fill.style.width = `${ms / LIMIT * 100}%`; left.textContent = Math.ceil(ms / 1000); warn(ms);
      };
      tick = setInterval(draw, 100); draw();
    }
  }

  function reveal() {
    const r = run(), q = r.mode === 'day' ? byId.get(r.now) : withMine(byId.get(r.now)), got = r.log[r.log.length - 1], p = got.tier == null ? 0 : E.POINTS[got.tier], at = Date.now();
    const end = r.mode === 'day' && r.log.length === E.SET, isNew = r.fresh;
    const head = p ? `${cap(got.name)}: ${p} / 100` : got.skipped ? 'Skipped: 0 / 100' : "Time's up: 0 / 100";
    const c = r.caught && E.COATS.find(c => c.id === r.caught.id);
    show(`<div class="play">
      <div class="top"><span>${place(r)}, ${esc(q.topic)}</span><span>${tot(r)}</span></div>
      <div class="verdict${p ? '' : ' miss'}">${p ? Art.head(TIERS[got.tier]) : ''}<div><h1>${esc(head)}</h1>${isNew ? '<b>New in your field guide</b>' : ''}</div></div>
      ${r.caught ? `<p><b>${c ? `Seven prompts, ${r.caught.score} out of ${E.MAX}. A ${c.name.toLowerCase()} joins your herd.` : `Seven prompts, ${r.caught.score} out of ${E.MAX}. You need ${E.COATS[0].at} to catch a horse.`}</b></p>` : ''}
      <div class="row"><button class="go" id="next">${end ? 'See your result' : 'Next prompt'}</button>${r.mode === 'unlimited' ? '<button class="alt" id="stop">End run</button>' : ''}</div>
      <h2>${esc(q.prompt)}</h2>
      ${answers(q, got.name ? [E.norm(got.name, false)] : [])}
      ${claims(r, q)}
    </div>`, 'next');
    say(head);
    wireClaims(r, q);
    // A second quick press of Enter would otherwise skip past the answer.
    on('next', () => { if (Date.now() - at > 450) end ? finish() : ask(); });
    on('stop', finish);
  }

  function answers(q, got) {
    return `<div class="list">${E.POINTS.map((pt, t) => [pt, q.answers.filter(a => a.tier === t)]).filter(x => x[1].length).reverse()
      .map(([pt, as]) => `<div><b>${pt}<small>points</small></b><span>${as.map(a => got.includes(a.id) ? `<mark>${esc(a.name)}</mark>` : esc(a.name)).join(', ')}</span></div>`).join('')}</div>`;
  }
  // The lists can't hold everything, so a player can add a rejected guess they know is right.
  const claimable = (r, q) => (r.tries || []).filter(t => E.norm(t) && !E.judge(withMine(byId.get(q.id)), t, known));
  function claims(r, q) {
    const c = demo ? [] : claimable(r, q);
    return c.length ? `<div class="claims"><p>Sure one of your guesses was right? Add it, and it scores ${E.POINTS[1]} from now on in unlimited and stampede. It won't count towards your bests.</p><div class="row">${c.map((t, i) => `<button class="alt" data-claim="${i}">Add "${esc(t)}"</button>`).join('')}</div></div>` : '';
  }
  function wireClaims(r, q) {
    const c = claimable(r, q);
    main.querySelectorAll('[data-claim]').forEach(b => b.addEventListener('click', () => {
      (S.mine[q.id] ??= []).push(c[b.dataset.claim]); save();
      b.disabled = true; b.textContent = `Added "${c[b.dataset.claim]}"`; say(b.textContent);
    }));
  }

  // Stampede: one prompt, one minute, every answer counts.
  function startStampede() {
    const d = E.deal(E.inTrack(bank, S.opts.track).filter(q => q.answers.length >= 12), [], S.st.seen, S.st.seen.at(-1));
    S.st.seen = d.seen; S.open = slot('stampede');
    S.runs[S.open] = { mode: 'stampede', track: S.opts.track, now: d.id, log: [], got: [], tries: [], draft: '', ends: Date.now() + STAMPEDE };
    save(); play();
  }
  const tally = (q, r) => q.answers.filter(a => r.got.includes(a.id)).reduce((n, a) => n + E.POINTS[a.tier], 0);
  function stampede() {
    const r = run(), q = withMine(byId.get(r.now));
    const pts = () => tally(q, r);
    // Out of time: whatever is already in the box still counts.
    const expire = () => {
      const said = r.draft.trim(), a = said && E.judge(q, said, known);
      if (a && !r.got.includes(a.id)) { r.got.push(a.id); if (!a.mine) find(q, a); }
      else if (said && !a && r.tries.length < 8) r.tries.push(said);
      stampedeEnd(q);
    };
    if (Date.now() >= r.ends) return expire();
    show(`<div class="play">
      <div class="top"><span>${named(r)}Stampede, ${esc(q.topic)}</span><span id="pts"></span></div>
      <div class="top"><div class="bar" style="flex:1" aria-hidden="true"><i id="fill"></i></div><span id="left" style="width:3ch;text-align:right"></span></div>
      <h1>${esc(q.prompt)}</h1>
      <form class="ans" id="form"><input id="answer" aria-label="Your answer" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go" maxlength="80"><button class="go">Enter</button></form>
      <div class="note" id="note">${r.back ? 'The clock kept running while you were away.' : ''}</div>
      <div class="got" id="got"></div>
      <div class="row"><button class="text" id="stop">Finish early</button></div></div>`, 'answer');
    const box = document.getElementById('answer'), note = document.getElementById('note');
    const paint = () => {
      document.getElementById('pts').textContent = `${r.got.length} named, ${plural(pts(), 'point')}`;
      document.getElementById('got').innerHTML = [...r.got].reverse().map(n => q.answers.find(a => a.id === n)).filter(Boolean).map(a => `<span>${esc(cap(a.name))} <b>${E.POINTS[a.tier]}</b></span>`).join('');
    };
    box.value = r.draft; paint();
    box.addEventListener('input', () => { if (Date.now() < r.ends) { r.draft = box.value; save(); } });
    on('form', e => {
      e.preventDefault();
      if (Date.now() >= r.ends) return expire();
      const said = box.value.trim(), a = said && E.judge(q, said, known);
      if (!said) return;
      if (a && !r.got.includes(a.id)) {
        r.got.push(a.id); if (!a.mine) find(q, a);
        note.textContent = `${cap(a.name)}, ${plural(E.POINTS[a.tier], 'point')}`;
        box.value = r.draft = ''; paint();
        if (S.opts.sound) Sound.hit(a.tier);
      } else {
        note.textContent = a ? `You already have ${a.name}.` : WHY[E.why(q, said, known)](said);
        if (!a && !r.tries.includes(said) && r.tries.length < 8) r.tries.push(said);
        box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake'); box.select();
      }
      say(note.textContent); save();
    }, 'submit');
    on('stop', () => stampedeEnd(q));
    const fill = document.getElementById('fill'), left = document.getElementById('left');
    const draw = () => {
      const ms = r.ends - Date.now();
      if (ms <= 0) return expire();
      fill.style.width = `${ms / STAMPEDE * 100}%`; left.textContent = Math.ceil(ms / 1000); warn(ms);
    };
    tick = setInterval(draw, 100); draw();
  }
  function stampedeEnd(q) {
    const r = run(), st = S.st, points = tally(q, r), real = tally(byId.get(q.id), r), was = st.bests[q.id], record = real > (was ?? 0);
    clearInterval(tick);
    close(); st.plays++;
    if (record) st.bests[q.id] = real;
    save(); mark('end', true);
    const beat = record ? (was ? ` That beats your ${was} on this prompt.` : ' Your first score on this prompt.') : was ? ` Your best on this prompt is ${was}.` : '';
    const top = Math.max(0, ...q.answers.filter(a => r.got.includes(a.id)).map(a => a.tier));
    show(`<div class="play"><div class="end${points ? '' : ' bare'}">${points ? Art.head(TIERS[top]) : ''}<div><h1>${plural(points, 'point')}</h1><p>${r.got.length} of ${q.answers.length} named.${beat}</p></div></div>
      <div class="row"><button class="go" id="again">Another stampede</button><button class="alt" id="back">Home</button></div>
      <h2>${esc(q.prompt)}</h2>${answers(q, r.got)}${claims(r, q)}</div>`, 'again');
    wireClaims(r, q);
    on('again', startStampede); on('back', home);
  }

  function guide() {
    S.open = null; save(); mark('guide');
    const mine = Object.entries(S.mine).filter(([, l]) => l.length);
    show(`<div class="band guide"><h1>Field guide</h1>
      <p>${foundCount(bank)} of ${countIn(bank)} answers found. Open a topic, then a prompt, to see yours. The rest stay hidden until you name them.</p>
      <input id="search" type="search" placeholder="Search prompts" aria-label="Search prompts">
      ${E.TRACKS.slice(1).map(tr => [tr, E.inTrack(bank, tr.id)]).map(([tr, list]) => `<h2 class="half">${tr.name}: ${foundCount(list)} of ${countIn(list)}</h2>` + topicsIn(tr.id).map(t => {
        const qs = bank.filter(q => q.topic === t), have = qs.reduce((n, q) => n + foundIn(q).length, 0), all = qs.reduce((n, q) => n + q.answers.length, 0);
        return `<details class="topic"><summary><h3>${t}</h3><span>${have} of ${all}</span></summary><div class="bar"><i style="width:${100 * have / all}%"></i></div>
          ${qs.map(q => { const f = foundIn(q); return `<details data-q="${esc(q.prompt.toLowerCase())}"><summary><span>${esc(q.prompt)}</span><span>${f.length}/${q.answers.length}</span></summary><p>${f.length ? f.map(a => `${esc(a.name)} <b>${E.POINTS[a.tier]}</b>`).join(', ') : 'None found yet.'}</p></details>`; }).join('')}</details>`;
      }).join('')).join('')}
      ${mine.length ? `<section><h2>Answers you added</h2>${mine.map(([id, l]) => `<p>${esc(byId.get(id).prompt)}: ${l.map((x, i) => `${esc(x)} <button class="text" data-drop="${esc(id)}" data-i="${i}" aria-label="Remove ${esc(x)}">Remove</button>`).join(' ')}</p>`).join('')}</section>` : ''}
      <div class="row"><button class="go" id="back">Home</button></div></div>`);
    on('back', home);
    on('search', e => {
      const w = e.target.value.trim().toLowerCase();
      main.querySelectorAll('[data-q]').forEach(d => { d.hidden = !d.dataset.q.includes(w); });
      main.querySelectorAll('.topic').forEach(x => { x.hidden = !!w && !x.querySelector('[data-q]:not([hidden])'); x.open = !!w && !x.hidden; });
    }, 'input');
    main.querySelectorAll('[data-drop]').forEach(b => b.addEventListener('click', () => { S.mine[b.dataset.drop].splice(+b.dataset.i, 1); save(); guide(); }));
  }

  function finish() {
    const r = run();
    clearInterval(tick);
    close();
    if (r.mode === 'day') {
      const score = E.score(r.log), c = E.coat(score);
      if (!S.days[r.day]) {
        S.days[r.day] = { score, log: r.log, onTime: dayParts(r.day).n === today() };
        if (c) S.herd[c.id] = (S.herd[c.id] || 0) + 1;
      }
      save(); return result(r.day, true);
    }
    save();
    if (!r.asked) return home(true);
    mark('end', true);
    const c = E.coat(r.top);
    show(`<div class="play"><div class="end${c ? '' : ' bare'}">${c ? Art.head(c.id) : ''}<div><h1>${plural(r.points, 'point')}</h1><p>From ${plural(r.asked, 'prompt')}, an average of ${(r.points / r.asked).toFixed(0)} out of 100.${c ? ` Your best catch was a ${c.name.toLowerCase()}, with ${r.top} out of ${E.MAX}.` : r.asked < E.SET ? ' Keep a run going for seven prompts to catch an animal.' : ''}</p></div></div>
      <div class="row"><button class="go" id="again">Start another run</button><button class="alt" id="back">Home</button></div></div>`, 'again');
    on('again', startUnlimited); on('back', home);
  }

  function result(n, swap) {
    S.open = null; save(); mark('round-' + n, swap);
    const d = S.days[n], c = E.coat(d.score), { track, n: num } = dayParts(n), un = 'unlimited' + track.key;
    const text = `Hoofbeats ${track.id === 'all' ? '' : track.name + ' '}round ${num}: ${d.score}/${E.MAX}${c ? `, caught a ${c.name.toLowerCase()}` : ''}\n${d.log.map(l => l.tier == null ? '–' : E.POINTS[l.tier]).join(' ')}`;
    show(`<div class="play"><div class="end${c ? '' : ' bare'}">${c ? Art.head(c.id) : ''}<div><h1>${d.score} / ${E.MAX}</h1><p>${c ? `You caught a ${c.name.toLowerCase()}` : 'Nothing caught this time'} in the ${track.name} round for ${dayLabel(num)}.</p></div></div>
      <div class="row"><button class="go" id="un">Keep going in unlimited</button><button class="alt" id="copy">Copy result</button><button class="text" id="back">Home</button></div><div id="out"></div>
      <p>Open a prompt to see its answers.</p><ul class="log">${d.log.map(l => { const q = byId.get(l.id); return `<li><details><summary><span>${esc(q?.prompt ?? 'Retired prompt')}<small>${l.name ? esc(cap(lookup(q, l.name)?.name ?? l.name)) : 'No answer'}</small></span><b>${l.tier == null ? 0 : E.POINTS[l.tier]}</b></summary>${q ? answers(q, l.name ? [lookup(q, l.name)?.id] : []) : ''}</details></li>`; }).join('')}</ul></div>`, 'un');
    on('un', () => { if (S.runs[un]) return resume(un); S.opts.track = track.id; startUnlimited(); }); on('back', home);
    on('copy', async e => {
      try { await navigator.clipboard.writeText(text); e.target.textContent = 'Copied'; say('Copied'); }
      catch { document.getElementById('out').innerHTML = `<textarea id="share" readonly aria-label="Your result">${esc(text)}</textarea>`; document.getElementById('share').select(); }
    });
  }

  // Plays a short scripted run on a throwaway state, so nothing here touches the player's progress.
  const DEMO = [
    ['Name a beta blocker', [['amlodipine', "Amlodipine isn't a beta blocker. Wrong guesses cost nothing but time."], ['propanolol', 'Propranolol, spelt wrong. Small typos still count.']], 'A common answer, so it scores 20 out of 100.'],
    ['Name a cranial nerve', [['trochlear', 'Most people say optic or facial. Trochlear is rarer.']], 'That one scores 60. Every accepted answer is listed below.'],
    ['Name a carpal bone', [['triquetrum', 'Scaphoid would score 20. Aim for the one people forget.']], 'The top score, 100 out of 100.'],
  ];
  async function playDemo() {
    if (demo) return;
    clearInterval(tick);
    const me = demo = { real: S }, bar = document.getElementById('demo'), line = document.getElementById('caption');
    const wait = ms => new Promise((ok, no) => setTimeout(() => demo === me ? ok() : no(me), ms));
    const tell = t => { line.textContent = t; };
    S = fresh();
    S.open = 'unlimited';
    S.runs.unlimited = { mode: 'unlimited', track: 'all', log: [], timed: true, topics: [], points: 0, asked: 0, top: 0, script: DEMO.map(d => E.norm(d[0])) };
    bar.hidden = false; main.inert = true;
    document.getElementById('stop-demo').focus({ preventScroll: true });
    try {
      for (const [prompt, tries, after] of DEMO) {
        tell(prompt === DEMO[0][0] ? 'You get a prompt and 30 seconds.' : 'Next prompt.');
        ask(); await wait(1600);
        for (const [word, why] of tries) {
          tell(why);
          const box = document.getElementById('answer');
          for (let i = 1; i <= word.length; i++) { box.value = word.slice(0, i); await wait(110); }
          await wait(1300);
          document.getElementById('form').requestSubmit();
          if (run().phase === 'ask') await wait(1700);
        }
        tell(after); await wait(3400);
      }
      tell('Unlimited keeps going like this until you end the run.');
      finish(); await wait(3800);
      endDemo();
    } catch (e) { if (e !== me) { endDemo(); throw e; } }
  }
  function endDemo() {
    if (!demo) return;
    S = demo.real; demo = null;
    document.getElementById('demo').hidden = true; main.inert = false;
    home(true);
  }

  function boot(hot) {
    let saved = hot && hot.days ? hot : null;
    try { saved ??= JSON.parse(localStorage.getItem(KEY)); } catch {}
    S = clean(saved) || fresh();
    const r = run(), day = location.hash.match(/^#round-([mp]?\d+)$/)?.[1];
    if (location.hash === '#demo') { home(true); return playDemo(); }
    if (r) { r.back = r.timed && r.phase !== 'reveal'; play(); }
    else if (location.hash === '#guide') guide();
    else if (S.days[day]) result(day);
    else home(true);
  }
  document.getElementById('home').addEventListener('click', () => demo ? endDemo() : home());
  document.getElementById('sound').addEventListener('click', e => {
    const o = (demo ? demo.real : S).opts;
    o.sound = !o.sound; save(); e.target.textContent = o.sound ? 'Sound on' : 'Sound off';
    if (o.sound) Sound.hit(2);
  });
  document.getElementById('stop-demo').addEventListener('click', endDemo);
  addEventListener('hashchange', route);
  // Holding Enter down must not carry through from one screen to the next.
  addEventListener('keydown', e => { if (e.key === 'Enter' && e.repeat) e.preventDefault(); }, true);
  const hot = window.claude?.hot;
  hot?.snapshot?.(() => demo ? demo.real : S);
  hot?.ready ? hot.ready(boot) : boot(hot?.data);
}
