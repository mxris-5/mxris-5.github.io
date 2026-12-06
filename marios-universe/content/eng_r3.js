/* Wordspire — Region 3: Question 1s (P1 Q1 multiple choice, P2 Q1 true statements), Region 4: P1 Q2 language. */
(function () {
  const { Q, bank, ids, T, register, vid } = window.ENQ;

  /* ================= R3 · Paper 1 Question 1 (multiple choice, from 2026) ================= */
  // AQA format from 2026: four questions (1.1–1.4) on given lines, each with THREE short options. These follow that format exactly.
  const three = { three: true };
  const p1q1B = bank('en-p1q1', [
    Q(1, 'Lines 1–3. Q1.1 When does Elias feel afraid?', 'when the lamp fails', ['when the storm starts at noon', 'when the supply boat arrives'], 'Line 1: "it was not until the lamp failed that Elias felt afraid".', Object.assign({ x: 'lighthouse', lines: [1, 3] }, three)),
    Q(1, 'Lines 1–3. Q1.2 How long has Elias kept the light?', 'eleven years', ['every second Tuesday', 'since noon'], 'Line 2: "For eleven years he had kept the light". The other options are real details, but answer a different question.', Object.assign({ x: 'lighthouse', lines: [1, 3] }, three)),
    Q(1, 'Lines 1–3. Q1.3 Who or what keeps Elias company?', 'the gulls', ['his family', 'other keepers'], 'Line 2: "alone except for the gulls and the supply boat".', Object.assign({ x: 'lighthouse', lines: [1, 3] }, three)),
    Q(1, 'Lines 1–3. Q1.4 How does Elias recognise each stair?', 'by its sound', ['by counting them', 'by the lantern light'], 'Line 3: "by the sound it made under his boots".', Object.assign({ x: 'lighthouse', lines: [1, 3] }, three)),
    Q(1, 'Lines 1–4. Q1.1 What is the market doing by seven?', 'opening up', ['closing down', 'being rebuilt'], 'Line 1: "already awake, yawning its shutters open" — a synonym for opening up.', Object.assign({ x: 'market', lines: [1, 4] }, three)),
    Q(2, 'Lines 1–4. Q1.2 How does Priya move through the market?', 'between the stalls', ['along the main road', 'behind a van'], 'Line 2: "threaded between the stalls".', Object.assign({ x: 'market', lines: [1, 4] }, three)),
    Q(2, 'Lines 1–4. Q1.3 What can be smelled in the market?', 'onions and diesel', ['fresh bread and coffee', 'rain and smoke'], 'Line 3: "frying onions and diesel".', Object.assign({ x: 'market', lines: [1, 4] }, three)),
    Q(2, 'Lines 1–4. Q1.4 What deal does the man with the gravel voice offer?', 'three mangoes for a pound', ['one mango for a pound', 'free mangoes'], 'Line 4: "three mangoes for a pound".', Object.assign({ x: 'market', lines: [1, 4] }, three)),
    Q(2, 'Lines 1–4. What does Priya do with her hands?', 'keeps them in her pockets', ['waves them at the stallholders', 'holds her grandfather\'s watch'], 'Line 2: "hands buried in her pockets". "Buried" = deep in — the option uses a synonym, as AQA often does.', Object.assign({ x: 'market', lines: [1, 4] }, three)),
    Q(3, 'Lines 5–9. What did her grandfather sell? (Careful: only use these lines.)', 'watch straps and batteries', ['mangoes', 'sugared almonds'], ['Line 5: "a narrow table of watch straps and batteries".', 'The other options appear in the text, but in lines 3–4 — outside the given lines.'], Object.assign({ x: 'market', lines: [5, 9] }, three)),
    Q(3, 'Lines 7–9. What is in the space where the table stood?', 'a puddle', ['a new stall', 'nothing at all'], 'Line 7: "the space where his table had stood was a puddle".', Object.assign({ x: 'market', lines: [5, 9] }, three)),
    Q(3, 'Which is the safest method for P1 Q1?', 'Draw a box round the given lines and only accept answers proved inside them', ['Use your general knowledge of the story', 'Pick the option with the most impressive words', 'Answer from anywhere in the source'], 'AQA examiners report that students lose marks by choosing answers from outside the given lines.'),
    Q(3, 'The AQA 2026 Q1 has four questions. How many answer options does each have?', 'Three', ['Two', 'Four', 'Eight'], 'Each of Q1.1–1.4 has three short phrase options. You shade one circle per question.')
  ]);
  const p1q1 = T({ id: 'en-p1q1', title: 'Paper 1 Q1 · Multiple Choice', grade: '1–5', spec: ['P1 Q1', 'AO1'], paper: 1,
    blurb: 'The 2026 format: four questions on given lines, three options each. Four easy marks — if you stay in the lines.',
    videos: [vid('p1rap', ids(p1q1B))],
    cards: [
      ['The question', 'Four questions (1.1–1.4), 1 mark each.', 'Three short options each. Shade ONE circle.'],
      ['Box the lines', 'Answers come ONLY from the given lines.', 'Other parts of the text are traps.'],
      ['Synonyms', 'Options often reword the text.', '"buried in her pockets" → "in her pockets".'],
      ['In order', 'The questions follow the text in order.', '1.1 is near the start of the lines, 1.4 near the end.'],
      ['Time', 'About 5 minutes. Then move on.']
    ],
    flash: [['P1 Q1 marks', '4 (four questions, 1 mark each)'], ['Options per question', 'Three'], ['Where answers come from', 'Only the given lines'], ['The biggest trap', 'An option that is true, but outside the given lines'], ['P1 Q1 timing', 'About 5 minutes']],
    gens: p1q1B,
    learn: { read: [
      'From summer 2026, Paper 1 Question 1 is multiple choice. You get a range of lines (for example lines 1 to 5) and four questions about them, 1.1 to 1.4. Each has three short options. You shade one circle per question.',
      'The questions go through the lines in order, and the options are often synonyms (different words, same meaning) rather than copied phrases.',
      'The trap: an option that IS true somewhere in the story, but not in the given lines. Draw a box around the lines and prove each answer inside the box.'
    ], x: 'market', ex: ['Lines 1–4. Q: What does Priya pretend? (a) that she is not looking for him (b) that she is lost (c) that she works there', ['Box lines 1–4.', 'Line 2: "pretending she was not looking for him".', 'Options (b) and (c) are not in the lines.'], '(a) that she is not looking for him'],
    tip: 'If two options both look right, re-read the exact words of the question — usually only one answers what it actually asks.' } });

  /* ================= R3 · Paper 2 Question 1 (choose four true statements) ================= */
  const p2q1B = bank('en-p2q1', [
    Q(1, 'Source A, lines 1–3. Which statement is TRUE?', 'The writer travels on a weekday train at 7.42.', ['The writer travels at weekends only.', 'The carriage is half empty.', 'The writer hates every part of the journey.'], 'Line 1: "Every weekday at 7.42".', { x: 'commute', lines: [1, 3] }),
    Q(1, 'Source A, lines 1–3. Which statement is TRUE?', 'The passengers do not talk to each other.', ['The passengers chat to pass the time.', 'The journey lasts an hour.', 'The writer drives to work.'], 'Line 2: "We do not speak."', { x: 'commute', lines: [1, 3] }),
    Q(1, 'Source A, lines 1–3. Which statement is TRUE?', 'The journey lasts twenty-three minutes.', ['The journey lasts forty-two minutes.', 'The carriage was designed for twice as many people.', 'There are exactly four hundred passengers.'], 'Line 2: "for twenty-three minutes".', { x: 'commute', lines: [1, 3] }),
    Q(2, 'Source A, lines 1–3. Which statement is TRUE?', 'The writer has come to love the journey.', ['The writer has always loved the journey.', 'The writer finds the journey boring.', 'The writer wants to move house.'], ['Line 3: "I have come, strangely, to love it".', '"Has come to" means it happened over time — so "always loved" is false.'], { x: 'commute', lines: [1, 3] }),
    Q(2, 'Source A, lines 1–3. Which statement is FALSE?', 'The carriage is designed for the number of people in it.', ['The writer makes no eye contact on the train.', 'The writer travels every weekday.', 'The writer feels surprised by their own feelings.'], ['Line 1: "designed for half as many people" — so it is overcrowded.', '"Strangely" supports the surprise.'], { x: 'commute', lines: [1, 3] }),
    Q(2, 'Source B, lines 2–4. Which statement is TRUE?', 'There is no glass in the windows of Thomas\'s compartment.', ['The windows have thick glass.', 'Thomas travels first class.', 'Thomas sits on a padded seat.'], 'Line 3: "There is no glass in the windows".', { x: 'winter', lines: [2, 4] }),
    Q(2, 'Source B, lines 2–4. Which statement is TRUE?', 'Twelve people sit on bare boards.', ['Thomas has the compartment to himself.', 'The Railway Company provides blankets.', 'The shutter lets in light when closed.'], 'Line 4: "Twelve of us sit upon bare boards".', { x: 'winter', lines: [2, 4] }),
    Q(3, 'Source B, lines 2–5. Which statement is TRUE?', 'The journey is much quicker than it was in their father\'s youth.', ['Their father travelled the same route by train.', 'The train will arrive in the evening.', 'Thomas complains about the speed.'], 'Line 5: "would have cost him two days upon the road" — so the train is far quicker.', { x: 'winter', lines: [2, 5] }),
    Q(3, 'Source B, lines 2–4. Which statement is FALSE? (Watch for partly-true statements.)', 'Opening the shutter lets in light but no cold.', ['Closing the shutter makes the compartment dark.', 'Opening the shutter lets in cold air.', 'Thomas writes with numb fingers.'], ['Line 3: opened, it "admits the whole of December" — cold.', 'A statement that is half right is still false.'], { x: 'winter', lines: [2, 4] }),
    Q(3, 'What is the best way to tackle P2 Q1?', 'Check each of the 8 statements against the given lines, and shade exactly four', ['Shade as many as you think are true to be safe', 'Use what you know about trains in history', 'Read only the first statement carefully'], 'Shade more than four and you lose marks. Judge each statement ONLY on the given lines.'),
    Q(3, 'Which statement type is MOST often a trap in P2 Q1?', 'One that is true in real life but not stated in the lines', ['One that copies words exactly from the lines', 'One about the first line', 'One that is very short'], 'Your general knowledge does not count. Only the lines matter.')
  ]);
  const p2q1 = T({ id: 'en-p2q1', title: 'Paper 2 Q1 · True Statements', grade: '1–5', spec: ['P2 Q1', 'AO1'], paper: 2,
    blurb: 'Choose the four true statements from eight. Read the lines, judge each one, shade exactly four.',
    videos: [vid('p2q1', ids(p2q1B))],
    cards: [
      ['The question', 'Eight statements about Source A (given lines).', 'Shade the FOUR that are true. 4 marks.'],
      ['Shade exactly four', 'More than four loses marks.'],
      ['Traps', 'Half-true statements.', 'True in real life but not in the text.', 'Tense or timing changed ("has always").'],
      ['Method', 'Read the lines once. Then test each statement: proved, disproved, or not there?']
    ],
    flash: [['P2 Q1 marks', '4'], ['How many statements to shade', 'Exactly four out of eight'], ['A half-true statement is…', 'False'], ['P2 Q1 timing', 'About 5 minutes']],
    gens: p2q1B,
    learn: { read: [
      'Paper 2 Question 1 gives you eight statements about a part of Source A. Four are true. You shade the four true ones: 1 mark each.',
      'Test every statement against the given lines only. Is it proved? Disproved? Or simply not there? Only "proved" earns a shade.',
      'Watch for half-true statements, statements that change the timing ("has always" versus "has come to"), and statements that sound sensible but are never stated.'
    ], x: 'commute', ex: ['True or false: "The writer has always enjoyed the train"?', ['Find the line: "I have come, strangely, to love it".', '"Come to" = it changed over time.', 'So "always" is not proved.'], 'False'],
    tip: 'Shading more than four boxes costs marks. Count your shades before you move on.' } });

  register('e3', [p1q1, p2q1]);

  /* ================= R4 · P1 Q2 — the What / How / Why method ================= */
  const whwB = bank('en-whw', [
    Q(1, 'What does P1 Q2 ask you to analyse?', 'How the writer uses language in a given section', ['How the whole text is structured', 'Whether you agree with a statement', 'The differences between two texts'], 'P1 Q2 = language (AO2), 8 marks, about 10 minutes.'),
    Q(1, 'How many marks is P1 Q2 worth?', '8', ['4', '12', '20'], 'Spend about 10 minutes.'),
    Q(1, 'In the What / How / Why method, what is "What"?', 'The point: what impression the writer creates', ['The technique name', 'The quotation', 'The writer\'s biography'], 'What = your idea. E.g. "The writer presents the storm as violent".'),
    Q(1, 'In What / How / Why, what is "How"?', 'The evidence and method: a short quote and the technique or word class', ['The effect on the reader', 'How long the answer should be', 'How the story ends'], 'How = "through the verb \'hurled\'…".'),
    Q(2, 'In What / How / Why, what is "Why"?', 'The effect: why the writer chose it and what it makes the reader think or feel', ['Why you like the text', 'Why the question was set', 'The name of the technique'], 'Why = analysis. This is where most marks are.'),
    Q(2, 'Which three things can P1 Q2 answers comment on?', 'Words and phrases, language features and techniques, sentence forms', ['Paragraphs, chapters and titles', 'The writer\'s life, the century and the publisher', 'Structure, shifts in focus and the ending'], 'Those three areas appear as bullet points under the question.'),
    Q(2, 'Which is a "Why" sentence?', 'This makes the sea seem like a deliberate attacker, so the reader fears for Elias.', ['The writer uses personification.', 'In line 4 it says "the sea hurled itself".', 'The extract is about a storm.'], 'A "Why" explains effect on the reader.'),
    Q(2, 'What does "zooming in" mean?', 'Analysing a single word in detail, including its connotations', ['Reading the text very quickly', 'Writing about the whole text at once', 'Copying a long quotation'], 'E.g. "The verb \'hurled\' suggests…".'),
    Q(3, 'Should you write about STRUCTURE in P1 Q2?', 'No — Q2 rewards language; save structure for Q3', ['Yes — it earns extra marks', 'Only if you run out of language points', 'Yes, but only the ending'], 'Commenting on structure in Q2 earns nothing and wastes time.'),
    Q(3, 'Which "Why" is most perceptive for "his shadow… a giant who staggered and shrank and staggered again"?', 'The metaphor turns Elias\'s shadow into an unstable giant, mirroring how his courage swells and collapses as fear takes hold', ['It shows the lantern is moving', 'It is a good description of a shadow', 'It uses the word "giant" which is a noun'], ['Grade 9 links the image to the character\'s inner state.', 'The repetition of "staggered" also mimics the swinging lantern.'], { x: 'lighthouse', lines: [7, 7] }),
    Q(3, 'What separates a grade 9 Q2 answer from a grade 6?', 'Perceptive, detailed analysis of precise words, with judicious quotes and more than one interpretation', ['More techniques named', 'Longer quotations', 'Writing about every line in order'], 'Depth beats breadth. Three excellent points beat eight shallow ones.'),
    Q(3, 'Why is "The writer uses lots of adjectives to make it descriptive" a weak sentence?', 'It is vague: no quotation, no precise word, no specific effect', ['Adjectives are not allowed in Q2', 'It uses the wrong technique name', 'It is too short to be a sentence'], 'Every point needs a precise quote and a specific effect.')
  ]);
  const whw = T({ id: 'en-p1q2', title: 'P1 Q2 · What, How, Why', grade: '2–7', spec: ['P1 Q2', 'AO2'], paper: 1,
    blurb: 'The 8-mark language question: a paragraph method that works every time.',
    videos: [vid('p1q2', ids(whwB))],
    cards: [
      ['The question', 'Lines given. How does the writer use language to describe…?', '8 marks · 10 minutes · language only.'],
      ['What', 'Your point: the impression created.', '"The storm is presented as violent."'],
      ['How', 'Short quote + method.', '"…through the verb \'hurled\'."'],
      ['Why', 'Effect on the reader + why the writer chose it.', 'This is where the marks are.'],
      ['Aim for', '3 developed paragraphs.', 'Zoom in on single words.']
    ],
    flash: [['P1 Q2 tests', 'Language (AO2), 8 marks'], ['What', 'Your point — the impression created'], ['How', 'Short quotation + technique or word class'], ['Why', 'The effect on the reader and the writer\'s purpose'],
      ['The three bullet areas', 'Words and phrases · techniques · sentence forms'], ['P1 Q2 time', 'About 10 minutes']],
    gens: whwB,
    learn: { read: [
      'P1 Q2 gives you a few lines and asks how the writer uses language to describe something. It is worth 8 marks: spend about 10 minutes and write three strong paragraphs.',
      'Use What / How / Why. WHAT impression does the writer create? HOW do they create it (short quote + method)? WHY — what does it make the reader feel or think, and why did the writer choose it?',
      'Zoom in on single words and unpack their connotations. Where you can, offer a second interpretation ("It could also suggest…"). Never comment on structure in this question.'
    ], x: 'lighthouse', ex: ['How does the writer use language to describe the storm in lines 4–5?', ['WHAT: the storm is violent and hostile.', 'HOW: personification — the sea "hurled itself"… "as if it meant to tear them out by the roots".', 'WHY: "hurled" suggests deliberate force; "meant to" gives the sea intention, so nature becomes an enemy.', 'Extra: "tear… out by the roots" hints even solid rock is not safe — so neither is Elias.'], 'The sea is personified as a deliberate attacker, making Elias\'s safety feel fragile'],
    tip: 'Do not list techniques. One quote analysed in depth beats five techniques named.' } });

  /* ================= R4 · P1 Q2 — model answers at grade 4, 6 and 9 ================= */
  const modB = bank('en-q2mod', [
    Q(1, 'Which feature appears in a grade 9 language paragraph but not a grade 4 one?', 'Analysis of the connotations of a single word', ['A quotation', 'A technique name', 'A full stop'], 'All levels quote. Only top answers dig into single words.'),
    Q(1, 'What level is "simple, limited comment" in the mark scheme (in plain words)?', 'Level 1 — the lowest', ['Level 4 — the highest', 'Level 3 — clear', 'It is not in the mark scheme'], 'Levels go: simple → some → clear → perceptive and detailed.'),
    Q(2, 'Grade 4 paragraph: "The writer uses a simile \'like something wounded\' which makes it more descriptive." What is missing?', 'A specific effect — what does "wounded" suggest?', ['A technique name', 'A quotation', 'A reference to the line number'], 'It names and quotes, but "more descriptive" is not an effect.'),
    Q(2, 'Which phrase shows CLEAR (Level 3) understanding?', '"The verb \'groaned\' suggests the tower is in pain, which makes it seem unsafe."', ['"This is a good bit of writing."', '"There is a simile on line 4."', '"The writer uses language to describe the tower."'], 'Clear = a precise word + a relevant, explained effect.'),
    Q(2, 'Which is the best way to show more than one interpretation?', '"…it could also suggest…"', ['"…also there is another technique…"', '"…in conclusion…"', '"…firstly, secondly, thirdly…"'], 'Alternative readings show perceptive thinking.'),
    Q(3, 'Which sentence best links method → effect → writer\'s purpose?', '"By making the wick \'dead\' in a \'cradle\', the writer fuses birth and death, preparing us for a night on which a life may be lost."', ['"The writer uses the word \'dead\' which is a sad word."', '"The wick is dead and in a cradle."', '"The writer wants to describe the wick."'], 'Top answers connect a precise choice to what the writer is building across the text.', { x: 'lighthouse', lines: [8, 8] }),
    Q(3, 'Grade 6 vs grade 9: which change MOST lifts a paragraph?', 'Replacing a general comment with analysis of one precise word and its connotations', ['Adding two more quotations', 'Using a longer quotation', 'Naming more techniques'], 'Precision and depth = perceptive.'),
    Q(3, 'Which grade 9 move is shown by "\'stupid\' is an unexpected word for fingers: it makes his body seem to betray him"?', 'Zooming in on a surprising word choice and interpreting it', ['Commenting on structure', 'Summarising the plot', 'Naming a technique only'], 'Noticing why a word is unusual is a perceptive move.', { x: 'lighthouse', lines: [9, 9] }),
    Q(3, 'Roughly how many paragraphs should an 8-mark Q2 answer have?', 'About three developed paragraphs', ['One very long paragraph', 'Eight — one per mark', 'As many as you can'], 'Three developed paragraphs in 10 minutes is the sweet spot.')
  ]);
  const MOD_Q2 = [
    ['Grade 4 (Level 2 — some understanding)', 'The writer uses a simile when the tower "groaned like something wounded". This makes it more descriptive and shows the storm is bad. The writer also uses personification because the sea "hurled itself". This makes the reader feel scared.', 'Quotes are relevant and techniques are named, but the effects are general ("more descriptive", "scared") and no single word is explored.'],
    ['Grade 6 (Level 3 — clear)', 'The writer presents the tower as weak. The verb "groaned" personifies it as if it is in pain, and the simile "like something wounded" suggests it is injured. This is worrying because the tower is supposed to protect Elias, so the reader starts to feel he is not safe.', 'A clear point, precise words and a relevant explained effect. To reach the top it needs deeper word-level analysis and a link to the writer\'s wider purpose.'],
    ['Grade 9 (Level 4 — perceptive, detailed)', 'The tower, Elias\'s fortress, is suddenly made vulnerable. "Groaned" gives it a voice of pain, and "wounded" goes further: it suggests an injury inflicted by an enemy, casting the storm as an attacker. There is perhaps also a hint that Elias himself is the wounded thing — eleven years of isolation have worn him down, and tonight he too is about to break. The writer turns the one solid object in the scene into something fragile, so that when the door slams open we already feel there is nowhere left to hide.', 'Precise words analysed in depth; two interpretations; links method → effect → the writer\'s purpose across the whole extract.']
  ];
  const mod = T({ id: 'en-p1q2-models', title: 'P1 Q2 · Grade 4, 6 and 9 Answers', grade: '4–9', spec: ['P1 Q2', 'AO2'], paper: 1,
    blurb: 'Three model paragraphs on the same lines — and exactly what makes the top one a 9.',
    cards: [
      ['Level 1–2 (1–4 marks)', 'Simple or some comment.', 'Names techniques, general effects.'],
      ['Level 3 (5–6 marks)', 'Clear explanation of effects.', 'Relevant quotes, accurate terms.'],
      ['Level 4 (7–8 marks)', 'Perceptive, detailed analysis.', 'Judicious quotes. Sophisticated terms.'],
      ['Lift your grade', 'Zoom in on one word.', 'Offer a second interpretation.', 'Link to the writer\'s purpose.']
    ],
    flash: [['P1 Q2 Level 4 marks', '7–8'], ['P1 Q2 Level 3 marks', '5–6'], ['Level 4 in plain words', 'Perceptive, detailed analysis with judicious quotes'], ['Strongest single upgrade', 'Analyse one precise word in depth']],
    gens: modB,
    learn: { read: [
      'Here are three answers to the same task: "How does the writer use language to describe the tower and the storm in line 4?" They are written for this app to show the difference between levels.',
      'Notice that all three quote and name techniques. What changes is depth: the grade 9 answer zooms in, offers more than one reading, and links the choice to what the writer is doing across the whole extract.'
    ], x: 'lighthouse', models: MOD_Q2,
    tip: 'Read the grade 9 answer aloud, then write your own on lines 7–9 using the same moves.' } });

  register('e4', [whw, mod]);
})();
