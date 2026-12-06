/* Lumière — Region 11: the Writing exam (Paper 4, 1 h 10, 50 marks).
   Q1 photo (10) · Q2 ~50 words (10) · Q3 grammar tasks (5) · Q4 translation (10) · Q5 ~90 words (15).
   Tasks and models are written for this app in the format of AQA's 8652 sample paper. Also defines the Writing studio tasks (FR_TASKS). */
(function () {
  const F = window.FRQ, { Q, bank, gen, mc, pick, shuffle, register, topic } = F;
  const SELF = (l, q, model, points) => Q(l, q, model, points, 'Write it, then compare with the model. Tick each point honestly.', { kind: 'self' });
  const W = window.MU_CONTENT.french, findT = (id) => { for (const r of W.regions) for (const t of r.topics) if (t.id === id) return t; return null; };

  /* ---------- Writing studio tasks ---------- */
  const PH_CHECK = [1, 2, 3, 4, 5].map(i => [`Sentence ${i}: about the photo, with a verb, easy to understand`, 2]);
  const B50 = [['I wrote something for every bullet point (1 mark each)', 5], ['Most verbs are correct (right person and tense)', 2], ['I gave at least one opinion with a reason', 1], ['I linked ideas (et, mais, parce que…)', 1], ['Spelling, genders and accents are mostly right', 1]];
  const B90 = [['Bullet 1 fully covered, with detail', 2], ['Bullet 2 fully covered, with detail', 2], ['Bullet 3 fully covered, with detail', 2], ['I used past, present AND future correctly', 2], ['Opinions with reasons (at least two)', 2], ['Varied vocabulary and connectives — not repetitive', 2], ['Accurate: verbs, agreements, genders, accents', 3]];
  const TR_CHECK = (n) => Array.from({ length: n }, (_, i) => [`Sentence ${i + 1}: full meaning, correct verb and tense`, 10 / n]);
  window.FR_TASKS = [
    { id: 'fw-ph1', group: 'Q1 · Photo (10 marks)', kind: 'Q1 Photo', title: 'A family picnic', mins: 8, planMins: 2, marks: 10, minWords: 15, words: 30,
      prompt: 'Photo: a family having a picnic in a park on a sunny day. There is a dog, and two children are playing with a ball. Write FIVE sentences in French about the photo.',
      plan: ['Who is in the photo?', 'Where are they?', 'What are they doing?', 'The weather', 'An opinion or a feeling'], check: PH_CHECK,
      model: "Il y a une famille dans un parc. Il fait beau. Les enfants jouent au foot. Il y a un chien. Ils sont contents.", modelEn: 'There is a family in a park. The weather is nice. The children are playing football. There is a dog. They are happy.' },
    { id: 'fw-ph2', group: 'Q1 · Photo (10 marks)', kind: 'Q1 Photo', title: 'Friends on their phones', mins: 8, planMins: 2, marks: 10, minWords: 15, words: 30,
      prompt: 'Photo: three teenagers sitting on a bench in town, looking at their mobile phones. One is drinking a coffee. Write FIVE sentences in French about the photo.',
      plan: ['Who?', 'Where?', 'What are they doing?', 'One detail', 'Your opinion'], check: PH_CHECK,
      model: "Il y a trois jeunes en ville. Ils regardent leurs portables. Une fille boit un café. Il fait froid. À mon avis, ils sont contents.", modelEn: 'There are three young people in town. They are looking at their phones. A girl is drinking a coffee. It is cold. In my opinion, they are happy.' },
    { id: 'fw-ph3', group: 'Q1 · Photo (10 marks)', kind: 'Q1 Photo', title: 'At the beach', mins: 8, planMins: 2, marks: 10, minWords: 15, words: 30,
      prompt: 'Photo: people on a beach in summer. A man is swimming in the sea and a girl is reading a book under a tree. Write FIVE sentences in French about the photo.',
      plan: ['Where?', 'The weather / season', 'What is the man doing?', 'What is the girl doing?', 'One more detail'], check: PH_CHECK,
      model: "Les gens sont à la plage. C'est l'été et il fait chaud. Un homme nage dans la mer. Une fille lit un livre. Elle est sous un arbre.", modelEn: 'nager (to swim) is a regular -er verb; "fait de la natation" is the listed phrase.' },
    { id: 'fw-50a', group: 'Q2 · About 50 words (10 marks)', kind: 'Q2 50 words', title: 'Ma famille', mins: 12, planMins: 3, marks: 10, minWords: 30, words: 50, frPrompt: true,
      prompt: 'Tu écris à ton ami(e) français(e) au sujet de ta famille. Écris environ 50 mots en français. Mentionne :', bullets: ['ta famille', 'une personne de ta famille', 'ce que vous faites ensemble', 'tes relations avec tes parents', 'ton opinion sur les familles nombreuses'],
      en: 'You must write something about each bullet: your family · one person in your family · what you do together · your relationship with your parents · your opinion of big families.',
      plan: ['Bullet 1', 'Bullet 2', 'Bullet 3', 'Bullet 4', 'Bullet 5'], check: B50,
      model: "Dans ma famille, il y a quatre personnes. Mon frère s'appelle Tom et il est très drôle. Le week-end, nous regardons des films ensemble. Je m'entends bien avec mes parents parce qu'ils sont sympas. À mon avis, une grande famille, c'est amusant.", modelEn: '"nombreuses" is in the task; you can answer with "une grande famille", which is on the list.' },
    { id: 'fw-50b', group: 'Q2 · About 50 words (10 marks)', kind: 'Q2 50 words', title: 'Mon temps libre', mins: 12, planMins: 3, marks: 10, minWords: 30, words: 50, frPrompt: true,
      prompt: 'Tu écris un message sur ton temps libre. Écris environ 50 mots en français. Mentionne :', bullets: ['ton sport préféré', 'la musique', 'la télé', 'le week-end', 'un film récent'],
      en: 'Your favourite sport · music · TV · the weekend · a recent film.', plan: ['Bullet 1', 'Bullet 2', 'Bullet 3', 'Bullet 4', 'Bullet 5'], check: B50,
      model: "Mon sport préféré, c'est le tennis. J'écoute de la musique tous les jours. Je regarde souvent la télé, mais je préfère les films. Le week-end, je joue au foot avec mes amis. Samedi dernier, j'ai vu un film d'action. C'était génial !" },
    { id: 'fw-50c', group: 'Q2 · About 50 words (10 marks)', kind: 'Q2 50 words', title: 'Mon collège', mins: 12, planMins: 3, marks: 10, minWords: 30, words: 50, frPrompt: true,
      prompt: 'Tu écris un blog sur ton collège. Écris environ 50 mots en français. Mentionne :', bullets: ['ton collège', 'ta matière préférée', 'les professeurs', "l'uniforme", 'tes projets pour l\'année prochaine'],
      en: 'Your school · your favourite subject · the teachers · the uniform · your plans for next year.', plan: ['Bullet 1', 'Bullet 2', 'Bullet 3', 'Bullet 4', 'Bullet 5'], check: B50,
      model: "Mon collège est grand et moderne. Ma matière préférée, c'est l'anglais parce que c'est intéressant. Les professeurs sont sympas mais stricts. Je n'aime pas l'uniforme. L'année prochaine, je vais aller au lycée." },
    { id: 'fw-tr1', group: 'Q4 · Translation into French (10 marks)', kind: 'Q4 Translation', title: 'My weekend', mins: 12, planMins: 2, marks: 10, minWords: 25, words: 40,
      prompt: 'Translate into French: I live in a small town. On Saturdays, I play tennis with my brother. My mother works in a hospital. Last weekend, we went to the beach. Next year, I am going to visit Paris.',
      plan: ['Verbs + tenses', 'Genders to check', 'Tricky bits'], check: TR_CHECK(5),
      model: "J'habite dans une petite ville. Le samedi, je joue au tennis avec mon frère. Ma mère travaille dans un hôpital. Le week-end dernier, nous sommes allés à la plage. L'année prochaine, je vais visiter Paris." },
    { id: 'fw-tr2', group: 'Q4 · Translation into French (10 marks)', kind: 'Q4 Translation', title: 'Healthy living', mins: 12, planMins: 2, marks: 10, minWords: 25, words: 40,
      prompt: 'Translate into French: I eat a lot of vegetables. I do not smoke. My sister likes swimming. Yesterday, I went to bed early. Tomorrow, I am going to play football.',
      plan: ['Verbs + tenses', 'Genders to check', 'Tricky bits'], check: TR_CHECK(5),
      model: "Je mange beaucoup de légumes. Je ne fume pas. Ma sœur aime la natation. Hier, je me suis couché tôt. Demain, je vais jouer au foot.", modelEn: 'A girl writes: je me suis couchée. "Ma sœur aime nager" is also right.' },
    { id: 'fw-tr3', group: 'Q4 · Translation into French (10 marks)', kind: 'Q4 Translation', title: 'Technology', mins: 12, planMins: 2, marks: 10, minWords: 25, words: 40,
      prompt: 'Translate into French: I use my phone every day. Social media is useful but dangerous. My friends often send messages. Last night, I watched a film online. In the future, I would like to work in technology.',
      plan: ['Verbs + tenses', 'Genders to check', 'Tricky bits'], check: TR_CHECK(5),
      model: "J'utilise mon portable tous les jours. Les réseaux sociaux sont utiles mais dangereux. Mes amis envoient souvent des messages. Hier soir, j'ai regardé un film en ligne. À l'avenir, je voudrais travailler dans la technologie.", modelEn: 'les réseaux sociaux is plural in French, so: sont utiles … dangereux.' },
    { id: 'fw-90a', group: 'Q5 · About 90 words (15 marks) — choose one of two', kind: 'Q5 90 words', title: 'Les vacances', mins: 25, planMins: 5, marks: 15, minWords: 60, words: 90, frPrompt: true,
      prompt: 'Tu écris un article sur les vacances. Écris environ 90 mots en français. Mentionne :', bullets: ['tes vacances préférées', 'des vacances récentes', 'tes projets de vacances pour l\'avenir'],
      en: 'Your favourite holidays (present) · a recent holiday (past) · future holiday plans (future). Write something about each bullet.',
      plan: ['Bullet 1 · present + opinion', 'Bullet 2 · past + c\'était…', 'Bullet 3 · future (je vais / je voudrais)', 'Connectives I will use'], check: B90,
      model: "J'adore les vacances au bord de la mer parce que j'aime nager et je peux me relaxer. Normalement, je pars avec ma famille en Belgique. L'été dernier, nous sommes allés en France. Nous sommes restés dans un hôtel près de la plage. Il faisait chaud et nous avons mangé au restaurant tous les soirs. C'était génial ! L'année prochaine, je voudrais aller au Canada avec mes amis parce que c'est un beau pays. Je vais visiter le Québec." },
    { id: 'fw-90b', group: 'Q5 · About 90 words (15 marks) — choose one of two', kind: 'Q5 90 words', title: 'La technologie', mins: 25, planMins: 5, marks: 15, minWords: 60, words: 90, frPrompt: true,
      prompt: 'Tu écris un article sur la technologie. Écris environ 90 mots en français. Mentionne :', bullets: ['comment tu utilises la technologie', 'une activité en ligne récente', 'la technologie à l\'avenir'],
      en: 'How you use technology (present) · a recent online activity (past) · technology in the future (future).',
      plan: ['Bullet 1 · present + opinion', 'Bullet 2 · past + c\'était…', 'Bullet 3 · future', 'Connectives'], check: B90,
      model: "J'utilise mon portable tous les jours pour envoyer des messages et écouter de la musique. À mon avis, c'est très pratique, mais je passe trop de temps en ligne. Le week-end dernier, j'ai regardé un match de foot en streaming avec mon frère. C'était super parce que notre équipe a gagné ! À l'avenir, je vais utiliser moins mon portable parce que ce n'est pas bon pour la santé. Je voudrais aussi apprendre l'informatique." },
    { id: 'fw-90c', group: 'Q5 · About 90 words (15 marks) — choose one of two', kind: 'Q5 90 words', title: 'Ma ville et l\'environnement', mins: 25, planMins: 5, marks: 15, minWords: 60, words: 90, frPrompt: true,
      prompt: 'Tu écris un blog sur ta ville. Écris environ 90 mots en français. Mentionne :', bullets: ['ta ville', 'ce que tu as fait pour l\'environnement récemment', 'où tu voudrais habiter à l\'avenir'],
      en: 'Your town · what you did recently for the environment · where you would like to live in the future.',
      plan: ['Bullet 1 · present + opinion', 'Bullet 2 · past', 'Bullet 3 · future', 'Connectives'], check: B90,
      model: "J'habite dans une petite ville dans le sud de l'Angleterre. Il y a un parc et quelques magasins, mais il n'y a pas de cinéma. C'est calme, mais c'est un peu ennuyeux pour les jeunes. La semaine dernière, j'ai recyclé des bouteilles et je suis allé au collège à vélo. C'était facile ! À l'avenir, je voudrais habiter à la campagne parce que c'est plus calme et il y a moins de pollution." },
    { id: 'fw-90d', group: 'Q5 · About 90 words (15 marks) — choose one of two', kind: 'Q5 90 words', title: 'Les fêtes', mins: 25, planMins: 5, marks: 15, minWords: 60, words: 90, frPrompt: true,
      prompt: 'Tu écris un article sur les fêtes. Écris environ 90 mots en français. Mentionne :', bullets: ['ta fête préférée', 'une fête récente', 'une fête que tu voudrais découvrir'],
      en: 'Your favourite festival · a recent celebration · a festival you would like to discover.',
      plan: ['Bullet 1 · present + opinion', 'Bullet 2 · past', 'Bullet 3 · future', 'Connectives'], check: B90,
      model: "Ma fête préférée, c'est Noël parce que toute la famille est ensemble. Nous mangeons un grand repas et nous recevons des cadeaux. Le mois dernier, c'était l'anniversaire de ma sœur. Nous avons dansé et nous avons mangé un gâteau au chocolat. C'était génial ! À l'avenir, je voudrais découvrir la Fête Nationale en France parce qu'il y a un défilé et un feu d'artifice à Paris. Je pense que ça va être super." }
  ];

  /* ---------- 1 · Q1 photo sentences ---------- */
  const PHOTOS = [['a dog in a garden', ['Il y a un chien.', 'Le chien est dans le jardin.']], ['two girls eating ice cream', ['Il y a deux filles.', 'Elles mangent une glace.']], ['a man in a car', ["Il y a un homme.", 'Il est dans une voiture.']],
    ['children at school', ['Il y a des enfants.', 'Ils sont au collège.']], ['a woman reading in a library', ['Il y a une femme.', 'Elle lit dans une bibliothèque.']], ['people at a concert', ['Il y a des gens.', 'Ils sont à un concert.']], ['a boy playing football in the rain', ['Il y a un garçon.', 'Il joue au foot et il pleut.']], ['a family at the station', ['Il y a une famille.', 'Ils sont à la gare.']]];
  const w1G = [gen('fr-w1-pick', 1, () => { const p = pick(PHOTOS), ans = pick(p[1]), others = shuffle(PHOTOS.filter(x => x !== p).flatMap(x => x[1])).slice(0, 3);
    return mc(`Photo: ${p[0]}. Which sentence describes it?`, ans, others, ['Every Q1 sentence must be about what is in the photo.']); })];
  const w1B = bank('fr-w1b', [
    Q(1, 'In Q1 you write…', 'five short sentences about the photo', ['one paragraph of 50 words', 'a letter', 'a translation'], 'Five sentences, 2 marks each. Simple and correct is perfect.'),
    Q(1, '"There is a cat" =', 'Il y a un chat.', ['Il est un chat.', 'Il a un chat.', 'Il y est un chat.'], 'il y a = there is / there are. (chat is not on the list; the structure is what matters.)'),
    Q(2, 'Which sentence would score 2 marks?', 'Les enfants jouent dans le parc.', ['Enfants jouer parc.', 'Les enfants joue dans le parc.', 'Les enfants ils jouent jouent parc.'], 'Correct verb ending (jouent) and a clear message. The others have verb or word-order errors.'),
    Q(2, 'Good Q1 sentence starters:', "Il y a… · Il fait… · Ils sont… · Elle porte…", ['Bonjour… · Merci… · Au revoir…', "Je suis… · J'ai… · Je vais…", 'Hier… · Demain… · Avant…'], 'Describe what you can SEE — usually present tense, third person.'),
    Q(3, '"She is wearing a red T-shirt" (T-shirt is masculine) =', 'Elle porte un T-shirt rouge.', ['Elle porte une T-shirt rouge.', 'Elle est porte un T-shirt rouge.', 'Elle porte un rouge T-shirt.'], 'porter = to wear. Colour after the noun.'),
    SELF(3, 'Q1 practice: Photo — two teenagers cycling in the countryside on a sunny day. Write FIVE sentences in French.', "Il y a deux jeunes. Ils font du vélo. Ils sont à la campagne. Il fait beau. Ils sont contents.", ['five separate sentences', 'every sentence about the photo', 'a verb in each sentence', 'correct agreement (ils sont, ils font)'])
  ]);
  const w1 = topic({ id: 'fr-w1', title: 'Q1 · Five Sentences on a Photo', grade: '1–3', spec: ['P4 Photo'], paper: 'W',
    blurb: 'The first 10 marks of the writing paper: five short, correct sentences about a photo.',
    cards: [['The task', 'A photo · 5 sentences in French · 10 marks (2 per sentence)'], ['Starters', 'Il y a… · Il/Elle est… · Ils/Elles sont…', 'Il fait beau / froid · Il pleut'], ['Verbs you can see', 'jouer · manger · boire · lire · regarder · porter · travailler'], ['Rules', 'One idea per sentence · a verb in every sentence', 'Present tense · check ils/elles endings (-ent)']],
    flash: [['there is / are', 'il y a'], ['he/she is wearing', 'il/elle porte'], ['they are playing', 'ils jouent'], ['they are eating', 'ils mangent'], ['she is reading', 'elle lit'], ['the weather is nice', 'il fait beau'], ['it is raining', 'il pleut'], ['they are happy', 'ils sont contents']],
    gens: w1B.concat(w1G), writing: 'french',
    learn: { read: [
      'Writing Q1 shows a photo. You write five short sentences in French about it. Each sentence is worth 2 marks if it is relevant and understandable — so simple and accurate wins.',
      'Use what you can see: who (Il y a une famille), where (Ils sont dans un parc), what they are doing (Les enfants jouent), the weather (Il fait beau), and how they feel (Ils sont contents).',
      'Check every verb ending: il joue, ils jouent; elle mange, elles mangent. One idea per sentence.'
    ], models: [['Q1 model (photo: a family picnic in a park)', "Il y a une famille dans un parc. Il fait beau. Les enfants jouent. Il y a un chien. Ils sont contents.", 'Five clear sentences, each about the photo, all with a correct verb.']],
    tip: 'Practise timed in the Writing studio (button above) — about 8 minutes for Q1.' } });

  /* ---------- 2 · Q2 and Q5 ---------- */
  const w2B = bank('fr-w2b', [
    Q(1, 'Q2 asks for about how many words?', '50', ['35', '90', '150'], 'About 50 words, 5 bullet points, 10 marks.'),
    Q(1, 'Q5 asks for about how many words?', '90', ['50', '150', '200'], 'About 90 words, 3 bullet points, 15 marks. You choose one of two questions.'),
    Q(2, 'What happens if you miss out a bullet point?', 'You lose marks for content — every bullet must be covered', ['Nothing, if you write enough words', 'You get extra marks for other bullets', 'Only Higher students lose marks'], 'You must write something about EACH bullet.'),
    Q(2, 'The Q5 bullets usually point to…', 'different time frames: present, past and future', ['three opinions', 'three people', 'three places'], 'Read each bullet and decide its tense before you write.'),
    Q(3, 'Which plan is best for a 90-word answer?', 'About 30 words per bullet, each with a verb in the right tense, an opinion and a reason', ['90 words on the first bullet', 'Lists of nouns for each bullet', 'One long sentence with "et" repeated'], 'Spread your words evenly and develop each bullet.'),
    Q(3, 'Which sentence is the best "developed" answer to "un film récent"?', "Samedi dernier, j'ai vu un film d'action au cinéma avec mon frère. C'était génial !", ["J'aime les films.", 'Un film récent.', "Je vais voir un film."], 'Past tense (récent = recent → past), detail (with my brother, at the cinema) and an opinion.'),
    SELF(3, 'Q2 practice (about 50 words). Écris un message à ton ami(e). Mentionne : • ta maison • ta chambre • ta ville • ce que tu fais le week-end • ton opinion sur ta ville', "J'habite dans une maison assez grande. Ma chambre est petite mais je l'aime. J'habite dans une ville près de Londres. Le week-end, je vais au parc avec mes amis. À mon avis, ma ville est calme mais un peu ennuyeuse.", ['every bullet covered (5)', 'a verb in each sentence', 'an opinion with a reason', 'agreements (ma ville … ennuyeuse)']),
    SELF(3, 'Q5 practice (about 90 words). Écris un article sur le sport. Mentionne : • le sport que tu fais • un événement sportif récent • tes projets sportifs', "Je joue au basket deux fois par semaine avec mon équipe. J'adore le basket parce que c'est rapide et amusant. Le mois dernier, je suis allé voir un match de foot avec mon père. Il y avait beaucoup de monde et c'était génial. Par contre, notre équipe a perdu. L'année prochaine, je voudrais essayer la natation parce que c'est bon pour la santé, et je vais jouer plus souvent.", ['all three bullets', 'present + past + future', 'two opinions with reasons', 'connectives (parce que, mais…)'])
  ]);
  const w2 = topic({ id: 'fr-w2', title: 'Q2 & Q5 · 50 and 90 Words', grade: '2–5', spec: ['P4 50 words', 'P4 90 words'], paper: 'W',
    blurb: 'The bullet-point tasks: cover every bullet, three time frames, opinions with reasons, and check, check, check.',
    cards: [['Q2', '≈50 words · 5 bullets · 10 marks', 'About 10 words per bullet, with a verb'], ['Q5', '≈90 words · 3 bullets · 15 marks · choose 1 of 2', 'About 30 words per bullet: verb + detail + opinion + reason'],
      ['Spot the tense', 'récent / dernier → past · normalement → present', "à l'avenir / prochain / projets → future"], ['The formula', 'TIME PHRASE + VERB + DETAIL + OPINION + REASON', "Samedi dernier, j'ai vu un film avec mon frère. C'était génial parce que…"], ['Final check', 'verb endings · genders · agreements · accents · de after negatives']],
    flash: [['about 50 words', 'Q2 · 5 bullets'], ['about 90 words', 'Q5 · 3 bullets'], ['récent', 'recent → past tense'], ['projets', 'plans → future'], ['préféré', 'favourite → present + reason'], ['it was', "c'était"], ["I'm going to", 'je vais'], ['I would like to', 'je voudrais']],
    gens: w2B.concat([gen('fr-w2-tense', 1, () => { const b = pick([['un week-end récent', 'past'], ['ton sport préféré', 'present'], ['tes projets pour l\'été', 'future'], ['tes vacances de l\'année dernière', 'past'], ['ta routine', 'present'], ['ton métier idéal à l\'avenir', 'future'], ['une fête récente', 'past'], ['ta ville', 'present']]);
      return mc(`Bullet point: "${b[0]}" — which time frame?`, b[1], ['past', 'present', 'future'].filter(x => x !== b[1]), ['Words like récent, dernier → past; préféré, ta routine → present; projets, à l\'avenir → future.'], { three: true }); })]),
    writing: 'french',
    learn: { read: [
      'Q2 (about 50 words, 5 bullets, 10 marks) and Q5 (about 90 words, 3 bullets, 15 marks — you choose one of two questions) are where the writing paper is won.',
      'The rule that matters most: write something about EVERY bullet. Then make each bullet count with the formula: time phrase + verb + detail + opinion + reason.',
      'Read each bullet for its tense: "récent" or "dernier" → past; "préféré" or your routine → present; "projets" or "à l\'avenir" → future. Using all three time frames correctly is what lifts a Q5 into the top band.'
    ], models: [['Q2 model · Ma famille (≈50 words)', window.FR_TASKS[3].model, 'Each of the five bullets covered in one developed sentence.'], ['Q5 model · La technologie (≈90 words)', window.FR_TASKS[10].model, 'Present + past + future, opinions with reasons, connectives.']],
    tip: 'Leave 3 minutes at the end of the paper to check verbs, genders and accents.' } });

  /* ---------- 3 · Q3 grammar tasks ---------- */
  // Q3: five short tasks — choose the correct word/form. Draws from the grammar missions.
  const take = (tid, gid) => { const t = findT(tid); return t ? t.gens.find(g => g.id === gid) : null; };
  const SRC = [['fr-adj', 'fr-adj-agree'], ['fr-det', 'fr-det-poss'], ['fr-det', 'fr-det-dem'], ['fr-art', 'fr-art-part'], ['fr-reg', 'fr-reg-er'], ['fr-reg', 'fr-reg-cl'], ['fr-big4', 'fr-b4-pick'], ['fr-pc1', 'fr-pc1-sent'], ['fr-pc2', 'fr-pc2-agree'], ['fr-fut', 'fr-fut-pick']].map(x => take(x[0], x[1])).filter(Boolean);
  const w3G = [gen('fr-w3-mix1', 1, () => { const q = pick(SRC.slice(0, 7)).make(); return Object.assign({}, q, { q: 'Q3 grammar · ' + q.q }); }),
    gen('fr-w3-mix2', 2, () => { const q = pick(SRC).make(); return Object.assign({}, q, { q: 'Q3 grammar · ' + q.q }); })];
  const w3B = bank('fr-w3b', [
    Q(1, 'Q3 of the writing paper is…', 'five short grammar tasks (5 marks)', ['a 50-word task', 'a translation', 'a photo description'], 'Usually choosing or writing the correct form of a word to complete a sentence.'),
    Q(2, 'Complete: "Mes parents ___ (être) très gentils."', 'sont', ['est', 'sommes', 'êtes'], 'mes parents = ils → sont.'),
    Q(2, 'Complete: "Nous ___ (aller) au cinéma ce soir."', 'allons', ['vont', 'allez', 'va'], 'nous → allons.'),
    Q(2, 'Complete: "J\'ai une voiture ___ (blanc)."', 'blanche', ['blanc', 'blancs', 'blanches'], 'voiture is feminine singular → blanche (irregular feminine).'),
    Q(3, 'Complete: "Hier, elles ___ (partir) à huit heures."', 'sont parties', ['ont parti', 'sont partis', 'sont parti'], 'partir takes être; elles → feminine plural -es.'),
    Q(3, 'Complete: "Il ne mange pas ___ viande."', 'de', ['la', 'de la', 'du'], 'Negative → de.'),
    Q(3, 'Complete: "Quand j\'étais petit, je ___ (jouer) au parc."', 'jouais', ['jouait', 'ai joué', 'joue'], 'used to → imperfect: je jouais.')
  ]);
  const w3 = topic({ id: 'fr-w3', title: 'Q3 · Grammar Tasks', grade: '2–5', spec: ['P4 Grammar', 'Present tense', 'Adjectives', 'Determiners'], paper: 'W',
    blurb: 'Five quick marks: pick or write the right verb, adjective or article. Everything from Regions 2–4, exam style.',
    cards: [['The task', '5 short sentences · choose the correct word or form · 5 marks'], ['Check 1: who?', 'je / tu / il / nous / vous / ils → the verb ending'], ['Check 2: gender & number', 'masculine / feminine / plural → adjective, article, possessive'], ['Check 3: tense', 'hier → past · demain → future · quand j\'étais petit → imperfect']],
    flash: [['nous + être', 'nous sommes'], ['ils + aller', 'ils vont'], ['elles + partir (perfect)', 'elles sont parties'], ['une maison (blanc)', 'une maison blanche'], ['___ sœur (my)', 'ma sœur'], ['___ hôtel (this)', 'cet hôtel'], ['pas ___ viande', 'pas de viande']],
    gens: w3B.concat(w3G),
    learn: { read: [
      'Q3 of the writing paper has five short grammar tasks — usually completing a sentence with the correct form of a word. 5 marks, about 5 minutes.',
      'Ask three questions every time: Who is the subject (→ verb ending)? What gender and number is the noun (→ adjective, article, possessive)? What time is it about (→ tense)?',
      'This mission mixes questions from all the grammar missions, in exam style. If one type keeps going wrong, go back to that mission.'
    ], tip: 'Read the whole sentence before you choose — a word at the end (hier, demain, -s on a noun) often decides the answer.' } });

  register('f11', [w1, w2, w3]);
})();
