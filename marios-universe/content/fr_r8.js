/* Lumière — Region 8: The Opinion Toolkit. The phrases that earn marks in speaking and writing: opinions, reasons, connectives,
   time phrases and adding detail. All built from words on the AQA Foundation list. */
(function () {
  const F = window.FRQ, { Q, bank, gen, txt, self, mc, pick, shuffle, register, topic } = F;
  const PHR = window.FR_PHR;

  const OP = [["j'adore", 'I love', 2], ["j'aime", 'I like', 1], ["j'aime bien", 'I quite like', 1], ['je préfère', 'I prefer', 1], ["je n'aime pas", "I don't like", -1], ['je déteste', 'I hate', -2]];
  const ADJ = [['génial', 'great', 2], ['super', 'great', 2], ['intéressant', 'interesting', 1], ['amusant', 'fun', 1], ['facile', 'easy', 1], ['utile', 'useful', 1], ['ennuyeux', 'boring', -1], ['difficile', 'difficult', -1], ['nul', 'rubbish', -2], ['affreux', 'awful', -2], ['cher', 'expensive', -1]];
  const opG = [
    gen('fr-op-mean', 1, () => { const o = pick(OP); return mc(`"${o[0]}" means…`, o[1], OP.filter(x => x !== o && x[1] !== o[1]).map(x => x[1]), [`${o[0]} = ${o[1]}.`], { say: o[0] }); }),
    // AQA listening style: Positive, Negative, or Positive and Negative
    gen('fr-op-pos', 1, () => { const a = pick(ADJ), both = Math.random() < 0.35, b = pick(ADJ.filter(x => Math.sign(x[2]) !== Math.sign(a[2])));
      const fr = both ? `C'est ${a[0]}, mais c'est ${b[0]}.` : `C'est ${a[0]}.`, ans = both ? 'positive and negative' : a[2] > 0 ? 'positive' : 'negative';
      return mc(`"${fr}" — what is the opinion?`, ans, ['positive', 'negative', 'positive and negative'].filter(x => x !== ans), [both ? `${a[0]} = ${a[1]}, ${b[0]} = ${b[1]} → both.` : `${a[0]} = ${a[1]}.`, 'AQA often asks P, N or P+N. Listen for mais — it usually brings the other side.'], { say: fr, three: true }); }),
    gen('fr-op-inf', 2, () => { const o = pick(OP.filter(x => x[0] !== "j'aime bien")), ph = pick(PHR), ans = `${o[0]} ${ph[0]} ${ph[1]}`, cj = F.conj(ph[0], 'je').replace(/^(je |j')/, '');
      return mc(`"${o[1]} ${ph[5]}" — which is right?`, ans, [`${o[0]} ${cj} ${ph[1]}`, `${o[0]} de ${ph[0]} ${ph[1]}`, `${o[0]} ${F.pp(ph[0])} ${ph[1]}`].filter(x => x !== ans), ['Opinion verb + INFINITIVE: j\'aime jouer, je déteste regarder…', '(English uses -ing: "I like playing".)']); }),
    gen('fr-op-build', 3, () => { const o = pick(OP), a = pick(ADJ.filter(x => Math.sign(x[2]) === Math.sign(o[2]))), ph = pick(PHR);
      const model = `${o[0][0].toUpperCase() + o[0].slice(1)} ${ph[0]} ${ph[1]} parce que c'est ${a[0]}.`;
      return txt(`Translate: "${o[1]} ${ph[5]} because it is ${a[1]}."`, [model, model.replace("parce que c'est", "car c'est")], ['Opinion + infinitive + parce que / car + c\'est + adjective.', `Model: ${model}`], { marks: 2 }); })
  ];
  const opB = bank('fr-opb', [
    Q(1, '"In my opinion" =', 'à mon avis', ['dans mon avis', 'à ma opinion', 'mon avis à'], 'à mon avis = in my opinion.'),
    Q(1, '"I think that…" =', 'je pense que…', ['je pense…', 'je crois de…', 'je pense à que…'], 'je pense que / je crois que + a full sentence.'),
    Q(2, '"I find that…" — to give a personal view =', 'je trouve que…', ['je cherche que…', 'je trouve ça que…', 'je vois que…'], 'Je trouve que c\'est génial. Or: je trouve ça nul (I find it rubbish).'),
    Q(2, 'Upgrade "c\'est bien":', "c'est vraiment génial", ["c'est bon bien", "c'est très bon", "c'est bien bien"], 'Add an intensifier (très, vraiment, assez, trop) and a stronger adjective.'),
    Q(2, '"What I prefer is…" — the simplest correct way:', 'Ce que je préfère, c\'est…', ['Que je préfère est…', 'Quoi je préfère, c\'est…', 'Je préfère est…'], 'Learn it as a block: Ce que je préfère, c\'est le sport.'),
    Q(3, '"I agree" / "I disagree" =', "je suis d'accord / je ne suis pas d'accord", ["j'ai d'accord / je n'ai pas d'accord", "je fais d'accord / je ne fais pas d'accord", "d'accord je / pas d'accord je"], 'être d\'accord = to agree. Useful in the photo card conversation.'),
    Q(3, '"It was great" (past opinion) =', "C'était génial.", ["C'est été génial.", "Il était génial.", "C'a été génial."], 'c\'était + adjective is the past opinion you will use most.')
  ]);
  const op = topic({ id: 'fr-op1', title: 'Giving Opinions', grade: '1–4', spec: ['P4 50 words', 'P2 Photo card'], paper: 'W',
    blurb: 'j\'adore, j\'aime, je préfère, je déteste + infinitive. Plus à mon avis, je pense que, c\'est + adjective.',
    cards: [['Like / dislike', "j'adore · j'aime · j'aime bien · je préfère", "je n'aime pas · je déteste"], ['+ INFINITIVE', "j'aime jouer · je déteste faire mes devoirs", "j'adore lire · je préfère regarder la télé"],
      ['Views', 'à mon avis · je pense que · je crois que · je trouve que'], ['Adjectives +', 'génial · super · intéressant · amusant · utile · facile'], ['Adjectives −', 'ennuyeux · difficile · nul · affreux · cher'], ['Past & future', "c'était génial · c'était nul", "je vais … · je voudrais …"]],
    flash: [['I love', "j'adore"], ['I quite like', "j'aime bien"], ['I prefer', 'je préfère'], ['I hate', 'je déteste'], ['in my opinion', 'à mon avis'], ['I think that', 'je pense que'], ['I find that', 'je trouve que'], ['it is great', "c'est génial"], ['it was rubbish', "c'était nul"], ['boring', 'ennuyeux'], ['useful', 'utile'], ['I agree', "je suis d'accord"]],
    gens: opB.concat(opG),
    learn: { read: [
      'Opinions are worth marks in every speaking and writing task. The core: j\'adore, j\'aime, j\'aime bien, je préfère, je n\'aime pas, je déteste — followed by a noun with le/la/les (j\'aime le sport) or an infinitive (j\'aime jouer au foot).',
      'Then upgrade with a view phrase: à mon avis, je pense que, je trouve que — and an adjective: c\'est génial, c\'est ennuyeux. Add très, vraiment or assez to sound natural.',
      'Past opinion: c\'était + adjective (C\'était génial). Future plan + opinion: Je vais aller au concert. At Foundation, "je vais" and "je voudrais" are all the future you need.'
    ], ex: ['Turn "J\'aime le foot" into a grade-5 sentence.', ['Add a reason: parce que c\'est amusant.', 'Add a contrast: mais je n\'aime pas regarder le foot à la télé.', 'Add a view: À mon avis, c\'est le meilleur sport.'], "J'aime le foot parce que c'est amusant, mais je n'aime pas le regarder à la télé. À mon avis, c'est le meilleur sport."],
    tip: 'After an opinion verb, the next verb is ALWAYS the infinitive: j\'aime jouer, never "j\'aime joue".' } });

  /* ---------- 2 · reasons and connectives ---------- */
  const CN = [['et', 'and'], ['mais', 'but'], ['aussi', 'also'], ['cependant', 'however'], ['donc', 'so / therefore'], ['alors', 'so / then'], ['parce que', 'because'], ['car', 'because / for'], ['par contre', 'on the other hand'], ['ou', 'or'], ['puis', 'then'], ['ensuite', 'next'], ['enfin', 'finally'], ["d'abord", 'first of all'], ['surtout', 'especially'], ['quand', 'when'], ['si', 'if'], ['comme', 'like / as']];
  const cnG = [gen('fr-cn-mean', 1, () => { const c = pick(CN); return mc(`"${c[0]}" means…`, c[1], CN.filter(x => x !== c && x[1].split(' ')[0] !== c[1].split(' ')[0]).map(x => x[1]), [`${c[0]} = ${c[1]}.`], { say: c[0] }); }),
    gen('fr-cn-fr', 2, () => { const c = pick(CN); return mc(`Which word means "${c[1]}"?`, c[0], CN.filter(x => x !== c && x[1].split(' ')[0] !== c[1].split(' ')[0]).map(x => x[0]), [`${c[1]} = ${c[0]}.`]); })];
  const cnB = bank('fr-cnb', [
    Q(1, '"parce que" becomes "parce qu\'" before…', 'a vowel (il, elle, on…)', ['a consonant', 'a negative', 'a noun'], "parce qu'il est sympa · parce qu'elle est drôle."),
    Q(2, 'Fill the gap: "J\'aime le foot, ___ je n\'aime pas le rugby."', 'mais', ['donc', 'parce que', 'aussi'], 'mais = but — it introduces a contrast.'),
    Q(2, 'Fill the gap: "Il pleut, ___ je reste à la maison."', 'donc', ['mais', 'parce que', 'ou'], 'donc = so / therefore (a result).'),
    Q(2, '"because of the weather" =', 'à cause du temps', ['parce que le temps', 'car du temps', 'à cause de le temps'], 'à cause de + noun (de + le → du). parce que + full sentence.'),
    Q(3, 'Which sentence uses a connective to give a balanced view?', "Le collège est utile. Par contre, l'uniforme est nul.", ["Le collège est utile et l'uniforme est utile.", "Le collège est utile donc l'uniforme est nul.", "Le collège est utile si l'uniforme est nul."], 'par contre / cependant = on the other hand / however → a balanced view.'),
    Q(3, 'Upgrade: "J\'aime le sport. C\'est bon pour la santé."', "J'aime le sport car c'est bon pour la santé.", ["J'aime le sport mais c'est bon pour la santé.", "J'aime le sport ou c'est bon pour la santé.", "J'aime le sport quand c'est bon pour la santé."], 'car = because. Joining short sentences makes your French flow.')
  ]);
  const cn = topic({ id: 'fr-op2', title: 'Reasons & Connectives', grade: '1–4', spec: ['P4 50 words', 'P4 90 words'], paper: 'W',
    blurb: 'parce que, car, mais, donc, cependant, par contre… The glue that turns a list into real French.',
    cards: [['Because', "parce que (parce qu' + vowel) · car", 'à cause de + noun'], ['Adding', 'et · aussi · surtout'], ['Contrast', 'mais · cependant · par contre'], ['Result', 'donc · alors'], ['Order', "d'abord · puis · ensuite · enfin"]],
    flash: CN.map(c => [c[1], c[0]]).slice(0, 14),
    gens: cnB.concat(cnG),
    learn: { read: [
      'Connectives join short sentences into longer ones — and the mark scheme rewards "linked" and "developed" sentences. A reason after every opinion is the single best habit.',
      'Reasons: parce que (becomes parce qu\' before a vowel) and car, both + a full sentence. à cause de + a noun (à cause du bruit).',
      'Contrast: mais, cependant, par contre. Result: donc, alors. Sequence (great for describing a day or a trip): d\'abord, puis, ensuite, enfin.'
    ], ex: ['Join and develop: "Je vais au cinéma. J\'aime les films. C\'est cher."', ['Reason: parce que j\'aime les films.', 'Contrast: Cependant, c\'est cher.', 'Result: donc je ne vais pas souvent au cinéma.'], "Je vais au cinéma parce que j'aime les films. Cependant, c'est cher, donc je ne vais pas souvent au cinéma."],
    tip: 'Every opinion gets a reason. Every paragraph gets a mais or a par contre.' } });

  /* ---------- 3 · time phrases, frequency and detail ---------- */
  const TM = [['toujours', 'always'], ['souvent', 'often'], ['parfois', 'sometimes'], ['ne … jamais', 'never'], ['tous les jours', 'every day'], ['le week-end', 'at the weekend'], ['le samedi', 'on Saturdays'], ['normalement', 'normally'], ['hier', 'yesterday'], ['le week-end dernier', 'last weekend'], ["l'année dernière", 'last year'], ['demain', 'tomorrow'], ['le week-end prochain', 'next weekend'], ["l'année prochaine", 'next year'], ["à l'avenir", 'in the future'], ['maintenant', 'now'], ['avant', 'before'], ["aujourd'hui", 'today'], ['ce soir', 'this evening'], ['deux fois par semaine', 'twice a week']];
  const tmG = [gen('fr-tm-mean', 1, () => { const t = pick(TM); return mc(`"${t[0]}" means…`, t[1], TM.filter(x => x !== t).map(x => x[1]), [`${t[0]} = ${t[1]}.`], { say: t[0] }); }),
    gen('fr-tm-type', 3, () => { const t = pick(TM.filter(x => !/…/.test(x[0]))); return txt(`Type the French for "${t[1]}".`, [t[0]], [`${t[1]} = ${t[0]}.`], { marks: 1 }); }),
    gen('fr-tm-hear', 2, () => { const t = pick(TM); return mc('Listen. When?', t[1], TM.filter(x => x !== t).map(x => x[1]), [`You heard "${t[0]}" = ${t[1]}.`], { say: t[0], hide: true }); })];
  const tmB = bank('fr-tmb', [
    Q(2, 'Where does "souvent" go?', 'after the verb: je joue souvent au foot', ['before je: souvent je joue', 'at the very end only', 'between je and the verb'], 'Short adverbs (souvent, toujours, parfois, bien) usually go straight after the verb.'),
    Q(2, '"with my family" / "with my friends" =', 'avec ma famille / avec mes amis', ['avec mon famille / avec mes ami', 'chez ma famille / chez mes amis', 'à ma famille / à mes amis'], 'Who with? — an easy detail that develops any sentence.'),
    Q(3, 'Which sentence is the most developed?', "Le samedi, je joue souvent au foot avec mes amis dans le parc parce que c'est amusant.", ['Je joue au foot.', "J'aime le foot.", 'Le samedi, je joue au foot.'], 'When + how often + who with + where + why. Five details in one sentence.'),
    Q(3, '"I have been learning French for four years" =', "J'apprends le français depuis quatre ans.", ["J'ai appris le français depuis quatre ans.", "J'apprends le français pour quatre ans.", "J'apprends le français il y a quatre ans."], 'depuis + present tense. (il y a + perfect = ago: j\'ai commencé il y a quatre ans.)')
  ]);
  const tm = topic({ id: 'fr-op3', title: 'Time Phrases & Detail', grade: '1–4', spec: ['P4 90 words', 'P2 Photo card'], paper: 'W',
    blurb: 'When, how often, who with, where, why. The five details that turn a short answer into a top-band one.',
    cards: [['How often', 'toujours · souvent · parfois · ne … jamais', 'tous les jours · deux fois par semaine'], ['Past', "hier · le week-end dernier · l'année dernière"], ['Future', "demain · le week-end prochain · l'année prochaine · à l'avenir"],
      ['Develop it', 'WHEN + HOW OFTEN + WHO WITH + WHERE + WHY', 'Le samedi, je joue souvent au foot avec mes amis au parc parce que c\'est amusant.'], ['How long', 'depuis + present = for (still going)', 'il y a + past = ago']],
    flash: TM.slice(0, 14).map(t => [t[1], t[0]]),
    gens: tmB.concat(tmG),
    learn: { read: [
      'Examiners reward "developed" answers. The easy way: add detail to every verb — when, how often, who with, where and why.',
      'Frequency words usually go after the verb: je joue souvent, je vais parfois. Time phrases go at the start and tell everyone the tense: hier (past), normalement (present), demain (future).',
      'Two Higher-sounding structures that are Foundation-friendly: depuis + present (j\'habite ici depuis cinq ans = I have lived here for five years) and il y a + past (je suis arrivé il y a deux ans = I arrived two years ago).'
    ], tip: 'In the photo card conversation, aim for at least three details per answer.' } });

  register('f8', [op, cn, tm]);
})();
