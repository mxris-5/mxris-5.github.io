/* Quillhaven — A Christmas Carol: Region 6 (the five staves, form and structure) and Region 7 (characters, themes, context, quote vault).
   Quotations checked against Project Gutenberg #46. Written for this app. */
(function () {
  const { Q, bank, T, register, quoteGens, V } = window.LITQ;
  const acc = (f) => (q) => q.w === 'acc' && f(q);
  const bruff = V('3nXolznTP4M', "Mr Bruff's A Christmas Carol series — start here");

  /* ===================== REGION 6 · THE FIVE STAVES ===================== */
  const plot = bank('lt-cpl', [
    Q(1, 'On what day does Stave 1 take place?', 'Christmas Eve', ['Christmas Day', 'New Year\'s Eve', 'Boxing Day'], 'Scrooge is working in his counting-house on Christmas Eve.'),
    Q(1, 'Who is Scrooge\'s clerk?', 'Bob Cratchit', ['Fred', 'Fezziwig', 'Topper'], 'Bob works in the cold with a tiny fire.'),
    Q(1, 'Who invites Scrooge to Christmas dinner in Stave 1?', 'His nephew Fred', ['Bob Cratchit', 'Belle', 'Fezziwig'], 'Scrooge refuses: "Bah!" … "Humbug!"'),
    Q(1, 'What does Scrooge see on his door knocker?', 'Marley\'s face', ['A wreath', 'A ghostly hand', 'Tiny Tim\'s crutch'], 'The first supernatural sign.'),
    Q(1, 'What does Marley\'s ghost carry?', 'A chain made of cash-boxes, keys, padlocks, ledgers, deeds and purses', ['A lantern', 'A bag of gold', 'A pocket watch'], 'The chain he "forged in life" through greed.'),
    Q(2, 'What does the Ghost of Christmas Past show Scrooge first?', 'Himself as a lonely boy left at school at Christmas', ['Fezziwig\'s party', 'The Cratchits', 'His own grave'], '"A solitary child, neglected by his friends".'),
    Q(2, 'Who comes to take young Scrooge home from school?', 'His sister Fan', ['His father', 'Belle', 'Fezziwig'], 'Fan is Fred\'s mother — so Scrooge\'s coldness to Fred is also coldness to her memory.'),
    Q(2, 'Why does Belle end her engagement to Scrooge?', 'He now loves money more than her — "Another idol has displaced me"', ['She loves Fred', 'Scrooge is too poor', 'Her father forbids it'], 'The "golden" idol is money.'),
    Q(2, 'What does the Ghost of Christmas Present look like?', 'A jolly giant in a green robe, holding a torch shaped like Plenty\'s horn', ['A small child', 'A hooded phantom', 'An old man in chains'], 'Abundance, warmth and generosity.'),
    Q(2, 'What game is played at Fred\'s party about Scrooge?', 'Yes and No — the answer is Scrooge, a "disagreeable animal"', ['Blind man\'s buff only', 'Charades about Marley', 'Snapdragon'], 'The guests laugh at Scrooge — and he wants to join in.'),
    Q(3, 'Who are hidden under the Ghost of Christmas Present\'s robe?', 'Two children, Ignorance and Want', ['Tiny Tim and Martha', 'Fan and Fred', 'Two lost carol singers'], 'An allegory of society\'s neglected poor.'),
    Q(3, 'In Stave 4, what do the charwoman, laundress and undertaker\'s man do?', 'Sell a dead man\'s possessions — even his bed-curtains — to Old Joe', ['Mourn at a funeral', 'Visit the Cratchits', 'Sing carols'], 'The dead man (Scrooge) is unloved — they profit from him.'),
    Q(3, 'Which couple is relieved to hear of the dead man\'s death?', 'Caroline and her husband, who owed him money', ['Fred and his wife', 'Bob and Mrs Cratchit', 'Belle and her husband'], 'Scrooge\'s death means hope for his debtors.'),
    Q(3, 'What does Scrooge send to the Cratchits in Stave 5?', 'The prize turkey, anonymously', ['A goose', 'Money for Tim\'s doctor', 'A Christmas card'], 'Generosity without wanting praise.'),
    Q(3, 'What does Scrooge give the charity collector in Stave 5?', 'A huge donation — with "a great many back-payments" included', ['Nothing', 'Exactly one pound', 'His counting-house'], 'He makes up for years of refusal.')
  ]);
  const form = bank('lt-cfm', [
    Q(1, 'Why is the novella divided into "staves"?', 'A stave is a verse of a song — the book is a "carol" in five verses', ['Staves are chapters in all Victorian novels', 'It means "ghosts" in Latin', 'Dickens liked sticks'], 'The structure itself suggests a Christmas song.'),
    Q(1, 'What is a novella?', 'A short novel — easy to read in one sitting, and cheap', ['A play script', 'A long poem', 'A newspaper article'], 'Dickens wanted wide readership.'),
    Q(2, 'Which word best describes the novella\'s structure?', 'Cyclical — it begins and ends on Christmas in the same places, but Scrooge has changed', ['Random', 'Linear with no repetition', 'Told backwards'], 'Repeated settings show the change in Scrooge.'),
    Q(2, 'Why are the three spirits in the order Past, Present, Yet to Come?', 'It mirrors a journey of understanding: memory → awareness → consequence', ['Dickens wrote them in that order by accident', 'Alphabetical order', 'It is the only order possible in a ghost story'], 'Each spirit pushes Scrooge further.'),
    Q(2, 'What kind of narrator does Dickens use?', 'A third-person omniscient narrator who chats to the reader', ['First-person (Scrooge)', 'Second-person', 'No narrator — it is a play'], 'e.g. "as close to it as I am now to you".'),
    Q(3, 'Why does Dickens\'s narrator talk directly to the reader?', 'It feels like a story told aloud by the fire, and makes the moral message personal', ['To fill space', 'Because Scrooge cannot speak', 'It was required by the publisher'], 'An intimate, persuasive voice.'),
    Q(3, 'Why is the Ghost of Christmas Yet to Come silent?', 'Scrooge must interpret the future for himself — his change has to come from within', ['It has no mouth', 'It is Marley in disguise', 'Dickens ran out of words'], 'Silence makes it more frightening too.'),
    Q(3, 'How does Dickens echo Stave 1 in Stave 3?', 'The Ghost repeats Scrooge\'s own words — "surplus population", "Are there no prisons?"', ['Marley returns', 'The same carol is sung', 'Scrooge reads his ledger again'], 'Structural echo: Scrooge must hear how cruel he sounded.')
  ]);

  register('l6', [
    T({ id: 'lt-acc-plot', title: 'The five staves', grade: '1–5', spec: ['Carol: plot'], blurb: 'Marley, the three spirits and the morning after — stave by stave.', src: 'acc', videos: [bruff],
      cards: [['Stave 1 · Marley\'s Ghost', 'Christmas Eve. Scrooge refuses Fred, the charity collectors and a carol singer; grudges Bob a day off. Marley\'s ghost warns him: three spirits will come.'],
        ['Stave 2 · The First Spirit', 'Past: lonely schoolboy; Fan brings him home; Fezziwig\'s party; Belle leaves him; Belle\'s happy family.'],
        ['Stave 3 · The Second Spirit', 'Present: the Cratchits\' Christmas and Tiny Tim; miners, lighthouse, ship; Fred\'s party; Ignorance and Want.'],
        ['Stave 4 · The Last Spirit', 'Future: businessmen joke about a death; thieves sell the dead man\'s things; the Cratchits mourn Tim; Scrooge\'s own grave. He begs to change.'],
        ['Stave 5 · The End of It', 'Christmas morning: turkey for the Cratchits, donation to charity, dinner at Fred\'s, Bob\'s salary raised. Tiny Tim does not die.']],
      flash: [['Stave 1', 'Marley\'s Ghost — warning and chain'], ['Stave 2', 'Past — school, Fan, Fezziwig, Belle'], ['Stave 3', 'Present — Cratchits, Fred, Ignorance and Want'], ['Stave 4', 'Yet to Come — the unmourned death'], ['Stave 5', 'Transformation — generosity and joy']],
      gens: plot.concat(quoteGens('lt-cpl', acc(() => true), ['where', 'who'])),
      learn: { read: ['A Christmas Carol is a ghost story with a moral. Over one night, a mean old businessman is shown his past, present and future, and wakes up a changed man.', 'Each stave has a clear job: the warning (1), the causes (2), the consequences for others (3), the consequences for himself (4) and redemption (5).'], tip: 'For any extract, ask: which stave is this, and how far has Scrooge changed by now?' } }),
    T({ id: 'lt-acc-form', title: 'Structure, form and the narrator', grade: '3–8', spec: ['Carol: plot', 'AO2'], blurb: 'Why "staves", why a novella, why a chatty narrator — and the cyclical shape.', src: 'acc',
      cards: [['Form', 'Novella: short, cheap, readable aloud by the fire.', 'Five "staves" = verses of a carol.', 'A ghost story with a moral — almost a parable.'],
        ['Structure', 'Cyclical: Stave 1 and Stave 5 mirror each other (Fred, the collectors, Bob).', 'Past → Present → Future builds pressure.', 'Echoes: Scrooge\'s words thrown back at him.'],
        ['Narrator', 'Third-person omniscient, intrusive and humorous ("dead as a door-nail").', 'Speaks to the reader directly — makes the message personal.']],
      flash: [['Stave', 'A verse of a song'], ['Novella', 'Short novel'], ['Cyclical structure', 'Stave 1 settings return in Stave 5'], ['Intrusive narrator', 'Comments and talks to the reader'], ['Structural echo', '"surplus population" in Staves 1 and 3']],
      gens: form,
      learn: { read: ['Dickens wanted as many people as possible to read his message about poverty, so he wrote a short, cheap, entertaining book for Christmas. He even calls the chapters "staves", as if the book were a carol.', 'The narrator is warm, funny and personal. He jokes in the first paragraph about whether "dead as a door-nail" is the right phrase — drawing us in before he moralises.'], tip: 'Mention form once in every Carol essay — e.g. "the novella\'s cyclical structure".' } })
  ]);

  /* ===================== REGION 7 · PEOPLE, IDEAS, CONTEXT ===================== */
  const chars = bank('lt-cch', [
    Q(1, 'Which character is Scrooge\'s cheerful foil?', 'Fred, his nephew', ['Marley', 'Old Joe', 'The portly gentleman'], 'Fred is warm, generous and forgiving — everything Scrooge is not.'),
    Q(1, 'Who is the generous employer Scrooge once worked for?', 'Fezziwig', ['Marley', 'Topper', 'Mr Cratchit senior'], 'A model of how bosses should treat workers.'),
    Q(1, 'Who is Tiny Tim?', 'Bob Cratchit\'s disabled youngest son', ['Fred\'s son', 'Scrooge as a child', 'A carol singer'], 'His fate depends on whether Scrooge changes.'),
    Q(2, 'What does Marley represent?', 'What Scrooge will become if he does not change', ['Scrooge\'s conscience as a child', 'A comic character', 'The Victorian police'], 'A warning in chains.'),
    Q(2, 'What is the function of the Cratchit family?', 'To show a poor family that is loving and grateful — the deserving poor', ['To show the poor are lazy', 'To make Scrooge jealous', 'To show the dangers of Christmas'], 'Dickens humanises poverty for middle-class readers.'),
    Q(2, 'What does Belle represent?', 'The love and happiness Scrooge sacrificed for money', ['Victorian fashion', 'The workhouse', 'The future'], '"Another idol has displaced me".'),
    Q(3, 'Why might Dickens make Tiny Tim so good and so ill?', 'To create pathos and make readers feel responsible for the real children like him', ['To make the story longer', 'To make Bob seem unkind', 'Because all Victorian children were ill'], 'Some critics find him sentimental — a valid alternative reading.'),
    Q(3, 'Why does Dickens make Scrooge almost comically villainous in Stave 1?', 'So the reader can enjoy disliking him — and his change is more dramatic and hopeful', ['Because he is the real villain of Victorian London', 'Because he never changes', 'To make him a ghost'], 'A pantomime-like villain.')
  ]);
  const themes = bank('lt-cth', [
    Q(1, 'Which theme is shown by Scrooge\'s change?', 'Redemption', ['Revenge', 'War', 'Ambition'], 'Anyone can change.'),
    Q(1, 'What symbol represents warmth and generosity?', 'Fire and light', ['Chains', 'Fog', 'The door knocker'], 'Scrooge\'s tiny fire vs the Ghost of Present\'s torch.'),
    Q(2, 'What does the cold weather in Stave 1 symbolise?', 'Scrooge\'s cold heart and isolation', ['Happiness', 'The approaching spring', 'Fred\'s party'], '"The cold within him froze his old features".'),
    Q(2, 'What is the message of "Mankind was my business"?', 'Everyone has a responsibility to care for others', ['Business is more important than people', 'Marley was a good businessman', 'Ghosts must work'], 'Social responsibility is the central message.'),
    Q(2, 'How is Christmas presented?', 'As a time of generosity, family and joining together — "a kind, forgiving, charitable, pleasant time"', ['As a waste of money', 'As a religious ceremony only', 'As dangerous'], 'Fred voices Dickens\'s view.'),
    Q(3, 'How does Dickens connect isolation and greed?', 'Scrooge\'s pursuit of money cuts him off from Belle, Fred and society — wealth makes him alone', ['They are not connected', 'Greed makes Scrooge popular', 'Isolation makes Scrooge generous'], 'Redemption means rejoining society.'),
    Q(3, 'Which is the most perceptive idea about the theme of time?', 'The past explains Scrooge, the present shows others\' suffering, the future warns — Dickens suggests the future is not fixed', ['Time is only measured by the bell', 'The story takes a week', 'Time does not matter'], '"If these shadows remain unaltered…" — change is possible.')
  ]);
  const ctx = bank('lt-ccx', [
    Q(1, 'When was A Christmas Carol published?', 'December 1843', ['December 1743', 'December 1893', 'June 1843'], 'Published 19 December 1843.'),
    Q(1, 'Which law in 1834 made workhouses deliberately harsh?', 'The Poor Law Amendment Act', ['The Factory Act', 'The Corn Laws', 'The Reform Act'], 'Scrooge asks: "And the Union workhouses?"'),
    Q(2, 'Who argued that population growth would outrun food — echoed in "surplus population"?', 'Thomas Malthus', ['Karl Marx', 'Charles Darwin', 'Adam Smith'], 'Malthus\'s Essay on the Principle of Population (1798).'),
    Q(2, 'What happened to Dickens\'s father in 1824?', 'He was imprisoned for debt in the Marshalsea prison', ['He became rich', 'He emigrated', 'He wrote a novel'], 'Charles, aged 12, worked in a blacking factory — he never forgot it.'),
    Q(2, 'What 1843 report shocked Dickens?', 'A government report on children\'s working conditions', ['A report on railways', 'A report on Christmas trees', 'A report on witches'], 'He planned a pamphlet, then wrote the novella instead.'),
    Q(2, 'What were Ragged Schools?', 'Free schools for the poorest children', ['Schools for rich children', 'Prisons for children', 'Factories'], 'Dickens visited one in 1843 — think Ignorance.'),
    Q(3, 'Why did Dickens write a story rather than a pamphlet?', 'A story would reach and move far more readers than an argument', ['Pamphlets were illegal', 'He was paid more for pamphlets', 'He could not write non-fiction'], 'He wanted to change hearts, not just minds.'),
    Q(3, 'How does Dickens use Christianity in the novella?', 'Christmas values (charity, mercy, forgiveness) are presented as the cure for selfishness', ['He criticises all religion', 'Religion is not mentioned', 'Only Scrooge is religious'], 'Marley: "charity, mercy, forbearance, and benevolence".'),
    Q(3, 'Which is the strongest AO3 sentence?', 'By echoing Malthus in Scrooge\'s "surplus population", Dickens attacks the wealthy who saw the poor as a problem rather than people', ['Malthus was an economist', 'Dickens was born in 1812', 'Victorian times had poverty'], 'Context explains the writer\'s choice.')
  ]);
  const cvault = bank('lt-cv', [
    Q(2, 'Which quotation best shows Scrooge\'s greed in Stave 1?', '"a squeezing, wrenching, grasping, scraping, clutching, covetous, old sinner!"', ['"I am as light as a feather"', '"God bless us every one!"', '"Come in! and know me better, man!"'], 'A list of verbs of taking.'),
    Q(2, 'Which quotation best shows social responsibility?', '"Mankind was my business"', ['"Darkness is cheap, and Scrooge liked it"', '"Hard and sharp as flint"', '"I\'ll raise your salary"'], 'Marley\'s regret is Dickens\'s message.'),
    Q(3, 'Which pair best shows Scrooge\'s transformation?', '"solitary as an oyster" → "as good a friend, as good a master, and as good a man"', ['"Bah!" → "Humbug!"', '"Are there no prisons?" → "And the Union workhouses?"', '"Many thousands" → "surplus population"'], 'Isolated → connected.')
  ]);

  register('l7', [
    T({ id: 'lt-acc-chars', title: 'Characters of the Carol', grade: '2–7', spec: ['Carol: characters'], blurb: 'Scrooge, Fred, the Cratchits, Tiny Tim, Fezziwig, Belle, Marley, the spirits, Ignorance and Want.', src: 'acc',
      cards: [['Scrooge', 'Miser → redeemed. Cold, isolated, greedy; shaped by a lonely childhood. Ends "as good a man, as the good old city knew".'], ['Foils and models', 'Fred: warm, forgiving. Fezziwig: kind employer. Bob: loyal, loving father.'], ['The Cratchits & Tiny Tim', 'Poor but loving and grateful — the "deserving poor". Tim\'s life depends on Scrooge.'], ['The spirits', 'Marley (warning) · Past (memory, light) · Present (plenty, generosity) · Yet to Come (silent, death).'], ['Ignorance and Want', 'Allegorical children: society\'s neglect.']],
      flash: [['Fred', 'Scrooge\'s cheerful foil'], ['Fezziwig', 'The model employer'], ['Belle', 'Lost love — the "idol" of money'], ['Fan', 'Scrooge\'s sister, Fred\'s mother'], ['Marley', 'Warning of Scrooge\'s fate'], ['Ignorance and Want', 'Children of "Man" — neglected poor']],
      gens: chars.concat(quoteGens('lt-cch', acc(() => true), ['who', 'fill', 'note'])),
      learn: { read: ['Dickens\'s characters are vivid and often symbolic. Each spirit has a job; each person Scrooge meets shows him a value he has lost — family (Fan, Fred), kindness (Fezziwig), love (Belle), and the dignity of the poor (the Cratchits).'], tip: 'Treat characters as constructs: "Dickens uses Fred to…".' } }),
    T({ id: 'lt-acc-themes', title: 'Themes and symbols', grade: '3–9', spec: ['Carol: themes'], blurb: 'Redemption, responsibility, poverty, family, Christmas, greed, isolation — and fire, cold and chains.', src: 'acc',
      cards: [['Themes', 'Redemption · social responsibility · poverty · family · Christmas spirit · greed · isolation · time and memory.'], ['Symbols', 'Cold/fog = Scrooge\'s heart · fire/light = generosity · chains = sin · Tim\'s crutch = vulnerability · the grave = consequence.']],
      flash: [['Chains', 'Sins forged by greed'], ['Fire', 'Warmth, generosity'], ['Fog', 'Isolation, moral blindness'], ['Bells', 'Time, change'], ['Turkey', 'Generosity in Stave 5']],
      gens: themes.concat(quoteGens('lt-cth', acc(() => true), ['theme'])),
      learn: { read: ['Dickens\'s big idea is simple: we are all responsible for one another. Scrooge\'s redemption is the proof that even the hardest heart can change.', 'He makes the theme concrete through symbols — the cold that lives inside Scrooge, the chains Marley wears, the warm light of the Ghost of Christmas Present.'], tip: 'Combine a theme with a symbol for instant AO2.' } }),
    T({ id: 'lt-acc-context', title: 'Victorian context', grade: '3–8', spec: ['Carol: context', 'AO3'], blurb: 'The 1834 Poor Law, workhouses, Malthus, Dickens\'s childhood, the "Hungry Forties", the novella as a moral tale.', src: 'acc',
      cards: [['Poverty', 'Industrial cities, low wages, child labour.', 'Poor Law Amendment Act 1834: harsh workhouses to deter claimants.'], ['Ideas', 'Malthus (1798): population outruns food — "surplus population".'], ['Dickens', 'Born 1812. Father in the Marshalsea debtors\' prison (1824); Charles worked in a blacking factory aged 12.', '1843: shocked by a report on child labour; visited a Ragged School.'], ['Christmas', 'Christmas traditions growing in the 1840s; Dickens links it to charity and family.']],
      flash: [['1843', 'Published (19 December)'], ['1834', 'Poor Law Amendment Act'], ['Malthus', '"surplus population" idea'], ['Marshalsea', 'Debtors\' prison — Dickens\'s father'], ['Ragged Schools', 'Free schools for the poorest']],
      gens: ctx,
      learn: { read: ['In the 1840s many of London\'s poor faced starvation. The 1834 Poor Law forced them into workhouses designed to be miserable. Some wealthy people, influenced by Malthus, believed the poor were a "surplus".', 'Dickens had been poor himself. In 1843 he decided to write a story rather than a pamphlet, hoping to move readers to act. Scrooge\'s cruel words in Stave 1 voice the attitudes Dickens wanted to destroy.'], tip: 'Best AO3: show how a quotation attacks a real Victorian attitude.' } }),
    T({ id: 'lt-acc-q', title: 'Quote vault: the Carol', grade: '2–9', spec: ['Carol: quotations', 'AO1'], blurb: 'Every key quotation, checked against the novella, with stave and speaker.', src: 'acc',
      cards: [['Must-know eight', '"solitary as an oyster" (S1)', '"decrease the surplus population" (S1)', '"Mankind was my business" (S1)', '"Another idol has displaced me" (S2)', '"God bless us every one!" (S3)', '"This boy is Ignorance. This girl is Want." (S3)', '"I am not the man I was" (S4)', '"as good a friend, as good a master, and as good a man" (S5)']],
      flash: [['"Hard and sharp as flint"', 'Narrator · Stave 1'], ['"I wear the chain I forged in life"', 'Marley · Stave 1'], ['"A solitary child, neglected…"', 'Ghost of Christmas Past · Stave 2'], ['"odious, stingy, hard, unfeeling man"', 'Mrs Cratchit · Stave 3'], ['"I will honour Christmas in my heart…"', 'Scrooge · Stave 4'], ['"I am as light as a feather"', 'Scrooge · Stave 5']],
      gens: cvault.concat(quoteGens('lt-cv', acc(() => true))),
      learn: { read: ['You get an extract from one stave, but the rest of the essay needs quotations from memory. Aim for two or three per stave — enough to trace any theme or character from start to finish.'], tip: 'Stave 1 and Stave 5 quotations together show change — the heart of most Carol questions.' } })
  ]);
})();
