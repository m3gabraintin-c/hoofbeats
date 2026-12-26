const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('../engine.js');
const bank = E.parse(require('../questions.js'), require('../aliases.js'));
const known = E.knownKeys(bank);
const ask = (part, said) => {
  const q = bank.find(q => q.prompt.includes(part));
  return E.judge(q, said, known)?.name ?? null;
};

test('every prompt is well formed and has no duplicate or colliding answers', () => {
  assert.equal(new Set(bank.map(q => q.id)).size, bank.length);
  for (const q of bank) {
    assert.ok(q.topic && q.prompt.startsWith('Name '), q.prompt);
    assert.ok(q.answers.length >= 4, q.prompt);
    const owner = new Map();
    for (const a of q.answers) {
      assert.ok(a.tier < 5, `${q.prompt}: too many tiers`);
      for (const k of a.keys) {
        assert.ok(k, `${q.prompt}: empty key in ${a.name}`);
        assert.ok(!owner.has(k), `${q.prompt}: "${k}" in both ${owner.get(k)} and ${a.name}`);
        owner.set(k, a.name);
      }
    }
  }
});
test('every listed answer is accepted as itself', () => {
  for (const q of bank) for (const a of q.answers) assert.equal(E.judge(q, a.name, known), a, `${q.prompt}: ${a.name}`);
});
test('accepts typos, spelling variants, plurals and aliases', () => {
  assert.equal(ask('beta blocker', 'propanolol'), 'propranolol');
  assert.equal(ask('MEN syndromes', 'Pheochromocytoma'), 'phaeochromocytoma');
  assert.equal(ask('its own name', "Colles' fracture"), 'Colles\'');
  assert.equal(ask('white blood', 'neutrophils'), 'neutrophil');
  assert.equal(ask('cranial nerve', 'the vagus nerve'), 'vagus');
  assert.equal(ask('vitamin', 'B12'), 'vitamin B12');
  assert.equal(ask('vitamin', 'vitamin b12'), 'vitamin B12');
});
test('rejects wrong answers, near neighbours and blanks', () => {
  assert.equal(ask('beta blocker', 'amlodipine'), null);
  assert.equal(ask('acute pancreatitis', 'hypocalcaemia'), null);
  assert.equal(ask('macrocytosis', 'hyperthyroidism'), null);
  assert.equal(ask('clotting factor', 'factor 6'), null);
  assert.equal(ask('beta blocker', '  '), null);
});
test('the kind of structure matters', () => {
  assert.equal(ask('abdominal aorta', 'renal vein'), null);
  assert.equal(ask('abdominal aorta', 'renal artery'), 'renal');
  assert.equal(ask('femoral triangle', 'femoral nerve'), 'femoral nerve');
  assert.equal(ask('femoral triangle', 'femoral'), null);
});
test('explains a failed guess', () => {
  const why = (part, said) => E.why(bank.find(q => q.prompt.includes(part)), said, known);
  assert.equal(why('femoral triangle', 'femoral'), 'vague');
  assert.equal(why('beta blocker', 'amlodipine'), 'other');
  assert.equal(why('beta blocker', 'propranalal'), 'close');
  assert.equal(why('beta blocker', 'zebra crossing'), 'no');
});
test('round 1 has not changed', () => {
  assert.deepEqual(E.daily(bank, 1), ["nameatumorsuppressorgene","nameatumorseeninthemensyndromes","nameacauseofnephrotic","nameadiuretic","nameaprimarybonetumorbenignormalignant","nameanintermediateofthecitricacidkrebscycle","nameaplasmodiumspeciesthatcauseshumanmalaria"]);
});
test('daily rounds: no repeats, two a topic at most, right track, 700 always possible, tracks do not overlap', () => {
  assert.ok(E.SCHEDULE.at(-1).count <= bank.length);
  const byId = new Map(bank.map(q => [q.id, q])), days = [], rest = { all: 14, medicine: 14, pharmacy: 10 };
  for (let d = 1; d < 400; d++) {
    const day = {};
    for (const { id: track } of E.TRACKS) {
      const ids = E.daily(bank, d, track), qs = ids.map(id => byId.get(id)), topics = qs.map(q => q.topic), at = `${track} day ${d}`;
      day[track] = ids;
      assert.equal(new Set(ids).size, 7, at);
      assert.ok(!ids.some(id => days.slice(-rest[track]).some(x => x[track].includes(id))), `${at} repeats`);
      assert.ok(qs.every(q => q.answers.some(a => a.tier === 4)), `${at} has no 100`);
      if (d === 1 && track === 'all') continue;
      assert.ok(topics.every(t => topics.filter(x => x === t).length <= 2), `${at} topics`);
      const pharmacy = qs.filter(q => E.trackOf(q) === 'pharmacy').length;
      assert.ok(track === 'all' ? pharmacy === 3 || pharmacy === 4 : pharmacy === (track === 'pharmacy' ? 7 : 0), `${at} mix`);
    }
    assert.ok(![...day.medicine, ...day.pharmacy].some(id => day.all.includes(id)), `day ${d} overlaps`);
    days.push(day);
  }
  assert.equal(E.daily(bank, -3).length, 7);
});
test('every prompt is in exactly one of Medicine and Pharmacy', () => {
  const m = E.inTrack(bank, 'medicine'), p = E.inTrack(bank, 'pharmacy');
  assert.equal(m.length + p.length, bank.length);
  assert.ok(!m.some(q => p.includes(q)));
  assert.equal(E.inTrack(bank, 'all').length, bank.length);
  for (const t of E.PHARMACY) assert.ok(p.some(q => q.topic === t), t);
});
test('a drug listed in a narrow class is listed in the wider one too', () => {
  const all = [...new Set(bank.flatMap(q => q.answers.map(a => a.name)))];
  const rules = [[/mab$/, 'monoclonal antibody'], [/(tinib|rafenib|ciclib)$/, 'kinase inhibitor'], [/pril$/, 'ACE inhibitor'], [/sartan$/, 'angiotensin receptor blocker'],
    [/(gliptin|gliflozin)$/, 'lowers blood glucose'], [/(xaban|gatran)$/, 'an anticoagulant'], [/(platin|rubicin|taxel)$/, 'cytotoxic chemotherapy'], [/conazole$/, 'an antifungal'], [/floxacin$/, 'fluoroquinolone']];
  for (const [end, part] of rules) for (const name of all) if (end.test(name) && name !== 'nab paclitaxel') assert.ok(ask(part, name), `${name} missing from ${part}`);
});
test('reworded prompts still point at a real prompt', () => {
  for (const now of Object.values(E.RENAMED)) assert.ok(bank.some(q => q.prompt === now), now);
});
// From an outside review of the lists: [prompt, guesses that must count, guesses that must not].
const REVIEW = [
  ['Plasmodium', 'P. falciparum; vivax malaria; faciparum', 'P. aeruginosa'],
  ['ECG wave', 'QRS; ST segment; PQ interval', 'ST interval; QT segment; Ta wave'],
  ['cytokine', 'TNF; IL-6; interleukin 6; CXCL8', 'TNF beta'],
  ['spread to bone', 'breast cancer; prostate cancer; lung', 'brain cancer'],
  ['clotting factor', 'factor VIII; factor 8; fibrinogen', 'factor 6'],
  ['glucose, glycogen', 'PDH; hexokinase', 'pyruvate decarboxylase'],
  ['Name a penicillin', 'pen V; benpen; amoxycillin', 'ceftriaxone'],
  ['antiretroviral', 'Truvada; AZT; tenofivir', 'aciclovir'],
  ['gram-positive', 'S. aureus; C dif', 'E. coli'],
  ['white blood', 'T lymphocyte; polymorphonuclear', 'platelet'],
  ['nephron', 'loop of Henle; glomeruli; LOH', 'ureter'],
  ['oxygen', 'CO; temp; 2,3-DPG', 'glucose'],
  ['hyperkalaemia', 'ramipril; rhabdo', 'furosemide'],
  ['adrenal gland', 'adrenalin; cortisol', 'androstenediol'],
  ['isn\'t a statin', 'ezetimibe; fish oil; Repatha', 'atorvastatin'],
  ['muscle spasm', 'baclofen; tizanadine; Botox', 'salbutamol'],
  ['Latin abbreviation', 'BD; twice daily; prn; nocte', 'xyz'],
  ['dosage form', 'tablets; suppositories; transdermal patch', 'paracetamol'],
  ['skin lesion', 'ulcer; papules; hives', 'melanin'],
];
test('the outside review stays fixed', () => {
  for (const [part, yes, no] of REVIEW) {
    for (const g of yes.split('; ')) assert.ok(ask(part, g), `${part}: should accept ${g}`);
    for (const g of no.split('; ')) assert.equal(ask(part, g), null, `${part}: should reject ${g}`);
  }
});
test('one or two answers are worth 100, and each lower score holds at least as many', () => {
  for (const q of bank) {
    const n = E.POINTS.map((_, t) => q.answers.filter(a => a.tier === t).length);
    assert.ok(n[4] === 1 || n[4] === 2, `${q.prompt}: ${n[4]} answers at 100`);
    if (q.answers.length > 4) for (let t = 0; t < 4; t++) assert.ok(n[t] >= n[t + 1], `${q.prompt}: ${n}`);
  }
});
test('unlimited keeps dealing past the end of the bank, without early repeats', () => {
  const topics = ['Neuro'], pool = bank.filter(q => q.topic === 'Neuro').length;
  let seen = [], last = null; const got = [];
  for (let i = 0; i < pool * 5; i++) {
    const d = E.deal(bank, topics, seen, last);
    assert.notEqual(d.id, last);
    ({ seen } = d); last = d.id; got.push(d.id);
  }
  assert.equal(new Set(got.slice(0, pool)).size, pool);
});
test('scores and coats', () => {
  assert.equal(E.score([{ tier: 0 }, { tier: null }, { tier: 4 }]), 120);
  assert.equal(E.coat(99), null);
  assert.equal(E.coat(700).id, 'golden');
});
