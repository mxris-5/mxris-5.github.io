/* Mario's Universe — Computer Science Region 7: Algorithms (2.1.1 computational thinking, 2.1.2 designing algorithms, 2.1.3 searching and sorting).
   Code is written in OCR Exam Reference Language (ERL). Every "what is output" question is re-run by tests/erl.js. */
(function () {
  const { V, Q, bank, ids, register, ri, pick, shuffle, mc, num } = window.CSQ;
  const L = window.MU_LEARN = window.MU_LEARN || {};
  const learn = (id, read, example, watch, code) => { L[id] = { read, example, watch, code }; };
  const distinct = (n, lo, hi) => { const s = new Set(); while (s.size < n) s.add(ri(lo, hi)); return [...s]; };
  const list = (a) => a.join(', ');

  /* ================= 2.1.1 Computational thinking ================= */
  const absB = bank('ct-abs', [
    Q(1, 'What is abstraction?', 'Removing unnecessary detail to focus on what is important', ['Breaking a problem down into smaller, simpler problems', 'Writing a solution as a set of step-by-step instructions', 'Testing a program to make sure that it works correctly'], 'e.g. the London Underground map leaves out real distances and streets.'),
    Q(2, 'A map of the London Underground shows stations and lines but not streets or real distances. This is an example of…', 'Abstraction', ['Decomposition', 'Algorithmic thinking', 'Iteration'], 'Detail that isn\'t needed to plan a journey has been removed.'),
    Q(2, 'A computer chess game stores where each piece is, but not what the pieces are made of. Why?', 'Abstraction — only details needed to play the game are kept', ['Decomposition — the board is split into 64 squares', 'Algorithmic thinking — the rules are followed step by step', 'Abstraction — it makes the pieces look more realistic'], 'The material of a piece doesn\'t affect the game.'),
    Q(3, 'Which detail would you REMOVE (abstract away) when modelling a school timetable?', 'The colour of each classroom door', ['Which teacher takes each lesson', 'The time each lesson starts', 'Which room each lesson is in'], 'Only keep what affects the problem being solved.')
  ]);
  const decB = bank('ct-dec', [
    Q(1, 'What is decomposition?', 'Breaking a problem down into smaller, more manageable parts', ['Removing details that are not needed to solve the problem', 'Writing out a solution as a sequence of ordered steps', 'Finding and fixing the errors in a finished program'], 'Each small part is easier to solve, and parts can be shared out.'),
    Q(2, 'Which is a benefit of decomposition?', 'Different people can work on different parts at the same time', ['The finished program no longer needs to be tested at all', 'It removes the need for any variables in the program', 'The finished program will always run much faster'], 'Parts can also be tested separately and reused.'),
    Q(2, 'Making a game is split into: graphics, controls, scoring and sound. This is…', 'Decomposition', ['Abstraction', 'Validation', 'Casting'], 'Breaking one big problem into smaller ones.'),
    Q(3, 'Why does decomposition make a large program easier to test?', 'Each smaller part can be tested on its own before being combined', ['Small parts of a program can never contain any errors', 'Testing isn\'t needed at all once a problem is decomposed', 'Decomposed programs can only ever contain logic errors'], 'Errors are easier to locate in a small module.')
  ]);
  const algB = bank('ct-alg', [
    Q(1, 'What is algorithmic thinking?', 'Working out the steps, in the right order, to solve a problem', ['Removing details that are not needed for a problem', 'Breaking a problem into smaller sub-problems', 'Choosing which data type to use for a variable'], 'An algorithm is a sequence of steps that solves a problem.'),
    Q(1, 'What is an algorithm?', 'A sequence of steps that can be followed to solve a problem', ['A programming language that OCR uses in its exams', 'A piece of hardware that processes all instructions', 'A type of error that stops a program from running'], 'Algorithms can be written as pseudocode, flowcharts or code.'),
    Q(2, 'Which three techniques make up computational thinking (OCR)?', 'Abstraction, decomposition, algorithmic thinking', ['Sequence, selection and iteration', 'Input, process and output', 'Syntax, logic and run-time errors'], 'These help you define and solve problems.'),
    Q(3, 'A student writes the exact steps to make a cup of tea, in order. Which technique is this mainly?', 'Algorithmic thinking', ['Abstraction', 'Decomposition', 'Validation'], 'Getting the steps and their order right.')
  ]);
  const compthink = {
    id: 'cs-compthink', title: 'Computational Thinking', grade: '2–4', spec: ['2.1.1'],
    blurb: 'Abstraction, decomposition and algorithmic thinking.',
    videos: [V('wLJ1n47sGRI', 'Abstraction', ids(absB)), V('zcLlXCzb4IQ', 'Decomposition', ids(decB)), V('5EsSYVP_eMU', 'Algorithmic thinking', ids(algB))],
    cards: [
      { title: 'Abstraction', lines: ['Remove unnecessary detail.', 'Focus on what matters.', 'e.g. the Tube map.'] },
      { title: 'Decomposition', lines: ['Break a big problem into smaller parts.', 'Easier to solve, test and share out.'] },
      { title: 'Algorithmic thinking', lines: ['Work out the steps, in order.', 'An algorithm = a sequence of steps to solve a problem.'] }
    ],
    flash: [{ f: 'Abstraction', b: 'Removing unnecessary detail' }, { f: 'Decomposition', b: 'Breaking a problem into smaller parts' }, { f: 'Algorithmic thinking', b: 'Working out the steps to solve a problem' },
      { f: 'Example of abstraction', b: 'A map leaving out unneeded detail' }, { f: 'Benefit of decomposition', b: 'Parts can be worked on and tested separately' }],
    gens: [...absB, ...decB, ...algB]
  };
  learn('cs-compthink', [
    'Computational thinking is how computer scientists tackle problems. OCR names three parts.',
    'Abstraction means removing unnecessary detail so you can focus on what matters. The London Underground map leaves out streets and real distances because you don\'t need them to plan a journey.',
    'Decomposition means breaking a big problem into smaller, more manageable parts. Each part is easier to solve and test, and different people can work on different parts. Algorithmic thinking means working out the exact steps, in the right order, to solve the problem.'
  ], { q: 'A sat-nav plans a route. Give one example of abstraction.', steps: ['What does the route planner NOT need?', 'Buildings, trees and shop names can be left out.'], a: 'It ignores buildings and scenery — only roads, junctions and speed limits matter' },
  'Abstraction = REMOVING detail. Decomposition = BREAKING DOWN. Don\'t swap them.');

  /* ================= 2.1.2 Designing algorithms ================= */
  const ipoB = bank('des-ipo', [
    Q(1, 'In IPO, what does the P stand for?', 'Process', ['Program', 'Print', 'Protocol'], 'Input → Process → Output.'),
    Q(2, 'A program asks for the length and width of a room and displays its area. What is the PROCESS?', 'Multiply the length by the width', ['Enter the length and the width', 'Display the area on screen', 'The room itself'], 'Inputs: length, width. Process: length × width. Output: area.'),
    Q(2, 'A program reads a temperature in °C and shows it in °F. What is the OUTPUT?', 'The temperature in °F', ['The temperature in °C', 'Multiplying by 1.8 and adding 32', 'The thermometer'], 'Output = what the program gives back.'),
    Q(3, 'A ticket machine takes the number of adult and child tickets and shows the total cost. Which is an INPUT?', 'The number of child tickets', ['The total cost', 'Adding up the prices', 'Printing the tickets'], 'Inputs are the data that goes in.')
  ]);
  const structB = bank('des-struct', [
    Q(1, 'What does a structure diagram show?', 'How a problem is broken down into smaller sub-tasks', ['The order data moves through the CPU\'s registers', 'How computers are connected together in a network', 'The binary code that is used for each character'], 'It is decomposition drawn as a tree.'),
    Q(2, 'In a structure diagram, what goes at the top?', 'The whole problem (the main task)', ['The smallest, simplest sub-task', 'The first line of code', 'The output of the program'], 'Each level below splits the task into smaller parts.'),
    Q(3, 'Why are structure diagrams useful?', 'They show the modules needed, so work can be planned and shared out', ['They show exactly which lines of the code contain errors', 'They replace the need to write any program code at all', 'They make the finished program run faster when it is used'], 'Each box can become its own subprogram.', { m: 1 })
  ]);
  const flowB = bank('des-flow', [
    Q(1, 'In a flowchart, what shape is used for a decision?', 'Diamond', ['Rectangle', 'Parallelogram', 'Rounded rectangle'], 'A decision has a Yes and a No path.'),
    Q(1, 'In a flowchart, what shape is used for input or output?', 'Parallelogram', ['Diamond', 'Rectangle', 'Circle'], 'e.g. "INPUT age" or "OUTPUT total".'),
    Q(1, 'In a flowchart, what shape is used for a process?', 'Rectangle', ['Diamond', 'Parallelogram', 'Oval'], 'e.g. "total = total + price".'),
    Q(2, 'In a flowchart, what does a rounded rectangle (terminal) show?', 'Start or end', ['A decision', 'A calculation', 'An input'], 'Every flowchart has a Start and an End.'),
    Q(2, 'In a flowchart, what shape is used for a subroutine (a call to another procedure)?', 'A rectangle with double lines on each side', ['A diamond with a Yes and a No path', 'A parallelogram leaning to the right', 'A circle with an arrow going into it'], 'It shows that a separate subprogram is run.'),
    Q(2, 'What is pseudocode?', 'A way of writing an algorithm in structured English that is like code', ['A programming language that computers can run directly', 'A diagram made of boxes and arrows showing the steps', 'Machine code that has been written out in hexadecimal'], 'It doesn\'t have to follow strict syntax rules.'),
    Q(2, 'What is output by this code?', '15', ['5', '10', '510'], ['x = 5, y = 10.', 'x + y = 15.'], { code: 'x = 5\ny = 10\nprint(x + y)', run: true }),
    Q(2, 'What is output by this code when age is 14?', 'Child', ['Adult', 'Nothing is output', 'Child Adult'], ['14 is not >= 18, so the else branch runs.'], { code: 'age = 14\nif age >= 18 then\n    print("Adult")\nelse\n    print("Child")\nendif', run: true }),
    Q(3, 'How many times does "Hi" get printed?', '5', ['4', '6', '1'], ['ERL for loops include BOTH ends.', '1, 2, 3, 4, 5 → 5 times.'], { code: 'for i = 1 to 5\n    print("Hi")\nnext i', count: 'Hi' })
  ]);
  const loopCount = { id: 'des-loop', level: 2, make() { const a = ri(0, 5), b = ri(a + 2, a + 12);
    return num('How many times will the loop body run?', b - a + 1, [`In OCR Exam Reference Language, "for i = ${a} to ${b}" includes both ${a} and ${b}.`, `${b} − ${a} + 1 = ${b - a + 1}`], { code: `for i = ${a} to ${b}\n    print(i)\nnext i` }); } };
  const design = {
    id: 'cs-design', title: 'Designing Algorithms', grade: '2–5', spec: ['2.1.2'],
    blurb: 'Inputs, processes and outputs, structure diagrams, flowcharts and pseudocode.',
    videos: [V('SIOleZLPMb4', 'Inputs, processes and outputs', ids(ipoB)), V('F6f6W7S9Y6k', 'Structure diagrams', ids(structB)), V('MFojJssyKLw', 'Pseudocode and diagrams', [...ids(flowB), 'des-loop'])],
    cards: [
      { title: 'Input, process, output', lines: ['Input: data going in.', 'Process: what is done to it.', 'Output: the result.'] },
      { title: 'Structure diagram', lines: ['The main problem at the top.', 'Broken into smaller sub-tasks below.'] },
      { title: 'Flowchart shapes', lines: ['Rounded rectangle: start / end.', 'Parallelogram: input / output.', 'Rectangle: process.', 'Diamond: decision (yes/no).', 'Double-sided box: subroutine.'] },
      { title: 'Pseudocode & ERL', lines: ['Structured English, like code.', 'OCR exams use Exam Reference Language.', 'for i = 1 to 5 runs FIVE times.'] }
    ],
    flash: [{ f: 'Decision shape', b: 'Diamond' }, { f: 'Input/output shape', b: 'Parallelogram' }, { f: 'Process shape', b: 'Rectangle' }, { f: 'Start/end shape', b: 'Rounded rectangle' },
      { f: 'Structure diagram shows…', b: 'A problem broken into sub-tasks' }, { f: 'for i = 0 to 3 runs…', b: '4 times' }],
    gens: [...ipoB, ...structB, ...flowB, loopCount]
  };
  learn('cs-design', [
    'Before coding, identify the inputs (data going in), the processes (what is done to the data) and the outputs (the results). A structure diagram shows a problem broken down into smaller sub-tasks, with the main task at the top.',
    'Algorithms can be written as flowcharts or pseudocode. Flowchart shapes: rounded rectangle for start/end, parallelogram for input/output, rectangle for a process, diamond for a decision, and a box with double sides for a subroutine.',
    'OCR exams use Exam Reference Language (ERL), which looks like simple code. Important: a loop written "for i = 1 to 5" runs five times — it includes both the first and last values. (In Python, range(1, 5) would only run four times.)'
  ], { q: 'What does this output?', code: 'total = 0\nfor i = 1 to 3\n    total = total + i\nnext i\nprint(total)', steps: ['i = 1: total = 1', 'i = 2: total = 3', 'i = 3: total = 6'], a: '6' },
  'Read loop limits carefully — ERL includes the end value.');

  /* ================= Errors & trace tables ================= */
  const errB = bank('err', [
    Q(1, 'What is a syntax error?', 'Code that breaks the rules of the language, so it won\'t run', ['Code that runs, but gives the wrong result at the end', 'An error caused by the user typing in letters by mistake', 'A hardware fault inside the CPU that stops the program'], 'e.g. a spelling mistake in a keyword, or a missing bracket.'),
    Q(1, 'What is a logic error?', 'The program runs but doesn\'t do what was intended', ['The program won\'t run because a rule is broken', 'The computer has run out of memory', 'A word is spelled wrong in a keyword'], 'e.g. using < instead of <=, or + instead of *.'),
    Q(2, 'Which line contains a SYNTAX error?', 'prnt(total)', ['total = 0', 'total = total + 5', 'for i = 1 to 3'], ['"print" is spelled wrong, so the language doesn\'t recognise it.'], { code: 'total = 0\nfor i = 1 to 3\n    total = total + 5\nnext i\nprnt(total)' }),
    Q(2, 'This code should print the average of two numbers, but prints the wrong answer. What type of error, and why?', 'Logic error — it should be (a + b) / 2', ['Syntax error — print is spelled wrongly', 'Logic error — it should be a + b * 2', 'Syntax error — b is not a valid name'], ['Division happens before addition, so it works out a + (b / 2).', 'Brackets fix it: (a + b) / 2.'], { code: 'a = 10\nb = 20\nprint(a + b / 2)' }),
    Q(3, 'This should print the numbers 1 to 10, but only prints 1 to 9. What is the fix?', 'Change < to <=', ['Change x = 1 to x = 0', 'Change x + 1 to x + 2', 'Change while to if'], ['When x is 10, 10 < 10 is false, so 10 is never printed.', 'x <= 10 includes 10.'], { code: 'x = 1\nwhile x < 10\n    print(x)\n    x = x + 1\nendwhile' }),
    Q(3, 'This loop never ends. Why?', 'x is never changed inside the loop', ['The loop should use for, not while', 'print cannot be used inside a loop', 'x should start at 10, not 0'], ['The condition x < 10 is always true because x stays 0.', 'Add x = x + 1 inside the loop.'], { code: 'x = 0\nwhile x < 10\n    print(x)\nendwhile' })
  ]);
  const traceB = bank('trace', [
    Q(1, 'What is a trace table used for?', 'Following an algorithm step by step to record the values of variables', ['Drawing how the computers in a network are connected', 'Listing the hardware components inside a computer', 'Storing the results of a search on a database table'], 'Useful for finding logic errors and working out outputs.'),
    Q(2, 'In a trace table, what does each column usually show?', 'A variable (or the output)', ['A line of code', 'A different program', 'A data type'], 'Each row shows the values after a step.')
  ]);
  const tSum = { id: 'trace-sum', level: 2, make() { const a = ri(1, 4), b = ri(a + 2, a + 5), k = ri(1, 3); let t = 0; for (let i = a; i <= b; i++) t += i * k;
    return num('Complete a trace table in your head. What is output?', t, [`i goes ${a} to ${b} (both included).`, `Each time, add i${k > 1 ? ' × ' + k : ''}: ${Array.from({ length: b - a + 1 }, (_, j) => (a + j) * k).join(' + ')} = ${t}`], { code: `total = 0\nfor i = ${a} to ${b}\n    total = total + i${k > 1 ? ' * ' + k : ''}\nnext i\nprint(total)` }); } };
  const tWhile = { id: 'trace-while', level: 2, make() { const x0 = ri(1, 6), lim = ri(20, 120), f = pick([2, 3]); let x = x0, steps = [x0]; while (x < lim) { x *= f; steps.push(x); }
    return num('What is output?', x, [`x starts at ${x0}. Keep multiplying by ${f} while x < ${lim}.`, `${steps.join(' → ')}`, `${x} is not < ${lim}, so the loop stops.`], { code: `x = ${x0}\nwhile x < ${lim}\n    x = x * ${f}\nendwhile\nprint(x)` }); } };
  const tCount = { id: 'trace-count', level: 3, make() { const n = ri(10, 30), m = ri(3, 7); const hits = []; for (let i = 1; i <= n; i++) if (i % m === 0) hits.push(i);
    return num('What is output?', hits.length, [`i MOD ${m} == 0 means i divides exactly by ${m}.`, `From 1 to ${n}: ${hits.join(', ')}`, `That is ${hits.length} number${hits.length === 1 ? '' : 's'}.`], { code: `count = 0\nfor i = 1 to ${n}\n    if i MOD ${m} == 0 then\n        count = count + 1\n    endif\nnext i\nprint(count)`, marks: 2 }); } };
  const tDo = { id: 'trace-do', level: 3, make() { const a = ri(20, 60), k = ri(3, 9); let n = a; const st = [a]; do { n -= k; st.push(n); } while (!(n < k));
    return num('What is output?', n, [`A do … until loop always runs at least once.`, `${st.join(' → ')}`, `${n} < ${k}, so the loop stops.`], { code: `n = ${a}\ndo\n    n = n - ${k}\nuntil n < ${k}\nprint(n)`, marks: 2 }); } };
  const tSwap = { id: 'trace-swap', level: 3, make() { const a = ri(2, 9); let b = ri(2, 9); if (b === a) b = a + 1; const wrong = Math.random() < 0.5;
    const code = wrong ? `a = ${a}\nb = ${b}\na = b\nb = a\nprint(a * 10 + b)` : `a = ${a}\nb = ${b}\ntemp = a\na = b\nb = temp\nprint(a * 10 + b)`;
    const ans = wrong ? b * 10 + b : b * 10 + a;
    return num('What is output?', ans, wrong ? [`a = b makes a = ${b}.`, `b = a then copies that SAME value, so b = ${b} too — the ${a} is lost.`, `${b} × 10 + ${b} = ${ans}`] : [`temp keeps a copy of a (${a}).`, `a = b → a = ${b}; b = temp → b = ${a}.`, `${b} × 10 + ${a} = ${ans}`], { code, marks: 2 }); } };
  const trace = {
    id: 'cs-trace', title: 'Errors & Trace Tables', grade: '4–7', spec: ['2.1.2'],
    blurb: 'Syntax vs logic errors, and tracing code to find its output.',
    videos: [V('I0e74jfo1Es', 'Identifying errors and suggesting fixes', ids(errB)), V('zjJTKUDCSVU', 'Trace tables', [...ids(traceB), 'trace-sum', 'trace-while'])],
    cards: [
      { title: 'Syntax error', lines: ['Breaks the rules of the language.', 'The program won\'t run.', 'e.g. prnt("Hi"), a missing bracket.'] },
      { title: 'Logic error', lines: ['The program runs but gives the wrong result.', 'e.g. < instead of <=, wrong brackets.'] },
      { title: 'Trace tables', lines: ['One column per variable (and output).', 'Go line by line; write each new value.', 'Great for finding logic errors.'] },
      { title: 'Loops to watch', lines: ['for i = 1 to 5 → 5 times.', 'while: checks BEFORE each pass.', 'do … until: runs at least once.'] }
    ],
    flash: [{ f: 'Syntax error', b: 'Breaks language rules — won\'t run' }, { f: 'Logic error', b: 'Runs, but wrong result' }, { f: 'Trace table', b: 'Records variable values step by step' },
      { f: 'Does a do…until loop always run at least once?', b: 'Yes' }, { f: 'Swap two variables safely', b: 'Use a temporary variable' }],
    gens: [...errB, ...traceB, tSum, tWhile, tCount, tDo, tSwap]
  };
  learn('cs-trace', [
    'A syntax error breaks the rules (grammar) of the language — like a misspelled keyword or a missing bracket — so the program won\'t run. A logic error lets the program run, but it doesn\'t do what was intended — like using < instead of <=, or missing brackets in a calculation.',
    'A trace table helps you follow code line by line. Make one column for each variable (and one for output). Each time a value changes, write the new value on the next row.',
    'Watch out for loop rules: "for i = 1 to 5" runs 5 times; a while loop checks its condition before each pass (it might not run at all); a do … until loop always runs at least once.'
  ], { q: 'Trace this code. What is output?', code: 'x = 2\nwhile x < 20\n    x = x * 3\nendwhile\nprint(x)', steps: ['x = 2 → 2 < 20, so x = 6', '6 < 20, so x = 18', '18 < 20, so x = 54', '54 is not < 20 → stop'], a: '54' },
  'Don\'t skip rows when tracing — most mistakes come from rushing.');

  /* ================= Searching ================= */
  const searchB = bank('srch', [
    Q(1, 'How does a linear search work?', 'It checks each item in turn, from the start, until it finds the target', ['It checks the middle item and throws away half the list each time', 'It swaps neighbouring items until the list is in order', 'It splits the list into single items and merges them back'], 'Simple, but slow on long lists.'),
    Q(1, 'What must be true of a list before a binary search can be used?', 'It must be sorted', ['It must contain only numbers', 'It must have an even number of items', 'It must have fewer than 100 items'], 'Binary search relies on knowing which half the target is in.'),
    Q(2, 'How does a binary search work?', 'It compares the middle item, then discards the half the target can\'t be in', ['It checks every item one at a time, starting from the first item', 'It compares pairs of items and swaps them if they are wrong', 'It inserts each item into the correct place in the sorted part'], 'Repeat until found or no items are left.'),
    Q(2, 'Which is an advantage of linear search?', 'It works on unsorted lists', ['It is always faster than binary search', 'It needs the list to be sorted first', 'It only ever checks one item'], 'No sorting needed, and it is simple to code.'),
    Q(2, 'Which is an advantage of binary search?', 'It is much faster on large sorted lists', ['It works on lists that are not sorted', 'It is simpler to code than linear search', 'It checks every item to be safe'], 'Each comparison halves the remaining items.'),
    Q(3, 'A sorted list has 1,000 items. Roughly how many comparisons does a binary search need at most?', 'About 10', ['About 500', 'About 1,000', 'About 100'], ['Each comparison halves the list: 1000 → 500 → 250 → … → 1.', 'That takes about 10 halvings (2¹⁰ = 1,024).'])
  ]);
  const linCount = { id: 'srch-lin', level: 2, make() { const n = ri(7, 10), a = distinct(n, 1, 60), found = Math.random() < 0.8, t = found ? pick(a) : (() => { let x; do { x = ri(1, 60); } while (a.includes(x)); return x; })();
    const c = found ? a.indexOf(t) + 1 : n;
    return num(`A linear search looks for ${t} in this list: ${list(a)}. How many items are checked?`, c, found ? [`Check from the start: ${a.slice(0, c).join(', ')}.`, `${t} is item ${c}, so ${c} items are checked.`] : [`${t} is not in the list.`, `Every item must be checked: ${n}.`]); } };
  const binSeq = { id: 'srch-bin', level: 3, make() { const n = ri(7, 13), a = distinct(n, 1, 99).sort((x, y) => x - y), t = Math.random() < 0.85 ? pick(a) : (() => { let x; do { x = ri(1, 99); } while (a.includes(x)); return x; })();
    const run = (up) => { const seen = []; let lo = 0, hi = n - 1; while (lo <= hi) { const mid = up ? Math.ceil((lo + hi) / 2) : Math.floor((lo + hi) / 2); seen.push(a[mid]); if (a[mid] === t) break; if (t < a[mid]) hi = mid - 1; else lo = mid + 1; } return seen; };
    const right = run(false), up = run(true), lin = a.slice(0, Math.min(n, right.length + 1));
    const c = [up.join(', '), lin.join(', '), right.slice(0, -1).concat([a[0]]).join(', '), right.concat([right[right.length - 1] === a[n - 1] ? a[0] : a[n - 1]]).join(', '), right.slice().reverse().join(', ')];
    return mc(`A binary search looks for ${t} in: ${list(a)}. It uses middle = (first + last) DIV 2, counting positions from 0. Which items are compared with ${t}, in order?`, right.join(', '), c,
      [`first = 0, last = ${n - 1}. Middle = ${Math.floor((n - 1) / 2)} → ${a[Math.floor((n - 1) / 2)]}.`, `Each time: if the target is smaller, keep the left half; if bigger, keep the right half.`, `Items compared: ${right.join(', ')}${right[right.length - 1] === t ? ' — found.' : ' — not found.'}`], { marks: 2 }); } };
  const search = {
    id: 'cs-search', title: 'Searching Algorithms', grade: '3–7', spec: ['2.1.3'],
    blurb: 'Linear search and binary search, step by step.',
    videos: [V('pKW-hwvD2-A', 'Binary search', ['srch-bin', ...ids(searchB)]), V('Hr5cP7LOUkU', 'Linear search', ['srch-lin', ...ids(searchB)])],
    cards: [
      { title: 'Linear search', lines: ['Check item 1, then 2, then 3…', 'Stop when found, or at the end.', '+ Works on unsorted lists, simple.', '− Slow on big lists.'] },
      { title: 'Binary search', lines: ['List MUST be sorted.', 'Check the middle item.', 'Target smaller → keep left half. Bigger → right half.', 'Repeat until found or nothing left.'] },
      { title: 'Finding the middle', lines: ['middle = (first + last) DIV 2', 'Positions counted from 0.', 'DIV rounds down.'] },
      { title: 'Which is better?', lines: ['Binary: far fewer comparisons on big sorted lists.', 'Linear: fine for short or unsorted lists.'] }
    ],
    flash: [{ f: 'Binary search needs…', b: 'A sorted list' }, { f: 'Linear search works on…', b: 'Sorted or unsorted lists' }, { f: 'Binary search: first step', b: 'Compare the middle item' },
      { f: 'Max comparisons, binary, 1,000 items', b: 'About 10' }, { f: 'Linear search: item not in list', b: 'Every item is checked' }],
    gens: [...searchB, linCount, binSeq]
  };
  learn('cs-search', [
    'A linear search checks each item in turn from the start until it finds the target or reaches the end. It works on any list, sorted or not, and is easy to code — but it is slow on long lists.',
    'A binary search only works on a SORTED list. It looks at the middle item. If that is the target, it stops. If the target is smaller, it throws away the right half; if bigger, it throws away the left half. It repeats on what is left until the target is found or nothing is left.',
    'Each comparison halves the list, so binary search is very fast on large lists: about 10 comparisons for 1,000 items. To find the middle, use (first + last) DIV 2, counting positions from 0.'
  ], { q: 'Binary search for 23 in: 3, 8, 15, 23, 31, 42, 57', steps: ['first 0, last 6 → middle 3 → 23', 'Found on the first comparison.'], a: 'Compared: 23' },
  'Always state that binary search needs the data to be sorted — it is a common mark.');

  /* ================= Sorting ================= */
  const sortB = bank('sort', [
    Q(1, 'How does a bubble sort work?', 'It compares neighbouring items and swaps them if they are in the wrong order', ['It splits the list into single items and merges them in order', 'It takes each item and inserts it into the sorted part', 'It checks the middle item and discards half the list'], 'It repeats passes until a pass makes no swaps.'),
    Q(1, 'How does a merge sort work?', 'It splits the list into single items, then merges them back in order', ['It compares neighbouring items and swaps them if they are out of order', 'It inserts each item in turn into the correct place in the sorted part', 'It checks each item in turn from the start until it finds the target'], 'Divide and conquer.'),
    Q(1, 'How does an insertion sort work?', 'It takes each item in turn and inserts it into the correct place in the sorted part', ['It splits the list into halves again and again, then merges them back in order', 'It compares neighbouring items and swaps them over many passes until sorted', 'It finds the middle item and compares it, discarding half the list each time'], 'The sorted part grows by one item each pass.'),
    Q(2, 'When does a bubble sort know the list is sorted?', 'When a whole pass makes no swaps', ['After exactly one pass', 'When the middle item is found', 'When the list has been split into single items'], 'No swaps = everything is in order.'),
    Q(2, 'Which is an advantage of merge sort?', 'It is much faster than bubble sort on large lists', ['It uses less memory than any other sort', 'It is the simplest of all sorts to write', 'It works without ever splitting the list'], 'But it needs more memory, because it makes extra lists.'),
    Q(2, 'Which is a disadvantage of bubble sort?', 'It is slow on large lists', ['It needs a lot of extra memory', 'It is very hard to code', 'It only works on sorted lists'], 'It may need many passes.'),
    Q(3, 'Which sort uses more memory, because it creates new lists while it works?', 'Merge sort', ['Bubble sort', 'Insertion sort', 'Linear sort'], 'Bubble and insertion sort sort the list in place.', { m: 1 }),
    Q(3, 'Insertion sort is especially quick when…', 'The list is already nearly sorted', ['The list is in completely random order', 'The list has been reversed', 'The list has over a million items'], 'Few items need to move.', { m: 1 })
  ]);
  const bubblePass = (a) => { a = a.slice(); let s = 0; for (let i = 0; i < a.length - 1; i++) if (a[i] > a[i + 1]) { [a[i], a[i + 1]] = [a[i + 1], a[i]]; s++; } return { a, s }; };
  const sortedL = (a) => a.slice().sort((x, y) => x - y), same = (x, y) => x.join() === y.join();
  const bub = { id: 'sort-bub', level: 2, make() { let a, r; do { a = distinct(ri(5, 7), 1, 40); r = bubblePass(a); } while (r.s < 2 || same(r.a, sortedL(a)) || same(bubblePass(r.a).a, sortedL(a)));
    const sorted = sortedL(a);
    const once = a.slice(); const i0 = once.findIndex((x, i) => i < once.length - 1 && x > once[i + 1]); if (i0 >= 0) [once[i0], once[i0 + 1]] = [once[i0 + 1], once[i0]];
    const desc = bubblePass(a.map(x => -x)).a.map(x => -x);
    return mc(`A bubble sort puts this list into ascending order: ${list(a)}. What is the list after the FIRST pass?`, list(r.a), [list(sorted), list(once), list(desc), list(bubblePass(r.a).a), list(a)],
      ['Compare each pair of neighbours from the left; swap if the left one is bigger.', `After one pass the biggest item (${Math.max(...a)}) has "bubbled" to the end.`, `${list(r.a)} (${r.s} swap${r.s === 1 ? '' : 's'})`], { marks: 2 }); } };
  const bubSwaps = { id: 'sort-swaps', level: 3, make() { let a, r; do { a = distinct(ri(5, 6), 1, 30); r = bubblePass(a); } while (r.s < 1);
    return num(`A bubble sort is used to sort ${list(a)} into ascending order. How many swaps are made in the first pass?`, r.s, ['Go along the list comparing neighbours; swap when the left is bigger.', `After the pass: ${list(r.a)}`, `Swaps: ${r.s}`], { marks: 2 }); } };
  const ins = { id: 'sort-ins', level: 3, make() { let a, k; const after = (p) => a.slice(0, p + 1).sort((x, y) => x - y).concat(a.slice(p + 1));
    do { a = distinct(ri(5, 7), 1, 50); k = ri(1, 3); } while (same(after(k), after(k - 1)) || same(after(k), after(k + 1)) || same(after(k), sortedL(a)));
    return mc(`An insertion sort puts this list into ascending order: ${list(a)}. What is the list after ${k} pass${k > 1 ? 'es' : ''}?`, list(after(k)), [list(after(k - 1)), list(after(k + 1)), list(a.slice().sort((x, y) => x - y)), list(bubblePass(a).a), list(after(k).slice().reverse())],
      [`Each pass takes the next item and inserts it into the sorted part at the front.`, `After ${k} pass${k > 1 ? 'es' : ''}, the first ${k + 1} items are sorted; the rest are unchanged.`, list(after(k))], { marks: 2 }); } };
  const merge = { id: 'sort-merge', level: 2, make() { const all = distinct(ri(6, 8), 1, 60), h = Math.floor(all.length / 2), x = all.slice(0, h).sort((p, q) => p - q), y = all.slice(h).sort((p, q) => p - q), m = all.slice().sort((p, q) => p - q);
    return mc(`In a merge sort, the sorted lists [${list(x)}] and [${list(y)}] are merged. What is the result?`, list(m), [list(x.concat(y)), list(y.concat(x)), list(m.slice().reverse()), list(x.map((v, i) => [v, y[i]]).flat().filter(v => v !== undefined).concat(y.slice(x.length)))],
      ['Compare the front item of each list; move the smaller one into the new list.', 'Repeat until both lists are empty.', list(m)]); } };
  const sorting = {
    id: 'cs-sort', title: 'Sorting Algorithms', grade: '4–8', spec: ['2.1.3'],
    blurb: 'Bubble sort, merge sort and insertion sort.',
    videos: [V('aOZBMnTswL8', 'Bubble sort', ['sort-bub', 'sort-swaps', ...ids(sortB)]), V('Y8y7PnlE4Dg', 'Merge sort', ['sort-merge', ...ids(sortB)]), V('jmdP4Y-x0Hc', 'Insertion sort', ['sort-ins', ...ids(sortB)])],
    cards: [
      { title: 'Bubble sort', lines: ['Compare neighbours; swap if in the wrong order.', 'After pass 1 the largest is at the end.', 'Stop when a pass makes no swaps.', '+ Simple. − Slow on big lists.'] },
      { title: 'Merge sort', lines: ['Split until every list has one item.', 'Merge pairs back together in order.', '+ Fast on big lists. − Uses more memory.'] },
      { title: 'Insertion sort', lines: ['Take the next item.', 'Insert it into the right place in the sorted part.', '+ Simple, quick if nearly sorted. − Slow on big random lists.'] },
      { title: 'Merging two lists', lines: ['Compare the first item of each.', 'Move the smaller one across.', 'Repeat.'] }
    ],
    flash: [{ f: 'Bubble sort', b: 'Compare and swap neighbours, repeat passes' }, { f: 'Merge sort', b: 'Split into single items, merge back in order' }, { f: 'Insertion sort', b: 'Insert each item into the sorted section' },
      { f: 'Fastest on large lists', b: 'Merge sort' }, { f: 'Bubble sort stops when…', b: 'A pass makes no swaps' }, { f: 'Uses the most memory', b: 'Merge sort' }],
    gens: [...sortB, bub, bubSwaps, ins, merge]
  };
  learn('cs-sort', [
    'Bubble sort goes along the list comparing each pair of neighbours and swapping them if they are in the wrong order. After the first pass, the largest item has "bubbled" to the end. It keeps doing passes until a pass makes no swaps. It is simple but slow on big lists.',
    'Merge sort splits the list in half again and again until every list has one item. Then it merges pairs of lists back together in order — comparing the front item of each list and taking the smaller one. It is much faster on large lists, but uses more memory.',
    'Insertion sort builds a sorted section at the front. Each pass takes the next item and slides it into the correct place in the sorted section. It is simple and quick when the list is nearly sorted, but slow on large, jumbled lists.'
  ], { q: 'Bubble sort, first pass on: 5, 1, 4, 2', steps: ['5 > 1 → swap: 1, 5, 4, 2', '5 > 4 → swap: 1, 4, 5, 2', '5 > 2 → swap: 1, 4, 2, 5'], a: '1, 4, 2, 5' },
  'You don\'t need to memorise the code — you need to apply each algorithm to a list and describe its steps.');

  register('c7', [compthink, design, trace, search, sorting]);
})();
