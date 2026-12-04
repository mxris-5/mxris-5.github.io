/* Mario's Universe — Combined Science world "Atomos" (Pearson Edexcel GCSE Combined Science 1SC0, Higher tier).
   Spec checked against the official specification, Issue 6 (March 2024).
   Videos: Cognito GCSE Biology, Chemistry and Physics playlists.
   Questions are written for this app. Every number question is worked out by code. */
(function () {
  const { ri, pick, shuffle, mc, num, show, round } = window.MUQ;

  // Combined Science spec points by paper (only points in Combined Science; separate-science-only points left out)
  const rng = (p, a, b, skip) => { const o = []; for (let i = a; i <= b; i++) if (!(skip || []).includes(i)) o.push(`${p}${i}`); return o; };
  const SPEC = [
    ...rng('B1.', 1, 17, [13, 14]), ...rng('B2.', 1, 14, [10, 11, 12]), ...rng('B3.', 3, 23, [7, 8, 9, 10, 11, 17, 18]),
    ...rng('B4.', 2, 14, [6, 9, 12, 13]), ...rng('B5.', 1, 25, [7, 9, 10, 11, 15, 17, 18, 19, 21, 22]),
    ...rng('B6.', 1, 13, [11]), ...rng('B7.', 1, 17, [10, 11, 12]), ...rng('B8.', 1, 12, [4, 5]), ...rng('B9.', 1, 15, [7, 8, 11]),
    ...rng('C1.', 1, 53), ...rng('C2.', 1, 12), ...rng('C3.', 1, 31), ...rng('C4.', 1, 17), ...rng('C6.', 1, 16), ...rng('C7.', 1, 16), ...rng('C8.', 1, 26),
    ...rng('P1.', 1, 4), ...rng('P2.', 1, 31), ...rng('P3.', 1, 14), ...rng('P4.', 1, 17, [8, 9, 12, 13, 14, 15, 16]), ...rng('P5.', 7, 24, [15, 16, 17, 18, 19]),
    ...rng('P6.', 1, 32, [28, 30]), ...rng('P8.', 1, 15), ...rng('P9.', 1, 10, [6, 7, 8, 9]), ...rng('P10.', 1, 42), ...rng('P12.', 1, 13),
    ...rng('P13.', 2, 10, [3, 4, 7]), ...rng('P14.', 1, 15), ...rng('P15.', 1, 6)];

  const V = (id, title, gens) => ({ id, title, by: 'Cognito', gens: gens || null });
  // A fact question: level, question, right answer, wrong answers, explanation, extras ({ m: marks })
  const Q = (l, q, a, w, e, x) => Object.assign({ l, q, a, w, e: Array.isArray(e) ? e : [e] }, x || {});
  // Turn fact questions into question makers, one per level. Never the same question twice in a row.
  const bank = (prefix, items) => {
    const by = {}; items.forEach(it => { (by[it.l] = by[it.l] || []).push(it); });
    return Object.keys(by).map(l => { const arr = by[l]; let last = -1;
      return { id: `${prefix}-${l}`, level: +l, bank: arr, make() {
        let k = ri(0, arr.length - 1); if (arr.length > 1 && k === last) k = (k + 1) % arr.length; last = k; const it = arr[k];
        return mc(it.q, it.a, shuffle(it.w), it.e, { marks: it.m || (it.l === 3 ? 2 : 1) }); } }; });
  };
  // A calculated question maker
  const calc = (id, level, make) => ({ id, level, calc: true, make });
  const ids = (gens) => gens.map(g => g.id);
  // Format a number for question text (no rounding surprises)
  const f = (n) => show(Number(Number(n).toFixed(8)));

  const PMT = 'https://www.physicsandmathstutor.com/';
  const NOTES = {
    b1: 'biology-revision/gcse-edexcel/key-concepts-in-biology/', b2: 'biology-revision/gcse-edexcel/cells-and-control/', b3: 'biology-revision/gcse-edexcel/genetics/',
    b4: 'biology-revision/gcse-edexcel/natural-selection-genetic-modification/', b5: 'biology-revision/gcse-edexcel/health-disease-development-of-medicines/',
    b6: 'biology-revision/gcse-edexcel/plant-structures-and-their-functions/', b7: 'biology-revision/gcse-edexcel/animal-coordination-control-homeostasis/',
    b8: 'biology-revision/gcse-edexcel/exchange-and-transport-in-animals/', b9: 'biology-revision/gcse-edexcel/ecosystems-and-material-cycles/',
    c1: 'chemistry-revision/gcse-edexcel/key-concepts-chemistry/', c2: 'chemistry-revision/gcse-edexcel/states-of-matter-and-mixtures/', c3: 'chemistry-revision/gcse-edexcel/chemical-changes/',
    c4: 'chemistry-revision/gcse-edexcel/extracting-metals-and-equilibria/', c6: 'chemistry-revision/gcse-edexcel/groups-in-periodic-table/',
    c7: 'chemistry-revision/gcse-edexcel/rates-of-reaction-and-energy-changes/', c8: 'chemistry-revision/gcse-edexcel/fuels-and-earth-science/', cx: 'chemistry-revision/gcse-edexcel/practical-skills',
    p1: 'physics-revision/gcse-edexcel/key-concepts-of-physics/', p2: 'physics-revision/gcse-edexcel/motion-and-forces/', p3: 'physics-revision/gcse-edexcel/conservation-of-energy/',
    p4: 'physics-revision/gcse-edexcel/waves/', p5: 'physics-revision/gcse-edexcel/light-and-electromagnetic-spectrum/', p6: 'physics-revision/gcse-edexcel/radioactivity/',
    p8: 'physics-revision/gcse-edexcel/energy-forces-doing-work/', p9: 'physics-revision/gcse-edexcel/forces-and-their-effects/', p10: 'physics-revision/gcse-edexcel/electricity-and-circuits/',
    p12: 'physics-revision/gcse-edexcel/magnetism-and-motor-effect/', p13: 'physics-revision/gcse-edexcel/electromagnetic-induction/', p14: 'physics-revision/gcse-edexcel/particle-model/',
    p15: 'physics-revision/gcse-edexcel/forces-and-matter/', px: 'physics-revision/gcse-edexcel/practical-skills'
  };
  const TOPIC_NAME = { b1: 'Key concepts in biology', b2: 'Cells and control', b3: 'Genetics', b4: 'Natural selection and GM', b5: 'Health, disease and medicines', b6: 'Plant structures',
    b7: 'Coordination and homeostasis', b8: 'Exchange and transport', b9: 'Ecosystems and material cycles', c1: 'Key concepts in chemistry', c2: 'States of matter and mixtures',
    c3: 'Chemical changes', c4: 'Extracting metals and equilibria', c6: 'Groups in the periodic table', c7: 'Rates and energy changes', c8: 'Fuels and Earth science', cx: 'Chemistry practical skills',
    p1: 'Key concepts of physics', p2: 'Motion and forces', p3: 'Conservation of energy', p4: 'Waves', p5: 'Light and the EM spectrum', p6: 'Radioactivity', p8: 'Energy: forces doing work',
    p9: 'Forces and their effects', p10: 'Electricity and circuits', p12: 'Magnetism and the motor effect', p13: 'Electromagnetic induction', p14: 'Particle model', p15: 'Forces and matter', px: 'Physics practical skills' };
  const PAPER = { b1: 1, b2: 1, b3: 1, b4: 1, b5: 1, b6: 2, b7: 2, b8: 2, b9: 2, c1: 3, c2: 3, c3: 3, c4: 3, c6: 4, c7: 4, c8: 4, cx: 4, p1: 5, p2: 5, p3: 5, p4: 5, p5: 5, p6: 5, p8: 6, p9: 6, p10: 6, p12: 6, p13: 6, p14: 6, p15: 6, px: 6 };
  const PAPERS = {
    1: { name: 'Paper 1 · Biology 1', url: PMT + 'past-papers/gcse-science/edexcel-biology-1/' }, 2: { name: 'Paper 2 · Biology 2', url: PMT + 'past-papers/gcse-science/edexcel-biology-2/' },
    3: { name: 'Paper 3 · Chemistry 1', url: PMT + 'past-papers/gcse-science/edexcel-chemistry-1/' }, 4: { name: 'Paper 4 · Chemistry 2', url: PMT + 'past-papers/gcse-science/edexcel-chemistry-2/' },
    5: { name: 'Paper 5 · Physics 1', url: PMT + 'past-papers/gcse-science/edexcel-physics-1/' }, 6: { name: 'Paper 6 · Physics 2', url: PMT + 'past-papers/gcse-science/edexcel-physics-2/' } };
  const sourcesFor = (keys) => { const out = [], seen = {};
    keys.forEach(k => { out.push({ name: `PMT · ${TOPIC_NAME[k]}`, note: 'Revision notes, flashcards and exam questions by topic (Edexcel)', url: PMT + NOTES[k], embed: true }); });
    keys.forEach(k => { const p = PAPER[k]; if (seen[p]) return; seen[p] = 1; out.push({ name: PAPERS[p].name, note: 'Edexcel Combined Science 1SC0 past papers with mark schemes', url: PAPERS[p].url, embed: true }); });
    return out; };

  // Build a topic. learn = { read: [...], ex: [question, [steps], answer], tip }
  const L = window.MU_LEARN = window.MU_LEARN || {};
  const T = (o) => { const t = { id: o.id, title: o.title, grade: o.grade, spec: o.spec, blurb: o.blurb, videos: o.videos || [],
    cards: o.cards.map(c => ({ title: c[0], lines: c.slice(1) })), flash: o.flash.map(x => ({ f: x[0], b: x[1] })), gens: o.gens, pmt: o.pmt };
    if (o.learn) L[o.id] = { read: o.learn.read, example: { q: o.learn.ex[0], steps: o.learn.ex[1], a: o.learn.ex[2] }, watch: o.learn.tip };
    return t; };
  const register = (rid, topics) => { const W = window.MU_CONTENT.science, reg = W.regions.find(r => r.id === rid);
    topics.forEach(t => { t.sources = sourcesFor(t.pmt); delete t.pmt; }); reg.topics = reg.built ? reg.topics.concat(topics) : topics; reg.built = true; };

  window.SCQ = { SPEC, V, Q, bank, calc, ids, f, T, register, ri, pick, shuffle, mc, num, show, round };

  const soon = (title, spec, grade) => ({ title, spec, grade, soon: true });
  const R = (id, name, grades, topics) => ({ id, name, grades, topics, built: false });
  window.MU_CONTENT = window.MU_CONTENT || {};
  window.MU_CONTENT.science = {
    id: 'science', name: 'Combined Science', board: 'Edexcel 1SC0 · Higher', spec: SPEC,
    regions: [
      R('s1', 'Biology · Cells & Transport', '1–7', [soon('Cells & microscopes', ['B1.1'], '1–5')]),
      R('s2', 'Biology · Division & Inheritance', '2–8', [soon('Mitosis & growth', ['B2.1'], '2–6')]),
      R('s3', 'Biology · Evolution & Health', '2–8', [soon('Evolution', ['B4.2'], '2–6')]),
      R('s4', 'Biology · Plants & Hormones', '2–8', [soon('Photosynthesis', ['B6.1'], '2–7')]),
      R('s5', 'Biology · Transport & Ecosystems', '2–8', [soon('Exchange surfaces', ['B8.1'], '2–7')]),
      R('s6', 'Chemistry · Atoms & Bonding', '1–7', [soon('Atomic structure', ['C1.1'], '1–6')]),
      R('s7', 'Chemistry · Moles, Mixtures & Acids', '2–9', [soon('Relative formula mass', ['C1.43'], '3–7')]),
      R('s8', 'Chemistry · Metals, Groups & Equilibria', '2–8', [soon('Reactivity & extraction', ['C4.1'], '2–7')]),
      R('s9', 'Chemistry · Rates, Fuels & Atmosphere', '2–8', [soon('Rates of reaction', ['C7.1'], '2–7')]),
      R('s10', 'Physics · Motion, Energy & Waves', '1–8', [soon('Speed & acceleration', ['P2.6'], '1–6')]),
      R('s11', 'Physics · Light & Radioactivity', '2–8', [soon('The EM spectrum', ['P5.7'], '2–6')]),
      R('s12', 'Physics · Work, Electricity & Magnetism', '2–9', [soon('Circuits', ['P10.1'], '2–7')]),
      R('s13', 'Physics · Particles & Matter', '2–8', [soon('Density', ['P14.2'], '2–6')]),
      R('s14', 'Core Practicals & Equations', '3–9', [soon('Biology core practicals', ['B1.6'], '3–8')])
    ]
  };
})();
