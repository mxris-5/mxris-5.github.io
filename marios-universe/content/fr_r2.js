/* Lumière — Region 2: Core Grammar I (words). Gender and articles, plurals, adjectives, determiners, pronouns, comparatives.
   Follows AQA 8652 Foundation grammar 3.2.1.1 (noun phrases) and 3.2.1.3 (adjectival phrases). */
(function () {
  const { Q, bank, gen, txt, mc, pick, shuffle, register, topic, vocab, art, clean, vowel } = window.FRQ;

  /* ---------- curated nouns and adjectives (all on the Foundation list), forms checked by hand and by tests ---------- */
  // [French, gender, English, plural]
  const N = [['maison', 'f', 'house', 'maisons'], ['voiture', 'f', 'car', 'voitures'], ['ville', 'f', 'town', 'villes'], ['fille', 'f', 'girl', 'filles'], ['sœur', 'f', 'sister', 'sœurs'],
    ['chambre', 'f', 'bedroom', 'chambres'], ['mère', 'f', 'mother', 'mères'], ['femme', 'f', 'woman', 'femmes'], ['chanson', 'f', 'song', 'chansons'], ['plage', 'f', 'beach', 'plages'],
    ['école', 'f', 'school', 'écoles'], ['amie', 'f', 'friend (female)', 'amies'], ['église', 'f', 'church', 'églises'],
    ['garçon', 'm', 'boy', 'garçons'], ['frère', 'm', 'brother', 'frères'], ['livre', 'm', 'book', 'livres'], ['film', 'm', 'film', 'films'], ['chien', 'm', 'dog', 'chiens'],
    ['collège', 'm', 'secondary school', 'collèges'], ['jardin', 'm', 'garden', 'jardins'], ['père', 'm', 'father', 'pères'], ['homme', 'm', 'man', 'hommes'], ['magasin', 'm', 'shop', 'magasins'],
    ['ami', 'm', 'friend (male)', 'amis'], ['appartement', 'm', 'flat', 'appartements'], ['hôtel', 'm', 'hotel', 'hôtels'], ['repas', 'm', 'meal', 'repas'],
    ['gâteau', 'm', 'cake', 'gâteaux'], ['animal', 'm', 'animal', 'animaux'], ['journal', 'm', 'newspaper', 'journaux'], ['bateau', 'm', 'boat', 'bateaux'], ['jeu', 'm', 'game', 'jeux'], ['prix', 'm', 'price', 'prix'], ['bras', 'm', 'arm', 'bras']];
  const nouns = (g) => N.filter(n => !g || n[1] === g);
  // [m, f, mpl, fpl, English, B = goes before the noun]
  const A = [['grand', 'grande', 'grands', 'grandes', 'big, tall', 1, 'PT'], ['petit', 'petite', 'petits', 'petites', 'small', 1, 'PT'], ['bon', 'bonne', 'bons', 'bonnes', 'good', 1, 'PFM'],
    ['mauvais', 'mauvaise', 'mauvais', 'mauvaises', 'bad', 1, 'FM'], ['beau', 'belle', 'beaux', 'belles', 'beautiful', 1, 'PT'], ['nouveau', 'nouvelle', 'nouveaux', 'nouvelles', 'new', 1, 'PT'],
    ['vieux', 'vieille', 'vieux', 'vieilles', 'old', 1, 'PT'], ['jeune', 'jeune', 'jeunes', 'jeunes', 'young', 1, 'P'], ['joli', 'jolie', 'jolis', 'jolies', 'pretty', 1, 'PT'],
    ['intelligent', 'intelligente', 'intelligents', 'intelligentes', 'intelligent', 0, 'P'], ['intéressant', 'intéressante', 'intéressants', 'intéressantes', 'interesting', 0, 'PM'],
    ['amusant', 'amusante', 'amusants', 'amusantes', 'funny, fun', 0, 'PM'], ['noir', 'noire', 'noirs', 'noires', 'black', 0, 'O'], ['vert', 'verte', 'verts', 'vertes', 'green', 0, 'O'],
    ['bleu', 'bleue', 'bleus', 'bleues', 'blue', 0, 'O'], ['blanc', 'blanche', 'blancs', 'blanches', 'white', 0, 'O'], ['rouge', 'rouge', 'rouges', 'rouges', 'red', 0, 'O'],
    ['triste', 'triste', 'tristes', 'tristes', 'sad', 0, 'PM'], ['timide', 'timide', 'timides', 'timides', 'shy', 0, 'P'], ['heureux', 'heureuse', 'heureux', 'heureuses', 'happy', 0, 'P'],
    ['sérieux', 'sérieuse', 'sérieux', 'sérieuses', 'conscientious', 0, 'P'], ['paresseux', 'paresseuse', 'paresseux', 'paresseuses', 'lazy', 0, 'P'], ['ennuyeux', 'ennuyeuse', 'ennuyeux', 'ennuyeuses', 'boring', 0, 'PM'],
    ['sportif', 'sportive', 'sportifs', 'sportives', 'sporty', 0, 'P'], ['actif', 'active', 'actifs', 'actives', 'active', 0, 'P'], ['gentil', 'gentille', 'gentils', 'gentilles', 'kind', 0, 'P'],
    ['travailleur', 'travailleuse', 'travailleurs', 'travailleuses', 'hard-working', 0, 'P'], ['fier', 'fière', 'fiers', 'fières', 'proud', 0, 'P'], ['national', 'nationale', 'nationaux', 'nationales', 'national', 0, 'X'],
    ['social', 'sociale', 'sociaux', 'sociales', 'social', 0, 'X'], ['naturel', 'naturelle', 'naturels', 'naturelles', 'natural', 0, 'X'], ['traditionnel', 'traditionnelle', 'traditionnels', 'traditionnelles', 'traditional', 0, 'F'],
    ['canadien', 'canadienne', 'canadiens', 'canadiennes', 'Canadian', 0, 'PM'], ['français', 'française', 'français', 'françaises', 'French', 0, 'PM'], ['anglais', 'anglaise', 'anglais', 'anglaises', 'English', 0, 'PM'],
    ['fatigué', 'fatiguée', 'fatigués', 'fatiguées', 'tired', 0, 'P'], ['facile', 'facile', 'faciles', 'faciles', 'easy', 0, 'M'], ['difficile', 'difficile', 'difficiles', 'difficiles', 'difficult', 0, 'M'],
    ['dangereux', 'dangereuse', 'dangereux', 'dangereuses', 'dangerous', 0, 'X'], ['frais', 'fraîche', 'frais', 'fraîches', 'fresh', 0, 'F'], ['public', 'publique', 'publics', 'publiques', 'public', 0, 'X'],
    ['inquiet', 'inquiète', 'inquiets', 'inquiètes', 'worried', 0, 'P'], ['bavard', 'bavarde', 'bavards', 'bavardes', 'chatty', 0, 'P'], ['calme', 'calme', 'calmes', 'calmes', 'calm', 0, 'P'], ['cher', 'chère', 'chers', 'chères', 'expensive', 0, 'TF']];
  // Which nouns an adjective can sensibly describe: P people, T things/places, F food, M books/films/songs/games, X none (form questions only)
  const KIND = (n) => (people.includes(n[0]) ? 'P' : ['gâteau', 'repas'].includes(n[0]) ? 'F' : ['livre', 'film', 'jeu', 'chanson', 'journal'].includes(n[0]) ? 'M' : ['chien', 'animal', 'prix', 'bras'].includes(n[0]) ? '-' : 'T')
    + (['voiture', 'maison', 'chambre', 'bateau', 'livre'].includes(n[0]) ? 'O' : '');
  const pair = () => { for (;;) { const a = pick(A), n = pick(N); if (KIND(n).split('').some(k => a[6].includes(k))) return [n, a]; } };
  const people = ['fille', 'sœur', 'mère', 'femme', 'amie', 'garçon', 'frère', 'père', 'homme', 'ami'];
  const things = N.filter(n => !people.includes(n[0]) && n[0] !== 'chien' && n[0] !== 'animal');
  const forms = (a) => a.slice(0, 4);
  const idx = (g, pl) => (g === 'f' ? 1 : 0) + (pl ? 2 : 0);
  // The special "bel / nouvel / vieil" forms before a masculine singular noun starting with a vowel or h
  const SPEC_M = { beau: 'bel', nouveau: 'nouvel', vieux: 'vieil' };
  const noun = (n, pl) => pl ? n[3] : n[0];
  const det = (n, pl) => pl ? 'des' : n[1] === 'f' ? 'une' : 'un';
  // A correct noun phrase with an adjective. Plurals only with "after" adjectives (des + adj before noun becomes "de" — not needed at Foundation).
  const phrase = (n, a, pl) => { const f = (a[5] && !pl && n[1] === 'm' && vowel(n[0]) && SPEC_M[a[0]]) || a[idx(n[1], pl)];
    return a[5] ? `${det(n, pl)} ${f} ${noun(n, pl)}` : `${det(n, pl)} ${noun(n, pl)} ${f}`; };

  /* ---------- 1 · gender, articles, plurals ---------- */
  const PART = [['pain', 'm', 'bread'], ['fromage', 'm', 'cheese'], ['lait', 'm', 'milk'], ['thé', 'm', 'tea'], ['café', 'm', 'coffee'], ['poisson', 'm', 'fish'],
    ['viande', 'f', 'meat'], ['glace', 'f', 'ice cream'], ['musique', 'f', 'music'], ['eau', 'f', 'water'], ['alcool', 'm', 'alcohol'], ['légumes', 'p', 'vegetables'], ['frites', 'p', 'chips'], ['fruits', 'p', 'fruit']];
  const partArt = (p) => p[1] === 'p' ? 'des' : vowel(p[0]) ? "de l'" : p[1] === 'm' ? 'du' : 'de la';
  const join = (a, w) => /'$/.test(a) ? a + w : a + ' ' + w;
  const artNouns = vocab(null, ['m', 'f']).filter(v => /^[a-zàâçéèêëîïôûœ]+$/i.test(v.f) && !v.t.includes('cu'));
  const artB = bank('fr-art', [
    Q(1, 'Which word means "the" before a feminine singular noun?', 'la', ['le', 'les', 'un'], 'le = masculine, la = feminine, les = plural, l\' before a vowel or h.'),
    Q(1, 'Which is right?', "l'école", ['la école', 'le école', 'les école'], 'Before a vowel or silent h, le and la shorten to l\'.'),
    Q(1, '"des" means…', 'some (plural)', ['the', 'a', 'of the'], 'un/une = a, des = some (plural).'),
    Q(2, 'How do you say "I like football" in French?', "J'aime le foot.", ["J'aime foot.", "J'aime un foot.", "J'aime du foot."], 'French uses "the" with likes and general statements: J\'aime le foot. La santé est importante.'),
    Q(2, 'How do you say "on Mondays" (every Monday)?', 'le lundi', ['lundi', 'au lundi', 'les lundi'], '"le lundi" = on Mondays (every week). "lundi" alone = this Monday.'),
    Q(2, 'Je ne mange pas ___ viande.', 'de', ['la', 'de la', 'du'], 'After a negative, du/de la/des/un/une become de (d\' before a vowel).'),
    Q(2, "Il n'y a pas ___ hôtel.", "d'", ['un', "l'", 'de'], 'un → de after a negative, and de → d\' before a vowel or h.'),
    Q(2, 'What is the plural of "le gâteau"?', 'les gâteaux', ['les gâteaus', 'les gâteau', 'des gâteauxs'], 'Nouns ending in -eau and -eu add -x: gâteaux, bateaux, jeux.'),
    Q(2, 'What is the plural of "le journal"?', 'les journaux', ['les journals', 'les journales', 'les journal'], '-al → -aux: journal → journaux, animal → animaux.'),
    Q(3, 'What is the plural of "le prix"?', 'les prix', ['les prixs', 'les prix-s', 'les prixes'], 'Nouns already ending in -s, -x (or -z) do not change: le prix → les prix, le repas → les repas.'),
    Q(3, 'Je joue ___ piano.', 'du', ['au', 'le', 'de la'], 'jouer + instrument uses de: je joue du piano. (jouer + sport uses à: je joue au foot.)'),
    Q(3, 'Je fais ___ natation.', 'de la', ['la', 'à la', 'du'], 'faire + sport uses de: je fais de la natation, du vélo.'),
    Q(3, 'Which sentence is correct?', "Ma sœur est l'Anglaise de la classe.", ["Ma sœur est l'anglaise de la classe.", 'Ma sœur est Anglaise de la classe.', "Ma sœur est la Anglaise de la classe."], 'A nationality used as a noun takes a capital: l\'Anglaise. The language has no capital: l\'anglais.')
  ]);
  const artG = [
    gen('fr-art-def', 1, () => { const v = pick(artNouns), a = vowel(v.f) ? "l'" : v.p === 'm' ? 'le' : 'la';
      return mc(`"the ${clean(v.e).split(',')[0]}": which article? ___ ${v.f}`, a, ['le', 'la', "l'", 'les'].filter(x => x !== a), [`${art(v)} — ${v.p === 'm' ? 'masculine' : 'feminine'}${vowel(v.f) ? ', and it starts with a vowel or h, so l\'' : ''}.`]); }),
    gen('fr-art-part', 2, () => { const p = pick(PART), a = partArt(p), verb = p[0] === 'musique' ? "J'écoute" : p[0] === 'eau' || p[0] === 'lait' || p[0] === 'thé' || p[0] === 'café' || p[0] === 'alcool' ? 'Je bois' : 'Je mange';
      return mc(`${verb} ___ ${p[0]}. (some ${p[2]})`, a, ['du', 'de la', "de l'", 'des'].filter(x => x !== a), [`${join(a, p[0])} = some ${p[2]}.`, 'du (m) · de la (f) · de l\' (vowel) · des (plural).']); }),
    gen('fr-art-neg', 3, () => { const p = pick(PART), verb = p[0] === 'musique' ? ["Je n'écoute pas", 'listen to'] : ['eau', 'lait', 'thé', 'café', 'alcool'].includes(p[0]) ? ['Je ne bois pas', 'drink'] : ['Je ne mange pas', 'eat'];
      const ans = `${verb[0]} ${vowel(p[0]) ? "d'" + p[0] : 'de ' + p[0]}.`;
      return txt(`Translate: I don't ${verb[1]} ${p[1] === 'p' ? '' : 'any '}${p[2]}.`, [ans, ans.replace('.', '')], [`After a negative, the partitive becomes de/d\': ${ans}`], { marks: 2 }); }),
    gen('fr-art-pl', 2, () => { const n = pick(N), ans = 'les ' + n[3], wrong = ['les ' + n[0] + (n[3] === n[0] ? 's' : ''), 'les ' + n[0] + 'x', 'les ' + n[0] + 'es', 'le ' + n[3]].filter(x => x !== ans);
      return mc(`Plural of "${n[1] === 'm' ? (vowel(n[0]) ? "l'" : 'le ') : (vowel(n[0]) ? "l'" : 'la ')}${n[0]}" (${n[2]})?`, ans, shuffle(wrong), [`${ans}.`, 'Most nouns add -s · -eau/-eu add -x · -al → -aux · -s/-x don\'t change.']); })
  ];
  const art1 = topic({ id: 'fr-art', title: 'Gender, Articles & Plurals', grade: '1–3', spec: ['Nouns & articles'], paper: 'W',
    blurb: 'Every French noun is masculine or feminine. Learn the article with the noun — and the four ways to say "some".',
    cards: [['The', 'le (m) · la (f) · l\' (vowel/h) · les (plural)'], ['A / some', 'un (m) · une (f) · des (plural)'], ['Some (partitive)', 'du pain · de la viande · de l\'eau · des frites'],
      ['After a negative', 'Je n\'ai pas de frère.', 'un/une/du/de la/des → de (d\')'], ['Plurals', 'add -s · -eau/-eu → -x · -al → -aux', 'prix, repas: no change'], ['Use "the" for likes', 'J\'aime le sport. Le lundi = on Mondays.']],
    flash: [['the (m / f / pl)', 'le / la / les'], ['a (m / f)', 'un / une'], ['some (m)', 'du'], ['some (f)', 'de la'], ['some (before vowel)', "de l'"], ['some (plural)', 'des'], ['not any', 'pas de / pas d\''], ['le gâteau →', 'les gâteaux'], ['l\'animal →', 'les animaux'], ['on Mondays', 'le lundi']],
    gens: artB.concat(artG),
    learn: { read: [
      'Every French noun is masculine or feminine — even tables and towns. You can\'t always guess it, so learn every noun WITH its article: la maison, le jardin. Le/un = masculine, la/une = feminine, l\' before a vowel or silent h, les/des = plural.',
      'French needs an article where English often has none. "I like sport" = J\'aime le sport. "Some bread" = du pain, de la viande, de l\'eau, des frites. After a negative, all of these become de: Je ne mange pas de viande.',
      'Plurals usually add -s (silent!). Nouns in -eau and -eu add -x (gâteaux, jeux), -al becomes -aux (animaux), and nouns already ending in -s or -x stay the same (le prix → les prix).'
    ], ex: ['Translate: "I have a brother but I don\'t have a sister."', ['a brother = un frère (masculine).', 'Negative → un/une becomes de.', 'J\'ai un frère mais je n\'ai pas de sœur.'], "J'ai un frère mais je n'ai pas de sœur."],
    tip: 'In Writing Q3 (grammar tasks) and translations, "pas de" after a negative is one of the most tested points.' } });

  /* ---------- 2 · adjectives ---------- */
  const adjG = [
    gen('fr-adj-agree', 1, () => { const [n, a] = pair(), pl = !a[5] && Math.random() < 0.4, ans = phrase(n, a, pl);
      const opts = Array.from(new Set(forms(a).map((f, i) => (a[5] ? `${det(n, pl)} ${f} ${noun(n, pl)}` : `${det(n, pl)} ${noun(n, pl)} ${f}`)))).filter(x => x !== ans);
      const swap = a[5] ? `${det(n, pl)} ${noun(n, pl)} ${a[idx(n[1], pl)]}` : `${det(n, pl)} ${a[idx(n[1], pl)]} ${noun(n, pl)}`;
      const wrongArt = pl ? ans.replace(/^des /, n[1] === 'f' ? 'les ' : 'des ').replace(/^les /, 'les ') : ans.replace(/^(un|une) /, n[1] === 'f' ? 'un ' : 'une ');
      return mc(`"${pl ? 'some' : 'a'} ${a[4].split(',')[0]} ${en(n, pl)}" — which is right?`, ans, opts.concat([swap, wrongArt, ans.replace(/^des /, 'de ')]), [`${noun(n, pl)} is ${n[1] === 'f' ? 'feminine' : 'masculine'}${pl ? ' plural' : ''} → ${a[idx(n[1], pl)]}.`, a[5] ? `${a[0]} is one of the few adjectives that go BEFORE the noun.` : 'Most adjectives go AFTER the noun.'].concat(ans.includes(SPEC_M[a[0]] || '§') ? [`Before a masculine noun starting with a vowel or h, ${a[0]} becomes ${SPEC_M[a[0]]}.`] : [])); }),
    gen('fr-adj-form', 2, () => { const a = pick(A.filter(x => x[0] !== x[1])), k = pick([1, 2, 3]), labels = ['masculine', 'feminine', 'masculine plural', 'feminine plural'];
      return mc(`${a[0]} (${a[4].split(',')[0]}): the ${labels[k]} form is…`, a[k], [a[0] + (k === 1 ? 'e' : k === 2 ? 's' : 'es'), a[0] + 'e', a[0] + 'es', a[1] + 's', a[0]].filter(x => x !== a[k]), [`${a[0]} → ${forms(a).join(' / ')}.`]); }),
    gen('fr-adj-type', 3, () => { const p = pick(people.map(x => N.find(n => n[0] === x))), a = pick(A.filter(x => !x[5] && x[0] !== x[1])), ans = a[idx(p[1], false)];
      const my = p[1] === 'f' && !vowel(p[0]) ? 'Ma' : 'Mon';
      return txt(`Complete: ${my} ${p[0]} est très ___ (${a[0]}).`, [ans], [`${p[0]} is ${p[1] === 'f' ? 'feminine' : 'masculine'} → ${ans}.`, `${a[0]}: ${forms(a).join(' / ')}.`], { marks: 1 }); })
  ];
  const adjB = bank('fr-adjb', [
    Q(1, 'Most French adjectives go…', 'after the noun', ['before the noun', 'at the end of the sentence', 'anywhere'], 'une voiture rouge, un film intéressant. Only a small set go before.'),
    Q(1, 'Which adjective goes BEFORE the noun?', 'petit', ['rouge', 'intéressant', 'sportif'], 'BAGS: Beauty, Age, Goodness, Size → beau, joli, jeune, vieux, nouveau, bon, mauvais, grand, petit, long.'),
    Q(2, 'What is the feminine of "beau"?', 'belle', ['beaue', 'bele', 'beaux'], 'beau → belle; nouveau → nouvelle; vieux → vieille.'),
    Q(2, '"a new flat" =', 'un nouvel appartement', ['un nouveau appartement', 'un appartement nouveau', 'une nouvelle appartement'], 'Before a masculine noun starting with a vowel: nouvel, bel, vieil.'),
    Q(2, 'Make "sportif" feminine:', 'sportive', ['sportife', 'sportifve', 'sportif'], '-f → -ve: sportive, active, positive.'),
    Q(2, 'Make "heureux" feminine:', 'heureuse', ['heureuxe', 'heureuze', 'heureux'], '-x → -se: heureuse, sérieuse, paresseuse.'),
    Q(3, 'Plural of "national" (masculine)?', 'nationaux', ['nationals', 'nationales', 'nationeaux'], '-al → -aux in the masculine plural: nationaux, sociaux. Feminine plural: nationales.'),
    Q(3, '"My sister is taller than my brother." Which is right?', 'Ma sœur est plus grande que mon frère.', ['Ma sœur est plus grand que mon frère.', 'Ma sœur est plus grande de mon frère.', 'Ma sœur est grande plus que mon frère.'], 'plus + adjective + que. The adjective still agrees: grande (sœur is feminine).'),
    Q(3, '"better" (adjective) is…', 'meilleur', ['plus bon', 'mieux', 'plus meilleur'], 'Never "plus bon": bon → meilleur (meilleure, meilleurs). mieux = better as an adverb (Il joue mieux).'),
    Q(2, 'aussi … que means…', 'as … as', ['more … than', 'less … than', 'too … much'], 'Il est aussi grand que moi = He is as tall as me. moins … que = less … than.'),
    Q(3, '"The film is worse than the book." pire is…', 'Le film est pire que le livre.', ['Le film est plus mauvais que livre.', 'Le film est pire de le livre.', 'Le film est mal que le livre.'], 'pire = worse (irregular, on the list). Keep "que" and the article: que le livre.')
  ]);
  const adj = topic({ id: 'fr-adj', title: 'Adjectives & Comparisons', grade: '1–4', spec: ['Adjectives', 'Comparatives'], paper: 'W',
    blurb: 'Adjectives agree with their noun and usually go after it. Plus: bigger, smaller, better, worse.',
    cards: [['Agreement', 'feminine +e · plural +s', 'un livre vert · une maison verte · des livres verts'], ['Patterns', '-e: no change · -x → -se · -f → -ve', '-el → -elle · -en → -enne · -er → -ère · -al → -aux (m pl)'],
      ['Position', 'Most go AFTER: une voiture rouge', 'BAGS go before: beau, jeune, vieux, nouveau, bon, mauvais, grand, petit, joli, long'], ['Irregulars', 'beau/belle · nouveau/nouvelle · vieux/vieille', 'bon/bonne · blanc/blanche · long/longue · gentil/gentille'],
      ['Comparing', 'plus … que (more) · moins … que (less) · aussi … que (as)', 'meilleur = better · pire = worse · mieux = better (adverb)']],
    flash: [['feminine of blanc', 'blanche'], ['feminine of gentil', 'gentille'], ['feminine of travailleur', 'travailleuse'], ['feminine of fier', 'fière'], ['a new flat', 'un nouvel appartement'], ['an old man', 'un vieil homme'], ['more … than', 'plus … que'], ['as … as', 'aussi … que'], ['better (adj)', 'meilleur(e)'], ['worse', 'pire']],
    gens: adjB.concat(adjG),
    learn: { read: [
      'An adjective changes to match its noun: add -e for feminine and -s for plural (both silent in most cases). If it already ends in -e, the feminine doesn\'t change: un garçon timide, une fille timide.',
      'Spelling patterns: -x → -se (heureux, heureuse), -f → -ve (sportif, sportive), -el → -elle, -en → -enne, -er → -ère, and -al → -aux in the masculine plural. A few are irregular and on the list: beau/belle, nouveau/nouvelle, vieux/vieille, bon/bonne, long/longue, blanc/blanche, gentil/gentille.',
      'Most adjectives go after the noun (un film intéressant). A small set — beauty, age, goodness, size — go before: un petit chien, une belle maison. To compare: plus … que, moins … que, aussi … que. bon → meilleur, mauvais → pire.'
    ], ex: ['Translate: "My sister is more sporty than my brother."', ['ma sœur (feminine) → sportive.', 'more … than = plus … que.', 'Ma sœur est plus sportive que mon frère.'], 'Ma sœur est plus sportive que mon frère.'],
    tip: 'When you describe a person in speaking or writing, check: is the person male or female? Adjust EVERY adjective.' } });

  /* ---------- 3 · determiners: possessives, ce/cette, quel ---------- */
  const POSS = [['my', ['mon', 'ma', 'mes']], ['your (tu)', ['ton', 'ta', 'tes']], ['his/her', ['son', 'sa', 'ses']], ['our', ['notre', 'notre', 'nos']], ['your (vous)', ['votre', 'votre', 'vos']], ['their', ['leur', 'leur', 'leurs']]];
  const EN_PL = { woman: 'women', man: 'men', 'friend (female)': 'female friends', 'friend (male)': 'male friends' };
  const en = (n, pl, ctx) => { const e = ctx === 'poss' && n[0] === 'fille' ? 'daughter' : n[2]; if (!pl) return e; if (EN_PL[e]) return EN_PL[e]; const b = e.replace(/ \(.*\)/, ''); return /(ch|sh|s|x)$/.test(b) ? b + 'es' : b + 's'; };
  const possOf = (p, n, pl) => pl ? p[1][2] : (n[1] === 'f' && !vowel(n[0])) ? p[1][1] : p[1][0];
  const detG = [
    gen('fr-det-poss', 1, () => { const p = pick(POSS.slice(0, 3)), n = pick(N), pl = Math.random() < 0.3, ans = `${possOf(p, n, pl)} ${noun(n, pl)}`;
      const other = pick(POSS.slice(0, 3).filter(x => x !== p)), wr = Array.from(new Set(p[1])).map(x => `${x} ${noun(n, pl)}`).filter(x => x !== ans);
      return mc(`"${p[0]} ${en(n, pl, 'poss')}"`, ans, wr.concat([`${possOf(other, n, pl)} ${noun(n, pl)}`]), [`${noun(n, pl)}: ${pl ? 'plural' : n[1] === 'f' ? 'feminine' : 'masculine'} → ${ans}.`].concat(n[1] === 'f' && !pl && vowel(n[0]) ? ['Feminine noun starting with a vowel → mon/ton/son (easier to say): mon amie, mon école.'] : [])); }),
    gen('fr-det-poss2', 2, () => { const p = pick(POSS.slice(3)), n = pick(N), pl = Math.random() < 0.5, ans = `${possOf(p, n, pl)} ${noun(n, pl)}`;
      return mc(`"${p[0]} ${en(n, pl, 'poss')}"`, ans, Array.from(new Set(POSS.slice(3).flatMap(x => x[1]))).map(x => `${x} ${noun(n, pl)}`).filter(x => x !== ans), [`${p[0]} → ${Array.from(new Set(p[1])).join(' / ')}. Only singular vs plural matters.`, `So: ${ans}.`]); }),
    gen('fr-det-dem', 2, () => { const n = pick(N), pl = Math.random() < 0.3, ans = pl ? 'ces' : n[1] === 'f' ? 'cette' : vowel(n[0]) ? 'cet' : 'ce';
      return mc(`"${pl ? 'these/those' : 'this/that'} ${en(n, pl)}": ___ ${noun(n, pl)}`, ans, ['ce', 'cet', 'cette', 'ces'].filter(x => x !== ans), [`ce (m) · cet (m + vowel/h) · cette (f) · ces (plural) → ${ans} ${noun(n, pl)}.`]); }),
    gen('fr-det-quel', 3, () => { const n = pick(N), pl = Math.random() < 0.3, ans = (n[1] === 'f' ? 'quelle' : 'quel') + (pl ? 's' : '');
      return mc(`"Which ${en(n, pl)}?": ___ ${noun(n, pl)} ?`, ans, ['quel', 'quelle', 'quels', 'quelles'].filter(x => x !== ans), [`quel agrees like an adjective: ${ans} ${noun(n, pl)} ?`, 'All four sound the same — the spelling only matters in writing.']); })
  ];
  const detB = bank('fr-detb', [
    Q(1, '"my mother" =', 'ma mère', ['mon mère', 'mes mère', 'moi mère'], 'mère is feminine → ma.'),
    Q(1, '"his sister" AND "her sister" are both…', 'sa sœur', ['son sœur', 'sa sœur (his) / son sœur (her)', 'leur sœur'], 'son/sa/ses agree with the NOUN, not the owner. sa sœur = his OR her sister.'),
    Q(2, '"my friend (female)" =', 'mon amie', ['ma amie', "m'amie", 'mes amie'], 'Before a feminine noun starting with a vowel, use mon, ton, son: mon amie, mon école.'),
    Q(2, 'tout, toute, tous, toutes mean…', 'all / every', ['some', 'each one', 'other'], 'tout le monde = everyone; tous les jours = every day; toute la journée = all day.'),
    Q(2, '"each day" =', 'chaque jour', ['chaques jours', 'chacun jour', 'tout jour'], 'chaque never changes and is always followed by a singular noun.'),
    Q(3, '"every day" =', 'tous les jours', ['tout les jours', 'toutes les jours', 'chaque les jours'], 'jours is masculine plural → tous. Learn it as a time phrase.')
  ]);
  const detT = topic({ id: 'fr-det', title: 'My, This, Which', grade: '1–4', spec: ['Determiners'], paper: 'W',
    blurb: 'Possessives (mon, ma, mes…), this/that (ce, cette, ces), which (quel) and all/every (tout, chaque).',
    cards: [['my / your / his-her', 'mon ma mes · ton ta tes · son sa ses'], ['our / your / their', 'notre nos · votre vos · leur leurs'], ['Agree with the noun', 'sa mère = his mother AND her mother', 'Feminine + vowel → mon: mon amie'],
      ['this / that', 'ce (m) · cet (m + vowel) · cette (f) · ces (pl)'], ['which?', 'quel · quelle · quels · quelles'], ['all / each', 'tout le monde · tous les jours · chaque semaine']],
    flash: [['my (m / f / pl)', 'mon / ma / mes'], ['his / her (m / f / pl)', 'son / sa / ses'], ['our', 'notre / nos'], ['their', 'leur / leurs'], ['this hotel', 'cet hôtel'], ['these songs', 'ces chansons'], ['which film?', 'quel film ?'], ['every day', 'tous les jours'], ['each week', 'chaque semaine'], ['everyone', 'tout le monde']],
    gens: detB.concat(detG),
    learn: { read: [
      'Possessives agree with the thing owned, not the owner: mon frère, ma sœur, mes parents. That is why sa mère can mean "his mother" or "her mother" — mère is feminine, so it is sa either way.',
      'Before a feminine noun starting with a vowel, use mon/ton/son so it flows: mon amie, mon école. notre/votre/leur only change for plural: nos, vos, leurs.',
      'ce/cet/cette/ces = this or that. quel/quelle/quels/quelles = which/what (Quel temps fait-il ?). tous les jours = every day; chaque = each (singular, never changes).'
    ], ex: ['Translate: "Her brother likes this school."', ['her brother → frère is masculine → son frère.', 'this school → école is feminine → cette école.', 'aime + le/la/l\' usually, but here "this" replaces the article.'], 'Son frère aime cette école.'],
    tip: 'Speaking tip: "Dans ma famille, il y a…" — then son/sa for each person you describe.' } });

  /* ---------- 4 · pronouns ---------- */
  const proB = bank('fr-pro', [
    Q(1, 'Which pronoun do you use to talk to a friend?', 'tu', ['vous', 'il', 'on'], 'tu = you (one friend, family, young person). vous = you (adult you don\'t know, or more than one person).'),
    Q(1, 'In the role-play, you speak to an adult you don\'t know. Use…', 'vous', ['tu', 'je', 'on'], 'Formal "you" = vous. The role-play card tells you who you are talking to.'),
    Q(1, '"on" usually means…', 'we (informal) / people in general', ['they (formal)', 'he only', 'you (plural)'], 'On va au cinéma = We\'re going to the cinema. on takes the il/elle verb form.'),
    Q(2, '"Je le regarde." — what is "le"?', 'it / him (the thing being watched)', ['the', 'to him', 'myself'], 'Object pronouns (me, te, le, la) go BEFORE the verb: je le regarde = I watch it/him.'),
    Q(2, '"Je lui parle." means…', 'I speak to him / to her', ['I speak to them', 'I speak about it', 'He speaks to me'], 'lui = to him OR to her (indirect object), before the verb.'),
    Q(2, '"with me" =', 'avec moi', ['avec je', 'avec me', 'avec mon'], 'After a preposition, use moi/toi: avec moi, chez toi, pour moi.'),
    Q(2, 'Mon frère, ___ a seize ans, est sportif.', 'qui', ['que', 'il', 'quoi'], 'qui = who/which, joining two ideas: my brother, who is 16…'),
    Q(3, 'Where does the pronoun go? "I like it" (the film)', "Je l'aime.", ["J'aime le.", "Je aime l'.", "J'aime l'."], 'Object pronoun before the verb, and le → l\' before a vowel: je l\'aime.'),
    Q(3, '"Je ne la vois pas." — where is the pronoun?', 'Between ne and the verb', ['After pas', 'Before ne', 'At the end'], 'ne + pronoun + verb + pas: je ne la vois pas (I don\'t see her/it).'),
    Q(3, '"She gives me a present." =', 'Elle me donne un cadeau.', ['Elle donne me un cadeau.', 'Elle donne moi un cadeau.', 'Elle moi donne un cadeau.'], 'me = (to) me, before the verb.')
  ]);
  const PR = [['je', 'I'], ['tu', 'you (one friend)'], ['il', 'he / it (m)'], ['elle', 'she / it (f)'], ['on', 'we (informal) / one'], ['nous', 'we'], ['vous', 'you (polite or plural)'], ['ils', 'they (m or mixed)'], ['elles', 'they (all female)']];
  const proG = [gen('fr-pro-subj', 1, () => { const p = pick(PR), ds = shuffle(PR.filter(x => x !== p && !(x[1].startsWith('we') && p[1].startsWith('we')) && !(x[1].startsWith('you') && p[1].startsWith('you')) && !(x[1].startsWith('they') && p[1].startsWith('they')))).slice(0, 3);
    return mc(`"${p[0]}" means…`, p[1], ds.map(d => d[1]), [`${p[0]} = ${p[1]}.`]); })];
  const pro = topic({ id: 'fr-pro', title: 'Pronouns', grade: '1–4', spec: ['Pronouns'], paper: 'G',
    blurb: 'I, you, he, she, we — plus it, him, her, to me, with me, and "who". Tu or vous decides the role-play.',
    cards: [['Subject', 'je · tu · il · elle · on · nous · vous · ils · elles'], ['tu or vous?', 'tu = a friend or family', 'vous = an adult you don\'t know, or more than one person'], ['on', '= we (informal) · uses the il/elle form', 'On va en ville.'],
      ['Object (before the verb)', 'me · te · le · la · lui · vous', 'Je le regarde. Elle me parle.'], ['After a preposition', 'moi · toi', 'avec moi · chez toi'], ['qui = who', 'J\'ai une sœur qui s\'appelle Léa.']],
    flash: [['tu vs vous', 'friend vs adult/plural'], ['on', 'we (informal)'], ['ils vs elles', 'mixed/male vs all female'], ['I like it', "je l'aime"], ['to him / to her', 'lui'], ['with me', 'avec moi'], ['at your house', 'chez toi'], ['who (linking)', 'qui']],
    gens: proB.concat(proG),
    learn: { read: [
      'Subject pronouns: je, tu, il, elle, on, nous, vous, ils, elles. Two traps: tu is for a friend or family; vous is for an adult you don\'t know or for more than one person. And on usually means "we" in everyday French — it uses the same verb form as il.',
      'Object pronouns replace a noun and go BEFORE the verb: Je regarde le film → Je le regarde. me, te, le, la (l\' before a vowel) and lui (to him/her).',
      'After a preposition use moi and toi: avec moi, pour toi, chez moi. qui (who) joins two ideas: J\'ai un frère qui s\'appelle Tom.'
    ], ex: ['Translate: "My friends? I see them at school."', ['"them" is not tested at Foundation, so keep it simple and use the noun.', 'Je vois mes amis au collège.', 'For "it/him/her": Je la vois au collège (her).'], 'Je vois mes amis au collège.'],
    tip: 'Role-play cards say if you are talking to a friend (tu) or an adult (vous). Use the right one in your question.' } });

  /* ---------- 5 · prepositions and places ---------- */
  const PLACES = [['cinéma', 'm'], ['parc', 'm'], ['collège', 'm'], ['marché', 'm'], ['restaurant', 'm'], ['supermarché', 'm'], ['musée', 'm'], ['stade', 'm'], ['plage', 'f'], ['piscine', 'f'], ['gare', 'f'], ['bibliothèque', 'f'], ['maison', 'f'], ['montagne', 'f'], ['campagne', 'f'],
    ['hôpital', 'v'], ['aéroport', 'v'], ['église', 'v'], ['hôtel', 'v'], ['université', 'v'], ['magasins', 'p'], ['toilettes', 'p']];
  const aArt = (p) => p[1] === 'm' ? 'au' : p[1] === 'f' ? 'à la' : p[1] === 'v' ? "à l'" : 'aux';
  const COUNTRY = [['France', 'en'], ['Belgique', 'en'], ['Suisse', 'en'], ['Angleterre', 'en'], ['Canada', 'au'], ['Maroc', 'au'], ['Sénégal', 'au'], ['Paris', 'à'], ['Londres', 'à'], ['Lyon', 'à']];
  const POS = [['dans', 'in'], ['sur', 'on'], ['sous', 'under'], ['devant', 'in front of'], ['derrière', 'behind'], ['entre', 'between'], ['près de', 'near'], ['loin de', 'far from'], ['avec', 'with'], ['sans', 'without'], ['chez', "at …'s house"], ['pendant', 'during']];
  const prepG = [
    gen('fr-prep-a', 1, () => { const p = pick(PLACES), a = aArt(p), ans = join(a, p[0]);
      return mc(`"I am going to the ${p[0]}…": Je vais ___ ${p[0]}.`, a, ['au', 'à la', "à l'", 'aux'].filter(x => x !== a), [`à + le = au · à + la = à la · à + l' = à l' · à + les = aux → ${ans}.`]); }),
    gen('fr-prep-c', 2, () => { const c = pick(COUNTRY); return mc(`"I live ___ ${c[0]}"`, c[1], ['en', 'au', 'à'].filter(x => x !== c[1]), [`${c[1]} ${c[0]}.`, 'en + feminine country (most end in -e) · au + masculine country · à + town.'], { three: true }); }),
    gen('fr-prep-pos', 2, () => { const x = pick(POS); return mc(`"${x[0]}" means…`, x[1], POS.filter(y => y !== x).map(y => y[1]), [`${x[0]} = ${x[1]}.`], { say: x[0] }); }),
    gen('fr-prep-type', 3, () => { const p = pick(PLACES), ans = join(aArt(p), p[0]); return txt(`Type: "to the ${p[0]}" (à + the)`, [ans], [`${ans} — à + article contracts.`], { marks: 1 }); })
  ];
  const prepB = bank('fr-prepb', [
    Q(1, '"Paul\'s bag" =', 'le sac de Paul', ['le Paul sac', "Paul's sac", 'le sac à Paul'], 'French has no \'s: le sac de Paul (the bag of Paul).'),
    Q(2, '"the teacher\'s car" =', 'la voiture du professeur', ['la voiture de le professeur', 'le professeur voiture', 'la voiture des professeur'], 'de + le = du: la voiture du professeur.'),
    Q(2, '"in order to learn" =', 'pour apprendre', ['pour apprends', 'pour à apprendre', 'à apprendre pour'], 'pour + infinitive = (in order) to.'),
    Q(2, '"without speaking" =', 'sans parler', ['sans parlant', 'sans parle', 'sans de parler'], 'sans + infinitive. (English uses -ing.)'),
    Q(3, '"I am starting to learn French" (commencer à) =', 'Je commence à apprendre le français.', ['Je commence apprendre le français.', 'Je commence de apprendre le français.', 'Je commence à apprends le français.'], 'Some verbs need à or de before an infinitive: commencer à, essayer de, décider de, arrêter de.'),
    Q(3, '"I play football" vs "I play the guitar" — which prepositions?', 'jouer au foot (à + le) · jouer de la guitare (de)', ['jouer du foot · jouer à la guitare', 'jouer le foot · jouer la guitare', 'jouer en foot · jouer en guitare'], 'à + sports and games · de + instruments.')
  ]);
  const prep = topic({ id: 'fr-prep', title: 'Prepositions & Places', grade: '1–4', spec: ['Prepositions'], paper: 'W',
    blurb: 'au, à la, aux · en France, au Canada, à Paris · de for possession · pour and sans + infinitive.',
    cards: [['to / at the', 'au (le) · à la · à l\' · aux (les)', 'Je vais au cinéma, à la piscine, aux magasins.'], ['of / from the', 'du (le) · de la · de l\' · des (les)', 'la voiture du professeur'],
      ['Countries & towns', 'en + feminine (en France) · au + masculine (au Canada)', 'à + town (à Paris)'], ['Possession', 'le sac de Paul — never \'s'], ['+ infinitive', 'pour apprendre · sans parler', 'commencer à · essayer de · décider de'], ['Position', 'dans · sur · sous · devant · derrière · entre · près de · loin de']],
    flash: [['to the cinema', 'au cinéma'], ['to the beach', 'à la plage'], ['to the hospital', "à l'hôpital"], ['to the shops', 'aux magasins'], ['in France', 'en France'], ['in Canada', 'au Canada'], ['in Paris', 'à Paris'], ["Léa's bag", 'le sac de Léa'], ['in order to', 'pour + infinitive'], ['without', 'sans'], ['near / far from', 'près de / loin de'], ['behind', 'derrière']],
    gens: prepB.concat(prepG),
    learn: { read: [
      'à (to, at, in) and de (of, from) join with le and les: à + le = au, à + les = aux, de + le = du, de + les = des. With la and l\' they stay apart: à la, à l\', de la, de l\'.',
      'Places: en + feminine countries (en France, en Belgique), au + masculine countries (au Canada, au Maroc), à + towns (à Paris). French has no \'s: le sac de Paul.',
      'pour and sans are followed by an infinitive: pour être en forme, sans parler. Some verbs need à or de before another verb: commencer à, essayer de, arrêter de — they are listed with the verb in the vocabulary list.'
    ], ex: ['Translate: "After school, I go to the park with my brother\'s friends."', ['After school = Après le collège.', 'to the park = au parc (à + le).', "my brother's friends = les amis de mon frère."], "Après le collège, je vais au parc avec les amis de mon frère."],
    tip: 'au, à la, aux appear in nearly every sentence about places — get them automatic.' } });

  register('f2', [art1, adj, detT, pro, prep]);
  window.FR_GRAM = { N, A, phrase, POSS, PART };
})();
