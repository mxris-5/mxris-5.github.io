/* Mario's Universe — English Literature world "Quillhaven" (AQA GCSE English Literature 8702).
   Set texts: Macbeth · A Christmas Carol · Animal Farm · AQA anthology "Love and Relationships" · unseen poetry.
   Exam format checked against the AQA 8702 specification ("Specification at a glance": all papers closed book).
   Every question, explanation, essay task, checklist and model answer is written for this app.
   Quotation drills are generated from content/lit_quotes.js (checked by tests/lit_check.js). */
(function () {
  const { ri, pick, shuffle, mc } = window.MUQ;
  const QS = window.LIT_QUOTES, QM = window.LIT_QMETA, EX = window.LIT_EX;
  Object.values(EX).forEach(x => { x.text = x.text.replace(/\s+$/, ''); });

  // What the world measures progress against: the four assessment objectives, every set text strand and both papers.
  const SPEC = ['AO1', 'AO2', 'AO3', 'AO4', 'Essay method', 'Literary terms',
    'Macbeth: plot', 'Macbeth: characters', 'Macbeth: themes', 'Macbeth: context', 'Macbeth: quotations',
    'Carol: plot', 'Carol: characters', 'Carol: themes', 'Carol: context', 'Carol: quotations',
    'Animal Farm: plot', 'Animal Farm: allegory', 'Animal Farm: themes', 'Animal Farm: methods', 'Animal Farm: context', 'Animal Farm: quotations',
    'Poems 1–5', 'Poems 6–10', 'Poems 11–15', 'Poetry comparison', 'Unseen Q1', 'Unseen Q2', 'Paper 1 exam', 'Paper 2 exam'];

  const V = (id, title, gens) => ({ id, title, by: 'Mr Bruff', gens: gens || null });
  // A fact question: level, question, right answer, wrong answers, explanation, extras ({ m: marks, x: extract key, lines: [from, to] })
  const Q = (l, q, a, w, e, x) => Object.assign({ l, q, a, w, e: Array.isArray(e) ? e : [e] }, x || {});
  const bank = (prefix, items) => {
    const by = {}; items.forEach(it => { (by[it.l] = by[it.l] || []).push(it); });
    return Object.keys(by).map(l => { const arr = by[l]; let last = -1;
      return { id: `${prefix}-${l}`, level: +l, bank: arr, make() {
        let k = ri(0, arr.length - 1); if (arr.length > 1 && k === last) k = (k + 1) % arr.length; last = k; const it = arr[k];
        const extra = { marks: it.m || (it.l === 3 ? 2 : 1) };
        if (it.x) { const X = EX[it.x]; extra.text = it.lines ? X.text.split('\n').slice(it.lines[0] - 1, it.lines[1]).join('\n') : X.text; extra.textFrom = it.lines ? it.lines[0] : 1; extra.textTitle = X.title; }
        return mc(it.q, it.a, shuffle(it.w), it.e, extra); } }; });
  };

  /* ---------- quotation drills, generated from the bank ---------- */
  const TH = {
    mac: ['ambition', 'power', 'guilt', 'supernatural', 'kingship', 'gender', 'appearance', 'order', 'violence'],
    acc: ['redemption', 'responsibility', 'poverty', 'family', 'christmas', 'greed', 'isolation'],
    af: ['power', 'propaganda', 'class', 'violence', 'betrayal', 'education'],
    poem: Array.from(new Set(QS.filter(q => q.w === 'poem').flatMap(q => q.th)))
  };
  const THN = { appearance: 'Appearance vs reality', order: 'Order and disorder', christmas: 'Christmas spirit', 'parent-child': 'Parents and children', 'secret love': 'Secret love', 'romantic love': 'Romantic love', supernatural: 'The supernatural', class: 'Class and inequality', education: 'Education and knowledge' };
  const thName = (t) => THN[t] || t.charAt(0).toUpperCase() + t.slice(1);
  const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const wordRe = (k) => new RegExp(`(^|[^A-Za-z'’])${reEsc(k)}(?=$|[^A-Za-z'’])`);
  const blank = (q) => q.t.replace(wordRe(q.k), (m, p) => p + '_____');
  const words = (s) => s.toLowerCase().replace(/[^a-z' ]/g, ' ').split(/\s+/);
  const initials = (s) => s.split(/(\s+|\/)/).map(w => /\S/.test(w) && w !== '/' ? w.replace(/^([^A-Za-z]*)([A-Za-z])[A-Za-z'’\-]*/, '$1$2_') : w).join('');
  const qtext = (q) => `“${q.t}”`;
  const by = (q) => q.w === 'poem' ? QM.POEMS[q.loc] : q.sp;
  const AF_CH = Array.from({ length: 10 }, (_, i) => `Chapter ${i + 1}`), ACC_ST = ['Preface', 'Stave 1', 'Stave 2', 'Stave 3', 'Stave 4', 'Stave 5'];
  const placesFor = (w) => w === 'af' ? AF_CH : w === 'acc' ? ACC_ST : w === 'poem' ? Object.values(QM.POEMS) : Array.from(new Set(QS.filter(x => x.w === 'mac').map(x => x.where)));
  const tag = (q, kind) => { q.meta = Object.assign({ kind }, q.meta || {}); return q; };

  const qGen = {
    fill: (q) => { const others = shuffle(QS.filter(x => x.w === q.w && x.k.toLowerCase() !== q.k.toLowerCase() && !words(q.t).includes(x.k.toLowerCase())).map(x => x.k));
      return tag(mc(`Complete the quotation (${q.where} · ${by(q)}):\n“${blank(q)}”`, q.k, others, [`“${q.t}”`, q.n]), 'fill'); },
    who: (q) => { if (q.w === 'poem') { const ans = QM.POEMS[q.loc]; return tag(mc(`Which poem is this from? ${qtext(q)}`, ans, shuffle(Object.values(QM.POEMS).filter(p => p !== ans)), [`${ans} — ${q.sp}.`, q.n]), 'who'); }
      const ans = q.sp; return tag(mc(`Who says this? ${qtext(q)}`, ans, shuffle(Array.from(new Set(QS.filter(x => x.w === q.w && x.sp !== ans).map(x => x.sp)))), [`${ans} · ${q.where}.`, q.n]), 'who'); },
    where: (q) => tag(mc(`Where in ${QM.TEXTS[q.w]} does this come from? ${qtext(q)}`, q.where, shuffle(placesFor(q.w).filter(p => p !== q.where)), [`${q.where} · ${q.w === 'poem' ? q.sp : 'spoken by ' + q.sp}.`, q.n]), 'where'),
    theme: (q) => { const ans = thName(q.th[0]); return tag(mc(`Which of these themes does this quotation link to? ${qtext(q)}`, ans, shuffle(TH[q.w].filter(t => !q.th.includes(t)).map(thName)), [`${ans}${q.th.length > 1 ? ` (also: ${q.th.slice(1).map(thName).join(', ')})` : ''}.`, q.n]), 'theme'); },
    first: (q) => { const iq = initials(q.t); const others = shuffle(QS.filter(x => x.w === q.w && x !== q && initials(x.t) !== iq).map(x => x.t));
      return tag(mc(`First-letter recall. Which quotation is this?\n${iq}`, q.t, others, [`${q.where} · ${by(q)}.`, 'Say it aloud three times, then cover it and write it out.']), 'first'); },
    note: (q) => tag(mc(`Pick the most perceptive analysis of ${qtext(q)} (${by(q)})`, q.n, shuffle(QS.filter(x => x.w === q.w && x !== q && !x.ch.some(c => q.ch.includes(c))).map(x => x.n)), ['The best analysis zooms in on this quotation\'s own words and links them to the writer\'s purpose.']), 'note')
  };
  // One question maker per drill type, drawing from the quotations that pass the filter. Never the same quotation twice in a row.
  const quoteGens = (prefix, filter, kinds) => { const pool = QS.filter(filter); let last = null;
    const LV = { fill: 1, who: 1, where: 2, first: 2, theme: 2, note: 3 };
    return (kinds || ['fill', 'who', 'where', 'first', 'theme', 'note']).map(k => ({ id: `${prefix}-q${k}`, level: LV[k], quotes: pool, make() {
      let q = pick(pool); if (pool.length > 1 && q === last) q = pick(pool.filter(x => x !== q)); last = q; const out = qGen[k](q); out.meta.qid = q.id; return out; } })); };

  const ids = (gens) => gens.map(g => g.id);

  /* ---------- sources shown on each topic (real exam questions, opened inside the app) ---------- */
  const SRC = {
    p1: { name: 'AQA 8702 Paper 1 past papers (PMT)', note: 'Every Paper 1 with mark schemes', url: 'https://www.physicsandmathstutor.com/?p=14244', embed: true },
    aqa: { name: 'AQA 8702 assessment resources', note: 'Official past papers, mark schemes and examiner reports (opens separately)', url: 'https://www.aqa.org.uk/subjects/english/gcse/english-literature-8702/assessment-resources', embed: false },
    spec: { name: 'AQA 8702 specification at a glance', note: 'The official exam format (opens separately)', url: 'https://www.aqa.org.uk/subjects/english/gcse/english-literature-8702/specification/specification-at-a-glance', embed: false },
    mac: { name: 'PMT · Macbeth revision', note: 'Summaries, character and theme notes, exam questions', url: 'https://www.physicsandmathstutor.com/english-revision/gcse-aqa/macbeth/', embed: true },
    rev: { name: 'PMT · AQA GCSE English revision', note: 'Notes and past questions for every set text', url: 'https://www.physicsandmathstutor.com/english-revision/gcse-aqa/', embed: true },
    bruffAcc: { name: 'Mr Bruff · A Christmas Carol playlist', note: 'The full video series on YouTube (opens separately)', url: 'https://www.youtube.com/playlist?list=PLqGFsWf-P-cBhNFIdX59nQmTodoDmDQsh', embed: false }
  };
  const SRCS = { skills: [SRC.p1, SRC.aqa, SRC.spec], mac: [SRC.mac, SRC.p1, SRC.aqa], acc: [SRC.rev, SRC.bruffAcc, SRC.p1, SRC.aqa], af: [SRC.rev, SRC.aqa], poem: [SRC.rev, SRC.aqa], unseen: [SRC.aqa, SRC.rev] };

  // Build a topic. learn = { read: [...], ex: [question, [steps], answer], tip, models: [[label, text, why]], x: extract key }
  const L = window.MU_LEARN = window.MU_LEARN || {};
  const T = (o) => { const t = { id: o.id, title: o.title, grade: o.grade, spec: o.spec, blurb: o.blurb, videos: o.videos || [],
    cards: o.cards.map(c => ({ title: c[0], lines: c.slice(1) })), flash: o.flash.map(x => ({ f: x[0], b: x[1] })), gens: o.gens, src: o.src || 'skills' };
    if (o.writing) t.writing = o.writing;
    if (o.learn) { const l = o.learn; L[o.id] = { read: l.read, example: l.ex ? { q: l.ex[0], steps: l.ex[1], a: l.ex[2] } : null, watch: l.tip,
      models: l.models ? l.models.map(m => ({ label: m[0], text: m[1], why: m[2] })) : null, text: l.x ? EX[l.x].text : null, textTitle: l.x ? EX[l.x].title : null }; }
    return t; };
  const register = (rid, topics) => { const W = window.MU_CONTENT.englit, reg = W.regions.find(r => r.id === rid);
    topics.forEach(t => { t.sources = SRCS[t.src] || SRCS.skills; delete t.src; });
    reg.topics = reg.built ? reg.topics.concat(topics) : topics; reg.built = true; };

  window.LITQ = { SPEC, V, Q, bank, ids, T, register, EX, QS, QM, TH, thName, quoteGens, qGen, blank, initials, ri, pick, shuffle, mc };

  /* ---------- timed essays (Writing studio) — tasks, checklists and models written for this app ---------- */
  const C30 = [
    ['AO1 · My opening gives a clear argument about what the writer is doing and why', 3], ['AO1 · Every paragraph moves my argument on — no plot retelling', 3],
    ['AO1 · I wrote about the extract AND the whole text (or both poems)', 3], ['AO1 · Short, precise quotations woven into my own sentences', 3],
    ['AO2 · I zoomed in on single words and explored their connotations', 3], ['AO2 · I named methods accurately (e.g. soliloquy, metaphor, foil, cyclical structure)', 2],
    ['AO2 · I explained the EFFECT of each method on the audience or reader', 3], ['AO2 · I commented on structure: where, when or how something changes', 2],
    ['AO2 · I explored more than one interpretation at least once', 2],
    ['AO3 · My context explains WHY the writer made a choice — woven in, not bolted on', 3], ['AO3 · I linked to the writer\'s purpose or message', 3]];
  const C34 = C30.concat([['AO4 · Spelling and punctuation are accurate throughout', 2], ['AO4 · Precise, ambitious vocabulary and varied sentences', 2]]);
  const CPOEM = [
    ['AO1 · My opening compares both poems in one clear argument', 3], ['AO1 · I compared throughout (similarly / whereas), not one poem then the other', 3],
    ['AO1 · I wrote about both poems in roughly equal depth', 3], ['AO1 · Precise quotations from BOTH poems (the second one from memory)', 3],
    ['AO2 · I zoomed in on single words and their connotations', 3], ['AO2 · I compared FORM (sonnet, dramatic monologue, stanza shape…)', 2],
    ['AO2 · I compared STRUCTURE (volta, cyclical ending, shift in tone)', 2], ['AO2 · I explained effects, not just named techniques', 2],
    ['AO2 · I explored more than one interpretation at least once', 3],
    ['AO3 · I used context (poet, era, attitudes) to explain the poets\' choices', 6]];
  const CQ1 = [
    ['AO1 · My opening states what the poem is about AND the poet\'s attitude', 3], ['AO1 · I tracked how the feelings change through the poem', 3],
    ['AO1 · I used short, precise quotations as evidence', 3], ['AO1 · I gave my own personal, thoughtful reading', 3],
    ['AO2 · I zoomed in on single words and their connotations', 3], ['AO2 · I analysed imagery (simile, metaphor, personification) and its effect', 3],
    ['AO2 · I analysed form or structure (stanzas, rhyme, line length, ending)', 3], ['AO2 · I used correct terminology throughout', 3]];
  const CQ2 = [['I compared METHODS (how), not just meanings (what)', 3], ['I used "both / whereas / similarly" in every paragraph', 2],
    ['I gave a short quotation from EACH poem for each point', 2], ['I explained the different EFFECT of each poet\'s method', 1]];
  const PLAN = {
    lit: ['My big idea (thesis) in one sentence: what is the writer showing, and why?', 'Paragraph 1: the extract — two quotations to zoom in on', 'Paragraph 2: earlier in the text — one remembered quotation', 'Paragraph 3: later in the text — one remembered quotation', 'Context points I will weave in', 'My final point: how the ending answers my thesis'],
    af: ['My big idea (thesis): what is Orwell warning readers about?', 'Paragraph 1: beginning of the novella + quotation', 'Paragraph 2: middle + quotation', 'Paragraph 3: ending + quotation', 'Allegory and context to weave in', 'Final point: Orwell\'s purpose'],
    poem: ['Thesis: one sentence comparing BOTH poems\' views', 'Point 1: similarity + a quotation from each poem', 'Point 2: difference in language + quotations', 'Point 3: difference in form/structure', 'Context for each poet', 'Ending: which poem is more hopeful (or bleak), and why'],
    q1: ['What is the poem about? (one line)', 'The poet\'s attitude / feelings — and where they change', 'Three quotations to zoom in on', 'One form or structure point', 'My personal response'],
    q2: ['One method the poems SHARE', 'One method that is DIFFERENT', 'A quotation from each poem for each']
  };
  window.LIT_TASKS = [
    { id: 'lt-w-mac-lm', group: 'Paper 1 · Section A · Macbeth', kind: 'Extract + whole play', title: 'Lady Macbeth as a powerful woman', mins: 45, planMins: 5, marks: 34, minWords: 150, x: 'mac_lm',
      prompt: 'Starting with this speech, explore how Shakespeare presents Lady Macbeth as a powerful woman. Write about how Shakespeare presents Lady Macbeth in this speech, and how Shakespeare presents Lady Macbeth in the play as a whole. [30 marks + 4 marks for AO4]', plan: PLAN.lit, check: C34,
      model: 'Shakespeare presents Lady Macbeth\'s power as something she must summon from outside herself — and that is the first sign it will not last. Her imperative "Come, you spirits" is a ritual, like the witches\' chanting, and the verb "unsex" shows she believes that a woman cannot be powerful while staying a woman. To a Jacobean audience who had watched James I write Daemonologie, a woman calling on "murdering ministers" would sound like witchcraft. Yet the request itself reveals weakness: she needs her "milk" turned to "gall" precisely because she is afraid her nature will "shake" her "fell purpose". By Act 5 the spirits have gone and the nature has returned: her broken prose and the frantic "Out, damned spot!" show that the power was borrowed and that guilt, which she called "a little water", cannot be commanded away.' },
    { id: 'lt-w-mac-dagger', group: 'Paper 1 · Section A · Macbeth', kind: 'Extract + whole play', title: 'Macbeth\'s mind and guilt', mins: 45, planMins: 5, marks: 34, minWords: 150, x: 'mac_dagger',
      prompt: 'Starting with this speech, explore how Shakespeare presents the effects of guilt on Macbeth. Write about how Shakespeare presents guilt in this speech, and in the play as a whole. [30 marks + 4 marks for AO4]', plan: PLAN.lit, check: C34,
      model: 'Before Duncan is even dead, Shakespeare shows that Macbeth\'s guilt is already working on his senses. The questions "Is this a dagger…?" and "art thou but / A dagger of the mind" leave the audience unsure whether this is a supernatural sign or the "heat-oppressed brain" of a man fighting his conscience — and the ambiguity is the point: evil and guilt have become impossible to separate. The "gouts of blood" that appear on the blade anticipate the blood he cannot wash off in Act 2 Scene 2 ("Will all great Neptune\'s ocean…"). Shakespeare structures the play so that guilt grows each time Macbeth kills: the dagger becomes Banquo\'s ghost, and the ghost becomes the numbness of "To-morrow, and to-morrow, and to-morrow". For a king like James I, who believed regicide offended God, this is a warning: the murderer is punished first by his own mind.' },
    { id: 'lt-w-acc-scrooge', group: 'Paper 1 · Section B · A Christmas Carol', kind: 'Extract + whole novella', title: 'Scrooge as an outsider', mins: 45, planMins: 5, marks: 30, minWords: 150, x: 'acc_scrooge',
      prompt: 'Starting with this extract, explore how Dickens presents Scrooge as an outsider in society. Write about how Dickens presents Scrooge in this extract, and in the novella as a whole. [30 marks]', plan: PLAN.lit, check: C30,
      model: 'Dickens opens with Scrooge sealed off from humanity, so that his redemption can be measured as a return to society. The asyndetic list "squeezing, wrenching, grasping…" piles up verbs of taking, and "old sinner" turns greed into a moral failing. The simile "solitary as an oyster" is double-edged: an oyster is shut tight, but it may hold a pearl, hinting at the generosity Dickens will reveal. Even the weather cannot reach him — "External heat and cold had little influence" — because his coldness is internal. Dickens, writing in 1843 after the harsh 1834 Poor Law, makes Scrooge a symbol of the wealthy who shut out the poor. By Stave 5 he walks through the streets and is welcomed into Fred\'s home: the outsider has rejoined the "fellow-passengers to the grave".' },
    { id: 'lt-w-acc-want', group: 'Paper 1 · Section B · A Christmas Carol', kind: 'Extract + whole novella', title: 'Poverty and responsibility', mins: 45, planMins: 5, marks: 30, minWords: 150, x: 'acc_want',
      prompt: 'Starting with this extract, explore how Dickens presents ideas about responsibility for the poor. Write about how Dickens presents responsibility in this extract, and in the novella as a whole. [30 marks]', plan: PLAN.lit, check: C30,
      model: 'Dickens turns an abstract social problem into two children the reader cannot look away from. The list "Yellow, meagre, ragged, scowling, wolfish" moves from sickness to something animal, showing how neglect dehumanises. Crucially, the children are "Man\'s", not the Spirit\'s: responsibility belongs to all of society. The warning "most of all beware this boy" reflects Dickens\'s belief, sharpened by his visit to a Ragged School in 1843, that ignorance would doom the nation. The Spirit then throws Scrooge\'s Stave 1 words back at him — "Are there no prisons?" — a structural echo that forces Scrooge, and the reader, to hear how cruel they sound. The novella\'s answer comes in Stave 5, when Scrooge raises Bob\'s salary and becomes "a second father" to Tiny Tim: responsibility is shown in action, not words.' },
    { id: 'lt-w-af-power', group: 'Paper 2 · Section A · Animal Farm', kind: 'Essay (no extract)', title: 'How power corrupts', mins: 40, planMins: 5, marks: 34, minWords: 150,
      prompt: 'How does Orwell explore the idea that power corrupts in Animal Farm? Write about: how Napoleon and the pigs use power; how Orwell presents the corruption of power by the ways he writes. [30 marks + 4 marks for AO4]', plan: PLAN.af, check: C34,
      model: 'Orwell structures Animal Farm as a circle to show that revolutions led by the power-hungry end where they began. Corruption starts on the very first day — "the milk had disappeared" — a quiet passive sentence that hides who took it, just as the pigs hide their greed. As Napoleon\'s power grows, the Seven Commandments are rewritten: "No animal shall kill any other animal without cause" adds two words that turn a moral law into permission to kill, mirroring Stalin\'s show trials of the 1930s. The final paradox, "SOME ANIMALS ARE MORE EQUAL THAN OTHERS", is deliberately illogical, exposing how language itself has been corrupted. In the last line, the animals look "from pig to man" and cannot tell which is which: Old Major\'s warning not to "resemble" Man has been completely betrayed. As a democratic socialist, Orwell is not attacking equality but warning that it dies when people stop questioning their leaders.' },
    { id: 'lt-w-af-propaganda', group: 'Paper 2 · Section A · Animal Farm', kind: 'Essay (no extract)', title: 'Language and propaganda', mins: 40, planMins: 5, marks: 34, minWords: 150,
      prompt: 'How far does Orwell present Squealer as the most important character in keeping Napoleon in power? Write about: what Squealer says and does; how Orwell presents Squealer by the ways he writes. [30 marks + 4 marks for AO4]', plan: PLAN.af, check: C34,
      model: 'Orwell suggests that Napoleon\'s dogs win obedience, but Squealer wins belief — and belief lasts longer than fear. From Chapter 2 Squealer "could turn black into white", a metaphor for propaganda that inverts truth. His favourite weapon is the rhetorical question, "Surely, comrades, you do not want Jones back?", which offers only one acceptable answer and replaces argument with fear. Yet Orwell also shows the animals\' own part: Boxer\'s maxim "Napoleon is always right" proves that propaganda works best on the loyal and uneducated. Representing the Soviet newspaper Pravda, Squealer shows Orwell\'s lifelong concern that controlling language means controlling thought. So Squealer may be the most important character — but only because the animals, like the sheep, let slogans do their thinking.' },
    { id: 'lt-w-po-nt', group: 'Paper 2 · Section B · Love and Relationships', kind: 'Compare (one poem printed)', title: 'Love that has died', mins: 40, planMins: 5, marks: 30, minWords: 150, x: 'nt',
      prompt: 'Compare how poets present the end of a relationship in "Neutral Tones" and in ONE other poem from "Love and Relationships". [30 marks]', plan: PLAN.poem, check: CPOEM,
      model: 'Both Hardy and Byron present the end of love as something that never truly ends, because memory keeps returning to it. Hardy\'s cyclical structure begins and ends at the "pond", and the final image of "grayish leaves" shows a scene drained of colour that he cannot stop revisiting. Similarly, Byron opens and closes "When We Two Parted" with "silence and tears", trapping the speaker in grief. However, the cause differs: Hardy\'s love simply dies, captured in the oxymoron of a smile "Alive enough to have strength to die", whereas Byron\'s speaker is betrayed — "Thy vows are all broken" — and must hide his pain because the affair was "secret". Byron, writing amid scandal in Regency society, makes secrecy the deepest wound; Hardy\'s bleaker Victorian vision, with a sun "chidden of God", suggests even the universe is indifferent to lovers.' },
    { id: 'lt-w-po-lp', group: 'Paper 2 · Section B · Love and Relationships', kind: 'Compare (one poem printed)', title: 'Desire and longing', mins: 40, planMins: 5, marks: 30, minWords: 150, x: 'lp',
      prompt: 'Compare how poets present desire in "Love\'s Philosophy" and in ONE other poem from "Love and Relationships". [30 marks]', plan: PLAN.poem, check: CPOEM,
      model: 'Shelley and Browning both present desire as a wish to possess, but Shelley\'s speaker argues while Browning\'s speaker acts. Shelley\'s regular rhyme and natural imagery — "the mountains kiss high heaven" — build a persuasive case that "Nothing in the world is single", yet each stanza ends with an unanswered question, "If thou kiss not me?", showing that his desire is unfulfilled. In contrast, Browning\'s dramatic monologue lets the speaker of "Porphyria\'s Lover" fulfil his desire through murder: the repetition "mine, mine" turns love into ownership. Both poems are by men speaking to silent women, and in Browning\'s Victorian Britain, where wives had few legal rights, the silence is chilling. Shelley\'s longing is playful; Browning\'s becomes a warning about where possessive desire can lead.' },
    { id: 'lt-w-un1-q1', group: 'Paper 2 · Section C · Unseen poetry', kind: 'Unseen Q1', title: 'Sonnet 43 (Q1)', mins: 25, planMins: 5, marks: 24, minWords: 120, x: 's43',
      prompt: 'In "Sonnet 43", how does the poet present her feelings about the person she loves? [24 marks]', plan: PLAN.q1, check: CQ1,
      model: 'Barrett Browning presents love as so vast it can only be measured, and so lasting it will outlive death. The opening question, "How do I love thee?", promises a calculation, and the anaphora of "I love thee" builds a list that never runs out. Love fills every dimension — "depth and breadth and height" — and every moment, from the spiritual "ends of Being" to the "everyday\'s / Most quiet need". The sonnet form, traditionally used for love poetry, suits this devotion, and the final couplet-like turn, "if God choose, / I shall but love thee better after death", lifts the love beyond earthly time.' },
    { id: 'lt-w-un1-q2', group: 'Paper 2 · Section C · Unseen poetry', kind: 'Unseen Q2 (compare)', title: 'Sonnet 43 vs Sea Love (Q2)', mins: 12, planMins: 3, marks: 8, minWords: 60, x: 'sea',
      prompt: 'In both "Sonnet 43" and "Sea Love" the speakers describe feelings about love. What are the similarities and/or differences between the methods the poets use to present those feelings? [8 marks]', plan: PLAN.q2, check: CQ2,
      model: 'Both poets use the language of size and time to measure love, but in opposite directions. Barrett Browning\'s repeated "I love thee" builds an ever-growing list, whereas Mew uses the sea, which the lovers thought "everlastin\'", to show how quickly love disappears. Barrett Browning\'s formal sonnet suits her solemn vow; Mew\'s short poem in dialect and the flat final simile, "Than the wind goin\' over my hand", make the end of love sound casual and empty.' },
    { id: 'lt-w-un2-q1', group: 'Paper 2 · Section C · Unseen poetry', kind: 'Unseen Q1', title: 'Hap (Q1)', mins: 25, planMins: 5, marks: 24, minWords: 120, x: 'hap',
      prompt: 'In "Hap", how does the poet present the speaker\'s feelings about suffering? [24 marks]', plan: PLAN.q1, check: CQ1,
      model: 'Hardy presents a speaker who would rather be hated by a god than ignored by chance. The first two quatrains imagine a "vengeful god" who enjoys his pain, and he says he could then "bear" it — suffering would at least mean something. The volta, "But not so", turns to a bleaker truth: personified "Crass Casualty" and "dicing Time" hand out joy and pain at random. The compound "purblind Doomsters" makes fate half-blind and careless, and the final line\'s balance of "Blisses" and "pain" shows that either could have come. The sonnet form, usually for love, becomes a frame for meaningless loss.' },
    { id: 'lt-w-un2-q2', group: 'Paper 2 · Section C · Unseen poetry', kind: 'Unseen Q2 (compare)', title: 'Hap vs Sea Love (Q2)', mins: 12, planMins: 3, marks: 8, minWords: 60, x: 'sea',
      prompt: 'In both "Hap" and "Sea Love" the speakers describe loss. What are the similarities and/or differences between the methods the poets use to present those feelings? [8 marks]', plan: PLAN.q2, check: CQ2,
      model: 'Both poets use nature to show that loss is ordinary to the world around the speaker. Hardy personifies chance as "Crass Casualty" blocking "the sun and rain", whereas Mew\'s sea and "little fishes" carry on exactly the same. Hardy\'s complex sonnet and Latinate words ("unmerited") make loss philosophical; Mew\'s dialect and short, rhymed stanzas make it plain and quiet — "him no more to me nor me to him".' }
  ];
  window.LIT_TASKS.forEach(t => { if (t.x) { t.extract = EX[t.x].text; t.extractTitle = EX[t.x].title; } t.minWords = t.minWords || 100; });

  const soon = (title, spec, grade) => ({ title, spec, grade, soon: true });
  const R = (id, name, grades, topics) => ({ id, name, grades, topics, built: false });
  window.MU_CONTENT = window.MU_CONTENT || {};
  window.MU_CONTENT.englit = {
    id: 'englit', name: 'English Literature', board: 'AQA 8702', spec: SPEC,
    regions: [
      R('l1', 'The Essay Forge', '1–9', [soon('Assessment objectives', ['AO1'], '1–4')]),
      R('l2', 'The Lexicon', '1–8', [soon('Language terms', ['Literary terms'], '1–5')]),
      R('l3', 'Macbeth · The Plot', '1–6', [soon('Acts 1–2', ['Macbeth: plot'], '1–4')]),
      R('l4', 'Macbeth · Minds & Themes', '2–9', [soon('Macbeth', ['Macbeth: characters'], '2–6')]),
      R('l5', 'Macbeth · Context & Quote Vault', '2–9', [soon('Jacobean context', ['Macbeth: context'], '2–6')]),
      R('l6', 'The Carol · Five Staves', '1–6', [soon('The five staves', ['Carol: plot'], '1–4')]),
      R('l7', 'The Carol · People, Ideas, Context', '2–9', [soon('Characters', ['Carol: characters'], '2–6')]),
      R('l8', 'Animal Farm · The Allegory', '1–7', [soon('Chapters 1–5', ['Animal Farm: plot'], '1–4')]),
      R('l9', 'Animal Farm · Power & Method', '2–9', [soon('Themes', ['Animal Farm: themes'], '2–6')]),
      R('l10', 'The Anthology · Love & Relationships', '2–9', [soon('Poems 1–5', ['Poems 1–5'], '2–6')]),
      R('l11', 'Unseen Poetry', '2–9', [soon('The unseen method', ['Unseen Q1'], '2–6')]),
      R('l12', 'The Examination Hall', '4–9', [soon('Paper 1 game plan', ['Paper 1 exam'], '4–7')])
    ]
  };
})();
