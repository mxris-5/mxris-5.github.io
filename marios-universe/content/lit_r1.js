/* Quillhaven — Region 1 (The Essay Forge: how to answer) and Region 2 (The Lexicon: literary terms). Written for this app. */
(function () {
  const { Q, bank, T, register, quoteGens } = window.LITQ;

  /* ===================== REGION 1 · THE ESSAY FORGE ===================== */
  const aos = bank('lt-aos', [
    Q(1, 'Which assessment objective is about your personal response, backed up with quotations?', 'AO1', ['AO2', 'AO3', 'AO4'], 'AO1 = your own critical argument + quotations as evidence.'),
    Q(1, 'Which assessment objective is about analysing language, form and structure with subject terms?', 'AO2', ['AO1', 'AO3', 'AO4'], 'AO2 = HOW the writer creates meaning (methods + terminology).'),
    Q(1, 'Which assessment objective is about context?', 'AO3', ['AO1', 'AO2', 'AO4'], 'AO3 = links between the text and the time it was written / ideas behind it.'),
    Q(1, 'Which assessment objective is spelling, punctuation, grammar and vocabulary?', 'AO4', ['AO1', 'AO2', 'AO3'], 'AO4 = SPaG. 4 marks, only on two questions.'),
    Q(1, 'Can you take the set texts into the AQA Literature exams?', 'No — every paper is closed book', ['Yes, clean copies are allowed', 'Only for Paper 2', 'Only the poetry anthology'], 'All 8702 papers are closed book. Extracts and the named poem are printed for you; everything else is from memory.'),
    Q(2, 'Which two questions carry the 4 extra AO4 marks?', 'Macbeth (Paper 1 A) and Animal Farm (Paper 2 A)', ['A Christmas Carol and the poetry', 'Both unseen questions', 'Every question'], 'AO4 is assessed on the Shakespeare question and the modern text question only.'),
    Q(2, 'How long and how many marks is Paper 1?', '1 hour 45 minutes · 64 marks · 40%', ['2 hours 15 minutes · 96 marks · 60%', '1 hour 30 minutes · 80 marks · 50%', '1 hour 45 minutes · 80 marks · 50%'], 'Paper 1 = Macbeth (34) + A Christmas Carol (30).'),
    Q(2, 'How long and how many marks is Paper 2?', '2 hours 15 minutes · 96 marks · 60%', ['1 hour 45 minutes · 64 marks · 40%', '2 hours · 80 marks · 50%', '2 hours 15 minutes · 64 marks · 40%'], 'Paper 2 = Animal Farm (34) + anthology (30) + unseen (24 + 8).'),
    Q(2, 'In Paper 2 Section A (Animal Farm), what are you given?', 'A choice of two essay questions and NO extract', ['One extract and one question', 'An extract and a choice of two', 'The whole text'], 'No extract — so your Animal Farm quotations must be memorised.'),
    Q(2, 'In the anthology question, which poem is printed?', 'Only the named poem — you choose and remember the second', ['Both poems', 'Neither poem', 'Every poem in the cluster'], 'Learn quotations for every poem: the comparison poem is from memory.'),
    Q(3, 'What is a "conceptualised" response (top band)?', 'An essay driven by one clear argument about the writer\'s purpose', ['An essay with lots of concepts listed', 'An essay that summarises the plot well', 'An essay with a quotation in every sentence'], 'A grade 9 essay has a "big idea" that every paragraph develops.'),
    Q(3, 'Which context sentence would gain the most AO3 credit?', 'Shakespeare makes the murder disturb nature because his audience believed regicide broke God\'s order', ['Shakespeare was born in 1564 in Stratford-upon-Avon', 'In Jacobean times there were kings', 'Macbeth was written a long time ago'], 'Context earns marks when it explains WHY the writer made a choice.'),
    Q(3, 'Which is a "judicious" quotation?', 'A short phrase picked because its exact words prove your point', ['The longest quotation you can remember', 'A quotation copied out with the line number', 'Any quotation from the right act'], 'Judicious = well chosen. Short, precise, analysable.')
  ]);
  const thesis = bank('lt-th', [
    Q(1, 'What should your first one or two sentences do?', 'State your big argument about what the writer shows and why', ['Retell the start of the plot', 'Give the writer\'s date of birth', 'Repeat the question word for word'], 'Open with a thesis — it tells the examiner where you are going.'),
    Q(1, 'A topic sentence is…', 'The first sentence of a paragraph, stating the point it will prove', ['The last sentence of the essay', 'A quotation', 'A summary of the plot so far'], 'Each topic sentence links back to your thesis.'),
    Q(2, 'Question: "How does Shakespeare present ambition?" Which is the strongest thesis?', 'Shakespeare presents ambition as a force that promises power but destroys the self, warning his audience against challenging God\'s order', ['Macbeth is very ambitious and kills the king', 'There is a lot of ambition in Macbeth', 'In this essay I will talk about ambition'], 'A thesis = idea + writer\'s purpose. It can be argued with.'),
    Q(2, 'Question: "How does Dickens present Scrooge\'s change?" Which is the strongest thesis?', 'Dickens makes Scrooge\'s transformation a model for his readers: if the meanest man in London can change, anyone can', ['Scrooge changes a lot in the novella', 'At the start Scrooge is mean and at the end he is nice', 'Scrooge is visited by three ghosts'], 'It names the writer, the idea AND the purpose.'),
    Q(2, 'Which topic sentence best links back to a thesis about power corrupting in Animal Farm?', 'From the first day of the revolution, Orwell shows the pigs quietly taking privileges for themselves', ['In Chapter 2 the animals have a rebellion', 'Napoleon is a pig', 'There are lots of animals on the farm'], 'A topic sentence makes a point, not a plot summary.'),
    Q(3, 'Why do "writer-focused" sentences score higher than "character-focused" ones?', 'Characters are constructs: the examiner rewards analysis of what the writer is doing with them', ['Examiners dislike characters', 'It is a rule that you must say "the writer" every line', 'Writer-focused sentences are longer'], '"Shakespeare presents…" shows you understand the play as something made, with a purpose.'),
    Q(3, 'Which ending (conclusion) is most perceptive?', 'Ultimately, Orwell\'s circular ending warns that revolutions fail when citizens stop questioning their leaders', ['In conclusion, Animal Farm is a good book', 'To sum up, I have talked about power', 'So that is why Napoleon is bad'], 'A strong ending returns to the thesis with a final insight.')
  ]);
  const para = bank('lt-pa', [
    Q(1, 'In a paragraph, what comes straight after the quotation?', 'Analysis of specific words and their effect', ['Another quotation', 'A new point', 'Plot summary'], 'Point → evidence → ANALYSIS (zoom in) → context and purpose.'),
    Q(1, '"Zooming in" means…', 'Picking out one word from a quotation and exploring its connotations', ['Writing a longer quotation', 'Describing the setting', 'Reading the text with a magnifying glass'], 'Single-word analysis is the fastest way up the mark scheme.'),
    Q(2, 'Which analysis zooms in best on "Vaulting ambition"?', '"Vaulting" suggests a rider leaping too high — and falling: Macbeth predicts his own downfall', ['This shows Macbeth is ambitious', 'This is a quotation about ambition', 'Macbeth uses a metaphor here'], 'Name the word, give its connotation, then link it to the bigger idea.'),
    Q(2, 'Which analysis zooms in best on "solitary as an oyster"?', 'An oyster is clamped shut yet may hide a pearl — hinting that Scrooge\'s goodness is locked inside', ['This is a simile', 'This shows Scrooge is lonely', 'Oysters live in the sea'], 'Go beyond the obvious meaning to a second, deeper one.'),
    Q(2, 'Which is the best way to embed a quotation?', 'Lady Macbeth begs the spirits to "unsex" her, rejecting her femininity', ['Lady Macbeth says: "Come, you spirits / That tend on mortal thoughts, unsex me here; / And fill me, from the crown to the toe…" This shows she is evil.', 'Quote: unsex. This means she wants to be a man.', '"Unsex me here" (Act 1 Scene 5 line 40).'], 'Short quotations inside your own sentence read fluently and save time.'),
    Q(3, 'Which sentence shows "alternative interpretations"?', 'Some audiences may see the dagger as a supernatural lure; others may read it as guilt projected by Macbeth\'s own mind', ['The dagger is a dagger', 'Macbeth sees a dagger which is scary', 'There is only one way to read the dagger'], 'Use tentative language: "perhaps", "could suggest", "alternatively".'),
    Q(3, 'Which context link is woven in rather than bolted on?', 'By making Squealer twist the Commandments, Orwell mirrors the rewriting of history under Stalin', ['Context: Stalin was the leader of the USSR', 'Orwell was born in 1903 in India', 'At the end of my essay: the Russian Revolution happened in 1917'], 'Weave context into analysis with "mirrors", "reflects", "would have shocked".')
  ]);
  const extract = bank('lt-ex', [
    Q(1, 'For Macbeth and A Christmas Carol, how much of your answer should cover the WHOLE text?', 'Roughly half — about half on the extract, half on the rest', ['None — only the extract', 'Just one sentence at the end', 'All of it — ignore the extract'], 'The question always says: in this extract AND in the text as a whole.'),
    Q(1, 'Roughly how long should you spend on the Macbeth question?', 'About 50 minutes', ['About 20 minutes', 'About 90 minutes', 'About 30 minutes'], 'Paper 1 is 105 minutes for two essays: roughly 50 minutes each, with a few minutes to check.'),
    Q(2, 'What is the best first job in the exam room after reading the question?', 'Underline the key word (e.g. "guilt") and write a one-line thesis', ['Start writing straight away', 'Copy out the extract', 'Write a long plan of every scene'], 'Two to five minutes of planning saves a wandering essay.'),
    Q(2, 'A smart way to move from the extract to the whole text is…', 'Link a word or image in the extract to the same idea elsewhere (e.g. blood in Act 2 and Act 5)', ['Start a new essay', 'Write "In the rest of the play…" and summarise', 'Ignore the extract after the first paragraph'], 'Tracing an idea through the text shows the examiner you know its structure.'),
    Q(2, 'Roughly how long for the unseen Question 1 and Question 2 together?', 'About 45 minutes: 30 for Q1 and 15 for Q2', ['About 15 minutes', 'About 90 minutes', 'About 45 minutes for Q2 alone'], 'Q1 is 24 marks; Q2 is 8 marks — split your time to match.'),
    Q(3, 'Your extract is Act 1 Scene 3. Which whole-play link is most perceptive?', 'The witches\' "fair/foul" riddles return in Act 4, when the apparitions\' equivocal prophecies lead Macbeth to his death', ['In Act 5 Macbeth dies', 'The play has five acts', 'There are three witches'], 'Show how an idea grows or changes across the play.')
  ]);

  register('l1', [
    T({ id: 'lt-aos', title: 'The exam & the four AOs', grade: '1–5', spec: ['AO1', 'AO2', 'AO3', 'AO4'], blurb: 'What each paper asks, how marks are split, and what a grade 9 essay looks like.',
      cards: [['The two papers', 'Paper 1 (1 h 45, 64 marks, 40%): Macbeth (30 + 4 AO4) · A Christmas Carol (30).', 'Paper 2 (2 h 15, 96 marks, 60%): Animal Farm (30 + 4 AO4) · anthology comparison (30) · unseen Q1 (24) + Q2 (8).', 'All papers are closed book.'],
        ['The four AOs in plain words', 'AO1 — your argument, backed by quotations.', 'AO2 — how the writer uses language, form and structure (with terms).', 'AO3 — context: why the writer made these choices.', 'AO4 — spelling, punctuation and vocabulary (Macbeth and Animal Farm only).'],
        ['What a 9 looks like', 'One clear argument about the writer\'s purpose, from first line to last.', 'Short, precise quotations with single words analysed.', 'Methods linked to effects AND ideas.', 'Context woven in; more than one interpretation; fluent paragraphs.']],
      flash: [['AO1', 'Personal, critical response + quotations'], ['AO2', 'Language, form, structure + terminology'], ['AO3', 'Context — why the writer wrote it this way'], ['AO4', 'SPaG + vocabulary · 4 marks on Macbeth & Animal Farm'], ['Paper 1', '1 h 45 · 64 marks · Macbeth + Carol'], ['Paper 2', '2 h 15 · 96 marks · Animal Farm + poetry + unseen'], ['Closed book?', 'Yes — every paper']],
      gens: aos,
      learn: { read: ['English Literature is two exams. Paper 1 is Macbeth and A Christmas Carol: each gives you a printed extract, then asks about the extract and the whole text. Paper 2 is Animal Farm (no extract — a choice of two questions), then a poetry comparison (one anthology poem printed, the second from memory), then two unseen poems.',
        'Everything is marked against four assessment objectives. AO1 is your argument and evidence. AO2 is how the writer creates effects. AO3 is context. AO4 is technical accuracy and is only marked on Macbeth and Animal Farm.',
        'The top band rewards an essay with a concept — a big idea about what the writer is doing and why — explored through precise quotations and single-word analysis, with context explaining the writer\'s choices.'],
        tip: 'Because the exam is closed book, quotations are your fuel. Twenty minutes a day in the Quote Vault is worth more than any other revision.' } }),
    T({ id: 'lt-thesis', title: 'Thesis & topic sentences', grade: '3–7', spec: ['AO1', 'Essay method'], blurb: 'Build the big idea that turns a list of points into an argument.',
      cards: [['The thesis formula', 'Writer + presents + [key word] + as + [your idea] + to show / warn / criticise + [purpose].', 'e.g. "Shakespeare presents guilt as a punishment that begins before the crime, warning his audience that sin destroys the mind."'],
        ['Topic sentences', 'Start each paragraph with a point that proves part of your thesis.', 'Use the key word from the question in every topic sentence.', 'Move through the text: beginning → middle → end.'],
        ['Writer-focused language', '"Shakespeare presents / constructs / uses…"', '"Dickens criticises / warns / reveals…"', '"Orwell satirises / exposes…"']],
      flash: [['Thesis', 'One-sentence argument about the writer\'s purpose'], ['Topic sentence', 'First sentence of a paragraph — the point it proves'], ['Writer-focused', 'Talk about what the WRITER does, not just the character'], ['Conclusion', 'Return to the thesis with a final insight — no new plot']],
      gens: thesis,
      learn: { read: ['A list of good points is not an argument. A thesis is the one sentence that holds your essay together: it says what the writer is showing about the question\'s key word, and why.',
        'Every topic sentence then proves part of that thesis. A strong pattern is beginning → middle → end, showing how the idea develops through the text.'],
        ex: ['How does Dickens present the importance of family?', ['Underline the key word: family.', 'Ask: what is Dickens SHOWING about family? (It is the source of warmth and redemption.)', 'Ask: WHY? (To criticise a society that left the poor and lonely outside.)', 'Join it up into one sentence.'], 'Dickens presents family as the warmth Scrooge has shut out, so that rejoining it becomes the sign of his redemption — a message to Victorian readers that no one should be left outside.'],
        tip: 'Never write "In this essay I will…". Just say your argument.' } }),
    T({ id: 'lt-para', title: 'Building a grade 9 paragraph', grade: '4–9', spec: ['AO1', 'AO2', 'AO3', 'Essay method'], blurb: 'Point, precise quotation, zoom in, method, effect, context, purpose.',
      cards: [['The paragraph engine', 'Point (linked to thesis) → short quotation → zoom in on a word → name the method → effect on the audience → context / purpose.', 'Optional upgrade: an alternative interpretation.'],
        ['Zooming in', 'Choose ONE word. Give its connotations (what it suggests).', 'Link it to the bigger idea and to other moments in the text.'],
        ['Tentative language', 'perhaps · could suggest · arguably · alternatively · some readers may feel'],
        ['Context that counts', 'Not: "Shakespeare lived in Jacobean times."', 'But: "…which would have horrified a Jacobean audience who believed the king was chosen by God."']],
      flash: [['Connotation', 'The ideas or feelings a word suggests'], ['Embedded quotation', 'A short quotation inside your own sentence'], ['Alternative interpretation', 'A second, different reading of the same detail'], ['Woven context', 'Context used to explain the writer\'s choice']],
      gens: para.concat(quoteGens('lt-pa', q => q.w === 'mac' && ['1.5', '1.7', '2.2'].includes(q.loc), ['note'])),
      learn: { read: ['Most grade 4 paragraphs say WHAT happens. Grade 6 paragraphs explain HOW the writer shows it. Grade 9 paragraphs also explain WHY — and offer more than one reading.', 'The model answers below are on the same question, so you can see exactly what lifts each one.'],
        models: [
          ['Grade 4 paragraph', 'Lady Macbeth is evil because she wants to kill Duncan. She says "unsex me here" which shows she wants to be a man. This is because women were not meant to be violent in those days. This shows she is a bad person.', 'Clear point and a relevant quotation, but it explains WHAT, not HOW. Context is a bolt-on.'],
          ['Grade 6 paragraph', 'Shakespeare presents Lady Macbeth as a woman who rejects her femininity to gain power. She commands the spirits to "unsex" her, a verb that suggests she believes womanhood is a weakness to be removed. This would have shocked a Jacobean audience, who expected women to be gentle and obedient, and it links her to the witches, who also call on dark forces.', 'Writer-focused, zooms in on one word, context explains the effect on the audience. To reach a 9 it needs a concept and a second interpretation.'],
          ['Grade 9 paragraph', 'Shakespeare presents Lady Macbeth\'s power as borrowed rather than real, which is why it collapses. Her command for spirits to "unsex" her reveals her belief that ruthlessness is male — yet the very need to ask exposes her fear that her own nature will "shake" her "fell purpose". To James I\'s audience, who had read his Daemonologie, such an invocation would sound like witchcraft, aligning her with the play\'s supernatural evil. Perhaps, though, a modern audience might pity her: trapped in a world where power belongs only to men, she can only reach it through her husband. The structure confirms her limits: by Act 5 her verse breaks into prose and she is sleepwalking, scrubbing at a "spot" that the spirits could not remove.', 'A concept (borrowed power), single-word analysis, woven context, an alternative reading and a whole-play structural link.']],
        tip: 'Two well-analysed quotations beat six that are just dropped in.' } }),
    T({ id: 'lt-extract', title: 'Extract to whole text, and timing', grade: '4–8', spec: ['Essay method', 'Paper 1 exam'], blurb: 'Use the extract as a launchpad, then travel through the whole text — against the clock.',
      cards: [['Timings', 'Macbeth ~50 min · Carol ~50 min (Paper 1 = 1 h 45).', 'Animal Farm ~45 · anthology ~45 · unseen ~45 (Q1 30, Q2 15) (Paper 2 = 2 h 15).', 'Spend the first 5 minutes of each essay planning.'],
        ['Extract method', '1. Read the question first; underline the key word.', '2. Read the extract twice; circle 3–4 analysable words.', '3. Thesis. Then extract paragraph(s).', '4. Travel: earlier in the text → later in the text, linked by the same idea.'],
        ['Linking phrases', 'This idea is foreshadowed earlier when… · Shakespeare develops this later, in… · By the end of the novella, Dickens reverses this image…']],
      flash: [['Paper 1 split', '~50 min Macbeth, ~50 min Carol, a few to check'], ['Paper 2 split', '~45 / 45 / 45'], ['Extract + whole text', 'About half and half'], ['Planning time', 'About 5 minutes per essay']],
      gens: extract, writing: 1,
      learn: { read: ['The extract is printed to get you started, but the question always asks about the whole text too. Use the extract for your first one or two paragraphs, then travel through the text using the same idea.',
        'Time is the hidden enemy. Write the time you will finish each essay at the top of the paper — and move on when it arrives.'], tip: 'Unfinished essays lose more marks than imperfect ones. Keep moving.' } })
  ]);

  /* ===================== REGION 2 · THE LEXICON ===================== */
  const lang = bank('lt-tl', [
    Q(1, 'A comparison using "like" or "as" is a…', 'simile', ['metaphor', 'personification', 'alliteration'], 'e.g. "solitary as an oyster".'),
    Q(1, 'Saying something IS something else is a…', 'metaphor', ['simile', 'oxymoron', 'onomatopoeia'], 'e.g. "full of scorpions is my mind".'),
    Q(1, 'Giving human qualities to something non-human is…', 'personification', ['pathetic fallacy', 'hyperbole', 'sibilance'], 'e.g. "the mountains kiss high heaven".'),
    Q(1, 'Weather or nature reflecting a mood is…', 'pathetic fallacy', ['personification', 'symbolism', 'foreshadowing'], 'e.g. the storm on the night Duncan is murdered.'),
    Q(1, 'Exaggeration for effect is…', 'hyperbole', ['oxymoron', 'euphemism', 'irony'], 'e.g. "all great Neptune\'s ocean" cannot wash his hand clean.'),
    Q(2, 'Two contradictory words placed together ("deadest thing / Alive") is…', 'oxymoron', ['paradox', 'juxtaposition', 'antithesis'], 'An oxymoron is a compressed contradiction.'),
    Q(2, 'A list without "and" between items ("squeezing, wrenching, grasping") is…', 'asyndeton', ['polysyndeton', 'tricolon', 'anaphora'], 'Asyndeton speeds up a list and piles on the effect.'),
    Q(2, 'A list with "and" repeated ("secret, and self-contained, and solitary") is…', 'polysyndeton', ['asyndeton', 'anaphora', 'enjambment'], 'Polysyndeton slows the list and makes each item heavier.'),
    Q(2, 'Repeating a word or phrase at the START of lines or clauses is…', 'anaphora', ['epistrophe', 'refrain', 'chiasmus'], 'e.g. "I love thee… I love thee…" in Sonnet 43.'),
    Q(2, 'A group of three for effect is a…', 'tricolon', ['triplet', 'tercet', 'triad of quotations'], 'e.g. "as good a friend, as good a master, and as good a man".'),
    Q(2, 'Placing two contrasting things side by side is…', 'juxtaposition', ['oxymoron', 'foil', 'caesura'], 'e.g. the warm Cratchit home and Scrooge\'s cold office.'),
    Q(3, 'A phrase whose words are reversed in the second half ("Fair is foul, and foul is fair") is…', 'chiasmus', ['anaphora', 'antithesis', 'tautology'], 'Chiasmus (ABBA pattern) — the world turned upside down.'),
    Q(3, 'Saying something deliberately misleading that is technically true (the witches\' prophecies) is…', 'equivocation', ['hyperbole', 'euphemism', 'dramatic irony'], 'Equivocation was topical in 1606: Jesuit Henry Garnet defended it at his Gunpowder Plot trial.'),
    Q(3, 'A word whose sound imitates its meaning ("knock, knock, knock") is…', 'onomatopoeia', ['sibilance', 'plosive', 'assonance'], 'The Porter\'s knocking makes the audience hear the guilt.'),
    Q(3, 'Repeated "s" sounds are called…', 'sibilance', ['assonance', 'plosive alliteration', 'fricative rhyme'], 'Sibilance can sound soft, sinister or hissing — explain which.')
  ]);
  const drama = bank('lt-td', [
    Q(1, 'A speech made by a character ALONE on stage, revealing thoughts, is a…', 'soliloquy', ['monologue', 'aside', 'dialogue'], 'e.g. "Is this a dagger which I see before me".'),
    Q(1, 'A short comment to the audience that other characters cannot hear is an…', 'aside', ['soliloquy', 'epilogue', 'echo'], 'e.g. Macbeth\'s "Stars, hide your fires".'),
    Q(1, 'When the audience knows something a character does not, it is…', 'dramatic irony', ['situational irony', 'foreshadowing', 'suspense'], 'e.g. Duncan praising Macbeth\'s castle.'),
    Q(1, 'Hinting at what will happen later is…', 'foreshadowing', ['flashback', 'cyclical structure', 'denouement'], 'e.g. Belle\'s "Another idol has displaced me" points to Scrooge\'s lonely future.'),
    Q(2, 'A character who contrasts with another to highlight their qualities is a…', 'foil', ['protagonist', 'antagonist', 'narrator'], 'Banquo is Macbeth\'s foil; Fred is Scrooge\'s.'),
    Q(2, 'The tragic hero\'s fatal flaw is called…', 'hamartia', ['hubris', 'catharsis', 'anagnorisis'], 'Macbeth\'s is ambition.'),
    Q(2, 'The audience\'s release of pity and fear at a tragedy\'s end is…', 'catharsis', ['hamartia', 'peripeteia', 'nemesis'], 'Aristotle\'s idea of what tragedy does to an audience.'),
    Q(2, 'Shakespeare\'s main verse line — ten syllables, unstressed/stressed — is…', 'iambic pentameter', ['trochaic tetrameter', 'free verse', 'blank prose'], 'Noble characters usually speak it; it sounds controlled.'),
    Q(2, 'The witches\' "Double, double toil and trouble" uses which metre?', 'trochaic tetrameter', ['iambic pentameter', 'iambic tetrameter', 'free verse'], 'Four strong-weak beats — the reverse of normal verse, so it sounds unnatural.'),
    Q(3, 'Lady Macbeth speaks in PROSE in Act 5 Scene 1. Why does this matter?', 'Her loss of verse shows the collapse of her controlled mind', ['Prose was cheaper to print', 'Shakespeare ran out of time', 'Only servants speak in verse'], 'Form changes reflect character changes.'),
    Q(3, 'A tragic reversal of fortune is called…', 'peripeteia', ['anagnorisis', 'hamartia', 'catharsis'], 'e.g. Birnam Wood moving; Macduff "untimely ripp\'d".'),
    Q(3, 'The moment a tragic hero realises the truth is…', 'anagnorisis', ['peripeteia', 'hubris', 'denouement'], 'Macbeth realises the witches "palter with us in a double sense".'),
    Q(3, 'A story where characters and events stand for real people or ideas is an…', 'allegory', ['fable', 'satire', 'parody'], 'Animal Farm is an allegory of the Russian Revolution.'),
    Q(3, 'A short tale with animal characters and a moral is a…', 'fable', ['allegory', 'novella', 'epic'], 'Orwell subtitled Animal Farm "A Fairy Story" — a fable form with a political sting.'),
    Q(3, 'Writing that mocks people or institutions to criticise them is…', 'satire', ['tragedy', 'pastiche', 'elegy'], 'Animal Farm satirises Stalin\'s USSR.'),
    Q(3, 'A narrator who knows everything, including characters\' thoughts, is…', 'third-person omniscient', ['first-person', 'unreliable', 'second-person'], 'Dickens\'s narrator, who also chats to the reader ("as close to it as I am now to you").')
  ]);
  const poetry = bank('lt-tp', [
    Q(1, 'A sentence running over the end of a line without punctuation is…', 'enjambment', ['caesura', 'end-stopping', 'volta'], 'Enjambment can show overflowing feeling or movement.'),
    Q(1, 'A pause in the middle of a line (often punctuation) is a…', 'caesura', ['enjambment', 'volta', 'stanza break'], 'Caesura can show hesitation, shock or a break.'),
    Q(1, 'A 14-line poem, traditionally about love, is a…', 'sonnet', ['ballad', 'ode', 'elegy'], 'Sonnet 29 and Sonnet 43 by Elizabeth Barrett Browning.'),
    Q(1, 'A group of lines in a poem is a…', 'stanza', ['verse paragraph only', 'couplet always', 'canto'], 'Name stanza types: couplet (2), tercet (3), quatrain (4).'),
    Q(2, 'The "turn" in a sonnet, where the argument shifts, is the…', 'volta', ['caesura', 'refrain', 'octave'], 'In Sonnet 29 it comes with "Rather, instantly…".'),
    Q(2, 'A poem spoken by one character to a silent listener, revealing their personality, is a…', 'dramatic monologue', ['soliloquy', 'lyric', 'elegy'], 'Porphyria\'s Lover; The Farmer\'s Bride; Singh Song!'),
    Q(2, 'Poetry without regular rhyme or metre is…', 'free verse', ['blank verse', 'iambic pentameter', 'ballad metre'], 'e.g. Climbing My Grandfather.'),
    Q(2, 'Unrhymed iambic pentameter is…', 'blank verse', ['free verse', 'heroic couplets', 'prose'], 'Most of Macbeth is blank verse.'),
    Q(2, 'Ending where it began (same image or line) is a…', 'cyclical structure', ['linear structure', 'volta', 'in medias res'], 'Neutral Tones and When We Two Parted.'),
    Q(3, 'Two words that nearly but not fully rhyme, like "stone" and "on", are called…', 'half-rhyme', ['internal rhyme', 'rhyming couplet', 'eye rhyme'], 'Half-rhyme (pararhyme) can suggest something not quite right.'),
    Q(3, 'A Petrarchan sonnet divides into…', 'an octave (8) and a sestet (6)', ['three quatrains and a couplet', 'two sestets and a couplet', 'seven couplets'], 'The volta usually comes between octave and sestet.'),
    Q(3, 'A Shakespearean sonnet ends with…', 'a rhyming couplet', ['a single unrhymed line', 'a tercet', 'a refrain'], 'Three quatrains + a couplet.'),
    Q(3, 'Writing a dialect accent using spelling ("ov my daddy\'s shops") is…', 'phonetic spelling', ['received pronunciation', 'enjambment', 'free indirect speech'], 'It gives the speaker a real, proud voice.')
  ]);

  register('l2', [
    T({ id: 'lt-terms-lang', title: 'Language terms', grade: '1–6', spec: ['Literary terms', 'AO2'], blurb: 'The tools of language analysis — and how to use them, not just name them.',
      cards: [['Imagery', 'simile · metaphor · personification · pathetic fallacy · symbolism'], ['Sound', 'alliteration · sibilance · plosives · onomatopoeia · assonance'], ['Patterns', 'asyndeton · polysyndeton · anaphora · tricolon · chiasmus · juxtaposition · oxymoron'],
        ['Rule', 'Naming a technique earns little. Name it → quote it → explain its effect → link to purpose.']],
      flash: [['Simile', 'Comparison with like/as'], ['Metaphor', 'Says one thing IS another'], ['Pathetic fallacy', 'Weather/nature mirrors mood'], ['Asyndeton', 'List with no "and"'], ['Polysyndeton', 'List with many "and"s'], ['Anaphora', 'Repeated opening words'], ['Chiasmus', 'ABBA reversal: fair is foul, foul is fair'], ['Oxymoron', 'Two opposites together']],
      gens: lang,
      learn: { read: ['Terminology is a tool for analysis, not the analysis itself. Examiners reward the EFFECT you explain far more than the label you use.', 'Learn the terms here, then practise using them on real quotations in the text regions.'], tip: 'If you are unsure of the term, describe the effect in plain words — that still earns AO2.' } }),
    T({ id: 'lt-terms-drama', title: 'Drama, prose & genre terms', grade: '2–8', spec: ['Literary terms', 'AO2'], blurb: 'Soliloquy, dramatic irony, tragic hero, allegory, fable, satire, narrators.',
      cards: [['Drama', 'soliloquy · aside · dramatic irony · foil · stage directions · iambic pentameter · prose · trochaic tetrameter'], ['Tragedy (Aristotle)', 'tragic hero · hamartia (fatal flaw) · hubris · peripeteia (reversal) · anagnorisis (realisation) · catharsis'],
        ['Prose & genre', 'novella · allegory · fable · satire · third-person omniscient narrator · intrusive narrator · cyclical structure']],
      flash: [['Soliloquy', 'Alone on stage, thoughts revealed'], ['Dramatic irony', 'Audience knows more than the character'], ['Hamartia', 'Fatal flaw'], ['Catharsis', 'Audience\'s release of pity and fear'], ['Allegory', 'Story standing for real events'], ['Fable', 'Animal tale with a moral'], ['Satire', 'Mockery to criticise']],
      gens: drama,
      learn: { read: ['Each set text has its own genre vocabulary. Macbeth is a tragedy, so use Aristotle\'s terms. A Christmas Carol is a novella with an intrusive, chatty narrator. Animal Farm is an allegorical fable and a political satire.'], tip: 'Use genre terms to talk about the writer\'s purpose: "As a tragedy, the play invites catharsis…"' } }),
    T({ id: 'lt-terms-poetry', title: 'Poetry form & metre', grade: '2–8', spec: ['Literary terms', 'AO2', 'Unseen Q1'], blurb: 'Enjambment, caesura, volta, sonnets, dramatic monologues, metre.',
      cards: [['Line and stanza', 'enjambment · caesura · end-stopped line · couplet · tercet · quatrain · stanza break'], ['Forms', 'sonnet (Petrarchan / Shakespearean) · dramatic monologue · free verse · blank verse · ballad'],
        ['Structure', 'volta · cyclical structure · refrain · shift in tone or tense'], ['Metre', 'iamb (da-DUM) · trochee (DUM-da) · pentameter = 5 feet · tetrameter = 4 feet']],
      flash: [['Enjambment', 'Sentence runs over the line end'], ['Caesura', 'Pause mid-line'], ['Volta', 'Turn in a sonnet'], ['Dramatic monologue', 'One speaker, silent listener, reveals character'], ['Free verse', 'No regular rhyme or metre'], ['Petrarchan sonnet', 'Octave + sestet']],
      gens: poetry,
      learn: { read: ['Form is the shape of a poem; structure is how it moves. Always ask why the poet chose THIS shape: a sonnet suggests love; a dramatic monologue lets a speaker condemn themselves; free verse can sound natural or broken.'], tip: 'One good form point per essay lifts you into the higher bands.' } })
  ]);
})();
