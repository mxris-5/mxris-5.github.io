/* Lumière — Region 9: Translation. Paper 3 Section B (French → English, 35+ words, 10 marks) and Paper 4 Q4 (English → French, 35+ words, 10 marks).
   Passages are written for this app in the style of the AQA sample papers. */
(function () {
  const F = window.FRQ, { Q, bank, gen, txt, self, mc, pick, shuffle, register, topic, conj, perfect, imperfect, future } = F;
  const PHR = window.FR_PHR, UNIQ = PHR.filter(p => p[2] !== p[4]), { EN_P } = window.FR_EN;
  const cap = (x) => x[0].toUpperCase() + x.slice(1);
  const G = { je: 'm', il: 'm', elle: 'f', ils: 'mp', elles: 'fp' };
  const fr = (ph, s, k) => cap(k === 0 ? conj(ph[0], s) : k === 1 ? perfect(ph[0], s, G[s]) : k === 2 ? imperfect(ph[0], s) : future(ph[0], s)) + ' ' + ph[1] + '.';
  const en = (ph, s, k) => { const S = EN_P[s], third = s === 'il' || s === 'elle';
    return cap(k === 0 ? `${S} ${third ? ph[3] : ph[2]}` : k === 1 ? `${S} ${ph[4]}` : k === 2 ? `${S} used to ${ph[2]}` : `${S} ${s === 'je' ? 'am' : third ? 'is' : 'are'} going to ${ph[2]}`) + '.'; };
  // Accept common equivalent wordings in typed French
  const variants = (x) => Array.from(new Set([x, x.replace('au foot', 'au football'), x.replace('la télé', 'la télévision'), x.replace(/\.$/, '')]));

  /* ---------- 1 · French → English ---------- */
  const PAS1 = [
    ['Le week-end', "Le samedi, je travaille dans un café en ville. Le travail est difficile mais mes collègues sont sympas. Le dimanche, je reste à la maison avec ma famille. Hier, nous avons mangé au restaurant et c'était super.",
      'On Saturdays, I work in a café in town. The work is difficult but my colleagues are nice. On Sundays, I stay at home with my family. Yesterday, we ate at the restaurant and it was great.',
      ['Le samedi = On Saturdays (every week), not "the Saturday"', 'collègues = colleagues; sympas = nice / friendly', 'je reste = I stay (NOT "I rest")', 'nous avons mangé = we ate (perfect)', "c'était = it was"]],
    ['Ma ville', "J'habite dans un petit village à la campagne depuis cinq ans. Il n'y a pas beaucoup de magasins, mais il y a un grand parc. À l'avenir, je voudrais habiter à Paris parce que c'est une ville historique.",
      'I have lived in a small village in the countryside for five years. There are not many shops, but there is a big park. In the future, I would like to live in Paris because it is a historic city.',
      ['habite … depuis cinq ans = have lived … for five years', "il n'y a pas beaucoup de = there are not many", 'je voudrais = I would like', 'historique = historic']],
    ['Le collège', "Mon collège est assez moderne. J'aime surtout l'informatique parce que c'est utile. Par contre, je trouve l'histoire difficile. L'année dernière, j'ai fait un stage dans un bureau, mais je voudrais être médecin.",
      'My school is quite modern. I especially like computing because it is useful. On the other hand, I find history difficult. Last year, I did work experience in an office, but I would like to be a doctor.',
      ['collège = (secondary) school — false friend', 'surtout = especially', 'par contre = on the other hand', 'un stage = work experience', 'être médecin = to be a doctor']],
    ['La santé', "Pour être en forme, je fais du vélo trois fois par semaine. Avant, je mangeais beaucoup de frites, mais maintenant je mange plus de légumes. Mon père fume encore et je pense que c'est dangereux.",
      'To be fit, I ride my bike three times a week. Before, I used to eat a lot of chips, but now I eat more vegetables. My father still smokes and I think that it is dangerous.',
      ['pour être en forme = to be fit / to stay healthy', 'trois fois par semaine = three times a week', 'je mangeais = I used to eat (imperfect)', 'encore = still (here)', 'je pense que = I think that']],
    ['Une fête', "Chaque année, nous célébrons Noël chez ma tante. On mange un grand repas et les enfants reçoivent des cadeaux. L'année prochaine, nous allons passer les fêtes à la montagne. Je suis très content !",
      'Every year, we celebrate Christmas at my aunt\'s house. We eat a big meal and the children receive presents. Next year, we are going to spend the holidays in the mountains. I am very happy!',
      ['chez ma tante = at my aunt\'s (house)', 'on = we (informal)', 'reçoivent = receive', 'nous allons passer = we are going to spend (near future)', 'content = happy / pleased']]
  ];
  const tr1B = bank('fr-tr1b', [
    Q(1, 'False friend: "Je reste à la maison" means…', 'I stay at home', ['I rest at home', 'I rent a house', 'I return home'], 'rester = to stay, never "to rest".'),
    Q(1, 'False friend: "le collège" means…', 'secondary school', ['college / university', 'a colleague', 'a sixth form'], 'collège = secondary school (11–15). lycée = sixth form/college.'),
    Q(1, 'False friend: "une journée" means…', 'a day', ['a journey', 'a newspaper', 'a journal'], 'la journée = the day (all day long). A journey = un voyage.'),
    Q(2, 'False friend: "actuel" means…', 'current, present-day', ['actual, real', 'active', 'accurate'], 'actuel = current. "In fact / actually" = en fait (not on the list).'),
    Q(2, 'False friend: "car" (in a sentence) means…', 'because', ['car', 'coach', 'carry'], 'car = because / for. A car = une voiture.'),
    Q(2, 'False friend: "la lecture" means…', 'reading', ['a lecture', 'a lesson', 'a letter'], 'la lecture = reading. A lecture = un cours.'),
    Q(2, '"Le lundi, je vais à la piscine." Best English:', 'On Mondays, I go to the swimming pool.', ['The Monday, I go to the swimming pool.', 'Monday, I am going to the pool.', 'On Monday, I went to the pool.'], 'le + day = every week ("On Mondays").'),
    Q(3, '"J\'apprends le français depuis trois ans." Best English:', 'I have been learning French for three years.', ['I learn French since three years.', 'I learned French three years ago.', 'I am learning French for three years.'], 'depuis + present = have been …ing for. Translate the MEANING, not word for word.'),
    Q(3, '"Il y a deux ans, je suis allé en France." Best English:', 'Two years ago, I went to France.', ['There are two years, I went to France.', 'For two years, I have gone to France.', 'Two years, I am going to France.'], 'il y a + time (with a past tense) = ago.'),
    Q(3, 'In the translation, a missing small word (like "very" or "often")…', 'loses a mark — every word counts', ['doesn\'t matter', 'gains a mark', 'is only important in Higher'], 'The mark scheme splits the passage into sections; each needs full meaning. Check every adverb, negative and tense.')
  ].concat(PAS1.map(p => Q(3, `Translate into English (Paper 3 Section B): "${p[0]}"`, p[2], p[3], 'Compare with the model, section by section. Tenses, negatives and small words are where marks go.', { kind: 'self', text: p[1], textTitle: p[0] + ' · written for this app', textFrom: 0 }))));
  const tr1G = [
    gen('fr-tr1-tense', 1, () => { const ph = pick(UNIQ), s = pick(['je', 'il', 'elle']), k = pick([0, 1, 2, 3]), f = fr(ph, s, k);
      return mc(`Translate: "${f}"`, en(ph, s, k), [0, 1, 2, 3].filter(x => x !== k).map(x => en(ph, s, x)), [`The tense decides the English: ${['present', 'perfect (did / have done)', 'imperfect (used to / was …ing)', 'near future (going to)'][k]}.`], { say: f }); }),
    gen('fr-tr1-who', 2, () => { const ph = pick(UNIQ), s = pick(['je', 'il', 'elle', 'ils', 'elles']), k = pick([0, 1, 3]), f = fr(ph, s, k), others = ['je', 'il', 'elle', 'ils'].filter(x => EN_P[x] !== EN_P[s]);
      return mc(`Translate: "${f}"`, en(ph, s, k), others.slice(0, 3).map(x => en(ph, x, k)), ['Check WHO: je = I, il = he, elle = she, ils/elles = they.']); })
  ];
  const tr1 = topic({ id: 'fr-tr1', title: 'Translation: French → English', grade: '2–5', spec: ['P3 Translation'], paper: 'R',
    blurb: 'Paper 3 Section B: at least 35 words of French into natural English. Ten marks for getting every detail.',
    cards: [['The task', '35+ words of French, 10 marks, Paper 3 (Reading)', 'Marked section by section — each needs full meaning'], ['Method', '1 · Read the whole thing first', '2 · Find the verbs: who + which tense', '3 · Translate meaning, then make it sound like English'],
      ['Tenses', 'je joue = I play / I am playing · j\'ai joué = I played', 'je jouais = I used to play · je vais jouer = I am going to play'], ['False friends', 'rester = stay · collège = school · journée = day', 'car = because · lecture = reading · actuel = current'], ['Traps', 'le samedi = on Saturdays · depuis = for/since', 'il y a + time = ago · ne … jamais = never']],
    flash: [['rester', 'to stay'], ['le collège', 'secondary school'], ['la journée', 'the day'], ['car (conj.)', 'because'], ['la lecture', 'reading'], ['actuel', 'current'], ['depuis + present', 'have been …ing for'], ['il y a deux ans', 'two years ago'], ['le samedi', 'on Saturdays'], ['surtout', 'especially'], ['encore', 'still / again']],
    gens: tr1B.concat(tr1G),
    learn: { read: [
      'In Paper 3 Section B you translate a short French passage (at least 35 words) into English. It is worth 10 marks — a fifth of the paper — and it is marked in sections: each section needs its full meaning.',
      'Work verb by verb: who is doing it (je, il, nous…) and which tense (present, perfect, imperfect, near future). Then write English that sounds natural: "Le samedi" is "On Saturdays", not "The Saturday".',
      'Watch false friends (rester = stay, collège = school, journée = day, car = because) and small words that carry marks: très, souvent, ne … pas, aussi, encore.'
    ], ex: ['Translate: "Hier, je suis resté à la maison parce qu\'il pleuvait."', ['Hier = Yesterday. je suis resté = I stayed (rester = stay!).', 'parce qu\'il pleuvait = because it was raining (imperfect = was …ing).'], 'Yesterday, I stayed at home because it was raining.'],
    tip: 'Never leave a gap. A sensible guess from context can still earn the mark for that section.' } });

  /* ---------- 2 · English → French ---------- */
  const PAS2 = [
    ['Paper 4 Q4 · Ma famille', 'I live with my mother and my sister. My sister is very funny. Yesterday, we went to the cinema. Next weekend, I am going to play football with my friends.',
      "J'habite avec ma mère et ma sœur. Ma sœur est très drôle. Hier, nous sommes allés au cinéma. Le week-end prochain, je vais jouer au foot avec mes amis.",
      ["J'habite avec (live with)", 'ma mère / ma sœur (feminine → ma)', 'très drôle', 'nous sommes allés (être verb + agreement)', 'Le week-end prochain + je vais jouer']],
    ['Paper 4 Q4 · Le collège', 'I like my school because the teachers are nice. I do not like the uniform. Last year, I visited France with my class. In the future, I would like to be a teacher.',
      "J'aime mon collège parce que les professeurs sont sympas. Je n'aime pas l'uniforme. L'année dernière, j'ai visité la France avec ma classe. À l'avenir, je voudrais être professeur.",
      ['collège (school) — mon', 'parce que + sympas (plural)', "Je n'aime pas l'uniforme", "L'année dernière, j'ai visité", 'je voudrais être professeur (no article)']],
    ['Paper 4 Q4 · La santé', 'I often eat fruit and vegetables. I never drink alcohol because it is bad for your health. Last week, I went swimming. Tomorrow, I am going to go to bed early.',
      "Je mange souvent des fruits et des légumes. Je ne bois jamais d'alcool parce que c'est mauvais pour la santé. La semaine dernière, j'ai fait de la natation. Demain, je vais me coucher tôt.",
      ['souvent after the verb', 'des fruits et des légumes', "ne … jamais d'alcool (de after negative)", "c'est mauvais pour la santé", "j'ai fait de la natation", 'je vais me coucher tôt (reflexive in the future)']],
    ['Paper 4 Q4 · Les vacances', 'Normally, we go to the seaside. Last summer, we stayed in a hotel in Belgium. It was great. Next year, I would like to go to Canada by plane.',
      "Normalement, nous allons au bord de la mer. L'été dernier, nous sommes restés dans un hôtel en Belgique. C'était génial. L'année prochaine, je voudrais aller au Canada en avion.",
      ['nous allons (present)', "L'été dernier + nous sommes restés (être)", 'en Belgique (feminine country)', "C'était génial", 'au Canada (masculine) · en avion']]
  ];
  const tr2B = bank('fr-tr2b', [
    Q(1, '"I play the guitar" =', 'Je joue de la guitare.', ['Je joue la guitare.', 'Je joue à la guitare.', 'Je fais la guitare.'], 'jouer de + instrument.'),
    Q(1, '"My brother is 14" =', 'Mon frère a quatorze ans.', ['Mon frère est quatorze ans.', 'Mon frère a quatorze.', 'Mon frère est quatorze.'], 'Age with avoir.'),
    Q(2, '"She doesn\'t have any pets" =', "Elle n'a pas d'animaux.", ["Elle n'a pas des animaux.", "Elle ne a pas d'animaux.", "Elle n'a pas les animaux."], 'ne … pas + de/d\'. animal → animaux.'),
    Q(2, '"We went to the beach" =', 'Nous sommes allés à la plage.', ['Nous avons allé à la plage.', 'Nous allons à la plage.', 'Nous sommes allé au plage.'], 'aller → être + agreement. la plage → à la plage.'),
    Q(2, '"It\'s cold and it\'s raining" =', 'Il fait froid et il pleut.', ['Il est froid et il pleut.', 'Il fait froid et il pleuve.', "C'est froid et c'est pleut."], 'Weather: il fait + adjective; il pleut.'),
    Q(3, '"I would like to work abroad" =', "Je voudrais travailler à l'étranger.", ["Je voudrais travaille à l'étranger.", "Je veux travaillé à l'étranger.", "Je voudrais travailler en étranger."], "je voudrais + infinitive; à l'étranger = abroad."),
    Q(3, 'Before you hand in a translation into French, check…', 'verb endings, genders, agreements, accents and tenses', ['only the spelling of long words', 'that it has more than 35 words', 'that it sounds like English'], 'The mark scheme rewards accurate grammar. A quick check of verbs and agreements gains marks.')
  ].concat(PAS2.map(p => Q(3, `Translate into French: "${p[1]}"`, p[2], p[3], 'Tick off each key point. Every tense, gender and agreement is a mark.', { kind: 'self' }))));
  const tr2G = [
    gen('fr-tr2-pick', 1, () => { const ph = pick(UNIQ), s = pick(['je', 'il', 'elle']), k = pick([0, 1, 3]), ans = fr(ph, s, k);
      return mc(`Translate into French: "${en(ph, s, k)}"`, ans, [0, 1, 2, 3].filter(x => x !== k).map(x => fr(ph, s, x)), [`${['Present', 'Perfect', 'Imperfect', 'Near future'][k]}: ${ans}`]); }),
    gen('fr-tr2-type', 3, () => { const ph = pick(UNIQ), s = pick(['je', 'il', 'elle']), k = pick([0, 1, 3]), ans = fr(ph, s, k), alt = s === 'je' && k === 1 ? variants(cap(perfect(ph[0], s, 'f')) + ' ' + ph[1] + '.') : [];
      return txt(`Translate into French: "${en(ph, s, k)}"`, variants(ans).concat(alt), [`Model: ${ans}`, k === 1 ? 'Perfect: avoir/être + past participle.' : k === 3 ? 'Near future: aller + infinitive.' : 'Present tense.'], { marks: 2 }); })
  ];
  const tr2 = topic({ id: 'fr-tr2', title: 'Translation: English → French', grade: '2–5', spec: ['P4 Translation'], paper: 'W',
    blurb: 'Paper 4 Q4: at least 35 words into French. Built from sentences you already know — verbs, genders and tenses.',
    cards: [['The task', 'Short English sentences, 35+ words total, 10 marks', 'Usually one or two in the past and one in the future'], ['Method', '1 · Underline the verbs: who + tense', '2 · Write the verb first, then the rest', '3 · Check genders, agreements, accents'],
      ['Traps', 'age: avoir · weather: il fait · "some": du/de la/des', 'negative: pas de · jobs: no article · go: être in the perfect'], ['Don\'t', 'translate word for word ("the Saturday")', 'invent words — use the ones you know']],
    flash: [['I am 15', "j'ai quinze ans"], ['it is cold (weather)', 'il fait froid'], ['I play the piano', 'je joue du piano'], ["I don't have any", "je n'ai pas de"], ['I went', 'je suis allé(e)'], ['I would like to', 'je voudrais'], ['abroad', "à l'étranger"], ['by plane', 'en avion'], ['to Canada', 'au Canada'], ['in Belgium', 'en Belgique']],
    gens: tr2B.concat(tr2G),
    learn: { read: [
      'Paper 4 Question 4 gives you short English sentences — at least 35 words in total — to put into French. The language is chosen from the Foundation list and grammar, so everything is something you have practised.',
      'Find the verbs first and decide the tense: present (I play), perfect (I played/went), near future (I am going to…) or je voudrais (I would like). Then build the sentence round each verb.',
      'Most marks are lost on the same things: age (avoir), weather (il fait), genders (le/la, mon/ma), agreement after être (elle est allée), de after negatives, and accents. Check those five things before you finish.'
    ], ex: ['Translate: "My sister went to France last year."', ['My sister = ma sœur (feminine).', 'went = aller → être → est allée (agrees with sœur).', 'to France = en France. last year = l\'année dernière.'], "Ma sœur est allée en France l'année dernière."],
    tip: 'If you don\'t know a word, rephrase with words you do know. A simpler correct sentence beats a clever wrong one.' } });

  register('f9', [tr1, tr2]);
})();
