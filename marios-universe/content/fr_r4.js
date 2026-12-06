/* Lumière — Region 4: Past & Future. Perfect tense with avoir and être, the imperfect (je/tu/il/elle/on — all Foundation needs),
   the near future (aller + infinitive — the only future tense at Foundation), and using three tenses together. */
(function () {
  const F = window.FRQ, { Q, bank, gen, txt, self, mc, pick, shuffle, register, topic, conj, present, pp, perfect, imperfect, future, usesEtre, agree, IRR, base, REFL } = F;
  const PHR = window.FR_PHR, { EN_P } = window.FR_EN, UNIQ = PHR.filter(p => p[2] !== p[4]);
  const cap = (x) => x[0].toUpperCase() + x.slice(1);
  const G = { je: 'm', tu: 'm', il: 'm', elle: 'f', on: 'mp', nous: 'mp', vous: 'mp', ils: 'mp', elles: 'fp' };
  const pcSent = (ph, s) => cap(perfect(ph[0], s, G[s])) + ' ' + ph[1] + '.';
  const enPast = (ph, s) => `${EN_P[s]} ${ph[4]}`;
  const enUsed = (ph, s) => `${EN_P[s]} used to ${ph[2]}`;
  const enFut = (ph, s) => `${EN_P[s]} ${s === 'je' ? 'am' : s === 'il' || s === 'elle' ? 'is' : 'are'} going to ${ph[2]}`;
  const enPres = (ph, s) => `${EN_P[s]} ${s === 'il' || s === 'elle' ? ph[3] : ph[2]}`;

  const AV = ['jouer', 'regarder', 'manger', 'écouter', 'travailler', 'acheter', 'visiter', 'choisir', 'finir', 'attendre', 'vendre', 'perdre', 'prendre', 'comprendre', 'apprendre', 'ouvrir', 'traduire',
    'faire', 'avoir', 'être', 'lire', 'écrire', 'voir', 'boire', 'mettre', 'dire', 'recevoir', 'courir', 'croire', 'suivre', 'pouvoir', 'vouloir', 'devoir', 'vivre'];
  const ET = ['aller', 'venir', 'devenir', 'revenir', 'arriver', 'partir', 'sortir', 'entrer', 'rentrer', 'rester', 'tomber', 'monter', 'descendre', 'retourner', 'mourir'];

  /* ---------- 1 · perfect tense with avoir ---------- */
  const ppWrong = (inf) => { const b = base(inf), p = pp(inf), st = b.replace(/(er|ir|re|oir)$/, '');
    return Array.from(new Set([st + 'é', st + 'i', st + 'u', b, st + 'ez', st + 'is'])).filter(x => x !== p); };
  const pc1G = [
    gen('fr-pc1-pp', 1, () => { const v = pick(AV); return mc(`Past participle of "${v}"?`, pp(v), shuffle(ppWrong(v)), [`${v} → ${pp(v)}.`, /er$/.test(v) && v !== 'être' ? '-er verbs: -é.' : 'Learn this one: ' + pp(v) + '.']); }),
    gen('fr-pc1-sent', 2, () => { const ph = pick(PHR.filter(p => !usesEtre(p[0]))), s = pick(['je', 'il', 'elle', 'nous', 'ils']), ans = pcSent(ph, s), p = pp(ph[0]);
      const wrong = [cap(F.subj(s, IRR['être'][F.SUBJ.find(x => x[0] === s)[1]])) + ' ' + p + ' ' + ph[1] + '.', cap(F.subj(s, IRR['avoir'][F.SUBJ.find(x => x[0] === s)[1]])) + ' ' + ph[0] + ' ' + ph[1] + '.', cap(conj(ph[0], s)) + ' ' + ph[1] + '.'];
      return mc(`"${cap(enPast(ph, s))}" =`, ans, wrong, ['Perfect tense = avoir (present) + past participle.', `${ph[0]} → ${p}. So: ${ans}`]); }),
    gen('fr-pc1-type', 3, () => { const v = pick(AV.filter(x => x !== 'être')), s = pick(['je', 'tu', 'il', 'elle', 'nous', 'vous', 'ils']), ans = perfect(v, s);
      return txt(`Type the perfect tense: ${s} + ${v}`, [ans], [`${s} → ${ans.split(' ').slice(0, -1).join(' ')} (avoir) + ${pp(v)}.`], { marks: 1 }); })
  ];
  const pc1B = bank('fr-pc1b', [
    Q(1, 'The perfect tense is made of…', 'avoir or être (present) + past participle', ['the infinitive + -ait', 'aller + infinitive', 'the present tense only'], 'j\'ai joué = I played / I have played.'),
    Q(1, '"J\'ai mangé" means…', 'I ate / I have eaten', ['I eat', 'I used to eat', 'I am going to eat'], 'The perfect = a finished action in the past.'),
    Q(2, 'Past participle of "faire"?', 'fait', ['faisé', 'fai', 'faire'], 'Irregular: faire → fait, être → été, avoir → eu.'),
    Q(2, '"I have been to France" =', "J'ai été en France.", ['Je suis été en France.', "J'ai étais en France.", 'Je suis en France.'], 'été (from être) goes with avoir: j\'ai été.'),
    Q(2, '"Last weekend I saw a film" =', "Le week-end dernier, j'ai vu un film.", ["Le week-end dernier, je vois un film.", "Le week-end dernier, j'ai voir un film.", "Le week-end dernier, je suis vu un film."], 'voir → vu. A past time phrase + the perfect tense.'),
    Q(3, '"I didn\'t eat" =', "Je n'ai pas mangé.", ["Je ne mangé pas.", "Je n'ai mangé pas.", "Je pas ai mangé."], 'ne … pas goes round avoir.'),
    Q(3, '"She has read the book" =', 'Elle a lu le livre.', ['Elle a lit le livre.', 'Elle est lu le livre.', 'Elle a lire le livre.'], 'lire → lu (irregular).')
  ]);
  const pc1 = topic({ id: 'fr-pc1', title: 'Perfect Tense with avoir', grade: '2–4', spec: ['Perfect tense'], paper: 'W',
    blurb: 'What you did: j\'ai joué, j\'ai mangé, j\'ai vu. The past tense you need for every exam paper.',
    cards: [['Recipe', 'subject + avoir + past participle', "j'ai joué · il a fini · nous avons vendu"], ['Participles', '-er → -é (joué) · -ir → -i (fini)', '-re → -u (vendu)'],
      ['Irregular (must learn)', 'faire → fait · être → été · avoir → eu', 'prendre → pris · voir → vu · lire → lu · boire → bu · écrire → écrit · mettre → mis · dire → dit'], ['Meaning', "j'ai joué = I played AND I have played"], ['Negative', "Je n'ai pas joué."]],
    flash: [['I played', "j'ai joué"], ['I finished', "j'ai fini"], ['I sold', "j'ai vendu"], ['I did / made', "j'ai fait"], ['I took', "j'ai pris"], ['I saw', "j'ai vu"], ['I read (past)', "j'ai lu"], ['I drank', "j'ai bu"], ['I wrote', "j'ai écrit"], ['I had', "j'ai eu"], ['I have been', "j'ai été"]],
    gens: pc1B.concat(pc1G),
    learn: { read: [
      'The perfect tense (passé composé) says what happened: j\'ai joué = I played or I have played. Recipe: subject + present tense of avoir + past participle.',
      'Past participles: -er verbs → -é (jouer → joué), choisir/partir-type -ir verbs → -i (fini, choisi), entendre-type -re verbs → -u (vendu, attendu). The common irregulars must be learnt: fait, été, eu, pris, vu, lu, bu, écrit, mis, dit.',
      'Because joué, jouer and jouez all sound the same, the dictation tests whether you can choose: after j\'ai it must be the participle (-é).'
    ], ex: ['Translate: "Yesterday I took the bus and I bought a present."', ['Yesterday = hier. I took = j\'ai pris (irregular).', 'I bought = j\'ai acheté (-er → -é).'], "Hier, j'ai pris le bus et j'ai acheté un cadeau."],
    tip: 'Start past-tense answers with a time phrase: hier, le week-end dernier, l\'année dernière.' } });

  /* ---------- 2 · perfect tense with être ---------- */
  const pc2G = [
    gen('fr-pc-aux', 1, () => { const v = pick(AV.concat(ET).filter(x => x !== 'être' && x !== 'avoir')), s = pick(['je', 'il', 'elle', 'nous', 'ils']), p = F.SUBJ.find(x => x[0] === s)[1], et = usesEtre(v);
      const right = et ? IRR['être'][p] : IRR['avoir'][p], wrong = et ? IRR['avoir'][p] : IRR['être'][p];
      return mc(`Perfect tense of ${v}: ${s} ___ ${et ? agree(pp(v), G[s]) : pp(v)}`, right, [wrong], [et ? `${v} is one of the être verbs (movement / change of state).` : `${v} takes avoir — most verbs do.`, `${perfect(v, s, G[s])}.`]); }),
    gen('fr-pc2-agree', 2, () => { const v = pick(ET), s = pick(['je (Léa)', 'il', 'elle', 'nous (boys)', 'ils', 'elles']), sb = s.split(' ')[0], g = s === 'je (Léa)' ? 'f' : G[sb];
      const p = pp(v), ans = agree(p, g), opts = [p, p + 'e', p + 's', p + 'es'].filter(x => x !== ans);
      return mc(`${s === 'je (Léa)' ? 'Léa says' : 'Agreement'}: ${perfect(v, sb, 'm').replace(/\S+$/, '___')} (${v})`, ans, opts, ['With être, the participle agrees with the subject like an adjective:', 'masculine: — · feminine: -e · masc. plural: -s · fem. plural: -es.', `So: ${ans}.`]); }),
    gen('fr-pc2-sent', 2, () => { const ph = pick(PHR.filter(p => usesEtre(p[0]))), s = pick(['je', 'il', 'elle', 'nous', 'ils', 'elles']), ans = pcSent(ph, s), p = F.SUBJ.find(x => x[0] === s)[1];
      const wrong = [cap(F.subj(s, IRR['avoir'][p])) + ' ' + pp(ph[0]) + ' ' + ph[1] + '.', cap(F.subj(s, IRR['être'][p])) + ' ' + ph[0] + ' ' + ph[1] + '.', cap(conj(ph[0], s)) + ' ' + ph[1] + '.'];
      return mc(`"${cap(enPast(ph, s))}"${s === 'elles' ? ' (girls)' : ''} =`, ans, wrong, [`${ph[0]} uses être.`, `So: ${ans}`]); }),
    gen('fr-pc2-type', 3, () => { const v = pick(ET), s = pick(['je', 'il', 'elle', 'nous', 'ils', 'elles']), g = G[s], ans = perfect(v, s, g), alt = s === 'je' ? [perfect(v, s, 'f')] : s === 'nous' ? [perfect(v, s, 'fp')] : [];
      return txt(`Type the perfect tense: ${s} + ${v}${s === 'je' || s === 'nous' ? '' : ''}`, [ans].concat(alt), [`${v} takes être: ${ans}.`, s === 'je' || s === 'nous' ? 'A girl writes the -e (je suis allée) — both are accepted here.' : 'The participle agrees with the subject.'], { marks: 1 }); })
  ];
  const pc2B = bank('fr-pc2b', [
    Q(1, 'Which verbs take être in the perfect tense?', 'Verbs of movement/change (aller, venir, partir…) and all reflexive verbs', ['All -er verbs', 'Only être itself', 'Verbs ending in -ir'], 'Remember DR MRS VANDERTRAMP — or "the house of être": aller, venir, arriver, partir, entrer, sortir, monter, descendre, rester, tomber, naître, mourir (+ re- versions).'),
    Q(1, '"I went" (a boy) =', 'je suis allé', ["j'ai allé", 'je suis allée', 'je vais allé'], 'aller takes être: je suis allé (boy), je suis allée (girl).', { say: 'je suis allé' }),
    Q(2, '"She arrived" =', 'elle est arrivée', ['elle a arrivé', 'elle est arrivé', 'elle est arrivés'], 'être + agreement: feminine → -e.'),
    Q(2, '"We stayed at home" (mixed group) =', 'Nous sommes restés à la maison.', ['Nous avons resté à la maison.', 'Nous sommes resté à la maison.', 'Nous sommes restées à la maison.'], 'rester takes être. Mixed group → masculine plural -s.'),
    Q(2, 'DR MRS VANDERTRAMP — what does the V stand for?', 'venir', ['voir', 'vouloir', 'vivre'], 'Devenir, Revenir, Mourir, Retourner, Sortir, Venir, Aller, Naître, Descendre, Entrer, Rentrer, Tomber, Rester, Arriver, Monter, Partir.'),
    Q(3, '"My sisters went out" =', 'Mes sœurs sont sorties.', ['Mes sœurs ont sorti.', 'Mes sœurs sont sortis.', 'Mes sœurs sont sortie.'], 'sortir + être; feminine plural → -es.'),
    Q(3, '"He got up early" =', "Il s'est levé tôt.", ['Il a levé tôt.', 'Il est levé tôt.', "Il s'a levé tôt."], 'Reflexive verbs use être: il s\'est levé.')
  ]);
  const pc2 = topic({ id: 'fr-pc2', title: 'Perfect Tense with être', grade: '3–5', spec: ['Perfect tense', 'Reflexives'], paper: 'W',
    blurb: 'Je suis allé(e), elle est partie, nous sommes restés. The movement verbs, and making them agree.',
    cards: [['Which verbs?', 'Movement & change: aller, venir, arriver, partir', 'entrer, sortir, monter, descendre, rester, tomber, mourir + re- verbs + ALL reflexives'], ['DR MRS VANDERTRAMP', 'Devenir Revenir Mourir Retourner Sortir', 'Venir Aller Naître Descendre Entrer Rentrer Tomber Rester Arriver Monter Partir'],
      ['être', 'je suis · tu es · il/elle est', 'nous sommes · vous êtes · ils/elles sont'], ['Agreement', 'il est allé · elle est allée', 'ils sont allés · elles sont allées'], ['Participles', 'venu · parti · sorti · descendu · mort', 'all others in the list are -é']],
    flash: [['I went (boy / girl)', 'je suis allé / allée'], ['she arrived', 'elle est arrivée'], ['they left (boys)', 'ils sont partis'], ['they left (girls)', 'elles sont parties'], ['we stayed', 'nous sommes restés'], ['he came', 'il est venu'], ['she fell', 'elle est tombée'], ['I went out', 'je suis sorti(e)'], ['he got up', "il s'est levé"]],
    gens: pc2B.concat(pc2G),
    learn: { read: [
      'About 16 verbs — mostly about movement — and all reflexive verbs make the perfect tense with être instead of avoir: je suis allé, elle est partie, il s\'est levé. Learn them with DR MRS VANDERTRAMP or picture a house: you arrive, go in, go up, come down, go out, leave…',
      'With être, the past participle agrees with the subject like an adjective: add -e for feminine, -s for plural, -es for feminine plural. Il est arrivé, elle est arrivée, ils sont arrivés, elles sont arrivées. If you are a girl, write je suis allée.',
      'You cannot hear most agreements (allé and allée sound the same), so they are a writing and dictation skill. Check: who is the subject? Male, female, plural?'
    ], ex: ['Translate: "Last summer my sister and I went to France. We stayed in a hotel."', ['my sister and I = nous. aller → être: nous sommes allé(e)s.', 'If the speaker is a boy, mixed group → allés.', 'stayed = rester → être: nous sommes restés.'], "L'été dernier, ma sœur et moi sommes allés en France. Nous sommes restés dans un hôtel."],
    tip: 'Free marks: in the writing paper, use one être verb (je suis allé(e)…) and one avoir verb (j\'ai visité…) in your past-tense bullet.' } });

  /* ---------- 3 · imperfect ---------- */
  const IMV = ['jouer', 'regarder', 'habiter', 'aimer', 'manger', 'aller', 'faire', 'avoir', 'être', 'travailler', 'prendre', 'choisir', 'lire', 'boire', 'vouloir', 'pouvoir'];
  const impG = [
    gen('fr-imp-pick', 1, () => { const v = pick(IMV), s = pick(['je', 'tu', 'il', 'elle', 'on']), ans = imperfect(v, s), stem = ans.split(' ').pop().replace(/(ais|ait)$/, '');
      const sub = (x) => F.subj(s, x), wrong = [sub(stem + (s === 'je' || s === 'tu' ? 'ait' : 'ais')), sub(stem + 'aient'), conj(v, s), perfect(v, s, G[s])].filter(x => x !== ans);
      return mc(`Imperfect (was …ing / used to): ${s} + ${v}`, ans, shuffle(wrong), [`Stem = nous form minus -ons (${present(base(v))[3]} → ${v === 'être' ? 'ét-' : stem.replace(/^.*?(\S+)$/, '$1') + '-'}).`, 'Endings: je -ais, tu -ais, il/elle/on -ait.', `So: ${ans}.`]); }),
    gen('fr-imp-mean', 2, () => { const ph = pick(UNIQ), s = pick(['je', 'il', 'elle']), fr = cap(imperfect(ph[0], s)) + ' ' + ph[1] + '.';
      return mc(`"${fr}" means…`, enUsed(ph, s), [enPast(ph, s), enPres(ph, s), enFut(ph, s)], ['-ais / -ait = the imperfect: "used to" or "was …ing".'], { say: fr }); }),
    gen('fr-imp-type', 3, () => { const v = pick(IMV), s = pick(['je', 'tu', 'il', 'elle']), ans = imperfect(v, s);
      return txt(`Type the imperfect: ${s} + ${v} (used to…)`, [ans], [`${ans} — stem from "nous ${present(base(v))[3]}", ending -${ans.endsWith('ait') ? 'ait' : 'ais'}.`], { marks: 1 }); })
  ];
  const impB = bank('fr-impb', [
    Q(1, '"C\'était" means…', 'it was', ['it is', 'it will be', 'there was'], 'c\'était + adjective = it was … : C\'était génial !', { say: "C'était génial !" }),
    Q(1, '"Il y avait" means…', 'there was / there were', ['there is', 'there will be', 'he had'], 'il y a (there is) → il y avait (there was) → il y aura (there will be).'),
    Q(2, 'When do you use the imperfect?', 'For "used to", "was …ing" and descriptions in the past', ['For single finished actions', 'For the future', 'For orders'], 'Quand j\'étais petit, je jouais au foot (used to). C\'était super (description).'),
    Q(2, '"When I was little" =', "Quand j'étais petit(e)", ['Quand je suis petit', "Quand j'ai été petit", 'Quand je serai petit'], 'étais = imperfect of être. A brilliant opener for a past-tense answer.'),
    Q(3, 'Perfect or imperfect? "Hier, j\'___ un film. C\'___ nul."', "ai regardé · était", ['regardais · a été', 'ai regardé · a été', 'regardais · était'], 'Single finished action → perfect (j\'ai regardé). Opinion/description of it → imperfect (c\'était nul).'),
    Q(3, '"I had" (used to have) =', "j'avais", ["j'ai eu", 'je avais', "j'avait"], 'avoir → avais (je, tu), avait (il, elle, on).')
  ]);
  const impT = topic({ id: 'fr-impf', title: 'Imperfect: Was & Used To', grade: '3–5', spec: ['Imperfect'], paper: 'W',
    blurb: 'C\'était génial. Il y avait… Quand j\'étais petit, je jouais… Descriptions and habits in the past.',
    cards: [['Uses', 'used to: je jouais = I used to play', 'was …ing / descriptions: c\'était super'], ['Recipe', 'nous form − ons → stem', 'nous jouons → jou- → je jouais'], ['Endings (Foundation)', 'je -ais · tu -ais · il/elle/on -ait'],
      ['Irregular stem', 'être → ét-: j\'étais, c\'était'], ['Golden phrases', "c'était (génial / nul) · il y avait", "quand j'étais petit(e) · je voulais · j'avais"]],
    flash: [['it was', "c'était"], ['there was / were', 'il y avait'], ['when I was little', "quand j'étais petit(e)"], ['I used to play', 'je jouais'], ['I used to live', "j'habitais"], ['I had (used to have)', "j'avais"], ['I used to do', 'je faisais'], ['he used to go', 'il allait'], ['I wanted', 'je voulais']],
    gens: impB.concat(impG),
    learn: { read: [
      'The imperfect describes the past: what used to happen, what was going on, what something was like. "Quand j\'étais petit, je jouais au foot" = When I was little, I used to play football.',
      'Take the nous form of the present, remove -ons, and add -ais (je, tu) or -ait (il, elle, on): nous jouons → je jouais; nous faisons → il faisait. Only être is irregular: j\'étais, c\'était. At Foundation you only need je, tu, il, elle and on.',
      'Use the perfect for a single finished event and the imperfect for the description or opinion: J\'ai vu un film. C\'était génial ! Il y avait beaucoup de monde.'
    ], ex: ['Translate: "When I was young, I used to live in a small village."', ['When I was young = Quand j\'étais jeune.', 'used to live = habitais (nous habitons → habit- → -ais).', 'a small village = un petit village (petit before the noun).'], "Quand j'étais jeune, j'habitais dans un petit village."],
    tip: 'Add "C\'était + adjective" after any past event — a quick second tense and an opinion in four words.' } });

  /* ---------- 4 · near future ---------- */
  const FV = ['jouer', 'regarder', 'aller', 'faire', 'manger', 'partir', 'sortir', 'travailler', 'visiter', 'acheter', 'rester', 'voir', 'prendre', 'se lever', "s'amuser"].filter(v => v !== "s'amuser");
  const futG = [
    gen('fr-fut-pick', 1, () => { const v = pick(FV), s = pick(['je', 'tu', 'il', 'elle', 'nous', 'vous', 'ils']), ans = future(v, s), p = F.SUBJ.find(x => x[0] === s)[1];
      const wrong = [F.subj(s, IRR['aller'][p]) + ' ' + (REFL(v) ? '' : '') + conj(v, s).split(' ').pop(), F.subj(s, IRR['aller'][(p + 1) % 6]) + ' ' + base(v), perfect(v, s, G[s])].filter(x => x !== ans);
      return mc(`Near future ("going to"): ${s} + ${v}`, ans, wrong, ['aller (present) + INFINITIVE.', `So: ${ans}.`]); }),
    gen('fr-fut-mean', 2, () => { const ph = pick(UNIQ), s = pick(['je', 'il', 'elle', 'nous', 'ils']), fr = cap(future(ph[0], s)) + ' ' + ph[1] + '.';
      return mc(`"${fr}" means…`, enFut(ph, s), [enPast(ph, s), enPres(ph, s), enUsed(ph, s)], ['aller + infinitive = going to (the near future).'], { say: fr }); }),
    gen('fr-fut-type', 3, () => { const ph = pick(PHR), s = pick(['je', 'il', 'elle', 'nous', 'ils']), ans = cap(future(ph[0], s)) + ' ' + ph[1] + '.';
      return txt(`Translate into French: "${cap(enFut(ph, s))}."`, [ans], [`aller + infinitive: ${ans}`], { marks: 2 }); })
  ];
  const futB = bank('fr-futb', [
    Q(1, 'The future tense you need at Foundation is…', 'aller + infinitive (je vais jouer)', ['the simple future (je jouerai)', 'the conditional (je jouerais)', 'the imperfect (je jouais)'], 'AQA Foundation only requires the near future: aller + infinitive. "il y aura" (there will be) is learnt as a phrase.'),
    Q(1, '"Demain, je vais jouer au foot." means…', 'Tomorrow I am going to play football.', ['Yesterday I played football.', 'Tomorrow I play football always.', 'I used to play football.'], 'vais + jouer = going to play.', { say: 'Demain, je vais jouer au foot.' }),
    Q(2, '"There will be a concert" =', 'Il y aura un concert.', ['Il y a un concert.', 'Il y avait un concert.', 'Il va avoir concert.'], 'il y aura = there will be (on the vocabulary list).'),
    Q(2, 'Which phrase signals the FUTURE?', "l'année prochaine", ["l'année dernière", 'hier', "quand j'étais petit"], 'prochain(e) = next → future. dernier/dernière = last → past.'),
    Q(2, '"I would like to be a doctor" =', 'Je voudrais être médecin.', ['Je voudrais être un médecin.', 'Je vais être médecin voudrais.', 'Je veux étais médecin.'], 'No "un" before a job after être: je suis professeur, je voudrais être médecin.'),
    Q(3, '"I am not going to go out" =', 'Je ne vais pas sortir.', ['Je vais ne pas sortir.', 'Je ne vais sortir pas.', 'Je ne sortir pas vais.'], 'ne … pas around aller.'),
    Q(3, 'Present with a future meaning: "I\'m working this evening" =', 'Je travaille ce soir.', ['Je suis travaille ce soir.', 'Je travaillais ce soir.', "J'ai travaillé ce soir."], 'The present + a future time word can talk about the future (AQA lists this use).')
  ]);
  const futT = topic({ id: 'fr-fut', title: 'Near Future: Going To', grade: '2–4', spec: ['Near future', 'Modals'], paper: 'W',
    blurb: 'je vais + infinitive. The only future tense Foundation needs — plus je voudrais and il y aura.',
    cards: [['Recipe', 'aller (present) + INFINITIVE', 'je vais jouer · elle va partir · nous allons voir'], ['aller', 'vais · vas · va · allons · allez · vont'], ['Future time phrases', 'demain · ce soir · le week-end prochain', "l'année prochaine · à l'avenir · plus tard"],
      ['Plans & hopes', 'je voudrais + infinitive (would like)', "j'espère + infinitive (hope)"], ['There will be', 'il y aura']],
    flash: [['I am going to play', 'je vais jouer'], ['she is going to leave', 'elle va partir'], ['we are going to see', 'nous allons voir'], ['they are going to go', 'ils vont aller'], ['tomorrow', 'demain'], ['next year', "l'année prochaine"], ['in the future', "à l'avenir"], ['there will be', 'il y aura'], ['I would like to', 'je voudrais']],
    gens: futB.concat(futG),
    learn: { read: [
      'To say what is going to happen, use the present tense of aller + an infinitive: Je vais jouer (I am going to play). Ils vont partir (They are going to leave). This is the only future tense you need at Foundation.',
      'Make it negative around aller: Je ne vais pas travailler. With a reflexive verb the pronoun matches the subject: Je vais me lever tôt.',
      'Add future time phrases (demain, le week-end prochain, l\'année prochaine, à l\'avenir) and two useful extras: je voudrais (I would like) and j\'espère (I hope) + infinitive.'
    ], ex: ['Translate: "Next year, I am going to visit Paris with my family."', ['Next year = L\'année prochaine.', 'I am going to visit = je vais visiter.', 'with my family = avec ma famille.'], "L'année prochaine, je vais visiter Paris avec ma famille."],
    tip: 'Every 90-word task has a future bullet. "Je vais…" + "je voudrais…" + a reason = full marks for that bullet.' } });

  /* ---------- 5 · three tenses together ---------- */
  const TN = ['present', 'perfect', 'imperfect', 'near future'];
  const make = (ph, s, k) => cap(k === 0 ? conj(ph[0], s) : k === 1 ? perfect(ph[0], s, G[s]) : k === 2 ? imperfect(ph[0], s) : future(ph[0], s)) + ' ' + ph[1] + '.';
  const TP = [['hier', 'past'], ['le week-end dernier', 'past'], ["l'année dernière", 'past'], ['demain', 'future'], ['le week-end prochain', 'future'], ["l'année prochaine", 'future'], ["d'habitude / normalement", 'present'], ['tous les jours', 'present'], ["aujourd'hui", 'present'], ["quand j'étais petit(e)", 'past (imperfect)']];
  const tG = [
    gen('fr-3t-which', 1, () => { const ph = pick(UNIQ), s = pick(['je', 'il', 'elle']), k = pick([0, 1, 2, 3]), fr = make(ph, s, k);
      return mc(`"${fr}" — which tense?`, TN[k], TN.filter((x, i) => i !== k), [k === 0 ? 'One verb, present ending.' : k === 1 ? 'avoir/être + past participle = perfect (completed past).' : k === 2 ? '-ais/-ait ending = imperfect (used to / was).' : 'aller + infinitive = near future (going to).'], { say: fr }); }),
    gen('fr-3t-time', 2, () => { const t = pick(TP.filter(x => !/habitude|étais/.test(x[0]))); return mc(`"${t[0]}" signals…`, t[1], ['past', 'present', 'future'].filter(x => x !== t[1]), [`${t[0]} → ${t[1]}.`, 'Time phrases tell the examiner (and you) which tense to use.'], { three: true }); }),
    gen('fr-3t-mix', 3, () => { const ph = pick(PHR), s = pick(['je', 'il', 'elle']), ks = shuffle([0, 1, 3]).slice(0, 2);
      const lead = { 0: 'Normalement,', 1: 'Le week-end dernier,', 3: 'Le week-end prochain,' }, en = { 0: enPres, 1: enPast, 3: enFut };
      const prompt = ks.map(k => `${lead[k].replace(',', '')} → ${en[k](ph, s)}`).join(' · ');
      const ans = ks.map(k => `${lead[k]} ${make(ph, s, k).replace(/^./, c => c.toLowerCase())}`).join(' ');
      return self(`Write two sentences, one in each tense: ${prompt}.`, ans, ['Right time phrase at the start', 'Correct tense for each', 'Verb forms spelt correctly'], ['Mixing tenses is what moves you from grade 3 to grade 5 in writing.']); })
  ];

  const tB = bank('fr-3tb', [
    Q(1, 'Which pair uses two different tenses?', "J'ai joué au foot. C'était génial.", ['Je joue au foot. Je mange des frites.', 'Je vais jouer. Je vais manger.', 'Je suis allé. Je suis rentré.'], 'perfect (j\'ai joué) + imperfect (c\'était).'),
    Q(2, 'For the higher marks in the 90-word task, you should…', 'use past, present and future, with opinions and reasons', ['write only in the present', 'write as many words as possible', 'copy the bullet points'], 'The bullets usually ask about the past, present and future — and the mark scheme rewards variety of tenses.'),
    Q(2, '"Normalement" is followed by…', 'the present', ['the perfect', 'the future', 'the imperfect only'], 'Normalement, je joue au foot.'),
    Q(3, 'Listening: "Avant, je jouais au tennis, mais maintenant je fais de la natation." What does the person do NOW?', 'swimming', ['tennis', 'both', 'neither'], ['avant + imperfect = before/used to. maintenant + present = now.', 'Tense tells you WHEN — a classic listening trap.'], { say: 'Avant, je jouais au tennis, mais maintenant je fais de la natation.' })
  ]);
  const tT = topic({ id: 'fr-3t', title: 'Three Tenses Together', grade: '3–5', spec: ['Perfect tense', 'Imperfect', 'Near future', 'Present tense'], paper: 'W',
    blurb: 'Past, present, future in one answer — and spotting which is which. This is how grade 5 writing and listening is won.',
    cards: [['Spot the tense', 'one verb → present · avoir/être + -é/-i/-u → perfect', '-ais/-ait → imperfect · aller + infinitive → future'], ['Past phrases', "hier · le week-end dernier · l'année dernière"], ['Present phrases', "normalement · tous les jours · aujourd'hui"],
      ['Future phrases', "demain · le week-end prochain · l'année prochaine"], ['One verb, three tenses', 'je joue · j\'ai joué · je vais jouer', '+ c\'était… for an opinion in the past']],
    flash: [['yesterday', 'hier'], ['last weekend', 'le week-end dernier'], ['last year', "l'année dernière"], ['normally', 'normalement'], ['every day', 'tous les jours'], ['tomorrow', 'demain'], ['next weekend', 'le week-end prochain'], ['before / in the past', 'avant'], ['now', 'maintenant']],
    gens: tB.concat(tG),
    learn: { read: [
      'Most exam writing and speaking questions are built on three time frames: what you normally do (present), what you did (past) and what you will do (future). Using all three is the single biggest step up in marks.',
      'Recognise them fast. Present: one verb (je joue). Perfect: avoir or être + participle (j\'ai joué, je suis allé). Imperfect: -ais/-ait (je jouais). Near future: aller + infinitive (je vais jouer).',
      'Time phrases are your anchor: start each sentence with one (hier, normalement, demain) and the right tense follows. In listening, the time phrase and the tense tell you WHEN — answers often depend on it.'
    ], ex: ['Write about sport in three tenses.', ['Present: Normalement, je joue au foot le samedi.', 'Past: Le week-end dernier, j\'ai joué contre une autre équipe. C\'était génial.', 'Future: Le week-end prochain, je vais jouer au tennis.'], 'Three time phrases → three tenses → one opinion'],
    tip: 'One reliable sentence per tense, learnt by heart for each theme, is worth more than ten shaky ones.' } });

  register('f4', [pc1, pc2, impT, futT, tT]);
})();
