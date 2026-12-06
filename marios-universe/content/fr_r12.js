/* Lumière — Region 12: the Listening and Reading exams.
   Paper 1: Section A questions in English (32 marks) + Section B dictation (8 marks), 35 minutes. Paper 3 Section A (40 marks), 45 minutes.
   Audio uses the device's French voice. Dictation sentences are written for this app from Foundation vocabulary. */
(function () {
  const F = window.FRQ, { Q, bank, gen, txt, mc, self, pick, shuffle, ri, register, topic } = F;

  /* ---------- numbers, times, prices ---------- */
  const U = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
  const TENS = { 20: 'vingt', 30: 'trente', 40: 'quarante', 50: 'cinquante', 60: 'soixante' };
  const num = (n) => { if (n <= 16) return U[n]; if (n < 20) return 'dix-' + U[n - 10]; if (n === 100) return 'cent';
    if (n < 70) { const t = Math.floor(n / 10) * 10, u = n % 10; return TENS[t] + (u === 0 ? '' : u === 1 ? ' et un' : '-' + U[u]); }
    if (n < 80) { const u = n - 60; return 'soixante' + (u === 11 ? ' et onze' : '-' + num(u)); }
    if (n === 80) return 'quatre-vingts'; return 'quatre-vingt-' + num(n - 80); };
  window.FR_NUM = num;
  const near = (n) => Array.from(new Set([n + 10, n - 10, n + 1, n - 1, n + 2, n < 70 ? n + 60 : n - 60, (n % 10) * 10 + Math.floor(n / 10)].filter(x => x > 0 && x <= 100 && x !== n))).slice(0, 6);
  const timeFr = (h, m) => `${num(h).replace(/^un$/, 'une')} heure${h > 1 ? 's' : ''}${m === 0 ? '' : m === 15 ? ' et quart' : m === 30 ? ' et demie' : m === 45 ? ' moins le quart' : ' ' + num(m)}`;
  const timeEn = (h, m) => m === 45 ? `${String(h - 1).padStart(1, '0')}:45` : `${h}:${String(m).padStart(2, '0')}`;
  const lsNumG = [
    gen('fr-ls-num', 1, () => { const n = ri(1, 100); return mc('Listen. Which number?', String(n), shuffle(near(n)).map(String), [`You heard "${num(n)}" = ${n}.`, n >= 70 && n < 80 ? '70–79 = soixante + 10–19.' : n >= 80 ? '80–99 = quatre-vingt(s) + 0–19.' : 'Teens and tens are the usual traps.'], { say: num(n), hide: true }); }),
    gen('fr-ls-time', 2, () => { const h = ri(2, 11), m = pick([0, 15, 30, 45, 10, 20]), fr = `Il est ${timeFr(h, m)}.`, ans = timeEn(h, m);
      const opts = Array.from(new Set([timeEn(h, (m + 30) % 60 || 0), timeEn(h + 1, m), m === 45 ? `${h}:45` : `${h}:${String((m + 15) % 60).padStart(2, '0')}`, `${h}:${String(m === 0 ? 30 : 0).padStart(2, '0')}`])).filter(x => x !== ans);
      return mc('Listen. What time is it?', ans, opts, [`You heard "${fr}"`, 'et quart = :15 · et demie = :30 · moins le quart = quarter to (:45 of the hour before).'], { say: fr, hide: true }); }),
    gen('fr-ls-price', 2, () => { const e = ri(2, 60), c = pick([0, 50]), fr = `Ça coûte ${num(e)} euros${c ? ' cinquante' : ''}.`, ans = `€${e}${c ? '.50' : ''}`;
      return mc('Listen. How much does it cost?', ans, near(e).slice(0, 3).map(x => `€${x}${c ? '.50' : ''}`), [`You heard "${fr}"`], { say: fr, hide: true }); }),
    gen('fr-ls-numtype', 3, () => { const n = ri(17, 99); return txt('Listen and type the number in figures.', [String(n)], [`"${num(n)}" = ${n}.`], { say: num(n), hide: true, marks: 1 }); })
  ];
  const lsNumB = bank('fr-lsn', [
    Q(1, '"soixante-dix" =', '70', ['60', '17', '80'], '60 + 10 = 70.', { say: 'soixante-dix' }),
    Q(1, '"quatre-vingts" =', '80', ['24', '90', '4'], '4 × 20 = 80.', { say: 'quatre-vingts' }),
    Q(2, '"quatre-vingt-dix" =', '90', ['80', '94', '70'], '4 × 20 + 10 = 90.', { say: 'quatre-vingt-dix' }),
    Q(2, '"Il est neuf heures moins le quart." =', '8:45', ['9:15', '9:45', '8:15'], 'moins le quart = quarter TO the hour.', { say: 'Il est neuf heures moins le quart.' }),
    Q(3, 'Which date is "le quatorze juillet"?', '14 July', ['4 July', '14 June', '24 July'], 'juillet = July, juin = June — a classic listening trap.', { say: 'le quatorze juillet' })
  ]);
  const ls1 = topic({ id: 'fr-ls1', title: 'Numbers, Times & Prices', grade: '1–4', spec: ['P1 Listening'], paper: 'L',
    blurb: 'Listening questions love numbers: ages, times, prices, dates. 70–99 are the trickiest — practise them by ear.',
    cards: [['1–20', 'un deux trois quatre cinq six sept huit neuf dix', 'onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf vingt'], ['Tens', 'vingt 20 · trente 30 · quarante 40 · cinquante 50 · soixante 60', 'cent 100 · mille 1000'],
      ['70–99', 'soixante-dix 70 · soixante et onze 71', 'quatre-vingts 80 · quatre-vingt-dix 90'], ['Times', 'Il est trois heures · et quart (:15) · et demie (:30)', 'moins le quart (quarter to) · midi · minuit'], ['Traps', 'juin / juillet · seize / six · deux / douze']],
    flash: [['70', 'soixante-dix'], ['71', 'soixante et onze'], ['80', 'quatre-vingts'], ['90', 'quatre-vingt-dix'], ['quarter past', 'et quart'], ['half past', 'et demie'], ['quarter to', 'moins le quart'], ['midday / midnight', 'midi / minuit'], ['June / July', 'juin / juillet'], ['how much?', 'combien ?']],
    gens: lsNumB.concat(lsNumG),
    learn: { read: [
      'Numbers turn up all over Paper 1: ages, prices, times, dates, quantities. Most are easy — until 70. French counts 70 as 60 + 10 (soixante-dix) and 80 as 4 × 20 (quatre-vingts).',
      'Times: Il est trois heures (3:00), et quart (:15), et demie (:30), moins le quart (quarter to). Watch out: neuf heures moins le quart = 8:45.',
      'Classic traps: six/seize/dix, deux/douze, juin/juillet. In the exam you hear each extract twice — use the second listen to check numbers.'
    ], tip: 'Write numbers in figures as you hear them. You can always tidy up in the 2 minutes at the end.' } });

  /* ---------- listening skills ---------- */
  const lsB = bank('fr-ls', [
    Q(1, 'Paper 1 at Foundation lasts…', '35 minutes (plus 5 minutes reading the paper first)', ['1 hour', '20 minutes', '45 minutes with no reading time'], 'You get 5 minutes to read the questions first and 2 minutes at the end to check.'),
    Q(1, 'In the 5 minutes\' reading time you should…', 'read every question and predict the words you might hear', ['start writing answers', 'close your eyes', 'read only the first question'], 'If a question asks "what time…", get ready for heures; "what job…", think médecin, professeur…'),
    Q(2, 'Listening questions are answered in…', 'English (or by ticking/choosing)', ['French', 'either language', 'full sentences only'], 'Section A: questions in English, answer in English or non-verbally. Answers can be short.'),
    Q(2, 'What is a "distractor"?', 'Something mentioned in the recording that is NOT the answer', ['A noisy background', 'A word not on the list', 'The second time the recording plays'], 'Speakers mention several things; listen for the one that answers the question — often after mais, or with a negative.'),
    Q(2, 'Listen: "Je voulais aller au cinéma, mais finalement je suis resté à la maison." Where did they go?', 'nowhere — they stayed at home', ['the cinema', 'a friend\'s house', 'the park'], ['voulais = wanted (not did). mais + finalement brings the real answer: je suis resté à la maison.', 'finalement (finally) is easy to guess from English.'], { say: "Je voulais aller au cinéma, mais finalement je suis resté à la maison.", hide: true }),
    Q(3, 'Listen: "Mon frère n\'aime pas le sport, il préfère lire." What does the brother prefer?', 'reading', ['sport', 'music', 'TV'], 'n\'aime pas le sport = doesn\'t like sport (distractor). il préfère lire = reading.', { say: "Mon frère n'aime pas le sport, il préfère lire.", hide: true }),
    Q(3, 'Listen: "Avant, j\'habitais à Paris. Maintenant, j\'habite à Lyon." Where does the speaker live now?', 'Lyon', ['Paris', 'both', 'neither'], 'avant + imperfect = before. maintenant + present = now.', { say: "Avant, j'habitais à Paris. Maintenant, j'habite à Lyon.", hide: true }),
    Q(3, 'Listen: "La piscine est fermée le lundi." When is the pool closed?', 'on Mondays', ['on Sundays', 'every day', 'on Tuesdays'], 'fermée = closed (fermer is on the list). le lundi = on Mondays.', { say: 'La piscine est fermée le lundi.', hide: true })
  ]);
  const ls2 = topic({ id: 'fr-ls2', title: 'Listening Skills', grade: '1–5', spec: ['P1 Listening', 'Negatives'], paper: 'L',
    blurb: 'Predict, listen for the key word, beat the distractor. How to collect the 32 marks in Section A.',
    cards: [['The paper', '35 minutes · 40 marks · Section A 32 + dictation 8', '5 min reading before · each extract twice · 2 min checking'], ['Before', 'Read every question · underline the key word (when? who? why?)', 'Predict French words you might hear'],
      ['During', 'Distractors: speakers mention wrong answers first', 'Listen after mais, but watch ne … pas / jamais'], ['Tense = time', 'avant / je voulais = not now · maintenant = now · je vais = future'], ['Answer', 'In English · short · one answer only — no lists']],
    flash: [['avant', 'before'], ['maintenant', 'now'], ['mais', 'but (the real answer often follows)'], ['ne … jamais', 'never'], ['finalement', 'finally'], ['je voulais', 'I wanted (but maybe didn\'t)'], ['fermé', 'closed'], ['ouvert', 'open']],
    gens: lsB.concat([gen('fr-ls-pn', 1, () => { const items = [["C'est génial !", 'positive'], ["C'est nul.", 'negative'], ["C'est intéressant mais un peu cher.", 'positive and negative'], ["Je n'aime pas ça, c'est ennuyeux.", 'negative'], ["J'adore ça, c'est super !", 'positive'], ["C'est facile, mais c'est un peu ennuyeux.", 'positive and negative'], ["Ce n'est pas mal.", 'positive']];
      const it = pick(items); return mc('Listen. Is the opinion positive, negative, or positive and negative?', it[1], ['positive', 'negative', 'positive and negative'].filter(x => x !== it[1]), [`You heard: "${it[0]}"`, it[0] === "Ce n'est pas mal." ? 'pas mal = not bad → positive!' : 'Listen for mais — it often brings the other side.'], { say: it[0], hide: true, three: true }); })]),
    learn: { read: [
      'Paper 1 Section A (32 marks) has questions in English about short French recordings. You answer in English or by choosing. Each extract plays twice.',
      'Use the 5 minutes\' reading time well: read every question, underline the key word (when, who, why, how much) and predict French words you might hear.',
      'Most wrong answers come from distractors. Speakers often mention something, then change it: "Je voulais aller au cinéma, mais…". Listen past mais, and catch every negative.'
    ], tip: 'Never leave a blank — a sensible guess can score. Never give two answers hoping one is right: that scores zero.' } });

  /* ---------- dictation ---------- */
  const DICT = ["J'ai un chien.", 'Elle est très gentille.', 'Nous allons au cinéma.', 'Il fait beau aujourd\'hui.', 'Mon père travaille dans un bureau.', "J'aime jouer au foot.", 'Ma sœur a douze ans.', 'Je mange des légumes.', 'Ils sont contents.',
    'Le samedi, je vais à la piscine.', "Hier, j'ai vu un film.", 'Elle est allée à la plage.', 'Je voudrais un café.', 'Mes amis sont sympas.', "C'est une belle maison.", 'Nous habitons à la campagne.', 'Il pleut souvent en hiver.', 'Je joue de la guitare.',
    'Le train part à huit heures.', 'Mon collège est grand.', "Je n'aime pas les maths.", 'On regarde la télé le soir.', 'Ma mère est médecin.', 'Je bois de l\'eau.', 'Ils ont deux enfants.', 'Il y a beaucoup de voitures.', 'Je vais aller en France.',
    "Elle s'appelle Chloé.", 'Les vacances sont super.', 'Tu veux sortir ce soir ?', 'Je me lève à sept heures.', 'Nous sommes partis tôt.', 'Le gâteau est bon.', 'Il porte un pantalon noir.', 'Je fais du vélo le dimanche.', 'Mon frère est paresseux.'];
  const dictG = [gen('fr-dict-s1', 2, () => { const s = pick(DICT.filter(x => x.split(' ').length <= 5)); return txt('Dictation: listen and write the sentence in French.', [s], [`"${s}"`, 'Check: capital letter, silent endings (-s, -t, -ent), accents, apostrophes.'], { say: s, hide: true, marks: 2 }); }),
    gen('fr-dict-s2', 3, () => { const s = pick(DICT.filter(x => x.split(' ').length > 5)); return txt('Dictation: listen and write the sentence in French. Use Slow if you need it.', [s], [`"${s}"`, 'Grammar decides the silent letters: plural -s, ils … -ent, être + agreement.'], { say: s, hide: true, marks: 2 }); }),
    gen('fr-dict-w', 1, () => { const s = pick(DICT), w = pick(s.replace(/[.?!]/g, '').split(' ').filter(x => x.length > 3)); const ds = shuffle(DICT.flatMap(x => x.replace(/[.?!]/g, '').split(' ')).filter(x => x.length > 3 && x.toLowerCase() !== w.toLowerCase())).filter((x, i, a) => a.indexOf(x) === i).slice(0, 3);
      return mc('Listen. Which word did you hear?', w, ds, [`You heard "${w}".`], { say: w, hide: true }); })];
  const dictB = bank('fr-dictb', [
    Q(1, 'Dictation (Section B) is worth…', '8 marks at Foundation', ['2 marks', '20 marks', '40 marks'], 'You write down short French sentences. Each is played several times.'),
    Q(2, 'Dictation can include a few words that are NOT on the vocabulary list. How do you spell them?', 'Use the sound-spelling rules (Region 1)', ['Leave a gap', 'Write them in English', 'Spell them like English words'], 'That is exactly why AQA tests the SSCs. A sensible French spelling usually earns the mark.'),
    Q(2, 'You hear "eel-zon-tun-shyan". You write…', 'Ils ont un chien.', ['Il sont un chien.', 'Ils on un chien.', 'Ils sont un chien.'], 's-liaison: ils ont → "eel-zon". ont (have) vs sont (are) — the z-sound tells you it is ont.', { say: 'Ils ont un chien.' }),
    Q(3, 'You hear "elle-ay-ta-lay" (she went). Correct spelling:', 'Elle est allée.', ['Elle et allé.', 'Elle est aller.', 'Elle est allé.'], 'est (is) not et (and) · allée: être + feminine agreement. Both "allé" and "allée" sound the same — grammar decides.', { say: 'Elle est allée.' })
  ]);
  const dict = topic({ id: 'fr-dict', title: 'Dictation (Paper 1 Section B)', grade: '2–5', spec: ['P1 Dictation', 'SSC sounds'], paper: 'L',
    blurb: 'Hear French, write French. 8 marks for spelling what you hear — using sounds AND grammar.',
    cards: [['The task', 'Short sentences read aloud · write them in French · 8 marks', 'A few words may be off the list — spell them by sound'], ['Method', '1st listen: just listen · 2nd: write · then: check'],
      ['Grammar check', 'plural nouns -s · ils/elles verbs -ent · être + agreement', 'est (is) vs et (and) · a (has) vs à (to) · ont vs sont'], ['Sound check', 'u vs ou · é/-er/-ez · nasals · silent endings'], ['Finish', 'Capital letter · full stop · accents · apostrophes']],
    flash: [['est vs et', 'is vs and (same sound)'], ['a vs à', 'has vs to/at'], ['ont vs sont', 'have vs are'], ['ils regardent', '-ent silent'], ['elle est allée', 'agreement you can\'t hear'], ['é / -er / -ez', 'all "ay" — grammar decides']],
    gens: dictB.concat(dictG),
    learn: { read: [
      'Section B of Paper 1 is a dictation: you hear short French sentences and write them down. It is worth 8 marks at Foundation, and it tests the sound-spelling rules from Region 1.',
      'Use two tools together. Sound: how do these letters sound? Grammar: what must the word be? You can\'t hear the -ent in "ils regardent" or the -e in "elle est allée" — grammar tells you to write them.',
      'Classic pairs that sound the same: est/et, a/à, ont/sont (listen for the z of "ils ont"), parlé/parler/parlez. Here, every sentence is read by your device\'s French voice — use Slow, then check the colour-coded feedback.'
    ], tip: 'Accents count in dictation. In this app a missing accent still counts as right — but the feedback shows you where it goes. Fix it every time.' } });

  /* ---------- reading skills ---------- */
  const RD = (l, title, text, q, a, w, e) => Q(l, q, a, w, e, { text, textTitle: title, textFrom: 0 });
  const r1 = "Salut ! Je m'appelle Karim et j'habite au Sénégal. Le matin, je vais au collège à pied avec mes copains. Après les cours, j'aide mon oncle dans son magasin. Le week-end, je joue au foot sur la plage. Plus tard, je voudrais être journaliste.";
  const r2 = "Le festival de musique commence vendredi à dix-huit heures. Les billets coûtent vingt euros pour les adultes et dix euros pour les jeunes. Il est interdit de fumer. Le parking est gratuit. Pour plus d'informations, visitez notre site.";
  const rdB = bank('fr-rd', [
    RD(1, 'Karim', r1, 'How does Karim get to school?', 'on foot', ['by bus', 'by bike', 'by car'], 'à pied = on foot.'),
    RD(1, 'Karim', r1, 'What does Karim do after lessons?', 'helps his uncle in his shop', ['plays football', 'does his homework', 'goes to the beach'], 'Après les cours, j\'aide mon oncle dans son magasin.'),
    RD(2, 'Karim', r1, 'What job would Karim like?', 'journalist', ['shopkeeper', 'footballer', 'teacher'], 'journaliste = journalist. The shop and football are distractors.'),
    RD(2, 'Festival poster', r2, 'How much is a ticket for a young person?', '€10', ['€20', '€18', 'free'], 'dix euros pour les jeunes. Free (gratuit) is the parking.'),
    RD(2, 'Festival poster', r2, 'What is NOT allowed at the festival?', 'smoking', ['parking', 'young people', 'buying tickets'], 'Il est interdit de fumer = smoking is forbidden.'),
    RD(3, 'Festival poster', r2, 'When does the festival start?', 'Friday at 6 p.m.', ['Friday at 8 p.m.', 'Saturday at 6 p.m.', 'Friday at 6 a.m.'], 'vendredi à dix-huit heures = Friday at 18:00 = 6 p.m.'),
    Q(2, 'Paper 3 tests "inferring meaning" of a word. "La boulangerie est fermée, alors je ne peux pas acheter de pain." What is a boulangerie?', 'a bakery', ['a bank', 'a library', 'a butcher\'s'], 'Context: a shop where you buy bread (pain). (boulangerie IS on the list — but the skill is using context.)'),
    Q(3, 'Infer: "Mon grand-père a quatre-vingt-dix ans. Il est très âgé." What does "âgé" mean?', 'old', ['tired', 'kind', 'ill'], 'Context: 90 years old → old. âgé is related to âge (age), which is on the list.'),
    Q(3, 'True or false? "Je ne suis jamais allé à l\'étranger." The writer has been abroad.', 'False — "jamais" = never', ['True', 'Not stated', 'True, once'], 'ne … jamais + perfect = have never…'),
    Q(1, 'Paper 3 at Foundation: how long and how many marks?', '45 minutes · 50 marks (40 reading + 10 translation)', ['1 hour · 60 marks', '30 minutes · 40 marks', '45 minutes · 40 marks, no translation'], 'Section A 40 marks (questions in English), Section B translation into English (10 marks).')
  ]);
  const rd = topic({ id: 'fr-rd', title: 'Reading Skills', grade: '1–5', spec: ['P3 Reading'], paper: 'R',
    blurb: 'Paper 3 Section A: find the detail, dodge the distractor, and guess unknown words from context.',
    cards: [['The paper', '45 minutes · 50 marks · Section A 40 + translation 10', 'Questions in English · answer in English or by choosing'], ['Method', 'Read the question first · find the key word · scan the text for it', 'Then read that sentence closely'],
      ['Inference', 'Unknown word? Look at the words around it', 'Is it like an English word? Like a French word you know?'], ['Traps', 'negatives (ne … jamais) · tenses (avant / maintenant)', 'numbers & times · two similar details close together']],
    flash: [['interdit', 'forbidden'], ['gratuit', 'free (no cost)'], ['à pied', 'on foot'], ['après les cours', 'after lessons'], ['plus tard', 'later'], ['dix-huit heures', '6 p.m.'], ['ne … jamais allé', 'never been']],
    gens: rdB.concat([gen('fr-rd-v', 2, () => { const g = pick(window.MU_CONTENT.french.regions.slice(4, 7).flatMap(r => r.topics).flatMap(t => t.gens).filter(x => /-mean$/.test(x.id))); return g.make(); })]),
    learn: { read: [
      'Paper 3 Section A (40 marks) has short French texts with questions in English. Read the question first, find its key word, then scan the text for the matching French.',
      'There is a task where you work out a word you may not know from context. Use the words around it, its look (like an English word?) and its family (âgé → âge).',
      'Distractors work like in listening: two details close together, a negative, or a change of time (avant… maintenant…). Read the whole sentence before you answer.'
    ], tip: 'Timing: about 45 seconds per mark, and save 10 minutes for the translation (Section B).' } });

  register('f12', [ls1, ls2, dict, rd]);
})();
