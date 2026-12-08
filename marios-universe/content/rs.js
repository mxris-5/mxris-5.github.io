/* Mario's Universe — Religious Studies world "Sanctum" (Pearson Edexcel GCSE Religious Studies A, 1RA0).
   Options: Paper 1 Christianity (1B) — with the Catholic Christianity option (1A) at the end in case the school sits 1A —
   Paper 2 Islam (2C) and Paper 4 St Mark's Gospel (4A). Built from the Pearson specification (Issue 2) and the
   2023–2025 examiners' reports. Every question, model answer and task is written for this app; real papers are only linked.
   Quotations come from rs_sources.js (KJV and Pickthall, both public domain). */
(function () {
  const { ri, pick, shuffle, mc } = window.MUQ;
  const SRC = window.RS_SRC || [], TERMS = window.RS_TERMS || [], SPELL = window.RS_SPELL || [], MK = window.RS_MARK || { inMark: [], notMark: [] };

  /* ---------- the specification points progress is measured against (1B, 2C, 4A + the four question skills) ---------- */
  const pts = (p, secs) => { const out = []; secs.forEach((n, s) => { for (let i = 1; i <= n; i++) out.push(`${p} ${s + 1}.${i}`); }); return out; };
  const SPEC = ['Skill (a)', 'Skill (b)', 'Skill (c)', 'Skill (d)', 'SPaG'].concat(pts('1B', [8, 8, 8, 8]), pts('2C', [8, 8]), pts('4A', [8, 8]));

  /* ---------- question makers ---------- */
  // A fact question: level, question, right answer, wrong answers, explanation, extras ({ m: marks })
  const Q = (l, q, a, w, e, x) => Object.assign({ l, q, a, w, e: Array.isArray(e) ? e : [e] }, x || {});
  const bank = (prefix, items) => {
    const by = {}; items.forEach(it => { (by[it.l] = by[it.l] || []).push(it); });
    return Object.keys(by).map(l => { const arr = by[l]; let last = -1;
      return { id: `${prefix}-${l}`, level: +l, bank: arr, make() {
        let k = ri(0, arr.length - 1); if (arr.length > 1 && k === last) k = (k + 1) % arr.length; last = k; const it = arr[k];
        return mc(it.q, it.a, shuffle(it.w), it.e, { marks: it.m || (it.l === 3 ? 2 : 1) }); } }; });
  };
  const gen = (id, level, make) => ({ id, level, make });
  const ids = (gens) => gens.map(g => g.id);
  const share = (a, b) => a.tags.some(t => b.tags.includes(t));
  const short = (s) => s.t.length > 70 ? s.t.slice(0, 66).replace(/\s+\S*$/, '') + '…' : s.t;
  const label = (s) => `${s.r}${s.k === 'Hadith' ? '' : ''}`;

  // Quotation questions for a set of specification points (sources of wisdom and authority, for (c) answers)
  const srcGens = (prefix, tags) => {
    const mine = SRC.filter(s => s.tags.some(t => tags.includes(t))); if (!mine.length) return [];
    const others = (s, f) => shuffle(SRC.filter(o => o !== s && !share(o, s) && f(o)));
    const out = [];
    out.push(gen(`${prefix}-qref`, 1, () => { const s = pick(mine.filter(x => x.k !== 'Hadith')) || pick(mine);
      const w = others(s, o => (o.k === s.k || (s.k === 'Church' && o.k === 'Bible')) && o.r !== s.r).map(o => o.r);
      return mc(`Where does this come from?\n"${s.t}"`, s.r, w, [`${s.r} (${s.tr}).`, `It supports: ${s.u}.`]); }));
    const gaps = mine.filter(s => s.g);
    if (gaps.length) out.push(gen(`${prefix}-qgap`, 1, () => { const s = pick(gaps);
      return mc(`Complete the quotation (${s.r}):\n"${s.t.replace(s.g, '_____')}"`, s.g, shuffle(s.w), [`"${s.t}" — ${s.r} (${s.tr}).`, `Use it for: ${s.u}.`]); }));
    out.push(gen(`${prefix}-quse`, 2, () => { const s = pick(mine); const w = others(s, () => true).map(o => o.u);
      return mc(`Which teaching does this source support?\n"${s.t}" (${s.r})`, s.u, w, [`${s.r}: ${s.u}.`, 'In a (c) answer, put the source straight after the point it supports — and explain the link.']); }));
    out.push(gen(`${prefix}-qpick`, 2, () => { const s = pick(mine); const w = others(s, o => o.k === s.k || s.k === 'Hadith' || o.k === 'Church').map(o => `${o.r}: "${short(o)}"`);
      return mc(`You are writing a (c) answer. Which source best supports this point?\n${s.u}`, `${s.r}: "${short(s)}"`, w, [`${s.r} (${s.tr}): "${s.t}"`, 'The source must back up the exact point you made, or it earns nothing.'], { marks: 1 }); }));
    return out;
  };
  // Key terms for a set of specification points (exact meanings for (a) answers)
  const termGens = (prefix, test) => {
    const mine = TERMS.filter(test); if (mine.length < 2) return [];
    const pool = (t) => shuffle(TERMS.filter(o => o !== t && (o.rel === t.rel || o.rel === 'N' || t.rel === 'N')));
    return [gen(`${prefix}-tdef`, 1, () => { const t = pick(mine); return mc(`What does "${t.t}" mean?`, t.d, pool(t).map(o => o.d), [`${t.t}: ${t.d}.`, 'Learn the exact meaning — (a) questions reward short, precise statements.']); }),
      gen(`${prefix}-tterm`, 1, () => { const t = pick(mine); return mc(`Which key term matches this meaning?\n${t.d}`, t.t, pool(t).map(o => o.t), [`${t.t}: ${t.d}.`]); })];
  };
  const spellGen = (prefix) => gen(`${prefix}-spell`, 1, () => { const s = pick(SPELL);
    return mc('Which spelling is correct?', s[0], s.slice(1), [`${s[0]} is the correct spelling.`, 'Specialist terms spelt correctly earn SPaG marks on the 12-mark questions.']); });
  const markGens = (prefix) => [
    gen(`${prefix}-inmark`, 2, () => { const a = pick(MK.inMark), w = shuffle(MK.notMark).slice(0, 3);
      return mc('Which of these is in Mark\'s Gospel?', a, w.map(x => x[0]), ['In Mark: ' + a + '.', 'The others come from ' + w.map(x => `${x[1]} ("${x[0].toLowerCase()}")`).join('; ') + '. Examiners give no marks for details from other gospels.'], { marks: 1 }); }),
    gen(`${prefix}-notmark`, 2, () => { const n = pick(MK.notMark), w = shuffle(MK.inMark).slice(0, 3);
      return mc('Which of these is NOT in Mark\'s Gospel?', n[0], w, [`Not in Mark — it comes from ${n[1]}.`, 'On Paper 4 only details from Mark score.'], { marks: 1 }); })
  ];

  /* ---------- real papers (opened in the in-app viewer) ---------- */
  const PX = 'https://qualifications.pearson.com/content/dam/pdf/GCSE/religious-studies-a/2016/exam-materials/';
  const PR = 'https://qualifications.pearson.com/content/dam/pdf/GCSE/Religious-Studies-A/2016/Exam-materials/';
  const PAPERS = [
    { name: 'Paper 1 · Christianity (1B) · June 2022', note: 'Question paper 1RA0/1B', url: PX + '1ra0-1b-que-20220517.pdf', embed: true },
    { name: 'Paper 1 · Christianity (1B) · mark scheme', note: 'June 2022 mark scheme', url: PX + '1ra0-1b-rms-20220825.pdf', embed: true },
    { name: 'Paper 1 · Christianity (1B) · examiners\' report 2025', note: 'What examiners rewarded and the common mistakes', url: PR + '1ra0-1b-pef-20250821.pdf', embed: true },
    { name: 'Paper 2 · Islam (2C) · June 2022', note: 'Question paper 1RA0/2C', url: PX + '1ra0-2c-que-20220527.pdf', embed: true },
    { name: 'Paper 2 · Islam (2C) · examiners\' report 2025', note: 'What examiners rewarded and the common mistakes', url: PR + '1ra0-2c-pef-20250821.pdf', embed: true },
    { name: 'Paper 4 · Mark\'s Gospel (4A) · June 2022', note: 'Question paper 1RA0/4A', url: PX + '1ra0-4a-que-20220609.pdf', embed: true },
    { name: 'Paper 4 · Mark\'s Gospel (4A) · mark scheme', note: 'June 2022 mark scheme', url: PX + '1ra0-4a-rms-20220825.pdf', embed: true },
    { name: 'Paper 4 · Mark\'s Gospel (4A) · examiners\' report 2025', note: 'Only details from Mark score — see why', url: PR + '1ra0-4a-pef-20250821.pdf', embed: true },
    { name: 'Paper 1 · Catholic Christianity (1A) · June 2022', note: 'Question paper 1RA0/1A (only if your school sits 1A)', url: PX + '1ra0-1a-que-20220517.pdf', embed: true },
    { name: 'Paper 1 · Catholic Christianity (1A) · mark scheme', note: 'June 2022 mark scheme', url: PX + '1ra0-1a-rms-20220825.pdf', embed: true },
    { name: 'Paper 1 · Catholic Christianity (1A) · examiners\' report 2025', note: 'What examiners rewarded', url: PR + '1ra0-1a-pef-20250821.pdf', embed: true },
    { name: 'Pearson Religious Studies A home page', note: 'Specification, sample papers and every past paper (opens separately)', url: 'https://qualifications.pearson.com/en/qualifications/edexcel-gcses/religious-studies-a-2016.html', embed: false }
  ];
  const BY = { '1B': [0, 1, 2, 11], '2C': [3, 4, 11], '4A': [5, 6, 7, 11], '1A': [8, 9, 10, 11], G: [0, 3, 5, 11] };

  const register = (rid, topics) => { const W = window.MU_CONTENT.rs, reg = W.regions.find(r => r.id === rid);
    topics.forEach(t => { t.sources = (BY[t.paper] || BY.G).map(i => PAPERS[i]); delete t.paper; }); reg.topics = reg.built ? reg.topics.concat(topics) : topics; reg.built = true; };

  // Build a topic. learn = { read: [...], ex: [question, [steps], answer], tip, models: [[label, text, why]] }
  // auto: add quotation, key-term (and Mark) questions for the topic's specification points.
  const L = window.MU_LEARN = window.MU_LEARN || {};
  const topic = (o) => { const gens = (o.gens || []).slice(), sp = o.spec || [];
    if (o.auto !== false) { gens.push(...srcGens(o.id, sp)); gens.push(...termGens(o.id, t => sp.includes(t.s))); if (sp.some(s => s.startsWith('4A'))) gens.push(...markGens(o.id)); }
    const t = { id: o.id, title: o.title, grade: o.grade, spec: sp, blurb: o.blurb, videos: o.videos || [], cards: o.cards.map(c => ({ title: c[0], lines: c.slice(1) })),
      flash: o.flash.map(x => ({ f: x[0], b: x[1] })), gens, paper: o.paper || 'G' };
    if (o.writing) t.writing = o.writing;
    if (o.learn) { const l = o.learn; L[o.id] = { read: l.read, example: l.ex ? { q: l.ex[0], steps: l.ex[1], a: l.ex[2] } : null, watch: l.tip,
      models: l.models ? l.models.map(m => ({ label: m[0], text: m[1], why: m[2] })) : null }; }
    return t; };

  window.RSQ = { SPEC, Q, bank, gen, ids, srcGens, termGens, spellGen, markGens, register, topic, mc, ri, pick, shuffle, PAPERS };

  /* ---------- 12-mark (d) writing tasks — statements written for this app in the exam style ---------- */
  const DB = (rel, extra) => [`Analyse and evaluate different viewpoints about the statement`, `Refer to ${rel} teachings${extra ? ` and ${extra}` : ''}`, 'Reach a justified conclusion'];
  const PLAN = ['Focus word(s) in the statement — what exactly must I judge?', 'FOR: argument 1 + source of wisdom', 'FOR: argument 2 (another group, or develop further)', 'AGAINST: argument 1 + source of wisdom', 'AGAINST: argument 2 (another denomination, Sunni/Shi\'a, or non-religious if asked)', 'Which side is stronger, and WHY?', 'Conclusion in one sentence'];
  const task = (id, group, title, prompt, bullets, spag, forA, against, conc) => ({ id, group, title, prompt, bullets, spag: !!spag, plan: PLAN, mins: 12, planMins: 3, minWords: 60, model: { for: forA, against, conc } });
  window.RS_TASKS = [
    task('d-1b-evil', 'Paper 1 · Christianity (1B)', 'Evil and God', '"The existence of evil and suffering proves that God does not exist."', DB('Christian', 'non-religious points of view'), true,
      ['Atheists and Humanists say an all-powerful, all-loving God would stop suffering, so the God of classical theism cannot exist (the inconsistent triad).', 'Natural evil such as disease or earthquakes is not caused by human choice, so free will cannot explain it.', 'The sheer amount of suffering (e.g. children dying) makes faith hard, as Psalm 103 describes God as a loving father.'],
      ['Christians say free will explains moral evil: God gave humans the choice to do good or evil, and love needs freedom.', 'Irenaeus and John Hick argue the world is a "vale of soul-making": suffering helps people grow in virtue such as courage and compassion.', 'Job keeps his faith ("the LORD gave, and the LORD hath taken away", Job 1:21) — humans cannot fully understand God\'s plan (Job 38:4).'],
      'Evil is the strongest challenge to belief, but it does not PROVE God does not exist, because Christian responses such as free will and soul-making give reasons a good God might allow it.'),
    task('d-1b-trinity', 'Paper 1 · Christianity (1B)', 'The Trinity', '"The Son is the most important Person of the Trinity."', DB('Christian'), false,
      ['Jesus is God incarnate ("the Word was made flesh", John 1:14) — he shows people what God is like.', 'Salvation comes through the Son\'s death and resurrection (John 3:16; Acts 4:12).', 'Most Christian worship centres on Christ, e.g. the Eucharist.'],
      ['The Trinity is ONE God (Deuteronomy 6:4): the three Persons are equal, so none is "most important" — the Nicene Creed says the Son is "of one substance with the Father".', 'The Father is the creator and source of all (Nicene Creed: "Maker of heaven and earth").', 'Pentecostal Christians stress the Holy Spirit, "the Lord and giver of life", active in believers today.'],
      'The statement is weak, because Christian teaching says the Persons are co-equal; each has a different role, but none is greater.'),
    task('d-1b-judge', 'Paper 1 · Christianity (1B)', 'Judgement', '"Belief in judgement is the most important Christian belief about life after death."', DB('Christian', 'different Christian points of view'), true,
      ['"We must all appear before the judgment seat of Christ" (2 Corinthians 5:10): everyone is accountable.', 'The Parable of the Sheep and the Goats (Matthew 25:31–46) links judgement to how people treat others, so it shapes daily life.', 'Catholics believe in a particular judgement at death and a final judgement at the end of time.'],
      ['Resurrection matters more: without it judgement makes no sense ("if Christ be not risen ... your faith is also vain", 1 Corinthians 15:14).', 'Many Christians stress God\'s grace and forgiveness — salvation is a gift (Ephesians 2:8), not a reward from judgement.', 'Some liberal Christians reject hell and believe in universal salvation, so judgement is less central for them.'],
      'Judgement is very important because it gives life meaning and accountability, but resurrection is more fundamental, because it is the basis of the whole hope of eternal life.'),
    task('d-1b-sacr', 'Paper 1 · Christianity (1B)', 'Sacraments', '"Baptism is the most important sacrament."', DB('Christian', 'different Christian points of view'), false,
      ['Baptism is the start of Christian life: it welcomes a person into the Church and (for Catholics and Anglicans) removes original sin.', 'Jesus commanded it (Matthew 28:19) and was baptised himself.', 'It happens once and cannot be repeated, so it is the foundation of every other sacrament.'],
      ['Many Christians see the Eucharist as most important because it is received again and again and Jesus said "this do in remembrance of me" (Luke 22:19).', 'Catholics call the Eucharist the "source and summit" of Christian life.', 'Quakers and the Salvation Army have no sacraments at all — they believe the inner life of faith matters more than outward rituals.'],
      'Baptism is the most important as a starting point, but the Eucharist is more important for ongoing Christian life, so most Christians would disagree with the statement.'),
    task('d-1b-pilg', 'Paper 1 · Christianity (1B)', 'Pilgrimage', '"Pilgrimage has no value for Christians today."', DB('Christian', 'different Christian points of view'), false,
      ['God is everywhere, so many Protestants say there is no need to travel to a special place to pray.', 'Pilgrimage can be expensive, and the money could help the poor instead (Matthew 25:40).', 'It is not commanded by Jesus or a sacrament.'],
      ['Jesus\' own family went to Jerusalem every year (Luke 2:41), so pilgrimage has a long tradition.', 'Places such as Taizé, Iona and Walsingham help people pray, reflect, meet other Christians and grow closer to God.', 'Catholics believe some places, e.g. Lourdes, are linked to healing and Mary, and the experience can renew faith.'],
      'The statement is too extreme: pilgrimage is not essential, but it clearly has value for many Christians who come home with stronger faith.'),
    task('d-1b-bible', 'Paper 1 · Christianity (1B)', 'The Bible', '"Christians should read the Bible literally."', DB('Christian', 'different Christian points of view'), true,
      ['Fundamentalist Christians believe the Bible is the exact word of God, so every word is true.', '"All scripture is given by inspiration of God" (2 Timothy 3:16).', 'If parts are not literal, people may pick and choose what to believe.'],
      ['Most Christians believe the Bible is inspired but written by humans in their own times and styles (Dei Verbum, ch. 3).', 'Some parts are poetry, parables or symbolic (e.g. Genesis 1 read as a theological story, not science).', 'Liberal Christians read it as guidance that must be interpreted for today, e.g. on the role of women.'],
      'Reading every part literally is not convincing, because the Bible contains many kinds of writing; it is better read as inspired truth that must be interpreted.'),
    task('d-1b-women', 'Paper 1 · Christianity (1B)', 'Women in the Church', '"Women should be allowed to hold any role in the Church."', DB('Christian', 'different Christian points of view'), false,
      ['"There is neither male nor female: for ye are all one in Christ Jesus" (Galatians 3:28).', 'Paul praised Phebe, a servant (deacon) of the church (Romans 16:1); women were the first witnesses of the resurrection.', 'The Church of England has ordained women priests since 1994 and women bishops since 2015.'],
      ['The Catholic Church teaches only men can be priests, because Jesus chose twelve male apostles.', '"Let your women keep silence in the churches" (1 Corinthians 14:34) is read literally by some conservative Protestants.', 'Some Orthodox Christians say men and women are equal but have different roles.'],
      'The arguments for equality are stronger for most Christians in Britain today, but because the Catholic and Orthodox Churches disagree, the answer depends on how scripture and tradition are weighed.'),
    task('d-2c-qadr', 'Paper 2 · Islam (2C)', 'Al-Qadr and judgement', '"If Allah has already decided everything, it is not fair that humans are judged."', DB('Muslim', 'different Muslim points of view'), true,
      ['If Allah knows and decrees everything (al-Qadr), it seems people cannot truly choose.', 'The hadith says a vow cannot bring anything Allah has not already decreed (Sahih al-Bukhari 78:685).', 'Non-religious thinkers argue free will and predestination cannot both be true.'],
      ['Sunni Muslims believe Allah knows everything but humans still make real choices and are responsible for them.', 'Shi\'a Muslims stress \'Adl (justice): Allah is perfectly just, so He would never punish people for what they could not help.', 'On the Day of Judgement everyone is shown "with their record" (Surah 17:71) — their own deeds.'],
      'The problem is real, but most Muslims answer it: Allah\'s knowledge is not force, so judgement is fair.'),
    task('d-2c-salah', 'Paper 2 · Islam (2C)', 'Salah', '"Salah is the most important of the Five Pillars."', DB('Muslim', 'different Muslim points of view'), false,
      ['It is performed five times every day, so it shapes the whole day around Allah.', '"Lo! worship preserveth from lewdness and iniquity" (Surah 29:45).', 'Many Muslims say it is the first thing a person will be asked about on the Day of Judgement.'],
      ['The Shahadah is the foundation: without belief in Tawhid the other pillars mean nothing.', 'Zakah helps the poor directly and builds the ummah.', 'Shi\'a Muslims follow the Ten Obligatory Acts, where Salah is one duty among ten, including khums.'],
      'Salah is the most important practical pillar because it is daily, but the Shahadah is more fundamental, as all the others depend on it.'),
    task('d-2c-jihad', 'Paper 2 · Islam (2C)', 'Jihad', '"Greater jihad is more important than lesser jihad."', DB('Muslim'), true,
      ['Greater jihad is the daily struggle every Muslim faces to obey Allah and resist temptation.', 'A well-known saying calls the inner struggle the "greater" jihad (though many scholars think its chain is weak).', 'Lesser jihad is rare and only allowed under strict conditions.'],
      ['Lesser jihad can protect the whole Muslim community from attack (Surah 22:39).', 'The Qur\'an gives it detailed rules (Surah 2:190), showing it matters.', 'Both are forms of striving for Allah, so some say they cannot be ranked.'],
      'Greater jihad is more important for most Muslims, because it applies every day to everyone, while lesser jihad is only for rare situations of defence.'),
    task('d-2c-hajj', 'Paper 2 · Islam (2C)', 'Hajj', '"Hajj is the most important duty in a Muslim\'s life."', DB('Muslim'), false,
      ['It is a pillar every able Muslim must complete once, and it can bring forgiveness of sins.', 'It shows the unity and equality of the ummah — everyone wears simple ihram.', 'It follows in the steps of Ibrahim and Isma\'il (Surah 2:127).'],
      ['It is only required for those who are healthy and can afford it, so it cannot be the most important duty for everyone.', 'Salah is done five times a day and Shahadah is the foundation of all belief.', 'Helping others through Zakah may matter more than the cost of travel.'],
      'Hajj is extremely important but not the most important, because the daily duties of belief and prayer apply to every Muslim.'),
    task('d-4a-mir', 'Paper 4 · Mark\'s Gospel (4A)', 'Nature miracles', '"The nature miracles in Mark show that Jesus was the Son of God."', DB('Christian', 'non-religious points of view'), true,
      ['Calming the storm: only God controls nature — "What manner of man is this, that even the wind and the sea obey him?" (Mark 4:41).', 'Feeding the five thousand echoes God feeding Israel in the wilderness.', 'Walking on the water: "it is I" (Mark 6:50) echoes God\'s own name.'],
      ['Atheists and Humanists say there are natural explanations: storms stop, people shared food, Jesus may have walked on a sandbank.', 'Hume argued it is always more likely a report of a miracle is mistaken than that the laws of nature were broken.', 'Even in Mark the disciples did not understand ("their heart was hardened", Mark 6:52), so the miracles did not prove it to them.'],
      'For believers the miracles strongly point to Jesus as Son of God, but they cannot PROVE it to someone who does not accept miracles happen.'),
    task('d-4a-disc', 'Paper 4 · Mark\'s Gospel (4A)', 'The disciples', '"The disciples in Mark\'s Gospel are a poor example for Christians today."', DB('Christian'), false,
      ['They often misunderstand Jesus (Peter rebuked at Caesarea Philippi, "Get thee behind me, Satan", Mark 8:33).', 'They fail to heal the boy with the spirit (Mark 9:14–29).', 'They sleep in Gethsemane, all run away at the arrest, and Peter denies Jesus three times (Mark 14:66–72).'],
      ['They left everything at once to follow Jesus (Mark 1:17–20) — a model of commitment.', 'Their failures encourage Christians who also fail: Peter is forgiven and named at the tomb (Mark 16:7).', 'They were sent out to preach and heal (Mark 6:7–13), as Christians must today.'],
      'They are a mixed example, which makes them useful: they show both the cost of discipleship and that failure can be forgiven.'),
    task('d-4a-women', 'Paper 4 · Mark\'s Gospel (4A)', 'Women in Mark', '"Women in Mark\'s Gospel are better examples of discipleship than the Twelve."', DB('Christian'), false,
      ['The woman at Bethany anoints Jesus while the disciples complain; Jesus says she will be remembered (Mark 14:9).', 'The women stay at the cross when the men have fled (Mark 15:40–41).', 'The women are first at the tomb (Mark 16:1).'],
      ['The women also run away from the tomb "for they were afraid" (Mark 16:8).', 'The Twelve gave up everything and were sent out to preach and heal.', 'Mark shows that all disciples, men and women, are imperfect and need Jesus.'],
      'The women are generally the better example in Mark, especially in the Passion, though Mark shows no disciple is perfect.'),
    task('d-1a-mass', 'Paper 1 · Catholic Christianity (1A)', 'The Mass', '"The Mass is the most important part of Catholic life."', DB('Catholic', 'different Christian points of view'), true,
      ['The Church calls the Eucharist the "source and summit" of Christian life (Lumen Gentium 11).', 'Catholics believe Christ is truly present (transubstantiation), so they receive Jesus himself.', 'Attending Mass on Sundays is an obligation.'],
      ['Faith must be lived out in love for neighbour (Matthew 25:40) — Catholic Social Teaching.', 'Private prayer and the Rosary build a personal relationship with God every day.', 'Many Protestants see Holy Communion as a memorial only and put the Bible and preaching at the centre.'],
      'For Catholics the Mass is the most important single act, because all the Church\'s life flows from it and back to it, but it must lead to living out the faith.'),
    task('d-1a-mag', 'Paper 1 · Catholic Christianity (1A)', 'Authority', '"Catholics should always follow the Magisterium rather than their own conscience."', DB('Catholic'), false,
      ['The Magisterium is the Pope and bishops, guided by the Holy Spirit to teach truthfully (Catechism 100).', 'Individual conscience can be mistaken or poorly formed.', 'It keeps Catholics united in one faith.'],
      ['The Church teaches a person must follow a well-formed conscience (Catechism 1776–1802).', 'Conscience is formed BY the Church\'s teaching, so the two should agree.', 'Some Catholics disagree with particular teachings (e.g. on contraception) after careful thought.'],
      'Catholics should form their conscience using the Magisterium; in practice the two work together rather than against each other.')
  ];
  // Self-marking checklist for a 12-mark (d) answer, in plain words. 12 marks + 3 SPaG.
  window.RS_CHECK = {
    d: [['I kept to the EXACT statement, including its focus word (most, best, only, always…)', 1], ['I explained at least two arguments that agree, each with a reason', 2],
      ['I explained at least two arguments that disagree, each with a reason', 2], ['I named the viewpoints accurately (e.g. Catholic, Protestant, Sunni, Shi\'a, Humanist)', 1],
      ['I used a source of wisdom (scripture, teaching or scholar) and explained how it supports my point', 2], ['If the bullets asked for a non-religious or different religious view, I included it properly (or none was asked)', 1],
      ['I judged the arguments — I said which are stronger and WHY, not just listed them', 2], ['My conclusion answers the statement and follows from my arguments', 1]],
    spag: [['Specialist terms are spelt correctly (e.g. Eucharist, eschatology, Tawhid)', 1], ['Capital letters and punctuation are accurate (God, Allah, Bible, Qur\'an, Mark…)', 1], ['I used specialist vocabulary accurately and my sentences are clear', 1]]
  };

  const soon = (title, spec, grade) => ({ title, spec, grade, soon: true });
  const R = (id, name, grades, topics) => ({ id, name, grades, topics, built: false });
  window.MU_CONTENT = window.MU_CONTENT || {};
  window.MU_CONTENT.rs = {
    id: 'rs', name: 'Religious Studies', board: 'Edexcel RS A · 1RA0', spec: SPEC, strictSpec: true,
    regions: [
      R('rs1', 'Exam Skills · (a) (b) (c) (d)', '1–9', [soon('The (a) question', ['Skill (a)'], '1–4')]),
      R('rs2', 'Christianity · Beliefs & Teachings', '1–9', [soon('The Trinity', ['1B 1.1'], '1–4')]),
      R('rs3', 'Christianity · Practices', '1–9', [soon('Worship', ['1B 2.1'], '1–4')]),
      R('rs4', 'Christianity · Sources of Wisdom', '2–9', [soon('The Bible', ['1B 3.1'], '2–5')]),
      R('rs5', 'Christianity · Forms of Expression', '2–9', [soon('Paintings', ['1B 4.1'], '2–5')]),
      R('rs6', 'Islam · Beliefs & Teachings', '1–9', [soon('Six Beliefs', ['2C 1.1'], '1–4')]),
      R('rs7', 'Islam · Practices', '1–9', [soon('Shahadah', ['2C 2.2'], '1–4')]),
      R('rs8', 'Mark\'s Gospel · Who Is Jesus?', '1–9', [soon('Messiah', ['4A 1.1'], '1–4')]),
      R('rs9', 'Mark\'s Gospel · Discipleship', '1–9', [soon('The call', ['4A 2.1'], '1–4')]),
      R('rs10', 'The Memory Vault · Quotes, Terms & SPaG', '1–9', [soon('Quote vault', ['SPaG'], '1–6')]),
      R('rs11', 'The Evaluation Workshop · 12-Markers', '4–9', [soon('Evaluation', ['Skill (d)'], '4–9')]),
      R('rs12', 'Catholic Option (1A) · Beliefs & Practices', '1–9', [soon('Catholic beliefs', ['1A 1.1'], '1–5')]),
      R('rs13', 'Catholic Option (1A) · Sources & Expression', '2–9', [soon('Catholic sources', ['1A 3.1'], '2–6')])
    ]
  };
})();
