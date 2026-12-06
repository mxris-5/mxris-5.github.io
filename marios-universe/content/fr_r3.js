/* Lumière — Region 3: Core Grammar II (the present). The big four irregulars, regular verbs and the seven verb clusters,
   modal verbs and je voudrais, negatives, questions, reflexives and the imperative (AQA 8652 Foundation 3.2.1.2). */
(function () {
  const F = window.FRQ, { Q, bank, gen, txt, mc, pick, shuffle, register, topic, conj, present, verbDrill, SUBJ, P6, IRR, subj } = F;

  /* ---------- a shared bank of verb phrases with their English (used for tenses and translation) ---------- */
  // [infinitive, complement, English: base, he/she form, past, -ing form]
  const PHR = [
    ['jouer', 'au foot', 'play football', 'plays football', 'played football', 'playing football'],
    ['regarder', 'la télé', 'watch TV', 'watches TV', 'watched TV', 'watching TV'],
    ['écouter', 'de la musique', 'listen to music', 'listens to music', 'listened to music', 'listening to music'],
    ['manger', 'des frites', 'eat chips', 'eats chips', 'ate chips', 'eating chips'],
    ['aller', 'au cinéma', 'go to the cinema', 'goes to the cinema', 'went to the cinema', 'going to the cinema'],
    ['faire', 'du vélo', 'ride a bike', 'rides a bike', 'rode a bike', 'riding a bike'],
    ['faire', 'du sport', 'do sport', 'does sport', 'did sport', 'doing sport'],
    ['lire', 'un livre', 'read a book', 'reads a book', 'read a book', 'reading a book'],
    ['boire', 'du thé', 'drink tea', 'drinks tea', 'drank tea', 'drinking tea'],
    ['partir', 'en vacances', 'go on holiday', 'goes on holiday', 'went on holiday', 'going on holiday'],
    ['rester', 'à la maison', 'stay at home', 'stays at home', 'stayed at home', 'staying at home'],
    ['prendre', 'le bus', 'take the bus', 'takes the bus', 'took the bus', 'taking the bus'],
    ['visiter', 'un musée', 'visit a museum', 'visits a museum', 'visited a museum', 'visiting a museum'],
    ['voir', 'un film', 'see a film', 'sees a film', 'saw a film', 'seeing a film'],
    ['travailler', 'dans un magasin', 'work in a shop', 'works in a shop', 'worked in a shop', 'working in a shop'],
    ['acheter', 'un cadeau', 'buy a present', 'buys a present', 'bought a present', 'buying a present'],
    ['sortir', 'avec des amis', 'go out with friends', 'goes out with friends', 'went out with friends', 'going out with friends'],
    ['arriver', 'à la gare', 'arrive at the station', 'arrives at the station', 'arrived at the station', 'arriving at the station'],
    ['choisir', 'un cadeau', 'choose a present', 'chooses a present', 'chose a present', 'choosing a present'],
    ['écrire', 'un message', 'write a message', 'writes a message', 'wrote a message', 'writing a message'],
    ['aider', 'mes parents', 'help my parents', 'helps my parents', 'helped my parents', 'helping my parents'],
    ['venir', 'chez moi', 'come to my house', 'comes to my house', 'came to my house', 'coming to my house'],
    ['vendre', 'des vêtements', 'sell clothes', 'sells clothes', 'sold clothes', 'selling clothes'],
    ['apprendre', 'le français', 'learn French', 'learns French', 'learned French', 'learning French']];
  window.FR_PHR = PHR;
  const EN_P = { je: 'I', tu: 'you', il: 'he', elle: 'she', nous: 'we', vous: 'you', ils: 'they', elles: 'they' };
  const enPres = (ph, s) => `${EN_P[s]} ${s === 'il' || s === 'elle' ? ph[3] : ph[2]}`;
  window.FR_EN = { EN_P, enPres };

  /* ---------- 1 · the big four ---------- */
  const big4 = ['être', 'avoir', 'aller', 'faire'];
  const b4B = bank('fr-b4', [
    Q(1, '"I am" =', 'je suis', ["j'ai", 'je vais', 'je fais'], 'être: je suis, tu es, il est, nous sommes, vous êtes, ils sont.', { say: 'je suis' }),
    Q(1, '"I have" =', "j'ai", ['je suis', 'je vais', 'je fais'], 'avoir: j\'ai, tu as, il a, nous avons, vous avez, ils ont.', { say: "j'ai" }),
    Q(1, '"they go" =', 'ils vont', ['ils font', 'ils sont', 'ils ont'], 'aller: je vais, tu vas, il va, nous allons, vous allez, ils vont.', { say: 'ils vont' }),
    Q(1, '"we do / we make" =', 'nous faisons', ['nous faites', 'nous allons', 'nous sommes'], 'faire: je fais, tu fais, il fait, nous faisons, vous faites, ils font.', { say: 'nous faisons' }),
    Q(2, '"I am 15" =', "J'ai quinze ans.", ['Je suis quinze ans.', "J'ai quinze.", 'Je suis quinze.'], 'Age uses avoir: j\'ai … ans (I have … years).'),
    Q(2, '"I am hungry" =', "J'ai faim.", ['Je suis faim.', 'Je suis affamé.', "J'ai faim est."], 'avoir faim (hungry), avoir soif (thirsty), avoir froid (cold), avoir chaud (hot), avoir peur (scared).'),
    Q(2, '"She is cold" =', 'Elle a froid.', ['Elle est froid.', 'Elle est froide.', 'Elle fait froid.'], 'A person feeling cold: avoir froid. The weather is cold: il fait froid.'),
    Q(2, '"It\'s nice weather" =', 'Il fait beau.', ['Il est beau.', 'Il a beau.', 'Il va beau.'], 'Weather uses il fait: il fait beau, il fait chaud, il fait froid. But: il pleut (it rains).'),
    Q(3, 'Which sentence is correct?', 'Nous avons peur et nous sommes fatigués.', ['Nous sommes peur et nous avons fatigués.', 'Nous avons peur et nous avons fatigués.', 'Nous sommes peur et nous sommes fatigués.'], 'peur goes with avoir (avoir peur); fatigué is an adjective, so être.'),
    Q(3, '"How are you?" (to a friend) and "I\'m fine" =', 'Ça va ? — Ça va bien.', ['Comment es-tu ? — Je suis bien.', 'Tu vas ? — Je vais.', 'Ça fait ? — Ça fait bien.'], 'Ça va ? is the everyday question. Polite: Comment allez-vous ?')
  ]);
  const b4 = topic({ id: 'fr-big4', title: 'The Big Four: être, avoir, aller, faire', grade: '1–3', spec: ['Present tense'], paper: 'G',
    blurb: 'The four most important verbs in French. They are irregular — and they appear in almost every sentence you will say or write.',
    cards: [['être (to be)', 'je suis · tu es · il/elle/on est', 'nous sommes · vous êtes · ils/elles sont'], ['avoir (to have)', "j'ai · tu as · il/elle/on a", 'nous avons · vous avez · ils/elles ont'],
      ['aller (to go)', 'je vais · tu vas · il/elle/on va', 'nous allons · vous allez · ils/elles vont'], ['faire (to do/make)', 'je fais · tu fais · il/elle/on fait', 'nous faisons · vous faites · ils/elles font'],
      ['avoir = "be"', "j'ai 15 ans · j'ai faim · j'ai soif", "j'ai froid · j'ai chaud · j'ai peur"], ['faire for weather', 'il fait beau · il fait chaud · il fait froid', 'but: il pleut (it rains)']],
    flash: [['I am', 'je suis'], ['we are', 'nous sommes'], ['they are', 'ils sont'], ['I have', "j'ai"], ['they have', 'ils ont'], ['I go', 'je vais'], ['they go', 'ils vont'], ['I do / make', 'je fais'], ['you (pl) do', 'vous faites'], ['they do', 'ils font'], ['I am 16', "j'ai seize ans"], ['I am thirsty', "j'ai soif"]],
    gens: b4B.concat([verbDrill('fr-b4-pick', big4, 1), verbDrill('fr-b4-type', big4, 3, { typed: true })]),
    learn: { read: [
      'être (to be), avoir (to have), aller (to go) and faire (to do, to make) are the four most common verbs in French and they don\'t follow the normal patterns. Learn them like a song — say all six forms out loud until they are automatic.',
      'Watch out: French uses avoir where English uses "be": j\'ai quinze ans (I am 15), j\'ai faim (I am hungry), j\'ai soif, j\'ai froid, j\'ai chaud, j\'ai peur. And weather uses il fait: il fait beau.',
      'These four also build the other tenses. avoir and être make the perfect tense (j\'ai joué, je suis allé), and aller makes the near future (je vais jouer). Master them now and Region 4 becomes easy.'
    ], ex: ['Translate: "We are going to the beach because it is hot."', ['we go = nous allons. to the beach = à la plage.', 'because = parce qu\' (before il).', 'it is hot (weather) = il fait chaud.'], 'Nous allons à la plage parce qu\'il fait chaud.'],
    tip: 'Most common mistake in the exam: "je suis quinze ans". Age is ALWAYS avoir.' } });

  /* ---------- 2 · regular verbs and the seven clusters ---------- */
  const ER = ['jouer', 'parler', 'regarder', 'écouter', 'travailler', 'aimer', 'habiter', 'manger', 'détester', 'adorer', 'chanter', 'danser', 'visiter', 'voyager', 'préférer', 'acheter', 'commencer', 'étudier', 'rester', 'porter'];
  const CL = ['choisir', 'finir', 'réussir', 'partir', 'sortir', 'dormir', 'venir', 'devenir', 'ouvrir', 'découvrir', 'entendre', 'attendre', 'vendre', 'répondre', 'perdre', 'prendre', 'comprendre', 'apprendre', 'traduire', 'construire'];
  const IRS = ['mettre', 'dire', 'lire', 'écrire', 'voir', 'croire', 'boire', 'connaître', 'courir', 'recevoir', 'rire', 'suivre', 'vivre'];
  const regB = bank('fr-reg', [
    Q(1, '-er verb endings in the present are…', '-e, -es, -e, -ons, -ez, -ent', ['-is, -is, -it, -issons, -issez, -issent', '-s, -s, -, -ons, -ez, -ent', '-ais, -ais, -ait, -ions, -iez, -aient'], 'jouer → je joue, tu joues, il joue, nous jouons, vous jouez, ils jouent.'),
    Q(1, 'Which forms of "jouer" sound the same?', 'joue, joues, jouent', ['jouons, jouez', 'joue, jouez', 'all six'], 'je joue, tu joues, il joue, ils jouent are all said "joo". Only nous and vous sound different.', { say: 'je joue, tu joues, ils jouent' }),
    Q(2, 'finir: "we finish" =', 'nous finissons', ['nous finons', 'nous finissez', 'nous finirons'], 'choisir-type: -is, -is, -it, -issons, -issez, -issent.'),
    Q(2, 'partir: "I leave" =', 'je pars', ['je partis', 'je parte', 'je partir'], 'partir-type (partir, sortir, dormir): je pars, tu pars, il part, nous partons, vous partez, ils partent.'),
    Q(2, 'prendre: "they take" =', 'ils prennent', ['ils prendent', 'ils prenent', 'ils prends'], 'prendre: je prends, il prend, nous prenons, vous prenez, ils prennent (double n).'),
    Q(2, 'venir: "she comes" =', 'elle vient', ['elle vienne', 'elle vent', 'elle venit'], 'venir: je viens, tu viens, il vient, nous venons, vous venez, ils viennent.'),
    Q(2, 'attendre: "he waits" =', 'il attend', ['il attende', 'il attendt', 'il attends'], 'entendre-type: -s, -s, (nothing), -ons, -ez, -ent: il attend.'),
    Q(3, '"we eat" — why is it "nous mangeons"?', 'The e keeps the g soft before -ons', ['It is irregular', 'It is a different tense', 'It is a mistake'], 'Spelling change: manger → mangeons, commencer → commençons. AQA does not take marks off for these, but get them right if you can.'),
    Q(3, '"I prefer" =', 'je préfère', ['je préfére', 'je préfèr', 'je prefere'], 'préférer: je préfère, tu préfères, il préfère, ils préfèrent (è), but nous préférons, vous préférez.'),
    Q(3, 'Which is the present tense used for "I am watching TV" (right now)?', 'Je regarde la télé.', ['Je suis regarde la télé.', 'Je suis regarder la télé.', 'Je vais regardé la télé.'], 'French has ONE present: je regarde = I watch / I am watching. Never "je suis regarde".')
  ]);
  const reg = topic({ id: 'fr-reg', title: 'Regular Verbs & Verb Families', grade: '1–4', spec: ['Present tense'], paper: 'G',
    blurb: '-er verbs, then the seven verb families AQA names: choisir, partir, venir, ouvrir, entendre, prendre, traduire.',
    cards: [['-er (most verbs)', 'je joue · tu joues · il joue', 'nous jouons · vous jouez · ils jouent'], ['choisir family', 'choisis · choisis · choisit', 'choisissons · choisissez · choisissent (finir, réussir)'],
      ['partir family', 'pars · pars · part · partons · partez · partent', 'sortir · dormir · servir'], ['venir family', 'viens · viens · vient · venons · venez · viennent', 'devenir · revenir'],
      ['ouvrir family', 'ouvre · ouvres · ouvre … (like -er!)', 'découvrir'], ['entendre family', 'entends · entends · entend · entendons · entendez · entendent', 'attendre · vendre · répondre · perdre'],
      ['prendre family', 'prends · prends · prend · prenons · prenez · prennent', 'comprendre · apprendre'], ['traduire family', 'traduis · traduis · traduit · traduisons · traduisez · traduisent', 'conduire · construire']],
    flash: [['I play', 'je joue'], ['they play', 'ils jouent'], ['we finish', 'nous finissons'], ['I go out', 'je sors'], ['she comes', 'elle vient'], ['I open', "j'ouvre"], ['he waits', 'il attend'], ['they take', 'ils prennent'], ['I understand', 'je comprends'], ['I read', 'je lis'], ['I write', "j'écris"], ['I see', 'je vois'], ['I drink', 'je bois']],
    gens: regB.concat([verbDrill('fr-reg-er', ER, 1), verbDrill('fr-reg-cl', CL, 2), verbDrill('fr-reg-irr', IRS, 2, { persons: ['je', 'tu', 'il', 'elle', 'on'] }), verbDrill('fr-reg-type', ER.concat(CL), 3, { typed: true })]),
    learn: { read: [
      'Most French verbs end in -er and follow one pattern: take off -er and add -e, -es, -e, -ons, -ez, -ent. The good news: je, tu, il and ils forms all SOUND the same (joue, joues, joue, jouent) — the endings only matter in writing.',
      'AQA groups the other common verbs into families. Learn one "anchor" verb and you know the rest: choisir (finir, réussir), partir (sortir, dormir), venir (devenir, revenir), ouvrir (découvrir), entendre (attendre, vendre, répondre, perdre), prendre (comprendre, apprendre) and traduire (conduire, construire).',
      'There is only one present tense in French. Je regarde la télé = I watch TV AND I am watching TV. Never put être in front of another verb in the present ("je suis regarde" is always wrong).'
    ], ex: ['Translate: "My brother and I are watching a film, and my parents are waiting for the bus."', ['My brother and I = nous → nous regardons.', 'my parents = ils → ils attendent (entendre family).', 'attendre = to wait FOR (no extra word for "for").'], 'Mon frère et moi regardons un film, et mes parents attendent le bus.'],
    tip: 'Present tense with "since": J\'apprends le français depuis trois ans = I have been learning French for three years.' } });

  /* ---------- 3 · modals, je voudrais, il faut ---------- */
  const MOD = ['pouvoir', 'vouloir', 'devoir', 'savoir'];
  const modB = bank('fr-mod', [
    Q(1, '"I can" =', 'je peux', ['je veux', 'je dois', 'je sais'], 'pouvoir = can/be able to: je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent.'),
    Q(1, '"I want" =', 'je veux', ['je peux', 'je voudrais', 'je dois'], 'vouloir: je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent.'),
    Q(1, '"I must / I have to" =', 'je dois', ['je peux', 'je veux', 'je sais'], 'devoir: je dois, tu dois, il doit, nous devons, vous devez, ils doivent.'),
    Q(1, '"I would like" =', 'je voudrais', ['je veux', 'je voulais', 'je vais'], 'je voudrais is polite — perfect for role-plays and future plans.'),
    Q(2, 'After a modal verb, the next verb is…', 'in the infinitive (-er, -ir, -re)', ['in the present', 'in the perfect', 'the same as the modal'], 'Je peux jouer. Je dois faire mes devoirs. Je voudrais aller en France.'),
    Q(2, '"I want to go to France" =', 'Je veux aller en France.', ['Je veux vais en France.', 'Je veux allé en France.', 'Je veux à aller en France.'], 'modal + infinitive, no extra word in between.'),
    Q(2, '"I know how to swim" (savoir + infinitive) =', 'Je sais nager.', ['Je connais nager.', 'Je peux nager.', 'Je sais à nager.'], 'savoir + infinitive = know how to. (nager is not on the list, but is a regular -er verb.)'),
    Q(2, '"You must work" (it is necessary) =', 'Il faut travailler.', ['Il fait travailler.', 'Il faut travaille.', 'Il faut à travailler.'], 'il faut + infinitive = you must / it is necessary to. It never changes.'),
    Q(3, '"Can I…?" in a role-play (formal) =', 'Est-ce que je peux… ?', ['Est-ce que je veux… ?', 'Je dois… ?', 'Peux-tu… ?'], 'Est-ce que je peux + infinitive ? — e.g. Est-ce que je peux payer ?'),
    Q(3, '"They can\'t come" =', 'Ils ne peuvent pas venir.', ['Ils ne peut pas venir.', 'Ils peuvent ne pas venir.', 'Ils ne peuvent venir pas.'], 'ne … pas goes round the modal: ils ne peuvent pas venir.'),
    Q(3, '"He would like" =', 'il voudrait', ['il voudrais', 'il veut', 'il voulait'], 'voudrais (je, tu) · voudrait (il, elle, on). Foundation only needs these singular forms.')
  ]);
  const modT = topic({ id: 'fr-modal', title: 'Can, Want, Must & Would Like', grade: '2–4', spec: ['Modals'], paper: 'S',
    blurb: 'pouvoir, vouloir, devoir, savoir + an infinitive. Plus je voudrais and il faut — two phrases worth marks in every paper.',
    cards: [['pouvoir (can)', 'peux · peux · peut · pouvons · pouvez · peuvent'], ['vouloir (want)', 'veux · veux · veut · voulons · voulez · veulent'], ['devoir (must)', 'dois · dois · doit · devons · devez · doivent'],
      ['savoir (know how)', 'sais · sais · sait · savons · savez · savent'], ['Rule', 'modal + INFINITIVE', 'Je peux sortir. Je dois travailler.'], ['Golden phrases', 'je voudrais / il voudrait = would like', 'il faut + infinitive = you must']],
    flash: [['I can', 'je peux'], ['they can', 'ils peuvent'], ['I want', 'je veux'], ['they want', 'ils veulent'], ['I must', 'je dois'], ['they must', 'ils doivent'], ['I know how to', 'je sais'], ['I would like', 'je voudrais'], ['she would like', 'elle voudrait'], ['you must (in general)', 'il faut']],
    gens: modB.concat([verbDrill('fr-mod-pick', MOD, 1), verbDrill('fr-mod-type', MOD, 3, { typed: true })]),
    learn: { read: [
      'Modal verbs are followed by a second verb in the infinitive: Je peux sortir (I can go out). Je veux jouer (I want to play). Je dois travailler (I must work). Je sais nager (I know how to swim).',
      'je voudrais (I would like) and il/elle voudrait are the only conditional forms you need at Foundation. Use je voudrais in role-plays ("Je voudrais un billet") and to talk about the future ("Je voudrais être médecin").',
      'il faut + infinitive means "you must / it is necessary to" and never changes: Il faut protéger la planète. It is a quick way to add an opinion about health or the environment.'
    ], ex: ['Translate: "I would like to go to Paris but I must work."', ['I would like to go = je voudrais aller.', 'to Paris = à Paris (à with towns).', 'I must work = je dois travailler.'], 'Je voudrais aller à Paris mais je dois travailler.'],
    tip: 'In the role-play, "Je voudrais…" and "Est-ce que je peux… ?" solve most prompts.' } });

  /* ---------- 4 · negatives ---------- */
  // After a negative: du / de la / des / un / une → de (d' before a vowel). "the" (le, la, au…) stays.
  const negComp = (c) => c.replace(/^(du|de la|des|un|une) /, 'de ').replace(/^de l'/, "d'").replace(/^de ([aeiouyéèêh])/i, "d'$1");
  const NEG = [['ne … pas', 'not'], ['ne … jamais', 'never'], ['ne … rien', 'nothing / not anything'], ['ne … personne', 'nobody / not anyone']];
  const negG = [
    gen('fr-neg-place', 1, () => { const ph = pick(PHR), s = pick(['je', 'tu', 'il', 'elle', 'nous', 'ils']);
      const v = conj(ph[0], s).replace(/^(j'|je |tu |il |elle |nous |ils )/, ''), sub = s === 'je' ? 'je' : s, ne = /^[aeiouyéèêh]/.test(v) ? "n'" : 'ne ';
      const S0 = sub[0].toUpperCase() + sub.slice(1), nc = negComp(ph[1]), right = `${S0} ${ne}${v} pas ${nc}.`;
      const wrong = [`${S0} ne pas ${v} ${nc}.`, `${S0} ${v} ne pas ${nc}.`, nc !== ph[1] ? `${S0} ${ne}${v} pas ${ph[1]}.` : `${S0} pas ${v} ${nc}.`];
      return mc(`Make it negative: "${conj(ph[0], s)} ${ph[1]}"`, right, wrong, ['ne … pas goes AROUND the verb: ne + verb + pas.', `ne → n' before a vowel or h.`].concat(nc !== ph[1] ? [`After a negative, "${ph[1].split(' ')[0]}" becomes de/d': ${nc}.`] : [])); }),
    gen('fr-neg-mean', 2, () => { const n = pick(NEG); let fr;
      if (n[0] === 'ne … rien') fr = pick(['Je ne fais rien le week-end.', 'Je ne mange rien le matin.', 'Il ne dit rien.', 'Je ne comprends rien.', "Elle n'achète rien."]);
      else if (n[0] === 'ne … personne') fr = pick(['Je ne vois personne.', 'Je ne connais personne ici.', "Il n'aime personne.", "Je n'attends personne."]);
      else { const ph = pick(PHR), v = conj(ph[0], 'je').replace(/^(j'|je )/, ''), ne = /^[aeiouyéèêh]/.test(v) ? "n'" : 'ne '; fr = `Je ${ne}${v} ${n[0].split(' … ')[1]} ${negComp(ph[1])}.`; }
      return mc(`"${fr}" — what does the negative mean?`, n[1], NEG.filter(x => x !== n).map(x => x[1]), [`${n[0]} = ${n[1]}.`], { say: fr }); })
  ];
  const negB = bank('fr-negb', [
    Q(1, '"I don\'t like sport" =', "Je n'aime pas le sport.", ['Je ne aime pas le sport.', "Je n'aime le sport pas.", 'Je pas aime le sport.'], 'ne → n\' before a vowel: je n\'aime pas. Keep "le" after aimer.'),
    Q(1, '"jamais" means…', 'never', ['always', 'nothing', 'nobody'], 'ne … jamais = never: Je ne fume jamais.'),
    Q(2, '"I never eat meat" =', 'Je ne mange jamais de viande.', ['Je ne mange jamais la viande.', 'Je jamais mange de viande.', 'Je ne jamais mange viande.'], 'ne + verb + jamais, then de (no article) after the negative.'),
    Q(2, '"Je ne fais rien le week-end." means…', 'I do nothing at the weekend.', ['I never do anything at the weekend.', 'I don\'t do sport at the weekend.', 'Nobody does anything at the weekend.'], 'ne … rien = nothing / not anything.'),
    Q(2, '"I don\'t know anyone" =', 'Je ne connais personne.', ['Je ne connais pas personne.', 'Je connais ne personne.', 'Je ne connais rien.'], 'ne … personne = nobody / not anyone. Don\'t add pas.'),
    Q(3, 'In a perfect tense sentence, where does ne … pas go?', 'Around the avoir/être part: je n\'ai pas joué', ['Around the past participle: j\'ai ne joué pas', 'Before everything: ne pas j\'ai joué', 'At the end: j\'ai joué ne pas'], 'ne + avoir/être + pas + participle: Je ne suis pas allé. Je n\'ai pas mangé.'),
    Q(3, 'In "Je vais jouer", the negative is…', 'Je ne vais pas jouer.', ['Je vais ne pas jouer.', 'Je ne vais jouer pas.', 'Je vais jouer pas.'], 'ne … pas goes around the first verb (vais).'),
    Q(3, 'Listening trap: "Je ne vais jamais à la piscine." Does the speaker go swimming?', 'No — never', ['Yes — always', 'Yes — sometimes', 'Only at the weekend'], 'Negatives flip the meaning. In listening, the ne is often swallowed — listen for pas, jamais, rien, personne.', { say: 'Je ne vais jamais à la piscine.' })
  ]);
  const negT = topic({ id: 'fr-neg', title: 'Negatives', grade: '1–4', spec: ['Negatives'], paper: 'L',
    blurb: 'not, never, nothing, nobody. The sandwich rule: ne + verb + pas. And the listening trap that flips the answer.',
    cards: [['The sandwich', 'ne + VERB + pas', "Je ne joue pas. Je n'aime pas."], ['Four negatives', 'ne … pas = not · ne … jamais = never', 'ne … rien = nothing · ne … personne = nobody'],
      ['Then "de"', 'Je n\'ai pas de frère. Je ne mange jamais de viande.'], ['Two verbs', 'around the first verb', 'Je ne vais pas sortir. Je n\'ai pas joué.'], ['Listening', 'People drop the ne when they speak', 'listen for pas / jamais / rien / personne']],
    flash: [['not', 'ne … pas'], ['never', 'ne … jamais'], ['nothing', 'ne … rien'], ['nobody', 'ne … personne'], ["I don't have a sister", "je n'ai pas de sœur"], ['I never smoke', 'je ne fume jamais'], ["I didn't play", "je n'ai pas joué"]],
    gens: negB.concat(negG),
    learn: { read: [
      'To make a sentence negative, sandwich the verb: ne before, pas after. Je joue → Je ne joue pas. ne becomes n\' before a vowel or h: Je n\'aime pas.',
      'Swap pas for jamais (never), rien (nothing) or personne (nobody): Je ne fume jamais. Je ne fais rien. Je ne vois personne. After a negative, un/une/du/de la/des become de: Je n\'ai pas de chien.',
      'With two verbs, the sandwich goes round the first one: Je ne vais pas sortir. Je n\'ai pas mangé. In listening, French speakers often drop the ne — so listen hard for pas, jamais, rien and personne, because they flip the answer.'
    ], ex: ['Translate: "I never go to the cinema because I don\'t have money."', ['never go = ne vais jamais.', 'don\'t have money = n\'ai pas d\'argent (de → d\' before a vowel).'], "Je ne vais jamais au cinéma parce que je n'ai pas d'argent."],
    tip: 'One negative in every piece of writing = easy accuracy and variety marks.' } });

  /* ---------- 5 · questions ---------- */
  const QW = [['qui ?', 'who?'], ['quand ?', 'when?'], ['où ?', 'where?'], ['pourquoi ?', 'why?'], ['comment ?', 'how?'], ['combien ?', 'how much / how many?'], ['que / qu\' ?', 'what?'], ['quel / quelle ?', 'which / what?']];
  const quesG = [gen('fr-q-word', 1, () => { const w = pick(QW); return mc(`"${w[0]}" means…`, w[1], QW.filter(x => x !== w).map(x => x[1]), [`${w[0]} = ${w[1]}.`], { say: w[0].replace(' ?', '') }); })];
  const quesB = bank('fr-qb', [
    Q(1, 'Which is the easiest way to ask "Do you like football?"', 'Tu aimes le foot ?', ['Aimes le foot tu ?', 'Tu le foot aimes ?', 'Aime tu le foot ?'], 'Just raise your voice at the end of a normal sentence.', { say: 'Tu aimes le foot ?' }),
    Q(1, 'What does "est-ce que" do?', 'Turns a sentence into a question', ['Means "it is"', 'Makes it negative', 'Means "because"'], 'Est-ce que tu aimes le foot ? = Do you like football?'),
    Q(2, '"Where do you live?" =', 'Où est-ce que tu habites ?', ['Où tu est-ce que habites ?', 'Est-ce que où tu habites ?', 'Où habite tu ?'], 'question word + est-ce que + subject + verb.'),
    Q(2, '"What do you do at the weekend?" =', "Qu'est-ce que tu fais le week-end ?", ['Quoi est-ce que tu fais le week-end ?', 'Que tu fais le week-end ?', "Qu'est-ce tu fais le week-end ?"], 'What? = Qu\'est-ce que… ? (que + est-ce que).'),
    Q(2, 'Inversion: "Where do you live?" =', 'Où habites-tu ?', ['Où tu-habites ?', 'Où habite-tu ?', 'Habites où tu ?'], 'Swap verb and subject and add a hyphen: habites-tu ?'),
    Q(3, '"Why do you like this film?" =', 'Pourquoi aimes-tu ce film ?', ['Pourquoi tu aimes-tu ce film ?', 'Pourquoi est-ce tu aimes ce film ?', 'Pourquoi aime-tu ce film ?'], 'pourquoi + inversion (aimes-tu) or pourquoi est-ce que tu aimes… ?'),
    Q(3, 'Role-play (adult): "How much does it cost?" =', 'Combien est-ce que ça coûte ?', ['Combien coûte tu ?', 'Comment ça coûte ?', 'Combien de ça coûte ?'], 'combien = how much. "Ça coûte combien ?" also works.'),
    Q(3, 'In the role-play there is always one prompt marked "?". It means…', 'you must ASK a question', ['you must answer yes/no', 'you can skip it', 'you must give an opinion'], 'The "?" prompt = ask the teacher a question. Use est-ce que or a question word.')
  ]);
  const quesT = topic({ id: 'fr-ques', title: 'Asking Questions', grade: '1–4', spec: ['Questions'], paper: 'S',
    blurb: 'Three ways to ask a question, eight question words, and the "?" prompt in every role-play.',
    cards: [['Way 1: voice', 'Tu aimes le foot ? (raise your voice)'], ['Way 2: est-ce que', 'Est-ce que tu aimes le foot ?'], ['Way 3: inversion', 'Aimes-tu le foot ? · Où habites-tu ?'],
      ['Question words', 'qui who · quand when · où where · pourquoi why', 'comment how · combien how much · que what · quel which'], ['What…?', "Qu'est-ce que tu fais ?"]],
    flash: [['who?', 'qui ?'], ['when?', 'quand ?'], ['where?', 'où ?'], ['why?', 'pourquoi ?'], ['how?', 'comment ?'], ['how much / many?', 'combien ?'], ['what (do you)…?', "qu'est-ce que… ?"], ['which?', 'quel / quelle ?'], ['Do you…? (starter)', 'est-ce que…']],
    gens: quesB.concat(quesG),
    learn: { read: [
      'Three ways to ask a yes/no question: raise your voice at the end (Tu aimes le foot ?), put est-ce que at the start (Est-ce que tu aimes le foot ?), or swap the verb and subject (Aimes-tu le foot ?).',
      'For open questions, start with a question word: qui, quand, où, pourquoi, comment, combien, que, quel. Then add est-ce que + normal order (Où est-ce que tu habites ?), or invert (Où habites-tu ?).',
      'Every role-play has a prompt marked "?" — you must ask a question. "Est-ce que…" plus a simple verb always works: Est-ce que tu aimes… ? Est-ce que je peux… ?'
    ], ex: ['Role-play prompt: "? Ask your friend what they do at the weekend."', ['what = qu\'est-ce que.', 'you (friend) = tu → tu fais.', 'at the weekend = le week-end.'], "Qu'est-ce que tu fais le week-end ?"],
    tip: 'Listening questions in English often hinge on the question word in French — quand = when, combien = how many.' } });

  /* ---------- 6 · reflexives and the imperative ---------- */
  const REF = ['se lever', 'se coucher', "s'appeler", 'se laver', "s'entendre", 'se relaxer', 'se disputer', 'se préparer'];
  const refG = [verbDrill('fr-refl-pick', REF, 1),
    gen('fr-imp', 2, () => { const v = pick(['parler', 'écouter', 'regarder', 'manger', 'prendre', 'finir', 'aller', 'faire', 'venir', 'choisir', 'attendre', 'tourner']), tu = pick([true, false]);
      if (v === 'tourner') { const ans = tu ? 'Tourne à gauche !' : 'Tournez à gauche !'; return mc(`Give an instruction to ${tu ? 'a friend (tu)' : 'an adult (vous)'}: "Turn left!"`, ans, ['Tournes à gauche !', 'Tourner à gauche !', tu ? 'Tournez à gauche !' : 'Tourne à gauche !'], ['Imperative = the tu or vous form without the pronoun. -er verbs drop the s in the tu form.', '(tourner is a regular -er verb.)']); }
      const f = present(v), ans = tu ? (/er$/.test(v) ? f[1].replace(/s$/, '') : f[1]) : f[4], wrong = Array.from(new Set([tu ? f[1] : f[3], v, tu ? f[4] : f[1], f[2], f[5]])).filter(x => x !== ans).slice(0, 3);
      return mc(`Imperative of "${v}" — telling ${tu ? 'a friend (tu)' : 'an adult or a group (vous)'}:`, ans + ' !', wrong.map(x => x + ' !'), [`tu: ${/er$/.test(v) ? f[1].replace(/s$/, '') : f[1]} ! · vous: ${f[4]} !`, /er$/.test(v) && tu ? '-er verbs (and aller: va !) drop the -s in the tu form.' : 'The imperative is the present tense form without tu/vous.']); })];
  const refB = bank('fr-refb', [
    Q(1, '"I am called Léo" =', "Je m'appelle Léo.", ['Je suis appelle Léo.', "J'appelle Léo.", 'Je me appelle Léo.'], 's\'appeler: je m\'appelle, tu t\'appelles, il s\'appelle.', { say: "Je m'appelle Léo." }),
    Q(1, '"I get up at seven" =', 'Je me lève à sept heures.', ['Je lève à sept heures.', 'Je me lever à sept heures.', 'Je suis lève à sept heures.'], 'se lever: je me lève, tu te lèves, il se lève.'),
    Q(2, '"I get on well with my sister" =', "Je m'entends bien avec ma sœur.", ["J'entends bien avec ma sœur.", 'Je me entends bien avec ma sœur.', "Je m'entend bien avec ma sœur."], 's\'entendre avec = to get on with. A key phrase for Theme 1.'),
    Q(2, '"We argue" =', 'Nous nous disputons.', ['Nous disputons.', 'Nous se disputons.', 'On nous disputons.'], 'Plural reflexive: nous nous, vous vous, ils se.'),
    Q(2, '"Listen!" (to the class) =', 'Écoutez !', ['Écoute !', 'Écouter !', 'Vous écoutez !'], 'vous imperative = vous form without vous.'),
    Q(3, '"Go!" (to a friend) =', 'Va !', ['Vas !', 'Allez !', 'Aller !'], 'aller → tu vas → imperative va ! (drops the s, like -er verbs).'),
    Q(3, '"She went to bed at ten" — reflexives in the perfect use…', 'être: Elle s\'est couchée à dix heures.', ["avoir: Elle s'a couché à dix heures.", "avoir: Elle a couchée à dix heures.", "être: Elle est couchée se à dix heures."], 'All reflexive verbs use être in the perfect tense, and agree: elle s\'est couchée.')
  ]);
  const refT = topic({ id: 'fr-refl', title: 'Reflexives & Instructions', grade: '2–4', spec: ['Reflexives', 'Imperative'], paper: 'G',
    blurb: 'Je m\'appelle, je me lève, je m\'entends bien avec… plus how to give orders: Écoute ! Prenez le bus !',
    cards: [['Reflexive pronouns', 'je me · tu te · il/elle/on se', 'nous nous · vous vous · ils/elles se'], ['Before a vowel', "me → m' · te → t' · se → s'", "je m'appelle · il s'entend"],
      ['Daily routine', 'je me lève · je me prépare · je me couche', 'je me relaxe'], ['Relationships', "je m'entends bien avec… · on se dispute"], ['Imperative', 'tu form or vous form, no pronoun', 'Écoute ! / Écoutez ! · Va ! / Allez ! · Fais ! / Faites !']],
    flash: [['I am called', "je m'appelle"], ['I get up', 'je me lève'], ['I go to bed', 'je me couche'], ['I get on with', "je m'entends avec"], ['we argue', 'nous nous disputons'], ['I relax', 'je me relaxe'], ['Listen! (friend)', 'Écoute !'], ['Take! (adult)', 'Prenez !'], ['Go! (friend)', 'Va !']],
    gens: refB.concat(refG),
    learn: { read: [
      'A reflexive verb has an extra pronoun that means "myself, yourself…": je me lève (I get up — literally "I raise myself"). The pronoun matches the subject: je me, tu te, il/elle/on se, nous nous, vous vous, ils/elles se — and shortens before a vowel: je m\'appelle.',
      'The most useful ones for the exam: s\'appeler (to be called), se lever, se coucher, se préparer (daily routine), s\'entendre avec (to get on with) and se disputer (to argue).',
      'The imperative gives an instruction: use the tu or vous form without the pronoun. Écoute ! Écoutez ! For -er verbs (and aller) drop the -s in the tu form: Regarde ! Va ! Directions often use it: Tournez à gauche.'
    ], ex: ['Translate: "My brother is called Sam. We get on well but sometimes we argue."', ['is called = s\'appelle.', 'we (nous) get on = nous nous entendons.', 'we argue = nous nous disputons. sometimes = parfois.'], "Mon frère s'appelle Sam. Nous nous entendons bien mais parfois nous nous disputons."],
    tip: '"Je m\'entends bien avec…" is one of the most useful sentences for the photo card conversation about family and friends.' } });

  register('f3', [b4, reg, modT, negT, quesT, refT]);
})();
