/* Lumière — Region 1: Sounds & Spelling. Every sound-symbol correspondence (SSC) in AQA 8652 Appendix 1.
   Example words come from the Foundation vocabulary list. Audio uses the device's French voice. */
(function () {
  const { Q, bank, gen, ids, txt, mc, pick, shuffle, register, topic } = window.FRQ;

  // [id, letters, how it sounds (for an English speaker), example words — AQA's two examples first]
  const SSC = [
    ['sfc', 'silent final consonant', 'Most consonants at the very end of a word are NOT said', ['sommes', 'effort', 'petit', 'grand', 'trop', 'temps', 'sport', 'nous']],
    ['a', 'a', 'Short, open "a" as in "cat" (never "ay")', ['arriver', 'avec', 'ami', 'salle', 'table', 'là']],
    ['i', 'i / y', '"ee" as in "see" — short and crisp', ['physique', 'public', 'ici', 'vie', 'style', 'lycée']],
    ['eu', 'eu (closed)', 'Round your lips for "oo" and say "uh" — as in "deux"', ['deux', 'peu', 'jeu', 'mieux', 'cheveux', 'vieux']],
    ['e', 'e (in small words)', 'A short, soft "uh" — like the "a" in "about"', ['le', 'de', 'ce', 'que', 'me', 'demain']],
    ['o', 'au / eau / closed o / ô', 'A closed "oh" — as in "go", but with no "w" at the end', ['sauf', 'beau', 'chaud', 'hôtel', 'gâteau', 'vélo']],
    ['ou', 'ou', '"oo" as in "food"', ['sous', 'toujours', 'nous', 'jour', 'rouge', 'beaucoup']],
    ['u', 'u', 'Say "ee" with your lips pushed into an "oo" shape — no English sound like it', ['dur', 'connu', 'rue', 'sur', 'musique', 'plus']],
    ['sfe', 'silent final e', 'A final -e is not said (but it makes the consonant before it sound)', ['jeune', 'chaque', 'porte', 'triste', 'belle', 'rouge']],
    ['ee', 'é / -er / -ez', '"ay" as in "day", but short and clean', ['moitié', 'région', 'été', 'aller', 'parler', 'café']],
    ['an', 'en / an / em / am', 'Nasal "on" — like "on" in "song" said through your nose, no "g"', ['immédiatement', 'grand', 'temps', 'enfant', 'campagne', 'chambre']],
    ['on', 'on / om', 'Nasal "ohn" — rounder lips than "an"', ['tomber', 'compétence', 'bon', 'nom', 'maison', 'montagne']],
    ['in', 'ain / in / aim / im', 'Nasal "an" as in "bank" (no k)', ['matin', 'faim', 'pain', 'important', 'vin', 'jardin']],
    ['ai', 'è / ê / ai', 'Open "e" as in "get"', ['vrai', 'collège', 'fête', 'mère', 'frère', 'tête']],
    ['oi', 'oi / oy', '"wa" as in "wagon"', ['mois', 'moyen', 'moi', 'voiture', 'trois', 'noir']],
    ['ch', 'ch', '"sh" as in "shop" — never "tch"', ['chose', 'marché', 'chien', 'chambre', 'chanson', 'chaud']],
    ['c', 'ç and soft c', '"s" — ç always, and c before e or i', ['façon', 'français', 'garçon', 'leçon', 'ici', 'centre']],
    ['qu', 'qu', '"k" — the u is silent', ['banque', 'informatique', 'quand', 'quatre', 'qui', 'musique']],
    ['j', 'j (and soft g)', 'Soft "zh" — like the "s" in "pleasure"', ['jusque', 'jeunesse', 'jour', 'jardin', 'rouge', 'âge']],
    ['tion', '-tion', '"see-on" (nasal on) — not "shun"', ['construction', 'application', 'information', 'natation', 'pollution', 'solution']],
    ['ien', '-ien', '"yan" (nasal) — as in "bien"', ['rien', 'canadien', 'bien', 'chien', 'chrétien']],
    ['ls', 's-liaison', 'A silent final s is said as "z" when the next word starts with a vowel or h', ['nos amis', 'les enfants', 'des hôtels', 'vous avez', 'trois ans']],
    ['lt', 't-liaison', 'A silent final t is said as "t" before a vowel', ['tout à coup', 'petit ami', "c'est un ami", 'il est ici']],
    ['ln', 'n-liaison', 'A final n links onto a vowel', ['bon anniversaire', 'mon ami', 'un enfant', 'on a']],
    ['lx', 'x-liaison', 'A silent final x is said as "z" before a vowel', ['faux ami', 'nouveaux amis', 'deux ans', 'dix ans']],
    ['h', 'h', 'Always silent', ['homme', 'hôpital', 'heure', 'habiter', 'hiver']],
    ['un', 'un', 'Nasal "uhn" (many speakers say it like "in")', ['lundi', 'emprunter', 'un', 'brun']],
    ['gn', '-gn-', '"ny" as in "canyon"', ['campagne', 'gagner', 'montagne', 'ligne', 'signifier']],
    ['r', 'r', 'Made at the back of the throat, a soft gargle — never rolled, never silent', ['rester', 'comprendre', 'rouge', 'frère', 'route', 'Paris']],
    ['oeu', 'open eu / œu', 'Open "uh" — like "ur" in "fur" with no r', ['leur', 'cœur', 'sœur', 'heure', 'jeune', 'peur']],
    ['oo', 'open o', 'Open "o" as in "hot"', ['porte', 'alors', 'école', 'sport', 'bord', 'mort']],
    ['s', '-s-', 'One s between two vowels says "z"; ss and s next to a consonant say "s"', ['chanson', 'maison', 'musique', 'cousin', 'poisson', 'classe']],
    ['th', 'th', 'Just "t" — never the English "th"', ['bibliothèque', 'thème', 'théâtre', 'thé', 'sympathique']],
    ['ill', '-ill- / -ille', '"y" as in "yes" (except ville, mille: "l")', ['brouillard', 'famille', 'fille', 'billet', 'juillet', 'travailleur']],
    ['ail', '-aill- / ail', '"eye" as in "my"', ['taille', 'travail', 'travailler', 'bataille']]
  ];
  const by = (id) => SSC.find(x => x[0] === id);
  const pool = (list) => SSC.filter(x => list.includes(x[0]));
  const VOW = pool(['a', 'i', 'eu', 'e', 'o', 'ou', 'u', 'ee', 'ai', 'oi', 'oeu', 'oo']);
  const NAS = pool(['an', 'on', 'in', 'un', 'ien', 'tion']);
  const CON = pool(['ch', 'c', 'qu', 'j', 'gn', 'r', 'h', 'th', 's', 'ill', 'ail']);
  const SIL = pool(['sfc', 'sfe', 'ls', 'lt', 'ln', 'lx']);
  // bataille is not on the list — keep examples to listed words only in questions
  const words = (x) => x[3].filter(w => w !== 'bataille');
  // The spellings that make each sound — used so a wrong option never secretly contains the right sound
  const G = { a: ['a'], i: ['i', 'y'], eu: ['eu', 'œu'], o: ['au', 'eau', 'ô', 'o'], ou: ['ou'], u: ['u'], ee: ['é', 'er', 'ez'], ai: ['è', 'ê', 'ai'], oi: ['oi', 'oy'], oeu: ['eu', 'œu'], oo: ['o'],
    an: ['an', 'en', 'am', 'em'], on: ['on', 'om'], in: ['in', 'ain', 'aim', 'im'], un: ['un'], ien: ['ien'], tion: ['tion'], ch: ['ch'], c: ['ç', 'ce', 'ci'], qu: ['qu'], j: ['j', 'ge', 'gi', 'gé'],
    gn: ['gn'], r: ['r'], h: ['h'], th: ['th'], s: ['s'], ill: ['ill'], ail: ['ail'] };
  const has = (w, id) => (G[id] || []).some(g => w.toLowerCase().includes(g));
  const usable = (set) => set.filter(x => G[x[0]]);

  // Makers: hear a word → which spelling pattern; which word has this sound; type what you hear
  const soundGens = (prefix, set, silent) => { const U = usable(set), out = [
    gen(`${prefix}-rule`, 1, () => { const x = pick(set), ds = shuffle(set.filter(y => y !== x)).slice(0, 3);
      return mc(`How do you say "${x[1]}"?`, x[2], ds.map(d => d[2]), [`${x[1]}: ${x[2]}.`, `Examples: ${words(x).slice(0, 3).join(', ')}.`], { say: words(x).slice(0, 3).join(', ') }); }),
    gen(`${prefix}-dict`, 3, () => { const x = pick(set), w = pick(words(x));
      return txt('Dictation: listen and type exactly what you hear.', [w], [`"${w}" — the letters "${x[1]}" make the sound you heard.`, 'Check silent endings and accents.'], { say: w, hide: true, marks: 1 }); })];
    if (silent) return out;
    out.push(gen(`${prefix}-has`, 2, () => { const x = pick(U), w = pick(words(x).filter(v => has(v, x[0])));
      const others = shuffle(Array.from(new Set(U.filter(y => y !== x).flatMap(words)))).filter(v => !has(v, x[0]) && !words(x).includes(v)).slice(0, 3);
      return mc(`Which word has the sound "${x[1]}"?`, w, others, [`${w} → ${x[1]}: ${x[2]}.`], { say: w }); }));
    out.push(gen(`${prefix}-hear`, 2, () => { const x = pick(U), w = pick(words(x).filter(v => has(v, x[0]))), ds = shuffle(U.filter(y => y !== x && !has(w, y[0]))).slice(0, 3);
      return mc('Listen. Which sound is in the word you hear?', x[1], ds.map(d => d[1]), [`You heard "${w}": ${x[1]} — ${x[2]}.`], { say: w, hide: true }); }));
    return out; };

  /* ---------- 1 · vowels ---------- */
  const vowB = bank('fr-vow', [
    Q(1, 'Which pair of words both have the "oo" (as in food) sound?', 'nous · jour', ['dur · rue', 'deux · peu', 'beau · chaud'], '"ou" = oo. "u" alone is the tight French u (rue), a different sound.', { say: 'nous, jour' }),
    Q(1, 'In "été", how do you say each é?', 'Like "ay" in "day"', ['Like "ee"', 'Silent', 'Like "e" in "the"'], 'é = "ay": été sounds "ay-tay".', { say: 'été' }),
    Q(1, 'How do you say "oi" in "trois" and "moi"?', '"wa"', ['"oy" as in "boy"', '"oh-ee"', '"ee"'], 'oi = "wa": trois = "trwa", moi = "mwa".', { say: 'trois, moi' }),
    Q(2, 'Which word does NOT have the "ay" sound (é / -er / -ez)?', 'mère', ['parler', 'café', 'vous avez'], 'è (mère) is the open "e" of "get". é, -er, -ez = "ay".', { say: 'mère, parler, café' }),
    Q(2, 'Why do "rue" and "roue" (wheel) sound different?', 'u is said with tight round lips and "ee"; ou is "oo"', ['They are said the same', 'The e changes the sound', 'roue has a silent r'], 'u vs ou is the most important vowel pair in dictation. Practise: dur / toujours.', { say: 'rue, toujours' }),
    Q(2, 'Which spelling makes the "oh" sound in "chaud", "beau" and "hôtel"?', 'au, eau and ô', ['ou, u and ô', 'eu, au and o', 'oi, eau and ô'], 'au, eau, ô (and o at the end of a syllable, as in vélo) = closed "oh".', { say: 'chaud, beau, hôtel' }),
    Q(3, 'You hear a word that sounds like "shuh-vuh". Which spelling is it?', 'cheveux', ['chevaux', 'chevreux', 'cheveu'], ['ch = sh; eu = "uh" with round lips; final -x is silent.', 'cheveux = hair (plural, on the list).'], { say: 'cheveux' }),
    Q(3, 'Which word has the OPEN "eu" (like "fur"), not the closed one in "deux"?', 'sœur', ['peu', 'jeu', 'mieux'], 'eu/œu before a sounded consonant is usually open: sœur, leur, heure, peur. At the end of a word it is closed: peu, jeu, deux.', { say: 'sœur, peu' })
  ]);
  const vow = topic({ id: 'fr-ssc1', title: 'Vowel Sounds', grade: '1–3', spec: ['SSC sounds', 'P1 Dictation'], paper: 'L',
    blurb: 'French vowels are short, pure and never slide. Get these twelve right and dictation becomes easy marks.',
    cards: [['The pure vowels', 'a = "a" in cat · i/y = "ee"', 'French vowels never slide like English "ay-ee".'], ['u vs ou', 'u (dur, rue) = say "ee" with round lips', 'ou (nous, jour) = "oo"'],
      ['The "ay" family', 'é, -er, -ez all = "ay"', 'été · parler · vous avez'], ['The "e" in "get"', 'è, ê, ai = open e', 'mère · fête · vrai'],
      ['oh and wa', 'au / eau / ô = "oh" · oi = "wa"', 'beau · chaud · trois · voiture'], ['eu', 'closed: deux, peu · open: sœur, heure', 'Round your lips and say "uh".']],
    flash: [['ou', '"oo" — nous, jour'], ['u', 'tight "ee" with round lips — rue, dur'], ['é / -er / -ez', '"ay" — été, parler, avez'], ['è / ê / ai', 'open e — mère, fête, vrai'], ['au / eau / ô', '"oh" — chaud, beau, hôtel'], ['oi', '"wa" — moi, trois'], ['eu (deux)', 'round lips + "uh"'], ['e in le, de, que', 'short "uh"']],
    gens: vowB.concat(soundGens('fr-vowg', VOW)),
    learn: { read: [
      'Two tasks test your pronunciation directly: the dictation in Paper 1 (8 marks — you write down short French sentences you hear) and reading aloud in Paper 2. AQA lists the exact sound-spelling rules you need. This region teaches every one.',
      'French vowels are short and pure. English speakers slide ("no" becomes "noh-oo"); French doesn\'t. The two that matter most: u (rue, dur — say "ee" but push your lips into a tight circle) and ou (nous, jour — "oo"). Mixing them up changes the word.',
      'The "ay" sound has three common spellings: é, -er at the end of a verb, and -ez. So "parler", "parlé" and "parlez" all sound the same — in dictation, the grammar tells you which one to write.'
    ], ex: ['You hear "zhuh suee"… "Je suis allé au café". How do you spell "allé"?', ['"ay" at the end could be é, -er or -ez.', 'After "je suis", you need a past participle → é.', 'So: allé (je suis allé = I went).'], 'allé — the grammar chooses between é / -er / -ez'],
    tip: 'Press Play, then Slow. Say every word out loud yourself — your mouth learns the sound faster than your eyes.' } });

  /* ---------- 2 · nasals & consonants ---------- */
  const nasB = bank('fr-nas', [
    Q(1, 'How do you say "ch" in "chien" and "chose"?', '"sh" as in shop', ['"tch" as in chip', '"k" as in kite', '"zh" as in pleasure'], 'French ch = "sh". chien = "shyan".', { say: 'chien, chose' }),
    Q(1, 'How do you say "qu" in "quatre" and "banque"?', '"k"', ['"kw" as in queen', '"ch"', '"g"'], 'qu = "k". The u is silent.', { say: 'quatre, banque' }),
    Q(1, 'The letter h in "homme" and "hôpital" is…', 'silent', ['said like English h', 'said like k', 'said like ch'], 'h is always silent in French: l\'homme, l\'hôpital.', { say: "l'homme, l'hôpital" }),
    Q(1, 'How do you say "th" in "thé" and "théâtre"?', '"t"', ['English "th"', '"s"', '"f"'], 'th = t. thé = "tay".', { say: 'thé, théâtre' }),
    Q(2, 'How do you say "-tion" in "information"?', '"see-on" (nasal on)', ['"shun"', '"tee-on"', '"tion" as in English'], '-tion = "see-ohn". information = "an-for-ma-see-ohn".', { say: 'information' }),
    Q(2, 'Which word has the "gn" sound ("ny" as in canyon)?', 'montagne', ['magasin', 'garçon', 'église'], 'gn = "ny": montagne, campagne, gagner, ligne.', { say: 'montagne' }),
    Q(2, 'Why is the s in "maison" said like a "z"?', 'One s between two vowels sounds "z"', ['s is always "z" in French', 'The n changes it', 'It comes before -on'], 'One s between vowels = z (maison, musique, cousin). ss = s (poisson, classe).', { say: 'maison, poisson' }),
    Q(2, 'Which pair are both said with "y" (as in yes) for the "ill"?', 'fille · famille', ['ville · mille', 'fille · ville', 'mille · famille'], 'ill usually = "y". The exceptions on the list: ville and mille say "l".', { say: 'fille, famille, ville, mille' }),
    Q(3, 'Which three nasal sounds are in "un bon vin blanc"?', 'un · on · in · an — four nasals', ['There are no nasals', 'Only "on"', 'Only "an" and "on"'], ['un (uhn) · bon (ohn) · vin (an as in bank) · blanc (on).', 'A vowel + n/m at the end of a syllable is nasal: you don\'t say the n.'], { say: 'un bon vin blanc' }),
    Q(3, 'Is the n said in "bonne" (good, feminine)?', 'Yes — when n is doubled or followed by a vowel, it is NOT nasal', ['No — it is always nasal', 'Only in the plural', 'Only before a vowel in the next word'], 'bon = nasal "bohn"; bonne = "bonn" (the n is said). Same with an/année, plein/pleine.', { say: 'bon, bonne' })
  ]);
  const nas = topic({ id: 'fr-ssc2', title: 'Nasals & Tricky Letters', grade: '2–4', spec: ['SSC sounds', 'P2 Read aloud'], paper: 'S',
    blurb: 'The four nasal sounds, plus ch, qu, gn, th, h, ç, j, r and -ill-. The sounds that give away an English accent.',
    cards: [['Nasals', 'Vowel + n/m (end of syllable) = nasal: say it through your nose, NO n.', 'an/en · on · in/ain · un'], ['Not nasal', 'nn, mm, or n + vowel = say the n', 'bon → bonne · an → année'],
      ['Consonants', 'ch = sh · qu = k · th = t · h = silent', 'gn = ny · ç = s · j = zh'], ['s and ill', 'vowel-s-vowel = z (maison)', 'ill = y (fille) — not ville, mille'], ['-tion', '"see-on" — never "shun"', 'natation · pollution']],
    flash: [['an / en / am / em', 'nasal "on" — grand, temps'], ['on / om', 'nasal "ohn" — bon, nom'], ['in / ain / aim / im', 'nasal "an" (bank) — vin, pain, faim'], ['un', 'nasal "uhn" — lundi'], ['ch', 'sh'], ['qu', 'k'], ['gn', 'ny — montagne'], ['th', 't — thé'], ['h', 'silent'], ['-tion', 'see-on'], ['-ill-', 'y — fille (but ville, mille = l)'], ['ç', 's — garçon']],
    gens: nasB.concat(soundGens('fr-nasg', NAS.concat(CON))),
    learn: { read: [
      'A nasal vowel is a vowel said through your nose, with no n or m sound after it. It happens when a vowel is followed by n or m and then a consonant or the end of the word: grand, bon, vin, un.',
      'There are four to know. an/en/am/em ("on" — grand, temps), on/om ("ohn" — bon, nom), in/ain/aim/im ("an" as in bank — vin, pain, faim), and un ("uhn" — lundi). If the n is doubled or followed by a vowel, it is NOT nasal: bon → bonne, an → année.',
      'Consonant rules: ch = sh, qu = k, th = t, h is silent, gn = ny, ç (and c before e/i) = s, j (and g before e/i) = the "s" in pleasure, and one s between vowels = z.'
    ], ex: ['Read aloud: "Mon cousin a une chambre à la campagne."', ['mon: nasal "ohn". cousin: s between vowels = z, -in nasal.', 'chambre: ch = sh, am nasal. campagne: am nasal, gn = ny, final e silent.', 'Link "cousin a": no liaison needed; keep it smooth.'], '"mohn koo-zan a ün shombr a la kom-pany"'],
    tip: 'In the read-aloud, words you\'ve never seen still follow these rules. Decode letter-by-letter with the rules — don\'t guess from English.' } });

  /* ---------- 3 · silent letters & liaison ---------- */
  const silB = bank('fr-sil', [
    Q(1, 'Which letters are silent in "petit"?', 'the final t', ['the p', 'the first t', 'none'], 'Final consonants are usually silent: petit = "puh-tee".', { say: 'petit' }),
    Q(1, 'Which letter is silent in "chaque"?', 'the final e (and the u after q)', ['the c', 'the a', 'none'], 'A final -e is silent. qu = k.', { say: 'chaque' }),
    Q(1, 'Is the s said in "nous"?', 'No — final s is silent', ['Yes, like "s"', 'Yes, like "z"', 'Only in questions'], 'nous = "noo". But in "nous avons" it links as "z".', { say: 'nous' }),
    Q(2, 'In "les amis", how do you say the s of "les"?', 'As "z", linked to amis: "lay-zami"', ['Silent', 'As "s"', 'As "sh"'], 'Liaison: a silent final s is said as "z" before a vowel.', { say: 'les amis' }),
    Q(2, 'In "deux ans", what happens to the x?', 'It is said as "z": "duh-zon"', ['It stays silent', 'It is said as "ks"', 'It is said as "s"'], 'x-liaison = z: deux ans, dix ans, six heures.', { say: 'deux ans' }),
    Q(2, 'In "mon ami", how is the n linked?', 'The n joins the next word: "moh-nami"', ['The n is dropped', 'You pause between the words', 'The n becomes m'], 'n-liaison: mon ami, un enfant, bon anniversaire.', { say: 'mon ami' }),
    Q(2, 'Which final consonants are often SAID? (Think "careful")', 'c, r, f, l', ['s, t, x, d', 'all of them', 'none of them'], 'CaReFuL: c, r, f, l are often sounded at the end (avec, sur, neuf, seul). But -er verbs: the r is silent.', { say: 'avec, sur, neuf, seul' }),
    Q(3, 'In "ils parlent", the ending -ent is…', 'silent — "eel parl"', ['said "ent"', 'said "on"', 'said "ay"'], ['-ent on a verb (ils/elles form) is completely silent.', 'In dictation, the subject "ils" tells you to write -ent.'], { say: 'ils parlent' }),
    Q(3, 'Which is NEVER a place for liaison?', 'after "et" (and)', ['after "les"', 'after "nous"', 'after "un"'], 'Never link after et: "et un" = "ay uhn". Also never before h in a few words — not tested at Foundation.', { say: 'et un ami' })
  ]);
  const sil = topic({ id: 'fr-ssc3', title: 'Silent Letters & Liaison', grade: '2–4', spec: ['SSC sounds', 'P1 Dictation', 'P2 Read aloud'], paper: 'L',
    blurb: 'Half of French spelling is silent. Know which letters you don\'t say — and when a silent letter wakes up and links.',
    cards: [['Silent endings', 'Most final consonants are silent: petit, grand, trop, nous.', 'Final -e is silent: jeune, porte.'], ['CaReFuL', 'Final c, r, f, l are usually said: avec, sur, neuf, seul.', 'But -er verbs: parler = "par-lay".'],
      ['-ent on verbs', 'ils parlent = "eel parl"', 'Silent — but you must write it.'], ['Liaison', 'Silent s/x → "z" before a vowel: les amis, deux ans', 'Silent t → "t": petit ami · n links: mon ami'], ['No liaison', 'Never after et.']],
    flash: [['petit', 'final t silent'], ['les amis', '"lay-zami" (s → z)'], ['deux ans', '"duh-zon" (x → z)'], ['mon ami', '"moh-nami"'], ['ils parlent', '-ent silent'], ['CaReFuL', 'final c r f l usually said'], ['et + vowel', 'no liaison']],
    gens: silB.concat(soundGens('fr-silg', SIL, true)),
    learn: { read: [
      'French writing keeps letters that stopped being said centuries ago. In the dictation you hear the sound and must write the silent letters too — that is exactly what the 8 marks test.',
      'Most final consonants are silent (petit, grand, trop, nous). Remember CaReFuL: final c, r, f and l are usually said (avec, sur, neuf, seul) — except the r in -er verbs. A final -e is silent, and -ent on a verb (ils parlent) is silent.',
      'Liaison: when a word ending in a silent consonant is followed by a word starting with a vowel or silent h, the consonant wakes up and joins the next word. s and x sound "z" (les amis, deux ans), t sounds "t" (petit ami), n links (mon ami).'
    ], ex: ['Dictation. You hear: "eel-zon duh-zon-fon". Write it.', ['"eel-zon" = ils + ont (s-liaison makes the z).', '"duh-zon-fon" = deux enfants (x-liaison makes the z; final -ts silent).', 'Grammar check: ils → ont; deux → plural noun with -s.'], 'Ils ont deux enfants.'],
    tip: 'In dictation, write what the grammar needs, not just what you hear: plural nouns need -s, ils/elles verbs need -ent, feminine adjectives need -e.' } });

  register('f1', [vow, nas, sil]);
})();
