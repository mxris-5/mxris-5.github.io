/* Wordspire — Region 11: P2 Q5 viewpoint writing + Spoken Language endorsement. */
(function () {
  const { Q, bank, ids, T, register, vid } = window.ENQ;

  /* ================= R11 · Forms and conventions ================= */
  const fmB = bank('en-forms', [
    Q(1, 'Which forms can P2 Q5 ask for?', 'A letter, article, speech, essay or leaflet', ['A poem, play or short story', 'A diary, comic or text message', 'A recipe or set of instructions'], 'P2 Q5 is viewpoint writing in a non-fiction form.'),
    Q(1, 'You start a letter "Dear Sir or Madam". How should you sign off?', 'Yours faithfully', ['Yours sincerely', 'Love from', 'Cheers'], 'Faithfully when you do NOT know the name; sincerely when you do.'),
    Q(1, 'You start a letter "Dear Councillor Patel". How should you sign off?', 'Yours sincerely', ['Yours faithfully', 'See you soon', 'Best wishes, mate'], 'Named person → Yours sincerely.'),
    Q(1, 'Which feature belongs at the top of a newspaper ARTICLE?', 'A headline (and often a strapline)', ['"Dear reader,"', '"Thank you for listening"', 'A date and address in the corner'], 'Headline grabs attention; a strapline sums up the angle.'),
    Q(2, 'Which feature is most typical of a SPEECH?', 'Addressing the audience directly and signposting ("Firstly… Finally…")', ['A headline and subheadings', 'An address in the top right corner', 'Bullet points and a contact box'], 'Speeches are written for the ear: direct address, repetition, signposting.'),
    Q(2, 'Which feature is most typical of a LEAFLET?', 'A title and clear subheadings that guide the reader', ['"Yours faithfully" at the end', '"Ladies and gentlemen…"', 'No paragraphs at all'], 'Subheadings organise; still write in full paragraphs — no drawings or columns needed.'),
    Q(2, 'Which register suits an ESSAY for a broadsheet newspaper?', 'Formal and measured, with a clear introduction and conclusion', ['Chatty with slang', 'Text-speak', 'A list of bullet points'], 'Broadsheet = serious newspaper → formal register.'),
    Q(2, 'Should you draw boxes, columns or images for a leaflet in the exam?', 'No — just signal the form with a title and subheadings; marks are for the writing', ['Yes — design earns marks', 'Yes — at least three images', 'Only if you have coloured pens'], 'Layout is not marked. Focus on content and accuracy.'),
    Q(3, 'The task says "Write a speech for a school assembly". Who is your audience?', 'Students (and teachers) — so a respectful but engaging register', ['The Prime Minister', 'A national newspaper editor', 'Nobody — speeches have no audience'], 'Audience decides register. Match it all the way through.'),
    Q(3, 'Why does matching form and audience matter for AO5?', 'The top levels reward tone, style and register matched to purpose and audience', ['It does not matter — only ideas count', 'It only matters for spelling marks', 'Because examiners dislike speeches'], 'A brilliant argument in the wrong register loses AO5 marks.'),
    Q(3, 'Which opening best suits a letter to a council about cars in the city centre?', '"I am writing, as a resident of Market Street for fifteen years, to urge you to act before another child is hurt."', ['"Hey guys! Cars are SO annoying right?"', '"Once upon a time there were lots of cars."', '"Cars. Cars everywhere. Cars."'], 'Formal, purposeful, personal stake, emotive end.')
  ]);
  const forms = T({ id: 'en-forms', writing: 2, title: 'P2 Q5 · Forms & Conventions', grade: '2–7', spec: ['P2 Q5', 'AO5'], paper: 2,
    blurb: 'Letter, article, speech, essay, leaflet — the conventions of each and how to match your audience.',
    videos: [vid('p2q5', ids(fmB))],
    cards: [
      ['Letter', '"Dear Sir or Madam" → Yours faithfully.', '"Dear Mr Khan" → Yours sincerely.'],
      ['Article', 'Headline + strapline. Subheadings optional.', 'Engaging, often a little informal.'],
      ['Speech', 'Greet the audience. Signpost. Direct address.', 'End: "Thank you for listening."'],
      ['Essay', 'Formal. Clear intro and conclusion.', 'Balanced, measured tone.'],
      ['Leaflet', 'Title + subheadings. Full paragraphs.', 'No pictures or columns needed.']
    ],
    flash: [['Letter to an unnamed person ends', 'Yours faithfully'], ['Letter to a named person ends', 'Yours sincerely'], ['Article top', 'Headline (and strapline)'], ['Speech features', 'Direct address, signposting, repetition'], ['Leaflet features', 'Title and subheadings'], ['P2 Q5 marks', '40: 24 AO5 + 16 AO6']],
    gens: fmB,
    learn: { read: [
      'P2 Q5 gives you a statement and asks you to write your viewpoint in a set form: a letter, article, speech, essay or leaflet. It is worth 40 marks (24 for content and organisation, 16 for technical accuracy). Spend about 45 minutes.',
      'Signal the form simply: a headline for an article, "Dear…" for a letter, a greeting for a speech, a title and subheadings for a leaflet. Layout earns nothing; the writing earns everything.',
      'Read the task for AUDIENCE and PURPOSE. A council needs formal, reasoned argument; a school assembly needs an engaging, respectful voice.'
    ], ex: ['Task: "Write an article for a broadsheet newspaper…". What do you need?', ['Form: headline + strapline.', 'Audience: educated adults → formal register.', 'Purpose: argue a viewpoint → clear position, evidence, counter-argument.'], 'Headline, strapline, formal persuasive paragraphs, strong conclusion'],
    tip: 'Underline form, audience and purpose in the task before you plan.' } });

  /* ================= R11 · Persuasive techniques and counter-argument ================= */
  const psB = bank('en-pers', [
    Q(1, '"Imagine waking up to silence instead of traffic." Which technique?', 'Direct address with an imperative', ['Statistic', 'Onomatopoeia', 'Counter-argument'], '"Imagine" is an imperative that pulls the reader into a scene.'),
    Q(1, '"Nine out of ten doctors agree…" Which technique?', 'Statistic (and expert opinion)', ['Anecdote', 'Rhetorical question', 'Simile'], 'Statistics sound authoritative. In the exam you may invent plausible ones — but do not overdo it.'),
    Q(1, 'What is a COUNTER-ARGUMENT?', 'Presenting the opposing view, then rebutting it', ['Agreeing with everyone', 'An argument at a shop counter', 'Repeating your main point'], '"Some argue that… However, this ignores…"'),
    Q(2, 'Why include a counter-argument?', 'It shows you have considered other views, which makes your case more convincing', ['It makes your answer more confusing', 'It proves you are unsure', 'It fills space'], 'Rebutting the other side strengthens yours.'),
    Q(2, 'Which is the best counter-argument sentence?', '"Critics will say homework builds discipline. Yet discipline built on exhaustion is not discipline — it is endurance."', ['"Some people disagree but they are wrong."', '"Homework is bad. Very bad."', '"I don\'t know what others think."'], 'Acknowledge fairly, then rebut with a sharp reason.'),
    Q(2, 'What is the RULE OF THREE (tricolon)?', 'Grouping three words or ideas for rhythm and emphasis', ['Writing exactly three paragraphs', 'Asking three questions', 'Using three exclamation marks'], '"Cheaper, cleaner, kinder."'),
    Q(2, 'What is the risk of too many rhetorical devices?', 'The writing feels like a checklist and loses a convincing voice', ['There is no risk', 'Examiners cannot count them', 'It makes spelling worse'], 'Grade 9 writing uses devices deliberately, not decoratively.'),
    Q(3, 'Which sentence uses an anecdote most effectively?', '"Last winter my neighbour, eighty-one, waited forty minutes at a bus stop with no shelter. She never complained. She simply stopped going out."', ['"Old people sometimes wait for buses."', '"I have a neighbour."', '"Buses are late a lot, which is annoying."'], 'A short, specific, human story — ending on a quietly devastating line.'),
    Q(3, 'Which best shows a CONTROLLED tone in an argument about phones in schools?', '"Phones are not the enemy. Unthinking use is. A ban treats the symptom and ignores the cause."', ['"PHONES ARE EVIL!!! BAN THEM NOW!!!"', '"Um, I guess phones are maybe bad, sort of."', '"Phones phones phones phones."'], 'Calm, confident and precise beats shouting.'),
    Q(3, 'Which choice would most lift an argument from Level 3 to Level 4?', 'A conceptualised argument — one big idea running through, developed with varied evidence', ['Adding more exclamation marks', 'Listing ten separate reasons in one line each', 'Using longer words throughout'], 'Top marks describe convincing, conceptualised ideas and fluent structure (in my plain words).')
  ]);
  const pers = T({ id: 'en-persuade', writing: 2, title: 'Persuasive Methods & Counter-argument', grade: '2–8', spec: ['P2 Q5', 'AO5'], paper: 2,
    blurb: 'DAFOREST for writing, anecdotes that land, and counter-arguments that strengthen your case.',
    cards: [
      ['DAFOREST', 'Direct address · Anecdote/Alliteration · Facts', 'Opinion · Rhetorical Q/Repetition', 'Emotive language · Statistics · Triples'],
      ['Counter-argument', '"Some argue… However…"', 'Be fair, then rebut sharply.'],
      ['Tone control', 'Calm confidence beats shouting.', 'No strings of !!!'],
      ['Big idea', 'One concept running through the whole piece.']
    ],
    flash: [['Counter-argument', 'Present the opposing view, then rebut it'], ['Anecdote', 'A short personal story that makes a point'], ['Tricolon', 'A group of three for rhythm and emphasis'], ['Imperative', 'A command verb: "Imagine…", "Consider…"']],
    gens: psB,
    learn: { read: [
      'Persuasive devices are tools, not a checklist. Use the ones that suit your audience and argument, and make each one count.',
      'A counter-argument makes you sound fair and confident: present the other side in one sentence, then knock it down with a better reason.',
      'Top answers have one big idea (a concept) and build it: an anecdote, a fact, an expert, a counter-argument and a powerful ending all serving the same point.'
    ], ex: ['Write a counter-argument for "Cars should be banned from city centres".', ['Acknowledge: "Shop owners fear a ban will empty the high street."', 'Rebut: "Yet cities that have pedestrianised their centres often report more footfall, not less."', 'Clinch: "People spend money where they want to linger."'], 'Fair acknowledgement + evidence-based rebuttal + a punchy clincher'],
    tip: 'Invented statistics are allowed, but keep them believable. "99.9% of people" sounds made up.' } });

  /* ================= R11 · Openings, endings and the model answer ================= */
  const oeB = bank('en-openend', [
    Q(1, 'Which is the strongest opening for an article on homework?', '"It is 11.47pm. Somewhere, a fifteen-year-old is crying over a worksheet."', ['"In this article I will talk about homework."', '"Homework is a thing that teachers give."', '"Hello, my name is Mario."'], 'A vivid moment hooks immediately and sets up the argument.'),
    Q(1, 'What is a CALL TO ACTION?', 'An ending that tells the reader what to do next', ['A phone call', 'The opening line', 'A statistic'], '"Write to your MP. Today."'),
    Q(2, 'What is a cyclical ending in viewpoint writing?', 'Returning to the opening image or anecdote to close the argument', ['Repeating the whole first paragraph word for word', 'Ending with a question about bikes', 'Ending mid-sentence'], 'E.g. return to the fifteen-year-old at 11.47pm — now asleep.'),
    Q(2, 'How many paragraphs work well in a 45-minute P2 Q5?', 'About five or six developed paragraphs', ['One very long paragraph', 'Twenty short ones', 'Two'], 'Intro · 3–4 points (one a counter-argument) · conclusion.'),
    Q(2, 'Which ending is most powerful?', '"We would never accept a factory that stole three hours from a child\'s evening. Why do we accept a timetable that does?"', ['"In conclusion, homework is bad."', '"That is all I have to say."', '"The end."'], 'Analogy + rhetorical question = a final punch.'),
    Q(3, 'Why do top answers avoid "In conclusion"?', 'It is a formulaic signpost; a crafted ending signals the close more powerfully', ['It is grammatically wrong', 'Examiners take marks off for it', 'It is too formal for any task'], 'It is not wrong — but a crafted final line is more convincing.'),
    Q(3, 'Which plan shows the best structure for a speech arguing against scrapping homework?', 'Hook anecdote → point 1 → point 2 → counter-argument + rebuttal → point 3 → cyclical call to action', ['Point 1 → point 1 again → thanks', 'Conclusion → introduction → middle', 'Ten random facts'], 'A designed shape: hook, build, rebut, climax, circle back.')
  ]);
  const oe = T({ id: 'en-openend', writing: 2, title: 'P2 Q5 · Openings, Endings & a Grade 9', grade: '4–9', spec: ['P2 Q5', 'AO5', 'AO6'], paper: 2,
    blurb: 'Hook in one line, land the ending, and see a full grade 9 answer.',
    cards: [
      ['Openings', 'A vivid moment · a startling fact · a bold claim.', 'Never "In this essay I will…"'],
      ['Shape', 'Hook → 3–4 points (one counter) → ending.'],
      ['Endings', 'Call to action · cyclical return · final question.'],
      ['Plan (5 min)', 'View · audience · 4 points · counter · ending.']
    ],
    flash: [['Call to action', 'An ending telling the reader what to do'], ['Cyclical ending (argument)', 'Return to the opening anecdote or image'], ['P2 Q5 paragraphs', 'About five or six'], ['P2 Q5 time', 'About 45 minutes']],
    gens: oeB,
    learn: { read: [
      'Your first line decides how the examiner reads the rest. Open with a moment, a striking fact or a bold claim — then state your view.',
      'Plan the shape: hook → three or four developed points, one of them a counter-argument → an ending that circles back or calls for action.',
      'Below is a model opening and ending written for this app, on "Homework is a waste of time and should be scrapped" (speech for a school debate). Then practise a full piece in the Writing studio.'
    ], models: [
      ['Grade 9 opening (written for this app)', 'It is 11.47pm. Somewhere in this town, a fifteen-year-old is crying over a worksheet — not because the work is hard, but because she started it at 9pm, after training, after dinner, after the three other worksheets that were also "due tomorrow". Good morning, everyone. I am not here to tell you that learning should stop at the school gate. I am here to tell you that homework, as we do it now, is not learning. It is endurance.', 'A vivid, specific scene; a precise speech greeting placed AFTER the hook; a measured, conceptualised thesis (learning vs endurance) set up for the whole speech.'],
      ['Grade 9 ending (written for this app)', 'So let us keep what works: reading for pleasure, practice that is short, purposeful and actually marked. And let us scrap the rest. Because somewhere tonight, at 11.47pm, that same fifteen-year-old could be asleep — and she will learn more tomorrow because of it. Thank you.', 'A fair, nuanced position (not a total ban); a cyclical return to the opening image; a calm, confident close fitting the speech form.']],
    tip: 'Write your final sentence in your plan. Knowing your ending keeps every paragraph pointed at it.' } });

  /* ================= R11 · Spoken Language endorsement ================= */
  const spB = bank('en-spoken', [
    Q(1, 'Does the Spoken Language endorsement change your 1–9 grade?', 'No — it is reported separately as Pass, Merit or Distinction', ['Yes — it is worth 20% of the grade', 'Yes — it replaces Paper 2', 'Only if you get a Distinction'], 'It appears separately on your results.'),
    Q(1, 'What do you do for the endorsement?', 'Give a prepared presentation and respond to questions', ['Sit a third written paper', 'Read a poem aloud', 'Write a speech for homework only'], 'You present, then the audience asks questions.'),
    Q(2, 'Which kind of English should you use in the presentation?', 'Spoken Standard English', ['Text-speak', 'Only slang', 'A foreign language'], 'Clear, standard English suited to a formal audience.'),
    Q(2, 'What helps most when you are asked a question you did not expect?', 'Pause, repeat the question briefly, then answer with one clear point and an example', ['Say "no comment"', 'Answer a different question', 'Read your whole script again'], 'Calm, structured answers show you can listen and respond.'),
    Q(3, 'Which plan suits a short presentation?', 'Hook → 3 clear points with examples → strong ending, using brief cue cards', ['Read a full essay word for word', 'Improvise with no plan', 'Ten points with no examples'], 'Cue cards keep you talking TO the audience, not reading AT them.'),
    Q(3, 'What separates a Distinction from a Pass, in plain words?', 'More sophisticated ideas, confident delivery and thoughtful, developed answers to questions', ['A longer script read faster', 'Using more slides', 'Never looking at the audience'], 'The higher grades reward ambition, control and responsiveness.')
  ]);
  const spoken = T({ id: 'en-spoken', title: 'Spoken Language Endorsement', grade: '2–8', spec: ['Spoken'], paper: 0,
    blurb: 'Plan a short presentation, deliver it with cue cards and handle questions with confidence.',
    cards: [
      ['What it is', 'A prepared presentation + questions.', 'Pass / Merit / Distinction. Separate from 1–9.'],
      ['Plan', 'Hook → 3 points with examples → strong ending.', 'Your school sets the length — often 3–5 minutes.'],
      ['Deliver', 'Cue cards, not a script. Look up. Slow down.'],
      ['Questions', 'Pause · repeat the question · one point + example.']
    ],
    flash: [['Spoken Language grades', 'Pass, Merit, Distinction'], ['Does it affect the 1–9 grade?', 'No — reported separately'], ['Language to use', 'Spoken Standard English'], ['Handling a question', 'Pause, repeat it, answer with one point and an example']],
    gens: spB,
    learn: { read: [
      'The Spoken Language endorsement is a separate assessment: you give a prepared presentation to an audience and then answer questions. It is graded Pass, Merit or Distinction and does not change your 1–9 grade — but it does appear on your certificate.',
      'Choose a topic you care about. Plan a hook, three points each with an example, and a strong ending. Put key words on cue cards so you can look at the audience.',
      'For questions: pause, repeat the question briefly, then give one clear point and an example. Using spoken Standard English throughout is essential.'
    ], ex: ['Plan a 3-minute talk on "Why everyone should learn to cook".', ['Hook: the price of one takeaway vs a week of pasta.', 'Points: money · health · independence (one example each).', 'Ending: "Learn five meals before you leave home."'], 'A hook, three points with examples and a memorable ending'],
    tip: 'Practise out loud twice with a timer. Most nerves come from not knowing how long it lasts.' } });

  register('e11', [forms, pers, oe, spoken]);
})();
