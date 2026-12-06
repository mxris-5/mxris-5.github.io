/* Wordspire — Region 5: P1 Q3 structure (one named effect, 2026), Region 6: P1 Q4 evaluation. */
(function () {
  const { Q, bank, ids, T, register, vid } = window.ENQ;

  /* ================= R5 · Structural features (memorise) ================= */
  const stB = bank('en-struct', [
    Q(1, 'What does STRUCTURE mean in P1 Q3?', 'How the text is ordered and organised — where the focus goes and how it changes', ['The individual word choices in one line', 'The spelling and punctuation', 'The writer\'s opinion'], 'Structure = the shape of the whole text: beginning, shifts, ending.'),
    Q(1, 'What is a FLASHBACK?', 'A shift back in time to earlier events', ['A jump forward to the future', 'A description of the weather', 'A very short sentence'], 'Priya remembering her grandfather\'s stall is a flashback.'),
    Q(1, 'What is FORESHADOWING?', 'A hint about something that will happen later', ['A repeat of the opening', 'A change of narrator', 'A description of shadows'], 'The failed lamp foreshadows danger.'),
    Q(1, 'What is a CYCLICAL structure?', 'The ending returns to an image, idea or place from the opening', ['The text is about bicycles', 'Every paragraph is the same length', 'The text ends on a cliffhanger'], 'Opening and ending mirror each other — often showing change.'),
    Q(1, 'What is a CLIFFHANGER?', 'An ending that leaves a question unanswered, creating suspense', ['A happy resolution', 'A flashback', 'A description of a cliff'], '"Footsteps began to climb." — and we do not find out who.'),
    Q(2, 'What is a "shift in focus"?', 'When the writer moves the reader\'s attention to a new person, place, time or idea', ['When the narrator changes their mind', 'A spelling correction', 'When the font changes'], 'E.g. from the wide sea to the tiny dead wick.'),
    Q(2, 'Moving from a wide view to a small detail is called…', 'narrowing or zooming in (wide to narrow focus)', ['flashback', 'cyclical structure', 'foreshadowing'], 'Like a camera moving from a landscape shot to a close-up.'),
    Q(2, 'What is the CLIMAX of a narrative?', 'The point of highest tension or the turning point', ['The opening line', 'The calm resolution', 'The title'], 'Freytag\'s pyramid: exposition → rising action → climax → falling action → resolution.'),
    Q(2, 'Why might a writer use a ONE-SENTENCE paragraph?', 'To isolate a key moment and make it stand out', ['To fill space', 'To introduce a new character\'s full history', 'To describe the setting in detail'], 'White space around it = emphasis.'),
    Q(2, 'What is the effect of starting IN MEDIAS RES (in the middle of the action)?', 'It hooks the reader immediately and creates questions', ['It explains everything at the start', 'It slows the pace right down', 'It makes the ending predictable'], 'The reader is dropped straight into events and wants answers.'),
    Q(3, 'The Keeper moves from the wide storm and sea (lines 4–5) to the dead wick (line 8). What is the structural effect?', 'The narrowing focus traps us with Elias in a smaller and smaller space, tightening suspense', ['It shows the writer losing interest in the storm', 'It is a flashback to his childhood', 'It is a cyclical ending'], 'Wide → narrow: the world shrinks around him, so tension grows.', { x: 'lighthouse' }),
    Q(3, 'Sunday Market moves from the noisy market (lines 1–4) to the silent puddle (line 7). What kind of structural shift is this?', 'From outside to inside: from the busy external world to Priya\'s private grief', ['From present to future', 'From one narrator to another', 'From dialogue to description'], 'An external → internal shift reveals what the character feels.', { x: 'market' }),
    Q(3, 'Sunday Market ends: "Behind her, someone said her name." How does this ending work structurally?', 'It is an abrupt cliffhanger that turns her inward moment outward and hints the person she was looking for has arrived', ['It resolves every question in the story', 'It is a flashback to the funeral', 'It returns to the opening image of the shutters'], 'The final line breaks her stillness and creates a new question: who?', { x: 'market', lines: [9, 9] })
  ]);
  const struct = T({ id: 'en-struct', title: 'Structural Features', grade: '1–6', spec: ['P1 Q3', 'AO2'], paper: 1,
    blurb: 'Openings, shifts in focus, time, dialogue, one-line paragraphs, climax and cyclical endings.',
    cards: [
      ['Beginning', 'In medias res · setting · character · dialogue.', 'Hooks with questions.'],
      ['Shifts in focus', 'Wide → narrow (zoom in).', 'Outside → inside (setting → thoughts).', 'Person → place → object.'],
      ['Time', 'Flashback · flash-forward · foreshadowing.', 'Pace: slow (detail) or fast (action).'],
      ['Emphasis', 'One-sentence paragraph.', 'Dialogue that breaks description.'],
      ['Endings', 'Climax · resolution · cliffhanger.', 'Cyclical: returns to the opening.']
    ],
    flash: [['Flashback', 'Shift back to earlier events'], ['Foreshadowing', 'A hint of what will happen later'], ['Cyclical structure', 'The ending returns to the opening'], ['Cliffhanger', 'An ending that leaves a question open'],
      ['Shift in focus', 'Attention moves to a new person, place, time or idea'], ['In medias res', 'Starting in the middle of the action'], ['Climax', 'The point of highest tension'], ['Wide to narrow', 'Zooming from a big view to a small detail']],
    gens: stB,
    learn: { read: [
      'Structure is the order of a text and how the writer moves your attention. Think like a film director: where does the camera point first, where does it move, and where does it end?',
      'Key features: openings (hooks, in medias res), shifts in focus (wide to narrow, outside to inside), shifts in time (flashback, foreshadowing), paragraphing (a one-sentence paragraph for impact), dialogue, climax, and endings (cliffhanger, resolution, cyclical).',
      'A structural feature is only worth naming if you say what it DOES at that point in the text.'
    ], x: 'market', ex: ['Track the focus through Sunday Market.', ['Lines 1–4: the busy, noisy market (wide, external).', 'Line 5: flashback to her grandfather\'s stall.', 'Lines 6–8: narrows to a puddle and Priya\'s stillness (internal).', 'Line 9: a voice breaks in — cliffhanger.'], 'Wide/external → past → narrow/internal → sudden interruption'],
    tip: 'Language = single words. Structure = WHERE things are placed and WHEN the focus shifts. Keep them apart.' } });

  /* ================= R5 · P1 Q3 — structure for ONE named effect ================= */
  const q3B = bank('en-p1q3', [
    Q(1, 'From 2026, how is P1 Q3 worded?', 'How has the writer structured the text to create one named effect (e.g. suspense or tension)?', ['Which four things do you learn from the text?', 'To what extent do you agree with a statement?', 'Compare the two writers\' perspectives'], 'The 2026 change: Q3 now names a single effect.'),
    Q(1, 'How much of the source does P1 Q3 cover?', 'The whole source', ['Only the first five lines', 'Only the second half', 'Only the lines given in Q2'], 'Q3 is about the whole text\'s shape.'),
    Q(1, 'How long should you spend on P1 Q3?', 'About 10 minutes', ['About 2 minutes', 'About 25 minutes', 'About 45 minutes'], '8 marks ≈ 10 minutes.'),
    Q(2, 'If Q3 asks how structure creates SUSPENSE, what must every paragraph do?', 'Link the structural choice directly to suspense', ['Name as many techniques as possible', 'Retell what happens', 'Analyse the adjectives'], 'Stay on the named effect throughout — that is what the 2026 wording rewards.'),
    Q(2, 'Which is the best opening sentence for a Q3 answer on suspense?', '"At the start, the writer withholds the cause of Elias\'s fear, creating suspense from the very first line."', ['"The text is about a lighthouse keeper."', '"The writer uses lots of good words like \'groaned\'."', '"I think the text is very interesting."'], 'Start at the beginning: what is the reader focused on, and how does that set up the effect?'),
    Q(2, 'Which is a STRUCTURAL comment (not language)?', '"The writer delays the slam of the door until after Elias reaches the top, so the threat comes when he is most trapped."', ['"The verb \'hurled\' suggests violence."', '"\'Stiff and stupid\' is alliteration."', '"The simile compares the tower to something wounded."'], 'Placement and timing = structure.', { x: 'lighthouse' }),
    Q(2, 'A useful order for a Q3 answer is…', 'Beginning → shift(s) in the middle → ending', ['Ending → beginning → middle', 'Only the most exciting line', 'The order you found techniques in'], 'Tracking the text in order shows you understand the whole structure.'),
    Q(3, 'How does the writer of The Keeper structure the text to build suspense? Which point is most perceptive?', 'Each section shrinks the space and options: open sea → spiral stairs → a dead lamp at the top → the only exit invaded from below', ['The writer describes the storm, then the matches', 'The extract has twelve lines', 'The writer uses personification of the sea'], 'A perceptive answer sees the whole design: Elias is literally climbing into a trap.', { x: 'lighthouse' }),
    Q(3, 'Why is "Elias climbed." placed straight after the ship heading for the reef?', 'It turns the threat into a decision: the reader sees why he must climb, so the stakes of his success rise', ['It is a flashback', 'It describes the setting', 'It ends the text with resolution'], 'Placing a short action straight after high stakes links cause and effect and builds urgency.', { x: 'lighthouse', lines: [5, 6] }),
    Q(3, 'The repeated "He had bolted it… certain he had bolted it" comes just before the final line. What does this ordering achieve?', 'A moment of frozen disbelief delays the reveal, stretching suspense before "Footsteps began to climb"', ['It speeds up the ending', 'It resolves the mystery of the door', 'It shifts back to the storm'], 'Delay before a reveal is a classic suspense structure.', { x: 'lighthouse', lines: [10, 12] }),
    Q(3, 'Which is NOT a good thing to do in P1 Q3?', 'Analyse individual word choices in detail', ['Track how the focus shifts', 'Comment on the ending', 'Use terms like "shift", "foreshadowing", "cyclical"'], 'Word-level analysis belongs in Q2. Q3 is about structure.')
  ]);
  const MOD_Q3 = [
    ['Grade 4 (Level 2)', 'At the start the writer talks about the storm. Then Elias climbs the stairs. At the end the door opens and someone is coming up. This creates suspense because we want to know who it is.', 'Tracks the order and mentions the ending, but mostly retells the plot. Little structural terminology; effects are general.'],
    ['Grade 6 (Level 3)', 'The writer opens with the storm and the lamp failing, which creates suspense straight away because the reader wants to know what will happen. The focus then narrows to Elias climbing the tower alone. The ending is a cliffhanger: "Footsteps began to climb." This leaves the reader in suspense because we do not know who has come in.', 'Clear use of structural terms (narrows, cliffhanger) with relevant effects. Needs a sense of the whole design and more precise reasons.'],
    ['Grade 9 (Level 4)', 'The writer builds suspense by steadily closing every escape route. The opening plants a problem — the lamp has failed — but withholds why, so we read on uneasily. The middle widens briefly to the "blind" ship, raising the stakes beyond Elias himself, before snapping back to a one-line paragraph, "Elias climbed.", which commits him to the tower. As he rises, the focus narrows from the open sea to a single dead wick: the world physically shrinks around him. Then the writer reverses the threat\'s direction. Danger, which came from outside all night, is suddenly below him and inside. The final short sentence leaves him trapped between a dark lamp and an unknown climber, so the suspense is never released.', 'A perceptive overview of the whole structure, every point tied to suspense, precise terms (withholds, narrows, one-line paragraph, reversal) and judicious references.']
  ];
  const q3 = T({ id: 'en-p1q3', title: 'P1 Q3 · Structure for an Effect', grade: '3–9', spec: ['P1 Q3', 'AO2'], paper: 1,
    blurb: 'The 2026 Q3 names one effect. Track the whole text and keep every point on that effect.',
    videos: [vid('p1q3', ids(q3B))],
    cards: [
      ['The 2026 question', 'How has the writer structured the text to create [suspense / tension / mystery]?', '8 marks · whole source · ~10 min.'],
      ['Method', 'Start: what are we focused on, and why?', 'Middle: where and why does the focus shift?', 'End: how does it land the effect?'],
      ['Stay on the effect', 'Every paragraph names the effect.', 'Say how each choice builds it.'],
      ['Level 4 (7–8)', 'Perceptive overview of the whole design.', 'Precise structural terms. Judicious references.']
    ],
    flash: [['P1 Q3 2026 change', 'It now names ONE effect, e.g. suspense'], ['P1 Q3 covers', 'The whole source'], ['P1 Q3 marks and time', '8 marks, about 10 minutes'], ['Q3 order', 'Beginning → shifts → ending'], ['Q3 must NOT be', 'Word-level language analysis']],
    gens: q3B,
    learn: { read: [
      'From 2026 the structure question names one effect: "How has the writer structured the text to create suspense?" (or tension, mystery, a sense of change…). Every point you make must explain how a structural choice builds THAT effect.',
      'Go through the text in order. Beginning: what are we focused on, and what is held back? Middle: where does the focus shift, and why at that moment? End: how does the ending complete, twist or leave open the effect?',
      'The bullets under the question also invite you to comment on changes in mood, tone or perspective by the end. Use them as prompts, not a checklist.'
    ], x: 'lighthouse', models: MOD_Q3,
    tip: 'If a sentence in your Q3 answer would also fit Q2 (about one word), cut it.' } });

  register('e5', [struct, q3]);

  /* ================= R6 · P1 Q4 — evaluation ================= */
  const evB = bank('en-eval', [
    Q(1, 'What does P1 Q4 test?', 'Evaluation: judging how well the writer creates an effect, with evidence (AO4)', ['Spelling and punctuation', 'Comparing two writers', 'Finding four facts'], 'P1 Q4 = AO4, 20 marks, about 25 minutes.'),
    Q(1, 'Which part of the source does P1 Q4 focus on?', 'A named part — usually the second half', ['Always the whole text', 'Only the first line', 'Only the title'], 'The question always tells you which lines to use. Stay inside them.'),
    Q(1, 'How many marks is P1 Q4 worth?', '20', ['8', '12', '40'], 'The biggest reading question on Paper 1.'),
    Q(2, 'From 2026, what changed about P1 Q4\'s wording?', 'It gives a statement with no "student", and asks to what extent you agree', ['It became multiple choice', 'It asks you to compare two texts', 'It is now about structure only'], 'The imaginary student was removed. You can agree, disagree, or both.'),
    Q(2, 'Do you have to fully agree with the statement?', 'No — you can agree, disagree, or agree in part, as long as you judge with evidence', ['Yes, always agree', 'No, always disagree', 'You must not give an opinion'], 'AQA say a convincing answer can argue one side in depth or explore both.'),
    Q(2, 'What are the two things P1 Q4 asks you to weigh up?', 'Your impressions of the focus (e.g. a character) AND the writer\'s methods', ['The writer\'s life and the century', 'Spelling and punctuation', 'The title and the first line'], 'Impressions (what you think) + methods (how the writer made you think it).'),
    Q(2, 'Which phrase signals EVALUATION rather than description?', '"The writer powerfully conveys…"', ['"In this part of the text…"', '"Elias climbs the stairs."', '"There is a simile."'], 'Evaluative adverbs and verbs judge success: powerfully, convincingly, subtly, skilfully…'),
    Q(3, 'Statement: "In the second half, the writer makes Elias seem completely helpless." Which response is most EVALUATIVE?', '"I largely agree: his \'stiff and stupid\' fingers betray him — yet by climbing at all he shows a stubborn courage that stops him being completely helpless."', ['"Elias is helpless because the lamp goes out."', '"I agree with the statement."', '"The writer uses alliteration in \'stiff and stupid\'."'], 'Top answers judge HOW FAR, use precise evidence, and allow a nuance ("yet…").', { x: 'lighthouse', lines: [6, 12] }),
    Q(3, 'Which sentence best evaluates the writer\'s METHODS?', '"The writer\'s choice to end on four plain words is masterful: the flat statement is more chilling than any description of the intruder could be."', ['"The ending is a short sentence."', '"I liked the ending."', '"The writer uses many methods in this part."'], 'Evaluation = judging the effectiveness of a choice, with a reason.', { x: 'lighthouse', lines: [12, 12] }),
    Q(3, 'What should a P1 Q4 conclusion do?', 'Give a clear overall judgement on how far you agree', ['Introduce a brand-new quotation', 'Summarise the plot', 'Apologise for running out of time'], 'Finish with your verdict: "Overall, I agree to a large extent, because…".'),
    Q(3, 'Which is the strongest topic sentence for a P1 Q4 paragraph?', '"The writer most convincingly creates Elias\'s isolation through the setting itself."', ['"In line 7 there is a shadow."', '"Here is my second paragraph."', '"Elias is a lighthouse keeper."'], 'A topic sentence that judges and focuses keeps the whole paragraph evaluative.')
  ]);
  const MOD_Q4 = [
    ['Grade 4 (Level 2)', 'I agree that the writer makes Elias seem helpless. His fingers are "stiff and stupid" so he cannot light the matches. Also the door opens and someone is coming. The writer uses short sentences which makes it tense.', 'Some evaluation and relevant quotes, but mostly explains what happens. Methods are named, not judged.'],
    ['Grade 6 (Level 3)', 'I mostly agree. The writer shows Elias is helpless when his fingers are "stiff and stupid with cold". The word "stupid" suggests his body is not working properly, so he cannot do his job. However he still climbs the tower, which shows he is trying. The ending makes him more helpless because someone is coming up and he has nowhere to go.', 'A clear evaluation with both sides and explained evidence. Needs sharper judgements about how effective the writer\'s choices are.'],
    ['Grade 9 (Level 4)', 'I agree to a large extent, though "completely" overstates it. The writer strips Elias of control piece by piece: first his light, then his body — fingers "stiff and stupid", a striking adjective that makes his own hands seem foolish strangers — and finally his certainty, as the repeated "He had bolted it" collapses into doubt. Yet the writer is careful to give him one act of will: "Elias climbed." The bare sentence is heroic precisely because it is so plain. This tension between his helplessness and his duty is what makes the ending so effective: the footsteps arrive at the moment he is most exposed, and the writer refuses to tell us whether his courage will be enough.', 'A perceptive, nuanced judgement ("though \'completely\' overstates it"), methods evaluated as choices, judicious quotations, and a convincing overall verdict.']
  ];
  const ev = T({ id: 'en-p1q4', title: 'P1 Q4 · Evaluate a Statement', grade: '3–9', spec: ['P1 Q4', 'AO4'], paper: 1,
    blurb: 'To what extent do you agree? Judge the writer\'s success with evidence — the 20-mark question.',
    videos: [vid('p1q4', ids(evB))],
    cards: [
      ['The 2026 question', 'A statement about the second part of the source.', 'To what extent do you agree? 20 marks · ~25 min.'],
      ['Bullets', 'Your impressions of the focus.', 'The writer\'s methods.', 'References to the text.'],
      ['Agree, disagree or both', 'Argue one side in depth — or weigh both.', 'Always say HOW FAR.'],
      ['Evaluative words', 'powerfully · convincingly · subtly · skilfully', 'most effectively · arguably · however'],
      ['Level 4 (16–20)', 'Perceptive, detailed evaluation.', 'Methods judged, not just named.']
    ],
    flash: [['P1 Q4 tests', 'AO4 — critical evaluation (20 marks)'], ['P1 Q4 focus', 'The part of the source named in the question'], ['2026 wording', 'A statement, no student — to what extent do you agree?'], ['Can you agree in part?', 'Yes — partial agreement is often the most perceptive'],
      ['P1 Q4 time', 'About 25 minutes'], ['P1 Q4 Level 4', '16–20 marks: perceptive, detailed evaluation']],
    gens: evB,
    learn: { read: [
      'P1 Q4 gives a statement about the second part of the source, such as "In this part of the story, the writer makes the character seem completely alone." You decide how far you agree. It is worth 20 marks: give it about 25 minutes.',
      'Evaluation is not just analysis. You judge: is the writer successful? How? Which choice is most effective? Use words like "powerfully", "most convincingly", "arguably".',
      'A strong structure: an opening judgement (how far you agree) → three or four paragraphs, each with a topic sentence that judges, short quotes, method + effect → a final verdict. Grade 9 answers often push back on one word in the statement ("completely", "only").'
    ], x: 'lighthouse', models: MOD_Q4,
    tip: 'Only use the lines the question names. Quoting from outside them earns nothing.' } });

  /* ================= R6 · Evaluation toolkit ================= */
  const toolB = bank('en-evtool', [
    Q(1, 'Which word is an evaluative adverb?', 'convincingly', ['lighthouse', 'climbed', 'because'], 'Evaluative adverbs judge success: convincingly, skilfully, vividly, powerfully.'),
    Q(1, 'Which phrase shows PARTIAL agreement?', '"To a large extent, but not entirely…"', ['"I completely agree."', '"I totally disagree."', '"The text is about a storm."'], 'Partial agreement shows careful judgement.'),
    Q(2, 'Which word in a statement is often worth challenging?', 'An absolute word like "completely", "only" or "always"', ['The name of the character', 'The word "the"', 'The line numbers'], 'Absolutes are rarely 100% true — challenging them shows perceptive thinking.'),
    Q(2, 'What is "the reader\'s response" in Q4?', 'How the writer\'s choices make you think or feel at that moment', ['Your opinion of the exam', 'A summary of events', 'The number of quotes you use'], 'Q4 values your personal, critical response — backed by evidence.'),
    Q(2, 'Which is a strong Q4 opening?', '"The writer makes Priya seem lonely to a large extent, though the final line hints that her loneliness is about to end."', ['"In this essay I will talk about the text."', '"Priya goes to a market."', '"I agree."'], 'Judgement + nuance + direction, in one sentence.', { x: 'market' }),
    Q(3, 'Statement: "The writer makes the market seem like a happy place." Which response weighs BOTH sides best?', '"The opening is lively — the market \'yawning\' awake — yet the writer uses that noise as contrast, so the silent puddle and Priya\'s grief feel even emptier."', ['"The market is happy because there are mangoes."', '"I disagree because she is sad."', '"There are lots of smells."'], 'The best answers see how the writer uses one impression to sharpen another.', { x: 'market' }),
    Q(3, 'Why might a grade 9 student write "arguably" or "perhaps"?', 'To offer a tentative alternative interpretation, showing perceptive thinking', ['Because they are unsure of the answer', 'To make the answer longer', 'Because examiners prefer long words'], 'Tentative language signals exploring more than one reading.'),
    Q(3, 'Which best evaluates the writer\'s choice of a puddle "holding a small grey sky"?', '"This quiet image is more moving than any statement of grief could be: the writer lets an empty space speak for the grandfather\'s absence."', ['"There is a puddle and it is grey."', '"The writer uses the colour grey."', '"It has been raining."'], 'It judges the effectiveness of the choice and explains why it works.', { x: 'market', lines: [7, 7] })
  ]);
  const tool = T({ id: 'en-evtool', title: 'The Evaluation Toolkit', grade: '4–9', spec: ['P1 Q4', 'AO4'], paper: 1,
    blurb: 'The phrases, moves and judgements that turn analysis into evaluation.',
    cards: [
      ['Judge success', 'The writer powerfully / convincingly / subtly…', 'The most effective moment is…'],
      ['Weigh it up', 'To a large extent… however…', 'At first… but by the end…'],
      ['Challenge absolutes', '"completely", "only", "always"', 'Rarely 100% true.'],
      ['Tentative', 'perhaps · arguably · it could be that…', 'Shows more than one reading.'],
      ['Verdict', 'End with how far you agree — and the main reason.']
    ],
    flash: [['Evaluative adverbs', 'powerfully, convincingly, subtly, skilfully, vividly'], ['Partial agreement phrase', '"To a large extent, but…"'], ['Words to challenge in a statement', 'completely, only, always, never'], ['Tentative words', 'perhaps, arguably, it could be that']],
    gens: toolB,
    learn: { read: [
      'Analysis says what a choice does. Evaluation judges how WELL it does it. Add an evaluative verb or adverb to every point: "The writer powerfully conveys…", "Most effectively…".',
      'Weigh things up: what works for the statement, and what complicates it? Challenge absolute words. Use tentative language ("perhaps", "arguably") to explore alternative readings.',
      'End with a clear verdict. The examiner should never have to guess how far you agree.'
    ], ex: ['Turn this analysis into evaluation: "The puddle shows Priya is sad."', ['Name the method: an image of emptiness.', 'Judge it: it is subtle and moving.', 'Explain why it works: it shows grief without stating it.'], 'The writer subtly conveys Priya\'s grief through the empty puddle — far more moving than simply telling us she is sad'],
    tip: 'Every paragraph should contain at least one word that JUDGES.' } });

  register('e6', [ev, tool]);
})();
