/* Mario's Universe — Computer Science Regions 9–10: Producing robust programs (2.3), Boolean logic (2.4), Languages and the IDE (2.5). */
(function () {
  const { V, Q, bank, ids, register, ri, pick, shuffle, mc, num } = window.CSQ;
  const L = window.MU_LEARN = window.MU_LEARN || {};
  const learn = (id, read, example, watch, code) => { L[id] = { read, example, watch, code }; };

  /* ================= 2.3.1 Defensive design & maintainability ================= */
  const defB = bank('def', [
    Q(1, 'What is input validation?', 'Checking that input data is sensible and allowed before it is used', ['Checking that the data typed in is definitely true and correct', 'Encrypting the data before it is stored in a file or database', 'Testing the whole program once it has been completely finished'], 'Validation can\'t check data is CORRECT — only that it is reasonable.'),
    Q(1, 'What is authentication?', 'Confirming that a user is who they say they are', ['Checking that input is in the right range', 'Making code easier to read', 'Translating code into machine code'], 'e.g. username and password, fingerprint, two-factor codes.'),
    Q(1, 'What does a range check do?', 'Checks a value is between a lower and upper limit', ['Checks that something has been entered', 'Checks how many characters there are', 'Checks that the data matches a pattern'], 'e.g. age between 11 and 18.'),
    Q(1, 'What does a presence check do?', 'Checks that something has been entered', ['Checks a value is between two limits', 'Checks the data is a whole number', 'Checks the length of the data'], 'Stops required boxes being left empty.'),
    Q(2, 'Which validation check ensures a password has at least 8 characters?', 'Length check', ['Range check', 'Presence check', 'Type check'], 'It counts the characters.'),
    Q(2, 'Which validation check makes sure a postcode looks like "CR0 2AR"?', 'Format check', ['Range check', 'Length check', 'Presence check'], 'It checks the pattern of letters and numbers.'),
    Q(2, 'Which validation check stops someone typing "ten" when a number is needed?', 'Type check', ['Range check', 'Format check', 'Presence check'], 'It checks the data is the right data type.'),
    Q(2, 'What is "anticipating misuse"?', 'Planning for the ways users might break the program, on purpose or by accident', ['Assuming that every user will always enter correct and sensible data', 'Removing every input from the program so that nothing can go wrong', 'Testing the program only once, at the very end of the development'], 'e.g. dividing by zero, wrong data types, too many login attempts.'),
    Q(3, 'Why can\'t validation guarantee data is correct?', 'Data can be sensible but still wrong, e.g. typing 15 instead of 16 for an age', ['Validation only works on strings, and can\'t be used on numbers at all', 'Validation is always carried out after the data has already been saved', 'Validation can only check one input in each program that is written'], 'Validation checks data is reasonable, not true.'),
    Q(3, 'This code asks for a mark. What does it make sure of?', 'The mark entered is between 0 and 100', ['The mark entered is exactly 100', 'The user has entered a password', 'The mark is saved into a file'], ['The loop keeps asking while the mark is outside 0–100.', 'This is a range check.'], { code: 'mark = int(input("Enter mark"))\nwhile mark < 0 OR mark > 100\n    print("Must be 0 to 100")\n    mark = int(input("Enter mark"))\nendwhile' })
  ]);
  const mainB = bank('maint', [
    Q(1, 'Which makes code easier to maintain?', 'Comments explaining what each part does', ['Using single letters for every variable', 'Writing everything on one line', 'Removing all indentation'], 'Other programmers (and future you) can understand it.'),
    Q(1, 'What is indentation for?', 'Showing which lines belong inside a loop, IF or subprogram', ['Making the program run faster when it is translated', 'Hiding parts of the code from other programmers', 'Turning the code into machine code for the CPU'], 'It shows the structure clearly.'),
    Q(2, 'Which variable name follows good naming conventions?', 'totalScore', ['x', 'thing2', 'aaaa'], 'Names should describe what the variable holds.'),
    Q(2, 'Why do subprograms make code more maintainable?', 'Each part can be understood, tested and fixed on its own', ['They make every program much shorter to download', 'They stop the program from needing comments', 'They remove the need for any variables at all'], 'And changes only need making in one place.'),
    Q(3, 'Why is maintainability important?', 'Programs are updated and fixed for years, often by different programmers', ['Maintainable programs never contain any bugs or errors at all', 'The exam board refuses to mark any program without comments', 'It makes the program use much less RAM while it is running'], 'Readable code is quicker and cheaper to change.', { m: 1 })
  ]);
  const valQ = { id: 'def-range', level: 2, make() { const lo = ri(1, 30), hi = lo + ri(10, 60), ok = ri(lo, hi);
    const bad = shuffle([lo - ri(1, 9), hi + ri(1, 9), lo - 1, hi + 1, -ok]).filter(x => x < lo || x > hi);
    return mc(`A range check only accepts whole numbers from ${lo} to ${hi} inclusive. Which input is accepted?`, String(ok), bad.map(String), [`Accepted values: ${lo} ≤ value ≤ ${hi}.`, `${ok} is in that range. The others are below ${lo} or above ${hi}.`]); } };
  const defensive = {
    id: 'cs-defensive', title: 'Defensive Design & Maintainability', grade: '3–6', spec: ['2.3.1'],
    blurb: 'Anticipating misuse, authentication, validation, and readable code.',
    videos: [V('2IIF4Infdf4', 'Defensive design considerations 1', ids(defB)), V('8I0il6GQbTo', 'Defensive design considerations 2', [...ids(defB), 'def-range']), V('YwW_fBw1eCY', 'Maintainability', ids(mainB))],
    cards: [
      { title: 'Defensive design', lines: ['Anticipate misuse: wrong inputs, dividing by 0, hacking attempts.', 'Authentication: prove who the user is.', 'Validation: check input is sensible.'] },
      { title: 'Validation checks', lines: ['Range: between limits.', 'Type: right data type.', 'Presence: not empty.', 'Length: number of characters.', 'Format: right pattern (postcode, date).'] },
      { title: 'Maintainability', lines: ['Comments.', 'Indentation.', 'Meaningful variable names.', 'Subprograms.', 'Constants.'] }
    ],
    flash: [{ f: 'Validation', b: 'Checking input is sensible before using it' }, { f: 'Authentication', b: 'Confirming a user\'s identity' }, { f: 'Range check', b: 'Value between two limits' },
      { f: 'Presence check', b: 'Something has been entered' }, { f: 'Format check', b: 'Data matches a pattern' }, { f: 'Ways to improve maintainability', b: 'Comments, indentation, naming, subprograms' }],
    gens: [...defB, ...mainB, valQ]
  };
  learn('cs-defensive', [
    'Defensive design means expecting things to go wrong. Programmers anticipate misuse — typing the wrong kind of data, dividing by zero, guessing passwords — and design the program to cope.',
    'Authentication confirms a user is who they say they are, e.g. a username and password. Validation checks input before it is used: range check (between limits), type check (right data type), presence check (not empty), length check (number of characters), format check (right pattern, like a postcode).',
    'Maintainable code is easy for others to understand and change: use comments, indentation, sensible variable names, constants and subprograms.'
  ], { q: 'Write ERL that keeps asking for an age until it is between 11 and 18.', steps: ['Ask once.', 'While it is outside the range, show an error and ask again.'], a: 'A while loop with a range check' },
  'Validation ≠ verification. Validation checks data is sensible, not that it is true.',
  'age = int(input("Enter age"))\nwhile age < 11 OR age > 18\n    print("Age must be 11 to 18")\n    age = int(input("Enter age"))\nendwhile');

  /* ================= 2.3.2 Testing ================= */
  const testB = bank('test', [
    Q(1, 'Why are programs tested?', 'To find errors and check the program does what it should', ['To make the program run faster on old computers', 'To translate the program into machine code', 'To make the program\'s code shorter and neater'], 'Testing shows the program meets its requirements.'),
    Q(1, 'What is iterative testing?', 'Testing each part during development, then fixing and re-testing', ['Testing the whole program just once, at the very end', 'Testing by giving the program out to the customers', 'Testing only the buttons on the user interface'], 'Test → fix → test again, as you build.'),
    Q(1, 'What is final (terminal) testing?', 'Testing the whole program at the end, when it is finished', ['Testing each module while it is being written', 'Testing that happens before any code is written', 'Testing that only checks the spelling'], 'It checks everything works together.'),
    Q(2, 'What is normal test data?', 'Typical data that should be accepted', ['Data on the very edge of the valid range', 'Data of the right type that should be rejected', 'Data of the wrong type that should be rejected'], 'e.g. 14 for an age range of 11–18.'),
    Q(2, 'What is boundary test data?', 'Data on the very edge of what is allowed', ['Typical data in the middle of the range', 'Data of the wrong type', 'Data that is left blank'], 'e.g. 11 and 18 for a range of 11–18.'),
    Q(2, 'What is invalid test data?', 'Data of the correct type that should be rejected', ['Data of the wrong type that should be rejected', 'Typical data that should be accepted', 'Data on the edge of the allowed range'], 'e.g. 25 for an age range of 11–18.'),
    Q(2, 'What is erroneous test data?', 'Data of the wrong type that should be rejected', ['Data of the right type that should be rejected', 'Typical data that should be accepted', 'Data on the edge of the allowed range'], 'e.g. "fourteen" when a number is expected.'),
    Q(2, 'What is a test plan?', 'A table of tests: what is tested, the test data, and the expected result', ['A diagram showing how the program is decomposed into parts', 'A list of every variable used and its data type', 'The user manual that comes with the finished program'], 'After running, the actual result is filled in.'),
    Q(3, 'How do you make an algorithm more robust?', 'Add validation and handle unexpected inputs so it doesn\'t crash', ['Remove all the comments so that it runs faster', 'Use only global variables, so every part can see them', 'Test it using only normal data, never boundary data'], 'Robust = it copes with anything a user might do.')
  ]);
  const errB = bank('test-err', [
    Q(1, 'Which type of error stops a program from running?', 'Syntax error', ['Logic error', 'Boundary error', 'Normal error'], 'The translator can\'t understand the code.'),
    Q(2, 'A program runs, but the total it shows is always wrong. What type of error is this?', 'Logic error', ['Syntax error', 'Presence error', 'Translation error'], 'It runs, so it isn\'t syntax.'),
    Q(2, 'Which is an example of a syntax error?', 'Missing the closing bracket in print("Hi"', ['Using + instead of − in a calculation', 'Using < instead of <= in a condition', 'Starting a counter at 1 instead of 0'], 'Breaks the language rules.'),
    Q(3, 'Why are logic errors harder to find than syntax errors?', 'The program still runs, so the translator doesn\'t report them', ['They always crash the whole computer straight away', 'They only appear when the program is run on a phone', 'They are hidden inside the comments of the program'], 'You need testing and trace tables to spot them.')
  ]);
  const tdQ = { id: 'test-type', level: 2, make() { const lo = ri(1, 20), hi = lo + ri(20, 60), kind = pick(['Normal', 'Boundary', 'Invalid', 'Erroneous']); let v;
    if (kind === 'Normal') v = String(ri(lo + 2, hi - 2)); else if (kind === 'Boundary') v = String(pick([lo, hi])); else if (kind === 'Invalid') v = String(pick([lo - ri(5, 15), hi + ri(5, 30)])); else v = pick(['"ten"', '"abc"', '"twelve"', '"x7"']);
    return mc(`A program accepts whole numbers from ${lo} to ${hi} inclusive. What type of test data is ${v}?`, kind, ['Normal', 'Boundary', 'Invalid', 'Erroneous'],
      [`Normal: typical, accepted. Boundary: on the edge (${lo} or ${hi}).`, `Invalid: right type but outside the range. Erroneous: wrong data type.`, `${v} → ${kind}`]); } };
  const testing = {
    id: 'cs-testing', title: 'Testing & Test Data', grade: '3–6', spec: ['2.3.2'],
    blurb: 'Iterative and final testing, syntax and logic errors, and choosing test data.',
    videos: [V('IgOXjw76d0g', 'The purpose & types of testing', ids(testB)), V('upt_QTi0id8', 'How to identify syntax and logic errors', ids(errB)), V('FbnEBkN_Nko', 'Suitable test data', [...ids(testB), 'test-type']), V('pBz6YoFID0Y', 'Making algorithms more robust', [...ids(testB), 'test-type'])],
    cards: [
      { title: 'Why test?', lines: ['Find errors.', 'Check it meets the requirements.', 'Make it robust.'] },
      { title: 'When to test', lines: ['Iterative: during development, part by part.', 'Final / terminal: the whole program at the end.'] },
      { title: 'Test data', lines: ['Normal: typical, accepted.', 'Boundary: on the edge of valid.', 'Invalid: right type, should be rejected.', 'Erroneous: wrong type, should be rejected.'] },
      { title: 'Test plan', lines: ['Test number · Purpose · Test data', 'Expected result · Actual result'] }
    ],
    flash: [{ f: 'Iterative testing', b: 'Testing during development, part by part' }, { f: 'Final testing', b: 'Testing the whole program at the end' }, { f: 'Boundary data (1–10)', b: '1 or 10' },
      { f: 'Invalid data (1–10)', b: 'e.g. 25 (right type, out of range)' }, { f: 'Erroneous data', b: 'Wrong data type, e.g. "abc"' }, { f: 'Logic error', b: 'Runs but gives the wrong result' }],
    gens: [...testB, ...errB, tdQ]
  };
  learn('cs-testing', [
    'Testing finds errors and checks the program does what it should. Iterative testing happens during development: each module is tested, fixed and tested again. Final (terminal) testing checks the whole finished program at the end.',
    'Syntax errors break the rules of the language, so the program won\'t run. Logic errors let the program run but give the wrong result — harder to spot, so you need good testing.',
    'Choose test data of four types. For a range of 1–10: normal data is typical and accepted (5); boundary data is on the edge (1, 10); invalid data is the right type but should be rejected (25); erroneous data is the wrong type and should be rejected ("ten"). A test plan lists each test, its data, the expected result and the actual result.'
  ], { q: 'A form accepts ages 16 to 65. Give boundary test data.', steps: ['Boundary = on the very edge of valid.'], a: '16 and 65' },
  'Invalid = right TYPE, wrong VALUE. Erroneous = wrong TYPE.');

  register('c9', [defensive, testing]);

  /* ================= 2.4.1 Boolean logic ================= */
  const gateB = bank('gate', [
    Q(1, 'An AND gate outputs 1 when…', 'Both inputs are 1', ['At least one input is 1', 'Both inputs are 0', 'The input is 0'], 'A AND B'),
    Q(1, 'An OR gate outputs 1 when…', 'At least one input is 1', ['Both inputs are 1 only', 'Both inputs are 0', 'The inputs are different only'], 'A OR B'),
    Q(1, 'What does a NOT gate do?', 'Reverses its input: 1 becomes 0, 0 becomes 1', ['Outputs 1 only when both inputs are 1', 'Outputs 1 when at least one input is 1', 'Always outputs 0'], 'NOT has only one input.'),
    Q(1, 'Which gate is drawn as a triangle with a small circle at its point?', 'NOT', ['AND', 'OR', 'None of them'], 'The circle means "invert".'),
    Q(2, 'Which gate is drawn with a flat back and a round "D" shaped front?', 'AND', ['OR', 'NOT', 'XOR'], 'AND looks like a D.'),
    Q(2, 'Which gate is drawn with a curved back and a pointed front, like a shield?', 'OR', ['AND', 'NOT', 'NAND'], 'OR has a curved input side.'),
    Q(2, 'How many inputs does a NOT gate have?', '1', ['2', '3', '0'], 'It flips one value.'),
    Q(3, 'An alarm should sound (Q = 1) when the door is open (D = 1) AND the alarm is NOT switched off (S = 0). Which expression?', 'Q = D AND NOT S', ['Q = D OR NOT S', 'Q = NOT D AND S', 'Q = D AND S'], ['Door open: D. Alarm not switched off: NOT S.', 'Both needed: AND.'])
  ]);
  const EXPRS = ['A AND B', 'A OR B', 'NOT A', 'NOT (A AND B)', 'NOT (A OR B)', 'A AND NOT B', 'NOT A OR B', '(A AND B) OR C', '(A OR B) AND C', '(A AND B) OR NOT C', 'NOT (A OR B) AND C', 'A AND (B OR C)', 'NOT A AND NOT B', '(A OR NOT B) AND C'];
  const vars = (e) => ['A', 'B', 'C'].filter(v => new RegExp(`\\b${v}\\b`).test(e));
  const evalE = (e, env) => { const js = e.replace(/\bAND\b/g, '&&').replace(/\bOR\b/g, '||').replace(/\bNOT\b\s*/g, '!').replace(/\b([ABC])\b/g, (_, v) => env[v] ? 'true' : 'false'); return Function(`return (${js}) ? 1 : 0;`)(); };
  const logicEval = { id: 'logic-eval', level: 2, make() { const e = pick(EXPRS), vs = vars(e), env = {}; vs.forEach(v => { env[v] = ri(0, 1); });
    const ans = evalE(e, env);
    return num(`Q = ${e}. What is Q when ${vs.map(v => `${v} = ${env[v]}`).join(', ')}? (Answer 0 or 1)`, ans, [`Put the values in: ${e.replace(/\b([ABC])\b/g, (_, v) => env[v])}`, 'Work out brackets first, then NOT, then AND, then OR.', `Q = ${ans}`]); } };
  const logicOnes = { id: 'logic-ones', level: 3, make() { const e = pick(EXPRS.filter(x => vars(x).length >= 2)), vs = vars(e), n = vs.length; let c = 0;
    for (let i = 0; i < (1 << n); i++) { const env = {}; vs.forEach((v, j) => { env[v] = (i >> (n - 1 - j)) & 1; }); c += evalE(e, env); }
    return num(`In the full truth table for Q = ${e}, how many rows have Q = 1?`, c, [`${n} inputs → ${1 << n} rows.`, 'Work out Q for every combination of inputs.', `Q = 1 in ${c} row${c === 1 ? '' : 's'}.`], { marks: 2 }); } };
  const logicRows = { id: 'logic-rows', level: 1, make() { const n = ri(1, 4);
    return num(`A logic circuit has ${n} input${n > 1 ? 's' : ''}. How many rows (not counting the heading) does its truth table need?`, Math.pow(2, n), [`Each input can be 0 or 1.`, `Rows = 2^${n} = ${Math.pow(2, n)}`]); } };
  const logic = {
    id: 'cs-logic', title: 'Logic Gates & Truth Tables', grade: '2–7', spec: ['2.4.1'],
    blurb: 'AND, OR and NOT, truth tables, and combining gates.',
    videos: [V('jN9WtjyjXf4', 'Simple logic diagrams', [...ids(gateB), 'logic-eval']), V('U7dbx9fllLc', 'Truth tables', ['logic-rows', 'logic-eval', ...ids(gateB)]),
      V('M7h8XBjp0-s', 'Combining Boolean operators', ['logic-eval', ...ids(gateB)]), V('vPG5c-RJtog', 'Applying logical operators in truth tables', ['logic-ones', 'logic-eval'])],
    cards: [
      { title: 'AND', lines: ['Output 1 only if BOTH inputs are 1.', 'Symbol: flat back, round front (D shape).'] },
      { title: 'OR', lines: ['Output 1 if AT LEAST ONE input is 1.', 'Symbol: curved back, pointed front.'] },
      { title: 'NOT', lines: ['Flips the input: 1 → 0, 0 → 1.', 'Symbol: triangle with a small circle.'] },
      { title: 'Truth tables', lines: ['Every combination of inputs.', '2 inputs: 4 rows. 3 inputs: 8 rows.', 'Count in binary: 000, 001, 010…'] },
      { title: 'Combining gates', lines: ['Work out brackets first.', 'Add extra columns for middle steps.', 'e.g. Q = (A AND B) OR NOT C'] }
    ],
    flash: [{ f: 'AND outputs 1 when…', b: 'Both inputs are 1' }, { f: 'OR outputs 1 when…', b: 'At least one input is 1' }, { f: 'NOT 1 =', b: '0' }, { f: 'Rows for 3 inputs', b: '8' },
      { f: 'Triangle + circle symbol', b: 'NOT gate' }, { f: '1 AND 0 =', b: '0' }, { f: '1 OR 0 =', b: '1' }],
    gens: [...gateB, logicEval, logicOnes, logicRows]
  };
  learn('cs-logic', [
    'Logic gates take binary inputs (0 or 1) and give one output. AND outputs 1 only when both inputs are 1. OR outputs 1 when at least one input is 1. NOT has one input and flips it.',
    'A truth table lists every possible combination of inputs and the output for each. With 2 inputs there are 4 rows; with 3 inputs, 8 rows (2ⁿ). List the inputs by counting in binary: 00, 01, 10, 11.',
    'Gates can be combined, like Q = (A AND B) OR NOT C. Add extra columns to your truth table for the middle steps — work out A AND B, then NOT C, then the final OR.'
  ], { q: 'Complete the truth table for Q = A AND NOT B.', steps: ['A=0, B=0: NOT B = 1, 0 AND 1 = 0', 'A=0, B=1: 0', 'A=1, B=0: NOT B = 1, 1 AND 1 = 1', 'A=1, B=1: NOT B = 0, 1 AND 0 = 0'], a: 'Q = 0, 0, 1, 0' },
  'In the exam, OCR also accepts T/F for 1/0, and symbols like ∧ (AND), ∨ (OR), ¬ (NOT).', 'A  B | NOT B | Q\n0  0 |   1   | 0\n0  1 |   0   | 0\n1  0 |   1   | 1\n1  1 |   0   | 0');

  /* ================= 2.5.1 Languages & translators ================= */
  const langB = bank('lang', [
    Q(1, 'Which is a high-level language?', 'Python', ['Machine code', 'Assembly language', 'Binary'], 'High-level languages are close to English.'),
    Q(1, 'What is machine code?', 'Binary instructions the CPU can run directly', ['A language that reads like English', 'A program that translates source code', 'The comments written in a program'], 'It is the lowest-level language.'),
    Q(2, 'Which is an advantage of high-level languages?', 'Easier to read, write and debug', ['The CPU can run them directly without translating', 'They give direct control of the hardware and memory', 'They always produce the fastest possible programs'], 'One line can do the work of many machine code instructions.'),
    Q(2, 'Which is an advantage of low-level languages?', 'Direct control of hardware, and fast, efficient code', ['Very easy for beginners to read and learn', 'The same code runs on any type of CPU at all', 'No knowledge of the CPU is needed to write it'], 'Used for things like device drivers and embedded systems.'),
    Q(2, 'Why does a high-level program need a translator?', 'The CPU can only run machine code', ['High-level code contains too many comments', 'To make the code shorter for the programmer', 'To check the program is spelled in English'], 'Translators turn source code into machine code.')
  ]);
  const transB = bank('trans', [
    Q(1, 'What does a translator do?', 'Converts source code into machine code', ['Converts English into another spoken language', 'Removes errors from a program automatically', 'Compresses a program so it is smaller'], 'Compilers and interpreters are translators.'),
    Q(1, 'How does a compiler translate code?', 'All at once, into a separate executable file', ['One line at a time, running each line as it goes', 'Only the lines that have errors in them', 'Into a high-level language for humans'], 'The executable can then be run without the compiler.'),
    Q(1, 'How does an interpreter translate code?', 'One line at a time, running each line straight away', ['All at once, into an executable file', 'Only after the program has been sold', 'By turning the code into a flowchart'], 'It stops when it reaches an error.'),
    Q(2, 'Which is an advantage of a compiler?', 'The compiled program runs fast and doesn\'t need the translator', ['It stops at the exact line where each error happens', 'You can test a program before it has been finished', 'You can see the effect of each change straight away'], 'Also: the source code stays hidden from users.'),
    Q(2, 'Which is an advantage of an interpreter?', 'It stops at the line with the error, which helps debugging', ['It makes a fast executable file that can be shared', 'Users are never able to see any of the source code', 'The finished program runs faster every single time'], 'Great while developing a program.'),
    Q(2, 'Which is a disadvantage of an interpreter?', 'The code is translated every time it runs, so it is slower', ['It creates an executable that hides the code', 'All errors are only reported at the end', 'It can\'t run any code until everything is fixed'], 'The user also needs the interpreter installed.'),
    Q(3, 'A company wants to sell its game without customers seeing the source code. Which translator?', 'A compiler — it makes an executable, so the source code isn\'t shared', ['An interpreter — it hides the code from customers line by line', 'An interpreter — customers need the source code to play it', 'A compiler — because it always stops at the very first error'], 'The executable runs without the source code.'),
    Q(3, 'A student is writing and testing a program bit by bit. Which translator helps most, and why?', 'An interpreter — it runs straight away and stops at the error line', ['A compiler — it creates an executable file to share with others', 'A compiler — it hides all of the source code from the student', 'An interpreter — it makes the fastest possible finished program'], 'Quick feedback while developing.')
  ]);
  const languages = {
    id: 'cs-languages', title: 'Languages & Translators', grade: '3–6', spec: ['2.5.1'],
    blurb: 'High- and low-level languages, compilers and interpreters.',
    videos: [V('4qNj8zIQzWw', 'Characteristics and purpose of different languages', ids(langB)), V('BYFXtpIUPpY', 'The purpose of translators', ids(transB)), V('-uaeVcs2XFs', 'Compilers & interpreters', ids(transB))],
    cards: [
      { title: 'High-level', lines: ['Python, Java, C#.', '+ Easy to read, write and debug.', '+ Works on different CPUs.', '− Must be translated.'] },
      { title: 'Low-level', lines: ['Machine code (binary), assembly.', '+ Direct control of hardware, efficient.', '− Hard to write; tied to one type of CPU.'] },
      { title: 'Compiler', lines: ['Translates the whole program at once.', 'Makes an executable file.', '+ Runs fast, no translator needed, code hidden.', '− Errors reported at the end; recompile after changes.'] },
      { title: 'Interpreter', lines: ['Translates and runs line by line.', '+ Stops at the error line — easy debugging.', '− Slower; translated every run; needs the interpreter.'] }
    ],
    flash: [{ f: 'Example of high-level', b: 'Python' }, { f: 'Machine code', b: 'Binary instructions the CPU runs directly' }, { f: 'Translator', b: 'Converts source code into machine code' },
      { f: 'Compiler', b: 'Translates all at once into an executable' }, { f: 'Interpreter', b: 'Translates and runs one line at a time' }, { f: 'Best for debugging', b: 'Interpreter' }],
    gens: [...langB, ...transB]
  };
  learn('cs-languages', [
    'High-level languages like Python are close to English, so they are easier to read, write and debug, and the same code can run on different CPUs. Low-level languages — machine code (binary) and assembly — are close to what the CPU understands, giving direct control of hardware and efficient code, but they are hard to write.',
    'The CPU only runs machine code, so high-level code must be translated. A compiler translates the whole program at once into an executable file: it runs fast, doesn\'t need the compiler to run, and hides the source code — but errors are only reported after compiling the whole thing.',
    'An interpreter translates and runs the code one line at a time, stopping at the first error. That makes debugging easier, but the program runs more slowly, is translated every time, and the user needs the interpreter.'
  ], { q: 'Give one reason to use an interpreter while developing a program.', steps: ['It runs code straight away, line by line.', 'It stops exactly at the line with the error.'], a: 'Errors are easy to find — it stops at the line' },
  'Compiler = whole program, executable. Interpreter = line by line, no executable.');

  /* ================= 2.5.2 The IDE ================= */
  const ideB = bank('ide', [
    Q(1, 'What is an IDE?', 'Software with tools that help programmers write, test and debug code', ['A high-level programming language used for writing apps', 'The hardware that a finished program is run on', 'A list of all the errors that are found in a program'], 'Integrated Development Environment, e.g. IDLE, Visual Studio Code.'),
    Q(1, 'Which editor feature colours keywords, strings and comments differently?', 'Syntax highlighting', ['Breakpoints', 'Run-time environment', 'Error diagnostics'], 'It makes code easier to read and spot mistakes.'),
    Q(2, 'What do error diagnostics do?', 'Show where errors are and explain what is wrong', ['Run the program one line at a time', 'Colour the keywords in the source code', 'Turn the code into an executable file'], 'e.g. "SyntaxError on line 12".'),
    Q(2, 'What is a breakpoint?', 'A point where the program pauses so the programmer can check variables', ['A line of code that always causes an error when it is run', 'The very last line of the program, where everything ends', 'A comment that the translator skips over and ignores'], 'Used with stepping to find logic errors.'),
    Q(2, 'What does the run-time environment let a programmer do?', 'Run the program inside the IDE and see its output', ['Share the program with others on the internet', 'Write the program directly in machine code', 'Remove all of the errors in the code automatically'], 'Often with stepping, breakpoints and variable watches.'),
    Q(2, 'Which editor feature suggests the rest of a word as you type?', 'Auto-complete', ['Breakpoint', 'Compiler', 'Stepping'], 'Saves time and avoids spelling mistakes.'),
    Q(3, 'A program runs but gives the wrong total. Which IDE tools help most?', 'Breakpoints and stepping, watching the variables', ['Syntax highlighting and auto-complete', 'The compiler\'s executable file on its own', 'Pretty printing and automatic indentation'], 'Logic errors are found by watching values change.'),
    Q(3, 'Why do IDEs include a translator?', 'So code can be compiled or interpreted and run without leaving the IDE', ['So that the code can be translated into French or Spanish', 'So that the IDE is able to write the whole program by itself', 'So that syntax highlighting can colour in the keywords'], 'Everything in one place — that\'s the "integrated" bit.')
  ]);
  const ide = {
    id: 'cs-ide', title: 'The IDE', grade: '2–5', spec: ['2.5.2'],
    blurb: 'Editors, error diagnostics, run-time environments and translators.',
    videos: [V('QPMrXhx784Y', 'IDE', ids(ideB))],
    cards: [
      { title: 'IDE', lines: ['Integrated Development Environment.', 'All the tools for writing code in one place.'] },
      { title: 'Editor', lines: ['Syntax highlighting.', 'Auto-indent and auto-complete.', 'Line numbers.'] },
      { title: 'Error diagnostics', lines: ['Highlight errors.', 'Explain them, with line numbers.'] },
      { title: 'Run-time environment', lines: ['Run the program and see output.', 'Breakpoints, stepping, variable watch.'] },
      { title: 'Translator', lines: ['Built-in compiler or interpreter.'] }
    ],
    flash: [{ f: 'IDE stands for…', b: 'Integrated Development Environment' }, { f: 'Syntax highlighting', b: 'Colours parts of the code' }, { f: 'Breakpoint', b: 'Pauses the program to inspect variables' },
      { f: 'Error diagnostics', b: 'Shows where errors are and why' }, { f: 'Run-time environment', b: 'Runs the program inside the IDE' }],
    gens: ideB
  };
  learn('cs-ide', [
    'An IDE (Integrated Development Environment) puts all the tools for programming in one place. Examples: IDLE, Visual Studio Code, PyCharm.',
    'The editor helps you write code: syntax highlighting, automatic indentation, auto-complete and line numbers. Error diagnostics show where errors are and explain what is wrong.',
    'The run-time environment runs the program inside the IDE, with tools like breakpoints (pause here), stepping (run one line at a time) and variable watches — great for finding logic errors. The IDE also includes a translator (compiler or interpreter).'
  ], { q: 'Name an IDE tool for finding a logic error, and say how it helps.', steps: ['Logic errors don\'t stop the program, so you need to watch it run.'], a: 'Breakpoints/stepping — pause and check variable values line by line' },
  'Say how each tool HELPS the programmer — that\'s where the marks are.');

  register('c10', [logic, languages, ide]);
})();
