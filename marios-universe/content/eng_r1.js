/* Wordspire — Region 1: Reading foundations, Region 2: The language toolkit. All questions written for this app. */
(function () {
  const { Q, bank, ids, T, register, vid } = window.ENQ;

  /* ================= R1 · The exam map ================= */
  const mapB = bank('en-map', [
    Q(1, 'How many papers are there in AQA GCSE English Language?', 'Two', ['One', 'Three', 'Four'], 'Paper 1 (fiction + creative writing) and Paper 2 (non-fiction + viewpoint writing). Each is 50% of the grade.'),
    Q(1, 'How long is each English Language paper?', '1 hour 45 minutes', ['1 hour 30 minutes', '2 hours', '1 hour 15 minutes'], 'Both papers are 1 hour 45 minutes, 80 marks.'),
    Q(1, 'How many marks is each paper worth?', '80', ['60', '100', '40'], '40 for reading (Section A) + 40 for writing (Section B) = 80.'),
    Q(1, 'What kind of text is the source on Paper 1?', 'A literary fiction extract from the 20th or 21st century', ['Two non-fiction texts from different centuries', 'A poem from the 19th century', 'A newspaper article from this year'], 'Paper 1 = one fiction extract (20th or 21st century). Paper 2 = two linked non-fiction texts.'),
    Q(1, 'What kind of texts are on Paper 2?', 'Two linked non-fiction texts: one 19th-century, one 20th or 21st-century', ['One modern novel extract', 'Two poems from the same century', 'A play script and a letter'], 'Paper 2 always pairs a 19th-century text with a 20th or 21st-century one on a linked topic.'),
    Q(2, 'Question 5 on each paper is worth 40 marks. How are they split?', '24 for content and organisation (AO5), 16 for technical accuracy (AO6)', ['20 for content, 20 for spelling', '30 for ideas, 10 for punctuation', '16 for content and organisation, 24 for technical accuracy'], 'AO5 = 24 (what you say and how it is organised). AO6 = 16 (sentences, punctuation, spelling, vocabulary).'),
    Q(2, 'Roughly how long should you spend on each Question 5?', 'About 45 minutes (including 5 minutes planning)', ['About 15 minutes', 'About 25 minutes', 'About 1 hour 15 minutes'], 'Q5 is half the marks on the paper, so it deserves about 45 minutes.'),
    Q(2, 'What is the rough timing rule for the reading questions?', 'About a minute per mark, after about 15 minutes of reading', ['Two minutes per mark with no reading time', 'Ten minutes per question whatever the marks', 'Write Q5 first, then share the time left'], '4 marks ≈ 5 min, 8 marks ≈ 10 min, 12 marks ≈ 15 min, 16 marks ≈ 20 min, 20 marks ≈ 25 min.'),
    Q(2, 'Which question on Paper 1 is worth the most reading marks?', 'Question 4 — evaluation (20 marks)', ['Question 1 — multiple choice (4 marks)', 'Question 2 — language (8 marks)', 'Question 3 — structure (8 marks)'], 'P1 Q4 = 20 marks, so it gets about 25 minutes.'),
    Q(2, 'Which question on Paper 2 asks you to compare the writers\' perspectives?', 'Question 4 (16 marks)', ['Question 1 (4 marks)', 'Question 2 (8 marks)', 'Question 3 (12 marks)'], 'P2 Q4 = compare viewpoints and how they are conveyed (AO3).'),
    Q(3, 'Which assessment objective is about EVALUATING a text critically?', 'AO4', ['AO1', 'AO2', 'AO3'], ['AO1 = find, interpret, synthesise.', 'AO2 = language and structure.', 'AO3 = compare perspectives.', 'AO4 = evaluate (P1 Q4).']),
    Q(3, 'Which assessment objective is tested by P2 Q2 (summary of differences)?', 'AO1', ['AO2', 'AO3', 'AO4'], 'P2 Q2 tests AO1: find, interpret and synthesise information from both texts.'),
    Q(3, 'What does AO6 reward?', 'A range of vocabulary and sentence structures, with accurate spelling and punctuation', ['Comparing the writers\' ideas and perspectives', 'Analysing language and structure with terminology', 'Matching tone and register to audience and purpose'], 'AO6 = technical accuracy (16 marks on each Q5).'),
    Q(3, 'Which question does NOT test AO2?', 'P2 Q2', ['P1 Q2', 'P1 Q3', 'P2 Q3'], ['AO2 (how language/structure create effects) = P1 Q2, P1 Q3, P2 Q3.', 'P2 Q2 is AO1 (summary/inference).']),
    Q(3, 'What is the Spoken Language endorsement?', 'A separate presentation graded Pass, Merit or Distinction — it does not change your 1–9 grade', ['A speaking section inside Paper 2 worth 20 marks', 'An optional third paper you can sit for extra marks', 'A listening test that counts as 10% of the grade'], 'It is reported separately on your certificate.')
  ]);
  const exam = T({ id: 'en-map', title: 'The Exam Map', grade: '1–4', spec: ['AO1', 'AO2', 'AO3', 'AO4', 'AO5', 'AO6'], paper: 0,
    blurb: 'Both papers, every question, the marks, the timings and the six AOs.',
    videos: [vid('p1rap', ids(mapB))],
    cards: [
      ['Two papers', 'Each: 1 hour 45 minutes, 80 marks, 50% of the grade.', 'Section A reading (40). Section B writing (40).'],
      ['Paper 1 · Creative', 'One fiction extract, 20th or 21st century.', 'Q1 4 · Q2 8 · Q3 8 · Q4 20 · Q5 40.'],
      ['Paper 2 · Viewpoints', 'Two non-fiction texts: one 19th-century, one 20th/21st.', 'Q1 4 · Q2 8 · Q3 12 · Q4 16 · Q5 40.'],
      ['Timing', 'About 15 min reading first.', 'Then about a minute per mark.', 'Q5: 45 minutes (5 to plan, 5 to check).'],
      ['AO1–AO4 (reading)', 'AO1 find, interpret, synthesise.', 'AO2 language and structure.', 'AO3 compare perspectives.', 'AO4 evaluate critically.'],
      ['AO5–AO6 (writing)', 'AO5 content and organisation (24).', 'AO6 technical accuracy (16).']
    ],
    flash: [['Length of each paper', '1 hour 45 minutes'], ['Marks per paper', '80 (40 reading + 40 writing)'], ['P1 source', 'One fiction extract, 20th or 21st century'], ['P2 sources', 'Two linked non-fiction texts: 19th century + 20th/21st'],
      ['P1 marks Q1–Q5', '4, 8, 8, 20, 40'], ['P2 marks Q1–Q5', '4, 8, 12, 16, 40'], ['AO1', 'Find and interpret explicit and implicit information; select and synthesise'], ['AO2', 'Analyse how language and structure create effects, with terminology'],
      ['AO3', 'Compare writers\' ideas and perspectives, and how they are conveyed'], ['AO4', 'Evaluate texts critically, with references'], ['AO5', 'Write clearly and imaginatively; match tone and register; organise'], ['AO6', 'Range of vocabulary and sentences; accurate spelling and punctuation']],
    gens: mapB,
    learn: { read: [
      'English Language is two exams. Each lasts 1 hour 45 minutes and is out of 80. Each has a reading section (40 marks) and a writing section (40 marks). There is no coursework and no set text: every source is unseen.',
      'Paper 1 gives you one fiction extract from the 20th or 21st century. Q1 (4) is four multiple-choice questions. Q2 (8) is language. Q3 (8) is structure, aimed at one named effect such as suspense. Q4 (20) asks how far you agree with a statement about the second half. Q5 (40) is a description or a story opening.',
      'Paper 2 gives you two non-fiction texts on the same topic: one from the 19th century and one from the 20th or 21st. Q1 (4) is "shade four true statements". Q2 (8) is a summary of differences or similarities. Q3 (12) is language. Q4 (16) compares the writers\' perspectives. Q5 (40) is viewpoint writing: an article, letter, speech, essay or leaflet.',
      'The secret to timing: about a minute per mark. Writing is half the paper, so never leave Q5 less than 45 minutes.'
    ], ex: ['You have 105 minutes for Paper 1. Plan your time.', ['Reading the source: 10 minutes.', 'Q1: 5 · Q2: 10 · Q3: 10 · Q4: 25 (= 50).', 'Q5: 45 (5 plan, 35 write, 5 check).', '10 + 50 + 45 = 105 minutes.'], 'Read 10 · Q1 5 · Q2 10 · Q3 10 · Q4 25 · Q5 45'],
    tip: 'Many students lose 10+ marks by running out of time on Q5. Do the reading questions briskly and protect your 45 minutes.' } });

  /* ================= R1 · Explicit, implicit and inference ================= */
  const infB = bank('en-inf', [
    Q(1, 'What does EXPLICIT information mean?', 'Information that is stated directly in the text', ['Information you have to work out from clues', 'Information about the writer\'s life', 'Information that is false'], 'Explicit = said outright. You can point to it.'),
    Q(1, 'What does IMPLICIT information mean?', 'Information that is suggested, so you have to work it out', ['Information stated word for word', 'Information in the title only', 'Information the examiner gives you'], 'Implicit = hinted at. You infer it from clues.'),
    Q(1, 'What is an INFERENCE?', 'A sensible conclusion you work out from clues in the text', ['A quotation copied from the text', 'A guess with no evidence', 'A summary of the whole plot'], 'Inference = reading between the lines, backed up by evidence.'),
    Q(1, '"Her hands trembled as she opened the letter." What can you INFER?', 'She is nervous or afraid about what the letter says', ['She has just come in from the cold', 'The letter is very heavy', 'She is very old'], 'Trembling hands while opening a letter suggest anxiety about its contents. That is an inference from a clue.'),
    Q(2, '"For eleven years he had kept the light at Carrow Point." Is this explicit or implicit information about Elias?', 'Explicit — it is stated directly', ['Implicit — you have to infer it', 'Neither — it is about the setting', 'Implicit — the number is a metaphor'], 'The text tells you straight out how long he has kept the light.', { x: 'lighthouse', lines: [2, 2] }),
    Q(2, '"He knew every stair of the iron spiral by the sound it made under his boots." What does this IMPLY?', 'He is very familiar with the lighthouse after years of routine', ['He is blind', 'The stairs are broken', 'He has just arrived at the lighthouse'], 'Knowing each stair by its sound suggests long familiarity — an implicit detail.', { x: 'lighthouse', lines: [3, 3] }),
    Q(2, 'Which phrase is the best way to start an inference?', '"This suggests that…"', ['"In the text it says…"', '"The writer uses a quote…"', '"I like this bit because…"'], 'Inference phrases: this suggests, this implies, this hints that, we can infer…'),
    Q(2, '"Priya threaded between the stalls… pretending she was not looking for him." What can you infer?', 'She is secretly hoping to see someone, and hiding it', ['She has lost her purse', 'She works at the market', 'She does not like the market'], '"Pretending she was not looking" tells us she IS looking — she is hiding her hope.', { x: 'market', lines: [2, 2] }),
    Q(3, 'Which is the MOST perceptive inference about "the space where his table had stood was a puddle, perfectly round, holding a small grey sky"?', 'The empty space reflects Priya\'s grief: where her grandfather was, there is now only a cold, grey emptiness', ['It has been raining at the market', 'The table was round and grey', 'The market has a drainage problem'], ['The literal reading (rain) is true but not perceptive.', 'A grade 9 inference links the image to character and feeling: absence, loss, a grey mood.'], { x: 'market', lines: [7, 7] }),
    Q(3, 'Which is the best AO1 statement for P2 Q2 about Thomas\'s journey?', 'Thomas\'s carriage is bitterly cold and cramped, which implies third-class passengers were given little comfort', ['Thomas writes a letter to his sister', 'The letter says "My dear Sister"', 'The train is a train'], ['A good AO1 point = a clear statement + an inference.', '"Cold and cramped" is supported by "numb fingers" and "pressed together like herrings".'], { x: 'winter' }),
    Q(3, '"I confess the warmth of my neighbours is the only kindness the Railway Company has thought fit to provide." What does this imply about the writer\'s attitude to the Railway Company?', 'He is sarcastic and critical — the company has provided nothing for passengers\' comfort', ['He is grateful for the company\'s generosity', 'He works for the Railway Company', 'He thinks the neighbours are rude'], 'The irony ("only kindness… thought fit to provide") implies criticism.', { x: 'winter', lines: [4, 4] }),
    Q(3, 'Why do inferences need evidence?', 'Without evidence an inference is just a guess, and gets few marks', ['Examiners only count the number of quotations', 'Evidence makes the answer longer', 'Evidence is only needed on Paper 2'], 'Point (inference) + evidence (short quote) + explanation is the basic unit of every reading answer.')
  ]);
  const infer = T({ id: 'en-infer', title: 'Explicit, Implicit & Inference', grade: '1–5', spec: ['AO1'], paper: 1,
    blurb: 'Stated or suggested? How to read between the lines — with evidence.',
    cards: [
      ['Explicit', 'Stated directly. You can point to it.', '"The door was red."'],
      ['Implicit', 'Suggested. You work it out from clues.', '"She slammed the door" → she is angry.'],
      ['Inference', 'A sensible conclusion from clues.', 'Always backed by a short quotation.'],
      ['Inference starters', 'This suggests… · This implies…', 'This hints that… · We can infer…'],
      ['Perceptive = deeper', 'Grade 4: what is happening.', 'Grade 9: what it reveals about feelings, ideas, the writer\'s purpose.']
    ],
    flash: [['Explicit', 'Stated directly in the text'], ['Implicit', 'Suggested — you have to work it out'], ['Inference', 'A sensible conclusion from clues, backed by evidence'], ['Best inference phrase', '"This suggests that…"'],
      ['What makes an inference perceptive?', 'It goes beyond the obvious and links to feelings, ideas or purpose'], ['Point + evidence + …', 'Explanation (inference)']],
    gens: infB,
    learn: { read: [
      'Explicit information is stated directly: you can put your finger on it. Implicit information is suggested: the writer drops clues and you work out the meaning. Working it out is called inference.',
      'An inference is not a guess. It is a sensible conclusion supported by a detail. "Her hands trembled" → she is frightened. The trembling is your evidence.',
      'Grade 9 readers infer more deeply. They ask: what does this reveal about a character\'s feelings, a relationship, or what the writer wants us to think? Then they say so in one precise sentence.'
    ], x: 'market', ex: ['What can you infer about Priya from line 6, "She had not been back since the funeral"?', ['Explicit: she has not visited since her grandfather\'s funeral.', 'Implicit: returning is painful; the market is tied to her grief.', 'So she is facing a place she has been avoiding.'], 'She has avoided the market because it reminds her of her grandfather — coming back is an act of courage'],
    tip: 'Paraphrasing ("she went to the market") is not inference. Ask yourself: what does this TELL me that the words do not say outright?' } });

  /* ================= R1 · Choosing quotations ================= */
  const quoB = bank('en-quo', [
    Q(1, 'What makes a quotation "judicious"?', 'It is short, precise and chosen because it proves your exact point', ['It is as long as possible to show you read the text', 'It is the first line of the text', 'It contains a lot of punctuation'], 'Judicious = well-chosen. Usually 1–5 words.'),
    Q(1, 'How long should most quotations be?', 'A few words — often just one to five', ['A full paragraph', 'At least two full sentences', 'Exactly ten words'], 'Short quotations let you zoom in on single words, which is where high marks are.'),
    Q(1, 'What does "embedding" a quotation mean?', 'Fitting the quoted words smoothly into your own sentence', ['Putting the quotation on a separate line', 'Writing the quotation in capitals', 'Leaving out the quotation marks'], 'Example: The tower "groaned like something wounded", suggesting…'),
    Q(2, 'Which quotation best proves "Elias is losing control of the situation"?', '"stiff and stupid with cold"', ['"For eleven years he had kept the light"', '"the supply boat that came every second Tuesday"', '"He knew every stair"'], '"Stiff and stupid" shows his body failing him — proof he is losing control.', { x: 'lighthouse' }),
    Q(2, 'Which is an embedded quotation?', 'The sea seems violent, as if it "meant to tear them out by the roots".', ['The sea is violent. Quote: "tear them out by the roots".', '"the sea hurled itself against the rocks as if it meant to tear them out by the roots" This shows the sea is violent.', 'The sea is violent (line 4).'], 'Embedding = the quotation reads as part of your sentence.', { x: 'lighthouse', lines: [4, 4] }),
    Q(2, 'Which quotation best supports "The market is busy and full of life"?', '"already awake, yawning its shutters open"', ['"She had not been back since the funeral"', '"She stared into it for a long time"', '"a small grey sky"'], 'Personifying the market as waking up suggests it coming to life.', { x: 'market' }),
    Q(2, 'Why is a short quotation usually better than a long one?', 'You can analyse individual word choices in detail', ['It saves ink', 'Examiners cannot read long quotations', 'Long quotations are not allowed'], 'Examiners reward analysis of precise words, not copying.'),
    Q(3, 'A student writes: "The writer says \'The storm had been building since noon, but it was not until the lamp failed that Elias felt afraid\' which shows he is scared." How should they improve it?', 'Quote just "felt afraid" or "the lamp failed" and analyse why the failure triggers fear', ['Add another long quotation from the next line', 'Remove the quotation and describe the storm', 'Put the quotation in bold'], ['The long quote is not judicious.', 'Zoom in: the lamp failing (his duty, his light) is what frightens him — not the storm itself.'], { x: 'lighthouse', lines: [1, 1] }),
    Q(3, 'Which quotation from Thomas\'s letter best proves the journey is UNCOMFORTABLE?', '"pressed together like herrings in a barrel"', ['"we shall reach the city by noon"', '"It is a marvel"', '"My dear Sister"'], 'The simile shows passengers crushed together like fish packed for market.', { x: 'winter' }),
    Q(3, 'Which quotation best supports a perceptive point that Thomas has MIXED feelings about the railway?', '"It is a marvel, and a cold one."', ['"Twelve of us sit upon bare boards"', '"which is to say that I write with numb fingers"', '"Your affectionate brother"'], '"Marvel" (admiration) + "cold" (discomfort) in one line — both feelings at once.', { x: 'winter', lines: [6, 6] })
  ]);
  const quotes = T({ id: 'en-quotes', title: 'Choosing Quotations', grade: '2–6', spec: ['AO1', 'AO2'], paper: 1,
    blurb: 'Short, sharp, embedded. How to pick the one word that proves your point.',
    cards: [
      ['Judicious', 'Short and precise: 1–5 words.', 'Chosen to prove THIS point.'],
      ['Embed it', 'Make the quote part of your sentence.', 'The tower "groaned", suggesting…'],
      ['Zoom in', 'Pick out ONE word.', 'The verb "hurled" suggests deliberate violence.'],
      ['Avoid', 'Long copied sentences.', 'Quotations with no explanation.', '"Line 4 says…"']
    ],
    flash: [['Judicious quotation', 'Short, precise, well-chosen evidence'], ['Embedding', 'Fitting a quotation into your own sentence'], ['Ideal quotation length', 'One to five words'], ['Why zoom in?', 'Analysing single words earns the highest marks']],
    gens: quoB,
    learn: { read: [
      'Top answers use short quotations. A short quotation lets you zoom in on the single word that matters, and analysing that word is where marks come from.',
      'Embed your quotations: make them part of your sentence. "The sea hurled itself against the rocks" becomes: The sea "hurled itself" at the rocks, as if it chose to attack.',
      'Before you copy anything, ask: which ONE word in this line does the most work? Quote that, then explain it.'
    ], x: 'lighthouse', ex: ['Make a judicious, embedded point about the storm from line 4.', ['Find the strongest word: "hurled".', 'Embed it: The sea "hurled itself" against the rocks…', 'Explain: the verb suggests the sea is attacking on purpose, making nature seem hostile.'], 'The sea "hurled itself" at the rocks: the violent verb makes nature seem deliberately hostile to Elias'],
    tip: 'If your quotation is longer than your explanation, it is too long.' } });

  register('e1', [exam, infer, quotes]);

  /* ================= R2 · Word classes ================= */
  const wcB = bank('en-wc', [
    Q(1, 'What is a NOUN?', 'A word for a person, place, thing or idea', ['A word for an action', 'A word that describes a noun', 'A word that joins clauses'], 'Noun: Elias, lighthouse, storm, fear.'),
    Q(1, 'What is a VERB?', 'A word for an action, a state or a happening', ['A word for a place', 'A word that describes a noun', 'A word that replaces a noun'], 'Verb: climbed, groaned, is, seemed.'),
    Q(1, 'What is an ADJECTIVE?', 'A word that describes a noun', ['A word that describes a verb', 'A naming word', 'A joining word'], 'Adjective: dead wick, black water, iron spiral.'),
    Q(1, 'What is an ADVERB?', 'A word that describes a verb, an adjective or another adverb', ['A word that describes a noun', 'A word for a feeling', 'A word for a place'], 'Adverb: slowly, suddenly, very, almost. Many end in -ly.'),
    Q(1, 'In "The black water churned", which word is the adjective?', 'black', ['water', 'churned', 'The'], '"Black" describes the noun "water".'),
    Q(1, 'In "Elias climbed slowly", which word is the adverb?', 'slowly', ['Elias', 'climbed', 'There is no adverb'], '"Slowly" describes how he climbed (the verb).'),
    Q(2, 'Which word is an ABSTRACT noun?', 'fear', ['lighthouse', 'boots', 'matches'], 'Abstract nouns name ideas or feelings you cannot touch: fear, hope, freedom.'),
    Q(2, 'Which is a MODAL verb?', 'must', ['run', 'happy', 'quickly'], 'Modal verbs show possibility or necessity: can, could, may, might, must, shall, should, will, would.'),
    Q(2, 'What is an IMPERATIVE verb?', 'A verb that gives a command', ['A verb in the past tense', 'A verb that describes feelings', 'A verb ending in -ing'], 'Imperatives: Stop. Imagine. Act now. Used a lot in persuasive writing.'),
    Q(2, 'Which word is a PRONOUN?', 'they', ['tower', 'quickly', 'beneath'], 'Pronouns replace nouns: I, you, he, she, it, we, they.'),
    Q(2, 'Which word is a PREPOSITION?', 'beneath', ['storm', 'trembled', 'wounded'], 'Prepositions show position or relationship: beneath, above, through, beside.'),
    Q(2, 'Which word is a SUBORDINATING conjunction?', 'although', ['and', 'but', 'or'], 'Subordinating conjunctions (although, because, when, if, since) start a subordinate clause. And/but/or are coordinating.'),
    Q(3, 'Why might a writer use the second-person pronoun "you" in a persuasive article?', 'To speak directly to the reader and make them feel personally involved', ['To show the writer is talking about themselves', 'To make the article more formal and distant', 'To show the events are in the past'], 'Direct address ("you") pulls the reader in.'),
    Q(3, 'In "the sea hurled itself against the rocks", what is the effect of the verb "hurled"?', 'It suggests violent, deliberate force, as if the sea were attacking', ['It shows the sea is calm and gentle', 'It shows the scene is happening in the future', 'It is an adjective describing the rocks'], 'Analysing a precise verb is a classic grade 7–9 move.', { x: 'lighthouse', lines: [4, 4] }),
    Q(3, 'Which use of the first-person plural "we" is most persuasive?', '"Together, we can end this — but only if we act today."', ['"We went to the shops on Monday."', '"We is a pronoun."', '"We were late because the bus broke."'], 'Inclusive "we" builds unity between writer and reader, a key persuasive method.'),
    Q(3, 'Which sentence uses an adverb to change the meaning most powerfully?', '"She almost forgave him."', ['"She forgave him."', '"She forgave him on Tuesday."', '"She, a teacher, forgave him."'], '"Almost" changes everything: she did NOT forgive him. One adverb, huge effect.')
  ]);
  const wc = T({ id: 'en-wordclass', title: 'Word Classes', grade: '1–5', spec: ['AO2'], paper: 0,
    blurb: 'Nouns, verbs, adjectives, adverbs, pronouns and more — the words you need to name methods.',
    cards: [
      ['Noun', 'Person, place, thing, idea.', 'Abstract nouns: fear, hope, grief.'],
      ['Verb', 'Action or state.', 'Modal: could, should, must. Imperative: Stop!'],
      ['Adjective · Adverb', 'Adjective describes a noun.', 'Adverb describes a verb/adjective (often -ly).'],
      ['Pronoun', 'Replaces a noun.', '1st I/we · 2nd you · 3rd he/she/it/they.'],
      ['Preposition · Conjunction', 'Preposition: position (under, through).', 'Conjunction joins (and, but, because, although).']
    ],
    flash: [['Noun', 'Person, place, thing or idea'], ['Abstract noun', 'An idea or feeling: fear, love, freedom'], ['Verb', 'Action or state'], ['Modal verb', 'can, could, may, might, must, shall, should, will, would'],
      ['Imperative verb', 'A command: "Imagine…"'], ['Adjective', 'Describes a noun'], ['Adverb', 'Describes a verb, adjective or adverb'], ['Pronoun', 'Replaces a noun'],
      ['Preposition', 'Shows position or relationship'], ['Subordinating conjunction', 'although, because, when, if, since…']],
    gens: wcB,
    learn: { read: [
      'You need word classes to name a writer\'s methods precisely. "The writer uses the verb \'hurled\'" is far stronger than "the writer uses a good word".',
      'Verbs are often the most powerful words in a sentence. Look for verbs that suggest violence, speed, hesitation or emotion, and say what they suggest.',
      'Adjectives and adverbs add detail and attitude. Pronouns build relationships: "you" speaks to the reader, "we" builds unity, "they" can create an enemy.'
    ], ex: ['Name the word classes in: "The ancient tower groaned loudly."', ['ancient — adjective (describes tower).', 'tower — noun.', 'groaned — verb.', 'loudly — adverb (describes groaned).'], 'adjective · noun · verb · adverb'],
    tip: 'Never just name a word class. Always add what the word suggests and why the writer chose it.' } });

  /* ================= R2 · Figurative language ================= */
  const figB = bank('en-fig', [
    Q(1, 'What is a SIMILE?', 'A comparison using "like" or "as"', ['A comparison saying something IS something else', 'Giving human qualities to an object', 'Words beginning with the same sound'], '"Like herrings in a barrel" is a simile.'),
    Q(1, 'What is a METAPHOR?', 'Describing something as if it IS something else', ['A comparison using "like" or "as"', 'An exaggeration for effect', 'A word that sounds like its meaning'], '"The classroom was a zoo" — not literally, but it says it IS one.'),
    Q(1, 'What is PERSONIFICATION?', 'Giving human qualities or actions to something non-human', ['Describing a person in detail', 'Comparing two people', 'Speaking directly to the reader'], '"The tower groaned" — towers cannot groan like people.'),
    Q(1, '"His voice was like gravel." What technique is this?', 'Simile', ['Metaphor', 'Personification', 'Onomatopoeia'], 'It compares using "like".'),
    Q(2, 'What is PATHETIC FALLACY?', 'When the weather or setting reflects the mood of a character or scene', ['When a character feels sorry for themselves', 'A mistake made by the writer', 'A very sad ending'], 'A storm as a character panics; grey skies at a funeral.'),
    Q(2, 'What is SYMBOLISM?', 'When an object, colour or image stands for a bigger idea', ['When a writer uses symbols like & and %', 'A list of three things', 'A comparison using "as"'], 'A dead wick in a lighthouse could symbolise hope going out.'),
    Q(2, '"the market was already awake, yawning its shutters open". What technique?', 'Personification', ['Simile', 'Pathetic fallacy', 'Alliteration'], 'Markets cannot wake or yawn — human actions given to a place.', { x: 'market', lines: [1, 1] }),
    Q(2, '"Grief was an anchor dragging her down." What technique?', 'Metaphor', ['Simile', 'Hyperbole', 'Onomatopoeia'], 'It says grief IS an anchor, without "like" or "as".'),
    Q(2, 'What is an EXTENDED METAPHOR?', 'A metaphor developed over several lines or a whole text', ['A very long simile', 'A metaphor that uses "like"', 'Two metaphors that contradict each other'], 'E.g. describing a city as a living body throughout a passage.'),
    Q(3, 'In The Keeper, the storm worsens just as Elias\'s fear grows. This is best described as…', 'Pathetic fallacy — the violent weather mirrors his rising panic', ['A simile comparing the storm to fear', 'Onomatopoeia — the storm sounds like fear', 'An oxymoron — calm and storm together'], 'Weather reflecting emotion = pathetic fallacy.', { x: 'lighthouse' }),
    Q(3, 'Which is the most perceptive comment on "the wick lay dead in its brass cradle"?', 'The metaphor "dead" and the image of a "cradle" make the light seem like a lost child, hinting at helplessness and death', ['The writer tells us the wick is not working', 'The writer uses alliteration on "brass"', 'The lighthouse is made of brass'], ['"Dead" + "cradle" = life and death in one image.', 'Linking the image to mood and theme is grade 9 thinking.'], { x: 'lighthouse', lines: [8, 8] }),
    Q(3, 'Why might a writer use personification of the sea, such as "the sea hurled itself"?', 'To make nature seem like a deliberate enemy, increasing the threat', ['To make the sea seem friendly and calm', 'To show the narrator is a sailor', 'To slow the story down'], 'Giving the sea intention makes it a hostile force — tension rises.', { x: 'lighthouse', lines: [4, 4] }),
    Q(3, 'A student writes "The writer uses a simile which makes it more interesting." Why is this weak?', 'It names the technique but says nothing about what the comparison suggests', ['Similes are not allowed in Paper 1', 'It should say "metaphor" instead', 'It is too long'], 'Technique-spotting earns little. Always explain the specific effect.')
  ]);
  const fig = T({ id: 'en-figurative', title: 'Figurative Language', grade: '1–7', spec: ['AO2'], paper: 0,
    blurb: 'Simile, metaphor, personification, pathetic fallacy, symbolism — and what they DO.',
    cards: [
      ['Simile', 'Compares with like/as.', '"like herrings in a barrel".'],
      ['Metaphor', 'Says it IS something else.', '"Grief was an anchor."', 'Extended metaphor: kept going.'],
      ['Personification', 'Human qualities to non-human things.', '"The tower groaned."'],
      ['Pathetic fallacy', 'Weather/setting mirrors mood.', 'Storm = panic. Grey sky = grief.'],
      ['Symbolism', 'An object stands for an idea.', 'Dead wick → hope going out.']
    ],
    flash: [['Simile', 'Comparison using like or as'], ['Metaphor', 'Says something IS something else'], ['Personification', 'Human qualities given to non-human things'], ['Pathetic fallacy', 'Weather or setting reflects mood'],
      ['Symbolism', 'An object, colour or image representing an idea'], ['Extended metaphor', 'A metaphor developed over several lines']],
    gens: figB,
    learn: { read: [
      'Figurative language says something that is not literally true, to make the reader see or feel more. A simile compares using "like" or "as". A metaphor says one thing IS another. Personification gives human qualities to something non-human.',
      'Pathetic fallacy is when weather or setting reflects emotion. Symbolism is when an object stands for a bigger idea.',
      'Naming the device earns very little. What matters is what the comparison makes us think and feel. Ask: what are the two things being linked, and what does that link suggest?'
    ], x: 'lighthouse', ex: ['Analyse "the tower groaned like something wounded" (line 4).', ['Technique: personification + simile.', 'Zoom in: "groaned" — pain; "wounded" — injured, vulnerable.', 'Effect: the tower, Elias\'s protection, now seems weak and suffering.', 'Link: his safety is failing, so tension rises.'], 'The tower is made to seem wounded and in pain, so the place that should protect Elias now feels fragile'],
    tip: 'The comparison is only half the job. Always say what the image suggests about character, mood or theme.' } });

  /* ================= R2 · Sound, connotation & mood ================= */
  const sndB = bank('en-snd', [
    Q(1, 'What is ALLITERATION?', 'Nearby words starting with the same consonant sound', ['Words that sound like what they mean', 'Repeated vowel sounds', 'A comparison using "like"'], '"stiff and stupid" — repeated "st" sound.'),
    Q(1, 'What is ONOMATOPOEIA?', 'A word that sounds like the noise it describes', ['A word with two opposite meanings', 'A word repeated three times', 'A made-up word'], 'crash, hiss, bang, creak, slam.'),
    Q(1, 'What is SIBILANCE?', 'Repeated "s" or "sh" sounds', ['Repeated "b" and "p" sounds', 'A long silence in a story', 'Words that rhyme'], '"the sea hissed softly on the sand" — can sound soft or sinister.'),
    Q(1, 'What is a CONNOTATION?', 'The ideas or feelings a word suggests beyond its basic meaning', ['The dictionary definition of a word', 'How a word is spelt', 'The opposite of a word'], '"Home" means a building, but connotes safety and warmth.'),
    Q(2, 'What is a SEMANTIC FIELD?', 'A group of words linked by the same topic', ['A field described in a story', 'Words with the same spelling', 'A list of adjectives'], 'wounded, dead, drowned → semantic field of death.'),
    Q(2, 'In The Keeper, "wounded", "dead" and "drowned" form a semantic field of…', 'death and injury', ['the weather', 'family', 'happiness'], 'The death imagery builds a fatal, threatening mood.', { x: 'lighthouse' }),
    Q(2, 'What is the difference between TONE and MOOD?', 'Tone is the writer\'s attitude or voice; mood is the atmosphere the reader feels', ['They mean exactly the same thing', 'Tone is about colours; mood is about weather', 'Tone is only used in poems'], 'Tone: sarcastic, warm, angry. Mood: tense, eerie, peaceful.'),
    Q(2, 'Which word has the most THREATENING connotations?', 'lurking', ['standing', 'waiting', 'staying'], '"Lurking" suggests hiding with bad intentions.'),
    Q(2, 'What is SENSORY language?', 'Language that appeals to the five senses', ['Language about common sense', 'Very formal language', 'Language about feelings only'], 'Sight, sound, smell, taste, touch — "frying onions and diesel" is smell.'),
    Q(3, '"The air was thick with frying onions and diesel and the sweet, burnt smell of sugared almonds." What is the main effect?', 'Layered smells immerse the reader in the busy, chaotic market', ['It shows Priya is hungry', 'It tells us the market sells fuel', 'It slows the story to make it boring'], 'Sensory detail (smell) + polysyndeton ("and… and") creates an overwhelming, crowded feel.', { x: 'market', lines: [3, 3] }),
    Q(3, 'Which choice best explains the connotations of "grey" in "a small grey sky"?', 'Grey connotes sadness and emptiness, reflecting Priya\'s grief', ['Grey connotes excitement and danger', 'Grey means the puddle is dirty', 'Grey is neutral and has no connotations'], 'Colour connotation linked to emotion is strong AO2 analysis.', { x: 'market', lines: [7, 7] }),
    Q(3, 'What is the effect of the plosive sounds in "black water", "boots" and "brass"?', 'Hard, harsh sounds add to the cold, threatening atmosphere', ['They make the scene sound soft and gentle', 'They show the narrator is shouting', 'They have no effect at all'], 'Plosives (b, p, t, d, k, g) can sound harsh, abrupt or violent. Only mention sound if you can explain an effect.'),
    Q(3, 'Which is the most precise description of the mood at the end of The Keeper?', 'Menacing suspense — someone is climbing towards the trapped Elias', ['Peaceful calm after the storm', 'Comic relief', 'Joyful relief that help has come'], '"Footsteps began to climb" after a bolted door slams open = menace.', { x: 'lighthouse', lines: [10, 12] })
  ]);
  const snd = T({ id: 'en-sound', title: 'Sound, Connotation & Mood', grade: '2–7', spec: ['AO2'], paper: 0,
    blurb: 'Alliteration, sibilance, onomatopoeia, connotation, semantic field, senses, tone and mood.',
    cards: [
      ['Sound devices', 'Alliteration: same first consonant.', 'Sibilance: s/sh sounds.', 'Onomatopoeia: crash, hiss.', 'Plosives: hard b/p/t/d/k/g.'],
      ['Connotation', 'What a word suggests beyond its meaning.', '"Lurking" → hidden danger.'],
      ['Semantic field', 'Group of words on one topic.', 'wounded, dead, drowned → death.'],
      ['Senses', 'Sight, sound, smell, taste, touch.', 'Immerses the reader.'],
      ['Tone vs mood', 'Tone = writer\'s attitude.', 'Mood = the reader\'s atmosphere.']
    ],
    flash: [['Alliteration', 'Same consonant sound at the start of nearby words'], ['Sibilance', 'Repeated s/sh sounds'], ['Onomatopoeia', 'A word that sounds like its meaning'], ['Plosives', 'Hard b, p, t, d, k, g sounds'],
      ['Connotation', 'Ideas or feelings a word suggests'], ['Semantic field', 'A group of words on the same topic'], ['Tone', 'The writer\'s attitude or voice'], ['Mood', 'The atmosphere created for the reader'], ['Sensory language', 'Appeals to the five senses']],
    gens: sndB,
    learn: { read: [
      'Writers choose words for their sound as well as their meaning. Alliteration and plosives can sound harsh; sibilance can sound soft or sinister; onomatopoeia brings noise onto the page.',
      'Connotations are the feelings a word carries. "Home" and "house" mean similar things, but only one feels warm. When you analyse a word, unpack its connotations.',
      'A semantic field is a group of linked words. Spotting one ("wounded… dead… drowned") lets you make a big point about the whole text\'s mood. Tone is the writer\'s attitude; mood is what the reader feels.'
    ], ex: ['Identify a semantic field in The Keeper and explain it.', ['Find linked words: "wounded", "dead", "drowned".', 'Name it: a semantic field of death.', 'Effect: it builds a sense that someone — perhaps Elias — may die tonight.'], 'Semantic field of death ("wounded", "dead", "drowned") foreshadows danger and builds a fatal mood'],
    tip: 'Only write about sound if you can give a clear effect. "The alliteration makes it flow" is not an effect.' } });

  /* ================= R2 · Sentences & rhetorical devices ================= */
  const senB = bank('en-sen', [
    Q(1, 'What is a RHETORICAL QUESTION?', 'A question asked for effect, not to get an answer', ['A question at the end of an exam', 'A question with a yes/no answer', 'Any question in speech marks'], '"Do we really want to live like this?"'),
    Q(1, 'What is HYPERBOLE?', 'Deliberate exaggeration for effect', ['An understatement', 'A comparison using "like"', 'A short sentence'], '"I\'ve told you a million times."'),
    Q(1, 'What is a list of three (tricolon)?', 'Three ideas grouped together for impact', ['Three paragraphs about one point', 'Three questions in a row', 'A sentence with three commas'], '"Warm, fast and on time."'),
    Q(1, 'What is a SIMPLE sentence?', 'A sentence with one main clause (one subject, one verb)', ['A sentence with easy words', 'A sentence with two main clauses', 'A sentence with no verb'], '"Elias climbed." — one clause.'),
    Q(2, 'What is JUXTAPOSITION?', 'Placing two contrasting ideas close together', ['Repeating a word at the start of sentences', 'Using a word that sounds like its meaning', 'Exaggerating for effect'], 'Thomas\'s "a marvel, and a cold one" sets wonder beside discomfort.'),
    Q(2, 'What is an OXYMORON?', 'Two contradictory words placed together', ['Two words that rhyme', 'A very long word', 'A question with no answer'], '"deafening silence", "bittersweet".'),
    Q(2, 'What is a MINOR sentence?', 'A fragment without a main verb, used for effect', ['A sentence with lots of clauses', 'A sentence in brackets', 'A question'], '"Silence. Darkness. Then footsteps."'),
    Q(2, 'What is a COMPLEX sentence?', 'A main clause plus at least one subordinate clause', ['Two main clauses joined by "and"', 'A sentence with difficult words', 'A sentence that is a question'], '"Although he had bolted it, the door slammed open."'),
    Q(2, 'What is ANAPHORA?', 'Repeating a word or phrase at the start of nearby sentences or clauses', ['Repeating a sound in the middle of words', 'Ending a text the way it began', 'A comparison using "as"'], '"We do not speak. We do not make eye contact." — repeated "We do not".'),
    Q(3, '"Elias climbed." is a one-sentence paragraph. What is its main effect?', 'It isolates a decisive moment, creating a pause and building tension', ['It shows the writer ran out of ideas', 'It describes the weather in detail', 'It slows the pace by adding description'], 'A very short paragraph stands out and marks a turning point.', { x: 'lighthouse', lines: [6, 6] }),
    Q(3, '"one, two, three flared and drowned in the draught". What is the effect of the list?', 'Each failed match is counted, building frustration and rising panic', ['It shows Elias is good at maths', 'It speeds up the story to the ending', 'It makes the scene peaceful'], 'Counting the failures slows time and builds tension.', { x: 'lighthouse', lines: [9, 9] }),
    Q(3, '"We are, for twenty-three minutes, a single damp organism with four hundred elbows." Which TWO methods are used?', 'Metaphor and hyperbole', ['Simile and onomatopoeia', 'Rhetorical question and oxymoron', 'Alliteration and pathetic fallacy'], '"a single damp organism" = metaphor; "four hundred elbows" = comic exaggeration.', { x: 'commute', lines: [2, 2] }),
    Q(3, '"He had bolted it. He was certain he had bolted it." What is the main effect of the repetition?', 'It shows Elias\'s disbelief and growing fear, as he tries to reassure himself', ['It shows the writer made a mistake', 'It tells us the door is safe', 'It is a rhetorical question'], 'Repetition reveals panic: he is convincing himself — and the reader knows something is wrong.', { x: 'lighthouse', lines: [11, 11] }),
    Q(3, 'Which sentence is COMPOUND?', 'The lamp failed, and the darkness swallowed the tower.', ['The lamp failed.', 'When the lamp failed, the darkness swallowed the tower.', 'Darkness. Total darkness.'], 'Compound = two main clauses joined by a coordinating conjunction (for, and, nor, but, or, yet, so).')
  ]);
  const sen = T({ id: 'en-sentences', title: 'Sentences & Rhetoric', grade: '2–7', spec: ['AO2'], paper: 0,
    blurb: 'Sentence types, repetition, lists, juxtaposition, oxymoron, hyperbole and rhetorical questions.',
    cards: [
      ['Sentence types', 'Simple: one main clause.', 'Compound: two main clauses + and/but/so.', 'Complex: main + subordinate clause.', 'Minor: no main verb. "Silence."'],
      ['Short sentences', 'Shock, tension, emphasis, a turning point.'],
      ['Long sentences', 'Build detail, overwhelm, or show racing thoughts.'],
      ['Contrast', 'Juxtaposition: contrasting ideas together.', 'Oxymoron: "deafening silence".'],
      ['Rhetoric', 'Rhetorical question · hyperbole', 'List of three · anaphora (repeated openings)']
    ],
    flash: [['Simple sentence', 'One main clause'], ['Compound sentence', 'Two main clauses joined by a coordinating conjunction'], ['Complex sentence', 'Main clause + subordinate clause'], ['Minor sentence', 'A fragment with no main verb'],
      ['Juxtaposition', 'Contrasting ideas placed close together'], ['Oxymoron', 'Two contradictory words together'], ['Hyperbole', 'Deliberate exaggeration'], ['Rhetorical question', 'A question asked for effect'], ['Anaphora', 'Repeated words at the start of sentences or clauses'], ['Tricolon', 'A list or group of three']],
    gens: senB,
    learn: { read: [
      'Sentence forms are a writer\'s method too. A simple or minor sentence after long ones lands like a punch. A long, flowing sentence can overwhelm, build detail or show panic.',
      'Contrast creates meaning. Juxtaposition places opposites side by side; an oxymoron squeezes them into two words.',
      'Rhetorical devices persuade or intensify: rhetorical questions, hyperbole, lists of three, repetition and anaphora. Name the device, quote it briefly, then say what it makes the reader feel or think.'
    ], x: 'lighthouse', ex: ['Explain the effect of the sentence lengths in lines 10–12.', ['Line 10 is a longer sentence: the shock of the door.', 'Line 11 repeats a short sentence: disbelief.', 'Line 12 is short and final: "Footsteps began to climb."', 'The sentences shrink as tension tightens.'], 'Shrinking sentences mirror Elias\'s fear — the text ends abruptly on the threat'],
    tip: 'Never write "the short sentence creates tension" without saying WHY: what does it isolate, and what does the reader feel?' } });

  register('e2', [wc, fig, snd, sen]);
})();
