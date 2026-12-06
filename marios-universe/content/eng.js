/* Mario's Universe — English Language world "Wordspire" (AQA GCSE English Language 8700, exams from 2026).
   Format checked against AQA's 2026 sample papers and "answers and commentaries" (Nov 2025). AQA lists no further changes for 2027.
   Every extract, question and model answer is written for this app. Videos: Mr Bruff on YouTube (IDs checked). */
(function () {
  const { ri, pick, shuffle, mc } = window.MUQ;

  // What the world measures progress against: every question on both papers, every assessment objective, and spoken language.
  const SPEC = ['AO1', 'AO2', 'AO3', 'AO4', 'AO5', 'AO6', 'P1 Q1', 'P1 Q2', 'P1 Q3', 'P1 Q4', 'P1 Q5', 'P2 Q1', 'P2 Q2', 'P2 Q3', 'P2 Q4', 'P2 Q5', 'Spoken'];

  const V = (id, title, gens) => ({ id, title, by: 'Mr Bruff', gens: gens || null });
  // Confirmed Mr Bruff videos
  const VID = {
    p1rap: ['7J660l_NmwU', '2026 AQA English Language Paper 1 Rap (what changed)'],
    p1q2: ['L_dE68iUg-k', 'AQA English Language Paper 1 Question 2 (2026 onwards)'],
    p1q3: ['VNVB5InFrHQ', 'AQA English Language 2026: Paper 1 Question 3'],
    p1q4: ['y22Ciur-Ryo', '2026 AQA English Language Paper 1 Question 4: Your Guide'],
    desc: ['M4IE_jSK6lg', '2026 Descriptive Writing: Secrets of the New Mark Scheme'],
    open: ['OalIJCsUMvY', '2026 Paper 1 Question 5: The Ultimate Guide to Writing a Story Opening'],
    p2q1: ['yKZ_Tr2Y-CE', 'AQA English Language Paper 2 Question 1'],
    p2q2: ['Y51zxEf4QYQ', '2026 AQA English Language Paper 2 Question 2: Your Guide'],
    p2q3: ['RUWxpg_EmeM', 'AQA English Language Paper 2 Question 3 (2026 onwards)'],
    p2q4: ['DsWDQw4xwW0', 'AQA English Language Paper 2 Question 4'],
    p2q5: ['v0aAitntCvo', 'AQA English Language Paper 2 Question 5']
  };
  const vid = (k, gens) => V(VID[k][0], VID[k][1], gens);

  // A fact question: level, question, right answer, wrong answers, explanation, extras ({ m: marks, x: extract key, t: text shown above options })
  const Q = (l, q, a, w, e, x) => Object.assign({ l, q, a, w, e: Array.isArray(e) ? e : [e] }, x || {});
  // Turn fact questions into question makers, one per level. Never the same question twice in a row.
  const bank = (prefix, items) => {
    const by = {}; items.forEach(it => { (by[it.l] = by[it.l] || []).push(it); });
    return Object.keys(by).map(l => { const arr = by[l]; let last = -1;
      return { id: `${prefix}-${l}`, level: +l, bank: arr, make() {
        let k = ri(0, arr.length - 1); if (arr.length > 1 && k === last) k = (k + 1) % arr.length; last = k; const it = arr[k];
        const extra = { marks: it.m || (it.l === 3 ? 2 : 1) };
        if (it.x) { const X = EX[it.x]; extra.text = it.lines ? X.text.split('\n').slice(it.lines[0] - 1, it.lines[1]).join('\n') : X.text; extra.textFrom = it.lines ? it.lines[0] : 1; extra.textTitle = X.title; }
        if (it.t) extra.text = it.t, extra.textFrom = 0;
        return mc(it.q, it.a, shuffle(it.w), it.e, extra); } }; });
  };
  const ids = (gens) => gens.map(g => g.id);

  /* ---------- extracts: all written for this app (no copyright issues) ---------- */
  const EX = window.ENG_EX = {
    lighthouse: { title: 'Source A · The Keeper (20th-century style fiction)', text: [
      'The storm had been building since noon, but it was not until the lamp failed that Elias felt afraid.',
      'For eleven years he had kept the light at Carrow Point, alone except for the gulls and the supply boat that came every second Tuesday.',
      'He knew every stair of the iron spiral by the sound it made under his boots.',
      'Tonight, though, the tower groaned like something wounded, and the sea hurled itself against the rocks as if it meant to tear them out by the roots.',
      'Somewhere beyond the black water a ship was moving towards the reef, blind.',
      'Elias climbed.',
      'His lantern swung, throwing his shadow up the walls in great lurching shapes, a giant who staggered and shrank and staggered again.',
      'At the top, the glass was crusted with salt, and the wick lay dead in its brass cradle.',
      'His fingers, stiff and stupid with cold, fumbled the matches; one, two, three flared and drowned in the draught.',
      'Then, below him, the door at the foot of the tower slammed open.',
      'He had bolted it. He was certain he had bolted it.',
      'Footsteps began to climb.'
    ].join('\n') },
    market: { title: 'Source A · Sunday Market (21st-century style fiction)', text: [
      'By seven the market was already awake, yawning its shutters open one by one.',
      'Priya threaded between the stalls with her hands buried in her pockets, pretending she was not looking for him.',
      'The air was thick with frying onions and diesel and the sweet, burnt smell of sugared almonds.',
      'A man with a voice like gravel sold three mangoes for a pound to anyone who would stand still long enough.',
      'Her grandfather had owned a stall here once: a narrow table of watch straps and batteries, nothing anyone ever needed until the moment they did.',
      'She had not been back since the funeral.',
      'Now the space where his table had stood was a puddle, perfectly round, holding a small grey sky.',
      'She stared into it for a long time.',
      'Behind her, someone said her name.'
    ].join('\n') },
    winter: { title: 'Source B · A Victorian letter (written in 19th-century style for this app)', text: [
      'My dear Sister,',
      'I write to you from the third-class carriage of the morning train, which is to say that I write with numb fingers and a stiff resolve.',
      'There is no glass in the windows of our compartment, only a wooden shutter which, being closed, admits no light, and being opened, admits the whole of December.',
      'Twelve of us sit upon bare boards, pressed together like herrings in a barrel, and I confess the warmth of my neighbours is the only kindness the Railway Company has thought fit to provide.',
      'Yet I will not complain overmuch: we shall reach the city by noon, a journey which, when our father was a boy, would have cost him two days upon the road.',
      'It is a marvel, and a cold one.',
      'Your affectionate brother, Thomas'
    ].join('\n') },
    commute: { title: 'Source A · Rush Hour (21st-century article style, written for this app)', text: [
      'Every weekday at 7.42 I fold myself into a carriage that was designed for half as many people.',
      'We do not speak. We do not make eye contact. We are, for twenty-three minutes, a single damp organism with four hundred elbows.',
      'And yet I have come, strangely, to love it.',
      'The train is warm, it is fast, and on a good day it is on time.',
      'My great-grandmother, who walked four miles to the mill in clogs, would have thought it a miracle.',
      'Perhaps it is. A crowded, sweaty, overpriced miracle.'
    ].join('\n') }
  };

  /* ---------- sources shown on each topic ---------- */
  const PMT1 = { name: 'AQA Paper 1 past papers (PMT)', note: 'Every 8700/1 paper, insert and mark scheme', url: 'https://www.physicsandmathstutor.com/past-papers/gcse-english-language/aqa-paper-1', embed: true };
  const PMT2 = { name: 'AQA Paper 2 past papers (PMT)', note: 'Every 8700/2 paper, insert and mark scheme', url: 'https://www.physicsandmathstutor.com/past-papers/gcse-english-language/aqa-paper-2', embed: true };
  const AQA26 = { name: 'AQA: what changed in 2026', note: 'The official summary of the updated questions (opens separately)', url: 'https://www.aqa.org.uk/english-language-changes', embed: false };

  // Build a topic. learn = { read: [...], ex: [question, [steps], answer], tip, models: [[label, text, why]], x: extract key }
  const L = window.MU_LEARN = window.MU_LEARN || {};
  const T = (o) => { const t = { id: o.id, title: o.title, grade: o.grade, spec: o.spec, blurb: o.blurb, videos: o.videos || [],
    cards: o.cards.map(c => ({ title: c[0], lines: c.slice(1) })), flash: o.flash.map(x => ({ f: x[0], b: x[1] })), gens: o.gens, paper: o.paper || 0 }; if (o.writing) t.writing = o.writing;
    if (o.learn) { const l = o.learn; L[o.id] = { read: l.read, example: l.ex ? { q: l.ex[0], steps: l.ex[1], a: l.ex[2] } : null, watch: l.tip,
      models: l.models ? l.models.map(m => ({ label: m[0], text: m[1], why: m[2] })) : null, text: l.x ? EX[l.x].text : null, textTitle: l.x ? EX[l.x].title : null }; }
    return t; };
  const register = (rid, topics) => { const W = window.MU_CONTENT.englang, reg = W.regions.find(r => r.id === rid);
    topics.forEach(t => { t.sources = t.paper === 1 ? [PMT1, AQA26] : t.paper === 2 ? [PMT2, AQA26] : [PMT1, PMT2]; delete t.paper; });
    reg.topics = reg.built ? reg.topics.concat(topics) : topics; reg.built = true; };

  window.ENQ = { SPEC, V, VID, vid, Q, bank, ids, T, register, EX, ri, pick, shuffle, mc };

  /* ---------- timed writing tasks (Writing studio) — prompts written for this app ---------- */
  const P1PLAN = ['Mood in three words', 'Opening image or hook', 'Middle: zoom in / shift of focus / time shift', 'Ending: return to the opening image (cyclical)', 'Five ambitious words to use', 'Three punctuation marks to show off (; : —)'];
  const P2PLAN = ['Form, audience, purpose (and how formal?)', 'Your viewpoint in one sentence', 'Opening hook', 'Point 1 + evidence/anecdote', 'Point 2 + statistic / expert', 'Counter-argument, then knock it down', 'Ending: call to action or circle back'];
  window.ENG_TASKS = [
    { id: 'w-desc-station', paper: 1, kind: 'Description', title: 'A railway station at night', prompt: 'A travel magazine is running a creative writing feature. Write a description of a railway station late at night. You can use your imagination — you do not have to describe a real place.', plan: P1PLAN },
    { id: 'w-desc-storm', paper: 1, kind: 'Description', title: 'A coastline before a storm', prompt: 'Write a description of a coastline as a storm approaches. Use your imagination to create the atmosphere.', plan: P1PLAN },
    { id: 'w-desc-market', paper: 1, kind: 'Description', title: 'A market at dawn', prompt: 'Your school is producing an anthology of descriptive writing. Write a description of a market as it opens at dawn.', plan: P1PLAN },
    { id: 'w-narr-door', paper: 1, kind: 'Story opening', title: 'A door that should have been locked', prompt: 'Write the opening of a story about someone who finds a door open that should have been locked.', plan: P1PLAN },
    { id: 'w-narr-return', paper: 1, kind: 'Story opening', title: 'Coming back', prompt: 'Write the opening of a story about a character returning to a place they have not visited for many years.', plan: P1PLAN },
    { id: 'w-narr-animal', paper: 1, kind: 'Story opening', title: 'An unexpected meeting', prompt: 'Write the opening of a story in which a person meets an animal they did not expect to see.', plan: P1PLAN },
    { id: 'w-view-phones', paper: 2, kind: 'Article', title: 'Phones in schools', prompt: '"Mobile phones should be banned from schools completely. They do far more harm than good." Write an article for a national newspaper in which you argue for or against this statement.', plan: P2PLAN },
    { id: 'w-view-homework', paper: 2, kind: 'Speech', title: 'Homework', prompt: '"Homework is a waste of time and should be scrapped." Write a speech for a school debate in which you explain your point of view on this statement.', plan: P2PLAN },
    { id: 'w-view-cars', paper: 2, kind: 'Letter', title: 'Cars in city centres', prompt: '"Cars should be banned from city centres." Write a letter to your local council in which you argue your point of view on this statement.', plan: P2PLAN },
    { id: 'w-view-sport', paper: 2, kind: 'Essay', title: 'Competitive sport', prompt: '"Competitive sport in schools does more harm than good." Write an essay for a broadsheet newspaper in which you explain your point of view.', plan: P2PLAN },
    { id: 'w-view-travel', paper: 2, kind: 'Leaflet', title: 'Staycations', prompt: '"Young people should explore their own country before travelling abroad." Write the text for a leaflet aimed at teenagers in which you persuade them of your point of view.', plan: P2PLAN }
  ];
  // Self-marking checklist, in plain words (not the mark scheme's words). Each ticked point earns marks.
  window.ENG_CHECK = {
    ao5: [
      ['Everything I wrote clearly answers the task I chose', 3], ['The tone fits the audience and purpose all the way through', 3],
      ['My opening grabs attention straight away', 2], ['I planned a structure: it builds, shifts focus or turns, and has a deliberate ending', 3],
      ['My ending links back to the start or lands a strong final idea', 2], ['Paragraphs link smoothly (connectives, echoes, topic sentences)', 2],
      ['I used ambitious words on purpose — not just long words', 3], ['I used at least three crafted techniques (imagery, contrast, rhetoric, senses)', 3],
      ['I developed ideas in depth instead of listing lots of thin ones', 3]
    ],
    ao6: [
      ['Every sentence ends with a full stop, ? or ! — no comma splices', 3], ['I varied sentence lengths, including a short one for impact', 2],
      ['I started sentences in different ways (verb, -ing, adverb, preposition)', 2], ['I used a semicolon or colon correctly', 2],
      ['I used dashes or brackets correctly', 2], ['Apostrophes and capital letters are all correct', 2],
      ['Ambitious words are spelt correctly; no their/there or your/you\'re slips', 2], ['Standard English throughout (no slang unless in speech for effect)', 1]
    ]
  };

  const soon = (title, spec, grade) => ({ title, spec, grade, soon: true });
  const R = (id, name, grades, topics) => ({ id, name, grades, topics, built: false });
  window.MU_CONTENT = window.MU_CONTENT || {};
  window.MU_CONTENT.englang = {
    id: 'englang', name: 'English Language', board: 'AQA 8700', spec: SPEC,
    regions: [
      R('e1', 'Reading Foundations', '1–5', [soon('Explicit & implicit', ['AO1'], '1–4')]),
      R('e2', 'The Language Toolkit', '1–7', [soon('Word classes', ['AO2'], '1–4')]),
      R('e3', 'Question 1s', '1–5', [soon('P1 Q1 multiple choice', ['P1 Q1'], '1–5')]),
      R('e4', 'P1 Q2 · Language', '2–9', [soon('What, How, Why', ['P1 Q2'], '2–6')]),
      R('e5', 'P1 Q3 · Structure', '2–9', [soon('Structural features', ['P1 Q3'], '2–6')]),
      R('e6', 'P1 Q4 · Evaluation', '3–9', [soon('Agree or disagree', ['P1 Q4'], '3–7')]),
      R('e7', 'P1 Q5 · Creative Writing', '2–9', [soon('Description', ['P1 Q5'], '2–7')]),
      R('e8', 'P2 Q2 · Summary', '2–8', [soon('Inference across texts', ['P2 Q2'], '2–6')]),
      R('e9', 'P2 Q3 · Non-fiction Language', '2–9', [soon('Rhetoric', ['P2 Q3'], '2–7')]),
      R('e10', 'P2 Q4 · Comparing Perspectives', '3–9', [soon('Viewpoints', ['P2 Q4'], '3–7')]),
      R('e11', 'P2 Q5 · Viewpoint Writing', '2–9', [soon('Forms', ['P2 Q5'], '2–7')]),
      R('e12', 'Technical Accuracy', '1–9', [soon('Sentences', ['AO6'], '1–5')])
    ]
  };
})();
