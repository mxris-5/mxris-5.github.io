/* Quillhaven — Animal Farm: Region 8 (plot and allegory) and Region 9 (themes, methods, context, quote vault).
   Orwell died in 1950, so Animal Farm has been public domain in the UK since 2021. Written for this app. */
(function () {
  const { Q, bank, T, register, quoteGens } = window.LITQ;
  const af = (f) => (q) => q.w === 'af' && f(q);
  const ch = (q) => +q.loc;

  /* ===================== REGION 8 · PLOT & ALLEGORY ===================== */
  const p1 = bank('lt-af1', [
    Q(1, 'What is the name of the farm at the start?', 'Manor Farm', ['Animal Farm', 'Foxwood', 'Pinchfield'], 'It is renamed Animal Farm after the Rebellion — and Manor Farm again at the end.'),
    Q(1, 'Who calls the meeting in Chapter 1?', 'Old Major, the prize boar', ['Napoleon', 'Boxer', 'Mr Jones'], 'He describes his dream and teaches "Beasts of England".'),
    Q(1, 'What song does Old Major teach the animals?', 'Beasts of England', ['Animal Farm, Animal Farm', 'Comrade Napoleon', 'Sugarcandy Mountain'], 'The revolutionary anthem — later banned.'),
    Q(1, 'Why do the animals finally rebel in Chapter 2?', 'Jones gets drunk and forgets to feed them', ['Old Major orders an attack', 'The pigs attack the house', 'Jones sells the farm'], 'The Rebellion is almost accidental.'),
    Q(1, 'Who are the three leading pigs after Old Major dies?', 'Napoleon, Snowball and Squealer', ['Napoleon, Boxer and Clover', 'Snowball, Moses and Minimus', 'Squealer, Benjamin and Mollie'], 'They turn Old Major\'s ideas into "Animalism".'),
    Q(2, 'What is painted on the barn wall in Chapter 2?', 'The Seven Commandments', ['Beasts of England', 'Napoleon\'s portrait', 'The windmill plans'], 'The farm\'s laws — which will be quietly changed.'),
    Q(2, 'What happens to the milk on the first day?', 'It disappears — the pigs take it', ['The cows drink it', 'It is given to the hens', 'Jones steals it back'], 'The first sign of the pigs\' privilege.'),
    Q(2, 'What does Napoleon do with the puppies in Chapter 3?', 'Takes them away to "educate" them in private', ['Drowns them', 'Gives them to Pilkington', 'Lets them run free'], 'They become his guard dogs.'),
    Q(2, 'What is the Battle of the Cowshed (Chapter 4)?', 'Jones and other men try to retake the farm and are defeated', ['A fight between Snowball and Napoleon', 'The pigs\' takeover of the cowshed', 'A storm'], 'Snowball leads bravely; Boxer fears he has killed a stable lad.'),
    Q(2, 'Why does Mollie leave the farm?', 'She prefers ribbons, sugar and comfort with humans', ['She is chased by dogs', 'She is sold', 'She dies'], 'She represents those who fled the revolution for comfort.'),
    Q(3, 'How does Napoleon get rid of Snowball in Chapter 5?', 'He sets nine huge dogs on him at the windmill debate', ['He wins a vote', 'He poisons him', 'He sells him to Frederick'], 'Rule by force replaces debate.'),
    Q(3, 'What happens to the Sunday meetings after Snowball is expelled?', 'They are abolished — the pigs will decide everything', ['They become daily', 'Boxer runs them', 'Nothing changes'], 'Democracy ends.'),
    Q(3, 'How does Napoleon respond to the windmill after expelling Snowball?', 'He announces it will be built after all — Squealer says it was his idea all along', ['He bans it forever', 'He sells the plans', 'He builds it himself'], '"Tactics, comrades, tactics!"')
  ]);
  const p2 = bank('lt-af2', [
    Q(1, 'What destroys the first windmill?', 'A storm — but Napoleon blames Snowball', ['Frederick\'s explosives', 'Boxer', 'The hens'], 'Snowball becomes the scapegoat for everything.'),
    Q(1, 'What happens to Boxer at the end of his working life?', 'He is sold to a horse slaughterer (the knacker)', ['He retires to a pasture', 'He becomes leader', 'He escapes'], 'The van says "Horse Slaughterer and Glue Boiler".'),
    Q(1, 'Who reads the side of Boxer\'s van?', 'Benjamin', ['Clover', 'Squealer', 'Muriel'], 'The cynic finally acts — too late.'),
    Q(2, 'Why do the hens rebel in Chapter 7?', 'Napoleon orders their eggs to be sold', ['They want to vote', 'They want to join Snowball', 'Their food is stolen by the sheep'], 'Nine hens die after Napoleon stops their food.'),
    Q(2, 'What happens after the animals "confess" in Chapter 7?', 'The dogs kill them on the spot', ['They are forgiven', 'They are sent to Foxwood', 'They are given medals'], 'Orwell\'s version of the show trials and purges.'),
    Q(2, 'What song replaces Beasts of England?', '"Animal Farm, Animal Farm" by Minimus', ['Comrade Napoleon only', 'No song at all', 'Sugarcandy Mountain'], 'A song for the state, not the people.'),
    Q(2, 'How does Frederick cheat Napoleon in Chapter 8?', 'He pays for timber with forged banknotes, then attacks and blows up the windmill', ['He steals the windmill plans', 'He bribes Squealer', 'He poisons the water'], 'The Battle of the Windmill.'),
    Q(2, 'Who is found at night by the barn with a broken ladder and paint?', 'Squealer', ['Napoleon', 'Snowball', 'Benjamin'], 'Evidence the Commandments are being rewritten — the animals do not understand.'),
    Q(3, 'What is the only Commandment left in Chapter 10?', 'ALL ANIMALS ARE EQUAL BUT SOME ANIMALS ARE MORE EQUAL THAN OTHERS', ['No animal shall kill any other animal', 'Four legs good, two legs bad', 'Napoleon is always right'], 'A paradox that destroys the idea of equality.'),
    Q(3, 'What do the pigs do in Chapter 10 that shocks the animals?', 'Walk on their hind legs, carrying whips', ['Leave the farm', 'Apologise', 'Free the dogs'], 'The sheep bleat "Four legs good, two legs better!"'),
    Q(3, 'What starts the final quarrel between the pigs and the men?', 'Napoleon and Pilkington both play an ace of spades', ['Pilkington insults Boxer', 'The windmill falls', 'Snowball returns'], 'Both sides are cheats.'),
    Q(3, 'What name does Napoleon restore to the farm at the end?', 'The Manor Farm', ['Animal Farm', 'Napoleon Farm', 'Foxwood'], 'The circle is complete.')
  ]);
  const al = bank('lt-afa', [
    Q(1, 'Animal Farm is an allegory of…', 'the Russian Revolution and the rise of Stalin', ['the English Civil War', 'the French Revolution', 'the Second World War only'], 'Each character and event stands for something real.'),
    Q(1, 'Napoleon represents…', 'Joseph Stalin', ['Leon Trotsky', 'Karl Marx', 'Tsar Nicholas II'], 'A ruthless dictator who uses terror.'),
    Q(1, 'Snowball represents…', 'Leon Trotsky', ['Joseph Stalin', 'Vladimir Lenin', 'Winston Churchill'], 'Clever, idealistic, exiled — then blamed for everything.'),
    Q(1, 'Mr Jones represents…', 'Tsar Nicholas II', ['Adolf Hitler', 'Karl Marx', 'Winston Churchill'], 'The neglectful ruler overthrown in 1917.'),
    Q(2, 'Old Major represents…', 'Karl Marx and Lenin — the ideas behind the revolution', ['Stalin', 'Trotsky', 'The Russian Church'], 'He dreams of equality but dies before the Rebellion.'),
    Q(2, 'Squealer represents…', 'Soviet propaganda (e.g. the newspaper Pravda)', ['The secret police', 'The working class', 'The Church'], 'He twists language to justify everything.'),
    Q(2, 'Boxer represents…', 'The loyal, hard-working working class', ['The intelligentsia', 'The secret police', 'The aristocracy'], '"I will work harder!" — exploited to death.'),
    Q(2, 'Napoleon\'s dogs represent…', 'The secret police (NKVD)', ['The Red Army only', 'The Church', 'Western allies'], 'Terror keeps Napoleon in power.'),
    Q(2, 'Moses the raven represents…', 'The Russian Orthodox Church — religion promising a better afterlife', ['Lenin', 'Western newspapers', 'The secret police'], 'Sugarcandy Mountain = heaven.'),
    Q(3, 'Pilkington and Frederick represent…', 'Britain (Pilkington) and Nazi Germany (Frederick)', ['France and Italy', 'USA and Japan', 'Trotsky and Lenin'], 'Frederick\'s betrayal = the Nazi-Soviet Pact, then the 1941 invasion.'),
    Q(3, 'The windmill represents…', 'Stalin\'s Five-Year Plans for industrialisation', ['The Russian Church', 'The Tsar\'s palace', 'The October Revolution'], 'Huge labour, promised comfort, little reward.'),
    Q(3, 'The animals\' confessions and executions represent…', 'Stalin\'s Great Purge and show trials of the 1930s', ['The Battle of Stalingrad', 'The 1917 Revolution', 'The Cold War'], 'Chapter 7.'),
    Q(3, 'The final dinner between pigs and men represents…', 'The Tehran Conference (1943) between Stalin, Churchill and Roosevelt', ['The Treaty of Versailles', 'The fall of Berlin', 'The death of Lenin'], 'Orwell predicted the alliance would sour.'),
    Q(3, 'Benjamin the donkey is often read as…', 'The cynical intelligentsia who understand but do nothing', ['Stalin', 'The army', 'The Tsar\'s family'], '"Donkeys live a long time."'),
    Q(3, 'Mollie represents…', 'The middle and upper classes who fled the revolution for comfort', ['The secret police', 'Trotsky', 'The Communist Party'], 'Ribbons and sugar.')
  ]);

  register('l8', [
    T({ id: 'lt-af-plot1', title: 'Chapters 1–5: revolution', grade: '1–4', spec: ['Animal Farm: plot'], blurb: 'Old Major\'s dream, the Rebellion, the Commandments, the Battle of the Cowshed and Snowball\'s exile.', src: 'af',
      cards: [['Ch 1–2', 'Old Major\'s dream and Beasts of England. He dies. The Rebellion: Jones driven out. Seven Commandments painted. The milk disappears.'], ['Ch 3–4', 'A good harvest; Boxer\'s "I will work harder!"; Napoleon takes the puppies; pigs take the milk and apples. Battle of the Cowshed.'], ['Ch 5', 'Mollie leaves. Snowball vs Napoleon over the windmill. Dogs chase Snowball out. Meetings abolished. Windmill adopted.']],
      flash: [['Ch 1', 'Old Major\'s speech'], ['Ch 2', 'The Rebellion; Seven Commandments'], ['Ch 3', 'Harvest; puppies taken; milk & apples'], ['Ch 4', 'Battle of the Cowshed'], ['Ch 5', 'Snowball expelled']],
      gens: p1.concat(quoteGens('lt-af1', af(q => ch(q) <= 5), ['where', 'who'])),
      learn: { read: ['Animal Farm opens with hope: Old Major dreams of a world where animals are free and equal. When the animals drive out their drunken farmer, the pigs — the cleverest animals — take charge.', 'From the first day, the pigs take a little more than everyone else. By Chapter 5, Napoleon has used his secret dogs to drive out his rival Snowball and end all debate.'], tip: 'There is no extract on Paper 2 — know which chapter each key event is in.' } }),
    T({ id: 'lt-af-plot2', title: 'Chapters 6–10: betrayal', grade: '1–5', spec: ['Animal Farm: plot'], blurb: 'The windmill, the purges, the changed Commandments, Boxer\'s fate and the final dinner.', src: 'af',
      cards: [['Ch 6–7', 'Animals work like slaves; trade with humans; pigs sleep in beds. Windmill falls — Snowball blamed. Hens rebel; confessions and executions; Beasts of England banned.'], ['Ch 8', 'Commandments changed ("without cause", "to excess"). Frederick\'s forged notes; windmill blown up.'], ['Ch 9–10', 'Boxer sent to the knacker. Moses returns. Pigs walk on two legs; one Commandment; the farm becomes Manor Farm; pig and man indistinguishable.']],
      flash: [['Ch 6', 'Windmill falls; Snowball blamed'], ['Ch 7', 'Hens\' rebellion; purges'], ['Ch 8', 'Battle of the Windmill'], ['Ch 9', 'Boxer\'s death'], ['Ch 10', '"Some animals are more equal…"']],
      gens: p2.concat(quoteGens('lt-af2', af(q => ch(q) >= 5), ['where', 'who'])),
      learn: { read: ['In the second half, Napoleon becomes a dictator. The animals work harder for less, while the pigs live in the farmhouse. Anyone who disagrees is accused of working for Snowball and killed.', 'The Commandments are rewritten one word at a time. Boxer, the most loyal worker, is sold to be killed. In the final scene the animals look from pig to man and cannot tell the difference.'], tip: 'Track the Seven Commandments — each change is a ready-made paragraph about power and propaganda.' } }),
    T({ id: 'lt-af-allegory', title: 'The allegory: who is who', grade: '2–7', spec: ['Animal Farm: allegory', 'AO3'], blurb: 'Every character and event matched to the Russian Revolution and Stalin\'s USSR.', src: 'af',
      cards: [['People', 'Jones = Tsar Nicholas II · Old Major = Marx/Lenin · Napoleon = Stalin · Snowball = Trotsky · Squealer = Pravda/propaganda · Moses = Orthodox Church · dogs = secret police (NKVD).'], ['Groups', 'Boxer & Clover = working class · sheep = unthinking masses · Mollie = bourgeoisie who fled · Benjamin = cynical intelligentsia · hens = peasants resisting collectivisation.'], ['Events', 'Rebellion = 1917 Revolution · Cowshed = Civil War · windmill = Five-Year Plans · confessions = Great Purge · Frederick deal = Nazi-Soviet Pact (1939) · final dinner = Tehran Conference (1943).']],
      flash: [['Napoleon', 'Stalin'], ['Snowball', 'Trotsky'], ['Old Major', 'Marx / Lenin'], ['Jones', 'Tsar Nicholas II'], ['Squealer', 'Propaganda (Pravda)'], ['Dogs', 'Secret police'], ['Moses', 'The Church'], ['Windmill', 'Five-Year Plans'], ['Frederick', 'Hitler / Germany'], ['Pilkington', 'Britain / Churchill']],
      gens: al,
      learn: { read: ['An allegory is a story with a second meaning. Every animal and event in Animal Farm stands for someone or something in Russian history from 1917 to the 1940s.', 'But Orwell also wrote it as a fable — a simple animal story with a moral that applies to any society where power is abused.'], tip: 'In the exam, use the allegory as AO3 context, but keep your focus on Orwell\'s methods and message.' } })
  ]);

  /* ===================== REGION 9 · POWER & METHOD ===================== */
  const th = bank('lt-aft', [
    Q(1, 'What is the main message of Animal Farm?', 'Power corrupts, and revolutions are betrayed when leaders are not held to account', ['Animals are better than humans', 'Farming is hard work', 'All revolutions succeed'], 'Orwell supported equality — he attacked its betrayal.'),
    Q(1, 'How do the pigs keep the other animals obedient?', 'Propaganda (Squealer), fear (the dogs) and ignorance', ['Kindness and rewards', 'Free elections', 'Sharing food equally'], 'Three tools of totalitarian control.'),
    Q(2, 'How is education linked to power?', 'The pigs learn to read; most animals cannot — so they cannot check the Commandments', ['Every animal learns to read', 'Education is not mentioned', 'The sheep are the best readers'], 'Knowledge is power — and the pigs keep it.'),
    Q(2, 'How does class inequality return?', 'The pigs become a ruling class with better food, housing and privileges', ['Every animal becomes equal', 'The horses take charge', 'Jones comes back to rule'], 'A new elite replaces the old.'),
    Q(2, 'What role does violence play?', 'Napoleon uses violence and the threat of it to silence opposition', ['There is no violence', 'Only humans are violent', 'Violence ends after Chapter 2'], 'The dogs, the executions, the hens.'),
    Q(3, 'Which is the most perceptive reading of Boxer\'s fate?', 'Orwell shows that blind loyalty enables tyranny — the strongest animal could have resisted but never questioned', ['Boxer deserved to die', 'Boxer is a minor character', 'Boxer represents Stalin'], 'Loyalty without thought is dangerous.'),
    Q(3, 'Does Orwell blame only the pigs?', 'No — the passive animals (sheep, Benjamin) and the selfish (Mollie) also allow the pigs\' rise', ['Yes — the other animals are blameless', 'He blames only the humans', 'He blames Snowball'], 'A warning to ordinary citizens.')
  ]);
  const me = bank('lt-afm', [
    Q(1, 'What genre is Animal Farm, according to its subtitle?', 'A Fairy Story (a fable)', ['A tragedy', 'A comedy of manners', 'A detective story'], 'Simple form, serious meaning.'),
    Q(1, 'Which method is shown by the changing Seven Commandments?', 'Gradual alteration of written rules to show propaganda and corruption', ['Flashback', 'A twist ending only', 'Pathetic fallacy'], 'Each small change is a clue.'),
    Q(2, 'What is satire?', 'Humour and exaggeration used to criticise people or politics', ['A sad love story', 'A detailed history book', 'A poem with no rhyme'], 'Orwell satirises Stalin\'s regime.'),
    Q(2, 'What type of narrator does Orwell use?', 'A simple third-person narrator who reports what the animals see, without explaining', ['Napoleon narrates', 'First-person Boxer', 'An omniscient narrator who judges everything'], 'The reader sees what the animals miss: dramatic irony.'),
    Q(2, 'What is the effect of the plain, simple style?', 'It mirrors the animals\' innocence and makes the betrayals more shocking', ['It makes the book boring', 'It hides the plot', 'It shows Orwell could not write'], 'Understatement is powerful.'),
    Q(3, 'Why is the ending cyclical?', 'The farm returns to being Manor Farm and the pigs become men — the revolution has changed nothing', ['Old Major comes back', 'The animals rebel again', 'The book starts again'], 'Old Major warned them not to "resemble" Man.'),
    Q(3, 'What is the effect of "ALL ANIMALS ARE EQUAL BUT SOME ANIMALS ARE MORE EQUAL THAN OTHERS"?', 'The illogical paradox shows how propaganda destroys the meaning of words', ['It shows the animals are equal', 'It is a mistake by Squealer', 'It shows Orwell\'s poor grammar'], '"Equal" cannot have degrees.'),
    Q(3, 'Where is dramatic irony strongest?', 'When the reader understands Boxer\'s van means death, but the animals believe Squealer', ['When Old Major dies', 'In the Battle of the Cowshed', 'When Mollie leaves'], 'The reader sees what the animals cannot.')
  ]);
  const cx = bank('lt-afx', [
    Q(1, 'When was Animal Farm published?', 'August 1945', ['August 1917', 'August 1984', 'August 1939'], 'Published 17 August 1945.'),
    Q(1, 'What was George Orwell\'s real name?', 'Eric Arthur Blair', ['Joseph Stalin', 'Charles Dickens', 'Thomas Hardy'], 'Born 1903 in India; died 1950.'),
    Q(2, 'What were Orwell\'s politics?', 'A democratic socialist who opposed totalitarianism', ['A communist who admired Stalin', 'A supporter of the Tsar', 'A fascist'], 'He believed in equality — and freedom.'),
    Q(2, 'Which war did Orwell fight in, which shaped his views?', 'The Spanish Civil War (1936–37)', ['The First World War', 'The Boer War', 'The Korean War'], 'He saw Soviet-backed communists turn on their own allies.'),
    Q(2, 'Why did several publishers reject Animal Farm at first?', 'The USSR was Britain\'s ally in the war, so attacking Stalin seemed unwise', ['It was too long', 'It had no plot', 'Orwell was unknown'], 'Even T. S. Eliot at Faber turned it down.'),
    Q(3, 'Which later novel by Orwell also attacks totalitarianism?', 'Nineteen Eighty-Four (1949)', ['Great Expectations', 'Brave New World', 'Lord of the Flies'], 'Big Brother, Newspeak, thought-crime.'),
    Q(3, 'Which AO3 sentence is strongest?', 'Having seen propaganda destroy truth in Spain, Orwell makes Squealer twist the Commandments to show how dictators control thought through language', ['Orwell was born in India in 1903', 'Stalin was a dictator', 'The Russian Revolution was in 1917'], 'Context that explains a choice.')
  ]);
  const vault = bank('lt-afv', [
    Q(2, 'Which quotation best shows propaganda?', '"he could turn black into white"', ['"Man is the only creature that consumes without producing"', '"I will work harder!"', '"the milk had disappeared"'], 'Squealer\'s power over truth.'),
    Q(2, 'Which quotation best shows the pigs becoming human?', '"it was impossible to say which was which"', ['"All men are enemies. All animals are comrades."', '"Four legs good, two legs bad"', '"Donkeys live a long time"'], 'The final line.'),
    Q(3, 'Which pair best shows Old Major\'s warning coming true?', '"we must not come to resemble him" → "impossible to say which was which"', ['"Beasts of England" → "Animal Farm, Animal Farm"', '"I will work harder!" → "Napoleon is always right"', '"All animals are equal." → "Four legs good"'], 'Beginning and ending answer each other.')
  ]);

  register('l9', [
    T({ id: 'lt-af-themes', title: 'Themes of Animal Farm', grade: '2–8', spec: ['Animal Farm: themes'], blurb: 'Power and corruption, propaganda, class, violence, betrayal and education.', src: 'af',
      cards: [['Themes', 'Power and corruption · propaganda and language · class and inequality · violence and terror · betrayal of ideals · education and ignorance.'], ['How control works', 'Propaganda (Squealer) · fear (dogs) · ignorance (few can read) · scapegoats (Snowball) · religion (Moses).']],
      flash: [['Power', 'Corrupts the pigs step by step'], ['Propaganda', 'Squealer, slogans, rewritten rules'], ['Education', 'Pigs read; others cannot check'], ['Class', 'Pigs become a new ruling class'], ['Betrayal', 'Old Major\'s ideals destroyed']],
      gens: th.concat(quoteGens('lt-aft', af(() => true), ['theme', 'note'])),
      learn: { read: ['Orwell\'s central idea is that power, when nobody checks it, corrupts. The pigs start with good intentions (or say they do) and end up worse than Jones.', 'Just as important is how they keep power: by controlling language and information. When the animals cannot remember or read the rules, the pigs can rewrite them.'], tip: 'Every Animal Farm essay should mention the ending — it is Orwell\'s final judgement.' } }),
    T({ id: 'lt-af-methods', title: 'Orwell\'s methods', grade: '4–9', spec: ['Animal Farm: methods', 'AO2'], blurb: 'Allegory, fable, satire, irony, the changing Commandments and the cyclical structure.', src: 'af',
      cards: [['Form', 'Fable ("A Fairy Story") · allegory · political satire.'], ['Narration', 'Simple third-person; reports what animals see → dramatic irony.'], ['The Commandments', 'No sleeping in a bed → "with sheets" · no killing → "without cause" · no alcohol → "to excess" · all equal → "some… more equal".'], ['Structure', 'Cyclical: Manor Farm → Animal Farm → Manor Farm; pigs become men.']],
      flash: [['Fable', 'Animal story with a moral'], ['Satire', 'Mockery to criticise'], ['Dramatic irony', 'Reader understands what animals miss'], ['"without cause"', 'Ch 8 change to Commandment 6'], ['Cyclical', 'Ends where it began']],
      gens: me.concat(quoteGens('lt-afm', af(q => ['propaganda', 'betrayal'].some(t => q.th.includes(t))), ['note', 'fill'])),
      learn: { read: ['Orwell chose a children\'s form — the fable — to tell a dark political story. The simplicity makes the message clear and the cruelty more shocking.', 'His narrator rarely comments. Instead, the reader notices what the animals do not — the ladder by the barn, the words on the van — and that dramatic irony is Orwell\'s way of making us judge.'], tip: 'Name a method in every topic sentence: "Through the changing Commandments, Orwell…".' } }),
    T({ id: 'lt-af-context', title: 'Orwell and his purpose', grade: '3–8', spec: ['Animal Farm: context', 'AO3'], blurb: 'Democratic socialism, Spain, Stalin\'s USSR and why the book was nearly not published.', src: 'af',
      cards: [['Orwell', 'Eric Blair, 1903–1950. Born in India; police officer in Burma; fought in Spain 1936–37 and was shot in the throat.'], ['Politics', 'Democratic socialist: for equality AND freedom; against all totalitarianism — fascist or Soviet.'], ['The book', 'Written 1943–44; published August 1945. Rejected by publishers while the USSR was an ally.'], ['Purpose', 'To expose the myth that Stalin\'s USSR was a socialist paradise.']],
      flash: [['Born / died', '1903 / 1950'], ['Published', 'August 1945'], ['Spain', 'Fought 1936–37; saw propaganda first-hand'], ['Politics', 'Democratic socialist'], ['Later novel', 'Nineteen Eighty-Four (1949)']],
      gens: cx,
      learn: { read: ['Orwell was a socialist who believed in equality — which is why Stalin\'s dictatorship angered him so much. In Spain he saw communists loyal to Moscow lie about and imprison their own allies.', 'In Animal Farm he wanted ordinary readers to see through the propaganda. The book was hard to publish during the war because Britain and the USSR were allies.'], tip: 'Avoid saying Orwell was "against communism" in general: say he attacked Stalin\'s betrayal of socialist ideals.' } }),
    T({ id: 'lt-af-q', title: 'Quote vault: Animal Farm', grade: '2–9', spec: ['Animal Farm: quotations', 'AO1'], blurb: 'No extract in the exam — every quotation must come from memory.', src: 'af',
      cards: [['Must-know eight', '"Man is the only creature that consumes without producing" (Ch 1)', '"he could turn black into white" (Ch 2)', '"I will work harder!" (Ch 3)', '"Four legs good, two legs bad" (Ch 3)', '"Napoleon is always right" (Ch 5)', '"No animal shall kill any other animal without cause." (Ch 8)', '"ALL ANIMALS ARE EQUAL BUT SOME ANIMALS ARE MORE EQUAL THAN OTHERS" (Ch 10)', '"impossible to say which was which" (Ch 10)']],
      flash: [['"we must not come to resemble him"', 'Old Major · Ch 1'], ['"the milk had disappeared"', 'Narrator · Ch 2'], ['"Donkeys live a long time"', 'Benjamin · Ch 3'], ['"Surely, comrades, you do not want Jones back?"', 'Squealer · Ch 5'], ['"All that year the animals worked like slaves"', 'Narrator · Ch 6'], ['"Four legs good, two legs better!"', 'The sheep · Ch 10']],
      gens: vault.concat(quoteGens('lt-afv', af(() => true))),
      learn: { read: ['Paper 2 gives you no extract for Animal Farm, so these quotations are your only evidence. Learn short ones word-perfectly, and know which chapter each comes from so you can trace change through the novella.'], tip: 'Learn one quotation for each of: Old Major, Napoleon, Squealer, Boxer, the Commandments and the ending.' } })
  ]);
})();
