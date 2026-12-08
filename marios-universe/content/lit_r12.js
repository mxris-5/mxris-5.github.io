/* Quillhaven — Region 12 (The Examination Hall): exam game plans, self-marking, and mixed quotation drills across every text.
   Written for this app. Real AQA papers are linked in the Past-paper vault. */
(function () {
  const { Q, bank, T, register, quoteGens, QS, QM, pick, shuffle, mc } = window.LITQ;

  const n = (w) => QS.filter(q => q.w === w).length;
  const p1 = bank('lt-x1', [
    Q(1, 'How many questions do you answer on Paper 1?', 'Two — one on Macbeth, one on A Christmas Carol', ['One', 'Three', 'Four'], 'Each starts from a printed extract.'),
    Q(1, 'Which Paper 1 question carries 4 extra marks for SPaG?', 'Macbeth', ['A Christmas Carol', 'Both', 'Neither'], '34 marks for Macbeth; 30 for the Carol.'),
    Q(2, 'You have 10 minutes left and are mid-way through your Carol essay. What is the best move?', 'Write one more short paragraph on the ending, then a one-line conclusion', ['Go back and rewrite Macbeth', 'Start a new essay plan', 'Stop writing and read through'], 'An ending that answers the question is worth more than polish.'),
    Q(2, 'What should your Paper 1 plan include for each essay?', 'A thesis, 3–4 points moving through the text, the quotations for each, and context to weave in', ['A full first draft', 'Every quotation you know', 'Only the extract'], 'Five minutes of planning per essay.'),
    Q(3, 'The question asks about "Macbeth\'s relationship with Lady Macbeth". The extract is Act 1 Scene 7. Which whole-play moment best develops the idea?', 'Act 3 Scene 2, where Macbeth shuts her out — "Be innocent of the knowledge, dearest chuck"', ['Act 4 Scene 1, the apparitions', 'Act 2 Scene 4, the Old Man', 'Act 1 Scene 1, the witches'], 'Show the relationship changing.'),
    Q(3, 'Which conclusion is most effective?', 'Ultimately, Dickens makes Scrooge\'s redemption a challenge to his readers: if this "covetous, old sinner" can change, so can they', ['In conclusion, Scrooge changes', 'That is the end of my essay', 'I think A Christmas Carol is a good story'], 'Returns to purpose with a final insight.')
  ]);
  const p2 = bank('lt-x2', [
    Q(1, 'In Paper 2 Section A (Animal Farm), how many questions do you answer?', 'One, chosen from two', ['Both', 'Three', 'One, with an extract'], 'Read both, pick the one you can argue best.'),
    Q(1, 'What is the order of Paper 2?', 'Animal Farm → anthology comparison → unseen Q1 and Q2', ['Unseen → Animal Farm → anthology', 'Anthology → unseen → Animal Farm', 'Animal Farm only'], 'Many students do the sections in this order with about 45 minutes each.'),
    Q(2, 'How should you choose between the two Animal Farm questions?', 'Pick the one where you can quickly list a thesis and four quotations from across the novella', ['Pick the shorter question', 'Always pick the first one', 'Pick the one about your favourite character'], 'Evidence decides.'),
    Q(2, 'In the anthology question, the printed poem is "Follower". Which second poem gives the richest comparison?', 'Mother, any distance — both show a parent–child relationship and growing up', ['Love\'s Philosophy', 'Neutral Tones', 'Porphyria\'s Lover'], 'Choose a poem that shares an idea but differs in method.'),
    Q(3, 'You are running out of time on unseen Q2. What earns the most marks?', 'Two sharp comparisons of methods with a quotation from each poem', ['Context about both poets', 'A summary of both poems', 'One long paragraph about poem 1'], 'Q2 is AO2 only.'),
    Q(3, 'Why do AO4 marks matter so much on Animal Farm?', '4 of 34 marks are for spelling, punctuation and vocabulary — easy marks if you leave 3 minutes to check', ['They do not count', 'They are worth half the marks', 'They only count if you finish'], 'Check names (Napoleon, Squealer), apostrophes and capital letters.')
  ]);
  // Mixed recall across every text: which text / poem is this from?
  const textGen = { id: 'lt-xm-text', level: 1, make() { const q = pick(QS.filter(x => x.w !== 'poem')); const ans = QM.TEXTS[q.w];
    const out = mc(`Which text is this from? “${q.t}”`, ans, shuffle(Object.values(QM.TEXTS).filter(t => t !== ans)), [`${ans} · ${q.where} · ${q.sp}.`, q.n]); out.meta = { kind: 'text', qid: q.id }; return out; } };
  const mixed = bank('lt-xm', [
    Q(2, 'Which pair of quotations shows a character "unable to wash away" guilt?', '"Will all great Neptune\'s ocean wash this blood…" and "Out, damned spot!"', ['"I wear the chain I forged in life" and "Mankind was my business"', '"Four legs good" and "two legs better"', '"In silence and tears" and "With silence and tears"'], 'Macbeth (2.2) and Lady Macbeth (5.1).'),
    Q(3, 'Which writer is most directly attacking the idea of a "surplus population"?', 'Dickens', ['Shakespeare', 'Orwell', 'Hardy'], 'Scrooge echoes Malthus — then hears his words thrown back at him.'),
    Q(3, 'Which two texts both end with a return to an earlier order — one hopeful, one bleak?', 'Macbeth (order restored under Malcolm) and Animal Farm (back to Manor Farm, the pigs now the men)', ['Love\'s Philosophy and Sonnet 29', 'A Christmas Carol and Follower', 'Neutral Tones and Winter Swans'], 'Cyclical structures with opposite meanings.')
  ]);

  register('l12', [
    T({ id: 'lt-mock-p1', title: 'Paper 1 game plan', grade: '4–9', spec: ['Paper 1 exam', 'AO1', 'AO4'], blurb: 'Macbeth and A Christmas Carol against the clock — then mark yourself like an examiner.', src: 'skills', writing: 1,
      cards: [['1 h 45 · 64 marks', '0:00 Read the Macbeth question and extract; plan (5 min).', '0:05 Write Macbeth (about 45 min).', '0:50 Read the Carol question and extract; plan (5 min).', '0:55 Write the Carol (about 45 min).', '1:40 Check SPaG on Macbeth.'], ['Mini mock', 'In the Essay studio, do one Macbeth task and one Carol task back to back. Then tick the checklist honestly.'], ['Self-marking', 'Use the AO checklist. Then compare with the model: what did it do that you did not?']],
      flash: [['Paper 1 time', '1 h 45'], ['Macbeth', '30 + 4 marks'], ['Carol', '30 marks'], ['Plan', '5 minutes per essay'], ['Last minutes', 'Check SPaG on Macbeth']],
      gens: p1.concat(quoteGens('lt-x1', q => q.w === 'mac' || q.w === 'acc', ['who', 'where', 'note'])),
      learn: { read: ['The best practice for Paper 1 is a timed essay. Open the Essay studio, choose a Macbeth task, and set the clock. Then mark it against the checklist and read the model.', 'Do this once a week and your score history will show you exactly which AO needs work.'], tip: 'Real AQA papers are in the Past-paper vault — use the Macbeth and Christmas Carol questions only.' } }),
    T({ id: 'lt-mock-p2', title: 'Paper 2 game plan', grade: '4–9', spec: ['Paper 2 exam', 'AO1', 'AO4'], blurb: 'Animal Farm, the anthology and the unseen — 2 h 15 in three 45-minute blocks.', src: 'skills', writing: 1,
      cards: [['2 h 15 · 96 marks', 'Section A · Animal Farm: about 45 min (30 + 4).', 'Section B · Anthology: about 45 min (30).', 'Section C · Unseen: about 30 min Q1 (24) + 15 min Q2 (8).'], ['Before the exam', 'Know four "go-to" Animal Farm quotations for power, propaganda, class and the ending.', 'Know three quotations for every anthology poem.'], ['Mini mock', 'Essay studio: one Animal Farm task, one poetry task and one unseen pair, back to back.']],
      flash: [['Paper 2 time', '2 h 15'], ['Animal Farm', '30 + 4 · no extract'], ['Anthology', '30 · one poem printed'], ['Unseen Q1', '24'], ['Unseen Q2', '8 · methods only']],
      gens: p2.concat(quoteGens('lt-x2', q => q.w === 'af' || q.w === 'poem', ['who', 'where', 'note'])),
      learn: { read: ['Paper 2 is long. Split it into three equal blocks and stick to them — the unseen poetry is worth 32 marks, so do not leave it squeezed into ten minutes.', 'Because Animal Farm has no extract and the second anthology poem is not printed, this paper tests memory more than any other. The Quote Vault and review deck are your best training.'], tip: 'Write the finish time for each section at the top of your answer booklet.' } }),
    T({ id: 'lt-mock-mix', title: 'The grand quote gauntlet', grade: '3–9', spec: ['Macbeth: quotations', 'Carol: quotations', 'Animal Farm: quotations', 'Poetry comparison'], blurb: 'Every quotation from every text, shuffled together — the final memory test.', src: 'skills',
      cards: [['How it works', 'Quotations from Macbeth, A Christmas Carol, Animal Farm and the anthology, mixed.', 'You must know the text, the speaker, the location and a word to analyse.'], ['Target', 'Grade 9 students can recall a quotation for any theme in any text within ten seconds.']],
      flash: [['Macbeth bank', `${n('mac')} quotations`], ['Carol bank', `${n('acc')} quotations`], ['Animal Farm bank', `${n('af')} quotations`], ['Anthology bank', `${n('poem')} quotations, 2–5 per poem`]],
      gens: [textGen].concat(mixed, quoteGens('lt-xm', () => true)),
      learn: { read: ['This is the final memory test: every quotation in Quillhaven, shuffled. Use it in time trials to build speed.'], tip: 'Missed one? It goes into your review deck and comes back until you know it.' } })
  ]);
})();
