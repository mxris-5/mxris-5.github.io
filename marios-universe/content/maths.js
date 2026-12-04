/* Mario's Universe — Maths world content (Edexcel GCSE Maths, Higher tier, starting from the basics)
   Each topic: key cards, flashcards, a video and question makers.
   Question makers create new numbers every time, and the answer is worked out by code,
   so the answer and the working always match. */
(function () {
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const nz = (a, b) => { let n = 0; while (n === 0) n = ri(a, b); return n; };
  const fix = (x) => Number(Number(x).toFixed(8));
  // Show a number the way it's written in exams: commas for thousands, a proper minus sign.
  const show = (n) => {
    const s = Math.abs(n).toLocaleString('en-GB', { maximumFractionDigits: 6 });
    return (n < 0 ? '−' : '') + s;
  };
  // A number inside a sum: negatives get brackets, e.g. 5 − (−3)
  const br = (n) => (n < 0 ? '(' + show(n) + ')' : show(n));
  const num = (q, answer, explain, extra) => Object.assign({ type: 'num', q, answer: fix(answer), explain }, extra || {});
  const mc = (q, correct, wrong, explain, extra) => Object.assign({ type: 'mc', q, answer: correct, options: [correct].concat(wrong), explain }, extra || {});
  const uniqDigits = (len) => {
    const pool = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    if (pool[0] === 0) [pool[0], pool[1]] = [pool[1], pool[0]];
    return pool.slice(0, len);
  };
  const COLS = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'hundred thousands'];
  const COLS_CAP = ['Ones', 'Tens', 'Hundreds', 'Thousands', 'Ten thousands', 'Hundred thousands'];

  /* ---------- Topic 1: Place value ---------- */
  const placeValue = {
    id: 'pv', title: 'Place Value', icon: '🔢', grade: '1–2',
    blurb: 'What each digit is worth, and × ÷ by 10, 100, 1000.',
    video: { id: '6dWBGfH55RM', by: 'Corbettmaths', title: 'Place value' },
    cards: [
      { title: 'Every digit has a column', lines: ['In 3,482:', '3 is in the thousands column.', '4 is in the hundreds column.', '8 is tens. 2 is ones.'] },
      { title: 'The column sets the value', lines: ['The 4 in 3,482 is worth 400.', 'Digit × column = value.', '4 × 100 = 400.'] },
      { title: 'After the decimal point', lines: ['First column: tenths (0.1).', 'Second: hundredths (0.01).', 'Third: thousandths (0.001).', 'In 2.36, the 3 is worth 0.3.'] },
      { title: '× 10, 100, 1000', lines: ['Digits move LEFT.', '× 10 → 1 place. × 100 → 2 places. × 1000 → 3 places.', '4.7 × 100 = 470.'] },
      { title: '÷ 10, 100, 1000', lines: ['Digits move RIGHT.', '÷ 10 → 1 place. ÷ 100 → 2 places.', '350 ÷ 100 = 3.5.'] },
      { title: 'Comparing decimals', lines: ['Fill gaps with zeros so they are the same length.', '0.5 → 0.50   and   0.45 → 0.45', '50 hundredths beats 45 hundredths.', 'So 0.5 is bigger.'] }
    ],
    flash: [
      { f: 'Value of the 6 in 13,629?', b: '600 (hundreds column)' },
      { f: 'What is the first column after the decimal point?', b: 'Tenths (0.1)' },
      { f: 'What is the second column after the decimal point?', b: 'Hundredths (0.01)' },
      { f: '× 100 moves the digits…', b: '2 places to the LEFT' },
      { f: '÷ 1000 moves the digits…', b: '3 places to the RIGHT' },
      { f: 'Which is bigger: 0.5 or 0.45?', b: '0.5 (it is 0.50)' }
    ],
    gens: [
      { id: 'pv-digit-value', level: 1, make() {
        const len = ri(4, 6); const d = uniqDigits(len); const n = Number(d.join(''));
        const pos = ri(0, len - 2); // avoid leading digit sometimes trivial — any position but top is fine
        const digit = d[len - 1 - pos]; if (digit === 0) return this.make();
        const val = digit * Math.pow(10, pos);
        return num(`What is the value of the ${digit} in ${show(n)}?`, val,
          [`The ${digit} is in the ${COLS[pos]} column.`, `Value = ${digit} × ${show(Math.pow(10, pos))} = ${show(val)}.`]);
      } },
      { id: 'pv-column', level: 1, make() {
        const d = uniqDigits(4); const n = Number(d.join('')); const pos = ri(0, 3); const digit = d[3 - pos];
        if (digit === 0) return this.make();
        return mc(`Which column is the ${digit} in, in the number ${show(n)}?`, COLS_CAP[pos], COLS_CAP.slice(0, 4).filter((c, i) => i !== pos),
          [`Count columns from the right: ones, tens, hundreds, thousands.`, `The ${digit} is in the ${COLS[pos]} column.`]);
      } },
      { id: 'pv-decimal-value', level: 2, make() {
        const d = uniqDigits(4); const whole = d[0]; const dec = d.slice(1); const pos = ri(0, 2); const digit = dec[pos];
        if (digit === 0) return this.make();
        const names = ['tenths', 'hundredths', 'thousandths'];
        const val = fix(digit / Math.pow(10, pos + 1));
        return num(`What is the value of the ${digit} in ${whole}.${dec.join('')}?`, val,
          [`After the decimal point the columns are tenths, hundredths, thousandths.`, `The ${digit} is in the ${names[pos]} column.`, `So it is worth ${show(val)}.`]);
      } },
      { id: 'pv-times10', level: 2, make() {
        const places = ri(1, 3); const m = Math.pow(10, places); const dp = ri(0, 2); const x = fix(ri(11, 999) / Math.pow(10, dp));
        const ans = fix(x * m);
        return num(`Work out ${show(x)} × ${show(m)}`, ans,
          [`× ${show(m)} moves every digit ${places} place${places > 1 ? 's' : ''} to the LEFT.`, `${show(x)} → ${show(ans)}`]);
      } },
      { id: 'pv-div10', level: 2, make() {
        const places = ri(1, 3); const m = Math.pow(10, places); const x = ri(2, 99) * pick([1, 10, 10, 100]);
        const ans = fix(x / m);
        return num(`Work out ${show(x)} ÷ ${show(m)}`, ans,
          [`÷ ${show(m)} moves every digit ${places} place${places > 1 ? 's' : ''} to the RIGHT.`, `${show(x)} → ${show(ans)}`]);
      } },
      { id: 'pv-order', level: 3, make() {
        const a = ri(2, 8); const b = ri(1, 9);
        let vals = [fix(a / 10), fix((a * 10 - ri(1, 9)) / 100), fix((a * 100 + b) / 1000), fix((a * 10 + b) / 100)];
        vals = Array.from(new Set(vals));
        if (vals.length < 4) return this.make();
        const big = Math.max(...vals);
        const len = Math.max(...vals.map(v => (String(v).split('.')[1] || '').length));
        const padded = vals.map(v => v.toFixed(len)).join(',  ');
        return mc(`Which number is the biggest?`, show(big), vals.filter(v => v !== big).map(show),
          [`Add zeros so they all have ${len} decimal places:`, padded, `The biggest is ${show(big)}.`], { marks: 1 });
      } },
      { id: 'pv-using-calc', level: 3, make() {
        const a = ri(12, 49), b = ri(12, 49), p = a * b; const v = ri(0, 2);
        let q, ans, why;
        if (v === 0) { q = `${show(fix(a / 10))} × ${b}`; ans = fix(p / 10); why = `${show(fix(a / 10))} is ${a} ÷ 10, so the answer is ${show(p)} ÷ 10.`; }
        else if (v === 1) { q = `${show(fix(a / 10))} × ${show(fix(b / 10))}`; ans = fix(p / 100); why = `Both numbers are ÷ 10, so the answer is ${show(p)} ÷ 100.`; }
        else { q = `${a * 10} × ${b}`; ans = p * 10; why = `${a * 10} is ${a} × 10, so the answer is ${show(p)} × 10.`; }
        return num(`You know that ${a} × ${b} = ${show(p)}. Use this to work out ${q}`, ans, [why, `= ${show(ans)}`], { marks: 1 });
      } }
    ]
  };

  /* ---------- Topic 2: Negative numbers: + and − ---------- */
  const negAdd = {
    id: 'neg1', title: 'Negatives: + and −', icon: '🌡️', grade: '1–2',
    blurb: 'Adding and taking away with negative numbers.',
    video: { id: 'mED76j4Agiw', by: 'Corbettmaths', title: 'Negatives: addition and subtraction' },
    cards: [
      { title: 'Think of a number line', lines: ['Left = smaller. Right = bigger.', '−5 is smaller than −2.', '0 is in the middle.'] },
      { title: 'Adding', lines: ['+ a positive → move RIGHT.', '−3 + 7: start at −3, move 7 right.', 'Answer: 4.'] },
      { title: 'Taking away', lines: ['− a positive → move LEFT.', '2 − 5: start at 2, move 5 left.', 'Answer: −3.'] },
      { title: 'Two signs next to each other', lines: ['Same signs → +', 'Different signs → −', '5 − (−3) = 5 + 3 = 8', '4 + (−6) = 4 − 6 = −2'] },
      { title: 'Temperature questions', lines: ['"Rises" → add. "Falls" → take away.', 'Difference → count the jumps between them.', 'From −6 to 4 is 10 degrees.'] }
    ],
    flash: [
      { f: '−3 + 7', b: '4' },
      { f: '2 − 5', b: '−3' },
      { f: 'Two minus signs together (− −) become…', b: '+ (plus)' },
      { f: 'A plus and a minus together (+ −) become…', b: '− (minus)' },
      { f: 'Which is smaller: −5 or −2?', b: '−5 (further left)' },
      { f: 'Difference between −6°C and 4°C', b: '10 degrees' }
    ],
    gens: [
      { id: 'neg-add', level: 1, make() {
        const a = Math.random() < 0.8 ? -ri(1, 12) : ri(1, 9), b = ri(2, 12); const ans = a + b;
        return num(`Work out ${show(a)} + ${show(b)}`, ans, [`Start at ${show(a)} on the number line.`, `Adding ${b} → move ${b} to the right.`, `You land on ${show(ans)}.`]);
      } },
      { id: 'neg-takeaway', level: 1, make() {
        const a = ri(-6, 8), b = ri(a + 2, a + 12); const ans = a - b;
        return num(`Work out ${show(a)} − ${show(b)}`, ans, [`Start at ${show(a)}.`, `Take away ${b} → move ${b} to the left.`, `You land on ${show(ans)}.`]);
      } },
      { id: 'neg-temp', level: 1, make() {
        const t = ri(-9, -1), up = ri(3, 14); const rise = Math.random() < 0.6;
        const ans = rise ? t + up : t - up;
        return num(`The temperature is ${show(t)}°C. It ${rise ? 'rises' : 'falls'} by ${up}°C. What is the new temperature in °C?`, ans,
          [`${rise ? 'Rises → add' : 'Falls → take away'}.`, `${show(t)} ${rise ? '+' : '−'} ${up} = ${show(ans)}`]);
      } },
      { id: 'neg-sub-neg', level: 2, make() {
        const a = nz(-9, 9), b = -ri(2, 9); const ans = a - b;
        return num(`Work out ${show(a)} − ${br(b)}`, ans, [`Two minus signs together make a plus.`, `${show(a)} − ${br(b)} = ${show(a)} + ${show(-b)}`, `= ${show(ans)}`], { marks: 1 });
      } },
      { id: 'neg-add-neg', level: 2, make() {
        const a = nz(-9, 9), b = -ri(2, 9); const ans = a + b;
        return num(`Work out ${show(a)} + ${br(b)}`, ans, [`A plus and a minus together make a minus.`, `${show(a)} + ${br(b)} = ${show(a)} − ${show(-b)}`, `= ${show(ans)}`], { marks: 1 });
      } },
      { id: 'neg-diff', level: 2, make() {
        const lo = ri(-12, -2), hi = ri(1, 12);
        return num(`At night it was ${show(lo)}°C. In the day it was ${hi}°C. What is the difference in temperature, in degrees?`, hi - lo,
          [`From ${show(lo)} up to 0 is ${-lo}.`, `From 0 up to ${hi} is ${hi}.`, `${-lo} + ${hi} = ${hi - lo}`], { marks: 1 });
      } },
      { id: 'neg-order', level: 3, make() {
        const s = new Set(); while (s.size < 4) s.add(nz(-15, 9));
        const vals = [...s]; const small = Math.min(...vals);
        return mc(`Which number is the smallest? ${vals.map(show).join(',  ')}`, show(small), vals.filter(v => v !== small).map(show),
          [`On a number line, the smallest number is furthest LEFT.`, `Order: ${vals.slice().sort((x, y) => x - y).map(show).join(', ')}`, `Smallest: ${show(small)}`]);
      } },
      { id: 'neg-mix', level: 3, make() {
        const a = nz(-8, 8), b = -ri(2, 9), c = ri(2, 9); const ans = a - b - c;
        return num(`Work out ${show(a)} − ${br(b)} − ${show(c)}`, ans,
          [`First: ${show(a)} − ${br(b)} = ${show(a)} + ${show(-b)} = ${show(a - b)}`, `Then: ${show(a - b)} − ${c} = ${show(ans)}`], { marks: 2 });
      } }
    ]
  };

  /* ---------- Topic 3: Negative numbers: × and ÷ ---------- */
  const negMul = {
    id: 'neg2', title: 'Negatives: × and ÷', icon: '✖️', grade: '2–3',
    blurb: 'The sign rules for multiplying and dividing.',
    video: { id: 'ElAvJfpGD0w', by: 'Corbettmaths', title: 'Multiplying negatives' },
    cards: [
      { title: 'Step 1: ignore the signs', lines: ['Work out the numbers first.', '−4 × 3 → 4 × 3 = 12.'] },
      { title: 'Step 2: sort out the sign', lines: ['Same signs → positive answer.', 'Different signs → negative answer.', '−4 × 3 = −12'] },
      { title: 'The sign rules', lines: ['+ × + = +', '− × − = +', '+ × − = −', '− × + = −', 'Division follows the SAME rules.'] },
      { title: 'Squaring a negative', lines: ['(−5)² means −5 × −5.', 'Same signs → positive.', '(−5)² = 25.'] },
      { title: 'Lots of negatives', lines: ['Count the minus signs.', 'Even number of minuses → positive.', 'Odd number → negative.'] }
    ],
    flash: [
      { f: '− × −', b: '+ (positive)' },
      { f: '+ × −', b: '− (negative)' },
      { f: '−24 ÷ 6', b: '−4' },
      { f: '−24 ÷ −6', b: '4' },
      { f: '(−5)²', b: '25' },
      { f: 'Do × and ÷ use the same sign rules?', b: 'Yes' }
    ],
    gens: [
      { id: 'negm-mul', level: 1, make() {
        const a = ri(2, 12) * pick([1, -1]), b = ri(2, 12) * pick([1, -1]); if (a > 0 && b > 0) return this.make();
        const ans = a * b; const same = (a < 0) === (b < 0);
        return num(`Work out ${br(a)} × ${br(b)}`, ans, [`Ignore signs: ${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(ans)}.`, `${same ? 'Same signs → positive' : 'Different signs → negative'}.`, `Answer: ${show(ans)}`]);
      } },
      { id: 'negm-sign', level: 1, make() {
        const v = pick([['negative', 'negative', 'positive'], ['positive', 'negative', 'negative'], ['negative', 'positive', 'negative']]);
        return mc(`A ${v[0]} number × a ${v[1]} number gives…`, `a ${v[2]} answer`, [`a ${v[2] === 'positive' ? 'negative' : 'positive'} answer`, 'zero', 'it depends on the numbers'],
          [v[0] === v[1] ? 'Same signs → positive.' : 'Different signs → negative.']);
      } },
      { id: 'negm-div', level: 2, make() {
        const b = ri(2, 9) * pick([1, -1]), ans = ri(2, 12) * pick([1, -1]); const a = ans * b; if (a > 0 && b > 0) return this.make();
        const same = (a < 0) === (b < 0);
        return num(`Work out ${br(a)} ÷ ${br(b)}`, ans, [`Ignore signs: ${Math.abs(a)} ÷ ${Math.abs(b)} = ${Math.abs(ans)}.`, `${same ? 'Same signs → positive' : 'Different signs → negative'}.`, `Answer: ${show(ans)}`]);
      } },
      { id: 'negm-square', level: 2, make() {
        const n = ri(2, 12);
        return num(`Work out (−${n})²`, n * n, [`(−${n})² means −${n} × −${n}.`, `Same signs → positive.`, `${n} × ${n} = ${n * n}`]);
      } },
      { id: 'negm-missing', level: 3, make() {
        const x = ri(2, 9) * pick([1, -1]), b = ri(2, 9) * pick([1, -1]); const p = x * b;
        return num(`Find the missing number:  ? × ${br(b)} = ${show(p)}`, x, [`Undo the × by dividing: ${show(p)} ÷ ${br(b)}.`, `${Math.abs(p)} ÷ ${Math.abs(b)} = ${Math.abs(x)}.`, `${(p < 0) === (b < 0) ? 'Same signs → positive' : 'Different signs → negative'}: ${show(x)}`], { marks: 1 });
      } },
      { id: 'negm-chain', level: 3, make() {
        const b = ri(2, 6), q = ri(2, 6) * pick([1, -1]); const a = q * -b; // so a ÷ (−b) = q exactly
        const c = ri(2, 5) * pick([1, -1]); const first = q; const ans = first * c;
        return num(`Work out ${br(a)} ÷ (−${b}) × ${br(c)}`, ans, [`÷ and × go left to right.`, `${br(a)} ÷ (−${b}) = ${show(first)}`, `${br(first)} × ${br(c)} = ${show(ans)}`], { marks: 2 });
      } }
    ]
  };

  /* ---------- Topic 4: Order of operations (BIDMAS) ---------- */
  const bidmas = {
    id: 'bid', title: 'Order of Operations', icon: '🧮', grade: '2–3',
    blurb: 'BIDMAS: which part of a sum to do first.',
    video: { id: 'if8ZsZXhQJE', by: 'Corbettmaths', title: 'Order of operations' },
    cards: [
      { title: 'BIDMAS', lines: ['B — Brackets', 'I — Indices (powers like ²)', 'D M — Divide and Multiply', 'A S — Add and Subtract'] },
      { title: '× before +', lines: ['2 + 3 × 4', 'Do 3 × 4 first = 12.', 'Then 2 + 12 = 14.', 'NOT 5 × 4 = 20.'] },
      { title: 'Brackets go first', lines: ['(2 + 3) × 4', 'Brackets: 2 + 3 = 5.', 'Then 5 × 4 = 20.'] },
      { title: 'Same level → left to right', lines: ['÷ and × are equal. Go left to right.', '+ and − are equal. Go left to right.', '20 ÷ 4 × 2 = 5 × 2 = 10.'] },
      { title: 'Powers before × ÷', lines: ['3 × 2² → 2² = 4 first.', 'Then 3 × 4 = 12.'] }
    ],
    flash: [
      { f: 'What does BIDMAS stand for?', b: 'Brackets, Indices, Divide, Multiply, Add, Subtract' },
      { f: '2 + 3 × 4', b: '14' },
      { f: '(2 + 3) × 4', b: '20' },
      { f: 'Which comes first: × or −?', b: '× (multiply)' },
      { f: '20 ÷ 4 × 2', b: '10 (left to right)' },
      { f: '3 × 2²', b: '12' }
    ],
    gens: [
      { id: 'bid-mult-first', level: 1, make() {
        const a = ri(2, 15), b = ri(2, 9), c = ri(2, 9); const ans = a + b * c;
        return num(`Work out ${a} + ${b} × ${c}`, ans, [`× comes before +.`, `${b} × ${c} = ${b * c}`, `${a} + ${b * c} = ${ans}`]);
      } },
      { id: 'bid-brackets', level: 1, make() {
        const a = ri(2, 9), b = ri(2, 9), c = ri(2, 9); const ans = (a + b) * c;
        return num(`Work out (${a} + ${b}) × ${c}`, ans, [`Brackets first: ${a} + ${b} = ${a + b}`, `${a + b} × ${c} = ${ans}`]);
      } },
      { id: 'bid-div', level: 2, make() {
        const c = ri(2, 9), b = c * ri(2, 9), a = ri(b / c + 1, b / c + 20); const ans = a - b / c;
        return num(`Work out ${a} − ${b} ÷ ${c}`, ans, [`÷ comes before −.`, `${b} ÷ ${c} = ${b / c}`, `${a} − ${b / c} = ${ans}`]);
      } },
      { id: 'bid-power', level: 2, make() {
        const a = ri(2, 6), b = ri(2, 5); const v = Math.random() < 0.5;
        if (v) { const c = ri(2, 20); return num(`Work out ${c} + ${a}²`, c + a * a, [`Indices before +: ${a}² = ${a * a}`, `${c} + ${a * a} = ${c + a * a}`]); }
        return num(`Work out ${b} × ${a}²`, b * a * a, [`Indices before ×: ${a}² = ${a * a}`, `${b} × ${a * a} = ${b * a * a}`]);
      } },
      { id: 'bid-mixed', level: 3, make() {
        const d = ri(2, 4), base = d * ri(1, 3), b = ri(1, 9), a = b + base, e = ri(1, 12);
        const sq = base * base; const ans = sq / d + e;
        return num(`Work out (${a} − ${b})² ÷ ${d} + ${e}`, ans, [`Brackets: ${a} − ${b} = ${base}`, `Indices: ${base}² = ${sq}`, `Divide: ${sq} ÷ ${d} = ${sq / d}`, `Add: ${sq / d} + ${e} = ${ans}`], { marks: 2 });
      } },
      { id: 'bid-insert', level: 3, make() {
        const a = ri(2, 9), b = ri(2, 9), c = ri(2, 9); const target = (a + b) * c; if (target === a + b * c) return this.make();
        return mc(`Where do brackets go to make this true?  ${a} + ${b} × ${c} = ${target}`, `(${a} + ${b}) × ${c}`, [`${a} + (${b} × ${c})`, `No brackets needed`, `${a} + ${b} × (${c})`],
          [`Without brackets: ${a} + ${b * c} = ${a + b * c}. Too small.`, `With (${a} + ${b}) first: ${a + b} × ${c} = ${target}. ✓`], { marks: 1 });
      } },
      { id: 'bid-who-right', level: 3, make() {
        const a = ri(10, 30), b = ri(2, 6), c = ri(2, 5); const right = a - b * c, wrong = (a - b) * c;
        const fakes = [...new Set([wrong + c, a - b - c, right + 2, right - 2, a + b * c])].filter(v => v !== right && v !== wrong).slice(0, 2);
        return mc(`Sam says ${a} − ${b} × ${c} = ${wrong}. Is Sam right?`, `No. The answer is ${right}`, [`Yes, Sam is right`].concat(fakes.map(v => `No. The answer is ${v}`)),
          [`Sam did the − first. That's wrong.`, `× comes before −: ${b} × ${c} = ${b * c}`, `${a} − ${b * c} = ${right}`], { marks: 1 });
      } }
    ]
  };

  const R = (id, name, grades, topics) => ({ id, name, grades, topics, built: topics.some(t => !t.soon) });
  const soon = (title, spec, grade) => ({ title, spec, grade, soon: true });
  placeValue.spec = ['N1', 'N2']; negAdd.spec = ['N1', 'N2']; negMul.spec = ['N2', 'N3']; bidmas.spec = ['N3'];

  // Every reference in the Edexcel 1MA1 specification (Number, Algebra, Ratio, Geometry, Probability, Statistics)
  const SPEC = [];
  [['N', 16], ['A', 25], ['R', 16], ['G', 25], ['P', 9], ['S', 6]].forEach(([k, n]) => { for (let i = 1; i <= n; i++) SPEC.push(k + i); });

  window.MU_CONTENT = window.MU_CONTENT || {};
  window.MU_CONTENT.maths = {
    id: 'maths', name: 'Maths', board: 'Edexcel 1MA1 · Higher', spec: SPEC,
    regions: [
      R('r1', 'Number Basics', '1–3', [placeValue, negAdd, negMul, bidmas]),
      R('r2', 'Number Toolkit', '2–4', [soon('Factors, multiples & primes', ['N4'], '2–3'), soon('HCF & LCM', ['N4'], '3–4'), soon('Powers & roots', ['N6', 'N7'], '2–4'),
        soon('Rounding & estimating', ['N14', 'N15'], '2–4'), soon('Fractions', ['N2', 'N8'], '2–4'), soon('Fractions, decimals & percentages', ['N10', 'N12'], '2–4'), soon('Units & measures', ['N13', 'R1', 'G14'], '2–3')]),
      R('r3', 'Algebra Foundations', '2–4', [soon('Algebra notation & simplifying', ['A1', 'A3', 'A4'], '2–3'), soon('Substitution', ['A2'], '2–3'), soon('Expanding & factorising', ['A4'], '3–4'),
        soon('Solving linear equations', ['A17', 'A21'], '3–4'), soon('Formulae & rearranging', ['A5', 'A6'], '3–5'), soon('Sequences', ['A23', 'A24', 'A25'], '2–4'), soon('Coordinates & straight lines', ['A8', 'A9'], '2–4')]),
      R('r4', 'Ratio & Percentages', '3–5', [soon('Ratio', ['R3', 'R4', 'R5', 'R6', 'R8', 'N11'], '3–4'), soon('Proportion & best buys', ['R7', 'R10'], '3–4'), soon('Percentages', ['R9'], '3–5'),
        soon('Speed, density, pressure', ['R11'], '4–5'), soon('Scale drawings & maps', ['R2'], '3–4'), soon('Growth, decay & interest', ['R16'], '4–5')]),
      R('r5', 'Shape & Space', '2–5', [soon('Angle facts', ['G1', 'G3'], '2–4'), soon('Polygons & quadrilaterals', ['G4'], '2–4'), soon('Perimeter & area', ['G16'], '2–4'), soon('Circles, arcs & sectors', ['G9', 'G17', 'G18'], '3–6'),
        soon('3D shapes, volume & surface area', ['G12', 'G13', 'G16', 'G17'], '3–5'), soon('Transformations', ['G7', 'G24'], '3–5'), soon('Constructions & loci', ['G2'], '4–5'), soon('Bearings & scale', ['G15'], '4–5')]),
      R('r6', 'Data & Probability', '2–5', [soon('Sampling & charts', ['S1', 'S2'], '2–4'), soon('Averages & spread', ['S4', 'S5'], '2–4'), soon('Scatter graphs', ['S6'], '3–4'),
        soon('Probability basics', ['P1', 'P2', 'P3', 'P4', 'P5'], '2–4'), soon('Combined events & tree diagrams', ['P6', 'P7', 'P8'], '4–6')]),
      R('r7', 'Higher Algebra & Geometry', '4–7', [soon('Gradient & intercept', ['A10', 'R14'], '4–5'), soon('Real-life graphs', ['A12', 'A14'], '4–6'), soon('Inequalities', ['A22'], '4–5'),
        soon('Simultaneous equations', ['A19'], '5–6'), soon('Quadratics: factorise & solve', ['A11', 'A18'], '5–6'), soon('Laws of indices & standard form', ['N7', 'N9'], '4–6'),
        soon('Pythagoras', ['G20'], '4–5'), soon('Trigonometry (SOHCAHTOA)', ['G20', 'G21'], '5–6'), soon('Congruence & similarity', ['G5', 'G6', 'G19', 'R12'], '5–7'),
        soon('Direct & inverse proportion', ['R10', 'R13'], '6–7'), soon('Vectors', ['G25'], '5–7'), soon('Counting strategies', ['N5'], '4–6')]),
      R('r8', 'Grade 7–9 Summit', '7–9', [soon('Surds', ['N8'], '7–8'), soon('Recurring decimals', ['N10'], '7–8'), soon('Upper & lower bounds', ['N15', 'N16'], '6–8'),
        soon('Fractional & negative indices', ['N7'], '7–8'), soon('Completing the square & quadratic formula', ['A11', 'A18'], '7–8'), soon('Algebraic fractions', ['A4'], '7–9'),
        soon('Functions: inverse & composite', ['A7'], '7–8'), soon('Graph transformations', ['A13', 'G8'], '8–9'), soon('Gradients & areas under curves', ['A15', 'R15'], '8–9'),
        soon('Circle equations & tangents', ['A16'], '8–9'), soon('Iteration', ['A20'], '7–8'), soon('Quadratic inequalities & sequences', ['A22', 'A25'], '7–9'), soon('Algebraic proof', ['A6'], '7–9'),
        soon('Sine rule, cosine rule & ½ab sin C', ['G22', 'G23'], '7–8'), soon('Circle theorems', ['G10', 'G11'], '7–9'), soon('Vector proof', ['G25'], '8–9'),
        soon('Histograms, cumulative frequency & box plots', ['S3', 'S4'], '6–8'), soon('Conditional probability', ['P9'], '7–9')])
    ]
  };
})();
