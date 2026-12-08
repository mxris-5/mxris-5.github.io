/* Sanctum · Regions 10–11 — The Memory Vault (quotations, key terms, SPaG) and the Evaluation Workshop (12-mark (d) skills,
   including non-religious views). Quotation and term questions are generated from rs_sources.js. */
(function () {
  const { Q, bank, gen, srcGens, termGens, spellGen, markGens, register, topic, mc, pick, shuffle } = window.RSQ; // eslint-disable-line no-unused-vars
  const SPEC = window.MU_CONTENT.rs.spec;
  const tags = (p) => SPEC.filter(s => s.startsWith(p));
  const SRC = window.RS_SRC;

  // "Learn by reference": from a reference to the start of its quotation
  const refGen = (prefix, kinds) => gen(`${prefix}-qfrom`, 3, () => { const pool = SRC.filter(s => kinds.includes(s.k) && s.k !== 'Hadith'), s = pick(pool);
    const w = shuffle(pool.filter(o => o.r !== s.r && !o.tags.some(t => s.tags.includes(t)))).map(o => o.t);
    return mc(`Which quotation is ${s.r}?`, s.t, w, [`${s.r} (${s.tr}): "${s.t}"`, `Use it for: ${s.u}.`]); });

  const vc = topic({ id: 'rs-vault-c', title: 'Quote vault · Christianity', grade: '2–9', spec: ['Skill (c)'], auto: false, paper: '1B',
    blurb: 'Every Christianity quotation in the app — match, complete and place them. This is your (c) mark bank.',
    cards: [['How to learn quotations', 'Learn the key phrase, not the whole verse.', 'Learn the reference and WHO said it (Jesus, Paul, a psalm).', 'Learn what teaching it supports.'],
      ['Top 8 for Paper 1', '"The LORD our God is one LORD" (Deuteronomy 6:4) — Trinity/oneness.', '"the Word was made flesh" (John 1:14) — Incarnation.', '"For God so loved the world…" (John 3:16) — salvation.', '"judgment seat of Christ" (2 Corinthians 5:10) — judgement.', '"the greatest of these is charity" (1 Corinthians 13:13) — charity.', '"Go ye into all the world, and preach the gospel" (Mark 16:15) — evangelism.', '"All scripture is given by inspiration of God" (2 Timothy 3:16) — the Bible.', '"one body in Christ" (Romans 12:5) — the Church.'],
      ['Using them in (c)', 'Point → development → "This is supported by…, which says…" → link.', 'Paraphrase is fine; wrong attribution is not.']],
    flash: [['John 1:14?', '"And the Word was made flesh, and dwelt among us"'], ['2 Corinthians 5:10?', '"For we must all appear before the judgment seat of Christ"'], ['Ephesians 2:8?', '"For by grace are ye saved through faith…"'], ['Matthew 25:40?', '"Inasmuch as ye have done it unto one of the least of these my brethren, ye have done it unto me."'], ['Romans 12:5?', '"So we, being many, are one body in Christ…"'], ['Mark 16:15?', '"Go ye into all the world, and preach the gospel to every creature."']],
    gens: [...srcGens('rs-vault-c', tags('1B')), refGen('rs-vault-c', ['Bible', 'Church'])] });

  const vi = topic({ id: 'rs-vault-i', title: 'Quote vault · Islam', grade: '2–9', spec: ['Skill (c)'], auto: false, paper: '2C',
    blurb: 'Every Qur\'an verse and hadith in the app (Pickthall\'s translation) — for every (c) on Paper 2.',
    cards: [['Qur\'an or hadith?', 'Qur\'an: Allah\'s words revealed to Muhammad — cite as "Surah 2:183".', 'Hadith: sayings and actions of the Prophet — cite the collection (e.g. Sahih al-Bukhari).', 'Calling a hadith "the Qur\'an" scores nothing.'],
      ['Top 8 for Paper 2', 'Surah 112 — Tawhid.', 'Surah 50:16 — immanence.', 'Surah 33:40 — Seal of the Prophets.', 'Surah 2:97 — Jibril.', 'Surah 29:45 — Salah.', 'Surah 2:183 — Sawm.', 'Surah 9:60 — Zakah.', 'Surah 2:190 — lesser jihad.']],
    flash: [['Surah 112:1?', '"Say: He is Allah, the One!"'], ['Surah 50:16?', '"We are nearer to him than his jugular vein."'], ['Surah 29:45?', '"Lo! worship preserveth from lewdness and iniquity"'], ['Surah 2:190?', '"Fight in the way of Allah against those who fight against you, but begin not hostilities."'], ['Surah 97:3?', '"The Night of Power is better than a thousand months."'], ['Hadith of Jibril (paraphrase)?', 'Faith is belief in Allah, His angels, books, messengers, the Last Day and His decree.']],
    gens: [...srcGens('rs-vault-i', tags('2C')), refGen('rs-vault-i', ["Qur'an"])] });

  const vm = topic({ id: 'rs-vault-m', title: 'Quote vault · Mark\'s Gospel', grade: '2–9', spec: ['Skill (c)'], auto: false, paper: '4A',
    blurb: 'Every Mark quotation, plus the "is it really in Mark?" test that stops you losing marks.',
    cards: [['Mark only!', 'Examiners give nothing for details from Matthew, Luke or John.', 'Common traps: Peter walking on water (Matthew), "Father, forgive them" (Luke), "It is finished" (John), anointing of the feet (John).'],
      ['Top 8 for Paper 4', '"Thou art my beloved Son" (1:11).', '"Peace, be still" (4:39).', '"Thou art the Christ" (8:29).', '"take up his cross, and follow me" (8:34).', '"This is my beloved Son: hear him" (9:7).', '"a ransom for many" (10:45).', '"Truly this man was the Son of God" (15:39).', '"he is risen; he is not here" (16:6).']],
    flash: [['Mark 8:29?', '"Thou art the Christ."'], ['Mark 10:45?', '"…to give his life a ransom for many."'], ['Mark 15:39?', '"Truly this man was the Son of God."'], ['Mark 2:27?', '"The sabbath was made for man, and not man for the sabbath"'], ['Mark 9:24?', '"Lord, I believe; help thou mine unbelief."'], ['Mark 1:17?', '"Come ye after me, and I will make you to become fishers of men."']],
    gens: [...srcGens('rs-vault-m', tags('4A')), refGen('rs-vault-m', ['Bible']), ...markGens('rs-vault-m')] });

  const terms = topic({ id: 'rs-terms', title: 'Key terms · exact meanings', grade: '1–6', spec: ['Skill (a)'], auto: false,
    blurb: 'Every key term for Christianity, Islam and Mark, with exact definitions — the fastest (a) marks.',
    cards: [['Why exact terms matter', '(a) questions reward precise facts.', 'Specialist vocabulary used accurately also earns SPaG marks.'],
      ['Ten that examiners love', 'Trinity · Incarnation · Atonement · Eschatology · Sacrament.', 'Tawhid · Risalah · Akhirah · Al-Qadr · Shahadah.']],
    flash: [['Atonement?', 'Restoring the relationship between God and humans through Jesus\' death.'], ['Eschatology?', 'Beliefs about death and the end of the world.'], ['Risalah?', 'Prophethood.'], ['Akhirah?', 'Life after death.'], ['Messianic secret?', 'Jesus telling people in Mark to keep quiet about who he is.'], ['Laity?', 'Church members who are not ordained.']],
    gens: [...termGens('rs-terms', () => true), ...bank('rs-terms', [
      Q(2, 'Complete: "Christians believe Jesus\' death restored the relationship between God and humans." This is called…', 'atonement', ['incarnation', 'ascension', 'transfiguration'], 'At-one-ment.'),
      Q(2, 'Complete: "Muslims believe Allah has already decided everything that will happen." This is called…', 'al-Qadr', ['Tawhid', 'Risalah', 'Akhirah'], 'Predestination.'),
      Q(2, 'Complete: "In Mark, Jesus often tells people to keep quiet about who he is." This is called…', 'the Messianic secret', ['the Great Commission', 'the Filioque', 'the Paschal mystery'], 'E.g. Mark 8:30.'),
      Q(3, 'Which sentence uses a specialist term accurately?', 'Catholics believe in transubstantiation: the bread and wine become the body and blood of Christ.', ['Catholics believe in transubstantiation, which is when Jesus rose from the dead.', 'Muslims believe in Tawhid, which is the pilgrimage to Makkah.', 'Christians believe in the Incarnation, which is Jesus going up to heaven.'], 'Each wrong option mixes up a term.'),
      Q(3, 'Which sentence uses "Risalah" correctly?', 'Risalah, belief in prophethood, means Muslims follow the guidance Allah sent through prophets.', ['Risalah is the Muslim fast in Ramadan.', 'Risalah means the oneness of Allah.', 'Risalah is the journey to Makkah.'], 'Precise vocabulary earns SPaG credit too.')])] });

  const spag = topic({ id: 'rs-spag', title: 'SPaG and specialist vocabulary', grade: '1–7', spec: ['SPaG'], auto: false,
    blurb: 'Up to 3 extra marks on some 12-markers: spelling, capitals, punctuation and specialist terms.',
    cards: [['Where SPaG marks are', 'Paper 1: Q1(d) and Q3(d), 3 marks each (6 total).', 'Paper 2 and Paper 4: 3 marks, on one (d) question (Q1(d) in recent papers).'],
      ['Capitals', 'God, Allah, Jesus, Muhammad, the Holy Spirit.', 'Bible, Qur\'an, Torah, the Gospel of Mark.', 'Christian, Muslim, Catholic, Protestant, Sunni, Shi\'a.', 'Easter, Ramadan, Hajj (names of festivals and pillars).'],
      ['Commonly misspelt', 'resurrection · crucifixion · Eucharist · eschatology · omnipotent · benevolent · pilgrimage · argument · believe · miracle.'],
      ['Apostrophes', 'Qur\'an, Shi\'a, Ka\'bah, Isma\'il — the apostrophe is part of the word.', 'Jesus\' (or Jesus\'s) teaching — possession.']],
    flash: [['How many SPaG marks on Paper 1?', '6 (3 on two of the (d) questions).'], ['Capital: "god" or "God"?', 'God — it is a name.'], ['Spell: the rising of Jesus from the dead.', 'Resurrection.'], ['Spell: the service of bread and wine.', 'Eucharist.'], ['Spell: belief about the end of time.', 'Eschatology.']],
    gens: [spellGen('rs-spag'), ...bank('rs-spag', [
      Q(1, 'Which sentence uses capital letters correctly?', 'Muslims believe Allah revealed the Qur\'an to Muhammad.', ['muslims believe allah revealed the qur\'an to muhammad.', 'Muslims believe allah revealed the Qur\'an to muhammad.', 'muslims believe Allah revealed the qur\'an to Muhammad.'], 'Names of God, people, religions and holy books take capitals.'),
      Q(1, 'How many SPaG marks are available on Paper 1?', '6', ['3', '12', '0'], '3 on two different (d) questions.'),
      Q(2, 'Which sentence is punctuated correctly?', 'Christians believe in the Trinity: Father, Son and Holy Spirit.', ['Christians believe in the trinity father, son and holy spirit', 'christians, believe in the Trinity Father Son, and Holy Spirit.', 'Christians believe in the Trinity; father son and holy spirit'], 'Capitals for the Persons; a colon introduces the list.'),
      Q(2, 'Which word is spelt correctly?', 'argument', ['arguement', 'argumant', 'arguemant'], 'Examiners named "argument" as a common misspelling.'),
      Q(2, 'Which is the most precise specialist term?', '"Transubstantiation" instead of "the bread turns into Jesus"', ['"Stuff" instead of "sacrament"', '"God thing" instead of "Trinity"', '"Holy day" instead of "Sabbath" in every case'], 'Specialist terms earn SPaG credit.'),
      Q(3, 'What does top-band SPaG need?', 'Consistently accurate spelling and punctuation, effective grammar and a wide range of specialist terms used precisely', ['Long sentences only', 'No specialist words', 'Neat handwriting'], 'Plain-words summary of the SPaG criteria.')])] });

  register('rs10', [vc, vi, vm, terms, spag]);

  /* ---------------------------------- Evaluation Workshop ---------------------------------- */
  const evc = topic({ id: 'rs-ev-c', title: 'Workshop · Christianity 12-markers', grade: '5–9', spec: ['Skill (d)'], auto: false, writing: 1, paper: '1B',
    blurb: 'Pick the strongest argument, the best counter-argument and the most justified conclusion — then write one.',
    cards: [['The judging toolkit', '"This is convincing because…"', '"However, this is weaker because…"', '"A Catholic would reply that…"', '"Overall, the stronger case is… because…"'],
      ['Divergent Christian views to name', 'Catholic vs Protestant (purgatory, sacraments, authority, women priests).', 'Literal vs liberal (Bible, creation).', 'Orthodox (icons), Quaker (no sacraments), Pentecostal (Spirit).']],
    flash: [['What makes an argument "strong" in a 12-marker?', 'It is supported by a source and shows why it matters for the statement\'s focus.'], ['How do you show evaluation?', 'Say how strong each argument is and why — not just that people believe it.'], ['A good conclusion…', 'gives a verdict and explains why one side outweighs the other.']],
    gens: bank('rs-ev-c', [
      Q(1, 'How many marks is a (d) question, not counting SPaG?', '12', ['3', '4', '5'], 'Half of each 24-mark question.'),
      Q(1, 'What should come at the end of every 12-mark answer?', 'A justified conclusion', ['A new argument', 'A list of key words', 'A question'], 'The bullets always ask for one.'),
      Q(2, 'Statement: "Pilgrimage has no value for Christians today." Which is the strongest argument AGAINST it?', 'Pilgrims to places like Taizé often return with stronger faith, and Jesus\' own family made pilgrimage (Luke 2:41)', ['Pilgrimage is expensive', 'God is everywhere', 'Some people get lost'], 'Specific example + source.'),
      Q(2, 'Statement: "The Son is the most important Person of the Trinity." Which is the best counter-argument?', 'The three Persons are co-equal, one God — the Creed says the Son is "of one substance with the Father"', ['Jesus was a good teacher', 'The Holy Spirit came at Pentecost', 'Christians celebrate Christmas'], 'It attacks the word "most".'),
      Q(3, 'Statement: "Christians should read the Bible literally." Which conclusion is best justified?', 'Disagree: the Bible contains poetry and parables, so most Christians read it as inspired truth that must be interpreted, though fundamentalists disagree', ['Agree, because the Bible is old', 'There are arguments on both sides', 'Disagree, because I do not like the Bible'], 'A verdict with reasons and a nod to the other side.'),
      Q(3, 'Which sentence evaluates rather than describes?', 'Free will is the strongest response to moral evil, but it cannot explain earthquakes, so it only partly answers the problem.', ['Christians believe in free will.', 'Some people think God gave free will.', 'Free will means choosing.'], 'It weighs strength and limits.'),
      Q(3, 'Statement: "Women should be allowed to lead the Church." The bullet asks for "different Christian points of view". Which pair fits best?', 'Church of England (women bishops since 2015) vs Catholic Church (only men are priests)', ['Christians vs Humanists', 'Muslims vs Christians', 'Old Testament vs New Testament'], 'Two named denominations.'),
      Q(3, 'Statement: "Belief in judgement is the most important Christian belief about life after death." Which point best handles "most important"?', 'Without resurrection there could be no judgement, so resurrection may be more fundamental', ['Judgement is in the Bible', 'Christians go to church', 'Hell is frightening'], 'It compares with another belief.')]) });

  const evi = topic({ id: 'rs-ev-i', title: 'Workshop · Islam 12-markers', grade: '5–9', spec: ['Skill (d)'], auto: false, writing: 1, paper: '2C',
    blurb: 'Sunni and Shi\'a views, Qur\'an evidence, and judging the "most important" statements on Paper 2.',
    cards: [['Divergent Muslim views to name', 'Sunni vs Shi\'a: Five Pillars vs Ten Obligatory Acts; Zakah vs Khums; al-Qadr vs \'Adl; Ashura; Id-ul-Ghadeer.', 'Greater vs lesser jihad.'],
      ['Strong judging lines', '"This is the strongest argument because it applies to every Muslim every day…"', '"A Shi\'a Muslim would challenge this because…"']],
    flash: [['Best Sunni–Shi\'a contrast for al-Qadr?', 'Sunni: Allah decrees everything; Shi\'a: \'Adl — humans have real free will.'], ['Best contrast for giving?', 'Zakah (2.5%, Sunni pillar) vs Khums (20%, Shi\'a act).'], ['Most important pillar debate?', 'Shahadah (foundation) vs Salah (daily) vs Hajj (once).']],
    gens: bank('rs-ev-i', [
      Q(1, 'Which pair are the two main groups within Islam?', 'Sunni and Shi\'a', ['Catholic and Protestant', 'Orthodox and Baptist', 'Humanist and atheist'], 'Use both for "different Muslim points of view".'),
      Q(1, 'Which Muslims pay khums?', 'Shi\'a', ['Sunni', 'Christians', 'Humanists'], 'A useful Sunni/Shi\'a contrast.'),
      Q(2, 'Statement: "Salah is the most important of the Five Pillars." Best counter-argument?', 'The Shahadah is the foundation — without belief in Tawhid the other pillars mean nothing', ['Salah is done five times a day', 'Salah needs wudu', 'Muslims pray in mosques'], 'It challenges "most important".'),
      Q(2, 'Statement: "Greater jihad is more important than lesser jihad." Strongest argument FOR?', 'It applies to every Muslim every day, while lesser jihad is rare and strictly limited', ['Lesser jihad involves weapons', 'Jihad is in the Qur\'an', 'Muslims fast in Ramadan'], 'It explains why.'),
      Q(3, 'Statement: "If Allah has decided everything, judgement is unfair." Which pairing gives "different Muslim points of view"?', 'Sunni: Allah decrees all but humans are responsible; Shi\'a: \'Adl means Allah never forces choices', ['Muslims vs Christians', 'Humanists vs atheists', 'The Qur\'an vs the Torah'], 'Two Muslim views.'),
      Q(3, 'Statement: "The main purpose of Zakah is to relieve poverty." Which conclusion is best justified?', 'Partly agree: it relieves poverty (Surah 9:60), but as a pillar its first purpose is worship and purifying wealth', ['Agree because poor people need money', 'Disagree because Zakah is small', 'Both sides have points'], 'A judged verdict.'),
      Q(3, 'Which would NOT count as a non-religious view?', 'A Christian view', ['A Humanist view', 'An atheist view', 'A secular scientific view'], 'Another religion is not "non-religious" (examiner warning).')]) });

  const evm = topic({ id: 'rs-ev-m', title: 'Workshop · Mark\'s Gospel 12-markers', grade: '5–9', spec: ['Skill (d)'], auto: false, writing: 1, paper: '4A',
    blurb: 'Evaluating miracles, the disciples, women and the Passion — using only Mark.',
    cards: [['Mark-only evidence', 'Every example must come from Mark.', 'Use the episode itself as your source.'],
      ['Common statements', 'Miracles prove Jesus is Son of God (non-religious views often required).', 'The disciples are poor examples.', 'Women are better disciples.', 'The resurrection is the most important event.']],
    flash: [['Best Mark evidence the disciples fail?', 'Sleeping in Gethsemane, all fleeing at the arrest, Peter\'s denial.'], ['Best Mark evidence the disciples succeed?', 'Leaving everything at once (1:18); mission of the Twelve (6:12–13).'], ['Humanist response to miracles?', 'Natural explanations; Hume — testimony is unreliable.']],
    gens: bank('rs-ev-m', [
      Q(1, 'On the Mark paper, which evidence can earn marks?', 'Only details found in Mark\'s Gospel', ['Details from any gospel', 'Only Old Testament verses', 'Only Church documents'], 'Examiners give nothing for other gospels.'),
      Q(1, 'Which group must you include when a bullet asks for non-religious views?', 'Humanists or atheists', ['Catholics', 'Shi\'a Muslims', 'Pentecostals'], 'Another religion is not non-religious.'),
      Q(2, 'Statement: "The disciples are a poor example for Christians." Strongest argument AGAINST, from Mark?', 'They left everything immediately to follow Jesus (1:18–20) and preached and healed when sent (6:12–13)', ['Peter was the first Pope', 'Thomas doubted', 'They wrote the gospels'], 'Mark-only evidence.'),
      Q(2, 'Statement: "The nature miracles prove Jesus is the Son of God." Best non-religious argument?', 'There may be natural explanations, and Hume argued reports of miracles are less likely than mistakes', ['The disciples were afraid', 'Jesus slept in the boat', 'Muslims believe Isa did miracles'], 'Atheist/Humanist.'),
      Q(3, 'Statement: "The women are better disciples than the men in Mark." Which evaluation is sharpest?', 'Mostly true — they stay at the cross when the men flee — but they also run from the tomb "for they were afraid" (16:8)', ['Women are always better', 'The men wrote the gospel', 'There were no women in Mark'], 'Judges both ways with Mark evidence.'),
      Q(3, 'Which piece of evidence would score NOTHING on the Mark paper?', 'Jesus said "It is finished" on the cross', ['Jesus cried "Eloi, Eloi, lama sabachthani?"', 'The temple veil was torn', 'The centurion said "Truly this man was the Son of God"'], '"It is finished" is John.')]) });

  const nonrel = topic({ id: 'rs-nonrel', title: 'Non-religious views: atheism and Humanism', grade: '4–9', spec: ['Skill (d)'], auto: false,
    blurb: 'What atheists and Humanists believe, and the arguments you need when a 12-marker asks for non-religious views.',
    cards: [['Atheism and Humanism', 'Atheist: someone who believes there is no God.', 'Humanist: a non-religious person who lives by reason, evidence and kindness, believing people can live good, meaningful lives without God.', 'Humanists UK represents Humanists in Britain.'],
      ['Humanist beliefs', 'This is the only life — no afterlife.', 'Morality comes from reason and empathy: increase happiness, reduce harm.', 'Science is the best way to understand the world.'],
      ['Arguments to use', 'Evil and suffering count against an all-loving, all-powerful God.', 'Miracles have natural explanations (Hume).', 'Visions and experiences may be psychological.', 'Religious practice is unnecessary for a good life.'],
      ['How to use them', 'Only when the bullets ask for non-religious views.', 'Explain them fairly, then show how a religious believer would respond, and judge.']],
    flash: [['What is a Humanist?', 'A non-religious person who lives by reason and kindness, without belief in God.'], ['Humanist view of life after death?', 'There is none — this life is all we have.'], ['Where does morality come from for Humanists?', 'Reason and empathy: what increases happiness and reduces harm.'], ['When must you include non-religious views?', 'When the question\'s bullets ask for them.'], ['Is Islam a non-religious view in a Christianity question?', 'No — it is another religion.']],
    gens: bank('rs-nonrel', [
      Q(1, 'What is an atheist?', 'Someone who believes there is no God', ['Someone unsure whether God exists', 'A Christian who doubts', 'A follower of Islam'], 'An agnostic is unsure.'),
      Q(1, 'What do Humanists believe about life after death?', 'There is none', ['Reincarnation', 'Heaven and hell', 'Purgatory'], 'So this life matters.'),
      Q(2, 'Where do Humanists say morality comes from?', 'Reason and empathy — increasing happiness and reducing harm', ['The Bible', 'The Qur\'an', 'The Pope'], 'No religious authority.'),
      Q(2, 'Which is a Humanist argument against miracles?', 'There is usually a natural explanation, and reports of miracles are unreliable', ['Miracles prove God exists', 'Only Jesus performed miracles', 'Miracles happen daily'], 'Hume.'),
      Q(3, 'A 12-marker bullet says "refer to non-religious points of view". Which is the best use?', 'Explain the Humanist argument fairly, show a religious response, and judge which is stronger', ['Write one sentence saying atheists disagree', 'Use a Muslim view instead', 'Ignore it if you are short of time'], 'Ignoring it caps you at Level 2.'),
      Q(3, 'Which is a religious response to "you can be good without God"?', 'Goodness itself comes from God, and discipleship is a relationship with Christ, not only good behaviour', ['Humanists cannot be good', 'Morality does not matter', 'Only priests are good'], 'Respectful evaluation, not attack.')]) });

  register('rs11', [evc, evi, evm, nonrel]);
})();
