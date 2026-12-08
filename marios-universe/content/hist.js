/* Mario's Universe — History world "Chronos" (Pearson Edexcel GCSE History, 1HI0).
   Options: Paper 1 option 11 (Medicine in Britain, c1250–present, with The British sector of the Western Front, 1914–18),
   Paper 2 period study P4 (Superpower relations and the Cold War, 1941–91) and British depth study B3 (Henry VIII and his ministers, 1509–40),
   Paper 3 option 31 (Weimar and Nazi Germany, 1918–39).
   Built to specification Issue 6 (content from June 2026) and the assessment model used from June 2025 (Issue 5).
   Every question, model answer, practice source and interpretation is written for this app; real papers are only linked.
   Dates come from hist_dates.js; sources and interpretations from hist_sources.js. */
(function () {
  const { ri, pick, shuffle, mc } = window.MUQ;
  const DATES = window.HIST_DATES || [], PEOPLE = window.HIST_PEOPLE || [], TERMS = window.HIST_TERMS || [], SRC = window.HIST_SRC || [], INT = window.HIST_INT || [];

  /* ---------- the specification points progress is measured against ---------- */
  const pts = (p, secs) => { const out = []; secs.forEach((n, s) => { for (let i = 1; i <= n; i++) out.push(`${p} ${s + 1}.${i}`); }); return out; };
  const SKILLS = ['P1 Q1', 'P1 Q2a', 'P1 Q2b', 'P1 Q3', 'P1 Q4', 'P1 Q5/6', 'P2P Q1', 'P2P Q2', 'P2P Q3', 'P2B Q1', 'P2B Q2', 'P2B Q3/4', 'P3 Q1', 'P3 Q2', 'P3 Q3a', 'P3 Q3b', 'P3 Q3c', 'P3 Q3d'];
  const SPEC = SKILLS.concat(pts('Med', [3, 3, 3, 3]), ['Med factors', 'WF 1', 'WF 2', 'WF 3', 'WF 4', 'WF 5'], pts('P4', [3, 3, 3]), pts('B3', [4, 4, 4]), pts('31', [4, 4, 4, 4]));

  /* ---------- question makers ---------- */
  // A fact question: level, question, right answer, wrong answers, explanation, extras ({ m: marks, text, tt: text title })
  const Q = (l, q, a, w, e, x) => Object.assign({ l, q, a, w, e: Array.isArray(e) ? e : [e] }, x || {});
  const asQ = (it) => { const extra = { marks: it.m || (it.l === 3 ? 2 : 1) }; if (it.text) { extra.text = it.text; extra.textFrom = 0; extra.textTitle = it.tt || ''; }
    return mc(it.q, it.a, shuffle(it.w), it.e, extra); };
  // Each level's questions are split into small groups, so a topic's own questions are not crowded out by the automatic ones.
  const bank = (prefix, items) => {
    const by = {}; items.forEach(it => { (by[it.l] = by[it.l] || []).push(it); }); const out = [];
    Object.keys(by).forEach(l => { const arr = by[l], size = 3;
      for (let c = 0; c * size < arr.length; c++) { const part = arr.slice(c * size, c * size + size); let last = -1;
        out.push({ id: `${prefix}-${l}${String.fromCharCode(97 + c)}`, level: +l, bank: part, make() {
          let k = ri(0, part.length - 1); if (part.length > 1 && k === last) k = (k + 1) % part.length; last = k; return asQ(part[k]); } }); } });
    return out;
  };
  const gen = (id, level, make) => ({ id, level, make });
  const unit = (s) => String(s).split(' ')[0];
  const UNIT_NAME = { Med: 'Medicine in Britain', WF: 'the Western Front', P4: 'the Cold War', B3: 'Henry VIII and his ministers', 31: 'Weimar and Nazi Germany' };

  /* ---------- dates: generated from the master timeline ---------- */
  const parts = (k) => { const [y, m, d] = k.split('-'); return { y: +y, m: m ? +m : 0, d: d ? +d : 0 }; };
  // Two events can be put in order only if their stored dates really differ at a level both of them record.
  const comparable = (a, b) => { const A = parts(a.k), B = parts(b.k); if (A.y !== B.y) return true; if (!A.m || !B.m) return false; if (A.m !== B.m) return true; return !!(A.d && B.d && A.d !== B.d); };
  const before = (a, b) => a.k < b.k;
  const pickChain = (n, first, near, wide) => { // n events, pairwise comparable, starting from `first`
    for (let tries = 0; tries < 60; tries++) { const set = [first];
      for (const pool of [shuffle(near), shuffle(wide)]) for (const e of pool) { if (set.length >= n) break; if (!set.includes(e) && set.every(o => comparable(o, e))) set.push(e); }
      if (set.length >= n) return set; }
    return null;
  };
  const yearOf = (e) => e.k.slice(0, 4);
  const dateGens = (prefix, specs) => {
    const mine = DATES.filter(e => specs.includes(e.s)); if (!mine.length) return [];
    const wide = (e) => DATES.filter(o => o !== e && unit(o.s) === unit(e.s));
    const out = [gen(`${prefix}-dfact`, 1, () => { const e = pick(mine), pool = shuffle(wide(e).filter(o => yearOf(o) !== yearOf(e)));
      if (Math.random() < 0.5) return mc(`When did this happen?\n${e.e}`, e.d, pool.map(o => o.d), [`${e.d}: ${e.e}.`, 'Dates anchor your explanations — examiners reward precise, accurate knowledge.']);
      return mc(`What happened in ${e.d}?`, e.e, pool.map(o => o.e), [`${e.d}: ${e.e}.`]); })];
    if (mine.length + wide(mine[0]).length >= 4) {
      out.push(gen(`${prefix}-dfirst`, 2, () => { const e = pick(mine), set = pickChain(4, e, mine.filter(o => o !== e), wide(e)); if (!set) return null;
        const last = Math.random() < 0.35, sorted = set.slice().sort((a, b) => (a.k < b.k ? -1 : 1)), ans = last ? sorted[3] : sorted[0];
        return mc(`Which of these happened ${last ? 'LAST' : 'FIRST'}?`, ans.e, set.filter(x => x !== ans).map(x => x.e), sorted.map(x => `${x.d}: ${x.e}`)); }));
      out.push(gen(`${prefix}-dorder`, 3, () => { const e = pick(mine), set = pickChain(4, e, mine.filter(o => o !== e), wide(e)); if (!set) return null;
        const shown = shuffle(set), L = ['A', 'B', 'C', 'D'], sorted = shown.slice().sort((a, b) => (a.k < b.k ? -1 : 1));
        const seq = (arr) => arr.map(x => L[shown.indexOf(x)]).join(' → '), right = seq(sorted), wrong = [];
        for (let t = 0; t < 40 && wrong.length < 3; t++) { const w = seq(shuffle(sorted)); if (w !== right && !wrong.includes(w)) wrong.push(w); }
        return mc('Put these events in chronological order, earliest first.', right, wrong, sorted.map(x => `${x.d}: ${x.e}`), { marks: 2, order: sorted.map(x => x.k), text: shown.map((x, i) => `${L[i]}   ${x.e}`).join('\n'), textFrom: 0, textTitle: 'The events' }); }));
    }
    return out;
  };
  const peopleGens = (prefix, specs) => {
    const mine = PEOPLE.filter(p => specs.includes(p.s)); if (!mine.length) return [];
    return [gen(`${prefix}-pfact`, 1, () => { const p = pick(mine), pool = shuffle(PEOPLE.filter(o => o !== p && unit(o.s) === unit(p.s)));
      if (Math.random() < 0.5) return mc(`Who is this?\n${p.a}`, p.n, pool.map(o => o.n), [`${p.n}: ${p.a}.`]);
      return mc(`Which describes ${p.n}?`, p.a, pool.map(o => o.a), [`${p.n}: ${p.a}.`]); })];
  };
  const termGens = (prefix, specs) => {
    const mine = TERMS.filter(t => specs.includes(t.s)); if (!mine.length) return [];
    return [gen(`${prefix}-tfact`, 1, () => { const t = pick(mine), pool = shuffle(TERMS.filter(o => o !== t && unit(o.s) === unit(t.s)));
      if (Math.random() < 0.5) return mc(`What does "${t.t}" mean?`, t.d, pool.map(o => o.d), [`${t.t}: ${t.d}.`, 'Specialist terms used accurately lift answers — and earn SPaG marks on 16-mark essays.']);
      return mc(`Which key term matches this meaning?\n${t.d}`, t.t, pool.map(o => o.t), [`${t.t}: ${t.d}.`]); })];
  };

  /* ---------- sources: provenance, inference, utility, follow-up (Paper 1 Q2, Paper 3 Q1 and Q3a) ---------- */
  const srcBox = (s) => ({ text: s.text, textFrom: 0, textTitle: `${s.label}: ${s.prov}${s.pd ? '' : ' (practice source written for this app)'}` });
  const srcGens = (prefix, specs) => {
    const mine = SRC.filter(s => specs.includes(s.s)); if (!mine.length) return [];
    const others = (s, f) => shuffle(SRC.filter(o => o !== s).map(f).filter(Boolean));
    const out = [gen(`${prefix}-sinf`, 2, () => { const s = pick(mine), [inf, det] = pick(s.infer);
      return mc(`Give one thing you can infer from ${s.label} about ${s.about}. Which is a valid inference?`, inf, shuffle(s.bad), [`Valid inference: ${inf}`, `Supporting detail from the source: ${det}`, 'An inference is what the source SUGGESTS, not what it says word for word — and it must be backed by a detail from the source.'], Object.assign({ marks: 2 }, srcBox(s))); }),
    gen(`${prefix}-snop`, 1, () => { const s = pick(mine), k = pick(['nature', 'origin', 'purpose']);
      const ask = { nature: 'What is the NATURE of this source (what type of source is it)?', origin: 'What is the ORIGIN of this source (who produced it, and when)?', purpose: 'What was the PURPOSE of this source (why was it produced)?' }[k];
      return mc(ask, s[k], others(s, o => o[k] !== s[k] ? o[k] : null), [`${k[0].toUpperCase() + k.slice(1)}: ${s[k]}.`, 'Nature, origin and purpose (NOP) decide how far you can trust a source — and so how useful it is for the enquiry.'], srcBox(s)); }),
    gen(`${prefix}-suse`, 3, () => { const s = pick(mine), good = pick(s.good);
      return mc(`How useful is ${s.label} for an enquiry into ${s.enq}? Which comment would gain the most credit?`, good, shuffle(s.weak), [good, 'Top answers judge usefulness for THIS enquiry, combining what the source says, its provenance (nature, origin, purpose) and your own knowledge of the context.'], Object.assign({ marks: 2 }, srcBox(s))); })];
    const fol = mine.filter(s => s.follow);
    if (fol.length) out.push(gen(`${prefix}-sfol`, 2, () => { const s = pick(fol), f = s.follow;
      return mc(`You want to follow up ${s.label} to find out more about ${s.enq}. Which is the best follow-up plan?`, `Detail: ${f.detail} → Question: ${f.q} → Source: ${f.type}`, shuffle(f.bad), [`Detail I would follow up: ${f.detail}`, `Question I would ask: ${f.q}`, `What type of source I could use: ${f.type}`, `How this might help: ${f.how}`, 'Each part must link to the next — the question must come from the detail, and the source must be able to answer the question.'], Object.assign({ marks: 2 }, srcBox(s))); }));
    return out;
  };
  /* ---------- interpretations (Paper 3 Q3b, Q3c, Q3d) ---------- */
  const intBox = (p) => ({ text: `Interpretation 1 — ${p.i1.who}\n${p.i1.text}\n\nInterpretation 2 — ${p.i2.who}\n${p.i2.text}`, textFrom: 0, textTitle: 'Practice interpretations written for this app' });
  const intGens = (prefix, specs) => {
    const mine = INT.filter(p => specs.includes(p.s)); if (!mine.length) return [];
    return [gen(`${prefix}-idiff`, 2, () => { const p = pick(mine);
      return mc(`Interpretations 1 and 2 give different views about ${p.about}. What is the MAIN difference between the views?`, p.diff, shuffle(p.badDiff), [p.diff, 'Name the main difference in one clear sentence, then support it with a detail from EACH interpretation.'], Object.assign({ marks: 2 }, intBox(p))); }),
      gen(`${prefix}-iwhy`, 3, () => { const p = pick(mine);
        return mc(`Suggest ONE reason why Interpretations 1 and 2 give different views about ${p.about}.`, p.why, shuffle(p.badWhy), [p.why, 'Good reasons: the historians used different sources, or focused on different aspects, groups, places or dates. Saying "one is biased" or "they had different opinions" earns little.'], Object.assign({ marks: 2 }, intBox(p))); }),
      gen(`${prefix}-ijudge`, 3, () => { const p = pick(mine), ok = pick(p.support2);
        return mc(`How far do you agree with Interpretation 2 about ${p.about}? Which piece of own knowledge SUPPORTS Interpretation 2?`, ok, shuffle(p.against2).slice(0, 3), [`Supports Interpretation 2: ${ok}`, `Challenges it: ${p.against2[0]}`, 'In Q3(d), weigh knowledge that supports AND challenges Interpretation 2, then reach a clear judgement.'], Object.assign({ marks: 2 }, intBox(p))); })];
  };

  /* ---------- real papers (opened in the in-app viewer) ---------- */
  const PX = 'https://qualifications.pearson.com/content/dam/pdf/GCSE/History/2016/';
  const PMT = 'https://pmt.physicsandmathstutor.com/download/History/GCSE/Past-Papers/Edexcel/';
  const PAPERS = [
    { name: 'Paper 1 · Medicine & the Western Front · June 2024', note: 'Question paper 1HI0/11 (before 2025, Q1 was one 4-mark "describe two features" question)', url: PX + 'Exam-materials/1hi0-11-que-20240516.pdf', embed: true },
    { name: 'Paper 1 · June 2025 mark scheme', note: 'The first paper in the 2025 format (Q1a + Q1b)', url: PMT + 'Paper-1/June%202025%20MS%20-%20Paper%201%20Option%2011%20Edexcel%20History%20GCSE.pdf', embed: true },
    { name: 'Paper 1 · examiners\' report 2025', note: 'What top answers did and the common mistakes', url: PX + 'Exam-materials/1hi0-11-pef-20250821.pdf', embed: true },
    { name: 'Paper 2 · Cold War (P4) · June 2025 mark scheme', note: 'Includes the new Q1a/Q1b consequence questions', url: PMT + 'Paper-2/June%202025%20MS%20-%20Paper%202%20Option%20P4%20Edexcel%20History%20GCSE.pdf', embed: true },
    { name: 'Paper 2 · Cold War (P4) · examiners\' report 2025', note: 'Consequence, narrative and importance — what examiners rewarded', url: PX + 'Exam-materials/1hi0-p4-pef-20250821.pdf', embed: true },
    { name: 'Paper 2 · Henry VIII (B3) · June 2024 mark scheme', note: 'Henry VIII and his ministers, 1509–40', url: PMT + 'Paper-2/June%202024%20MS%20-%20Paper%202%20Option%20B3%20Edexcel%20History%20GCSE.pdf', embed: true },
    { name: 'Paper 2 · Henry VIII (B3) · examiners\' report 2025', note: 'Includes the new 2-mark "describe one feature" questions', url: PX + 'Exam-materials/1hi0-b3-pef-20250821.pdf', embed: true },
    { name: 'Paper 3 · Weimar & Nazi Germany · June 2025 mark scheme', note: 'Inference, explain why, sources and interpretations', url: PMT + 'Paper-3/June%202025%20MS%20-%20Paper%203%20Option%2031%20Edexcel%20History%20GCSE.pdf', embed: true },
    { name: 'Paper 3 · Weimar & Nazi Germany · examiners\' report 2025', note: 'How interpretations answers were marked', url: PX + 'Exam-materials/1hi0-31-pef-20250821.pdf', embed: true },
    { name: 'Every 1HI0 past paper and mark scheme', note: 'Maths Genie\'s History paper library — find options 11, P4, B3 and 31 (opens separately)', url: 'https://mathsgenie.co.uk/gcse/history/edexcel/papers', embed: false },
    { name: 'Pearson 1HI0 specification (Issue 6)', note: 'The official content for exams from 2026', url: PX + 'specification-and-sample-assessments/gcse-9-1-history-specification.pdf', embed: true },
    { name: 'Pearson guide to Paper 3 (2025)', note: 'The official guide to the sources and interpretations questions', url: PX + 'Teaching-and-learning-materials/gcse-history-paper-3-guide.pdf', embed: true },
    { name: 'Pearson GCSE History home page', note: 'Specification, sample papers and every past paper (opens separately)', url: 'https://qualifications.pearson.com/en/qualifications/edexcel-gcses/history-2016.html', embed: false }
  ];
  const BY = { P1: [0, 1, 2, 9], P4: [3, 4, 9], B3: [5, 6, 9], P3: [7, 8, 11, 9], G: [10, 9, 12] };

  const register = (rid, topics) => { const W = window.MU_CONTENT.history, reg = W.regions.find(r => r.id === rid);
    topics.forEach(t => { t.sources = (BY[t.paper] || BY.G).map(i => PAPERS[i]); delete t.paper; }); reg.topics = reg.built ? reg.topics.concat(topics) : topics; reg.built = true; };

  // Build a topic. learn = { read: [...], ex: [question, [steps], answer], tip, models: [[label, text, why]] }
  // auto: add date, people, key-term, source and interpretation questions for the topic's specification points.
  const L = window.MU_LEARN = window.MU_LEARN || {};
  const topic = (o) => { const gens = (o.gens || []).slice(), sp = o.spec || [], ds = o.dates || sp;
    if (o.auto !== false) { gens.push(...dateGens(o.id, ds), ...peopleGens(o.id, sp), ...termGens(o.id, sp), ...srcGens(o.id, sp), ...intGens(o.id, sp)); }
    const t = { id: o.id, title: o.title, grade: o.grade, spec: sp, blurb: o.blurb, videos: o.videos || [], cards: o.cards.map(c => ({ title: c[0], lines: c.slice(1) })),
      flash: o.flash.map(x => ({ f: x[0], b: x[1] })), gens: gens.map(g => ({ id: g.id, level: g.level, bank: g.bank, make: () => { let q = null; for (let i = 0; i < 6 && !q; i++) q = g.make(); return q; } })), paper: o.paper || 'G' };
    if (o.writing) t.writing = o.writing;
    if (o.learn) { const l = o.learn; L[o.id] = { read: l.read, example: l.ex ? { q: l.ex[0], steps: l.ex[1], a: l.ex[2] } : null, watch: l.tip,
      models: l.models ? l.models.map(m => ({ label: m[0], text: m[1], why: m[2] })) : null }; }
    return t; };

  window.HISTQ = { SPEC, Q, bank, gen, register, topic, dateGens, peopleGens, termGens, srcGens, intGens, comparable, before, mc, ri, pick, shuffle, PAPERS, UNIT_NAME };

  const soon = (title, spec, grade) => ({ title, spec, grade, soon: true });
  const R = (id, name, grades, topics) => ({ id, name, grades, topics, built: false });
  window.MU_CONTENT = window.MU_CONTENT || {};
  window.MU_CONTENT.history = {
    id: 'history', name: 'History', board: 'Edexcel 1HI0', spec: SPEC, strictSpec: true,
    regions: [
      R('h1', 'The Exam Room · Every Question Type', '1–9', [soon('Paper 1 skills', ['P1 Q1'], '1–5')]),
      R('h2', 'Medicine · Medieval England, c1250–c1500', '1–9', [soon('Ideas about cause', ['Med 1.1'], '1–4')]),
      R('h3', 'Medicine · The Renaissance, c1500–c1700', '1–9', [soon('Continuity and change', ['Med 2.1'], '2–5')]),
      R('h4', 'Medicine · c1700–c1900', '1–9', [soon('Germ theory', ['Med 3.1'], '2–5')]),
      R('h5', 'Medicine · Modern Britain, c1900–present', '1–9', [soon('Causes and diagnosis', ['Med 4.1'], '2–5')]),
      R('h6', 'Medicine · Factors, Change & Continuity', '4–9', [soon('The factors', ['Med factors'], '4–7')]),
      R('h7', 'The Western Front, 1914–18', '1–9', [soon('The front line', ['WF 1'], '1–4')]),
      R('h8', 'Cold War · Origins, 1941–58', '1–9', [soon('The Grand Alliance', ['P4 1.1'], '1–4')]),
      R('h9', 'Cold War · Crises, 1958–70', '1–9', [soon('Berlin', ['P4 2.1'], '2–5')]),
      R('h10', 'Cold War · Détente to Collapse, 1970–91', '1–9', [soon('Détente', ['P4 3.1'], '2–5')]),
      R('h11', 'Henry VIII · The King and Wolsey, 1509–29', '1–9', [soon('Renaissance prince', ['B3 1.1'], '1–4')]),
      R('h12', 'Henry VIII · Cromwell and the Marriages, 1529–40', '1–9', [soon('Cromwell\'s rise', ['B3 2.1'], '2–5')]),
      R('h13', 'Henry VIII · The Reformation and Rebellion', '1–9', [soon('The break with Rome', ['B3 3.1'], '2–5')]),
      R('h14', 'Germany · The Weimar Republic, 1918–29', '1–9', [soon('Origins', ['31 1.1'], '1–4')]),
      R('h15', 'Germany · Hitler\'s Rise, 1919–33', '1–9', [soon('The early party', ['31 2.1'], '1–4')]),
      R('h16', 'Germany · Nazi Control, 1933–39', '1–9', [soon('Creating a dictatorship', ['31 3.1'], '2–5')]),
      R('h17', 'Germany · Life in Nazi Germany, 1933–39', '1–9', [soon('Women', ['31 4.1'], '2–5')]),
      R('h18', 'The Timeline Vault · Dates, People & Terms', '1–9', [soon('Medicine timeline', ['Med 1.1'], '1–6')])
    ]
  };
})();
