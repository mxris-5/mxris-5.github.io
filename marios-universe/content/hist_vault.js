/* Chronos · Region 18 — The Timeline Vault: every key date, person and term from all five units, drilled with
   generated questions (date, chronological order, first/last, who-did-what, key terms). Wrong answers go into the
   app's review deck, which brings them back on a spaced-repetition schedule. All built from hist_dates.js. */
(function () {
  const { register, dateGens, peopleGens, termGens } = window.HISTQ;
  const D = window.HIST_DATES || [];
  const unitOf = (s) => String(s).split(' ')[0];
  // Cards: the unit's timeline in date order, in chunks of 7. Flashcards: event → date.
  const vault = (id, title, grade, unit, blurb) => {
    const ds = D.filter(e => unitOf(e.s) === unit).slice().sort((a, b) => (a.k < b.k ? -1 : 1)), specs = Array.from(new Set(ds.map(e => e.s)));
    const cards = []; for (let i = 0; i < ds.length; i += 7) { const part = ds.slice(i, i + 7); cards.push({ title: `${part[0].d} – ${part[part.length - 1].d}`, lines: part.map(e => `${e.d}: ${e.e}`) }); }
    const step = Math.max(1, Math.floor(ds.length / 12)), flash = ds.filter((e, i) => i % step === 0).slice(0, 14).map(e => ({ f: e.e, b: e.d }));
    window.MU_LEARN[id] = { read: [`This vault holds ${ds.length} dated events for ${blurb}. Every question here is generated from the same timeline, and every order question is checked against the stored dates.`,
      `How to learn dates so they stick: (1) learn a few anchor dates first; (2) hang other events on them — "two years after…"; (3) always learn WHY one event led to the next; (4) come back tomorrow, then in three days, then in a week. The review deck does this for you — anything you get wrong comes back sooner.`,
      `In the exam, a precise date or figure is often the difference between a general answer and a top-level one.`],
      example: null, watch: 'Anchor dates first, then hang the rest on them — and say why each event led to the next.' };
    return { id, title, grade, spec: [`Vault · ${unit}`], blurb: `${ds.length} dated events — dates, order, people and key terms.`, videos: [], cards, flash,
      gens: [...dateGens(id, specs), ...peopleGens(id, specs), ...termGens(id, specs)].map(g => ({ id: g.id, level: g.level, make: () => { let q = null; for (let i = 0; i < 6 && !q; i++) q = g.make(); return q; } })),
      sources: (window.HISTQ.PAPERS || []).filter((p, i) => i === 10 || i === 9) };
  };
  window.MU_LEARN = window.MU_LEARN || {};
  register('h18', [
    vault('hv1', 'Medicine timeline, c1250–present', '1–9', 'Med', 'Medicine in Britain'),
    vault('hv2', 'Western Front timeline, 1898–1918', '1–9', 'WF', 'the British sector of the Western Front'),
    vault('hv3', 'Cold War timeline, 1941–91', '1–9', 'P4', 'superpower relations and the Cold War'),
    vault('hv4', 'Henry VIII timeline, 1491–1540', '1–9', 'B3', 'Henry VIII and his ministers'),
    vault('hv5', 'Germany timeline, 1918–39', '1–9', '31', 'Weimar and Nazi Germany')
  ]);
})();
