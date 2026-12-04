/* Mario's Universe — Computer Science world (OCR GCSE J277), shared helpers and the map of regions.
   Videos: Craig'n'Dave "GCSE (J277): OCR Specification Order" playlist.
   Questions are written for this app. Number questions are worked out by code. */
(function () {
  const { ri, pick, shuffle, mc, num, show } = window.MUQ;

  // The 26 sub-sections of the OCR J277 specification
  const SPEC = ['1.1.1', '1.1.2', '1.1.3', '1.2.1', '1.2.2', '1.2.3', '1.2.4', '1.2.5', '1.3.1', '1.3.2', '1.4.1', '1.4.2', '1.5.1', '1.5.2', '1.6.1',
    '2.1.1', '2.1.2', '2.1.3', '2.2.1', '2.2.2', '2.2.3', '2.3.1', '2.3.2', '2.4.1', '2.5.1', '2.5.2'];

  const V = (id, title, gens) => ({ id, title, by: "Craig'n'Dave", gens: gens || null });

  // A fact question: level, question, right answer, wrong answers, explanation, extras ({ m: marks, code })
  const Q = (l, q, a, w, e, x) => Object.assign({ l, q, a, w, e: Array.isArray(e) ? e : [e] }, x || {});

  // Turn a list of fact questions into question makers, one per level. Never the same question twice in a row.
  const bank = (prefix, items) => {
    const by = {}; items.forEach(it => { (by[it.l] = by[it.l] || []).push(it); });
    return Object.keys(by).map(l => { const arr = by[l]; let last = -1;
      return { id: `${prefix}-${l}`, level: +l, bank: arr, make() {
        let k = ri(0, arr.length - 1); if (arr.length > 1 && k === last) k = (k + 1) % arr.length; last = k; const it = arr[k];
        const extra = { marks: it.m || (it.l === 3 ? 2 : 1) }; if (it.code) extra.code = it.code;
        return mc(it.q, it.a, shuffle(it.w), it.e, extra); } }; });
  };
  const ids = (gens) => gens.map(g => g.id);

  const SRC1 = [
    { name: 'PMT · Computer systems', note: 'Revision notes and questions for Paper 1', url: 'https://www.physicsandmathstutor.com/computer-science-revision/gcse-ocr/computer-systems/', embed: true },
    { name: 'OCR Paper 1 past papers', note: 'J277/01 papers with mark schemes', url: 'https://www.physicsandmathstutor.com/past-papers/gcse-computer-science/ocr-paper-1/', embed: true }];
  const SRC2 = [
    { name: 'PMT · Algorithms & programming', note: 'Revision notes and questions for Paper 2', url: 'https://www.physicsandmathstutor.com/computer-science-revision/gcse-ocr/computational-thinking-algorithms-and-programming/', embed: true },
    { name: 'OCR Paper 2 past papers', note: 'J277/02 papers with mark schemes', url: 'https://www.physicsandmathstutor.com/past-papers/gcse-computer-science/ocr-paper-2/', embed: true }];

  const register = (rid, topics) => { const W = window.MU_CONTENT.cs, reg = W.regions.find(r => r.id === rid);
    const paper2 = +rid.slice(1) >= 7; topics.forEach(t => { t.sources = paper2 ? SRC2 : SRC1; }); reg.topics = topics; reg.built = true; };

  window.CSQ = { SPEC, V, Q, bank, ids, register, ri, pick, shuffle, mc, num, show };

  const soon = (title, spec, grade) => ({ title, spec, grade, soon: true });
  const R = (id, name, grades, topics) => ({ id, name, grades, topics, built: false });
  window.MU_CONTENT = window.MU_CONTENT || {};
  window.MU_CONTENT.cs = {
    id: 'cs', name: 'Computer Science', board: 'OCR J277', spec: SPEC,
    regions: [
      R('c1', 'Systems Architecture', '2–5', [soon('The CPU', ['1.1.1'], '2–5'), soon('CPU performance', ['1.1.2'], '3–5'), soon('Embedded systems', ['1.1.3'], '2–4')]),
      R('c2', 'Memory & Storage', '2–5', [soon('Primary storage', ['1.2.1'], '2–5'), soon('Secondary storage', ['1.2.2'], '2–5')]),
      R('c3', 'Data Representation', '2–7', [soon('Units & capacity', ['1.2.3'], '2–5')]),
      R('c4', 'Networks', '2–6', [soon('Networks', ['1.3.1'], '2–5')]),
      R('c5', 'Security & Systems Software', '2–6', [soon('Threats', ['1.4.1'], '2–5')]),
      R('c6', 'Impacts of Technology', '3–7', [soon('Ethics & law', ['1.6.1'], '3–7')]),
      R('c7', 'Algorithms', '2–8', [soon('Computational thinking', ['2.1.1'], '2–4')]),
      R('c8', 'Programming', '2–8', [soon('Programming fundamentals', ['2.2.1'], '2–5')]),
      R('c9', 'Robust Programs', '3–7', [soon('Defensive design', ['2.3.1'], '3–6')]),
      R('c10', 'Logic & Languages', '2–7', [soon('Boolean logic', ['2.4.1'], '2–6')])
    ]
  };
})();
