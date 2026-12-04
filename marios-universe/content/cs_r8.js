/* Mario's Universe — Computer Science Region 8: Programming (2.2.1 fundamentals, 2.2.2 data types, 2.2.3 additional techniques).
   Code is OCR Exam Reference Language. tests/erl.js runs every code question to check the answer. */
(function () {
  const { V, Q, bank, ids, register, ri, pick, shuffle, mc, num } = window.CSQ;
  const L = window.MU_LEARN = window.MU_LEARN || {};
  const learn = (id, read, example, watch, code) => { L[id] = { read, example, watch, code }; };
  const NAMES = ['Ali', 'Bea', 'Cal', 'Dev', 'Eve', 'Finn', 'Gia', 'Hal', 'Isla', 'Jay', 'Kai', 'Lena', 'Max', 'Nia', 'Omar', 'Priya', 'Raj', 'Sam', 'Tia', 'Zak'];

  /* ================= 2.2.1 Programming fundamentals ================= */
  const varB = bank('pf-var', [
    Q(1, 'What is a variable?', 'A named memory location whose value can change while the program runs', ['A named memory location whose value can never change once it is set', 'A message that is shown to the user on the screen', 'A loop that repeats a fixed number of times'], 'e.g. score = 0, then later score = score + 10.'),
    Q(1, 'What is a constant?', 'A named value that can\'t change while the program runs', ['A value that the user must type in each time', 'A variable that changes every time a loop runs', 'A type of error that stops the program running'], 'e.g. const VAT = 0.2'),
    Q(2, 'Why use a constant for VAT instead of typing 0.2 everywhere?', 'If VAT changes, it only needs changing in one place', ['Constants make the program use less electricity', 'Constants can be changed by the user while it runs', 'Typing 0.2 more than once causes a syntax error'], 'Also makes the code easier to read.'),
    Q(2, 'What is assignment?', 'Giving a variable a value, e.g. total = 0', ['Checking whether two values are equal', 'Displaying a value on the screen', 'Asking the user to type in a value'], 'In ERL, = assigns and == compares.'),
    Q(2, 'Which line takes an INPUT from the user in OCR Exam Reference Language?', 'name = input("Enter your name")', ['print("Enter your name")', 'name == "Enter your name"', 'const name = "Enter your name"'], 'input() gets data from the keyboard.')
  ]);
  const conB = bank('pf-con', [
    Q(1, 'What are the three basic programming constructs?', 'Sequence, selection, iteration', ['Input, process, output', 'Abstraction, decomposition, iteration', 'Integer, real, string'], 'Every program is built from these three.'),
    Q(1, 'What is selection?', 'Choosing which code to run depending on a condition (e.g. if)', ['Repeating a section of code a number of times', 'Running each line of code once, in order', 'Choosing which data type to give a variable'], 'if … then … else, or switch/case.'),
    Q(1, 'What is iteration?', 'Repeating a section of code (a loop)', ['Making a decision with if', 'Running each line once, in order', 'Breaking a problem into parts'], 'for, while, do … until.'),
    Q(2, 'Which is a COUNT-controlled loop?', 'for i = 1 to 10', ['while answer != "yes"', 'do … until score > 100', 'if x > 10 then'], 'It repeats a set number of times.'),
    Q(2, 'Which is a CONDITION-controlled loop?', 'while password != "secret"', ['for i = 0 to 4', 'for count = 1 to 100', 'if age >= 18 then'], 'It repeats until a condition changes — you don\'t know how many times in advance.'),
    Q(3, 'A game must keep asking for a guess until the player gets it right. Which construct fits best?', 'A condition-controlled loop (while or do … until)', ['A count-controlled loop (for i = 1 to 10)', 'Selection only (a single if statement)', 'Sequence only (each line runs once)'], 'You can\'t know in advance how many guesses it will take.')
  ]);
  const opB = bank('pf-op', [
    Q(1, 'What does MOD give?', 'The remainder after division', ['The whole-number part of a division', 'The result of a power', 'The larger of two numbers'], '17 MOD 5 = 2'),
    Q(1, 'What does DIV give?', 'The whole number of times one number divides into another', ['The remainder left over after a division', 'The exact decimal answer of a division', 'The result of raising a number to a power'], '17 DIV 5 = 3'),
    Q(1, 'Which operator means "is not equal to"?', '!=', ['==', '<>=', '=!'], 'In ERL: == equal, != not equal.'),
    Q(2, 'What is the difference between = and == in OCR Exam Reference Language?', '= assigns a value; == checks if two values are equal', ['= checks if values are equal; == assigns a value', 'They mean exactly the same thing', '= is for numbers; == is for strings'], 'x = 5 sets x. x == 5 asks "is x 5?".'),
    Q(2, 'How can you test whether a number n is even?', 'n MOD 2 == 0', ['n DIV 2 == 0', 'n / 2 == 1', 'n ^ 2 == 0'], 'Even numbers leave no remainder when divided by 2.'),
    Q(2, 'Which Boolean operator is True only when BOTH conditions are True?', 'AND', ['OR', 'NOT', 'MOD'], 'OR needs at least one. NOT flips a value.')
  ]);
  const modDiv = { id: 'pf-moddiv', level: 1, make() { const t = pick(['MOD', 'DIV', '^']); let a, b, ans;
    if (t === '^') { a = ri(2, 5); b = ri(2, a === 2 ? 6 : 3); ans = Math.pow(a, b); } else { b = ri(3, 9); a = ri(b + 1, 60); ans = t === 'MOD' ? a % b : Math.floor(a / b); }
    return num('What is output?', ans, t === '^' ? [`^ means "to the power of".`, `${a}^${b} = ${Array(b).fill(a).join(' × ')} = ${ans}`] : [`${a} ÷ ${b} = ${Math.floor(a / b)} remainder ${a % b}.`, t === 'MOD' ? `MOD gives the remainder: ${ans}` : `DIV gives the whole number: ${ans}`], { code: `print(${a} ${t} ${b})` }); } };
  const boolQ = { id: 'pf-bool', level: 2, make() { const x = ri(3, 30); const cands = [];
    for (let n = x - 3; n <= x + 3; n++) { cands.push([`x > ${n}`, x > n], [`x >= ${n}`, x >= n], [`x < ${n}`, x < n], [`x <= ${n}`, x <= n], [`x == ${n}`, x === n], [`x != ${n}`, x !== n]); }
    const lo = x - ri(1, 4), hi = x + ri(1, 4); cands.push([`x > ${lo} AND x < ${hi}`, true], [`x < ${lo} OR x > ${hi}`, false], [`NOT(x == ${x})`, false], [`x > ${hi} AND x > ${lo}`, false], [`x < ${lo} AND x < ${hi}`, false], [`NOT(x > ${hi})`, true]);
    const T = shuffle(cands.filter(c => c[1])), F = shuffle(cands.filter(c => !c[1]));
    return mc(`x = ${x}. Which expression is True?`, T[0][0], F.slice(0, 3).map(c => c[0]), [`Put x = ${x} into each expression.`, `${T[0][0]} → True.`, `The other three are all False when x is ${x}.`]); } };
  const assignQ = { id: 'pf-assign', level: 3, make() { const a = ri(2, 9), k = ri(2, 4), d = ri(1, 5); const b = a * k, a2 = b - a + d;
    return num('What is output?', a2 + b, [`a = ${a}`, `b = a * ${k} = ${b}`, `a = b − a + ${d} = ${b} − ${a} + ${d} = ${a2}`, `a + b = ${a2} + ${b} = ${a2 + b}`], { code: `a = ${a}\nb = a * ${k}\na = b - a + ${d}\nprint(a + b)`, marks: 2 }); } };
  const progbasics = {
    id: 'cs-progbasics', title: 'Variables, Constructs & Operators', grade: '2–5', spec: ['2.2.1'],
    blurb: 'Variables, constants, sequence/selection/iteration, MOD, DIV and Boolean logic.',
    videos: [V('dpBe_TXFqZ8', 'Variables, constants, inputs, outputs & assignments', ids(varB)), V('t0VphK9cWgE', 'The 3 basic programming constructs', ids(conB)),
      V('qozjsKdyBzM', 'Arithmetic and comparison operators', [...ids(opB), 'pf-moddiv']), V('IILJVSOg6Oo', 'Boolean operators', ['pf-bool'])],
    cards: [
      { title: 'Variables & constants', lines: ['Variable: a named value that can change.', 'Constant: a named value that can\'t change.', 'Assignment: total = 0'] },
      { title: 'Three constructs', lines: ['Sequence: lines run in order.', 'Selection: if … then … else.', 'Iteration: loops.'] },
      { title: 'Loops', lines: ['Count-controlled: for i = 1 to 10.', 'Condition-controlled: while …, do … until.'] },
      { title: 'Arithmetic operators', lines: ['+  −  *  /', 'MOD: remainder. 17 MOD 5 = 2', 'DIV: whole number. 17 DIV 5 = 3', '^: power. 2^3 = 8'] },
      { title: 'Comparison & Boolean', lines: ['==  !=  <  <=  >  >=', 'AND: both true. OR: at least one.', 'NOT: flips true/false.'] }
    ],
    flash: [{ f: '20 MOD 6', b: '2' }, { f: '20 DIV 6', b: '3' }, { f: '3 ^ 2', b: '9' }, { f: 'Three constructs', b: 'Sequence, selection, iteration' }, { f: 'Count-controlled loop', b: 'for' },
      { f: 'Condition-controlled loops', b: 'while, do … until' }, { f: '== means…', b: 'Is equal to (comparison)' }, { f: 'Constant?', b: 'A value that can\'t change while the program runs' }],
    gens: [...varB, ...conB, ...opB, modDiv, boolQ, assignQ]
  };
  learn('cs-progbasics', [
    'A variable is a named place in memory that holds a value which can change, like score. A constant holds a value that can\'t change while the program runs, like VAT. Assignment gives a variable a value: score = 0. input() reads from the keyboard and print() shows output.',
    'Programs use three constructs: sequence (lines run in order), selection (if … then … else chooses what runs) and iteration (loops). A for loop is count-controlled — it repeats a set number of times. while and do … until loops are condition-controlled — they repeat until a condition changes.',
    'Operators: + − * / as normal; ^ for powers; MOD gives the remainder (17 MOD 5 = 2); DIV gives the whole number part (17 DIV 5 = 3). Comparisons: == equal, != not equal, <, <=, >, >=. Boolean operators: AND (both true), OR (at least one true), NOT (flips it).'
  ], { q: 'What does this output?', code: 'x = 23\nif x MOD 2 == 0 then\n    print("even")\nelse\n    print("odd")\nendif', steps: ['23 MOD 2 = 1', '1 == 0 is False, so the else branch runs.'], a: 'odd' },
  'In ERL, = assigns and == compares. Mixing them up is a classic mistake.');

  /* ================= 2.2.2 Data types & casting ================= */
  const typeB = bank('dt', [
    Q(1, 'Which data type stores whole numbers?', 'Integer', ['Real', 'String', 'Boolean'], 'e.g. 42, −7, 0'),
    Q(1, 'Which data type stores numbers with a decimal point?', 'Real (float)', ['Integer', 'Character', 'Boolean'], 'e.g. 3.14, 9.99'),
    Q(1, 'Which data type can only be True or False?', 'Boolean', ['String', 'Integer', 'Character'], 'Named after George Boole.'),
    Q(1, 'Which data type stores a single letter, digit or symbol?', 'Character', ['String', 'Integer', 'Real'], 'e.g. "A", "7", "?"'),
    Q(2, 'Which is the best data type for a price like £4.99?', 'Real', ['Integer', 'Boolean', 'Character'], 'It needs a decimal point.'),
    Q(2, 'Which is the best data type for whether a user is logged in?', 'Boolean', ['String', 'Integer', 'Real'], 'Only two possible values: True or False.'),
    Q(2, 'Which is the best data type for a phone number like 07700 900123?', 'String', ['Integer', 'Real', 'Boolean'], 'It starts with 0 and has a space — and you never do maths with it.'),
    Q(2, 'Which is the best data type for the number of students in a class?', 'Integer', ['Real', 'String', 'Character'], 'You can\'t have half a student.'),
    Q(2, 'What is casting?', 'Changing a value from one data type to another', ['Copying a value into a second variable', 'Checking that an input is the right type', 'Joining two strings together'], 'e.g. int("42") turns the string "42" into the integer 42.'),
    Q(3, 'Why must input("Enter age") usually be cast with int() before doing maths with it?', 'input() returns a string, and maths needs a number', ['input() returns a Boolean, which can\'t be added', 'int() makes the program run faster', 'Strings can only hold letters, not digits'], 'Without casting, "15" + 1 would be an error or "151".')
  ]);
  const castQ = { id: 'dt-cast', level: 2, make() { const x = ri(2, 9); let y = ri(2, 9); if (y === x) y = x === 9 ? 3 : x + 1; const v = pick(['strs', 'ints', 'str']);
    let code, ans, why;
    if (v === 'strs') { code = `a = "${x}"\nb = "${y}"\nprint(a + b)`; ans = `${x}${y}`; why = [`a and b are strings, so + joins them (concatenation).`, `"${x}" + "${y}" = "${x}${y}"`]; }
    else if (v === 'ints') { code = `a = "${x}"\nb = "${y}"\nprint(int(a) + int(b))`; ans = String(x + y); why = [`int() casts each string to an integer.`, `${x} + ${y} = ${x + y}`]; }
    else { code = `a = ${x}\nb = ${y}\nprint(str(a) + str(b))`; ans = `${x}${y}`; why = [`str() casts each number to a string.`, `So + joins them: "${x}${y}"`]; }
    const c = [`${x}${y}`, String(x + y), `${y}${x}`, `${x} ${y}`, String(x * y)];
    return mc('What is output?', ans, c, why, { code }); } };
  const datatypes = {
    id: 'cs-datatypes', title: 'Data Types & Casting', grade: '2–5', spec: ['2.2.2'],
    blurb: 'Integer, real, Boolean, character, string — and changing between them.',
    videos: [V('oQAQNKomako', 'Data types and casting', [...ids(typeB), 'dt-cast'])],
    cards: [
      { title: 'The five types', lines: ['Integer: whole numbers. 42', 'Real: decimals. 3.14', 'Boolean: True / False', 'Character: one symbol. "A"', 'String: text. "Hello"'] },
      { title: 'Choosing a type', lines: ['Do you do maths with it? → integer or real.', 'Only two values? → Boolean.', 'Phone numbers, postcodes → string.'] },
      { title: 'Casting', lines: ['Change the type of a value.', 'int("7") → 7', 'str(7) → "7"', 'input() always returns a string.'] }
    ],
    flash: [{ f: 'Integer', b: 'Whole number' }, { f: 'Real', b: 'Number with a decimal point' }, { f: 'Boolean', b: 'True or False' }, { f: 'Best type for a phone number', b: 'String' },
      { f: 'Casting', b: 'Changing a value\'s data type' }, { f: '"4" + "5" =', b: '"45"' }, { f: 'int("4") + int("5") =', b: '9' }],
    gens: [...typeB, castQ]
  };
  learn('cs-datatypes', [
    'Every value has a data type. Integer: whole numbers (42). Real: numbers with a decimal point (3.14). Boolean: True or False. Character: a single letter, digit or symbol ("A"). String: text ("Hello").',
    'Pick the type that fits. Prices need real. Counts need integer. Yes/no answers need Boolean. Phone numbers and postcodes are strings — they can start with 0, contain spaces, and you never do maths with them.',
    'Casting changes a value\'s type: int("7") gives 7, str(7) gives "7". It matters because input() always returns a string. With strings, + joins them: "4" + "5" is "45". Cast to integers first to add them: int("4") + int("5") is 9.'
  ], { q: 'What is output?', code: 'a = "12"\nb = "3"\nprint(a + b)\nprint(int(a) + int(b))', steps: ['Strings: + joins them → "123"', 'Integers: 12 + 3 = 15'], a: '123 then 15' },
  'A string of digits is still a string. Cast before doing maths.');

  /* ================= Strings ================= */
  const WORDS = ['COMPUTER', 'NETWORK', 'BINARY', 'PYTHON', 'ALGORITHM', 'KEYBOARD', 'MONITOR', 'STORAGE', 'PROCESSOR', 'DATABASE'];
  const strB = bank('str', [
    Q(1, 'What is concatenation?', 'Joining two or more strings together', ['Cutting part of a string out', 'Changing a string into an integer', 'Counting the characters in a string'], '"Mar" + "io" = "Mario"'),
    Q(1, 'In OCR Exam Reference Language, what position number is the FIRST character of a string?', '0', ['1', '−1', 'It depends on the string'], 'Positions start at 0.'),
    Q(2, 'What is slicing (substrings)?', 'Taking out part of a string', ['Joining two strings together', 'Making a string all capitals', 'Changing a number into a string'], 'e.g. word.substring(0, 3) gives the first 3 characters.'),
    Q(3, 'Which line outputs the LAST 3 characters of the string word?', 'print(word.right(3))', ['print(word.left(3))', 'print(word.substring(3, 3))', 'print(word.length - 3)'], '.right(n) takes n characters from the end.', { m: 1 }),
    Q(3, 'What is output?', 'puter', ['mputer', 'pute', 'comp'], ['word.length = 8, so 8 − 3 = 5.', 'substring(3, 5): start at position 3 (p), take 5 characters → puter.'], { code: 'word = "computer"\nprint(word.substring(3, word.length - 3))', run: true }),
    Q(2, 'In word.substring(x, n), what do x and n mean?', 'x = start position, n = number of characters', ['x = start position, n = end position', 'x = number of characters, n = start position', 'x = first letter, n = last letter'], 'word.substring(2, 3) starts at position 2 and takes 3 characters.')
  ]);
  const strQ = { id: 'str-op', level: 2, make() { const w = pick(WORDS), op = pick(['len', 'sub', 'sub', 'left', 'right', 'lower', 'concat']);
    if (op === 'len') return num('What is output?', w.length, [`.length counts the characters: ${w.split('').join(' ')}`, `${w.length} characters`], { code: `word = "${w}"\nprint(word.length)` });
    if (op === 'sub') { const s = ri(0, w.length - 3), n = ri(2, Math.min(4, w.length - s)); const a = w.substr(s, n);
      return mc('What is output?', a, [w.substr(s + 1, n), w.substr(Math.max(0, s - 1), n), w.substring(s, n), w.substr(s, n + 1), w.substr(s, n - 1)].filter(x => x.length), [`Positions start at 0: ${w.split('').map((c, i) => i + c).join(' ')}`, `Start at position ${s} (${w[s]}) and take ${n} characters.`, `→ ${a}`], { code: `word = "${w}"\nprint(word.substring(${s}, ${n}))` }); }
    if (op === 'left' || op === 'right') { const n = ri(2, 4), a = op === 'left' ? w.slice(0, n) : w.slice(-n);
      return mc('What is output?', a, [op === 'left' ? w.slice(-n) : w.slice(0, n), op === 'left' ? w.slice(0, n + 1) : w.slice(-(n + 1)), op === 'left' ? w.slice(0, n - 1) : w.slice(-(n - 1)), op === 'left' ? w.slice(1, n + 1) : w.slice(-(n + 1), -1)],
        [`.${op}(${n}) takes ${n} characters from the ${op} end.`, `→ ${a}`], { code: `word = "${w}"\nprint(word.${op}(${n}))` }); }
    if (op === 'lower') return mc('What is output?', w.toLowerCase(), [w, w[0] + w.slice(1).toLowerCase(), w.toLowerCase()[0].toUpperCase() + w.toLowerCase().slice(1, -1) + w.slice(-1), w.split('').reverse().join('').toLowerCase()],
      ['.lower changes every letter to lower case.'], { code: `word = "${w}"\nprint(word.lower)` });
    const f = pick(['Mario', 'Ana', 'Leo']), s = pick(['Rossi', 'Khan', 'Smith']);
    return mc('What is output?', `${f} ${s}`, [`${f}${s}`, `${f} + ${s}`, `first + " " + last`, `${s} ${f}`], ['+ joins (concatenates) strings.', `"${f}" + " " + "${s}" = "${f} ${s}"`], { code: `first = "${f}"\nlast = "${s}"\nprint(first + " " + last)` }); } };
  const strings = {
    id: 'cs-strings', title: 'String Manipulation', grade: '4–6', spec: ['2.2.3'],
    blurb: 'Concatenation, length, substrings, left, right, upper and lower.',
    videos: [V('u2DxYA3fwYA', 'The use of basic string manipulation', [...ids(strB), 'str-op'])],
    cards: [
      { title: 'Concatenation', lines: ['+ joins strings.', '"Hi " + "Mario" → "Hi Mario"'] },
      { title: 'Length & positions', lines: ['word.length → number of characters.', 'Positions start at 0.'] },
      { title: 'Slicing', lines: ['word.substring(start, howMany)', 'word.left(n): first n characters.', 'word.right(n): last n characters.'] },
      { title: 'Case', lines: ['word.upper → CAPITALS', 'word.lower → lower case'] }
    ],
    flash: [{ f: '"COMPUTER".length', b: '8' }, { f: '"COMPUTER".substring(0, 3)', b: 'COM' }, { f: '"COMPUTER".left(4)', b: 'COMP' }, { f: '"COMPUTER".right(3)', b: 'TER' },
      { f: 'First position number', b: '0' }, { f: 'Concatenation', b: 'Joining strings with +' }],
    gens: [...strB, strQ]
  };
  learn('cs-strings', [
    'Concatenation joins strings with +: "Hi " + "Mario" gives "Hi Mario".',
    'Each character has a position, starting from 0. word.length gives the number of characters. word.substring(start, howMany) takes howMany characters starting at position start. word.left(n) gives the first n characters and word.right(n) the last n.',
    'word.upper makes it all capitals and word.lower makes it all lower case. In Python, these look a little different (word[2:5], len(word), word.upper()), but the ideas are the same.'
  ], { q: 'What is output?', code: 'word = "PROCESSOR"\nprint(word.substring(3, 4))', steps: ['Positions: P0 R1 O2 C3 E4 S5 S6 O7 R8', 'Start at 3 (C), take 4 characters: C E S S'], a: 'CESS' },
  'substring(start, howMany) — the second number is HOW MANY characters, not where to stop.');

  /* ================= Files & records ================= */
  const fileB = bank('file', [
    Q(1, 'Why do programs store data in files?', 'So the data is kept after the program closes', ['So the program runs faster in RAM', 'So that variables don\'t need any names', 'So the CPU can skip the fetch stage'], 'Variables are lost when the program ends.'),
    Q(1, 'Which is the correct order for using a file?', 'Open, read/write, close', ['Read/write, open, close', 'Close, open, read/write', 'Open, close, read/write'], 'Always close it when you have finished.'),
    Q(2, 'Which line reads one line from an open file called myFile (OCR ERL)?', 'line = myFile.readLine()', ['line = myFile.writeLine()', 'line = open("myFile")', 'line = myFile.close()'], 'readLine() returns the next line.'),
    Q(2, 'Which line adds the text "Mario" to an open file called scores (OCR ERL)?', 'scores.writeLine("Mario")', ['scores.readLine("Mario")', 'print(scores, "Mario")', 'scores = "Mario"'], 'writeLine() writes a line to the file.'),
    Q(2, 'Why must a file be closed after use?', 'So the data is saved properly and other programs can use the file', ['So that the file is deleted from the disk afterwards', 'So that the contents of the file become a string', 'Closing is optional — it doesn\'t change anything'], 'An unclosed file may lose data.'),
    Q(3, 'What does this loop do?', 'Prints every line of the file until the end is reached', ['Prints only the first line of the file, then stops', 'Writes the word endOfFile into the file many times', 'Deletes the file as soon as it has been read'], 'endOfFile() is True once there are no more lines.', { code: 'myFile = open("names.txt")\nwhile NOT myFile.endOfFile()\n    print(myFile.readLine())\nendwhile\nmyFile.close()' })
  ]);
  const recB = bank('rec', [
    Q(1, 'What is a record?', 'A set of related data about one item, stored together', ['A single piece of data, such as a number', 'A list of values that are all the same type', 'A file that stores a program\'s code'], 'e.g. one student: name, age, form.'),
    Q(1, 'What is a field?', 'One piece of data within a record, e.g. a name or an age', ['A whole table of data with many records in it', 'A program that searches through a database', 'A list of all the records stored in a file'], 'Records are made of fields.'),
    Q(2, 'Why use a record instead of an array to store one student\'s details?', 'A record can hold fields of different data types together', ['A record is only able to hold integer values', 'Arrays can store values of several types at once', 'Records are always faster to search than arrays'], 'An array holds values of one type; a record groups different types.'),
    Q(3, 'A record stores a student\'s name, age and whether they have paid for a trip. Which data types fit best?', 'String, integer, Boolean', ['String, string, string', 'Integer, real, character', 'Boolean, integer, string'], 'Name → string, age → integer, paid → True/False.')
  ]);
  const files = {
    id: 'cs-files', title: 'Files & Records', grade: '4–6', spec: ['2.2.3'],
    blurb: 'Opening, reading, writing and closing files; records and fields.',
    videos: [V('DFxeKaRuFcU', 'The use of basic file handling', ids(fileB)), V('es-zBs43VAs', 'The use of records to store data', ids(recB))],
    cards: [
      { title: 'File handling (ERL)', lines: ['myFile = open("data.txt")', 'line = myFile.readLine()', 'myFile.writeLine("text")', 'myFile.close()', 'newFile("data.txt") creates a file.'] },
      { title: 'Why files?', lines: ['Data in variables is lost when the program ends.', 'Files keep it in secondary storage.'] },
      { title: 'Records & fields', lines: ['Record: all the data about one item.', 'Field: one item in a record.', 'Fields can be different data types.'] }
    ],
    flash: [{ f: 'File order', b: 'Open → read/write → close' }, { f: 'Read a line (ERL)', b: 'myFile.readLine()' }, { f: 'Write a line (ERL)', b: 'myFile.writeLine(...)' },
      { f: 'Record', b: 'Related data about one item' }, { f: 'Field', b: 'One piece of data in a record' }, { f: 'Why close a file?', b: 'To save it properly and free it for others' }],
    gens: [...fileB, ...recB]
  };
  learn('cs-files', [
    'Variables are lost when a program ends, so data that must be kept is saved in a file. You open the file, read from it or write to it, and then close it. In ERL: myFile = open("data.txt"), myFile.readLine(), myFile.writeLine("text"), myFile.close(). myFile.endOfFile() tells you when there is nothing left to read.',
    'A record groups related data about one item — for example one student\'s name, age and form. Each piece of data is a field, and fields can be different data types. Databases store data as tables of records.'
  ], { q: 'Write ERL to add the line "Mario,94" to scores.txt.', steps: ['Open the file.', 'Write the line.', 'Close the file.'], a: 'f = open("scores.txt") · f.writeLine("Mario,94") · f.close()' },
  'Always close the file — it\'s often worth a mark.', 'myFile = open("scores.txt")\nmyFile.writeLine("Mario,94")\nmyFile.close()');

  /* ================= SQL ================= */
  const sqlB = bank('sqlb', [
    Q(1, 'What does SELECT do in an SQL query?', 'Chooses which fields to show', ['Chooses which table to search', 'Sets the condition records must meet', 'Deletes records from a table'], 'SELECT Name, Age …'),
    Q(1, 'What does FROM do in an SQL query?', 'Says which table to search', ['Says which fields to show', 'Sets the condition records must meet', 'Sorts the results'], '… FROM Students …'),
    Q(1, 'What does WHERE do in an SQL query?', 'Sets the condition a record must meet to be returned', ['Says which table the data should come from', 'Says which fields should be shown in the results', 'Joins two tables of data together into one'], '… WHERE Age > 14'),
    Q(2, 'What does SELECT * mean?', 'Show every field', ['Show every table', 'Multiply the fields', 'Show only the first field'], '* is a wildcard for all fields.'),
    Q(3, 'Which query shows the names of all students in Red house?', 'SELECT Name FROM Students WHERE House = "Red"', ['SELECT Students FROM Name WHERE House = "Red"', 'SELECT Red FROM Students WHERE Name = House', 'SELECT * FROM Red WHERE Students = Name'], 'SELECT fields FROM table WHERE condition.')
  ]);
  const sqlTable = () => { const n = ri(5, 7), names = shuffle(NAMES).slice(0, n); return names.map(nm => ({ Name: nm, Age: ri(11, 16), House: pick(['Red', 'Blue', 'Green']), Score: ri(20, 95) })); };
  const pad = (s, w) => String(s).padEnd(w);
  const showT = (rows) => ['Students', pad('Name', 7) + pad('Age', 5) + pad('House', 7) + 'Score'].concat(rows.map(r => pad(r.Name, 7) + pad(r.Age, 5) + pad(r.House, 7) + r.Score)).join('\n');
  const sqlQ = { id: 'sql-run', level: 3, make() { let rows, cond, test, alt, alt2, res;
    do { rows = sqlTable(); const f = pick(['score', 'house', 'and']);
      if (f === 'score') { const n = pick([40, 50, 60, 70]); cond = `Score > ${n}`; test = r => r.Score > n; alt = r => r.Score < n; alt2 = r => r.Score >= n - 10; }
      else if (f === 'house') { const h = pick(['Red', 'Blue', 'Green']); cond = `House = "${h}"`; test = r => r.House === h; alt = r => r.House !== h; alt2 = r => r.House === h || r.Age > 14; }
      else { const a = pick([13, 14]), h = pick(['Red', 'Blue', 'Green']); cond = `Age >= ${a} AND House = "${h}"`; test = r => r.Age >= a && r.House === h; alt = r => r.Age >= a || r.House === h; alt2 = r => r.Age > a && r.House === h; }
      res = rows.filter(test); } while (!res.length || res.length === rows.length);
    const names = (f) => rows.filter(f).map(r => r.Name).join(', ') || '(nothing)';
    const code = `${showT(rows)}\n\nSELECT Name\nFROM Students\nWHERE ${cond}`;
    if (Math.random() < 0.35) return num('How many records does this query return?', res.length, [`Check each record against: ${cond}`, `Matches: ${res.map(r => r.Name).join(', ')}`, `${res.length} record${res.length > 1 ? 's' : ''}`], { code });
    return mc('Which names does this query return?', names(test), [names(alt), names(alt2), rows.map(r => r.Name).join(', '), res.slice(0, -1).map(r => r.Name).join(', ') || rows[0].Name, names(r => !test(r) && r.Age > 12), ...shuffle(rows.filter(r => !test(r))).slice(0, 3).map(r => r.Name), rows.slice(0, 2).map(r => r.Name).join(', ')],
      [`Go through every record and keep it only if: ${cond}`, `Matches: ${names(test)}`], { code, marks: 2 }); } };
  const sql = {
    id: 'cs-sql', title: 'SQL', grade: '4–7', spec: ['2.2.3'],
    blurb: 'Searching a database table with SELECT, FROM and WHERE.',
    videos: [V('X7aJuMJpQxM', 'The use of SQL to search for data', [...ids(sqlB), 'sql-run'])],
    cards: [
      { title: 'The pattern', lines: ['SELECT fields', 'FROM table', 'WHERE condition'] },
      { title: 'Examples', lines: ['SELECT Name FROM Students', 'SELECT * FROM Students WHERE Age > 14', 'SELECT Name, Score FROM Students WHERE House = "Red"'] },
      { title: 'Conditions', lines: ['=  !=  <  <=  >  >=', 'Join with AND / OR.', 'Text values go in quotes.'] }
    ],
    flash: [{ f: 'SELECT', b: 'Which fields to show' }, { f: 'FROM', b: 'Which table' }, { f: 'WHERE', b: 'The condition records must meet' }, { f: 'SELECT *', b: 'All fields' },
      { f: 'Query for names of students over 14', b: 'SELECT Name FROM Students WHERE Age > 14' }],
    gens: [...sqlB, sqlQ]
  };
  learn('cs-sql', [
    'SQL (Structured Query Language) searches databases. For GCSE you need three keywords: SELECT (which fields to show), FROM (which table), and WHERE (the condition each record must meet).',
    'SELECT * means every field. Conditions use =, !=, <, <=, > and >=, and can be joined with AND or OR. Text values go in quotation marks, like House = "Red".',
    'To answer a query question, go through the table one record at a time and keep only the records that match the WHERE condition. Then show only the fields in the SELECT.'
  ], { q: 'Write a query to show the Name and Score of everyone who scored 80 or more.', steps: ['Fields: Name, Score', 'Table: Students', 'Condition: Score >= 80'], a: 'SELECT Name, Score FROM Students WHERE Score >= 80' },
  'Read > and >= very carefully — a record with exactly that value is in or out depending on which one is used.');

  /* ================= Arrays ================= */
  const arrB = bank('arr', [
    Q(1, 'What is an array?', 'A data structure holding several values of the same type under one name', ['A single variable that is only able to hold one number at a time', 'A record that groups fields of several different data types', 'A loop that runs a fixed number of times through a list'], 'e.g. names = ["Ali", "Bea", "Cal"]'),
    Q(1, 'In OCR Exam Reference Language, what is the index of the FIRST item in an array?', '0', ['1', '−1', 'It depends on the array'], 'Arrays are zero-indexed.'),
    Q(2, 'An array is declared as array scores[10]. How many items can it hold?', '10', ['9', '11', 'Any number'], 'Indexes 0 to 9.'),
    Q(2, 'What does "static" mean for an array?', 'Its size is fixed when it is created', ['Its values can never be changed', 'It can only store strings', 'It grows automatically when needed'], 'GCSE arrays are fixed length.'),
    Q(3, 'Why is a 2D array useful for storing a class\'s marks in several tests?', 'It works like a table: one row per student, one column per test', ['It lets each mark be stored as a different data type', 'It automatically sorts the marks into order for you', 'It uses less memory than storing one single variable'], '2D arrays can act like a database table.')
  ]);
  const arrIdx = { id: 'arr-idx', level: 1, make() { const a = shuffle(NAMES).slice(0, ri(4, 6)), k = ri(1, a.length - 1);
    return mc('What is output?', a[k], [a[k - 1], a[k + 1] || a[0], a[a.length - 1] === a[k] ? a[0] : a[a.length - 1], `names[${k}]`], [`Indexes start at 0: ${a.map((x, i) => i + '=' + x).join(', ')}`, `names[${k}] = ${a[k]}`], { code: `names = [${a.map(x => '"' + x + '"').join(', ')}]\nprint(names[${k}])` }); } };
  const arrSum = { id: 'arr-sum', level: 2, make() { const a = Array.from({ length: ri(4, 6) }, () => ri(1, 20)), mode = pick(['sum', 'count']), lim = ri(6, 14);
    if (mode === 'sum') return num('What is output?', a.reduce((s, x) => s + x, 0), [`The loop goes through every index, 0 to ${a.length - 1}.`, `${a.join(' + ')} = ${a.reduce((s, x) => s + x, 0)}`], { code: `nums = [${a.join(', ')}]\ntotal = 0\nfor i = 0 to nums.length - 1\n    total = total + nums[i]\nnext i\nprint(total)` });
    const c = a.filter(x => x > lim).length;
    return num('What is output?', c, [`Count the items greater than ${lim}.`, `${a.filter(x => x > lim).join(', ') || 'none'} → ${c}`], { code: `nums = [${a.join(', ')}]\ncount = 0\nfor i = 0 to nums.length - 1\n    if nums[i] > ${lim} then\n        count = count + 1\n    endif\nnext i\nprint(count)` }); } };
  const arr2d = { id: 'arr-2d', level: 3, make() { const R = 3, C = 4, g = Array.from({ length: R }, () => Array.from({ length: C }, () => ri(1, 99))), r = ri(0, R - 1), c = ri(0, C - 1);
    return num(`The 2D array scores is shown below, one row per line. Using scores[row, column] with both counting from 0, what is scores[${r}, ${c}]?`, g[r][c],
      [`Row ${r} is: ${g[r].join(', ')}`, `Column ${c} of that row (counting from 0) is ${g[r][c]}.`], { code: g.map((row, i) => `row ${i}:  ${row.map(v => String(v).padStart(3)).join(' ')}`).join('\n'), marks: 2 }); } };
  const arrays = {
    id: 'cs-arrays', title: 'Arrays', grade: '4–7', spec: ['2.2.3'],
    blurb: '1D and 2D arrays, indexes from 0, and looping through arrays.',
    videos: [V('izvYtCaD9EE', 'The use of arrays', [...ids(arrB), 'arr-idx', 'arr-sum'])],
    cards: [
      { title: 'Arrays', lines: ['Many values of one type, one name.', 'Fixed size (static).', 'Index starts at 0.'] },
      { title: '1D array (ERL)', lines: ['array names[5]', 'names[0] = "Ali"', 'print(names[2])'] },
      { title: '2D array', lines: ['A table of rows and columns.', 'array grid[3, 4]', 'grid[row, column]'] },
      { title: 'Loop through an array', lines: ['for i = 0 to nums.length - 1', '    total = total + nums[i]', 'next i'] }
    ],
    flash: [{ f: 'First index', b: '0' }, { f: 'array x[8] holds…', b: '8 items (0 to 7)' }, { f: 'Static array', b: 'Fixed size' }, { f: '2D array is like…', b: 'A table (rows and columns)' },
      { f: 'Last index of nums', b: 'nums.length - 1' }],
    gens: [...arrB, arrIdx, arrSum, arr2d]
  };
  learn('cs-arrays', [
    'An array stores many values of the same type under one name, so you don\'t need a separate variable for each. GCSE arrays are static: their size is fixed when they are created. Indexes start at 0, so array names[5] has names[0] to names[4].',
    'A 2D array is like a table, with rows and columns: grid[row, column]. It can store data like a database table — one row per record, one column per field.',
    'Arrays work brilliantly with for loops: for i = 0 to nums.length - 1 visits every item. Arrays can also be passed into subprograms and returned from them.'
  ], { q: 'What is output?', code: 'temps = [12, 15, 9, 20]\nprint(temps[3] - temps[0])', steps: ['temps[3] = 20 (the 4th item)', 'temps[0] = 12', '20 − 12 = 8'], a: '8' },
  'The last index is length − 1, not length.');

  /* ================= Subprograms & random numbers ================= */
  const subB = bank('sub', [
    Q(1, 'What is a subprogram?', 'A named block of code that can be called from other parts of the program', ['A program that runs on a different computer across the network', 'The first line of every program, which sets up all the variables', 'A loop that is placed inside another loop to repeat it more'], 'Functions and procedures are both subprograms.'),
    Q(1, 'What is the difference between a function and a procedure?', 'A function returns a value; a procedure does not', ['A procedure returns a value; a function does not', 'Functions can only take one parameter', 'Procedures can only be used once'], 'e.g. function area(w, h) … return w * h'),
    Q(2, 'What is a parameter?', 'A value passed into a subprogram when it is called', ['The name given to a subprogram', 'The value that is printed at the end', 'A variable that can never be changed'], 'e.g. in area(4, 5), 4 and 5 are passed in.'),
    Q(2, 'What is a local variable?', 'A variable that only exists inside the subprogram where it is made', ['A variable that every part of the program can use', 'A variable that is never allowed to change its value', 'A variable that is stored in a file on the hard drive'], 'It is lost when the subprogram finishes.'),
    Q(2, 'What is a global variable?', 'A variable that can be used anywhere in the program', ['A variable that only exists inside one subprogram', 'A variable that is stored on the internet', 'A variable whose value is set by the user'], 'In ERL: global score = 0'),
    Q(2, 'Which is a benefit of using subprograms?', 'Code can be reused instead of written out again', ['Programs no longer need any variables', 'Programs will never contain any errors', 'The program no longer uses any memory'], 'Also: easier to test, read and maintain; can be shared between programmers.'),
    Q(3, 'Why are local variables usually better than global ones?', 'They can\'t be changed by accident in other parts of the program', ['They run faster, because they are stored in the cache', 'They keep their value after the whole program has ended', 'Every subprogram in the program can use them at once'], 'Fewer side effects = fewer bugs; they also free memory when done.')
  ]);
  const randB = bank('rand', [
    Q(1, 'Which numbers can random(1, 6) give in OCR Exam Reference Language?', '1, 2, 3, 4, 5 or 6', ['1, 2, 3, 4 or 5', '0, 1, 2, 3, 4 or 5', 'Any decimal from 1 to 6'], 'Both ends are included.'),
    Q(2, 'Which line simulates rolling a 20-sided dice?', 'roll = random(1, 20)', ['roll = random(0, 20)', 'roll = random(20)', 'roll = 20 MOD random'], 'Possible values 1 to 20 inclusive.'),
    Q(2, 'Which is a good use of random numbers?', 'Choosing where an enemy appears in a game', ['Storing a user\'s password safely', 'Adding up the items in a basket', 'Sorting a list of names into order'], 'Also: dice games, shuffling cards, quiz questions.')
  ]);
  const funcQ = { id: 'sub-func', level: 3, make() { const p = ri(2, 5), q = ri(1, 9), x = ri(2, 9), y = ri(1, 9), op = pick(['+', '-']); const ans = op === '+' ? x * p + y + q : x * p - y + q;
    return num('What is output?', ans, [`calc(${x}, ${y}): a = ${x}, b = ${y}.`, `result = ${x} * ${p} ${op} ${y} + ${q} = ${ans}`, 'The function returns it, and print shows it.'],
      { code: `function calc(a, b)\n    result = a * ${p} ${op} b + ${q}\n    return result\nendfunction\n\nprint(calc(${x}, ${y}))`, marks: 2 }); } };
  const subprog = {
    id: 'cs-subprog', title: 'Subprograms & Random Numbers', grade: '4–7', spec: ['2.2.3'],
    blurb: 'Functions, procedures, parameters, local and global variables, random().',
    videos: [V('rm19TvcXSvk', 'How to use sub programs', [...ids(subB), 'sub-func']), V('bni4XVtEJp4', 'Random number generation', ids(randB))],
    cards: [
      { title: 'Functions & procedures', lines: ['Both: named blocks of code you call.', 'Function: RETURNS a value.', 'Procedure: does a job, returns nothing.'] },
      { title: 'Parameters', lines: ['Values passed in when called.', 'area(4, 5) → w = 4, h = 5'] },
      { title: 'Local vs global', lines: ['Local: only inside its subprogram.', 'Global: usable anywhere (global x = 0).', 'Prefer local — fewer accidental changes.'] },
      { title: 'Random numbers', lines: ['random(1, 6) → 1 to 6, both included.', 'Games, dice, shuffling, simulations.'] }
    ],
    flash: [{ f: 'Function vs procedure', b: 'A function returns a value' }, { f: 'Parameter', b: 'A value passed into a subprogram' }, { f: 'Local variable', b: 'Only exists inside its subprogram' },
      { f: 'random(1, 10) can give…', b: 'Any whole number 1 to 10' }, { f: 'Benefit of subprograms', b: 'Reuse, easier testing and maintenance' }],
    gens: [...subB, ...randB, funcQ]
  };
  learn('cs-subprog', [
    'A subprogram is a named block of code you can call whenever you need it. A function does a job and returns a value; a procedure does a job but returns nothing. Values passed in are called parameters.',
    'Subprograms mean code is written once and reused, programs are easier to read and test, and a team can split the work. Variables made inside a subprogram are local — they only exist there. Global variables can be used anywhere, but they can be changed by accident, so local is usually better.',
    'random(1, 6) gives a random whole number from 1 to 6 — both ends included. It\'s used for dice, games, shuffling and simulations.'
  ], { q: 'What is output?', code: 'function area(w, h)\n    return w * h\nendfunction\n\nprint(area(3, 7) + 1)', steps: ['area(3, 7) returns 3 × 7 = 21', '21 + 1 = 22'], a: '22' },
  'In exam code, look for "return" — that\'s how you tell a function from a procedure.');

  register('c8', [progbasics, datatypes, strings, files, sql, arrays, subprog]);
})();
