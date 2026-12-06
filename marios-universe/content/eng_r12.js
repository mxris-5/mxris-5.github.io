/* Wordspire — Region 12: Technical accuracy (AO6). Fix-it questions with one exact right answer.
   The word lists are exported (window.ENG_AO6) so the test suite can check every answer independently. */
(function () {
  const { Q, bank, T, register, ri, pick, shuffle, mc } = window.ENQ;

  /* ---------- data: commonly confused words (each blank tagged with its meaning) ---------- */
  const RULE = {
    their: 'their = belonging to them', there: 'there = a place, or "there is/are"', "they're": "they're = they are",
    your: 'your = belonging to you', "you're": "you're = you are",
    its: 'its = belonging to it (no apostrophe)', "it's": "it's = it is / it has",
    whose: 'whose = belonging to whom', "who's": "who's = who is / who has",
    to: 'to = towards, or before a verb (to run)', too: 'too = also, or excessively', two: 'two = the number 2',
    were: 'were = past of "are"', where: 'where = a place', wear: 'wear = to have clothes on', "we're": "we're = we are",
    affect: 'affect = verb (to influence)', effect: 'effect = noun (a result)',
    practice: 'practice = the noun (UK)', practise: 'practise = the verb (UK)',
    lose: 'lose = misplace / not win', loose: 'loose = not tight',
    accept: 'accept = to agree to receive', except: 'except = apart from',
    than: 'than = comparing', then: 'then = next, or at that time',
    quiet: 'quiet = not loud', quite: 'quite = fairly, rather',
    have: '"could have / should have / would have" — never "of"', of: '"of" is a preposition: a cup of tea'
  };
  const GROUPS = { th: ['their', 'there', "they're"], yr: ['your', "you're"], it: ['its', "it's"], wh: ['whose', "who's"], to: ['to', 'too', 'two'], wr: ['were', 'where', 'wear', "we're"],
    af: ['affect', 'effect'], pr: ['practice', 'practise'], lo: ['lose', 'loose'], ac: ['accept', 'except'], tn: ['than', 'then'], qu: ['quiet', 'quite'], ha: ['have', 'of'] };
  // [group, sentence with ___, meaning tag (the checker maps tag → word on its own)]
  const CONF = [
    ['th', 'The students left ___ bags on the train.', 'belonging to them'], ['th', 'Put the boxes over ___, by the door.', 'place'], ['th', '___ going to miss the bus if they don\'t hurry.', 'they are'],
    ['th', '___ is a storm coming tonight.', 'there is'], ['th', 'I hope ___ ready for the exam.', 'they are'], ['th', 'The keepers lit ___ lamps at dusk.', 'belonging to them'],
    ['yr', 'Is this ___ coat?', 'belonging to you'], ['yr', '___ going to love this book.', 'you are'], ['yr', 'Thank you for ___ letter.', 'belonging to you'], ['yr', 'I think ___ right about the ending.', 'you are'],
    ['it', 'The dog wagged ___ tail.', 'belonging to it'], ['it', '___ raining again.', 'it is'], ['it', 'The company changed ___ logo.', 'belonging to it'], ['it', '___ been a long day.', 'it has'],
    ['wh', '___ coming to the party?', 'who is'], ['wh', 'The girl ___ phone was stolen called the police.', 'belonging to whom'], ['wh', '___ turn is it to wash up?', 'belonging to whom'], ['wh', '___ eaten the last biscuit?', 'who has'],
    ['to', 'I want to go ___ the cinema.', 'towards'], ['to', 'The soup is ___ hot to eat.', 'excessively'], ['to', 'She bought ___ tickets.', 'number 2'], ['to', 'Can I come ___?', 'also'],
    ['wr', '___ did you leave your keys?', 'place'], ['wr', 'They ___ late for school yesterday.', 'past of are'], ['wr', 'You should ___ a coat today.', 'clothes'], ['wr', '___ going to win this match.', 'we are'],
    ['af', 'The cold weather will ___ the crops.', 'verb influence'], ['af', 'The new rule had a huge ___ on students.', 'noun result'], ['af', 'Lack of sleep can ___ your memory.', 'verb influence'], ['af', 'The ___ of the storm was terrible.', 'noun result'],
    ['pr', 'I need to ___ the piano every day.', 'verb'], ['pr', 'Football ___ is on Thursday.', 'noun'], ['pr', 'She went to the doctor\'s ___.', 'noun'], ['pr', 'You should ___ your speech aloud.', 'verb'],
    ['lo', 'Don\'t ___ your ticket.', 'misplace'], ['lo', 'This screw is ___.', 'not tight'], ['lo', 'We might ___ the final.', 'misplace'],
    ['ac', 'Everyone came ___ Tom.', 'apart from'], ['ac', 'Please ___ my apology.', 'agree to receive'], ['ac', 'I ___ that I was wrong.', 'agree to receive'],
    ['tn', 'She is taller ___ her brother.', 'comparing'], ['tn', 'We ate, and ___ we went home.', 'next'], ['tn', 'This is harder ___ I thought.', 'comparing'],
    ['qu', 'Please be ___ in the library.', 'not loud'], ['qu', 'The film was ___ good.', 'fairly'], ['qu', 'It was a ___, peaceful morning.', 'not loud'],
    ['ha', 'You should ___ told me.', 'have'], ['ha', 'I would ___ come if I had known.', 'have'], ['ha', 'She drank a cup ___ tea.', 'preposition']
  ];
  const TAGWORD = { th: { 'belonging to them': 'their', place: 'there', 'there is': 'there', 'they are': "they're" }, yr: { 'belonging to you': 'your', 'you are': "you're" },
    it: { 'belonging to it': 'its', 'it is': "it's", 'it has': "it's" }, wh: { 'who is': "who's", 'who has': "who's", 'belonging to whom': 'whose' },
    to: { towards: 'to', excessively: 'too', 'number 2': 'two', also: 'too' }, wr: { place: 'where', 'past of are': 'were', clothes: 'wear', 'we are': "we're" },
    af: { 'verb influence': 'affect', 'noun result': 'effect' }, pr: { verb: 'practise', noun: 'practice' }, lo: { misplace: 'lose', 'not tight': 'loose' },
    ac: { 'apart from': 'except', 'agree to receive': 'accept' }, tn: { comparing: 'than', next: 'then' }, qu: { 'not loud': 'quiet', fairly: 'quite' }, ha: { have: 'have', preposition: 'of' } };
  // Common misspellings used to fill a group up to four options (none of them is a correct word in these sentences)
  const EXTRA = { th: ['thier'], yr: ["your're", 'youre'], it: ["its'", "'its"], wh: ['whos', "whose'"], to: ["t'oo"], wr: [], af: ['afect', 'efect'], pr: ['practis', 'pratice'],
    lo: ['loze', 'looze'], ac: ['acept', 'excpet'], tn: ['thenn', 'thann'], qu: ['quiete', 'qwite'], ha: ['off', 'had'] };
  const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);
  const confGen = (id, level, groups) => ({ id, level, make() {
    const pool = CONF.filter(c => groups.includes(c[0])); const [g, s, tag] = pick(pool); const ans = TAGWORD[g][tag];
    const fit = (w) => s.startsWith('___') ? cap(w) : w; const opts = GROUPS[g];
    const q = mc(`Which word fills the gap? "${s}"`, fit(ans), shuffle(opts.filter(w => w !== ans)).concat(shuffle(EXTRA[g])).map(fit), [RULE[ans], `"${s.replace('___', fit(ans))}"`]);
    q.meta = { kind: 'conf', g, s, tag }; return q; } });

  /* ---------- data: apostrophes of possession ---------- */
  const POSS = [['dog', 'sing', 'bowl'], ['dogs', 'plur', 'bowl'], ['teacher', 'sing', 'desk'], ['teachers', 'plur', 'staffroom'], ['girl', 'sing', 'bike'], ['girls', 'plur', 'changing room'],
    ['player', 'sing', 'boots'], ['players', 'plur', 'kit'], ['city', 'sing', 'streets'], ['cities', 'plur', 'mayors'], ['captain', 'sing', 'armband'], ['captains', 'plur', 'meeting'],
    ['children', 'irr', 'toys'], ['women', 'irr', 'team'], ['men', 'irr', 'changing room'], ['people', 'irr', 'choice'], ['mice', 'irr', 'nest']];
  const possOf = (n, kind) => kind === 'plur' ? n + "'" : n + "'s";
  const possGen = { id: 'en-ao6-poss', level: 2, make() {
    const [n, kind, thing] = pick(POSS); const ans = possOf(n, kind);
    const base = kind === 'plur' ? n.replace(/ies$/, 'y').replace(/s$/, '') : n;
    const cands = kind === 'plur' ? [base + "'s", n + "'s", n] : kind === 'irr' ? [n + "s'", n + 's', n + "'"] : [n + "s'", n + 's', n + "'"];
    const who = kind === 'sing' ? `the ${n}` : `the ${kind === 'irr' ? 'group of ' : 'two '}${n}`;
    const q = mc(`Which is correct for "the ${thing} belonging to ${who}"?`, `the ${ans} ${thing}`, shuffle(cands.filter(c => c !== ans)).map(c => `the ${c} ${thing}`),
      [kind === 'sing' ? 'One owner: add \'s.' : kind === 'plur' ? 'Plural ending in s: add just an apostrophe after the s.' : 'Plural NOT ending in s: add \'s.', `Answer: the ${ans} ${thing}.`]);
    q.meta = { kind: 'poss', n, num: kind, thing }; return q; } };

  /* ---------- data: contractions (apostrophes of omission) ---------- */
  const CONTR = [['do not', "don't"], ['cannot', "can't"], ['will not', "won't"], ['should not', "shouldn't"], ['it is', "it's"], ['they are', "they're"], ['we have', "we've"], ['I would', "I'd"],
    ['you are', "you're"], ['could have', "could've"], ['she will', "she'll"], ['does not', "doesn't"], ['have not', "haven't"], ['let us', "let's"], ['who is', "who's"], ['would not', "wouldn't"]];
  const shift = (w, d) => { const i = w.indexOf("'"), s = w.replace("'", ''); const j = Math.max(0, Math.min(s.length, i + d)); return s.slice(0, j) + "'" + s.slice(j); };
  const contrGen = { id: 'en-ao6-contr', level: 1, make() {
    const [full, c] = pick(CONTR); const cands = [c.replace("'", ''), shift(c, -1), shift(c, 1), shift(c, 2)];
    const q = mc(`Which is the correct short form of "${full}"?`, c, shuffle(cands.filter(x => x !== c)), ['The apostrophe goes exactly where letters have been missed out.', `${full} → ${c}`]);
    q.meta = { kind: 'contr', full }; return q; } };

  /* ---------- data: spelling traps ---------- */
  const SPELL = [
    ['necessary', ['neccessary', 'necesary', 'neccesary']], ['separate', ['seperate', 'seprate', 'separete']], ['definitely', ['definately', 'definitly', 'defiantly']],
    ['embarrass', ['embarass', 'embarras', 'emberrass']], ['occasion', ['occassion', 'ocasion', 'ocassion']], ['accommodate', ['accomodate', 'acommodate', 'accomadate']],
    ['rhythm', ['rythm', 'rhythem', 'rhytm']], ['conscience', ['concience', 'consience', 'conscence']], ['beginning', ['begining', 'beggining', 'beginnning']],
    ['believe', ['beleive', 'belive', 'beleve']], ['receive', ['recieve', 'receeve', 'receve']], ['environment', ['enviroment', 'enviorment', 'environmant']],
    ['government', ['goverment', 'governmant', 'govenment']], ['disappear', ['dissapear', 'disapear', 'dissappear']], ['disappoint', ['dissapoint', 'disapoint', 'dissappoint']],
    ['immediately', ['immediatly', 'imediately', 'immediatley']], ['tomorrow', ['tommorow', 'tommorrow', 'tomorow']], ['weird', ['wierd', 'weired', 'wiered']],
    ['argument', ['arguement', 'argumant', 'arguemant']], ['business', ['buisness', 'busness', 'bussiness']], ['occurred', ['occured', 'ocurred', 'occurrd']],
    ['recommend', ['reccomend', 'recomend', 'reccommend']], ['achieve', ['acheive', 'achive', 'acheeve']], ['until', ['untill', 'untile', 'intil']],
    ['sincerely', ['sincerly', 'sincerley', 'sinserely']], ['surprise', ['suprise', 'surprize', 'surprice']], ['foreign', ['foriegn', 'forein', 'forign']],
    ['library', ['libary', 'liberry', 'librery']], ['Wednesday', ['Wensday', 'Wendsday', 'Wednsday']], ['February', ['Febuary', 'Februery', 'Febrary']],
    ['privilege', ['priviledge', 'privelege', 'privilage']], ['guarantee', ['garantee', 'guarentee', 'guarante']], ['possession', ['posession', 'possesion', 'posesion']],
    ['address', ['adress', 'addres', 'adddress']], ['independent', ['independant', 'indipendent', 'independint']], ['existence', ['existance', 'exsistence', 'existense']],
    ['noticeable', ['noticable', 'notecable', 'noticeble']], ['especially', ['expecially', 'especialy', 'espesially']], ['interrupt', ['interupt', 'interrup', 'intterupt']],
    ['persuade', ['persuaid', 'pursuade', 'perswade']], ['atmosphere', ['atmosfere', 'atmousphere', 'atmospheer']], ['sentence', ['sentance', 'sentense', 'sentince']]];
  const spellGen = (id, level, from, to) => ({ id, level, make() {
    const [w, bad] = pick(SPELL.slice(from, to));
    const q = mc('Which spelling is correct?', w, shuffle(bad), [`Correct: ${w}.`, 'Learn the tricky part: say it as it is spelt (sep-A-rate, Wed-NES-day).']);
    q.meta = { kind: 'spell', w }; return q; } });

  window.ENG_AO6 = { CONF, GROUPS, EXTRA, POSS, CONTR, SPELL };

  /* ================= R12 · Sentences, openers and comma splices ================= */
  const s1B = bank('en-ao6-sent', [
    Q(1, 'Which is a COMMA SPLICE (an error)?', 'The lamp failed, Elias was terrified.', ['The lamp failed. Elias was terrified.', 'The lamp failed; Elias was terrified.', 'When the lamp failed, Elias was terrified.'], 'Two main clauses joined only by a comma = comma splice. Fix with a full stop, a semicolon or a conjunction.'),
    Q(1, 'How can you fix a comma splice?', 'Use a full stop, a semicolon, or a conjunction', ['Add another comma', 'Use an exclamation mark in the middle', 'Remove the capital letter'], 'Three fixes: . or ; or "and/but/because…"'),
    Q(1, 'Which sentence starts with an -ING opener?', 'Shivering, he climbed the stairs.', ['He climbed the stairs, shivering.', 'The stairs were cold.', 'Slowly, he climbed the stairs.'], 'Present participle (-ing) opener.'),
    Q(1, 'Which sentence starts with an ADVERB opener?', 'Slowly, the door creaked open.', ['The door creaked open slowly.', 'Creaking, the door opened.', 'Beneath the door, light spilled.'], '"Slowly" is an adverb.'),
    Q(2, 'Which sentence starts with a PREPOSITIONAL phrase?', 'Beneath the iron stairs, water dripped.', ['Water dripped beneath the stairs.', 'Dripping, water fell.', 'Quietly, water dripped.'], 'Preposition openers: beneath, above, through, beyond…'),
    Q(2, 'Which is correctly punctuated?', 'Although he was tired, he kept climbing.', ['Although he was tired he kept, climbing.', 'Although, he was tired he kept climbing.', 'Although he was tired. He kept climbing.'], 'A subordinate clause at the start is followed by a comma. "Although he was tired." on its own is a fragment.'),
    Q(2, 'Which is a correctly punctuated COMPOUND sentence?', 'The wind howled, but the tower held.', ['The wind howled but, the tower held.', 'The wind howled, the tower held.', 'The wind howled. but the tower held.'], 'Comma + coordinating conjunction (but) joins two main clauses.'),
    Q(2, 'Which is an ACCIDENTAL fragment (an error, not a deliberate minor sentence)?', 'Because the lamp had failed.', ['The lamp had failed.', 'Darkness.', 'The lamp had failed, so he climbed.'], 'A subordinate clause on its own is an accidental fragment. A deliberate minor sentence ("Darkness.") can be effective.'),
    Q(3, 'Which version varies sentence length most effectively for tension?', 'He reached for the matches, fumbling, his fingers numb with cold and fear. One flared. It died.', ['He reached for the matches and he fumbled and one flared and it died.', 'He reached. He fumbled. He was cold. He was scared. One flared. It died.', 'He reached for the matches, and he fumbled with them, and one of them flared, and then it died in the draught.'], 'A long sentence builds, then two short ones snap shut.'),
    Q(3, 'Which is a correctly punctuated sentence with an embedded (relative) clause?', 'The keeper, who had lived alone for years, heard the door.', ['The keeper who had lived alone for years, heard the door.', 'The keeper, who had lived alone for years heard the door.', 'The keeper who, had lived alone for years heard the door.'], 'Extra information in the middle needs a comma at BOTH ends.')
  ]);
  const sent = T({ id: 'en-ao6-sent', title: 'AO6 · Sentences & Openers', grade: '1–7', spec: ['AO6'], paper: 0,
    blurb: 'Kill the comma splice, vary your openers, and control sentence length.',
    cards: [
      ['Comma splice ✗', '"The lamp failed, he panicked."', 'Fix: . or ; or a conjunction.'],
      ['Openers', '-ing: Shivering, … · Adverb: Slowly, …', 'Preposition: Beneath the stairs, …', 'Subordinate: Although…, …'],
      ['Lengths', 'Long to build. Short to hit.', 'Minor sentence for effect: "Silence."'],
      ['Commas round extra info', 'The keeper, who was tired, climbed.']
    ],
    flash: [['Comma splice', 'Two main clauses joined only by a comma'], ['Three fixes', 'Full stop · semicolon · conjunction'], ['Fronted subordinate clause', 'Needs a comma after it'], ['Embedded clause', 'Needs commas at both ends']],
    gens: s1B,
    learn: { read: [
      'The commonest AO6 error is the comma splice: two complete sentences joined by a comma. "The storm grew, the lamp failed." Fix it with a full stop, a semicolon, or a joining word ("as", "and", "when").',
      'Vary how you open sentences: an -ing word, an adverb, a prepositional phrase, a subordinate clause. Never start three sentences in a row the same way unless it is deliberate repetition.',
      'Vary length on purpose. A short sentence after a long one hits hard.'
    ], ex: ['Fix: "It was late, nobody was on the platform."', ['Two main clauses: "It was late" + "nobody was on the platform".', 'Option 1: It was late. Nobody was on the platform.', 'Option 2: It was late; nobody was on the platform.'], 'It was late; nobody was on the platform.'],
    tip: 'When you check your work, hunt for commas between two complete sentences. That one habit can lift AO6 a whole level.' } });

  /* ================= R12 · Punctuation for effect ================= */
  const p2B = bank('en-ao6-punc', [
    Q(1, 'What does a SEMICOLON join?', 'Two closely related main clauses', ['A main clause and a list', 'Any two words', 'A question and an answer'], 'The sea was calm; the sky was not.'),
    Q(1, 'What does a COLON often introduce?', 'A list, an explanation or an example', ['A question', 'Direct speech only', 'A new paragraph'], 'He needed three things: light, warmth and luck.'),
    Q(1, 'What do BRACKETS hold?', 'Extra information that could be removed', ['The most important point', 'A quotation from another text', 'Speech'], 'The keeper (who was fifty-two) lived alone.'),
    Q(2, 'Which uses a semicolon correctly?', 'The lamp was dead; the ship was close.', ['The lamp; was dead.', 'He needed; matches, oil and light.', 'The lamp was dead; and the ship was close.'], 'Both sides must be complete sentences, and no conjunction is needed.'),
    Q(2, 'Which uses a colon correctly?', 'There was only one way out: the stairs.', ['There was: only one way out the stairs.', 'There: was only one way out.', 'The stairs: were the only way out, he thought.'], 'A complete clause, then a colon, then what it points to.'),
    Q(2, 'What is a single DASH used for?', 'Adding emphasis, a dramatic pause or an afterthought', ['Joining two words like "well-known" only', 'Ending a paragraph', 'Showing a question'], 'He opened the door — and froze.'),
    Q(2, 'Which is correctly punctuated?', 'The keeper — exhausted, frozen and afraid — kept climbing.', ['The keeper — exhausted, frozen and afraid, kept climbing.', 'The keeper, exhausted, frozen and afraid — kept climbing.', '— The keeper exhausted frozen and afraid kept climbing.'], 'A pair of dashes works like brackets: both must be there.'),
    Q(3, 'When can a semicolon separate items in a list?', 'When the items are long and already contain commas', ['Always, instead of commas', 'Never', 'Only in speech'], 'We visited Leeds, which was wet; York, which was wetter; and Durham, which flooded.'),
    Q(3, 'Which sentence uses a colon for dramatic effect best?', 'He knew who was climbing the stairs: the man he had left to drown.', ['He knew: who was climbing the stairs.', 'He knew who was climbing: the stairs.', 'He: knew who was climbing the stairs.'], 'The colon creates a pause before the reveal.'),
    Q(3, 'Which mark would best show an interruption in dialogue?', 'A dash: "I didn\'t mean to—"', ['A colon: "I didn\'t mean to:"', 'A semicolon: "I didn\'t mean to;"', 'Brackets: "I didn\'t mean to ()"'], 'A dash at the end of speech shows it was cut off.')
  ]);
  const punc = T({ id: 'en-ao6-punc', title: 'AO6 · Semicolons, Colons, Dashes, Brackets', grade: '3–9', spec: ['AO6'], paper: 0,
    blurb: 'The punctuation that lifts AO6 — used accurately and for effect.',
    cards: [
      ['Semicolon ;', 'Joins two related main clauses.', 'Separates long list items that contain commas.'],
      ['Colon :', 'After a complete clause, introduces a list, explanation or reveal.'],
      ['Dash —', 'One: emphasis or afterthought.', 'Two: like brackets, for an interruption.'],
      ['Brackets ( )', 'Extra information you could remove.']
    ],
    flash: [['Semicolon', 'Joins two closely related main clauses'], ['Colon', 'Introduces a list, explanation or reveal after a full clause'], ['Single dash', 'Emphasis, pause or afterthought'], ['Pair of dashes', 'Works like brackets'], ['Brackets', 'Extra, removable information']],
    gens: p2B,
    learn: { read: [
      'Top AO6 answers use a wide range of punctuation accurately and for effect. That means semicolons, colons, dashes and brackets — each used where it genuinely helps.',
      'Semicolon: two complete sentences that belong together. Colon: after a complete clause, pointing forward to a list, explanation or reveal. Dash: emphasis, a pause, or (in a pair) an interruption. Brackets: extra detail.',
      'Two or three well-placed examples in a piece are enough. A semicolon in every sentence looks forced.'
    ], ex: ['Improve with one semicolon and one colon: "The night was cold. He had one hope. The lamp."', ['Join related clauses: The night was cold; he had one hope.', 'Point to the reveal: …one hope: the lamp.'], 'The night was cold; he had only one hope: the lamp.'],
    tip: 'Test a semicolon: could each side stand alone as a sentence? If not, it is wrong.' } });

  /* ================= R12 · Apostrophes and speech punctuation ================= */
  const apB = bank('en-ao6-apos', [
    Q(1, 'Which is correctly punctuated speech?', '"I\'m freezing," said Elias.', ['"I\'m freezing" said Elias.', '"I\'m freezing." said Elias.', 'I\'m freezing, said Elias.'], 'Punctuation inside the speech marks; a comma (not a full stop) before "said".'),
    Q(1, 'When should you start a new line in dialogue?', 'Every time a new person speaks', ['Every three lines', 'Only when someone shouts', 'Never — keep all speech in one paragraph'], 'New speaker, new line.'),
    Q(2, 'Which is correct?', 'Elias whispered, "Who\'s there?"', ['Elias whispered "Who\'s there"?', 'Elias whispered, "who\'s there?"', 'Elias whispered, "Who\'s there"?'], 'Comma before the speech, capital letter to start it, question mark inside.'),
    Q(2, 'Which is correct?', '"Wait," she said, "there\'s someone behind you."', ['"Wait," she said, "There\'s someone behind you."', '"Wait." she said, "there\'s someone behind you."', '"Wait," she said. "there\'s someone behind you."'], 'When one sentence is split by "she said", the second part continues with a lower-case letter.'),
    Q(2, 'Which is correct?', 'The company\'s profits rose, but its staff were unhappy.', ['The companys profits rose, but it\'s staff were unhappy.', 'The company\'s profits rose, but it\'s staff were unhappy.', 'The companies\' profits rose, but its\' staff were unhappy.'], 'One company → company\'s. "Its" (belonging to it) never has an apostrophe.'),
    Q(3, 'Which sentence uses apostrophes correctly?', 'The players\' kit was soaked, and the captain\'s boots were missing.', ['The player\'s kit was soaked, and the captains boots were missing.', 'The players kit was soaked, and the captain\'s\' boots were missing.', 'The players\' kit was soaked, and the captains\' boot\'s were missing.'], 'Several players → players\'. One captain → captain\'s. Plain plurals (boots) have no apostrophe.'),
    Q(3, 'Which is wrong?', 'The 1990\'s were a time of change.', ['The 1990s were a time of change.', 'It\'s been a long decade.', 'The women\'s team won.'], 'Plural dates do not take an apostrophe: the 1990s.')
  ]);
  const apos = T({ id: 'en-ao6-apos', title: 'AO6 · Apostrophes & Speech', grade: '1–7', spec: ['AO6'], paper: 0,
    blurb: 'Omission, possession (singular, plural, irregular) and speech punctuation — every rule.',
    cards: [
      ['Omission', 'Apostrophe replaces missing letters.', 'do not → don\'t · it is → it\'s'],
      ['Possession', 'One owner: dog\'s.', 'Plural in s: dogs\'.', 'Plural not in s: children\'s.'],
      ['Never', 'Plurals: apples (not apple\'s).', 'its = belonging to it.', '1990s (not 1990\'s).'],
      ['Speech', '"Help," he said. · He said, "Help."', 'New speaker → new line.']
    ],
    flash: [['Apostrophe of omission', 'Shows missing letters: don\'t'], ['One dog owns a bowl', 'the dog\'s bowl'], ['Three dogs own a bowl', 'the dogs\' bowl'], ['Toys of the children', 'the children\'s toys'], ['its vs it\'s', 'its = belonging to it; it\'s = it is / it has'], ['Dialogue rule', 'New speaker, new line']],
    gens: [...apB, contrGen, possGen],
    learn: { read: [
      'Apostrophes do two jobs. Omission: they show where letters are missing (do not → don\'t). Possession: they show ownership (the dog\'s bowl).',
      'Possession: one owner → add \'s (the girl\'s bike). Plural ending in s → add just \' (the girls\' changing room). Plural NOT ending in s → add \'s (the children\'s toys, the women\'s team).',
      'Never use an apostrophe for a plain plural (apples, 1990s) or for "its" meaning belonging to it. Speech: punctuation goes inside the speech marks, and each new speaker starts a new line.'
    ], ex: ['Correct: "The teachers staffroom was locked and its key was lost."', ['Many teachers own the staffroom → teachers\'.', '"its key" = belonging to it → no apostrophe.'], 'The teachers\' staffroom was locked and its key was lost.'],
    tip: 'Turn the phrase round: "the toys of the children" → write the owner exactly ("children") then add \'s.' } });

  /* ================= R12 · Commonly confused words ================= */
  const cfB = bank('en-ao6-conf', [
    Q(1, 'Which is correct?', 'I should have known.', ['I should of known.', 'I should off known.', 'I should had known.'], '"Should\'ve" sounds like "should of", but it means should HAVE.'),
    Q(2, 'Which sentence uses affect/effect correctly?', 'The noise affected his sleep, and the effect was obvious.', ['The noise effected his sleep, and the affect was obvious.', 'The noise affected his sleep, and the affect was obvious.', 'The noise effected his sleep, and the effect was obvious.'], 'Affect = verb (to influence). Effect = noun (the result).'),
    Q(3, 'Which sentence is completely correct?', 'They\'re sure their coach left the kit over there.', ['Their sure they\'re coach left the kit over their.', 'There sure their coach left the kit over they\'re.', 'They\'re sure there coach left the kit over their.'], 'they\'re = they are · their = belonging to them · there = place.')
  ]);
  const conf = T({ id: 'en-ao6-conf', title: 'AO6 · Commonly Confused Words', grade: '1–6', spec: ['AO6'], paper: 0,
    blurb: 'their/there/they\'re, your/you\'re, its/it\'s, affect/effect, practice/practise and more — drilled until automatic.',
    cards: [
      ['their / there / they\'re', 'belonging to them / place / they are'],
      ['your / you\'re · its / it\'s', 'belonging to you / you are', 'belonging to it / it is'],
      ['affect / effect', 'Affect = verb. Effect = noun.', 'The rain affected us. The effect was…'],
      ['practice / practise (UK)', 'Noun: football practice.', 'Verb: practise daily.'],
      ['Never "could of"', 'could have · should have · would have']
    ],
    flash: [['their', 'belonging to them'], ['there', 'a place, or "there is"'], ['they\'re', 'they are'], ['your / you\'re', 'belonging to you / you are'], ['its / it\'s', 'belonging to it / it is (or it has)'],
      ['whose / who\'s', 'belonging to whom / who is'], ['affect / effect', 'verb / noun'], ['practice / practise', 'noun / verb (UK)'], ['lose / loose', 'misplace / not tight'], ['accept / except', 'agree to receive / apart from'], ['than / then', 'comparing / next']],
    gens: [...cfB, confGen('en-ao6-cg1', 1, ['th', 'yr', 'it', 'to', 'ha']), confGen('en-ao6-cg2', 2, ['wh', 'wr', 'af', 'pr', 'lo', 'ac', 'tn', 'qu'])],
    learn: { read: [
      'These words sound alike but mean different things. Every slip costs AO6 marks — and examiners notice them instantly.',
      'The quick test: if you can swap in "they are", "you are", "it is" or "who is", you need the apostrophe version. Otherwise you do not.',
      'Affect is usually the verb (the weather affected us); effect is usually the noun (the effect was huge). In British English, practice is the noun and practise is the verb. And it is always "could have", never "could of".'
    ], ex: ['Choose: "___ going to be late if ___ bus doesn\'t come."', ['First gap: "they are going" → They\'re.', 'Second gap: belonging to them → their.'], 'They\'re going to be late if their bus doesn\'t come.'],
    tip: 'When you check your work, search for every there/their/they\'re and test it with "they are".' } });

  /* ================= R12 · Spelling, paragraphing and vocabulary ================= */
  const spB = bank('en-ao6-para', [
    Q(1, 'What does TiPToP stand for (when to start a new paragraph)?', 'Time, Place, Topic, Person', ['Title, Paragraph, Topic, Point', 'Tone, Imagery, Pace, Theme', 'Time, Pace, Tension, Plot'], 'New paragraph when the time, place, topic or speaker changes.'),
    Q(1, 'Which is the most ambitious, PRECISE replacement for "walked slowly" in a tense scene?', 'crept', ['went', 'moved', 'did walking'], 'One precise verb beats a verb plus adverb.'),
    Q(2, 'Which tip helps spell "separate"?', 'There is "a rat" in sep-a-rat-e', ['It has two Ps', 'It ends in -ete', 'It starts with "seper"'], 'Mnemonics fix the tricky part.'),
    Q(2, 'Which word is a precise synonym for "sad" when describing grief?', 'desolate', ['unhappy', 'bad', 'not happy'], '"Desolate" carries emptiness and loneliness.'),
    Q(2, 'Which word best replaces "very big" for a storm?', 'colossal', ['large', 'big-ish', 'sizeable'], 'Colossal = enormous, with drama.'),
    Q(3, 'Which sentence uses an ambitious word ACCURATELY?', 'The ruined pier looked desolate in the grey dawn.', ['He was very desolate to eat his dinner.', 'The desolate of the town was loud.', 'She desolated quickly across the road.'], 'Ambitious words must be used correctly — misuse loses marks.'),
    Q(3, 'Why might a single-sentence paragraph impress an AO5/AO6 examiner?', 'It shows deliberate control of paragraphing for effect', ['It saves time', 'It avoids punctuation', 'It is required in every answer'], 'Use it once, at the right moment.')
  ]);
  const spell = T({ id: 'en-ao6-spell', title: 'AO6 · Spelling, Paragraphs & Vocabulary', grade: '1–9', spec: ['AO6', 'AO5'], paper: 0,
    blurb: 'Forty spelling traps, TiPToP paragraphing and an ambitious-vocabulary bank.',
    cards: [
      ['TiPToP', 'New paragraph for a change of', 'Time · Place · Topic · Person.'],
      ['Spelling traps', 'necessary (1 collar, 2 sleeves) · separate (a rat)', 'definitely (finite) · Wednesday (Wed-nes-day)'],
      ['Vocabulary bank · mood', 'desolate · ominous · serene · oppressive · eerie'],
      ['Vocabulary bank · argument', 'unequivocally · detrimental · paramount · undeniably'],
      ['Precise verbs', 'crept · lurched · hurled · seethed · trudged']
    ],
    flash: [['TiPToP', 'Time, Place, Topic, Person — start a new paragraph'], ['necessary', 'one c, two s (1 collar, 2 sleeves)'], ['separate', 'there is "a rat" in it'], ['definitely', 'contains "finite"'], ['Ominous', 'Suggesting something bad is coming'], ['Detrimental', 'Harmful']],
    gens: [...spB, spellGen('en-ao6-sp1', 1, 0, 14), spellGen('en-ao6-sp2', 2, 14, 28), spellGen('en-ao6-sp3', 3, 28, 42)],
    learn: { read: [
      'TiPToP tells you when to paragraph: a change of Time, Place, Topic or Person (including a new speaker). Clear paragraphs earn AO5 marks for organisation.',
      'Accurate spelling of ambitious words is part of the top AO6 band. Learn the traps with tricks: necessary (one collar, two sleeves), separate (a rat), definitely (finite).',
      'Ambitious vocabulary means precise vocabulary. "Crept" says more than "walked slowly". Build a personal bank of 20 words for mood and 20 for argument, and use them deliberately.'
    ], ex: ['Upgrade: "The big old house was very scary and the wind was loud."', ['big old → crumbling', 'very scary → ominous', 'the wind was loud → the wind shrieked'], 'The crumbling house loomed, ominous, as the wind shrieked through its broken windows.'],
    tip: 'Only use a word you are sure of. A misused "big" word costs more than a precise simple one.' } });

  register('e12', [sent, punc, apos, conf, spell]);
})();
