/* Wordspire — Region 8: P2 Q2 summary, Region 9: P2 Q3 non-fiction language, Region 10: P2 Q4 comparing perspectives. */
(function () {
  const { Q, bank, ids, T, register, vid } = window.ENQ;

  /* ================= R8 · P2 Q2 — summary and synthesis ================= */
  const smB = bank('en-p2q2', [
    Q(1, 'What does P2 Q2 ask you to write?', 'A summary of the differences (or similarities) between two things, using details from both sources', ['An analysis of language in one source', 'Your own opinion on the topic', 'A list of four true statements'], 'P2 Q2 = AO1: select, infer and synthesise across both texts. 8 marks.'),
    Q(1, 'Does P2 Q2 want language analysis?', 'No — it wants inference about the content, not analysis of methods', ['Yes — every technique you can find', 'Only similes and metaphors', 'Only in Source B'], 'Analysing language here earns nothing. Save it for Q3.'),
    Q(1, 'How long should you spend on P2 Q2?', 'About 10 minutes', ['About 2 minutes', 'About 25 minutes', 'About 45 minutes'], '8 marks ≈ 10 minutes.'),
    Q(1, 'Which word introduces a DIFFERENCE?', 'whereas', ['similarly', 'likewise', 'also'], 'Contrast: whereas, however, in contrast, on the other hand, unlike.'),
    Q(2, 'Which word introduces a SIMILARITY?', 'likewise', ['whereas', 'however', 'conversely'], 'Similarity: similarly, likewise, both, equally, in the same way.'),
    Q(2, 'What does "synthesise" mean in P2 Q2?', 'Bring together information from both texts into one comparative point', ['Write about each text separately', 'Copy long quotations', 'Summarise only the first text'], 'One paragraph = Source A detail + inference, then Source B detail + inference, linked by a connective.'),
    Q(2, 'Which is a good P2 Q2 method?', 'Statement → quote → inference, for Source A; connective; the same for Source B', ['Technique → effect → reader', 'Agree → disagree → verdict', 'Plan → write → check'], 'Often taught as SQI compare SQI.'),
    Q(2, 'Which shows an INFERENCE rather than a paraphrase?', '"Thomas\'s \'bare boards\' imply third-class travel was basic and unregulated."', ['"Thomas sits on bare boards."', '"The boards are bare."', '"There are twelve people."'], 'Inference adds meaning beyond the words.', { x: 'winter' }),
    Q(3, 'Which is the most perceptive P2 Q2 sentence about the two journeys?', '"Both writers endure cramped carriages, but whereas Thomas is crushed by the absence of any comfort at all, the modern commuter\'s discomfort is the price of speed and reliability the writer has come to value."', ['"Source A is about a train and Source B is also about a train."', '"Thomas is cold. The modern writer is crowded."', '"Thomas uses a simile about herrings."'], 'Perceptive = inferences from both texts, synthesised with a precise contrast.'),
    Q(3, 'Q: summarise the differences between the travellers\' attitudes. Which pair of details shows a REAL difference?', 'Thomas sees rail as "a marvel, and a cold one"; the commuter has "come, strangely, to love" the train', ['Both mention that the carriages are crowded', 'Both travel in the morning', 'Both mention the time of the journey'], ['The other options are similarities or irrelevant.', 'Thomas\'s praise is grudging; the commuter\'s affection is surprised but real.'])
  ]);
  const sum = T({ id: 'en-p2q2', title: 'P2 Q2 · Summary of Differences', grade: '2–8', spec: ['P2 Q2', 'AO1'], paper: 2,
    blurb: 'Infer from both sources and synthesise the differences. No language analysis needed.',
    videos: [vid('p2q2', ids(smB))],
    cards: [
      ['The question', 'Use details from BOTH sources.', 'Summary of differences (or similarities).', '8 marks · ~10 min · AO1.'],
      ['SQI compare SQI', 'Statement · Quote · Inference (Source A)', '+ connective +', 'Statement · Quote · Inference (Source B)'],
      ['Connectives', 'Difference: whereas, however, in contrast.', 'Similarity: similarly, likewise, both.'],
      ['No language analysis', 'Infer about WHAT is described, not HOW.'],
      ['Level 4 (7–8)', 'Perceptive inferences from both texts.', 'Judicious references. Perceptive differences.']
    ],
    flash: [['P2 Q2 tests', 'AO1 — inference and synthesis across both texts'], ['P2 Q2 marks', '8 (about 10 minutes)'], ['SQI', 'Statement, Quotation, Inference'], ['Difference connectives', 'whereas, however, in contrast, conversely'], ['Similarity connectives', 'similarly, likewise, both, equally'], ['Does Q2 need language analysis?', 'No']],
    gens: smB,
    learn: { read: [
      'P2 Q2 asks for a summary of the differences (sometimes similarities) between two things — for example, two journeys — using details from both sources. It tests AO1: finding information and inferring meaning, then bringing the two texts together.',
      'Use SQI compare SQI. Statement about Source A, a short Quotation, and an Inference (what it suggests). Then a comparative connective. Then the same for Source B.',
      'Do not analyse language here: no "the simile shows". Focus on what the details reveal about the people, places or experiences.'
    ], models: [
      ['Grade 9 paragraph (written for this app)', 'Both journeys are crowded, but the crowding means different things. Thomas and eleven others sit "upon bare boards", which implies the Victorian railway saw third-class passengers as cargo rather than customers; their only warmth is each other. In contrast, the modern commuter is packed in because so many people rely on the train: a carriage "designed for half as many" suggests a service that is overstretched rather than uncaring. Thomas endures discomfort as the price of novelty, whereas the commuter has come to accept it as the price of routine.', 'Perceptive inferences from both texts, judicious quotes, a clear difference, and a final synthesis sentence.']],
    tip: 'Each point needs BOTH sources. A paragraph about only one text cannot reach the top levels.' } });

  /* ================= R8 · Inference across texts (practice) ================= */
  const syB = bank('en-synth', [
    Q(1, 'Which detail tells you Source B is from the 19th century?', '"third-class carriage" and the formal letter style', ['The mention of a train', 'The mention of a city', 'The mention of noon'], 'Third-class carriages and formal letter-writing are typical Victorian details.', { x: 'winter' }),
    Q(2, 'What can be inferred about the commuter\'s great-grandmother?', 'She lived a harder working life with fewer comforts', ['She worked for the railway', 'She disliked trains', 'She lived in the city centre'], '"walked four miles to the mill in clogs" implies a tough, poorer life.', { x: 'commute', lines: [5, 5] }),
    Q(2, 'Both writers compare their journey with an older generation. What does this suggest they share?', 'An awareness that their journey would once have seemed remarkable', ['A dislike of their families', 'A fear of trains', 'A wish to walk instead'], 'Thomas: their father\'s two days on the road. Commuter: great-grandmother\'s four-mile walk.'),
    Q(3, 'Which inference best captures the DIFFERENCE in how the two writers see their fellow passengers?', 'Thomas finds a grim comfort in their warmth, whereas the commuter treats them as a faceless mass ("a single damp organism")', ['Both writers dislike their fellow passengers equally', 'Thomas talks to every passenger, the commuter talks to none', 'Neither writer mentions other passengers'], 'A perceptive difference built from inferences in both texts.'),
    Q(3, 'Why is "Thomas is cold but the commuter is warm" only a Level 2 point?', 'It is a simple, literal difference without inference or explanation', ['It is factually wrong', 'It uses the wrong connective', 'It mentions both texts'], 'Push further: what do cold and warm reveal about each era\'s attitude to passengers?')
  ]);
  const syn = T({ id: 'en-synth', title: 'P2 · Inference Across Two Texts', grade: '3–8', spec: ['P2 Q2', 'AO1'], paper: 2,
    blurb: 'Practise turning details from a Victorian letter and a modern article into sharp, linked inferences.',
    cards: [
      ['Read for clues', 'What does each detail reveal about the writer\'s world?'],
      ['Link the texts', 'Same topic, different century — what changed?'],
      ['From literal to perceptive', 'Cold vs warm → indifference vs overstretched service.']
    ],
    flash: [['P2 source pairing', 'One 19th-century text + one 20th/21st-century text'], ['Synthesis', 'Combining evidence from both texts into one point'], ['Literal vs perceptive', 'Literal states the difference; perceptive explains what it reveals']],
    gens: syB,
    learn: { read: [
      'The two sources on Paper 2 are always linked by topic (here: train travel) but separated by time. Many of the best inferences come from asking: what does this detail reveal about life, values or attitudes then versus now?',
      'Read Source B (19th century) slowly: long sentences hide simple facts. Then line up your details side by side before you write.'
    ], x: 'winter', ex: ['Infer one difference between the journeys from "admits the whole of December" (B) and "The train is warm" (A).', ['B: no glass — the cold gets in.', 'A: modern trains are warm.', 'Inference: comfort has gone from being ignored to being expected.'], 'Comfort was ignored for Victorian third-class travellers but is expected today'],
    tip: 'Always check which century each source is from — it changes how you read every detail.' } });

  register('e8', [sum, syn]);

  /* ================= R9 · P2 Q3 — non-fiction language & rhetoric ================= */
  const rhB = bank('en-p2q3', [
    Q(1, 'How many marks is P2 Q3 worth?', '12', ['8', '16', '4'], 'About 15 minutes. It analyses language in ONE source (usually Source B).'),
    Q(1, 'What does DAFOREST stand for (persuasive devices)?', 'Direct address, Alliteration/Anecdote, Facts, Opinions, Rhetorical questions/Repetition, Emotive language, Statistics, Triples', ['Description, Action, Feelings, Opening, Resolution, Ending, Setting, Time', 'Dialogue, Adjectives, Foreshadowing, Onomatopoeia, Rhyme, Ellipsis, Simile, Tone', 'Debate, Argument, Fact, Order, Reason, Evidence, Sources, Truth'], 'A memory aid for persuasive methods. Use it for writing AND for spotting methods in Q3.'),
    Q(1, 'What is EMOTIVE language?', 'Words chosen to provoke a strong emotional reaction', ['Language with no feeling', 'Technical vocabulary', 'Words about the weather'], '"innocent", "suffering", "abandoned".'),
    Q(1, 'What is an ANECDOTE?', 'A short personal story used to make a point', ['A statistic', 'A medicine', 'A type of question'], 'Anecdotes make arguments human and relatable.'),
    Q(2, 'What is DIRECT ADDRESS?', 'Speaking straight to the reader, often using "you"', ['Writing an address on a letter', 'Using the third person', 'Quoting an expert'], '"You know this is wrong."'),
    Q(2, '"A crowded, sweaty, overpriced miracle." Which technique is used?', 'A list of adjectives undercutting a positive noun (with humour)', ['Rhetorical question', 'Onomatopoeia', 'Statistic'], 'Three negative adjectives then "miracle" — playful juxtaposition.', { x: 'commute', lines: [6, 6] }),
    Q(2, 'What is the effect of IRONY or SARCASM in non-fiction?', 'It mocks or criticises while seeming to say the opposite', ['It always makes the writer seem kind', 'It gives exact facts', 'It explains a process step by step'], 'Thomas: "the only kindness the Railway Company has thought fit to provide".'),
    Q(2, 'What is a writer\'s REGISTER?', 'How formal or informal the language is', ['The list of names in a class', 'The number of paragraphs', 'The writer\'s accent'], 'Formal register suits a letter to a council; informal suits a blog.'),
    Q(3, 'In P2 Q3, which is the most perceptive comment on "pressed together like herrings in a barrel"?', 'The simile reduces passengers to cheap, dead goods packed for market, implying the company values them as cargo, not people', ['The simile is about fish', 'It shows the train is near the sea', 'It is an example of alliteration'], 'Linking the image to the writer\'s attitude to the company = perceptive.', { x: 'winter', lines: [4, 4] }),
    Q(3, 'Which sentence best analyses the commuter\'s humour?', 'The hyperbole of "four hundred elbows" turns misery into comedy, inviting readers to laugh at a shared, everyday ordeal', ['The writer is funny', 'There is hyperbole in line 2', 'The writer has many elbows'], 'Method + specific effect + relationship with the reader.', { x: 'commute', lines: [2, 2] }),
    Q(3, 'What should you do with context in P2 Q3?', 'Use it briefly only if it helps explain an effect — it is not required', ['Write a paragraph about Victorian history', 'Ignore the date completely', 'Quote the date at the start of every paragraph'], 'Context can sharpen a point (third class = cheapest) but earns no marks on its own.')
  ]);
  const rh = T({ id: 'en-p2q3', title: 'P2 Q3 · Non-fiction Language', grade: '2–8', spec: ['P2 Q3', 'AO2'], paper: 2,
    blurb: 'Rhetoric, emotive language, irony and register — analysing language in non-fiction.',
    videos: [vid('p2q3', ids(rhB))],
    cards: [
      ['The question', 'How does the writer use language to…? (one source)', '12 marks · ~15 min · AO2.'],
      ['DAFOREST', 'Direct address · Alliteration/Anecdote · Facts', 'Opinions · Rhetorical Qs/Repetition', 'Emotive language · Statistics · Triples'],
      ['Tone tools', 'Irony · sarcasm · humour · hyperbole.'],
      ['Register', 'Formal ↔ informal. Who is the audience?'],
      ['Method', 'Same as P1 Q2: What, How, Why — 3–4 paragraphs.']
    ],
    flash: [['P2 Q3 marks', '12 (about 15 minutes)'], ['DAFOREST', 'Direct address, Alliteration/Anecdote, Facts, Opinions, Rhetoric, Emotive, Statistics, Triples'], ['Emotive language', 'Words chosen to provoke strong feeling'], ['Anecdote', 'A short personal story to make a point'],
      ['Register', 'How formal or informal language is'], ['Irony', 'Saying one thing while meaning the opposite']],
    gens: rhB,
    learn: { read: [
      'P2 Q3 asks how the writer uses language to present something — in ONE source. It is worth 12 marks: about 15 minutes, 3–4 developed paragraphs.',
      'Non-fiction writers want to persuade, entertain, inform or provoke. Their language has a purpose, so always link a method to what the writer wants the reader to think about the topic.',
      'Use the same What / How / Why paragraphs as P1 Q2. Context can help explain a choice (why "third class" matters), but it is never required.'
    ], x: 'winter', ex: ['How does Thomas use language to describe his journey?', ['WHAT: he presents it as miserable but miraculous.', 'HOW: simile "pressed together like herrings in a barrel"; irony "the only kindness…".', 'WHY: the simile makes passengers into goods; the irony attacks the company with polite scorn.', 'BALANCE: "It is a marvel, and a cold one" — admiration and complaint in one short sentence.'], 'Thomas presents the railway as both a marvel and an insult to its passengers'],
    tip: 'In Q3 choose the source the question names. Writing about both wastes time.' } });

  /* ================= R9 · Reading 19th-century non-fiction ================= */
  const vcB = bank('en-19c', [
    Q(1, 'Which is typical of 19th-century non-fiction style?', 'Long sentences with many clauses and a formal register', ['Text-speak and emojis', 'Very short sentences only', 'Headlines and bullet points'], 'Victorian writers often build long, balanced sentences.'),
    Q(1, '"I confess" in Thomas\'s letter means…', 'I admit', ['I am confused', 'I am complaining', 'I am confident'], 'Archaic but simple: "I confess" = "I admit".', { x: 'winter', lines: [4, 4] }),
    Q(2, '"admits the whole of December". What does "admits" mean here?', 'lets in', ['owns up to', 'allows into university', 'denies'], 'Old-fashioned use: the shutter "admits" (lets in) the cold.', { x: 'winter', lines: [3, 3] }),
    Q(2, '"overmuch" means…', 'too much', ['not at all', 'over there', 'very quietly'], '"I will not complain overmuch" = I will not complain too much.', { x: 'winter', lines: [5, 5] }),
    Q(2, 'How should you tackle a long Victorian sentence?', 'Find the main clause first, then read the extra clauses as added detail', ['Skip it', 'Read only the last word', 'Translate every word into modern slang'], 'Strip it back: "I write… with numb fingers and a stiff resolve."'),
    Q(2, 'What does "thought fit to provide" suggest about Thomas\'s tone?', 'Polite on the surface but sarcastic underneath', ['Genuinely grateful', 'Angry and swearing', 'Confused'], 'Formal politeness used as a weapon — classic Victorian irony.', { x: 'winter', lines: [4, 4] }),
    Q(3, 'Why might a 19th-century writer use a very formal register in a letter to his sister?', 'Formal letter-writing conventions were the norm, even between family', ['He disliked his sister', 'He was writing for a newspaper', 'Formality shows he is lying'], 'Context helps you read tone accurately — formal does not mean cold.'),
    Q(3, '"which is to say that I write with numb fingers and a stiff resolve." What is the effect of pairing "numb fingers" with "stiff resolve"?', 'It links physical cold with determination: both are "stiff", so his endurance becomes a quiet joke at his own expense', ['It shows he is ill', 'It shows he hates his sister', 'It is a metaphor for the train'], 'Wordplay across a long sentence — worth spotting in Q3.', { x: 'winter', lines: [2, 2] })
  ]);
  const vc = T({ id: 'en-19c', title: 'Reading 19th-Century Texts', grade: '3–8', spec: ['P2 Q3', 'AO1', 'AO2'], paper: 2,
    blurb: 'Long sentences, formal register and archaic words — how to unlock Victorian non-fiction.',
    cards: [
      ['Typical features', 'Long, multi-clause sentences.', 'Formal register. Archaic words.', 'Polite irony.'],
      ['Strip it back', 'Find the main clause first.', 'Treat the rest as extra detail.'],
      ['Archaic words', 'admit = let in · overmuch = too much', 'I confess = I admit · whilst = while'],
      ['Context (optional)', 'Use it only if it explains an effect.']
    ],
    flash: [['Victorian sentences are often…', 'Long, formal, with many clauses'], ['"I confess"', 'I admit'], ['"admits" (old use)', 'lets in'], ['"overmuch"', 'too much'], ['How to read a long sentence', 'Find the main clause first']],
    gens: vcB,
    learn: { read: [
      'Paper 2 always includes a 19th-century source. Its style can feel slow: long sentences, formal words, polite phrasing that hides strong feelings. The ideas are usually simple once unpacked.',
      'Find the main clause, then read the add-ons. Guess unknown words from context. Listen for tone: Victorian writers are often sarcastic in a very polite way.'
    ], x: 'winter', ex: ['Strip back line 3 to its main clause.', ['Main clause: "There is no glass in the windows of our compartment, only a wooden shutter…".', 'Add-ons: closed = dark; opened = freezing.', 'Meaning: either sit in darkness or freeze.'], 'No glass — only a shutter: dark if closed, freezing if open'],
    tip: 'Do not be put off by the style. Your Q3 analysis of a Victorian text can be just as sharp as of a modern one.' } });

  register('e9', [rh, vc]);

  /* ================= R10 · P2 Q4 — comparing perspectives ================= */
  const cpB = bank('en-p2q4', [
    Q(1, 'What does P2 Q4 ask you to compare?', 'The writers\' ideas and perspectives, and how they convey them', ['Only the facts in each text', 'Only the spelling in each text', 'Which text you prefer'], 'AO3, 16 marks, about 20 minutes, the whole of both sources.'),
    Q(1, 'How many marks is P2 Q4 worth?', '16', ['8', '12', '20'], 'About 20 minutes.'),
    Q(1, 'What is a writer\'s PERSPECTIVE?', 'Their attitude, viewpoint or feelings about the topic', ['The page layout', 'The century they lived in', 'The number of paragraphs'], 'E.g. resentful, nostalgic, enthusiastic, critical.'),
    Q(2, 'Which word best describes the commuter\'s perspective on the train?', 'affectionately mocking', ['furious', 'terrified', 'indifferent'], 'The writer complains with humour but ends up calling it a "miracle".', { x: 'commute' }),
    Q(2, 'Which word best describes Thomas\'s perspective on the railway?', 'ambivalent — impressed but critical', ['wholly delighted', 'entirely hostile', 'bored'], '"A marvel, and a cold one" — admiration and complaint together.', { x: 'winter' }),
    Q(2, 'From 2026, what do the P2 Q4 bullets ask you to do with methods?', 'Comment on the writers\' methods (you do not have to compare the methods themselves)', ['Ignore the methods completely', 'Count the methods in each text', 'Compare only the punctuation'], 'AQA changed the wording to "comment on", so the marks focus on comparing perspectives.'),
    Q(2, 'Which is the best way to organise a Q4 answer?', 'Point by point: each paragraph compares both writers on one idea', ['All of Source A, then all of Source B, with no links', 'Only Source B', 'A list of quotations'], 'Integrated comparison is easier to make perceptive.'),
    Q(3, 'Which sentence compares perspectives AND methods most effectively?', '"Both writers find something to admire in the railway, yet Thomas\'s admiration is grudging — his short verdict, \'a marvel, and a cold one\', ends on complaint — whereas the commuter\'s comic hyperbole melts into genuine fondness."', ['"Thomas likes the train and so does the commuter."', '"Source A uses hyperbole. Source B uses a simile."', '"Both texts are about trains."'], 'Perspective + method + effect, for both writers, linked by connectives.'),
    Q(3, 'Which tone word is most precise for "the only kindness the Railway Company has thought fit to provide"?', 'sardonic', ['joyful', 'neutral', 'romantic'], 'Sardonic = grimly mocking. A precise tone word lifts your Q4.', { x: 'winter', lines: [4, 4] }),
    Q(3, 'How can the writers\' different CONTEXTS explain their perspectives?', 'Thomas sees early rail as new and harsh; the commuter sees an established service they rely on daily', ['Context never matters in Q4', 'Both lived in the same year', 'Thomas worked for the railway'], 'Q4 rewards understanding why perspectives differ — form, audience and era help.')
  ]);
  const MOD_Q4P2 = [
    ['Grade 4 (Level 2)', 'Source A likes the train but Source B does not like it as much. Source B says it is cold and they are like herrings. Source A uses humour like "four hundred elbows". Both writers say the train is a miracle or a marvel.', 'Some comparison and relevant quotes, but perspectives are simplified and methods are named rather than explained.'],
    ['Grade 6 (Level 3)', 'Both writers are amazed by the train but also complain about it. Thomas calls it "a marvel, and a cold one", which shows he is impressed but uncomfortable. Similarly, the modern writer calls it a "crowded, sweaty, overpriced miracle", using a list of negative adjectives before a positive word. However, the modern writer seems fonder of the train because they say they have "come, strangely, to love it", whereas Thomas mainly focuses on the poor conditions.', 'A clear comparison of perspectives with explained methods and connectives. Needs more precise tone words and deeper analysis of why the views differ.'],
    ['Grade 9 (Level 4)', 'Both writers are torn between wonder and grievance, but they resolve the tension in opposite directions. Thomas\'s perspective is sardonic: his ironic thanks for the company\'s "only kindness" exposes a service that treats third-class passengers as freight, and his verdict, "a marvel, and a cold one", lets the complaint have the last word. The modern commuter begins where Thomas ends, with discomfort, yet the commuter\'s comic hyperbole ("four hundred elbows") turns shared misery into something communal, and the final fragment, "A crowded, sweaty, overpriced miracle", lets wonder win. The difference is partly context: for Thomas, rail is new and indifferent to the poor; for the commuter, it is ordinary, which allows them to rediscover it as extraordinary.', 'Perceptive comparison of perspectives, precise tone vocabulary, methods analysed for effect, judicious quotes from both texts and an insight into why the views differ.']
  ];
  const cp = T({ id: 'en-p2q4', title: 'P2 Q4 · Compare Perspectives', grade: '3–9', spec: ['P2 Q4', 'AO3'], paper: 2,
    blurb: 'Compare the writers\' attitudes and how they convey them — the 16-mark comparison.',
    videos: [vid('p2q4', ids(cpB))],
    cards: [
      ['The question', 'Compare how the writers convey their perspectives on [topic].', 'Whole of both sources · 16 marks · ~20 min.'],
      ['Perspective', 'The writer\'s attitude, feelings, viewpoint.'],
      ['Method', 'Comment on HOW each conveys it: tone, language, structure.'],
      ['Structure', 'Point by point. Both texts in every paragraph.', 'Connectives: whereas, similarly, however.'],
      ['Level 4 (13–16)', 'Perceptive comparison of perspectives.', 'Methods analysed. Judicious detail from both.']
    ],
    flash: [['P2 Q4 tests', 'AO3 — comparing perspectives and how they are conveyed'], ['P2 Q4 marks', '16 (about 20 minutes)'], ['Perspective', 'A writer\'s attitude or viewpoint'], ['Best structure for Q4', 'Point by point, both texts in each paragraph'], ['Sardonic', 'Grimly mocking'], ['Ambivalent', 'Having mixed feelings']],
    gens: cpB,
    learn: { read: [
      'P2 Q4 asks you to compare how the two writers convey their perspectives on a shared topic, using the whole of both sources. It is AO3, 16 marks, about 20 minutes.',
      'First, pin each perspective down in one precise word or phrase (ambivalent, sardonic, nostalgic, indignant). Then find the methods that convey it: tone, word choices, imagery, structure.',
      'Write point by point. Each paragraph: shared topic → Writer A\'s view + method + effect → connective → Writer B\'s view + method + effect. Context, audience and form can explain WHY their views differ.'
    ], models: MOD_Q4P2,
    tip: 'Do not repeat your Q2 answer. Q2 = what the texts tell us. Q4 = what the writers THINK and FEEL, and how they show it.' } });

  /* ================= R10 · Tone and attitude vocabulary ================= */
  const toB = bank('en-tone', [
    Q(1, 'What does NOSTALGIC mean?', 'Longing fondly for the past', ['Angry about the present', 'Excited about the future', 'Bored by everything'], 'Nostalgic: "the good old days".'),
    Q(1, 'What does CRITICAL mean as a tone?', 'Finding fault or disapproving', ['Very important', 'Full of praise', 'Unsure'], 'A critical writer points out what is wrong.'),
    Q(2, 'What does INDIGNANT mean?', 'Angry at something unfair', ['Calm and relaxed', 'Confused', 'Proud'], 'Indignation = righteous anger at injustice.'),
    Q(2, 'What does AMBIVALENT mean?', 'Having mixed or contradictory feelings', ['Strongly in favour', 'Strongly against', 'Not interested at all'], 'Thomas: a marvel, but a cold one.'),
    Q(2, 'What does WRY mean?', 'Dryly humorous, often mocking gently', ['Furious', 'Heartbroken', 'Formal and serious'], 'The commuter\'s "four hundred elbows" is wry.'),
    Q(3, 'What does SARDONIC mean?', 'Grimly mocking or cynical', ['Cheerful and warm', 'Romantic', 'Neutral and factual'], 'Stronger and darker than wry.'),
    Q(3, 'What does DISPARAGING mean?', 'Speaking about something as if it has little value', ['Praising highly', 'Explaining clearly', 'Encouraging'], 'Disparaging = belittling.'),
    Q(3, 'Which tone pair best describes the two sources overall?', 'Thomas: sardonic but impressed · Commuter: wry and affectionate', ['Thomas: joyful · Commuter: furious', 'Both: neutral and factual', 'Thomas: nostalgic · Commuter: terrified'], 'Precise tone words make Q4 comparisons perceptive.')
  ]);
  const tone = T({ id: 'en-tone', title: 'Attitude & Tone Words', grade: '3–9', spec: ['P2 Q4', 'AO3'], paper: 2,
    blurb: 'Precise words for perspectives: ambivalent, sardonic, wry, indignant, nostalgic…',
    cards: [
      ['Positive', 'enthusiastic · admiring · affectionate · nostalgic'],
      ['Negative', 'critical · indignant · scornful · disparaging'],
      ['Humour', 'wry (gentle) · sardonic (grim) · satirical'],
      ['Mixed', 'ambivalent · conflicted · reluctant admiration']
    ],
    flash: [['Nostalgic', 'Longing fondly for the past'], ['Indignant', 'Angry at injustice'], ['Ambivalent', 'Mixed feelings'], ['Wry', 'Dryly, gently humorous'], ['Sardonic', 'Grimly mocking'], ['Disparaging', 'Belittling']],
    gens: toB,
    learn: { read: [
      'Q4 answers live or die on how precisely you name a perspective. "Negative" is vague; "sardonic" or "indignant" shows exactly what you mean — and makes the examiner trust your reading.',
      'Learn a handful of words in each family: positive, negative, humorous and mixed. Then use them in topic sentences: "Whereas Thomas is sardonic, the commuter is wry."'
    ], ex: ['Choose a precise tone word for: "Perhaps it is. A crowded, sweaty, overpriced miracle."', ['The writer complains (crowded, sweaty, overpriced).', 'They still call it a miracle.', 'Humour + fondness.'], 'Wry and affectionate'],
    tip: 'One precise tone word in each topic sentence instantly lifts a Q4 answer.' } });

  register('e10', [cp, tone]);
})();
