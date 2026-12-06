/* Lumière — Region 10: the Speaking exam (Paper 2, 50 marks, 7–9 minutes + 15 minutes' preparation).
   Role-play (10), Reading aloud + short conversation (15), Photo card + unprepared conversation (25).
   Every card, text and model answer is written for this app, in the format of AQA's 8652 sample materials. */
(function () {
  const F = window.FRQ, { Q, bank, gen, mc, self, pick, shuffle, register, topic } = F;
  const SELF = (l, q, model, points, x) => Q(l, q, model, points, 'Say it out loud first. Then compare with the model and tick off each point honestly.', Object.assign({ kind: 'self' }, x || {}));

  /* ---------- 1 · role-play ---------- */
  // [setting, who you talk to, five tasks (one starting "?"), model answers]
  const RP = [
    ['Free time', 'your French friend', ['Say what sport you do.', 'Say who you do it with.', 'Give one opinion about watching TV.', 'Say what you did last weekend.', '? Ask your friend a question about music.'],
      ['Je joue au foot.', "Je joue avec mes amis.", "J'aime regarder la télé parce que c'est amusant.", 'Le week-end dernier, je suis allé au cinéma.', 'Est-ce que tu aimes la musique ?']],
    ['At a café', 'the waiter (use vous)', ['Say what you would like to drink.', 'Say what you would like to eat.', 'Say why you are in France.', 'Say what you did yesterday.', '? Ask the price.'],
      ['Je voudrais un thé, s\'il vous plaît.', 'Je voudrais un sandwich au fromage.', 'Je suis en vacances avec ma famille.', "Hier, j'ai visité un musée.", "C'est combien, s'il vous plaît ?"]],
    ['School', 'your Belgian friend', ['Say what your favourite subject is.', 'Give one reason.', 'Describe your school uniform.', 'Say what you are going to do next year.', '? Ask your friend a question about their school.'],
      ["Ma matière préférée, c'est l'anglais.", "Parce que c'est intéressant.", "Je porte un pantalon noir et un pull bleu.", "L'année prochaine, je vais aller au lycée.", 'Est-ce que ton collège est grand ?']],
    ['At the station', 'the ticket office worker (use vous)', ['Say where you want to go.', 'Say how many tickets you want.', 'Say when you want to travel.', 'Say why you are travelling.', '? Ask what time the train leaves.'],
      ['Je voudrais aller à Paris.', 'Je voudrais deux billets, s\'il vous plaît.', 'Je voudrais partir demain matin.', 'Je vais voir mon oncle.', 'Le train part à quelle heure ?']],
    ['Family', 'your Swiss friend', ['Say how many people there are in your family.', 'Describe one person in your family.', 'Say what you do together.', 'Say what you did last weekend with your family.', '? Ask your friend about their brother or sister.'],
      ['Dans ma famille, il y a quatre personnes.', "Ma mère est petite et elle est très gentille.", 'Nous regardons des films ensemble.', 'Le week-end dernier, nous avons mangé au restaurant.', "Est-ce que tu as un frère ou une sœur ?"]],
    ['Technology', 'your French friend', ['Say what you use your phone for.', 'Give one opinion about social media.', 'Say how much time you spend online.', 'Say what you watched online yesterday.', '? Ask your friend a question about video games.'],
      ["J'utilise mon portable pour envoyer des messages.", 'À mon avis, les réseaux sociaux sont utiles.', 'Je passe deux heures par jour en ligne.', "Hier, j'ai regardé une vidéo de foot.", 'Est-ce que tu aimes les jeux vidéo ?']]
  ];
  const rpB = bank('fr-rp', [
    Q(1, 'How many tasks are on a Foundation role-play card?', 'five', ['three', 'four', 'ten'], 'Five tasks. One is marked "?" — you ask the teacher a question.'),
    Q(1, 'The card says you are talking to "the receptionist". You use…', 'vous', ['tu', 'on', 'il'], 'An adult you don\'t know → vous. A friend → tu.'),
    Q(2, 'Task: "Say what you would like to drink." Best answer:', "Je voudrais un coca, s'il vous plaît.", ['Je bois.', 'Un coca.', 'Je voudrais boire quelque chose.'], 'A full sentence that does exactly what the task asks. je voudrais + s\'il vous plaît.'),
    Q(2, 'Task: "Say what you did last weekend." You MUST use…', 'a past tense', ['the present', 'the future', 'a question'], 'The task tells you the tense. "did" → perfect tense: j\'ai…, je suis allé(e)…'),
    Q(2, 'Task: "? Ask your friend what they do at the weekend." =', "Qu'est-ce que tu fais le week-end ?", ['Je fais du sport le week-end.', 'Tu fais le week-end.', "Qu'est-ce que vous faites le week-end ?"], 'A real question, using tu (friend).'),
    Q(3, 'How do you score full marks on a role-play task?', 'Answer every part of it clearly, with a verb, in correct French', ['Say as much as possible about anything', 'Answer in English if you forget', 'Ask the teacher to repeat everything'], 'Each task is marked for communication. Keep it short, relevant and with a verb. One sentence per task is enough.'),
    Q(3, 'You don\'t understand the teacher. Ask them to repeat (politely):', "Pouvez-vous répéter, s'il vous plaît ?", ['Quoi ?', 'Répète !', 'Je ne sais pas.'], 'Pouvez-vous répéter = Can you repeat? Better than silence.')
  ].concat(RP.map(r => SELF(3, `Role-play · ${r[0]} — you are talking to ${r[1]}.\n${r[2].map((t, i) => `${i + 1}. ${t}`).join('\n')}`, r[3].map((a, i) => `${i + 1}. ${a}`).join('\n'), r[2].map(t => t.startsWith('?') ? 'asked a real question (? task)' : `${t.replace(/\.$/, '')} — with a verb`)))));
  const rpG = [gen('fr-rp-task', 2, () => { const r = pick(RP), k = pick([0, 1, 2, 3, 4]), others = shuffle(RP.flatMap(x => x[3]).filter(a => !r[3].includes(a))).slice(0, 3);
    return mc(`Role-play (${r[0]}, talking to ${r[1]}). Task: "${r[2][k]}"`, r[3][k], others, [`A short, complete answer to exactly this task: ${r[3][k]}`]); })];
  const rp = topic({ id: 'fr-sp1', title: 'Role-Play', grade: '1–5', spec: ['P2 Role-play', 'Questions'], paper: 'S',
    blurb: 'Five short tasks, one of them a question you must ask. 10 marks for clear, complete answers.',
    cards: [['The task', 'Card with 5 tasks in English · about 1–1.5 minutes · 10 marks', 'You prepare it in the 15 minutes before the test'], ['tu or vous?', 'friend → tu · adult you don\'t know → vous'],
      ['Golden phrases', "je voudrais… · s'il vous plaît · est-ce que je peux… ?", "c'est combien ? · à quelle heure… ?"], ['The ? task', 'You ASK a question: Est-ce que tu… ? / Qu\'est-ce que… ?'], ['Rules', 'One full sentence with a verb per task', 'Watch for tense clues: "did" → past · "going to" → future']],
    flash: [['I would like', 'je voudrais'], ['please (formal)', "s'il vous plaît"], ['please (friend)', "s'il te plaît"], ['how much is it?', "c'est combien ?"], ['at what time?', 'à quelle heure ?'], ['can I…?', 'est-ce que je peux… ?'], ['can you repeat?', 'pouvez-vous répéter ?'], ['thank you', 'merci']],
    gens: rpB.concat(rpG),
    learn: { read: [
      'In the 15 minutes of preparation you get a role-play card with five tasks in English. In the test the teacher plays the other person; you answer each task in French. It lasts about a minute and is worth 10 marks.',
      'Check who you are talking to: a friend (tu) or an adult such as a waiter or receptionist (vous). One task always starts with "?" — you must ASK a question. Est-ce que… or a question word works every time.',
      'Keep each answer to one clear sentence with a verb. Match the tense to the task: "Say what you did" → perfect; "Say what you are going to do" → je vais + infinitive.'
    ], models: [['Role-play · at a café (5 tasks)', "1. Je voudrais un thé, s'il vous plaît.\n2. Je voudrais un sandwich au fromage.\n3. Je suis en vacances avec ma famille.\n4. Hier, j'ai visité un musée.\n5. C'est combien, s'il vous plaît ?", 'Every task answered, a verb in each, vous/s\'il vous plaît for an adult, a past tense where needed.']],
    tip: 'Write your five answers as notes in the preparation time, then say them clearly. Short and correct beats long and broken.' } });

  /* ---------- 2 · reading aloud + short conversation ---------- */
  // [title, text (35+ words), sounds to watch, four conversation questions + model answers]
  const RA = [
    ['Mon week-end', "Le samedi matin, je me lève tard. L'après-midi, je joue au basket avec mes amis au parc. Le soir, nous regardons souvent un film ensemble. Le dimanche, je reste à la maison et je fais mes devoirs.",
      ['me lève: è open', "l'après-midi: silent t in après", 'regardons: on nasal', 'souvent: ou + nasal en, silent t', 'devoirs: oi = wa, silent s'],
      [['Qu\'est-ce que tu fais le samedi ?', 'Le samedi, je joue au foot avec mes amis.'], ['Tu préfères le samedi ou le dimanche ? Pourquoi ?', 'Je préfère le samedi parce que je vois mes amis.'], ['Qu\'est-ce que tu as fait le week-end dernier ?', "Le week-end dernier, je suis allé au cinéma."], ['Qu\'est-ce que tu vas faire ce week-end ?', 'Ce week-end, je vais faire du vélo.']]],
    ['La santé', "Pour être en forme, il faut manger équilibré et faire du sport. Moi, je fais de la natation deux fois par semaine. Je bois beaucoup d'eau, mais parfois je mange trop de chocolat. Je ne fume jamais.",
      ['faut: au = oh, silent t', 'équilibré: é = ay, the l is said, final é = ay', 'natation: -tion = see-on', "beaucoup: eau = oh, ou, silent p", 'fume: u (tight lips)'],
      [['Qu\'est-ce que tu fais pour être en forme ?', 'Je joue au tennis et je mange des fruits.'], ['Qu\'est-ce que tu as mangé hier ?', "Hier, j'ai mangé une pizza et des légumes."], ['Est-ce que le sport est important pour toi ?', "Oui, parce que c'est bon pour la santé."], ['Qu\'est-ce que tu vas faire pour être en meilleure forme ?', 'Je vais me coucher plus tôt.']]],
    ['Ma ville', "J'habite dans une ville assez grande dans le nord de l'Angleterre. Il y a beaucoup de magasins, un cinéma et une piscine. Par contre, il y a aussi beaucoup de voitures et de pollution. Je voudrais habiter à la campagne.",
      ["J'habite: silent h", 'ville: ill = l here (exception)', "nord de l'Angleterre: an nasal, final e silent", 'Par contre: on nasal, final e silent', 'campagne: am nasal, gn = ny'],
      [['Où est-ce que tu habites ?', "J'habite dans une petite ville près de Londres."], ['Qu\'est-ce qu\'il y a dans ta ville ?', 'Il y a un parc, des magasins et une bibliothèque.'], ['Tu aimes ta ville ? Pourquoi ?', "Oui, parce que c'est calme, mais c'est un peu ennuyeux."], ['Où voudrais-tu habiter à l\'avenir ?', 'Je voudrais habiter au bord de la mer.']]],
    ['Mon collège', "Mon collège est assez moderne et les professeurs sont sympas. Ma matière préférée, c'est l'informatique parce que c'est utile. Je n'aime pas l'uniforme. L'année prochaine, je vais aller au lycée et étudier les sciences.",
      ['collège: è open, ge = zh', 'professeurs: eu open, silent s', "l'informatique: in nasal, qu = k", 'uniforme: u + n + vowel, so NOT nasal: "u-ni-forme"', 'sciences: sc = s, en nasal, silent s'],
      [['Comment est ton collège ?', 'Mon collège est grand et moderne.'], ['Quelle est ta matière préférée ?', "Ma matière préférée, c'est l'histoire parce que c'est intéressant."], ['Qu\'est-ce que tu as fait au collège hier ?', "Hier, j'ai fait du sport au collège."], ['Qu\'est-ce que tu voudrais faire plus tard ?', 'Plus tard, je voudrais être médecin.']]]
  ];
  const raB = bank('fr-ra', [
    Q(1, 'How many words is the Foundation read-aloud text (at least)?', '35', ['20', '50', '100'], 'At least 35 words at Foundation (50 at Higher).'),
    Q(1, 'After you read aloud, the teacher asks…', 'four questions on the topic of the text', ['you to translate the text', 'you to read it again', 'nothing — move to the photo card'], 'Four set questions, then the photo card. The questions are on the same topic.'),
    Q(2, 'In the read-aloud, a word you have never seen. You should…', 'say it using the sound-spelling rules', ['skip it', 'say it like English', 'spell it out letter by letter'], 'The rules from Region 1 work on any word. That is exactly what is being tested.'),
    Q(2, 'The final -ent of a verb (ils regardent) is…', 'silent', ['said "ent"', 'said "on"', 'said "ay"'], 'ils regardent = "eel ruh-gard".', { say: 'ils regardent' }),
    Q(3, '"Je n\'aime pas l\'uniforme" — read aloud, how many liaisons/elisions link the words?', "n'aime and l'uniforme are single sounds — no gap", ['none, every word is separate', 'pas links to l\' with a z sound', 'the h in aime is said'], "Elided words (n', l') run straight into the next word.")
  ].concat(RA.map(r => SELF(3, `Read aloud (Paper 2): "${r[0]}". Read it out loud, then press Play to compare with a French voice.`, r[1], r[2], { say: r[1], text: r[1], textTitle: r[0] + ' · written for this app', textFrom: 0 })))
    .concat(RA.flatMap(r => r[3].map(c => SELF(2, `Short conversation after "${r[0]}". The teacher asks: "${c[0]}"`, c[1], ['answered the question with a verb', 'added a reason or detail', 'right tense for the question'], { say: c[0] })))));
  const raG = [gen('fr-ra-q', 1, () => { const r = pick(RA), c = pick(r[3]), others = shuffle(RA.flatMap(x => x[3]).filter(x => x !== c)).slice(0, 3).map(x => x[1]);
    return mc(`Listen to the teacher's question. Which answer fits?`, c[1], others, [`The teacher asked: "${c[0]}"`, `A good answer: ${c[1]}`], { say: c[0], hide: true }); })];
  const ra = topic({ id: 'fr-sp2', title: 'Reading Aloud & Short Conversation', grade: '1–5', spec: ['P2 Read aloud', 'SSC sounds'], paper: 'S',
    blurb: 'Read a 35-word text aloud, then answer four questions on the same topic. 15 marks.',
    cards: [['The task', 'Read a text of 35+ words aloud', 'Then answer 4 questions on its topic · 2–2.5 minutes · 15 marks'], ['Reading', 'Use the sound rules (Region 1)', 'Silent endings · nasals · liaison · u vs ou'],
      ['The 4 questions', 'Same topic as the text', 'Usually mixed tenses: present, past, future, opinion'], ['Each answer', 'verb + detail + reason', 'Le samedi, je joue au foot parce que c\'est amusant.']],
    flash: [['ils regardent', 'final -ent silent'], ['souvent', '"soo-von"'], ['beaucoup', '"bo-koo"'], ['ville / mille', 'ill = l (exception)'], ['famille', 'ill = y'], ['-tion', '"see-on"'], ["l'informatique", 'qu = k, in = nasal']],
    gens: raB.concat(raG),
    learn: { read: [
      'In Part 2 of the speaking test you read aloud a short French text (at least 35 words). You see it in your preparation time, so mark the tricky sounds: silent endings, nasals, liaisons.',
      'Then the teacher asks four questions on the same topic — often one in the past and one in the future. Answer each with a verb, a detail and a reason.',
      'Practise here: read the text out loud, then press Play to hear a French voice and compare. Slow mode lets you hear every sound.'
    ], text: RA[0][1], textTitle: RA[0][0] + ' · written for this app', models: [['Model read-aloud', RA[0][1], 'Listen for: me lève (è), après-midi (silent t), regardons (nasal on), souvent (silent t), devoirs (oi = wa).']],
    tip: 'Read at a steady pace. Correct sounds matter more than speed.' } });

  /* ---------- 3 · photo card ---------- */
  // [theme, photo 1, photo 2, model description, conversation questions + model answers]
  const PC = [
    ['Theme 1 · family', 'A family eating a meal together in a garden in the sun.', 'A teenage girl and her grandfather laughing while looking at a phone.',
      "Sur la première photo, il y a une famille qui mange dans un jardin. Il fait beau et ils sont contents. Sur la deuxième photo, il y a une fille et un vieil homme. Ils regardent un portable et ils rient.",
      [['Tu t\'entends bien avec ta famille ?', "Oui, je m'entends bien avec ma mère parce qu'elle est gentille, mais je me dispute parfois avec mon frère."], ['Qu\'est-ce que tu as fait avec ta famille récemment ?', "Le week-end dernier, nous sommes allés au restaurant. C'était super."], ['Un bon ami, c\'est quoi pour toi ?', "Un bon ami, c'est quelqu'un qui m'écoute et qui est drôle."]]],
    ['Theme 2 · free time', 'Young people playing football in a park.', 'A boy reading a book on a sofa.',
      "Sur la première photo, il y a des jeunes qui jouent au foot dans un parc. Ils sont actifs. Sur la deuxième photo, il y a un garçon qui lit un livre dans un salon. Il est calme.",
      [['Qu\'est-ce que tu aimes faire le week-end ?', "Le week-end, j'aime faire du vélo avec mes amis parce que c'est amusant."], ['Qu\'est-ce que tu as fait le week-end dernier ?', "Le week-end dernier, j'ai joué au foot et j'ai regardé un film."], ['Tu préfères le sport ou la lecture ? Pourquoi ?', 'Je préfère le sport parce que c\'est bon pour la santé.']]],
    ['Theme 3 · travel', 'A family at an airport with suitcases.', 'Two teenagers on a beach with the sea behind them.',
      "Sur la première photo, il y a une famille dans un aéroport. Ils vont partir en vacances. Sur la deuxième photo, il y a deux jeunes sur une plage. Il fait beau et ils sont heureux.",
      [['Où est-ce que tu aimes passer tes vacances ?', "J'aime passer mes vacances au bord de la mer parce que j'adore la plage."], ['Parle-moi de tes dernières vacances.', "L'été dernier, je suis allé en France. Nous sommes restés dans un hôtel."], ['Où voudrais-tu aller à l\'avenir ?', 'Je voudrais aller au Canada parce que c\'est un beau pays.']]],
    ['Theme 3 · environment', 'People putting bottles into a recycling bin.', 'A busy road in a city with lots of cars.',
      "Sur la première photo, il y a des gens qui recyclent. C'est bon pour l'environnement. Sur la deuxième photo, il y a une rue en ville avec beaucoup de voitures. Il y a de la pollution.",
      [['Qu\'est-ce que tu fais pour protéger l\'environnement ?', 'Je recycle le plastique et je vais au collège à pied.'], ['Tu préfères la ville ou la campagne ?', "Je préfère la campagne parce que c'est calme."], ['Qu\'est-ce que tu vas faire pour aider la planète ?', 'Je vais utiliser moins de plastique.']]],
    ['Theme 1 · school', 'Students in uniform in a classroom with a teacher.', 'A young person working in a shop.',
      "Sur la première photo, il y a des élèves dans une salle de classe. Ils portent un uniforme. Sur la deuxième photo, il y a un jeune qui travaille dans un magasin.",
      [['Qu\'est-ce que tu penses de l\'uniforme ?', "Je n'aime pas l'uniforme parce que ce n'est pas pratique."], ['Tu as déjà fait un stage ?', "Oui, l'année dernière, j'ai fait un stage dans un bureau. C'était intéressant."], ['Qu\'est-ce que tu voudrais faire comme métier ?', 'Je voudrais être professeur parce que j\'aime aider les gens.']]]
  ];
  const PH = [['Sur la photo, il y a…', 'In the photo, there is/are…'], ['à gauche', 'on the left'], ['à droite', 'on the right'], ['devant', 'in front of'], ['derrière', 'behind'], ['Il fait beau.', 'The weather is nice.'], ['Ils sont contents.', 'They are happy.'], ['Je pense que…', 'I think that…'], ['qui + verb', 'who + verb (il y a des jeunes qui jouent)'], ['Il y a des gens.', 'There are some people.']];
  const pcB = bank('fr-pc', [
    Q(1, 'How many photos are on a Foundation photo card?', 'two', ['one', 'three', 'four'], 'Two photos. Say at least one thing about each — about 1 minute in total.'),
    Q(1, 'The best opening for describing a photo:', 'Sur la photo, il y a…', ['Dans le photo, il est…', 'La photo a…', 'Je vois photo…'], 'Sur la photo, il y a… (photo is feminine: la photo).'),
    Q(2, '"There are young people who are playing football" =', 'Il y a des jeunes qui jouent au foot.', ['Il y a des jeunes qu\'ils jouent au foot.', 'Il y a des jeunes jouent au foot.', 'Il y a des jeunes qui jouer au foot.'], 'qui + verb links your description smoothly.'),
    Q(2, 'After describing the photos, the teacher…', 'starts an unprepared conversation on the same theme (3–4 minutes)', ['asks you to translate the card', 'gives you new photos', 'ends the test'], 'The conversation is unprepared, on the theme of the card. Aim for detailed answers with opinions and different tenses.'),
    Q(3, 'Which answer would score best in the conversation? "Qu\'est-ce que tu as fait le week-end dernier ?"', "Le week-end dernier, je suis allé au cinéma avec mes amis. C'était génial !", ['Cinéma.', 'Je vais au cinéma.', "Le week-end dernier, je vais aller au cinéma."], 'Right tense (perfect), detail (with friends) and an opinion (c\'était génial).')
  ].concat(PC.map(p => SELF(3, `Photo card · ${p[0]}\nPhoto 1: ${p[1]}\nPhoto 2: ${p[2]}\nDescribe both photos in French (about 1 minute).`, p[3], ['at least one thing about EACH photo', 'Sur la (première / deuxième) photo, il y a…', 'a verb with qui or ils', 'a detail: weather, feelings or place'])))
    .concat(PC.flatMap(p => p[4].map(c => SELF(3, `Photo card conversation (${p[0]}). The teacher asks: "${c[0]}"`, c[1], ['a full sentence with a verb', 'a reason or a detail', 'the tense the question asks for'], { say: c[0] })))));
  const pcG = [gen('fr-pc-ph', 1, () => { const p = pick(PH); return mc(`"${p[0]}" means…`, p[1], PH.filter(x => x !== p).map(x => x[1]), [`${p[0]} = ${p[1]}.`], { say: p[0].replace('…', '') }); }),
    gen('fr-pc-hear', 2, () => { const p = pick(PC), c = pick(p[4]), others = shuffle(PC.flatMap(x => x[4]).filter(x => x !== c)).slice(0, 3).map(x => x[1]);
      return mc('Listen to the teacher. Which answer fits the question?', c[1], others, [`The question was: "${c[0]}"`], { say: c[0], hide: true }); })];
  const pc = topic({ id: 'fr-sp3', title: 'Photo Card & Conversation', grade: '1–5', spec: ['P2 Photo card', 'T1 Identity', 'T2 Free time', 'T3 Travel'], paper: 'S',
    blurb: 'Describe two photos, then a 3–4 minute conversation on the theme. 25 marks — half the speaking test.',
    cards: [['The task', 'Two photos · describe both (about 1 minute)', 'Then an unprepared conversation on the theme (3–4 minutes) · 25 marks'], ['Describe', 'Sur la première / deuxième photo, il y a…', 'à gauche · à droite · devant · derrière'],
      ['Develop', 'qui + verb: des jeunes qui jouent…', 'weather · feelings · place: Il fait beau. Ils sont contents.'], ['Conversation', 'verb + detail + opinion + reason', 'show past, present and future'], ['Prepare', 'For each theme: 3 sentences in 3 tenses ready to use']],
    flash: PH.map(p => [p[1], p[0]]),
    gens: pcB.concat(pcG),
    learn: { read: [
      'The photo card is worth 25 marks — half of the speaking test. The card has two photos. In your preparation time you plan what to say about them; in the test you speak for about a minute, saying at least one thing about each photo.',
      'A simple, reliable pattern: Sur la première photo, il y a… + qui + verb (des jeunes qui jouent au foot) + one detail (weather, place, feelings). Then the same for the second photo.',
      'Then the teacher starts a conversation on the theme of the card. It is unprepared, but the themes are known — so prepare a few sentences in three tenses for each theme, with opinions and reasons.'
    ], models: PC.slice(0, 2).map(p => [`Photo description · ${p[0]}`, p[3], `Both photos covered, qui + verb, a detail for each. (Photos: ${p[1].toLowerCase()} / ${p[2].toLowerCase()})`]),
    tip: 'In the conversation, if you only remember one rule: every answer gets a verb, a detail and a reason.' } });

  register('f10', [rp, ra, pc]);
})();
