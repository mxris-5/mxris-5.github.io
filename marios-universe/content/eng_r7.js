/* Wordspire — Region 7: P1 Q5 descriptive and narrative writing (2026: imagination + story openings). */
(function () {
  const { Q, bank, ids, T, register, vid } = window.ENQ;

  /* ================= R7 · Description ================= */
  const dsB = bank('en-desc', [
    Q(1, 'In P1 Q5, how many tasks do you answer?', 'One — you choose a description OR a story opening', ['Both tasks', 'Three short tasks', 'None — it is optional'], 'Pick the one you can write best. Spend about 45 minutes.'),
    Q(1, 'From 2026, the description task reminds you that…', 'you can use your imagination and do not have to describe the exact picture', ['you must describe every detail of the picture', 'you must write a poem', 'you must use the picture\'s title as your first line'], 'The image is a springboard, not a checklist.'),
    Q(1, 'What is the "drone shot" method?', 'Start wide, then move closer section by section, ending on a tiny detail', ['Writing about flying machines', 'Describing only one object', 'Describing from underground'], 'Like a camera drone: landscape → building → window → one face.'),
    Q(1, 'What is the "five senses" method?', 'Bringing a scene alive through sight, sound, smell, taste and touch', ['Writing five paragraphs about sight', 'Using five similes', 'Describing five characters'], 'Not every sense in every paragraph — pick the strongest for each moment.'),
    Q(2, 'What does "show, don\'t tell" mean?', 'Reveal feelings through actions and details instead of stating them', ['Draw pictures in your answer', 'Never use dialogue', 'Tell the reader exactly how to feel'], '"He was nervous" → "He checked the lock a third time."'),
    Q(2, 'Which sentence SHOWS rather than tells?', 'Her coffee went cold in her hands while she watched the door.', ['She was very worried.', 'She felt anxious and scared.', 'She was nervous about him coming.'], 'An action reveals the feeling; the reader works it out.'),
    Q(2, 'A description should mainly…', 'create a vivid atmosphere, with little or no plot', ['tell a story with a twist ending', 'argue a point of view', 'list everything in the picture'], 'Description = a moment in time, explored in depth.'),
    Q(2, 'Which is the most effective description opening?', 'Rain. It found every crack in the station roof and dripped, patient as a clock, onto the empty platform.', ['This is a description of a railway station at night.', 'There was a station and it was raining.', 'I am going to describe a station.'], 'A minor sentence hook + personification + a precise simile.'),
    Q(3, 'Why might a grade 9 description shift in TIME (e.g. the same place at dusk, then at dawn)?', 'It gives the piece a clear structure and shows change, which makes it feel crafted', ['To make it longer', 'Because descriptions must cover 24 hours', 'To add a plot twist'], 'A structural shift (time, focus, weather) turns a list of details into a designed piece.'),
    Q(3, 'Which detail is most likely to impress an examiner?', 'An unexpected, precise detail: "a single glove on the bench, still holding the shape of a hand"', ['"There were lots of people and it was busy"', '"The sky was blue and the grass was green"', '"It was a very nice place"'], 'Precise, surprising details feel original and suggest a story without telling it.'),
    Q(3, 'What is the best way to end a description?', 'Return to the opening image, now changed, to create a cyclical structure', ['"And then I woke up and it was all a dream."', 'Stop mid-sentence when time runs out', 'Write "The end"'], 'A cyclical ending shows deliberate control — a hallmark of top answers.')
  ]);
  const desc = T({ id: 'en-desc', writing: 1, title: 'P1 Q5 · Descriptive Writing', grade: '2–8', spec: ['P1 Q5', 'AO5', 'AO6'], paper: 1,
    blurb: 'Drone shot, five senses, show-don\'t-tell and a cyclical ending.',
    videos: [vid('desc', ids(dsB))],
    cards: [
      ['The task', 'Description, often with an image.', 'From 2026: use your imagination — no need to describe the exact picture.'],
      ['Drone shot', 'Wide → closer → closer → one tiny detail.', 'Each paragraph = a new focus.'],
      ['Five senses', 'Pick the strongest sense per moment.', 'Smell and touch are underused — use them.'],
      ['Show, don\'t tell', 'Not "he was scared".', '"He counted the exits twice."'],
      ['Cyclical ending', 'Return to the opening image — changed.']
    ],
    flash: [['P1 Q5 marks', '40: 24 content and organisation + 16 technical accuracy'], ['P1 Q5 time', 'About 45 minutes (5 planning, 5 checking)'], ['Drone shot', 'Wide view, then zoom in step by step'], ['Show, don\'t tell', 'Reveal feelings through actions and details'], ['2026 change (description)', 'You may use your imagination; the image is just a prompt'], ['Best ending for a description', 'Cyclical — return to the opening image']],
    gens: dsB,
    learn: { read: [
      'Description captures a place or moment in depth. There is little or no plot. You are painting an atmosphere and controlling the reader\'s mood.',
      'Structure it like a drone shot: open wide, then move closer in each paragraph, ending on one tiny, telling detail. Or shift in time (dusk → night → dawn) or weather. Then return to your opening image at the end, changed.',
      'Use the senses, precise nouns and verbs, a few well-chosen images, and varied sentences. One original detail beats ten clichés.'
    ], models: [
      ['Grade 9 opening (written for this app)', 'Rain. It found every crack in the station roof and dripped, patient as a clock, onto the empty platform. The last train had gone; the departures board still glowed, listing destinations to no one — Leeds, Durham, Edinburgh — like the names of people who had stopped answering. Beneath it, a single glove lay on the bench, still curled into the shape of a hand.', 'Minor-sentence hook; personification ("patient"); an original simile; a list with an emotional twist; a precise, haunting final detail that suggests a story without telling it.']],
    tip: 'Ban these from your writing: "suddenly", "it was a dream", "the sky was blue". Replace with something only YOU would notice.' } });

  /* ================= R7 · Story openings ================= */
  const nrB = bank('en-narr', [
    Q(1, 'From 2026, the narrative task in P1 Q5 often asks for…', 'the opening of a story, not a complete story', ['a complete story with an ending', 'a poem', 'a play script'], 'You can build character and setting slowly and end on a hook.'),
    Q(1, 'What is a HOOK?', 'An opening that grabs the reader and makes them want to read on', ['The final sentence of a story', 'A type of punctuation', 'The main character\'s name'], 'Hooks: dialogue, in medias res, a mystery, a striking statement.'),
    Q(1, 'Which is a first-person narrator?', '"I had not been back since the funeral."', ['"She had not been back since the funeral."', '"They had not been back since the funeral."', '"Nobody had been back since the funeral."'], 'First person = I/we. Third person = he/she/they.'),
    Q(2, 'Why can a story OPENING be easier to do well than a full story?', 'You can focus on character, setting and atmosphere without rushing a plot', ['It does not need paragraphs', 'It does not get marked for spelling', 'It only needs one sentence'], 'Rushed plots are the commonest weakness in narrative answers.'),
    Q(2, 'How should a story opening END?', 'With a hook or turning point that clearly signals a longer story', ['With "THE END"', 'With every mystery solved', 'With the character waking up'], 'AQA\'s commentary says an opening should clearly feel like the start of something bigger.'),
    Q(2, 'What is the best way to reveal a character?', 'Through small actions, speech and details that hint at who they are', ['A list of their age, height and hair colour', 'A paragraph saying "she was kind and brave"', 'Their full life story in the first line'], 'Show, don\'t tell — even for character.'),
    Q(2, 'How many characters work best in a 45-minute story opening?', 'One or two', ['Six or more', 'At least ten', 'None'], 'Few characters = depth instead of a crowd.'),
    Q(3, 'Which opening best uses in medias res?', '"The door at the foot of the tower slammed open."', ['"Once upon a time there was a lighthouse keeper."', '"My name is Elias and I am 52."', '"This is a story about a storm."'], 'It starts mid-action and raises a question: who opened it?'),
    Q(3, 'Which is the strongest way to use dialogue in a story opening?', 'A short, tense line that reveals a relationship or a problem', ['Long conversations about the weather', 'Dialogue in every sentence', 'No speech marks so it flows'], 'Dialogue should do work: reveal, unsettle or turn the story.'),
    Q(3, 'Why do top narratives often use a narrow time frame (e.g. ten minutes)?', 'It allows slow, detailed, controlled writing instead of a rushed plot', ['It is a rule in the exam', 'Examiners dislike long time spans', 'It makes the answer shorter'], 'Small story, big detail.'),
    Q(3, 'Which plan shows the best "opening only" craft?', 'Quiet setting → character\'s small habit → one strange detail → a voice says her name', ['Birth → school → job → marriage → death', 'Fight → chase → explosion → wakes up', 'Introduction → three characters → twist → happy ending'], 'It builds atmosphere and ends on a clear hook.')
  ]);
  const narr = T({ id: 'en-narr', writing: 1, title: 'P1 Q5 · Story Openings', grade: '2–8', spec: ['P1 Q5', 'AO5', 'AO6'], paper: 1,
    blurb: 'Hook, character, setting and a turning point — write the start of something bigger.',
    videos: [vid('open', ids(nrB))],
    cards: [
      ['The 2026 task', 'Often: write the OPENING of a story.', 'No need to finish it.'],
      ['Hooks', 'In medias res · dialogue · a mystery · a striking line.'],
      ['Keep it small', '1–2 characters. One place. A short time span.'],
      ['Show character', 'Actions, habits, speech — not a list of facts.'],
      ['End on a hook', 'A turning point that promises more.']
    ],
    flash: [['2026 narrative task', 'Often the opening of a story'], ['Hook', 'An opening that makes the reader want more'], ['In medias res', 'Starting in the middle of the action'], ['Ideal cast size', 'One or two characters'], ['How should an opening end?', 'With a hook or turning point signalling a longer story']],
    gens: nrB,
    learn: { read: [
      'From 2026 the narrative choice usually asks for the opening of a story. That is good news: you do not need to rush a whole plot. You need a gripping start, a believable character, a vivid setting and an ending that makes the reader desperate to know more.',
      'Keep the story small: one or two characters, one place, a short span of time. Spend your words on detail.',
      'Structure: hook → establish character and setting → build unease or interest → a turning point or reveal in the final lines.'
    ], models: [
      ['Grade 9 opening (written for this app)', 'My grandfather fixed watches for forty years, and he never once let me touch the tools. "Hands like yours," he would say, "are for breaking things." He said it kindly; he said everything kindly. The day after the funeral I let myself into his shop with the spare key from under the plant pot. Every clock on the walls had stopped at the same time: seven minutes past four. Behind the counter, laid out in a neat row on a cloth, were his tools — and a note in his small, careful handwriting with my name on it.', 'First person, a character built through one remembered line of speech, a precise setting, a strange detail (all clocks stopped together) and a hook that clearly promises a longer story.']],
    tip: 'Never end with "it was all a dream". End on a question the reader needs answered.' } });

  /* ================= R7 · Crafting and planning (AO5 at grade 9) ================= */
  const crB = bank('en-craft', [
    Q(1, 'How long should you plan P1 Q5 for?', 'About 5 minutes', ['No planning — just write', 'About 20 minutes', 'About 1 minute'], 'A 5-minute plan saves your structure — and AO5 rewards structure.'),
    Q(1, 'What does AO5 reward?', 'Content and organisation: ideas, tone, structure and paragraphs', ['Only spelling and punctuation', 'Handwriting', 'Number of words'], 'AO5 = 24 marks on each Q5.'),
    Q(2, 'Which is a useful 5-minute plan for a description?', 'Mood words · opening image · 3–4 focus shifts · cyclical ending · words and punctuation to use', ['A full first draft', 'A list of 20 characters', 'A spider diagram of facts about the topic'], 'A plan is a skeleton, not a draft.'),
    Q(2, 'What does "ambitious vocabulary" mean for AO5/AO6?', 'Precise, well-chosen words used deliberately — not just long words', ['The longest words you know', 'Words from another language', 'Slang to sound real'], '"Crawled" is more ambitious than "moved slowly" because it is precise.'),
    Q(2, 'Which improves pace control most?', 'Varying sentence length: long for detail, short for impact', ['Making every sentence the same length', 'Using no full stops', 'Writing in capitals'], 'Pace = how fast the reader moves. Sentence length controls it.'),
    Q(3, 'Which is a "conceptualised" idea for a description of a railway station?', 'The station as a place of goodbyes: every detail hints at people who have left', ['A list of things in a station', 'Trains are fast', 'A story about a train crash'], 'Top answers have a guiding idea that shapes every detail.'),
    Q(3, 'What does a "controlled" mood mean?', 'The writer deliberately builds and shifts the atmosphere — nothing accidental', ['The writing has no emotion', 'Every paragraph has the same mood', 'The writer uses capital letters for mood'], 'E.g. calm → unease → dread, each shift placed on purpose.'),
    Q(3, 'Which ending is most likely to reach the top level?', 'Returning to the opening glove on the bench — now gone, only the shape left in frost', ['"Then I went home and had tea."', '"It was the best day ever."', 'Stopping halfway through a sentence'], 'A changed echo of the opening shows crafted structure.')
  ]);
  const craft = T({ id: 'en-craft', writing: 1, title: 'P1 Q5 · Planning & Grade 9 Craft', grade: '4–9', spec: ['P1 Q5', 'AO5'], paper: 1,
    blurb: 'Plan in 5 minutes, find a guiding idea, control pace and mood. Then try a timed piece in the Writing studio.',
    cards: [
      ['5-minute plan', 'Mood · opening · shifts · ending.', 'Words and punctuation to show off.'],
      ['A guiding idea', 'One concept shapes every detail.', 'Station = goodbyes. Market = memory.'],
      ['Pace', 'Long sentences slow time. Short ones snap.'],
      ['Mood', 'Plan the shifts: calm → unease → dread.'],
      ['AO5 Level 4 (19–24)', 'Compelling, convincing. Crafted structure.', 'Extensive, ambitious vocabulary.']
    ],
    flash: [['AO5 marks', '24 (content and organisation)'], ['AO6 marks', '16 (technical accuracy)'], ['Planning time', 'About 5 minutes'], ['Ambitious vocabulary', 'Precise words used deliberately'], ['A conceptualised piece', 'Has one guiding idea shaping every detail']],
    gens: crB,
    learn: { read: [
      'The top band for content and organisation describes writing that is compelling and convincing, with a crafted structure and extensive, deliberate vocabulary. (Those are my plain words for it.)',
      'You get there by planning. In 5 minutes: choose your mood, your guiding idea, your opening image, three or four shifts, and your ending. Note three words and three punctuation marks to show off.',
      'Then go to the Writing studio (Exam hall → Writing studio): plan, write against a 45-minute timer, and mark yourself against the checklist.'
    ], ex: ['Plan a description of "a coastline before a storm" in five lines.', ['Mood: calm → unease → awe.', 'Idea: the sea holding its breath.', 'Shifts: wide bay → a gull → a boy\'s kite → black clouds.', 'Ending: the bay again, the first drop hitting the sand.'], 'A five-line plan with a guiding idea and a cyclical ending'],
    tip: 'If you finish early, do not add more — check your punctuation. AO6 is 16 marks.' } });

  register('e7', [desc, narr, craft]);
})();
