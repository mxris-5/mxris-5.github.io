/* Sanctum · Regions 12–13 — Catholic Christianity (Option 1A), in case the school sits 1A instead of 1B.
   Specification 1A 1.1–4.8. Catechism (CCC) and Vatican II documents are summarised, never quoted. Quotations: KJV.
   These regions sit at the end of the path and are not counted in the 1B progress total (they can be removed if not needed). */
(function () {
  const { Q, bank, register, topic } = window.RSQ;
  const P = '1A';

  const trin = topic({ id: 'rs-ca-trin', title: 'Catholic · The Trinity and the councils', grade: '1–6', spec: ['1A 1.1', '1A 1.2'], paper: P,
    blurb: 'One God in three Persons; the baptism of Jesus (Matthew 3:13–17); the Councils of Nicaea and Constantinople.',
    cards: [['The Trinity', 'One God (Deuteronomy 6:4) in three co-equal Persons: Father, Son and Holy Spirit.', 'Expressed in the Nicene Creed, said at every Sunday Mass.'],
      ['Biblical basis', 'Baptism of Jesus (Matthew 3:13–17): Son baptised, Spirit descends like a dove, the Father\'s voice.', 'Matthew 28:19: baptise "in the name of the Father, and of the Son, and of the Holy Ghost".'],
      ['The councils', 'First Council of Nicaea (325): the Son is "of one substance with the Father" — against Arius, who said the Son was created.', 'First Council of Constantinople (381): the Holy Spirit is fully God, "the Lord and giver of life".'],
      ['In Catholic life', 'Sign of the cross; baptism; the Gloria and the Creed at Mass.']],
    flash: [['When was the First Council of Nicaea?', '325.'], ['What did Nicaea teach about the Son?', 'He is of one substance with the Father (fully God).'], ['When was the First Council of Constantinople?', '381.'], ['What did Constantinople add?', 'The full divinity of the Holy Spirit.'], ['Who did Nicaea oppose?', 'Arius, who taught the Son was created.']],
    gens: bank('rs-ca-trin', [
      Q(1, 'When was the First Council of Nicaea?', '325', ['381', '1054', '1545'], 'It produced the first form of the Nicene Creed.'),
      Q(1, 'What did the First Council of Constantinople (381) confirm?', 'The Holy Spirit is fully God', ['The Pope is infallible', 'There are seven sacraments', 'Mary was assumed into heaven'], '"the Lord and giver of life".'),
      Q(2, 'Which teaching did the Council of Nicaea reject?', 'Arius\' view that the Son was created and not fully God', ['The resurrection', 'The virgin birth', 'Baptism'], 'Homoousios: "of one substance".'),
      Q(2, 'Which passage shows the Trinity at Jesus\' baptism for Paper 1A?', 'Matthew 3:13–17', ['Mark 4:35–41', 'Luke 2:41–43', 'John 11:17–27'], 'Named in 1A 1.2.'),
      Q(3, 'How does belief in the Trinity appear in the Mass?', 'The sign of the cross, the Gloria and the Nicene Creed all name Father, Son and Holy Spirit', ['It does not appear', 'Only in Lent', 'Only at baptisms'], 'Belief shapes worship.')]),
    learn: { read: ['Catholics believe in one God (Deuteronomy 6:4) in three co-equal Persons. At Jesus\' baptism (Matthew 3:13–17) all three are revealed together.', 'The First Council of Nicaea (325) taught, against Arius, that the Son is "of one substance with the Father". The First Council of Constantinople (381) confirmed that the Holy Spirit is fully God.', 'Catholics express the Trinity in the sign of the cross, baptism, the Gloria and the Creed at every Sunday Mass.'],
      ex: ['Explain two ways the baptism of Jesus shows the Trinity. (4)', ['Way 1: the Father speaks. Develop: "This is my beloved Son" shows the Father and Son are distinct Persons.', 'Way 2: the Spirit descends like a dove. Develop: the third Person is present, so all three act together.'], '4/4 — use events in the baptism, as the 2025 report expected.'],
      tip: 'Two councils, two dates: Nicaea 325 (Son), Constantinople 381 (Spirit).' } });

  const creat = topic({ id: 'rs-ca-creat', title: 'Catholic · Creation and the nature of humanity', grade: '2–7', spec: ['1A 1.3', '1A 1.4'], paper: P,
    blurb: 'Genesis 1–3 read literally or metaphorically; God as creator; humans in God\'s image; dominion and stewardship.',
    cards: [['God the creator', 'Genesis 1–3: God creates everything; benevolent, omnipotent, eternal.', 'The Catholic Church reads Genesis as true but not a scientific account; it accepts the Big Bang and evolution as compatible with faith.', 'Some Christians (creationists) read it literally.'],
      ['Humans in God\'s image', '"So God created man in his own image" (Genesis 1:27): dignity, reason, a soul, the ability to love.', 'Every life is sacred.'],
      ['Dominion and stewardship', 'Dominion: authority over creation (Genesis 1:28).', 'Stewardship: care for creation on God\'s behalf — "to dress it and to keep it" (Genesis 2:15).', 'Catholic teaching stresses responsible stewardship, not exploitation.']],
    flash: [['What is stewardship?', 'Caring for the world on God\'s behalf.'], ['Genesis 2:15?', '"…put him into the garden of Eden to dress it and to keep it."'], ['Catholic view of Genesis and science?', 'Genesis is true about God and humanity, but not a science text; evolution and the Big Bang can fit with faith.'], ['What does "image of God" mean?', 'Humans share something of God (reason, love, a soul), giving them dignity.']],
    gens: bank('rs-ca-creat', [
      Q(1, 'What does stewardship mean?', 'Looking after the world on God\'s behalf', ['Owning the world', 'Ignoring nature', 'Worshipping nature'], 'Genesis 2:15.'),
      Q(1, 'Which verse says humans are made in God\'s image?', 'Genesis 1:27', ['Genesis 1:1', 'Genesis 2:15', 'Genesis 3:6'], 'The basis of human dignity.'),
      Q(2, 'How does the Catholic Church usually read Genesis 1?', 'As true about God and humanity, but not as a scientific account', ['As a literal science textbook', 'As false', 'As a story about Abraham'], 'Faith and science can agree.'),
      Q(2, 'What is "dominion"?', 'Authority over creation given by God', ['Destruction of nature', 'A type of prayer', 'A Church document'], 'Genesis 1:28 — to be used responsibly.'),
      Q(3, 'Why might a Catholic support action on climate change?', 'As stewards, humans must care for God\'s creation, not exploit it', ['Because dominion means using everything up', 'Because the Bible says nothing about nature', 'Because only scientists care'], 'Stewardship in practice.')]),
    learn: { read: ['Genesis 1–3 teaches that God, benevolent, omnipotent and eternal, created everything. Some Christians read it literally; the Catholic Church reads it as true about God and humanity, not as science.', 'Humans are made "in his own image" (Genesis 1:27): every person has dignity.', 'God gave humans dominion (Genesis 1:28), but as stewards: "to dress it and to keep it" (Genesis 2:15).'],
      ex: ['Outline three Catholic beliefs about humanity in creation. (3)', ['Three beliefs.'], 'Humans are made in the image of God. / Humans have a soul given by God. / Humans are stewards who must care for creation.'],
      tip: 'Dominion = authority; stewardship = responsibility.' } });

  const pasch = topic({ id: 'rs-ca-pasch', title: 'Catholic · Incarnation, Paschal mystery and salvation', grade: '2–7', spec: ['1A 1.5', '1A 1.6', '1A 1.7'], paper: P,
    blurb: 'The Word made flesh (John 1:1–18), the life, death, resurrection and ascension of Jesus (Luke 24), and salvation by grace.',
    cards: [['Incarnation', 'Jesus is the incarnate Son and divine Word: "the Word was made flesh" (John 1:14).', 'Fully God and fully human.'],
      ['The Paschal mystery', 'The saving events of Jesus\' passion, death, resurrection and ascension.', 'Luke 24: the empty tomb, the road to Emmaus, the ascension.', 'Its "redemptive efficacy": it truly saves — Catholics share in it through the sacraments, especially the Mass.'],
      ['Salvation and grace', 'Grace: God\'s free gift of his life and love.', 'John 3:10–21: "God so loved the world…".', 'Acts 4:8–12: salvation through Jesus alone.', 'Catholics: faith shown in good works and the sacraments.']],
    flash: [['What is the Paschal mystery?', 'The passion, death, resurrection and ascension of Jesus that save humanity.'], ['Which chapter of Luke is named for the Paschal mystery?', 'Luke 24.'], ['What does "redemptive efficacy" mean?', 'Jesus\' death and resurrection really do save people.'], ['How do Catholics share in the Paschal mystery?', 'Through the sacraments, especially the Mass.']],
    gens: bank('rs-ca-pasch', [
      Q(1, 'What does the Paschal mystery refer to?', 'Jesus\' passion, death, resurrection and ascension', ['Jesus\' birth only', 'Pentecost only', 'The creation of the world'], '"Paschal" comes from Passover.'),
      Q(1, 'Which gospel chapter does 1A use for the resurrection and ascension?', 'Luke 24', ['Mark 1', 'John 3', 'Matthew 5'], 'Including Emmaus.'),
      Q(2, 'What is the ascension?', 'Jesus returning to the Father in heaven', ['Jesus\' birth', 'The coming of the Holy Spirit', 'Jesus\' baptism'], 'Luke 24:51.'),
      Q(2, 'Which passages are named for salvation in 1A?', 'John 3:10–21 and Acts 4:8–12', ['Genesis 1–3', 'Mark 8:27–33', 'Matthew 6:5–14'], 'Same as 1B 1.5.'),
      Q(3, 'Which sentence best explains the "redemptive efficacy" of the Paschal mystery?', 'Jesus\' death and resurrection actually restore humanity\'s relationship with God, not just set an example', ['It was a good story', 'It only affected the disciples', 'It has no effect today'], 'Catholics share in it through the sacraments.')]),
    learn: { read: ['Jesus is the incarnate Son and the divine Word: "the Word was made flesh" (John 1:1–18).', 'The Paschal mystery is his passion, death, resurrection and ascension (Luke 24). Catholics believe it really saves ("redemptive efficacy"), and they share in it through the sacraments, especially the Mass.', 'Salvation comes through grace and through Jesus alone (John 3:10–21; Acts 4:8–12), lived out in faith, good works and the sacraments.'],
      ex: ['Explain two reasons why the ascension is important for Catholics. (4)', ['Reason 1: Jesus returned to the Father. Develop: it completes the Paschal mystery and shows his divine glory.', 'Reason 2: it prepares for the Spirit. Develop: Jesus promised the Spirit would come, so the Church continues his work.'], '4/4 — about the ascension, not Pentecost (2025 report).'],
      tip: 'Ascension ≠ Pentecost.' } });

  const escha = topic({ id: 'rs-ca-escha', title: 'Catholic · Eschatology', grade: '3–8', spec: ['1A 1.8'], paper: P,
    blurb: 'Resurrection, judgement, heaven, hell and purgatory (John 11:17–27; 2 Corinthians 5:1–10).',
    cards: [['Sources', '"I am the resurrection, and the life" (John 11:25), said to Martha before raising Lazarus.', '"we must all appear before the judgment seat of Christ" (2 Corinthians 5:10).'],
      ['Catholic teaching', 'Particular judgement at death; final (last) judgement at the end of time.', 'Heaven: eternal life with God. Hell: eternal separation, freely chosen.', 'Purgatory: purification for those who die in God\'s friendship but are not yet perfect; Catholics pray for the dead.'],
      ['Divergent Christian views', 'Most Protestants reject purgatory.', 'Some liberal Christians hope all will be saved.']],
    flash: [['John 11:25?', '"I am the resurrection, and the life…"'], ['Particular judgement?', 'Judgement of each soul immediately after death.'], ['Why do Catholics pray for the dead?', 'To help those in purgatory.'], ['Final judgement?', 'Judgement of all at the end of time.']],
    gens: bank('rs-ca-escha', [
      Q(1, 'What is purgatory?', 'A state of purification after death before heaven', ['Hell', 'A place on earth', 'The Day of Judgement'], 'Catholic teaching.'),
      Q(1, 'Who did Jesus say "I am the resurrection, and the life" to?', 'Martha', ['Peter', 'Mary Magdalene', 'Pilate'], 'John 11:25, before raising Lazarus.'),
      Q(2, 'Why do Catholics pray for the dead?', 'To help souls being purified in purgatory', ['To bring them back to life', 'To curse them', 'Because they are in hell'], 'Requiem Masses.'),
      Q(2, 'What is the particular judgement?', 'Each person\'s judgement immediately after death', ['The end of the world', 'A Church court', 'Baptism'], 'Final judgement comes later.'),
      Q(3, 'Which is a divergent Christian view to use in a 12-marker on purgatory?', 'Most Protestants reject purgatory as unbiblical', ['Catholics reject heaven', 'Humanists believe in purgatory', 'Muslims believe in the particular judgement'], 'Name the denomination.')]),
    learn: { read: ['Jesus told Martha "I am the resurrection, and the life" (John 11:25). Paul taught that all "must appear before the judgment seat of Christ" (2 Corinthians 5:10).', 'Catholics believe in a particular judgement at death and a final judgement at the end of time; heaven, hell (freely chosen separation from God), and purgatory for those needing purification. They pray for the dead.', 'Most Protestants reject purgatory; some Christians hope all will be saved.'],
      ex: ['Outline three Catholic beliefs about life after death. (3)', ['Three beliefs.'], 'Each person is judged by God at death. / Some souls are purified in purgatory before heaven. / There will be a final judgement at the end of time.'],
      tip: 'Particular judgement (death) vs final judgement (end of time).' } });

  const sacr = topic({ id: 'rs-ca-sacr', title: 'Catholic · Sacraments and the Mass', grade: '2–8', spec: ['1A 2.1', '1A 2.2'], paper: P,
    blurb: 'The seven sacraments (CCC 1210–1211), and the Mass as "source and summit" of Christian life.',
    cards: [['The seven sacraments', 'Initiation: Baptism, Confirmation, Eucharist.', 'Healing: Reconciliation, Anointing of the Sick.', 'Service of communion: Holy Orders, Matrimony.', 'CCC 1210–1211: they touch every stage of life and form one whole, centred on the Eucharist.'],
      ['Sacramental nature of reality', 'God\'s presence can be met through physical things and actions.', 'Orthodox: seven "holy mysteries". Most Protestants: two sacraments.'],
      ['Confirmation', 'The bishop anoints with chrism: "Be sealed with the Gift of the Holy Spirit."', 'Effects: strengthens baptismal grace, gifts of the Spirit, fuller part in the Church\'s mission.'],
      ['The Mass', 'Introductory Rites → Liturgy of the Word → Liturgy of the Eucharist → Concluding Rite.', 'Transubstantiation: bread and wine become the body and blood of Christ.', 'The "source and summit" of Christian life (Lumen Gentium 11; CCC 1324); sharing the bread unites Catholics with Christ and each other (Lumen Gentium 7).', 'Contrast: evangelical worship centres on preaching and spontaneous praise.']],
    flash: [['Three sacraments of initiation?', 'Baptism, Confirmation, Eucharist.'], ['Two sacraments of healing?', 'Reconciliation, Anointing of the Sick.'], ['Two sacraments of service?', 'Holy Orders, Matrimony.'], ['Four parts of the Mass?', 'Introductory Rites, Liturgy of the Word, Liturgy of the Eucharist, Concluding Rite.'], ['Why is the Eucharist "source and summit"?', 'All Christian life flows from it and leads back to it.']],
    gens: bank('rs-ca-sacr', [
      Q(1, 'Which is a sacrament of healing?', 'Reconciliation', ['Baptism', 'Matrimony', 'Confirmation'], 'With Anointing of the Sick.'),
      Q(1, 'Who usually confirms Catholics?', 'A bishop', ['A deacon', 'A parent', 'A godparent'], 'With chrism oil.'),
      Q(1, 'What is the second main part of the Mass?', 'The Liturgy of the Word', ['The Concluding Rite', 'The Introductory Rites', 'The Liturgy of the Hours'], 'Readings, psalm, gospel, homily.'),
      Q(2, 'Which is an effect of confirmation?', 'It strengthens the gifts of the Holy Spirit received at baptism', ['It forgives all future sins', 'It makes someone a priest', 'It replaces baptism'], 'The 2025 paper asked for effects.'),
      Q(2, 'What do Catholics mean by calling the Eucharist the "source and summit"?', 'All Christian life flows from it and leads back to it', ['It is the first sacrament received', 'It happens on a mountain', 'It is optional'], 'Lumen Gentium 11.'),
      Q(3, 'How does evangelical worship differ from the Mass?', 'It centres on preaching and spontaneous praise rather than the Eucharist', ['It uses Latin', 'It is always silent', 'It has seven sacraments'], 'Divergent worship.')]),
    learn: { read: ['Catholics recognise seven sacraments (CCC 1210–1211): initiation (Baptism, Confirmation, Eucharist), healing (Reconciliation, Anointing of the Sick) and service (Holy Orders, Matrimony). The Orthodox also have seven; most Protestants two.', 'At Confirmation the bishop anoints with chrism and the person is sealed with the Holy Spirit, strengthening baptismal grace.', 'The Mass has four parts. Catholics believe in transubstantiation, and call the Eucharist the "source and summit" of Christian life (Lumen Gentium 11).', 'Evangelical worship focuses more on preaching and spontaneous praise.'],
      ex: ['Outline three effects of the sacrament of confirmation. (3)', ['Three effects.'], 'It strengthens the grace given at baptism. / It gives the gifts of the Holy Spirit. / It commits the person to the Church\'s mission.'],
      tip: 'Learn the 3–2–2 grouping of the seven sacraments.' } });

  const fun = topic({ id: 'rs-ca-fun', title: 'Catholic · The funeral rite', grade: '2–6', spec: ['1A 2.3'], paper: P,
    blurb: 'Prayers at home, the funeral Mass in church, and the committal at the cemetery — and what they express.',
    cards: [['At home', 'Prayers with the family; vigil or reception of the body.'], ['In church', 'Funeral Mass: the coffin is sprinkled with holy water (recalling baptism), covered with a white pall; the Paschal candle burns (Christ\'s resurrection); incense.', 'Readings and prayers of hope.'],
      ['At the cemetery', 'The rite of committal: final prayers as the body is buried (or cremated).'], ['What it expresses', 'Hope of resurrection; prayer for the soul; comfort for mourners; thanks for the person\'s life.', 'The specification also refers to guidance from Cardinal Vincent Nichols, Archbishop of Westminster, on planning one\'s funeral.']],
    flash: [['Why is the coffin sprinkled with holy water?', 'To recall the person\'s baptism.'], ['What does the Paschal candle symbolise?', 'The risen Christ.'], ['Three stages of the funeral rite?', 'Home, church, cemetery.'], ['Main purpose of a Catholic funeral?', 'To pray for the soul and express hope in the resurrection.']],
    gens: bank('rs-ca-fun', [
      Q(1, 'Which candle is lit at a Catholic funeral?', 'The Paschal candle', ['An Advent candle', 'A birthday candle', 'A Hanukkah candle'], 'The risen Christ.'),
      Q(1, 'What is the committal?', 'The final prayers at the burial or cremation', ['The first prayers at home', 'The homily', 'The Creed'], 'At the cemetery.'),
      Q(2, 'Why is holy water sprinkled on the coffin?', 'To recall the person\'s baptism', ['To clean it', 'To cool it', 'To bless the mourners only'], 'Life in Christ began at baptism.'),
      Q(3, 'Which belief does the whole funeral rite express most?', 'Hope in the resurrection and eternal life', ['That death is the end', 'That the dead return as ghosts', 'Reincarnation'], 'Links to eschatology.')]),
    learn: { read: ['The Catholic funeral rite has three stages: prayers at home, the funeral Mass in church, and the committal at the cemetery.', 'The coffin is sprinkled with holy water (baptism) and covered with a white pall; the Paschal candle (the risen Christ) burns nearby.', 'The rite prays for the soul, comforts the mourners and expresses hope in the resurrection. The specification also refers to Cardinal Vincent Nichols\' guidance on planning one\'s funeral.'],
      ex: ['Explain two reasons Catholics hold a funeral Mass. (4)', ['Reason 1: to pray for the dead. Develop: they believe prayer can help a soul in purgatory.', 'Reason 2: to express hope. Develop: the Paschal candle shows faith that the person will share in Christ\'s resurrection.'], '4/4.'],
      tip: 'Home → church → cemetery.' } });

  const piety = topic({ id: 'rs-ca-piety', title: 'Catholic · Prayer, popular piety and pilgrimage', grade: '2–7', spec: ['1A 2.4', '1A 2.5', '1A 2.6'], paper: P,
    blurb: 'Prayer as raising hearts and minds to God; the Rosary, adoration, Stations of the Cross; Jerusalem, Lourdes, Rome, Walsingham.',
    cards: [['Prayer', 'The Catechism describes prayer as raising the heart and mind to God.', 'The Lord\'s Prayer (Matthew 6:5–14).', 'Formulaic prayer (set words, e.g. the Hail Mary) and extempore prayer (own words).'],
      ['Popular piety (CCC 1674–1676)', 'Rosary: beads; Hail Marys while meditating on events in Jesus\' and Mary\'s lives (the mysteries).', 'Eucharistic adoration: praying before the Blessed Sacrament displayed in a monstrance.', 'Stations of the Cross: praying at 14 scenes of Jesus\' last journey, especially in Lent.'],
      ['Pilgrimage', 'Jerusalem: where Jesus died and rose.', 'Lourdes (France): where Mary appeared to St Bernadette in 1858; many seek healing.', 'Rome: tombs of Saints Peter and Paul; the Pope.', 'Walsingham: England\'s national shrine of Mary.']],
    flash: [['What is the Rosary?', 'A prayer using beads, saying Hail Marys and meditating on the mysteries.'], ['What is Eucharistic adoration?', 'Praying before the consecrated host displayed in a monstrance.'], ['How many Stations of the Cross?', '14.'], ['What happened at Lourdes in 1858?', 'Mary appeared to St Bernadette.'], ['Formulaic vs extempore prayer?', 'Set words vs your own words.']],
    gens: bank('rs-ca-piety', [
      Q(1, 'How many Stations of the Cross are there?', '14', ['7', '10', '12'], 'Especially prayed on Good Friday.'),
      Q(1, 'At Lourdes, who saw visions of Mary in 1858?', 'Bernadette', ['Francis', 'Teresa', 'Columba'], 'Now a major healing pilgrimage site.'),
      Q(1, 'What is a monstrance used for?', 'Displaying the consecrated host for adoration', ['Holding holy water', 'Burning incense', 'Ringing bells'], 'Eucharistic adoration.'),
      Q(2, 'What is extempore prayer?', 'Prayer in your own words', ['Prayer in Latin', 'Prayer using beads', 'A set prayer'], 'Formulaic = set words.'),
      Q(2, 'Why might Catholics visit Rome?', 'To visit the tombs of Saints Peter and Paul and see the Pope', ['Because Jesus was born there', 'Because of St Bernadette', 'Because of Taizé'], 'The centre of the Catholic Church.'),
      Q(3, 'Why is popular piety valued by the Church?', 'It helps ordinary Catholics pray and live their faith every day, leading them to the liturgy', ['It replaces the Mass', 'It is required to be saved', 'It is only for priests'], 'CCC 1674–1676.')]),
    learn: { read: ['The Catechism describes prayer as raising the heart and mind to God. Catholics pray the Lord\'s Prayer (Matthew 6:5–14), formulaic prayers such as the Hail Mary, and extempore prayer.', 'Popular piety (CCC 1674–1676) includes the Rosary, Eucharistic adoration and the Stations of the Cross.', 'Pilgrimage sites include Jerusalem, Lourdes (Mary appeared to Bernadette, 1858), Rome (Saints Peter and Paul, the Pope) and Walsingham.'],
      ex: ['Outline three forms of popular piety. (3)', ['Three forms.'], 'Praying the Rosary. / Eucharistic adoration. / Praying the Stations of the Cross.'],
      tip: 'Learn what happens at each pilgrimage site.' } });

  const cst = topic({ id: 'rs-ca-cst', title: 'Catholic · Social teaching and mission', grade: '3–8', spec: ['1A 2.7', '1A 2.8'], paper: P,
    blurb: 'Love of neighbour, justice and the poor (Evangelii Gaudium 182–237; Matthew 25:31–46; CAFOD) — and evangelism.',
    cards: [['Catholic Social Teaching', 'Every person has God-given dignity.', 'Love of neighbour; justice, peace and reconciliation.', 'A special concern for the poor — Pope Francis in Evangelii Gaudium (2013) calls for the poor to be included in society.'],
      ['The Sheep and the Goats', '"Inasmuch as ye have done it unto one of the least of these my brethren, ye have done it unto me" (Matthew 25:40).'],
      ['CAFOD', 'The Catholic Agency for Overseas Development, the Church in England and Wales\' aid agency, founded 1962.', 'Emergency relief, long-term development and campaigning for justice.'],
      ['Mission and evangelism', 'Jesus\' commission: "Go ye therefore, and teach all nations, baptizing them…" (Matthew 28:19).', 'Evangelii Gaudium ch. 5: evangelisers filled with the Spirit.', 'History: the apostles, Augustine\'s mission to England (597), modern "new evangelisation".']],
    flash: [['What is Catholic Social Teaching?', 'The Church\'s teaching on human dignity, justice and care for the poor.'], ['Who wrote Evangelii Gaudium, and when?', 'Pope Francis, 2013.'], ['What does CAFOD stand for?', 'Catholic Agency for Overseas Development.'], ['When was CAFOD founded?', '1962.'], ['Great Commission verse for 1A?', 'Matthew 28:19.']],
    gens: bank('rs-ca-cst', [
      Q(1, 'What does CAFOD stand for?', 'Catholic Agency for Overseas Development', ['Christian Aid For Our Development', 'Church And Faith Overseas Department', 'Catholic Action For Our Diocese'], 'Founded 1962.'),
      Q(1, 'Which Pope wrote Evangelii Gaudium?', 'Pope Francis', ['Pope John Paul II', 'Pope Benedict XVI', 'Pope Leo XIV'], '2013.'),
      Q(2, 'What does Catholic Social Teaching say about the poor?', 'They have equal dignity and must be included in society — a special concern for the Church', ['They should help themselves', 'Poverty is a punishment', 'It does not mention them'], 'Evangelii Gaudium 182–237.'),
      Q(2, 'Which parable underpins Catholic Social Teaching?', 'The Sheep and the Goats (Matthew 25:31–46)', ['The Sower', 'The Tenants', 'The Prodigal Son'], 'Helping the least is helping Christ.'),
      Q(3, 'Which is the strongest argument that including the poor is central to Catholic life?', 'Jesus identified himself with the poor (Matthew 25:40), so serving them is serving Christ', ['It is good publicity', 'The Church is rich', 'It is required by law'], 'Use for "inclusion of the poor" 12-markers.')]),
    learn: { read: ['Catholic Social Teaching: every person has dignity; Catholics must love their neighbour and work for justice, peace and reconciliation, with special care for the poor (Evangelii Gaudium, 2013).', 'Jesus\' parable of the Sheep and the Goats: "Inasmuch as ye have done it unto one of the least of these… ye have done it unto me" (Matthew 25:40). CAFOD (founded 1962) puts this into action.', 'Mission: Jesus said "teach all nations, baptizing them" (Matthew 28:19). Evangelii Gaudium ch. 5 calls Catholics to be Spirit-filled evangelisers.'],
      ex: ['Explain two ways the Church fulfils Jesus\' commission. (4)', ['Way 1: evangelism. Develop: Catholics share the gospel, e.g. through parish missions and courses for adults who want to join the Church.', 'Way 2: service. Develop: through CAFOD and parish groups the Church shows the gospel in action.'], '4/4.'],
      tip: 'CAFOD 1962; Evangelii Gaudium 2013.' } });

  register('rs12', [trin, creat, pasch, escha, sacr, fun, piety, cst]);

  const bible = topic({ id: 'rs-ca-bible', title: 'Catholic · The Bible and its interpretation', grade: '2–7', spec: ['1A 3.1', '1A 3.2'], paper: P,
    blurb: 'The 73-book Catholic Bible (Council of Trent), inspiration (2 Timothy 3:16) and interpretation (CCC 105–108).',
    cards: [['Structure', 'Old Testament: law, history, prophets, writings. New Testament: gospels, letters.', 'The Catholic Bible has 73 books, including the deuterocanonical books (e.g. Tobit, 1 and 2 Maccabees), confirmed by the Council of Trent (1546).'],
      ['Inspiration', '"All scripture is given by inspiration of God" (2 Timothy 3:16).', 'CCC 105–108: God is the author; the human writers are true authors; scripture teaches truth for our salvation; Christianity is not a "religion of the book" but of the living Word, Jesus.'],
      ['Interpretation', 'Not read in a fundamentalist, literal way.', 'Read within Tradition and the teaching of the Magisterium.']],
    flash: [['How many books in the Catholic Bible?', '73.'], ['Which council confirmed the Catholic canon?', 'The Council of Trent (1546).'], ['CCC 105–108 teaches…', 'God is the author of scripture through inspired human authors.'], ['Do Catholics read the Bible literally?', 'No — as inspired truth, interpreted with Tradition and the Magisterium.']],
    gens: bank('rs-ca-bible', [
      Q(1, 'How many books are in the Catholic Bible?', '73', ['66', '39', '27'], 'Including the deuterocanonical books.'),
      Q(1, 'Which council confirmed the Catholic canon of scripture?', 'The Council of Trent', ['Vatican II', 'Nicaea', 'Constantinople'], '1546.'),
      Q(2, 'Which describes the Catholic view of scripture?', 'Inspired by God, written by true human authors, interpreted with Tradition', ['Literally dictated word for word', 'A purely human book', 'Less important than the Qur\'an'], 'CCC 105–108.'),
      Q(3, 'Examiners warned students against one claim about Catholics and the Bible. Which?', 'That Catholics take every word of the Bible literally', ['That the Bible is inspired', 'That the Bible has two testaments', 'That Catholics read the Bible at Mass'], '2025 1A report.')]),
    learn: { read: ['The Catholic Bible has 73 books, including the deuterocanonical books, confirmed by the Council of Trent.', 'It is inspired — "All scripture is given by inspiration of God" (2 Timothy 3:16). The Catechism (105–108) teaches that God is the author, working through true human authors.', 'Catholics do not read it in a fundamentalist way; they interpret it with Tradition and the Magisterium.'],
      ex: ['Outline three Catholic beliefs about the Bible. (3)', ['Three beliefs.'], 'It is inspired by God. / Its human writers are true authors. / It must be interpreted with the teaching of the Church.'],
      tip: 'Never write that Catholics read the whole Bible literally.' } });

  const mag = topic({ id: 'rs-ca-mag', title: 'Catholic · Magisterium and the Second Vatican Council', grade: '3–8', spec: ['1A 3.3', '1A 3.4'], paper: P,
    blurb: 'The Church\'s teaching authority (CCC 100) — conciliar and pontifical — and Vatican II\'s four constitutions.',
    cards: [['The Magisterium', 'The teaching authority of the Pope and the bishops in communion with him (CCC 100).', 'Conciliar: bishops together in an ecumenical council.', 'Pontifical: the Pope teaching alone; "ex cathedra" statements are infallible (defined at Vatican I, 1870) — e.g. the Assumption of Mary (1950).'],
      ['Vatican II (1962–65)', 'Called by Pope John XXIII; completed under Paul VI.', 'Dei Verbum: Divine Revelation (scripture and Tradition).', 'Lumen Gentium: the Church — the People of God.', 'Sacrosanctum Concilium: the liturgy — Mass in local languages, active participation.', 'Gaudium et Spes: the Church in the modern world.']],
    flash: [['What is the Magisterium?', 'The teaching authority of the Pope and the bishops in communion with him.'], ['What does "ex cathedra" mean?', '"From the chair" — infallible papal teaching.'], ['When was Vatican II?', '1962–65.'], ['Which Vatican II document is about the liturgy?', 'Sacrosanctum Concilium.'], ['Which is about the Church in the modern world?', 'Gaudium et Spes.']],
    gens: bank('rs-ca-mag', [
      Q(1, 'Which Vatican II document is about the liturgy?', 'Sacrosanctum Concilium', ['Dei Verbum', 'Lumen Gentium', 'Gaudium et Spes'], 'Mass in local languages.'),
      Q(1, 'When did Vatican II take place?', '1962–65', ['1869–70', '1545–63', '325'], 'Called by John XXIII.'),
      Q(2, 'What is pontifical Magisterium?', 'The Pope teaching with authority alone', ['Bishops teaching in a council', 'Priests in parishes', 'Lay people voting'], 'Conciliar = in council.'),
      Q(2, 'What did Sacrosanctum Concilium change?', 'Mass could be celebrated in local languages with fuller participation', ['It abolished the Mass', 'It added an eighth sacrament', 'It closed churches'], 'Active participation.'),
      Q(3, 'Which document would you use for "the Church is the People of God"?', 'Lumen Gentium', ['Gaudium et Spes', 'Sacrosanctum Concilium', 'Musicam Sacram'], 'Dogmatic Constitution on the Church.')]),
    learn: { read: ['The Magisterium is the teaching authority of the Pope and the bishops in communion with him (CCC 100). It can be conciliar (in council) or pontifical (the Pope alone); ex cathedra teaching is infallible.', 'The Second Vatican Council (1962–65) produced four constitutions: Dei Verbum (revelation), Lumen Gentium (the Church), Sacrosanctum Concilium (the liturgy) and Gaudium et Spes (the Church in the modern world).'],
      ex: ['Outline three outcomes of the Second Vatican Council. (3)', ['Three outcomes.'], 'Mass could be said in local languages. / Lay people were given a fuller role in the Church. / The Church engaged more with the modern world (Gaudium et Spes).'],
      tip: 'Four documents: DV, LG, SC, GS.' } });

  const church = topic({ id: 'rs-ca-church', title: 'Catholic · The Church, its four marks and Mary', grade: '3–8', spec: ['1A 3.5', '1A 3.6', '1A 3.7'], paper: P,
    blurb: 'Body of Christ and People of God; one, holy, catholic and apostolic; Mary as model of the Church.',
    cards: [['Body of Christ, People of God', '"we, being many, are one body in Christ" (Romans 12:5); 1 Corinthians 12.'],
      ['The four marks', 'One: united in faith, sacraments and leadership.', 'Holy: made holy by Christ and the Spirit.', 'Catholic: universal — for everyone, everywhere.', 'Apostolic: founded on the apostles; bishops are their successors.', 'Stated in the Creed of the Council of Constantinople (381).'],
      ['Mary', 'At the Annunciation (Luke 1:26–38): "Behold the handmaid of the Lord; be it unto me according to thy word."', 'CCC 963–975: Mother of the Church; model of faith, discipleship and charity.', 'Catholic beliefs: Immaculate Conception (defined 1854) and the Assumption (defined 1950).']],
    flash: [['Four marks of the Church?', 'One, holy, catholic, apostolic.'], ['What does "catholic" mean?', 'Universal.'], ['What does "apostolic" mean?', 'Founded on the apostles, whose successors are the bishops.'], ['Mary\'s words at the Annunciation?', '"Behold the handmaid of the Lord; be it unto me according to thy word."'], ['Why is Mary a model for Catholics?', 'Her faith, obedience and love.']],
    gens: bank('rs-ca-church', [
      Q(1, 'Which is one of the four marks of the Church?', 'Apostolic', ['Roman', 'Ancient', 'Western'], 'One, holy, catholic, apostolic.'),
      Q(1, 'What does "catholic" mean as a mark of the Church?', 'Universal', ['Holy', 'Roman', 'Old'], 'The 2025 report: some students confused it with "one".'),
      Q(2, 'What is the Annunciation?', 'The angel Gabriel telling Mary she will bear the Son of God', ['Mary\'s death', 'Jesus\' ascension', 'Pentecost'], 'Luke 1:26–38.'),
      Q(2, 'Why is Mary called a model of the Church?', 'She shows perfect faith and obedience to God', ['She wrote a gospel', 'She was a priest', 'She founded Rome'], 'CCC 963–975.'),
      Q(3, 'Which source best supports "Mary is a model of discipleship"?', '"Behold the handmaid of the Lord; be it unto me according to thy word" (Luke 1:38)', ['"Let your women keep silence in the churches"', '"Get thee behind me, Satan"', '"Remember the sabbath day"'], 'Faith and obedience.')]),
    learn: { read: ['The Church is the Body of Christ (Romans 12:4–6; 1 Corinthians 12) and the People of God.', 'Its four marks, from the Creed of Constantinople (381): one, holy, catholic (universal) and apostolic.', 'Mary is the model of the Church: at the Annunciation she said "Behold the handmaid of the Lord; be it unto me according to thy word" (Luke 1:38). The Catechism (963–975) calls her Mother of the Church and a model of faith and charity.'],
      ex: ['Explain two meanings of the Church being "catholic". In your answer you must refer to a source of wisdom and authority. (5)', ['Meaning 1: universal. Develop: the Church is for all people in every nation. Source: Jesus told the apostles to "teach all nations" (Matthew 28:19).', 'Meaning 2: complete. Develop: it has the full truth of the faith, the sacraments and apostolic leadership.'], '5/5 — about "catholic", not "one".'],
      tip: 'One, Holy, Catholic, Apostolic — know a meaning for each.' } });

  const ethics = topic({ id: 'rs-ca-eth', title: 'Catholic · Ethics: Jesus, natural law, virtue and conscience', grade: '3–8', spec: ['1A 3.8'], paper: P,
    blurb: 'Jesus as the moral authority (Matthew 5:17–24) and three Catholic approaches to moral decisions.',
    cards: [['Jesus as moral authority', '"I am not come to destroy, but to fulfil" (Matthew 5:17): Jesus completes the law.', 'Matthew 5:21–24: anger as well as murder is wrong; "first be reconciled to thy brother".'],
      ['Natural law', 'Associated with Thomas Aquinas: God made humans with a purpose; reason can discover what is right.'],
      ['Virtue ethics', 'Developing good character.', 'Cardinal virtues: prudence, justice, fortitude, temperance. Theological virtues: faith, hope, charity.'],
      ['Conscience', 'The inner voice of reason that judges right and wrong; it must be well-formed by scripture and Church teaching.']],
    flash: [['Matthew 5:17?', '"I am not come to destroy, but to fulfil."'], ['Who is linked to natural law?', 'Thomas Aquinas.'], ['Four cardinal virtues?', 'Prudence, justice, fortitude, temperance.'], ['Three theological virtues?', 'Faith, hope, charity.']],
    gens: bank('rs-ca-eth', [
      Q(1, 'Which thinker is linked to natural law?', 'Thomas Aquinas', ['Martin Luther', 'C.S. Lewis', 'Irenaeus'], '13th century.'),
      Q(1, 'Which is a cardinal virtue?', 'Fortitude', ['Faith', 'Hope', 'Charity'], 'Faith, hope and charity are the theological virtues.'),
      Q(2, 'What does Jesus teach in Matthew 5:21–24?', 'Anger is wrong too, and reconciliation must come before worship', ['Murder is acceptable', 'The law is abolished', 'Prayer is unnecessary'], '"first be reconciled to thy brother".'),
      Q(3, 'How do natural law and conscience work together for Catholics?', 'Reason discovers God\'s purposes, and a well-formed conscience applies them to each decision', ['They contradict each other', 'Only the Pope uses them', 'They replace the Bible'], 'Approaches to ethical decisions.')]),
    learn: { read: ['Jesus is the Catholic\'s moral authority: he came "not… to destroy, but to fulfil" the law (Matthew 5:17), and taught that anger, not just murder, is wrong (5:21–24).', 'Natural law (Aquinas): God created everything with a purpose that reason can discover. Virtue ethics: develop good character — the cardinal virtues and the theological virtues. Conscience: a well-formed inner judgement of right and wrong.'],
      ex: ['Outline three approaches Catholics use in moral decisions. (3)', ['Three approaches.'], 'Following Jesus\' teaching. / Using natural law and reason. / Following a well-formed conscience.'],
      tip: 'Cardinal: prudence, justice, fortitude, temperance (PJFT).' } });

  const build = topic({ id: 'rs-ca-build', title: 'Catholic · Churches, features and sacred objects', grade: '2–7', spec: ['1A 4.1', '1A 4.2', '1A 4.3'], paper: P,
    blurb: 'Church design (CCC 1179–1181), lectern, altar, crucifix and tabernacle (CCC 1182–1186), and sacred vessels, sarcophagi and hunger cloths (CCC 1161).',
    cards: [['Design', 'Churches are houses of prayer where the Eucharist is celebrated (CCC 1179–1181).', 'Often cross-shaped, facing east; designs point people to God.'],
      ['Internal features', 'Lectern (ambo): where the Word is read.', 'Altar: the table of sacrifice where the Eucharist is celebrated.', 'Crucifix: Christ\'s sacrifice.', 'Tabernacle: where the consecrated hosts are kept; a lamp burns beside it.'],
      ['Sacred objects', 'Sacred vessels: chalice (wine), paten (bread), ciborium, monstrance.', 'Sarcophagi: early Christian stone coffins carved with Bible scenes (e.g. that of Junius Bassus, AD 359).', 'Hunger cloths: Lenten cloths that covered the altar or images; today the German Catholic charity Misereor commissions new ones.', 'CCC 1161: sacred images proclaim the gospel.']],
    flash: [['What is kept in the tabernacle?', 'The consecrated hosts (the Blessed Sacrament).'], ['What is the lectern (ambo) for?', 'Reading the Word of God.'], ['What were sarcophagi?', 'Early Christian stone coffins carved with Bible scenes.'], ['What is a hunger cloth?', 'A Lenten cloth covering the altar or images.'], ['What is a chalice?', 'The cup for the wine at Mass.']],
    gens: bank('rs-ca-build', [
      Q(1, 'Where are the consecrated hosts kept in a Catholic church?', 'In the tabernacle', ['In the font', 'In the lectern', 'In the confessional'], 'A sanctuary lamp burns nearby.'),
      Q(1, 'What is a paten?', 'The plate for the bread at Mass', ['The cup for the wine', 'A holy water bowl', 'A type of candle'], 'Sacred vessel.'),
      Q(2, 'What is the altar a reminder of?', 'The Last Supper and Christ\'s sacrifice', ['The Ten Commandments', 'Creation', 'The Annunciation'], 'Table and altar of sacrifice.'),
      Q(2, 'What are hunger cloths?', 'Cloths used in Lent to cover the altar or sacred images', ['Bread wrappings', 'Priests\' robes', 'Tablecloths for parish lunches'], 'A Lenten tradition.'),
      Q(3, 'Why were early Christian sarcophagi carved with Bible scenes?', 'To express hope in resurrection and teach the faith', ['To show the person\'s wealth only', 'Because coffins had to be decorated by law', 'To hide the body'], 'The 2025 paper asked about sarcophagi.')]),
    learn: { read: ['Catholic churches are houses of prayer centred on the Eucharist (CCC 1179–1181), often cross-shaped and facing east.', 'Inside: the lectern or ambo (the Word), the altar (the sacrifice), the crucifix, and the tabernacle where the consecrated hosts are kept (CCC 1182–1186).', 'Sacred objects include the chalice, paten, ciborium and monstrance; early Christian sarcophagi carved with Bible scenes; and Lenten hunger cloths. Sacred images proclaim the gospel (CCC 1161).'],
      ex: ['Outline three features inside a Catholic church. (3)', ['Three features.'], 'An altar where Mass is celebrated. / A tabernacle where the Blessed Sacrament is kept. / A lectern where the Bible is read.'],
      tip: 'Learn what each feature is FOR.' } });

  const art = topic({ id: 'rs-ca-art', title: 'Catholic · Art, symbols, drama and music', grade: '2–7', spec: ['1A 4.4', '1A 4.5', '1A 4.6', '1A 4.7', '1A 4.8'], paper: P,
    blurb: 'Paintings (CCC 2502–2503), statues (CCC 2501), symbols (CCC 701), mystery and passion plays, and sacred music (CCC 2641).',
    cards: [['Paintings and frescoes', 'Two named works, e.g. Leonardo\'s The Last Supper and Michelangelo\'s Sistine Chapel ceiling (The Creation of Adam).', 'Sacred art leads people to worship God (CCC 2502–2503).'],
      ['Sculpture and statues', 'Statues of Christ, Mary and the saints; Michelangelo\'s Pietà.', 'CCC 2501: art reflects humans made in God\'s image.', 'Honour (veneration) is given to the person shown, not the statue.'],
      ['Symbols (CCC 701)', 'Cross and crucifix; fish; Chi-Rho (first letters of "Christ" in Greek); dove (the Holy Spirit); eagle (St John); Alpha and Omega; the four evangelists.'],
      ['Drama and music', 'Mystery plays and passion plays bring the Bible to life.', 'Hymns, plainchant (Gregorian chant), psalms and worship songs; CCC 2641 echoes "psalms and hymns and spiritual songs".']],
    flash: [['What is the Chi-Rho?', 'The first two Greek letters of "Christ" (X and P).'], ['What does the dove symbolise?', 'The Holy Spirit.'], ['What does Michelangelo\'s Pietà show?', 'Mary holding the dead Jesus.'], ['What is plainchant?', 'Unaccompanied single-line sung prayer, e.g. Gregorian chant.']],
    gens: bank('rs-ca-art', [
      Q(1, 'What is the Chi-Rho?', 'The first two Greek letters of "Christ"', ['A type of chalice', 'A Latin prayer', 'An Orthodox icon'], 'X (chi) and P (rho).'),
      Q(1, 'Which symbol represents the Holy Spirit?', 'A dove', ['A lion', 'An ox', 'A fish'], 'CCC 701.'),
      Q(2, 'Why do Catholics use statues in churches?', 'As a focus for prayer and a reminder of Christ and the saints', ['To worship the statues', 'Only to decorate', 'Because the Bible commands statues'], 'Veneration, not worship.'),
      Q(2, 'Which work did Michelangelo paint on the Sistine Chapel ceiling?', 'The Creation of Adam', ['The Last Supper', 'The Light of the World', 'The Rublev Trinity'], 'Fresco, 1508–12.'),
      Q(3, 'Which is a use of religious paintings?', 'To teach Bible stories and draw people to worship', ['To replace the Mass', 'To raise taxes', 'To hide the altar'], 'The 2025 1A paper asked for uses.')]),
    learn: { read: ['Paintings and frescoes (CCC 2502–2503) — e.g. Leonardo\'s The Last Supper and Michelangelo\'s Creation of Adam — teach the faith and draw people to God.', 'Statues (CCC 2501), such as Michelangelo\'s Pietà, are a focus for prayer; honour goes to the person shown.', 'Symbols (CCC 701): cross, crucifix, fish, Chi-Rho, dove, eagle, Alpha and Omega, the four evangelists.', 'Drama (mystery and passion plays) and music (hymns, plainchant, psalms, worship songs; CCC 2641) express and deepen faith.'],
      ex: ['Outline three uses of religious paintings. (3)', ['Three uses.'], 'To teach Bible stories. / As a focus for prayer. / To decorate churches to the glory of God.'],
      tip: 'Learn two paintings in detail — what they show and what they teach.' } });

  register('rs13', [bible, mag, church, ethics, build, art]);
})();
