/* Lumière — Regions 5–7: the three themes (AQA 8652 section 3.1). Vocabulary questions come straight from the Foundation list by topic;
   every reading text, listening line and model answer is written for this app. */
(function () {
  const F = window.FRQ, { Q, bank, gen, ids, vocabGens, register, topic } = F;
  // Reading item: a short text written for the app, a question in English (as in Paper 3 Section A)
  const RD = (l, title, text, q, a, w, e) => Q(l, q, a, w, e, { text, textTitle: title, textFrom: 0 });
  // Listening item: the French is played, not shown, until answered
  const LS = (l, fr, q, a, w, e) => Q(l, q, a, w, [`You heard: "${fr}"`].concat(Array.isArray(e) ? e : [e]), { say: fr, hide: true });
  // Speaking / writing practice, self-marked against a model
  const SP = (q, model, points) => Q(3, q, model, points, 'Say or write your answer, then compare. Steal any phrase you like for your own answer.', { kind: 'self' });

  /* =================== THEME 1 · PEOPLE AND LIFESTYLE =================== */
  const T1A = 'Inès · ma famille';
  const t1a = "Je m'appelle Inès et j'ai seize ans. J'habite à Lyon avec ma mère et mon beau-père. J'ai un frère qui s'appelle Hugo. Il est grand et il a les cheveux bruns. Je m'entends bien avec lui parce qu'il est drôle, mais parfois il est paresseux. Ma meilleure amie s'appelle Clara. Elle est très gentille et elle m'aide toujours.";
  const idB = bank('fr-t1a', [
    RD(1, T1A, t1a, 'How old is Inès?', '16', ['15', '6', '17'], 'j\'ai seize ans = I am 16 (avoir for age).'),
    RD(1, T1A, t1a, 'Who does Inès live with?', 'her mother and her stepfather', ['her mother and her father', 'her brother only', 'her grandparents'], 'ma mère et mon beau-père. beau-père = stepfather (or father-in-law).'),
    RD(2, T1A, t1a, 'Why does Inès get on well with Hugo?', 'He is funny.', ['He is tall.', 'He is kind.', 'He helps her.'], 'parce qu\'il est drôle. "Tall" is true but not the reason; Clara is the one who helps.'),
    RD(2, T1A, t1a, 'What is Hugo\'s negative quality?', 'He is sometimes lazy.', ['He is never funny.', 'He is mean.', 'He is shy.'], 'parfois il est paresseux = sometimes he is lazy.'),
    RD(3, T1A, t1a, 'Give TWO details about Clara.', 'She is Inès\'s best friend and she is kind.', ['She is Hugo\'s girlfriend and she is funny.', 'She is tall and has brown hair.', 'She lives in Lyon with Inès.'], 'meilleure amie = best friend; très gentille = very kind; elle m\'aide toujours = she always helps me.'),
    LS(1, "J'ai les yeux bleus et les cheveux noirs.", 'What colour are the speaker\'s eyes?', 'blue', ['black', 'brown', 'green'], 'les yeux bleus = blue eyes. les cheveux noirs = black hair (a distractor).'),
    LS(2, "Ma sœur est très bavarde mais elle n'est pas méchante.", 'What is the sister like?', 'very chatty, but not mean', ['very mean, but chatty', 'very shy', 'chatty and mean'], 'bavarde = chatty. n\'est pas méchante = is NOT mean — the negative flips it.'),
    LS(2, 'Je me dispute souvent avec mon père parce qu\'il est trop strict.', 'Why does the speaker argue with their father?', 'He is too strict.', ['He is never at home.', 'He is lazy.', 'He is too chatty.'], 'trop strict = too strict. souvent = often.'),
    Q(2, '"I get on well with my mother" =', "Je m'entends bien avec ma mère.", ["J'entends bien avec ma mère.", 'Je suis bien avec ma mère.', "Je m'entends bon avec ma mère."], 's\'entendre bien avec = to get on well with.'),
    Q(2, '"She has long hair" =', 'Elle a les cheveux longs.', ['Elle est les cheveux longs.', 'Elle a cheveux long.', 'Elle a les longs cheveux.'], 'avoir + les cheveux + colour/length (after the noun, plural agreement).'),
    Q(3, 'Which describes a good friend? "Un bon ami…"', '…est quelqu\'un qui m\'écoute.', ['…est quelqu\'un qui me dispute.', '…n\'est jamais là.', '…est méchant avec moi.'], 'quelqu\'un qui m\'écoute = someone who listens to me.'),
    SP('Speaking: "Décris ta famille." (Describe your family.) Aim for 3–4 sentences.', "Dans ma famille, il y a quatre personnes : ma mère, mon père, ma sœur et moi. Ma sœur s'appelle Léa. Elle a douze ans et elle est très drôle. Je m'entends bien avec mes parents, mais parfois on se dispute parce qu'ils sont stricts.", ['il y a + number of people', 'a name and an age (avoir … ans)', 'a description with an agreeing adjective', 'an opinion with a reason (parce que)']),
    SP('Writing: "Mon meilleur ami / ma meilleure amie" — two sentences about your best friend, with a reason.', "Mon meilleur ami s'appelle Adam. Il est sympa et intelligent, et je m'entends bien avec lui parce qu'il m'écoute toujours.", ['correct masculine/feminine (meilleur / meilleure)', 'two adjectives that agree', 'parce que + reason'])
  ]);
  const t1aT = topic({ id: 'fr-t1a', title: 'Identity & Relationships', grade: '1–5', spec: ['T1 Identity'], paper: 'R',
    blurb: 'Family, friends, describing people and how you get on — the topic every speaking exam starts with.',
    cards: [['Family', 'mon père · ma mère · mon frère · ma sœur', 'mon beau-père · ma belle-mère · mon oncle · ma tante · mon cousin'], ['Describing looks', "il/elle est grand(e) / petit(e)", "il/elle a les cheveux longs / courts / bruns · les yeux bleus / verts"],
      ['Personality', 'sympa · gentil(le) · drôle · bavard(e) · timide', 'paresseux/paresseuse · travailleur/travailleuse · méchant(e)'], ['Getting on', "je m'entends bien avec… parce que…", 'on se dispute parfois · il/elle m\'aide'], ['Key structure', "J'ai un frère qui s'appelle… · Il a … ans"]],
    flash: [['stepfather', 'le beau-père'], ['stepmother', 'la belle-mère'], ['uncle / aunt', "l'oncle / la tante"], ['hair', 'les cheveux'], ['eyes', 'les yeux'], ['chatty', 'bavard(e)'], ['lazy', 'paresseux / paresseuse'], ['kind', 'gentil / gentille'], ['funny', 'drôle'], ['I get on with', "je m'entends avec"], ['we argue', 'on se dispute'], ['single', 'célibataire'], ['wedding / marriage', 'le mariage']],
    gens: idB.concat(vocabGens('fr-t1av', ['ir'])),
    learn: { read: [
      'Theme 1 starts with you: your family, your friends, what people are like and how you get on. It comes up in the photo card conversation, the 50-word task and listening — so a few rock-solid sentences here pay off everywhere.',
      'Describing people uses two verbs. être + adjective (Il est grand, Elle est drôle) and avoir + hair/eyes (Il a les cheveux bruns, J\'ai les yeux verts). Adjectives agree: ma sœur est petite, mes frères sont sportifs.',
      'Relationships: je m\'entends bien avec… (I get on well with), on se dispute (we argue), il m\'aide (he helps me). Always add a reason: parce qu\'il est sympa.'
    ], models: [['Speaking · family', "Dans ma famille, il y a cinq personnes. J'ai deux frères qui s'appellent Sam et Noah. Je m'entends bien avec Sam parce qu'il est drôle, mais Noah est parfois embêtant.", 'Number of people, names with qui, opinion + reason.'],
      ['Writing · best friend', "Ma meilleure amie s'appelle Maya. Elle est petite et elle a les cheveux longs. Elle est très gentille et elle m'aide toujours.", 'Feminine agreement throughout (meilleure, petite, gentille).']],
    tip: 'Stick to words you know are on the AQA list — they are the ones the examiner expects, and you can spell them.' } });

  const T1B = 'Malik · la santé';
  const t1b = "Pour être en forme, je mange beaucoup de fruits et de légumes et je bois de l'eau. Je fais de la natation deux fois par semaine. Avant, je mangeais trop de fast-food, mais maintenant je préfère manger à la maison. Je ne fume jamais parce que c'est dangereux pour la santé. Le soir, je me couche tôt.";
  const hlB = bank('fr-t1b', [
    RD(1, T1B, t1b, 'What does Malik drink to stay healthy?', 'water', ['milk', 'tea', 'fruit juice'], 'je bois de l\'eau = I drink water.'),
    RD(1, T1B, t1b, 'How often does Malik go swimming?', 'twice a week', ['every day', 'once a week', 'at the weekend'], 'deux fois par semaine = two times per week.'),
    RD(2, T1B, t1b, 'What did Malik use to do that was unhealthy?', 'eat too much fast food', ['smoke', 'go to bed late', 'drink alcohol'], 'Avant, je mangeais trop de fast-food — avant + imperfect = used to.'),
    RD(2, T1B, t1b, 'Why does Malik never smoke?', 'It is dangerous for your health.', ['It is too expensive.', 'His parents are strict.', 'It is bad for sport.'], 'parce que c\'est dangereux pour la santé.'),
    RD(3, T1B, t1b, 'Which statement is TRUE?', 'He now prefers eating at home.', ['He still eats a lot of fast food.', 'He goes to bed late in the evening.', 'He never eats vegetables.'], 'maintenant je préfère manger à la maison. Le soir, je me couche tôt = early.'),
    LS(1, 'Je bois beaucoup d\'eau et je mange des légumes.', 'What does the speaker eat?', 'vegetables', ['meat', 'chips', 'cake'], 'des légumes = vegetables.'),
    LS(2, 'Mon père fumait, mais il a arrêté l\'année dernière.', 'What happened last year?', 'The father stopped smoking.', ['The father started smoking.', 'The father started vaping.', 'The father smokes more.'], 'il fumait (used to smoke) mais il a arrêté (he stopped).'),
    LS(2, "Je suis souvent fatigué parce que je me couche trop tard.", 'Why is the speaker tired?', 'They go to bed too late.', ['They get up too early.', 'They do too much sport.', 'They eat badly.'], 'je me couche trop tard = I go to bed too late.'),
    Q(2, '"It\'s important to eat a balanced diet" =', 'Il est important de manger équilibré.', ['Il est important manger équilibré.', 'C\'est important de manger balance.', 'Il faut important manger.'], 'Il est important de + infinitive. équilibré = balanced (on the list).'),
    Q(3, '"To stay healthy, you must sleep well" =', 'Pour être en forme, il faut bien dormir.', ['Pour être en forme, il faut dormir bon.', 'Pour être forme, il fait bien dormir.', 'Pour rester sain, il faut dort bien.'], 'pour + infinitive (in order to) · il faut + infinitive · bien (adverb).'),
    SP('Speaking: "Qu\'est-ce que tu fais pour être en forme ?"', "Pour être en forme, je joue au foot trois fois par semaine et je mange des fruits. Je ne fume jamais parce que c'est mauvais pour la santé. Le week-end prochain, je vais faire du vélo avec mon frère.", ['two healthy things you do (present)', 'a negative (ne … jamais)', 'a reason (parce que c\'est…)', 'a future plan (je vais…)'])
  ]);
  const t1bT = topic({ id: 'fr-t1b', title: 'Healthy Living', grade: '1–5', spec: ['T1 Healthy living'], paper: 'R',
    blurb: 'Food, exercise, sleep, smoking and vaping — what you do to stay healthy and what you should do.',
    cards: [['Healthy', 'je mange des fruits et des légumes · je bois de l\'eau', 'je fais du sport · je me couche tôt'], ['Unhealthy', 'trop de fast-food · fumer · vapoter · l\'alcool', 'je me couche trop tard'],
      ['Phrases', 'pour être en forme… (to be fit)', 'c\'est bon / mauvais pour la santé'], ['Should', 'il faut + infinitive · je dois + infinitive', 'il est important de + infinitive'], ['Then and now', "avant, je mangeais… mais maintenant je…"]],
    flash: [['health', 'la santé'], ['to be fit', 'être en forme'], ['vegetable', 'le légume'], ['fruit', 'le fruit'], ['to smoke', 'fumer'], ['to vape', 'vapoter'], ['balanced', 'équilibré'], ['tired', 'fatigué(e)'], ['illness', 'la maladie'], ['drug', 'la drogue'], ['early / late', 'tôt / tard'], ['to sleep', 'dormir']],
    gens: hlB.concat(vocabGens('fr-t1bv', ['hl'])),
    learn: { read: [
      'Healthy living covers food and drink, exercise, sleep, and risks like smoking, vaping, alcohol and drugs. Most questions want what you do, what you should do, and your opinion.',
      'Two great structures: Pour être en forme, je… (To stay fit, I…) and Il faut / Il est important de + infinitive (You must / It is important to). Add c\'est bon pour la santé or c\'est mauvais pour la santé as your reason.',
      'Show change over time with the imperfect: Avant, je mangeais trop de fast-food, mais maintenant je mange équilibré. That is two tenses and a contrast in one sentence.'
    ], models: [['Writing · 50 words style', "Pour être en forme, je fais de la natation et je mange équilibré. Avant, je mangeais trop de fast-food, mais maintenant je bois de l'eau et je mange des légumes. Je pense que vapoter est dangereux.", 'Present, imperfect, opinion — and only listed vocabulary.']],
    tip: 'Say "je fais du sport", not "je joue du sport". jouer is for games (jouer au foot), faire for activities (faire de la natation).' } });

  const T1C = 'Lucas · le collège';
  const t1c = "Mon collège est assez grand. J'aime les maths parce que le prof est sympa, mais je déteste la géographie car c'est ennuyeux. On doit porter un uniforme et je trouve ça nul. L'année prochaine, je vais aller au lycée. Plus tard, je voudrais travailler comme médecin parce que je voudrais aider les gens.";
  const ewB = bank('fr-t1c', [
    RD(1, T1C, t1c, 'Why does Lucas like maths?', 'The teacher is nice.', ['It is easy.', 'He is good at it.', 'His friends are in the class.'], 'parce que le prof est sympa.'),
    RD(1, T1C, t1c, 'Which subject does Lucas hate?', 'geography', ['maths', 'science', 'French'], 'je déteste la géographie car c\'est ennuyeux (boring).'),
    RD(2, T1C, t1c, 'What does Lucas think of the uniform?', 'It is rubbish.', ['It is practical.', 'It is expensive.', 'It is smart.'], 'je trouve ça nul = I find it rubbish.'),
    RD(2, T1C, t1c, 'What will Lucas do next year?', 'go to sixth form / college', ['leave school', 'start a job', 'do work experience'], 'L\'année prochaine, je vais aller au lycée.'),
    RD(3, T1C, t1c, 'Why does Lucas want to be a doctor?', 'He would like to help people.', ['It is well paid.', 'His mother is a doctor.', 'He likes science.'], 'parce que je voudrais aider les gens.'),
    LS(1, "Ma matière préférée, c'est l'anglais.", 'What is the speaker\'s favourite subject?', 'English', ['French', 'maths', 'history'], 'l\'anglais = English (the language, no capital).'),
    LS(2, 'La règle est stricte : on ne doit pas utiliser son portable en classe.', 'What is the school rule?', 'You must not use your phone in class.', ['You must wear a uniform.', 'You must arrive early.', 'You can use your phone at break.'], 'on ne doit pas utiliser son portable = you must not use your phone.'),
    LS(2, "J'ai fait un stage dans un bureau. C'était intéressant mais difficile.", 'What did the speaker think of their work experience?', 'interesting but difficult', ['boring and difficult', 'interesting and easy', 'rubbish'], 'stage = work experience. C\'était intéressant mais difficile.'),
    Q(1, '"I would like to be a teacher" =', 'Je voudrais être professeur.', ['Je voudrais être un professeur.', 'Je veux être une professeur.', 'Je voudrais un professeur.'], 'No article for jobs after être: je suis médecin, je voudrais être professeur.'),
    Q(2, '"We have to wear a uniform" =', 'On doit porter un uniforme.', ['On doit porte un uniforme.', 'On faut porter un uniforme.', 'On doit portez un uniforme.'], 'devoir + infinitive. on = we (informal).'),
    Q(3, '"Last year I did work experience in a shop" =', "L'année dernière, j'ai fait un stage dans un magasin.", ["L'année prochaine, j'ai fait un stage dans un magasin.", "L'année dernière, je fais un stage dans un magasin.", "L'année dernière, j'ai fait une stage dans une magasin."], 'past time phrase + perfect (j\'ai fait). un stage, un magasin (both masculine).'),
    SP('Speaking: "Parle-moi de ton collège." (Talk about your school.)', "Mon collège est assez moderne. Ma matière préférée, c'est l'histoire parce que c'est intéressant. Je n'aime pas l'uniforme parce que c'est nul, mais les profs sont sympas. L'année prochaine, je vais étudier au lycée.", ['a description (adjective)', 'favourite subject + reason', 'a negative opinion', 'a future plan']),
    SP('Writing: "Ton métier idéal" — say what job you would like and why.', "Plus tard, je voudrais être médecin parce que je voudrais aider les gens. Je pense que c'est un métier important mais difficile.", ['je voudrais être + job (no article)', 'parce que + reason', 'an opinion'])
  ]);
  const ewT = topic({ id: 'fr-t1c', title: 'Education & Work', grade: '1–5', spec: ['T1 Education & work'], paper: 'R',
    blurb: 'School subjects, teachers, rules and uniform, work experience and the job you want.',
    cards: [['Subjects', "les maths · l'anglais · le français · l'histoire", 'la géographie · les sciences · l\'informatique · la musique'], ['Opinions', "ma matière préférée, c'est… parce que…", "c'est facile / difficile / utile / ennuyeux / intéressant"],
      ['Rules', 'on doit porter un uniforme', "on ne doit pas utiliser son portable"], ['School places', 'le collège (11–15) · le lycée (sixth form) · la bibliothèque · la cour'], ['Work', 'un stage (work experience) · un emploi · un métier', 'je voudrais être + job (no un/une)']],
    flash: [['subject', 'la matière'], ['secondary school', 'le collège'], ['sixth form', 'le lycée'], ['teacher', 'le professeur / le prof'], ['homework', 'les devoirs'], ['uniform', "l'uniforme"], ['work experience', 'le stage'], ['job', "l'emploi / le métier"], ['salary', 'le salaire'], ['exam', "l'examen"], ['rule', 'la règle'], ['useful', 'utile'], ['computing', "l'informatique"]],
    gens: ewB.concat(vocabGens('fr-t1cv', ['ew'])),
    learn: { read: [
      'School and work combine everyday school life with your future. Expect questions about subjects, teachers, rules, uniform, work experience and the job you would like.',
      'Learn one strong subject sentence and reuse it: Ma matière préférée, c\'est l\'histoire parce que c\'est intéressant et le prof est sympa. Change the subject and the adjective for any question.',
      'For jobs, French drops the article after être: Je voudrais être médecin. My mother is a teacher = Ma mère est professeur. Add je voudrais travailler à l\'étranger (abroad) for a future idea.'
    ], models: [['Speaking · school', "J'aime mon collège parce que les profs sont sympas. Ma matière préférée, c'est l'informatique car c'est utile. Par contre, je n'aime pas l'uniforme. L'année prochaine, je vais aller au lycée.", 'Two opinions, a contrast (par contre), a future tense.']],
    tip: 'Remember: le collège = secondary school, NOT college. Sixth form / college = le lycée.' } });

  /* =================== THEME 2 · POPULAR CULTURE =================== */
  const T2A = 'Zoé · le temps libre';
  const t2a = "Pendant mon temps libre, j'adore écouter de la musique et lire des romans. Le samedi, je joue au basket avec mon équipe. Le week-end dernier, nous avons gagné un match important ! J'aime aussi aller au cinéma avec mes copines, mais les billets sont chers. Ce soir, je vais regarder une émission à la télé.";
  const ftB = bank('fr-t2a', [
    RD(1, T2A, t2a, 'What does Zoé love doing in her free time?', 'listening to music and reading novels', ['playing tennis and swimming', 'watching TV and cooking', 'going shopping'], 'écouter de la musique et lire des romans. roman = novel.'),
    RD(1, T2A, t2a, 'When does Zoé play basketball?', 'on Saturdays', ['on Sundays', 'every evening', 'on Wednesdays'], 'le samedi = on Saturdays (every week).'),
    RD(2, T2A, t2a, 'What happened last weekend?', 'Her team won an important match.', ['Her team lost a match.', 'She went to the cinema.', 'She bought cinema tickets.'], 'nous avons gagné un match = we won a match.'),
    RD(2, T2A, t2a, 'What is the problem with going to the cinema?', 'The tickets are expensive.', ['Her friends don\'t like films.', 'It is too far.', 'The films are boring.'], 'les billets sont chers.'),
    RD(3, T2A, t2a, 'What will Zoé do this evening?', 'watch a programme on TV', ['go to the cinema', 'play basketball', 'read a novel'], 'Ce soir, je vais regarder une émission — near future.'),
    LS(1, 'Je joue de la guitare depuis deux ans.', 'Which instrument does the speaker play?', 'guitar', ['piano', 'drums', 'violin'], 'jouer DE + instrument. depuis deux ans = for two years.'),
    LS(2, "Je ne vais jamais à la piscine, je préfère faire du vélo.", 'What does the speaker prefer?', 'cycling', ['swimming', 'running', 'football'], 'ne … jamais à la piscine = never goes swimming; je préfère faire du vélo.'),
    LS(2, 'Au restaurant, j\'ai pris du poisson avec des frites. C\'était délicieux.', 'What did the speaker eat at the restaurant?', 'fish and chips', ['meat and vegetables', 'a cake', 'cheese'], 'du poisson avec des frites.'),
    Q(1, '"I play football" vs "I play the piano":', 'je joue au foot · je joue du piano', ['je joue du foot · je joue au piano', 'je fais au foot · je joue le piano', 'je joue le foot · je joue piano'], 'jouer à + sport/game · jouer de + instrument.'),
    Q(2, '"I go swimming" =', 'Je fais de la natation.', ['Je joue la natation.', 'Je vais de la natation.', 'Je fais natation.'], 'faire de + activity: de la natation, du vélo, du sport.'),
    Q(3, '"I have been playing tennis for three years" =', 'Je joue au tennis depuis trois ans.', ["J'ai joué au tennis depuis trois ans.", 'Je joue au tennis pour trois ans.', 'Je joue de tennis depuis trois ans.'], 'depuis + present tense = have been …ing for.'),
    SP('Speaking: "Qu\'est-ce que tu aimes faire pendant ton temps libre ?"', "Pendant mon temps libre, j'adore jouer aux jeux vidéo avec mes amis parce que c'est amusant. Je fais aussi du sport : je joue au foot le samedi. Le week-end dernier, je suis allé au cinéma et c'était génial.", ['two activities (jouer à / faire de)', 'an opinion + reason', 'a past event (perfect + c\'était)'])
  ]);
  const ftT = topic({ id: 'fr-t2a', title: 'Free Time', grade: '1–5', spec: ['T2 Free time'], paper: 'R',
    blurb: 'Sport, music, films, TV, reading and eating out. The easiest topic to show off three tenses.',
    cards: [['jouer à / jouer de', 'je joue au foot · aux jeux vidéo', 'je joue du piano · de la guitare'], ['faire de', 'je fais du vélo · de la natation · du sport'], ['Films & TV', 'un film · une émission (programme) · le cinéma · la télé'],
      ['Food out', 'au restaurant · au café · j\'ai pris… (I had…)'], ['How long', 'depuis + present: je joue du piano depuis deux ans']],
    flash: [['free time', 'le temps libre'], ['hobby', 'le passe-temps'], ['team', "l'équipe"], ['match', 'le match'], ['to win', 'gagner'], ['ticket', 'le billet'], ['novel', 'le roman'], ['TV programme', "l'émission"], ['swimming', 'la natation'], ['bike', 'le vélo'], ['song', 'la chanson'], ['singer', 'le chanteur']],
    gens: ftB.concat(vocabGens('fr-t2av', ['ft'])),
    learn: { read: [
      'Free time is the easiest topic to make impressive. Say what you normally do (present), what you did last weekend (perfect + c\'était…) and what you are going to do (near future).',
      'Watch the verbs: jouer à for sports and games (je joue au foot, aux cartes), jouer de for instruments (je joue de la guitare), and faire de for activities (je fais du vélo, de la natation).',
      'depuis + present tense says how long: Je joue au tennis depuis trois ans = I have been playing tennis for three years. A Higher-sounding structure that is easy to use.'
    ], models: [['Writing · 50 words', "Le week-end, j'aime faire du vélo avec mes amis parce que c'est amusant. Je joue de la guitare depuis deux ans. Samedi dernier, je suis allé au cinéma. Le film était génial !", 'Present + depuis + perfect + imperfect opinion.']],
    tip: 'aller au cinéma (masculine) · aller à la piscine (feminine) · aller aux concerts (plural).' } });

  const T2B = 'Amira · les fêtes';
  const t2b = "Chez nous, la fête la plus importante, c'est l'Aïd. Toute la famille vient chez mon oncle et on prépare un grand repas. Les enfants reçoivent des cadeaux et de l'argent. L'année dernière, j'ai aussi célébré la Fête Nationale à Paris : il y avait un défilé et un feu d'artifice. C'était génial !";
  const feB = bank('fr-t2b', [
    RD(1, T2B, t2b, 'Which festival is the most important for Amira\'s family?', 'Eid', ['Christmas', 'Bastille Day', 'Easter'], 'la fête la plus importante, c\'est l\'Aïd.'),
    RD(1, T2B, t2b, 'Where does the family meet?', 'at her uncle\'s house', ['at a restaurant', 'at Amira\'s house', 'in Paris'], 'chez mon oncle = at my uncle\'s (house).'),
    RD(2, T2B, t2b, 'What do the children receive?', 'presents and money', ['a big meal', 'new clothes', 'sweets'], 'reçoivent des cadeaux et de l\'argent.'),
    RD(2, T2B, t2b, 'What did Amira see at Bastille Day in Paris?', 'a parade and a firework display', ['a concert and a match', 'a film and a show', 'a market'], 'un défilé et un feu d\'artifice.'),
    RD(3, T2B, t2b, 'When did Amira celebrate Bastille Day in Paris?', 'last year', ['every year', 'next year', 'this weekend'], 'L\'année dernière, j\'ai célébré… — past time phrase + perfect.'),
    LS(1, 'À Noël, on mange un grand repas en famille.', 'Which festival is the speaker talking about?', 'Christmas', ['Easter', 'Eid', 'a birthday'], 'Noël = Christmas. en famille = with the family.'),
    LS(2, "Pour mon anniversaire, j'ai reçu un portable. J'étais très content.", 'What present did the speaker get for their birthday?', 'a mobile phone', ['a laptop', 'money', 'a bike'], 'anniversaire = birthday. portable = mobile phone (or laptop — context: a present to be happy with).'),
    LS(2, "Le mariage de mon cousin était génial : on a dansé toute la nuit.", 'What did they do at the wedding?', 'They danced all night.', ['They sang all night.', 'They ate all day.', 'They went home early.'], 'on a dansé toute la nuit.'),
    Q(1, '"Happy birthday!" =', 'Bon anniversaire !', ['Bonne anniversaire !', 'Bon Noël !', 'Félicitations anniversaire !'], 'anniversaire is masculine → bon. Joyeux Noël = Happy Christmas.'),
    Q(2, 'la Fête Nationale (14 July) is also called…', 'Bastille Day', ['Christmas Eve', 'Labour Day', 'Easter Monday'], 'France\'s national holiday, with parades and fireworks.'),
    Q(3, '"Every year we celebrate Easter with my family" =', 'Chaque année, nous célébrons Pâques en famille.', ['Chaque année, nous avons célébré Pâques en famille.', 'Chaques années, nous célébrons Pâques en famille.', 'Chaque année, nous célébrer Pâques en famille.'], 'chaque + singular. Present tense for a habit: nous célébrons.'),
    SP('Speaking: "Quelle est ta fête préférée ? Pourquoi ?"', "Ma fête préférée, c'est Noël parce que toute la famille est ensemble. On mange un grand repas et on reçoit des cadeaux. L'année dernière, j'ai reçu un vélo. C'était génial !", ['name the festival + reason', 'what you do (present)', 'what happened last time (perfect + c\'était)'])
  ]);
  const feT = topic({ id: 'fr-t2b', title: 'Customs, Festivals & Celebrations', grade: '1–5', spec: ['T2 Festivals'], paper: 'R',
    blurb: 'Christmas, Eid, Easter, Bastille Day, birthdays and weddings — what happens and what you think.',
    cards: [['Festivals', 'Noël · Pâques · l\'Aïd · la Fête Nationale (14 juillet)', "la Saint-Valentin · un anniversaire · un mariage"], ['What people do', 'on mange un grand repas · on reçoit des cadeaux', 'il y a un défilé · un feu d\'artifice'],
      ['Wishes', 'Bon anniversaire ! · Joyeux Noël !', 'Félicitations !'], ['Verbs', 'célébrer · recevoir · donner un cadeau · danser · chanter'], ['Past event', "l'année dernière, j'ai célébré… C'était…"]],
    flash: [['festival / party', 'la fête'], ['Christmas', 'Noël'], ['Easter', 'Pâques'], ['Eid', "l'Aïd"], ['Bastille Day', 'la Fête Nationale'], ['birthday', "l'anniversaire"], ['wedding', 'le mariage'], ['present', 'le cadeau'], ['parade', 'le défilé'], ['firework display', "le feu d'artifice"], ['to celebrate', 'célébrer'], ['congratulations', 'félicitations']],
    gens: feB.concat(vocabGens('fr-t2bv', ['fe'])),
    learn: { read: [
      'This topic is about traditions: what festivals you celebrate, how, and what you think of them. The AQA list names Noël, Pâques, l\'Aïd, la Fête Nationale and la Saint-Valentin.',
      'Use on (we) to describe traditions: On mange un grand repas, on reçoit des cadeaux, il y a un feu d\'artifice. Then tell one real event in the past: L\'année dernière, j\'ai célébré l\'Aïd chez mon oncle. C\'était super.',
      'Opinions: J\'adore Noël parce que toute la famille est ensemble. Je trouve que la Saint-Valentin est trop commerciale.'
    ], models: [['Speaking · festival', "Chez moi, on célèbre l'Aïd. Toute la famille mange ensemble et les enfants reçoivent de l'argent. L'année prochaine, je voudrais célébrer la Fête Nationale en France.", 'Present (on…), and a future wish (je voudrais).']],
    tip: 'Use listed verbs: célébrer (celebrate) and donner un cadeau (give a present).' } });

  const T2C = 'Un article · les célébrités';
  const t2c = "Beaucoup de jeunes suivent des influenceurs sur les réseaux sociaux. Pour certains, les célébrités sont un bon exemple : elles travaillent dur et aident des associations. Mais d'autres pensent que les stars ont une mauvaise influence, parce qu'elles montrent une vie parfaite qui n'est pas réelle.";
  const ccB = bank('fr-t2c', [
    RD(1, T2C, t2c, 'Where do many young people follow influencers?', 'on social media', ['on TV', 'in magazines', 'at concerts'], 'sur les réseaux sociaux = on social media (réseau = network).'),
    RD(2, T2C, t2c, 'Why are some celebrities a good example, according to some people?', 'They work hard and help charities.', ['They are rich and famous.', 'They have perfect lives.', 'They post a lot of selfies.'], 'elles travaillent dur et aident des associations. (association is a cognate: charity/organisation.)'),
    RD(3, T2C, t2c, 'Why do others think stars are a bad influence?', 'They show a perfect life that isn\'t real.', ['They don\'t work hard.', 'They earn too much money.', 'They never help anyone.'], 'parce qu\'elles montrent une vie parfaite qui n\'est pas réelle.'),
    RD(3, T2C, t2c, 'What is the word "réelle" closest to in meaning?', 'real', ['perfect', 'famous', 'online'], 'Inference from context: une vie parfaite qui n\'est pas réelle — "not real". Paper 3 tests guessing words like this from context.'),
    LS(1, 'Mon chanteur préféré est très célèbre en France.', 'Who is the speaker talking about?', 'their favourite singer', ['their favourite actor', 'their best friend', 'an influencer'], 'chanteur = singer.'),
    LS(2, "Je ne suis pas d'accord : les influenceurs ne sont pas de bons modèles.", 'What is the speaker\'s opinion of influencers?', 'They are not good role models.', ['They are good role models.', 'They are funny.', 'They work hard.'], 'Je ne suis pas d\'accord = I disagree. pas de bons modèles = not good role models.'),
    LS(2, 'Elle est devenue célèbre avec ses vidéos sur internet.', 'How did she become famous?', 'with her videos on the internet', ['with her songs', 'on TV', 'with a film'], 'est devenue (devenir takes être) = became. ses vidéos = her videos.'),
    Q(1, '"famous" =', 'célèbre', ['connu de', 'fameux', 'populaire'], 'célèbre = famous (on the list). populaire = popular.'),
    Q(2, '"In my opinion, celebrities earn too much money" =', 'À mon avis, les célébrités gagnent trop d\'argent.', ['À mon avis, les célébrités gagnent trop de l\'argent.', 'Mon avis, les célébrités gagne trop argent.', 'À mon avis, les célébrités gagnent beaucoup trop argent.'], 'trop de / trop d\' + noun (no article). gagner = to earn/win.'),
    Q(3, 'Which phrase introduces an opposing view?', "par contre", ['parce que', 'à mon avis', 'en plus'], 'par contre = on the other hand. Use it to balance an argument.'),
    SP('Writing: "Les célébrités sont-elles de bons modèles ?" — give your view with one reason for and one against.', "À mon avis, certaines célébrités sont de bons modèles parce qu'elles aident les gens. Par contre, les influenceurs montrent souvent une vie parfaite, et ce n'est pas réel.", ['À mon avis + opinion', 'a reason (parce que)', 'a contrast (par contre / mais)'])
  ]);
  const ccT = topic({ id: 'fr-t2c', title: 'Celebrity Culture', grade: '2–5', spec: ['T2 Celebrity'], paper: 'R',
    blurb: 'Stars, influencers and role models: are they good or bad for young people? A topic made for opinions.',
    cards: [['People', 'une célébrité · une star · un influenceur', 'un acteur · un chanteur · un artiste · un écrivain'], ['Good influence', 'elle travaille dur · il aide les gens', 'c\'est un bon modèle'],
      ['Bad influence', 'ils gagnent trop d\'argent', 'une vie parfaite qui n\'est pas réelle'], ['Opinions', 'à mon avis · je pense que · je trouve que', "je (ne) suis (pas) d'accord · par contre"]],
    flash: [['celebrity', 'la célébrité'], ['famous', 'célèbre'], ['influencer', "l'influenceur"], ['actor', "l'acteur"], ['singer', 'le chanteur'], ['social media', 'les réseaux sociaux'], ['to earn / to win', 'gagner'], ['career', 'la carrière'], ['influence', "l'influence"], ['personality', 'la personnalité'], ['in my opinion', 'à mon avis'], ['on the other hand', 'par contre']],
    gens: ccB.concat(vocabGens('fr-t2cv', ['cc'])),
    learn: { read: [
      'Celebrity culture asks you to judge: are celebrities and influencers good role models? Who is your favourite star and why?',
      'Build a balanced answer: one point for, one against, then your view. À mon avis, certaines stars sont de bons modèles parce qu\'elles aident les gens. Par contre, elles gagnent trop d\'argent.',
      'Reading Paper 3 includes a task where you guess a word from context — like réelle in "une vie parfaite qui n\'est pas réelle". Look at the words around it and at similar English words.'
    ], tip: 'Even at Foundation, a clear "for" and "against" with par contre looks mature and scores well in the 90-word task.' } });

  /* =================== THEME 3 · COMMUNICATION AND THE WORLD AROUND US =================== */
  const T3A = 'Hugo · les vacances';
  const t3a = "Normalement, je passe les vacances au bord de la mer avec ma famille. L'été dernier, nous sommes allés en Suisse en train. Nous sommes restés dans un petit hôtel près d'une forêt. Il faisait beau et on a fait des promenades à la montagne. L'année prochaine, je voudrais visiter le Canada.";
  const ttB = bank('fr-t3a', [
    RD(1, T3A, t3a, 'Where does Hugo usually spend his holidays?', 'at the seaside', ['in the mountains', 'in the countryside', 'abroad'], 'au bord de la mer = at the seaside. normalement = normally, usually.'),
    RD(1, T3A, t3a, 'How did they travel to Switzerland?', 'by train', ['by plane', 'by car', 'by boat'], 'en train.'),
    RD(2, T3A, t3a, 'Where did they stay?', 'in a small hotel near a forest', ['in a big hotel by the sea', 'at a campsite', 'with friends'], 'un petit hôtel près d\'une forêt.'),
    RD(2, T3A, t3a, 'What was the weather like?', 'It was nice.', ['It rained.', 'It was cold.', 'It snowed.'], 'Il faisait beau — imperfect for the weather in the past.'),
    RD(3, T3A, t3a, 'Which country would Hugo like to visit next year?', 'Canada', ['Switzerland', 'France', 'Belgium'], 'L\'année prochaine, je voudrais visiter le Canada.'),
    LS(1, "Je voudrais une chambre pour deux personnes, s'il vous plaît.", 'What does the speaker want?', 'a room for two people', ['a table for two', 'two tickets', 'a room for one person'], 'une chambre pour deux personnes.'),
    LS(2, "Le train pour Paris part à dix heures et quart.", 'When does the train leave?', '10:15', ['10:45', '2:15', '10:00'], 'dix heures et quart = quarter past ten. (et demie = half past, moins le quart = quarter to.)'),
    LS(2, "Il a plu tous les jours, alors on est restés à l'hôtel.", 'Why did they stay at the hotel?', 'It rained every day.', ['It was too hot.', 'They were ill.', 'The hotel was nice.'], 'il a plu = it rained (perfect of pleuvoir — il pleut is on the list).'),
    Q(1, '"to France" / "to Paris" =', 'en France / à Paris', ['à France / en Paris', 'au France / à Paris', 'en France / en Paris'], 'en + feminine country · au + masculine country (au Canada) · à + town.'),
    Q(2, '"to Canada" =', 'au Canada', ['en Canada', 'à Canada', 'à la Canada'], 'Canada is masculine → au. Same: au Maroc, au Sénégal, au Québec.'),
    Q(3, '"Last year we went to Belgium by car" =', "L'année dernière, nous sommes allés en Belgique en voiture.", ["L'année dernière, nous avons allé en Belgique en voiture.", "L'année dernière, nous sommes allés à Belgique en voiture.", "L'année dernière, nous allons en Belgique en voiture."], 'aller → être. Belgique is feminine → en. en voiture = by car.'),
    SP('Speaking: "Parle-moi de tes dernières vacances."', "L'été dernier, je suis allé en France avec ma famille. Nous sommes restés dans un hôtel au bord de la mer. Il faisait chaud et j'ai nagé tous les jours. C'était génial ! L'année prochaine, je voudrais aller au Canada.", ['where + who with (perfect, être)', 'where you stayed', 'weather (il faisait…)', 'opinion (c\'était…)', 'future wish'])
  ]);
  const ttT = topic({ id: 'fr-t3a', title: 'Travel & Tourism', grade: '1–5', spec: ['T3 Travel'], paper: 'R',
    blurb: 'Holidays, transport, hotels, weather and countries. The classic past-tense topic.',
    cards: [['Countries', 'en France · en Belgique · en Suisse · en Angleterre', 'au Canada · au Maroc · au Sénégal · au Québec'], ['Transport', 'en train · en voiture · en avion · en bateau · en bus', 'à vélo · à pied'],
      ['Staying', "dans un hôtel · au camping · une chambre pour… personnes"], ['Weather', 'il fait beau / chaud / froid · il pleut · il neige', 'past: il faisait beau · il a plu'], ['Last holiday', "je suis allé(e)… · nous sommes restés… · c'était…"]],
    flash: [['holidays', 'les vacances'], ['by train', 'en train'], ['by plane', 'en avion'], ['abroad', "à l'étranger"], ['ticket', 'le billet'], ['station', 'la gare'], ['airport', "l'aéroport"], ['room', 'la chambre'], ['beach', 'la plage'], ['mountain', 'la montagne'], ['the seaside', 'le bord de la mer'], ['it rains', 'il pleut'], ['it was nice weather', 'il faisait beau']],
    gens: ttB.concat(vocabGens('fr-t3av', ['tt'])),
    learn: { read: [
      'Travel and tourism is the topic for the past tense: where you went, how, where you stayed, what you did, what it was like. Then where you would like to go.',
      'Places: en + feminine countries (en France, en Belgique), au + masculine (au Canada, au Maroc), à + towns (à Paris). Transport: en train, en avion, en voiture — but à vélo, à pied.',
      'Weather in the past uses the imperfect: Il faisait beau, il faisait chaud. Pair it with perfect actions: Nous sommes allés à la plage. C\'était génial.'
    ], tip: 'Learn one perfect holiday paragraph by heart. It works for speaking, the 90-word task and translation practice.' } });

  const T3B = 'Léa · la technologie';
  const t3b = "J'utilise mon portable tous les jours pour envoyer des messages et écouter de la musique. Je passe environ trois heures par jour sur les réseaux sociaux. C'est pratique pour communiquer avec mes amis, mais il y a aussi des dangers. Par exemple, on ne sait pas toujours qui est derrière l'écran. Mes parents disent que je dois passer moins de temps en ligne.";
  const mtB = bank('fr-t3b', [
    RD(1, T3B, t3b, 'What does Léa use her phone for? (two things)', 'sending messages and listening to music', ['taking photos and playing games', 'watching films and shopping', 'doing homework and calling her parents'], 'envoyer des messages et écouter de la musique.'),
    RD(1, T3B, t3b, 'How long does Léa spend on social media each day?', 'about three hours', ['about two hours', 'three minutes', 'all day'], 'environ trois heures par jour.'),
    RD(2, T3B, t3b, 'What advantage of social media does she mention?', 'It is practical for talking to friends.', ['It is free.', 'It helps with homework.', 'It is safe.'], 'C\'est pratique pour communiquer avec mes amis.'),
    RD(2, T3B, t3b, 'What danger does she mention?', 'You don\'t always know who is behind the screen.', ['It is bad for your eyes.', 'It costs too much.', 'You can lose your phone.'], 'on ne sait pas toujours qui est derrière l\'écran.'),
    RD(3, T3B, t3b, 'What do her parents say?', 'She must spend less time online.', ['She must buy a new phone.', 'She can spend more time online.', 'She must stop using social media.'], 'je dois passer moins de temps en ligne — moins (less), not "stop".'),
    LS(1, "Je télécharge de la musique sur mon ordinateur.", 'What does the speaker download?', 'music', ['films', 'games', 'apps'], 'télécharger = to download.'),
    LS(2, "Je n'ai pas d'ordinateur, mais j'ai un portable.", 'What device does the speaker have?', 'a mobile phone', ['a computer', 'a TV', 'nothing'], 'Je n\'ai pas d\'ordinateur = I don\'t have a computer. Classic negative trap.'),
    LS(2, "Hier soir, j'ai regardé une vidéo en streaming pendant deux heures.", 'What did the speaker do yesterday evening?', 'streamed a video for two hours', ['played a game for two hours', 'went to the cinema', 'listened to music'], 'regardé une vidéo en streaming pendant deux heures.'),
    Q(1, '"to download" =', 'télécharger', ['charger', 'poster', 'enregistrer'], 'télécharger = download. poster = post. enregistrer = record/save.'),
    Q(2, '"I use my phone to send messages" =', "J'utilise mon portable pour envoyer des messages.", ["J'utilise mon portable pour envoie des messages.", 'Je utilise mon portable envoyer des messages.', "J'utilise ma portable pour envoyer des messages."], 'pour + infinitive. portable is masculine → mon.'),
    Q(3, '"You must not share your address online" =', 'Il ne faut pas partager son adresse en ligne.', ['Il faut ne pas partager son adresse en ligne.', 'Il ne faut partager pas son adresse en ligne.', 'Tu ne faut pas partager ton adresse en ligne.'], 'il ne faut pas + infinitive = you must not.'),
    SP('Writing: "La technologie : avantages et inconvénients" — two sentences.', "J'utilise internet tous les jours parce que c'est pratique pour mes devoirs. Par contre, je pense que les réseaux sociaux peuvent être dangereux, alors il ne faut pas partager d'informations personnelles.", ['one advantage with a reason', 'one disadvantage', 'a connective (par contre / alors)'])
  ]);
  const mtT = topic({ id: 'fr-t3b', title: 'Media & Technology', grade: '1–5', spec: ['T3 Media & tech'], paper: 'R',
    blurb: 'Phones, the internet, social media, streaming — what you use, what you think, and the dangers.',
    cards: [['Devices', 'un portable · un ordinateur · un écran · une appli'], ['Using it', "j'utilise… pour + infinitive", 'envoyer des messages · télécharger · poster · tchatter'],
      ['Good', "c'est pratique / utile / rapide · pour communiquer avec…"], ['Bad', "c'est dangereux · on ne sait pas qui…", 'il ne faut pas partager… · trop de temps en ligne']],
    flash: [['mobile phone', 'le portable'], ['computer', "l'ordinateur"], ['screen', "l'écran"], ['social media', 'les réseaux sociaux'], ['to download', 'télécharger'], ['to post', 'poster'], ['to chat (online)', 'tchatter'], ['to send', 'envoyer'], ['online', 'en ligne'], ['app', "l'appli"], ['safe / safety', 'sûr / la sécurité'], ['streaming', 'le streaming']],
    gens: mtB.concat(vocabGens('fr-t3bv', ['mt'])),
    learn: { read: [
      'Media and technology covers what you use (phone, computer, internet, apps), what you use it for, and its good and bad sides.',
      'J\'utilise mon portable pour + infinitive is the key structure: pour envoyer des messages, pour écouter de la musique, pour faire mes devoirs.',
      'Balance it: C\'est pratique pour communiquer avec mes amis. Par contre, il y a des dangers : il ne faut pas partager son adresse en ligne.'
    ], tip: 'Listening often hides the answer behind a negative: "Je n\'ai pas d\'ordinateur, mais j\'ai un portable" — the answer is the phone.' } });

  const T3C = 'Nathan · ma ville';
  const t3c = "J'habite dans une petite ville à la campagne. Il y a un parc, une piscine et quelques magasins, mais il n'y a pas de cinéma. C'est calme, mais pour les jeunes, c'est un peu ennuyeux. Dans ma ville, on recycle le papier et le plastique. À l'avenir, je voudrais habiter dans une grande ville parce qu'il y a plus de choses à faire.";
  const enB = bank('fr-t3c', [
    RD(1, T3C, t3c, 'Where does Nathan live?', 'in a small town in the countryside', ['in a big city', 'by the sea', 'in the mountains'], 'une petite ville à la campagne.'),
    RD(1, T3C, t3c, 'What is there NOT in his town?', 'a cinema', ['a park', 'a swimming pool', 'shops'], 'il n\'y a pas de cinéma.'),
    RD(2, T3C, t3c, 'What does Nathan think of his town for young people?', 'It is a bit boring.', ['It is great.', 'It is dangerous.', 'It is too noisy.'], 'pour les jeunes, c\'est un peu ennuyeux.'),
    RD(2, T3C, t3c, 'What do people recycle in his town?', 'paper and plastic', ['glass and plastic', 'paper and glass', 'clothes'], 'on recycle le papier et le plastique.'),
    RD(3, T3C, t3c, 'Why would Nathan like to live in a big city in the future?', 'There are more things to do.', ['It is cleaner.', 'He has family there.', 'It is cheaper.'], 'parce qu\'il y a plus de choses à faire.'),
    LS(1, "J'habite dans un appartement au centre-ville.", 'Where does the speaker live?', 'in a flat in the town centre', ['in a house in the countryside', 'in a flat by the sea', 'in a house in the town centre'], 'un appartement = a flat. au centre-ville = in the town centre.'),
    LS(2, "Pour protéger l'environnement, je vais au collège à pied.", 'How does the speaker help the environment?', 'walks to school', ['recycles', 'takes the bus', 'turns off the lights'], 'à pied = on foot.'),
    LS(2, "Il y a trop de voitures, donc il y a beaucoup de pollution.", 'What is the problem?', 'too many cars, so lots of pollution', ['too much rubbish', 'not enough parks', 'too many tourists'], 'trop de voitures · donc = so · pollution.'),
    Q(1, '"In my town there is a park" =', 'Dans ma ville, il y a un parc.', ['Dans mon ville, il y a un parc.', 'Dans ma ville, il est un parc.', 'En ma ville, il y a un parc.'], 'ville is feminine → ma. il y a = there is.'),
    Q(2, '"We must protect the planet" =', 'Il faut protéger la planète.', ['Il faut protège la planète.', 'Il fait protéger la planète.', 'On faut protéger la planète.'], 'il faut + infinitive.'),
    Q(3, '"Last week I recycled bottles" — best version with listed words:', "La semaine dernière, j'ai recyclé des bouteilles.", ["La semaine dernière, je recycle des bouteilles.", "La semaine prochaine, j'ai recyclé des bouteilles.", "La semaine dernière, j'ai recycler des bouteilles."], 'past phrase + perfect: j\'ai recyclé. (bouteille is a cognate-style word; recycler is on the list.)'),
    SP('Speaking: "Qu\'est-ce que tu fais pour protéger l\'environnement ?"', "Pour protéger l'environnement, je recycle le plastique et je vais au collège à pied. À mon avis, il y a trop de voitures en ville. À l'avenir, je vais prendre le bus plus souvent.", ['two things you do (present)', 'an opinion about a problem', 'a future plan'])
  ]);
  const enT = topic({ id: 'fr-t3c', title: 'Environment & Where People Live', grade: '1–5', spec: ['T3 Environment & home'], paper: 'R',
    blurb: 'Your town, your home, town vs country, pollution and what you do to protect the planet.',
    cards: [['Where I live', "j'habite dans une ville / un village · à la campagne · au bord de la mer", 'dans une maison / un appartement'], ['In my town', 'il y a un parc, une piscine, des magasins', "il n'y a pas de cinéma"],
      ['Problems', 'la pollution · les déchets · trop de voitures · le réchauffement', 'le bruit · la pauvreté'], ['Solutions', 'je recycle · je vais à pied / à vélo · il faut protéger la planète'], ['Opinions', "c'est calme / animé · c'est ennuyeux pour les jeunes"]],
    flash: [['environment', "l'environnement"], ['pollution', 'la pollution'], ['rubbish', 'les déchets'], ['rubbish bin', 'la poubelle'], ['to recycle', 'recycler'], ['to protect', 'protéger'], ['planet', 'la planète'], ['warming', 'le réchauffement'], ['countryside', 'la campagne'], ['flat', "l'appartement"], ['district', 'le quartier'], ['noise', 'le bruit'], ['on foot', 'à pied']],
    gens: enB.concat(vocabGens('fr-t3cv', ['en'])),
    learn: { read: [
      'This topic joins your home area with the environment. Describe where you live (il y a… / il n\'y a pas de…), what you think of it, and what you do to help the planet.',
      'Remember: after il n\'y a pas, use de: Il n\'y a pas de cinéma. Opinions: C\'est calme mais c\'est ennuyeux pour les jeunes.',
      'Environment: say what you do (je recycle, je vais au collège à pied), what we must do (il faut protéger la planète) and what you will do (je vais utiliser moins de plastique).'
    ], tip: 'Prefer listed words: "je prends le bus" rather than "les transports en commun". And "il n\'y a pas DE cinéma".' } });

  register('f5', [t1aT, t1bT, ewT]);
  register('f6', [ftT, feT, ccT]);
  register('f7', [ttT, mtT, enT]);
})();
