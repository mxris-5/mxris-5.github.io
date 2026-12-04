/* Mario's Universe — Maths Region 3: Algebra Foundations (Edexcel 1MA1: A1–A6, A8, A9, A17, A21, A23–A25)
   Videos: Cognito (YouTube). Every answer is worked out by code. */
(function () {
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const nz = (a, b) => { let n = 0; while (n === 0) n = ri(a, b); return n; };
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const fix = (x) => Number(Number(x).toFixed(8));
  const show = (n) => (n < 0 ? '−' : '') + Math.abs(n).toLocaleString('en-GB', { maximumFractionDigits: 8 });
  const br = (n) => (n < 0 ? `(${show(n)})` : show(n));
  const num = (q, answer, explain, extra) => Object.assign({ type: 'num', q, answer: fix(answer), explain }, extra || {});
  const mc = (q, correct, cands, explain, extra) => {
    const wrong = []; for (const c of cands) { const s = String(c); if (s !== String(correct) && !wrong.includes(s)) wrong.push(s); if (wrong.length === 3) break; }
    return Object.assign({ type: 'mc', q, answer: String(correct), options: [String(correct)].concat(wrong), explain }, extra || {});
  };
  // Algebra formatting: terms = [[coef, 'x²'], [coef, 'x'], [coef, '']]
  const expr = (terms) => { let out = ''; for (const [c, v] of terms) { if (c === 0) continue;
    const abs = Math.abs(c), body = v ? (abs === 1 ? v : abs + v) : String(abs);
    out += out ? (c < 0 ? ' − ' : ' + ') + body : (c < 0 ? '−' : '') + body; } return out || '0'; };
  const lin = (a, b, v = 'x') => expr([[a, v], [b, '']]);
  const V = (id, title, gens) => ({ id, title, by: 'Cognito', gens });

  /* ---------- 1. Algebra notation & simplifying ---------- */
  const notation = {
    id: 'alg', title: 'Algebra Notation & Simplifying', grade: '2–3', spec: ['A1', 'A3', 'A4'],
    blurb: 'Writing algebra properly, collecting like terms, and the words examiners use.',
    videos: [V('g9VIuFYB98g', 'Collecting like terms', ['as-notation', 'as-collect', 'as-collect2']), V('honqw6r8uQY', 'Simplifying algebraic expressions', ['as-mult', 'as-index']), V('QvxWrYtzrtM', 'Expressions vs equations', ['as-vocab'])],
    cards: [
      { title: 'Notation', lines: ['3y means 3 × y.', 'y + y + y = 3y', 'a × a = a²', 'ab means a × b.'] },
      { title: 'Like terms', lines: ['Like terms have exactly the same letters and powers.', '3x and 5x are like terms. 3x and 3x² are not.', 'Add/subtract the numbers in front, keep the letters.'] },
      { title: 'Collecting', lines: ['4a + 3b − a + 2b', 'a terms: 4a − a = 3a', 'b terms: 3b + 2b = 5b', 'Answer: 3a + 5b'] },
      { title: 'Multiplying', lines: ['Multiply the numbers, then the letters.', '3a × 4b = 12ab', '2x × 5x = 10x²'] },
      { title: 'Key words', lines: ['Expression: no equals sign (3x + 2).', 'Equation: has = and can be solved (3x + 2 = 11).', 'Formula: links quantities (A = lw).', 'Identity: true for every value (2(x + 1) ≡ 2x + 2).'] }
    ],
    flash: [
      { f: 'y + y + y + y', b: '4y' }, { f: 'a × a × a', b: 'a³' }, { f: 'Simplify 7x − 3x + x', b: '5x' },
      { f: '3a × 4b', b: '12ab' }, { f: 'Expression or equation: 5n − 2 = 13', b: 'Equation' }, { f: 'What does ≡ mean?', b: 'Identity — true for all values' }
    ],
    gens: [
      { id: 'as-notation', level: 1, make() { const L = pick(['a', 'b', 'x', 'y', 'n']), k = ri(3, 5);
        if (Math.random() < .5) return mc(`Write ${Array(k).fill(L).join(' + ')} in its simplest form.`, `${k}${L}`, [`${L}${['', '', '', '³', '⁴', '⁵'][k]}`, `${L}${k}`, `${k}+${L}`], [`Adding ${L} ${k} times means ${k} lots of ${L}.`, `= ${k}${L}`]);
        return mc(`Write ${Array(k).fill(L).join(' × ')} in its simplest form.`, `${L}${['', '', '', '³', '⁴', '⁵'][k]}`, [`${k}${L}`, `${L}${k}`, `${k} × ${L}`], [`Multiplying ${L} by itself ${k} times is a power.`, `= ${L}${['', '', '', '³', '⁴', '⁵'][k]}`]); } },
      { id: 'as-collect', level: 1, make() { const L = pick(['x', 'y', 'm']), a = ri(2, 9), b = ri(2, 9), c = ri(1, 6); const r = a + b - c; if (r === 0) return this.make();
        return mc(`Simplify ${a}${L} + ${b}${L} − ${c === 1 ? '' : c}${L}`, expr([[r, L]]), [expr([[a + b + c, L]]), expr([[r, L + '²']]), expr([[a + b, L]]), `${r}`],
          [`All the terms are like terms (all ${L}).`, `${a} + ${b} − ${c} = ${r}`, `Answer: ${expr([[r, L]])}`]); } },
      { id: 'as-collect2', level: 2, make() { const a = ri(2, 9), b = nz(-6, 6), c = ri(1, 5), d = nz(-6, 6); const A = a - c, B = b + d; if (A === 0 || B === 0) return this.make();
        const q = `${expr([[a, 'a'], [b, 'b']])} − ${expr([[c, 'a']])} ${d < 0 ? '−' : '+'} ${Math.abs(d) === 1 ? '' : Math.abs(d)}b`;
        return mc(`Simplify ${q}`, expr([[A, 'a'], [B, 'b']]), [expr([[a + c, 'a'], [B, 'b']]), expr([[A, 'a'], [b - d, 'b']]), expr([[A + B, 'ab']]), expr([[A, 'a'], [-B, 'b']])],
          [`Collect the a terms: ${a}a − ${c}a = ${expr([[A, 'a']])}`, `Collect the b terms: ${expr([[b, 'b']])} ${d < 0 ? '−' : '+'} ${Math.abs(d)}b = ${expr([[B, 'b']])}`, `Answer: ${expr([[A, 'a'], [B, 'b']])}`], { marks: 2 }); } },
      { id: 'as-mult', level: 2, make() { const a = ri(2, 7), b = ri(2, 7);
        if (Math.random() < .5) return mc(`Simplify ${a}a × ${b}b`, `${a * b}ab`, [`${a + b}ab`, `${a * b}a + b`, `${a}${b}ab`, `${a * b}a²`, `${a * b + 1}ab`, `ab`], [`Multiply the numbers: ${a} × ${b} = ${a * b}`, `Multiply the letters: a × b = ab`, `Answer: ${a * b}ab`]);
        return mc(`Simplify ${a}x × ${b}x`, `${a * b}x²`, [`${a * b}x`, `${a + b}x²`, `${a * b}2x`, `${a + b}x`, `${a * b + 1}x²`, `x²`], [`Numbers: ${a} × ${b} = ${a * b}`, `Letters: x × x = x²`, `Answer: ${a * b}x²`]); } },
      { id: 'as-index', level: 3, make() { const SUP = ['', '', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
        if (Math.random() < .5) { const m = ri(2, 5), n = ri(2, 4); return mc(`Simplify x${SUP[m]} × x${SUP[n]}`, `x${SUP[m + n]}`, [`x${SUP[Math.min(9, m * n)]}`, `2x${SUP[m + n]}`, `x${SUP[m + n - 1]}`, `x${SUP[Math.abs(m - n)] || ''}`], [`Same letter, multiplying → add the powers.`, `${m} + ${n} = ${m + n}`, `x${SUP[m + n]}`], { marks: 1 }); }
        const k = ri(2, 4), a = k * ri(2, 4), m = ri(4, 8), n = ri(2, m - 2); return mc(`Simplify ${a}x${SUP[m]} ÷ ${k}x${SUP[n]}`, `${a / k}x${SUP[m - n]}`, [`${a / k}x${SUP[Math.min(9, m + n)]}`, `${a - k}x${SUP[m - n]}`, `${a / k}x${SUP[Math.max(2, Math.round(m / n))]}`, `${a / k}x${SUP[m - n + 1]}`, `${a * k}x${SUP[m - n]}`],
          [`Divide the numbers: ${a} ÷ ${k} = ${a / k}`, `Divide the letters → subtract the powers: ${m} − ${n} = ${m - n}`, `${a / k}x${SUP[m - n]}`], { marks: 2 }); } },
      { id: 'as-vocab', level: 3, make() { const n = ri(2, 9), c = ri(1, 9), t = n * ri(2, 5) + c;
        const items = { equation: `${n}x + ${c} = ${t}`, expression: `${n}x + ${c}`, formula: pick(['A = lw', 'v = u + at', 'P = 2l + 2w']), identity: `${n}(x + ${c}) ≡ ${n}x + ${n * c}` };
        const kind = pick(Object.keys(items));
        return mc(`Which of these is an ${kind === 'formula' ? 'formula' : kind}?`.replace('an formula', 'a formula'), items[kind], Object.keys(items).filter(k => k !== kind).map(k => items[k]),
          [`Expression: no equals sign.`, `Equation: has = and can be solved for one value.`, `Formula: links different quantities.`, `Identity (≡): true for every value of x.`]); } }
    ]
  };

  /* ---------- 2. Substitution ---------- */
  const subs = {
    id: 'subs', title: 'Substitution', grade: '2–3', spec: ['A2'],
    blurb: 'Putting numbers into expressions and formulae — including negatives.',
    videos: [V('MaF27GdQJFY', 'What formulas are and how to use them', null)],
    cards: [
      { title: 'Substitute = swap in', lines: ['Replace each letter with its number.', 'Put negatives in brackets.', 'Then follow BIDMAS.'] },
      { title: 'Example', lines: ['a = 3, b = 5. Work out 2a + b.', '2 × 3 + 5', '= 6 + 5 = 11'] },
      { title: 'Negatives', lines: ['x = −2. Work out 3x + 7.', '3 × (−2) + 7', '= −6 + 7 = 1'] },
      { title: 'Squaring a negative', lines: ['x = −3. Work out x².', '(−3)² = (−3) × (−3) = 9', 'Squared numbers are never negative.'] }
    ],
    flash: [
      { f: 'x = 4. Work out 5x − 3', b: '17' }, { f: 'x = −2. Work out x²', b: '4' }, { f: 'a = 2, b = 3. Work out ab', b: '6' },
      { f: 'Why use brackets for negatives?', b: 'So the sign doesn\'t get lost — e.g. (−3)²' }, { f: 'x = −1. Work out 4 − 2x', b: '6' }, { f: 'After substituting, follow…', b: 'BIDMAS' }
    ],
    gens: [
      { id: 'sub-basic', level: 1, make() { const a = ri(2, 9), b = ri(2, 9), p = ri(2, 5), q = ri(1, 4); const v = p * a + q * b;
        return num(`If a = ${a} and b = ${b}, work out ${p}a + ${q === 1 ? '' : q}b`, v, [`Swap in: ${p} × ${a} + ${q} × ${b}`, `= ${p * a} + ${q * b}`, `= ${v}`]); } },
      { id: 'sub-neg', level: 1, make() { const x = -ri(1, 6), p = ri(2, 6), c = ri(3, 15); const v = p * x + c;
        return num(`x = ${show(x)}. Work out ${p}x + ${c}`, v, [`Swap in with brackets: ${p} × ${br(x)} + ${c}`, `= ${show(p * x)} + ${c}`, `= ${show(v)}`]); } },
      { id: 'sub-square', level: 2, make() { const x = nz(-6, 6), p = nz(-5, 5); const v = x * x + p * x;
        return num(`x = ${show(x)}. Work out x² ${p < 0 ? '−' : '+'} ${Math.abs(p) === 1 ? '' : Math.abs(p)}x`, v, [`x² = ${br(x)}² = ${x * x}`, `${p}x = ${p} × ${br(x)} = ${show(p * x)}`, `${x * x} ${p * x < 0 ? '−' : '+'} ${Math.abs(p * x)} = ${show(v)}`], { marks: 2 }); } },
      { id: 'sub-formula', level: 2, make() { const u = ri(0, 20), a = ri(2, 10), t = ri(2, 9); const v = u + a * t;
        return num(`v = u + at. Find v when u = ${u}, a = ${a} and t = ${t}.`, v, [`v = ${u} + ${a} × ${t}`, `× first: ${a} × ${t} = ${a * t}`, `v = ${u} + ${a * t} = ${v}`]); } },
      { id: 'sub-frac', level: 3, make() { const c = ri(2, 6), s = c * ri(2, 9), a = ri(1, s - 1), b = s - a;
        return num(`P = (a + b) ÷ c. Find P when a = ${a}, b = ${b} and c = ${c}.`, s / c, [`Top first (it's like a bracket): ${a} + ${b} = ${s}`, `${s} ÷ ${c} = ${s / c}`]); } },
      { id: 'sub-temp', level: 3, make() { const C = pick([-10, -5, 0, 5, 10, 15, 20, 25, 30, 35, 40]); const F = 9 * C / 5 + 32;
        return num(`F = 9C ÷ 5 + 32 converts °C to °F. Find F when C = ${show(C)}.`, F, [`9 × ${br(C)} = ${show(9 * C)}`, `÷ 5 = ${show(9 * C / 5)}`, `+ 32 = ${show(F)}`], { marks: 2 }); } }
    ]
  };

  /* ---------- 3. Expanding & factorising ---------- */
  const expand = {
    id: 'expand', title: 'Expanding & Factorising', grade: '3–4', spec: ['A4'],
    blurb: 'Multiplying out brackets, and putting them back in.',
    videos: [V('813YPh2SSnw', 'Expanding single brackets', ['ex-single', 'ex-neg', 'ex-two']), V('Dvo1Q-yBBhk', 'Expanding double brackets', ['ex-double']), V('Cep2xcNQSVs', 'Factorising into a bracket', ['fac-num', 'fac-var'])],
    cards: [
      { title: 'Single brackets', lines: ['Multiply EVERYTHING inside by the outside.', '3(x + 4) = 3x + 12', 'Not 3x + 4 — the 4 gets multiplied too.'] },
      { title: 'Negative outside', lines: ['−2(x − 5)', '−2 × x = −2x', '−2 × −5 = +10', 'Answer: −2x + 10'] },
      { title: 'Double brackets', lines: ['(x + 2)(x + 5): every term × every term.', 'x × x = x², x × 5 = 5x, 2 × x = 2x, 2 × 5 = 10', '= x² + 7x + 10'] },
      { title: 'Factorising', lines: ['The reverse of expanding.', 'Find the biggest factor in every term.', '6x + 9 = 3(2x + 3)', 'x² + 5x = x(x + 5)'] },
      { title: 'Check it', lines: ['Expand your answer.', 'You should get back the question.'] }
    ],
    flash: [
      { f: 'Expand 4(x + 3)', b: '4x + 12' }, { f: 'Expand −3(x − 2)', b: '−3x + 6' }, { f: 'Expand (x + 1)(x + 4)', b: 'x² + 5x + 4' },
      { f: 'Factorise 10x + 15', b: '5(2x + 3)' }, { f: 'Factorise x² − 7x', b: 'x(x − 7)' }, { f: 'How to check a factorisation', b: 'Expand it back out' }
    ],
    gens: [
      { id: 'ex-single', level: 1, make() { const a = ri(2, 9), b = nz(-9, 9);
        return mc(`Expand ${a}(${lin(1, b)})`, lin(a, a * b), [lin(a, b), lin(1, a * b), lin(a, -a * b), `${a + 1}x ${b < 0 ? '−' : '+'} ${Math.abs(b)}`], [`Multiply both terms by ${a}.`, `${a} × x = ${a}x`, `${a} × ${br(b)} = ${show(a * b)}`, `= ${lin(a, a * b)}`]); } },
      { id: 'ex-neg', level: 2, make() { const a = -ri(2, 6), b = nz(-8, 8);
        return mc(`Expand ${show(a)}(${lin(1, b)})`, lin(a, a * b), [lin(a, -a * b), lin(-a, a * b), lin(a, b), lin(-a, -a * b)], [`Multiply both terms by ${show(a)}.`, `${show(a)} × x = ${show(a)}x`, `${show(a)} × ${br(b)} = ${show(a * b)} (watch the signs)`, `= ${lin(a, a * b)}`], { marks: 1 }); } },
      { id: 'ex-double', level: 2, make() { const a = nz(-7, 7), b = nz(-7, 7); const B = a + b, C = a * b; if (B === 0) return this.make();
        const right = expr([[1, 'x²'], [B, 'x'], [C, '']]);
        return mc(`Expand and simplify (${lin(1, a)})(${lin(1, b)})`, right, [expr([[1, 'x²'], [C, '']]), expr([[1, 'x²'], [C, 'x'], [B, '']]), expr([[1, 'x²'], [B, 'x'], [-C, '']]), expr([[2, 'x'], [C, '']])],
          [`x × x = x²`, `x × ${br(b)} = ${expr([[b, 'x']])} and ${br(a)} × x = ${expr([[a, 'x']])}`, `${br(a)} × ${br(b)} = ${show(C)}`, `Collect: ${right}`], { marks: 2 }); } },
      { id: 'fac-num', level: 1, make() { const k = ri(2, 6), a = ri(2, 5), b = nz(-7, 7); if (Math.abs(b) % a === 0 && a > 1 && b % a === 0) return this.make(); if (gcd(a, Math.abs(b)) !== 1) return this.make();
        return mc(`Factorise fully ${lin(k * a, k * b)}`, `${k}(${lin(a, b)})`, [`${k}(${lin(a, k * b)})`, `${k * a}(x ${b < 0 ? '−' : '+'} ${Math.abs(b)})`, `${k}(${lin(a, -b)})`, `${k + 1}(${lin(a, b)})`],
          [`Biggest number that divides ${k * a} and ${Math.abs(k * b)}: ${k}`, `${k * a}x ÷ ${k} = ${a}x, ${show(k * b)} ÷ ${k} = ${show(b)}`, `${k}(${lin(a, b)})`, `Check: expand it back.`]); } },
      { id: 'fac-var', level: 3, make() { const k = pick([1, 2, 3]), a = ri(1, 3), b = nz(-9, 9); if (gcd(a, Math.abs(b)) !== 1) return this.make();
        const front = k === 1 ? 'x' : `${k}x`; const q = expr([[k * a, 'x²'], [k * b, 'x']]);
        return mc(`Factorise fully ${q}`, `${front}(${lin(a, b)})`, [`x(${expr([[k * a, 'x'], [k * b, '']])})`, (k === 1 ? `x(${lin(a, b * 2)})` : `${k}(${expr([[a, 'x²'], [b, 'x']])})`), `${front}(${lin(a, -b)})`, `${front}²(${lin(a, b)})`].filter(o => o !== `${front}(${lin(a, b)})`),
          [`Every term has ${k === 1 ? 'an x' : `${k} and x`} in it.`, `Take out ${front}: ${q} = ${front}(${lin(a, b)})`, `"Fully" means nothing more can come out.`, `Answers like x(${expr([[k * a, 'x'], [k * b, '']])}) are only partly factorised — they'd lose a mark.`], { marks: 2 }); } },
      { id: 'ex-two', level: 3, make() { const a = ri(2, 5), b = nz(-6, 6), c = ri(2, 5), d = nz(-6, 6); const X = a + c, K = a * b + c * d; if (K === 0) return this.make();
        return mc(`Expand and simplify ${a}(${lin(1, b)}) + ${c}(${lin(1, d)})`, lin(X, K), [lin(X, b + d), lin(a * c, K), lin(X, a * b - c * d), lin(X - 1, K), lin(X + 1, K), lin(X, K + 2), lin(X, -K)],
          [`${a}(${lin(1, b)}) = ${lin(a, a * b)}`, `${c}(${lin(1, d)}) = ${lin(c, c * d)}`, `Collect x terms: ${a}x + ${c}x = ${X}x`, `Collect numbers: ${show(a * b)} + ${br(c * d)} = ${show(K)}`, `= ${lin(X, K)}`], { marks: 2 }); } }
    ]
  };
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; }

  /* ---------- 4. Solving linear equations ---------- */
  const linear = {
    id: 'lineq', title: 'Solving Linear Equations', grade: '3–4', spec: ['A17', 'A21'],
    blurb: 'Balance-method solving, from one step to brackets, fractions and word problems.',
    videos: [V('9FuR91H8EVU', 'Solving equations — part 1', ['le-one', 'le-two']), V('PR1jgcArwWo', 'Solving equations — part 2', ['le-neg', 'le-brackets']), V('zLXZ9JoOq84', 'Solving equations — part 3', ['le-frac', 'le-word'])],
    cards: [
      { title: 'The balance rule', lines: ['Whatever you do to one side, do to the other.', 'Use inverse operations to get x on its own.', '+ ↔ −    × ↔ ÷'] },
      { title: 'Two steps', lines: ['3x + 5 = 20', '−5 both sides: 3x = 15', '÷3 both sides: x = 5'] },
      { title: 'x on both sides', lines: ['5x − 8 = 2x + 7', '−2x: 3x − 8 = 7', '+8: 3x = 15', '÷3: x = 5'] },
      { title: 'Brackets & fractions', lines: ['Brackets: expand first. 3(x + 4) = 27 → 3x + 12 = 27', 'Fractions: multiply both sides by the bottom.', '(x + 5) ÷ 3 = 4 → x + 5 = 12 → x = 7'] },
      { title: 'Word problems', lines: ['Call the unknown x.', 'Turn the words into an equation.', 'Solve it, then answer the question in words.'] }
    ],
    flash: [
      { f: 'Solve x + 9 = 15', b: 'x = 6' }, { f: 'Solve 4x = 36', b: 'x = 9' }, { f: 'Solve 2x − 3 = 11', b: 'x = 7' },
      { f: 'Solve 3(x − 1) = 12', b: 'x = 5' }, { f: 'Solve x ÷ 4 = 6', b: 'x = 24' }, { f: 'The golden rule', b: 'Do the same to both sides' }
    ],
    gens: [
      { id: 'le-one', level: 1, make() { const x = ri(2, 15), k = pick(['add', 'mult', 'div']);
        if (k === 'add') { const a = ri(3, 20); return num(`Solve x + ${a} = ${x + a}`, x, [`Subtract ${a} from both sides.`, `x = ${x + a} − ${a} = ${x}`]); }
        if (k === 'mult') { const a = ri(2, 9); return num(`Solve ${a}x = ${a * x}`, x, [`Divide both sides by ${a}.`, `x = ${a * x} ÷ ${a} = ${x}`]); }
        const a = ri(2, 6); return num(`Solve x ÷ ${a} = ${x}`, x * a, [`Multiply both sides by ${a}.`, `x = ${x} × ${a} = ${x * a}`]); } },
      { id: 'le-two', level: 1, make() { const x = nz(-6, 12), a = ri(2, 9), b = nz(-15, 15); const r = a * x + b;
        return num(`Solve ${lin(a, b)} = ${show(r)}`, x, [`${b > 0 ? 'Subtract' : 'Add'} ${Math.abs(b)} on both sides: ${a}x = ${show(r - b)}`, `Divide by ${a}: x = ${show(x)}`]); } },
      { id: 'le-neg', level: 2, make() { const x = nz(-6, 10), c = ri(1, 5), a = c + ri(1, 5), b = nz(-12, 12), d = (a - c) * x + b; if (d === 0) return this.make();
        return num(`Solve ${lin(a, b)} = ${lin(c, d)}`, x, [`Subtract ${c}x from both sides: ${lin(a - c, b)} = ${show(d)}`, `${b > 0 ? 'Subtract' : 'Add'} ${Math.abs(b)}: ${a - c === 1 ? '' : a - c}x = ${show(d - b)}`, `x = ${show(x)}`], { marks: 3 }); } },
      { id: 'le-brackets', level: 2, make() { const x = nz(-5, 10), a = ri(2, 6), b = nz(-8, 8); const r = a * (x + b);
        return num(`Solve ${a}(${lin(1, b)}) = ${show(r)}`, x, [`Expand: ${lin(a, a * b)} = ${show(r)}`, `${a * b > 0 ? 'Subtract' : 'Add'} ${Math.abs(a * b)}: ${a}x = ${show(r - a * b)}`, `÷ ${a}: x = ${show(x)}`], { marks: 2 }); } },
      { id: 'le-frac', level: 3, make() { const d = ri(2, 6), a = pick([1, 2, 3]), x = ri(1, 12), b = nz(-9, 9); const top = a * x + b; if (top % d !== 0) return this.make(); const r = top / d;
        return num(`Solve (${lin(a, b)}) ÷ ${d} = ${show(r)}`, x, [`× ${d} both sides: ${lin(a, b)} = ${show(top)}`, `${b > 0 ? '−' : '+'} ${Math.abs(b)}: ${a === 1 ? '' : a}x = ${show(top - b)}`, `x = ${show(x)}`], { marks: 3 }); } },
      { id: 'le-word', level: 3, make() {
        if (Math.random() < .5) { const x = ri(3, 20), a = ri(2, 6), b = ri(2, 15); const r = a * x - b;
          return num(`I think of a number. I multiply it by ${a} and subtract ${b}. The answer is ${r}. What was my number?`, x, [`Let the number be x: ${a}x − ${b} = ${r}`, `+${b}: ${a}x = ${r + b}`, `÷${a}: x = ${x}`], { marks: 3 }); }
        const x = ri(2, 12), k = ri(1, 3), c = ri(1, 9); const P = 2 * ((x + c) + k * x);
        return num(`A rectangle has length (x + ${c}) cm and width ${k === 1 ? '' : k}x cm. Its perimeter is ${P} cm. Find x.`, x, [`Perimeter = 2(length + width) = 2(${k + 1}x + ${c})`, `${2 * (k + 1)}x + ${2 * c} = ${P}`, `${2 * (k + 1)}x = ${P - 2 * c}`, `x = ${x}`], { marks: 4 }); } }
    ]
  };

  /* ---------- 5. Formulae & rearranging ---------- */
  const formulae = {
    id: 'formulae', title: 'Formulae & Rearranging', grade: '3–5', spec: ['A5', 'A6'],
    blurb: 'Writing formulae, changing the subject, and identities.',
    videos: [V('_BYxuxEIZqw', 'How to rearrange formulas', ['fm-rearr', 'fm-rearr-num']), V('QvxWrYtzrtM', 'Expressions vs equations (and identities)', ['fm-write', 'fm-identity'])],
    cards: [
      { title: 'Writing a formula', lines: ['Pens cost p pence each. Cost of n pens:', 'C = np', 'Use the letters the question gives you.'] },
      { title: 'Changing the subject', lines: ['Get the new letter on its own — like solving.', 'y = 3x + 2', '−2: y − 2 = 3x', '÷3: x = (y − 2) / 3'] },
      { title: 'Undo in reverse order', lines: ['Undo + and − first, then × and ÷.', 'Undo a square with a square root.', 'A = πr² → r = √(A/π)'] },
      { title: 'Identities', lines: ['≡ means true for EVERY value.', '2(x + 3) ≡ 2x + 6', 'To prove one: expand/simplify one side until it matches.'] }
    ],
    flash: [
      { f: 'Make x the subject: y = x + 7', b: 'x = y − 7' }, { f: 'Make x the subject: y = 5x', b: 'x = y/5' }, { f: 'Make t the subject: v = u + at', b: 't = (v − u)/a' },
      { f: 'Undo x² with…', b: 'a square root' }, { f: 'Cost of n items at £c each', b: 'C = nc' }, { f: 'Symbol for identity', b: '≡' }
    ],
    gens: [
      { id: 'fm-write', level: 1, make() { const items = pick([['Pens cost p pence each.', 'the total cost C, in pence, of n pens', 'C = np', ['C = n + p', 'C = p/n', 'n = Cp']], ['Tickets cost £t each.', 'the total cost C, in pounds, of k tickets', 'C = kt', ['C = k + t', 'C = t/k', 'k = Ct']], ['A bag of sweets weighs b grams.', 'the total weight W, in grams, of s bags', 'W = sb', ['W = s + b', 'W = b/s', 's = Wb']]]);
        return mc(`${items[0]} Write a formula for ${items[1]}.`, items[2], items[3], [`Total = number of items × amount for each one.`, `${items[2]}`]); } },
      { id: 'fm-rearr', level: 2, make() { const opts = [
          [`y = 3x + 2`, 'x', 'x = (y − 2)/3', ['x = (y + 2)/3', 'x = y/3 − 2', 'x = 3(y − 2)'], ['Subtract 2: y − 2 = 3x', 'Divide by 3: x = (y − 2)/3']],
          [`v = u + at`, 't', 't = (v − u)/a', ['t = (v + u)/a', 't = v − u − a', 't = a(v − u)'], ['Subtract u: v − u = at', 'Divide by a: t = (v − u)/a']],
          [`P = 2l + 2w`, 'l', 'l = (P − 2w)/2', ['l = P − w', 'l = (P + 2w)/2', 'l = P/2 − 2w'], ['Subtract 2w: P − 2w = 2l', 'Divide by 2: l = (P − 2w)/2']],
          [`A = πr²`, 'r', 'r = √(A/π)', ['r = A/(2π)', 'r = √A − π', 'r = (A/π)²'], ['Divide by π: A/π = r²', 'Square root: r = √(A/π)']],
          [`y = (x − 4)/5`, 'x', 'x = 5y + 4', ['x = 5y − 4', 'x = (y + 4)/5', 'x = 5(y − 4)'], ['Multiply by 5: 5y = x − 4', 'Add 4: x = 5y + 4']]];
        const o = pick(opts); return mc(`Make ${o[1]} the subject of ${o[0]}`, o[2], o[3], o[4].concat(['Undo the operations in reverse order, doing the same to both sides.']), { marks: 2 }); } },
      { id: 'fm-rearr-num', level: 2, make() { const x = ri(2, 12), a = ri(2, 9), b = nz(-9, 9); const y = a * x + b;
        return num(`y = ${lin(a, b)}. Find x when y = ${show(y)}.`, x, [`${show(y)} = ${lin(a, b)}`, `${b > 0 ? '−' : '+'}${Math.abs(b)}: ${a}x = ${show(y - b)}`, `x = ${x}`]); } },
      { id: 'fm-identity', level: 3, make() { const a = ri(2, 6), b = ri(1, 7), c = ri(1, 4);
        const right = `${a}(x + ${b}) − ${c}x ≡ ${lin(a - c, a * b)}`;
        return mc(`Which of these is a true identity?`, right, [`${a}(x + ${b}) − ${c}x ≡ ${lin(a - c, b)}`, `${a}(x + ${b}) − ${c}x ≡ ${lin(a + c, a * b)}`, `${a}(x + ${b}) − ${c}x ≡ ${lin(a - c, a * b + c)}`],
          [`Expand: ${a}(x + ${b}) = ${lin(a, a * b)}`, `Subtract ${c}x: ${lin(a - c, a * b)}`, `That matches the right-hand side for every x, so it's an identity.`], { marks: 2 }); } }
    ]
  };

  /* ---------- 6. Sequences ---------- */
  const seq = {
    id: 'seq', title: 'Sequences', grade: '2–4', spec: ['A23', 'A24', 'A25'],
    blurb: 'Term-to-term rules, nth terms and special sequences.',
    videos: [V('871OBfK5o2M', 'Arithmetic vs geometric sequences', ['sq-next', 'sq-rule', 'sq-geo', 'sq-type']), V('RAjTpz3yQ3Q', 'The nth term', ['sq-nth', 'sq-term', 'sq-isin'])],
    cards: [
      { title: 'Arithmetic', lines: ['Add or subtract the same amount each time.', '5, 8, 11, 14 … (+3)'] },
      { title: 'Geometric', lines: ['Multiply by the same amount each time.', '3, 6, 12, 24 … (×2)'] },
      { title: 'Special sequences', lines: ['Square: 1, 4, 9, 16, 25', 'Cube: 1, 8, 27, 64', 'Triangular: 1, 3, 6, 10, 15', 'Fibonacci: add the previous two: 1, 1, 2, 3, 5, 8'] },
      { title: 'Finding the nth term', lines: ['5, 8, 11, 14', 'Difference = 3 → 3n', '3n gives 3, 6, 9 … we need 2 more', 'nth term = 3n + 2'] },
      { title: 'Is it in the sequence?', lines: ['Set the nth term equal to the number and solve.', '3n + 2 = 100 → n = 32.67…', 'Not a whole number → NOT in the sequence.'] }
    ],
    flash: [
      { f: 'Next term: 4, 9, 14, 19', b: '24' }, { f: 'nth term of 2, 4, 6, 8', b: '2n' }, { f: 'nth term of 5, 8, 11', b: '3n + 2' },
      { f: 'Triangular numbers', b: '1, 3, 6, 10, 15' }, { f: 'Geometric sequence rule', b: 'Multiply by the same number' }, { f: '10th term of 4n − 1', b: '39' }
    ],
    gens: [
      { id: 'sq-next', level: 1, make() { const a = nz(-10, 20), d = nz(-6, 9); const t = [0, 1, 2, 3].map(i => a + i * d);
        return num(`What is the next term? ${t.map(show).join(', ')}, …`, a + 4 * d, [`Difference: ${d > 0 ? '+' : '−'}${Math.abs(d)} each time.`, `${show(t[3])} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ${show(a + 4 * d)}`]); } },
      { id: 'sq-rule', level: 1, make() { const a = ri(1, 20), d = nz(-7, 9); const t = [0, 1, 2, 3].map(i => a + i * d); const r = d > 0 ? `Add ${d}` : `Subtract ${-d}`;
        return mc(`What is the term-to-term rule? ${t.map(show).join(', ')}, …`, r, [d > 0 ? `Subtract ${d}` : `Add ${-d}`, `Multiply by ${Math.abs(d)}`, `Add ${Math.abs(d) + 1}`, `Add ${a}`], [`Compare each term with the one before.`, `${show(t[0])} → ${show(t[1])} is ${d > 0 ? '+' : '−'}${Math.abs(d)}`, `Rule: ${r}`]); } },
      { id: 'sq-geo', level: 2, make() { const a = ri(1, 6), r = pick([2, 3, 10]); const t = [0, 1, 2, 3].map(i => a * Math.pow(r, i));
        return num(`Find the next term: ${t.map(show).join(', ')}, …`, a * Math.pow(r, 4), [`This is geometric: × ${r} each time.`, `${show(t[3])} × ${r} = ${show(a * Math.pow(r, 4))}`]); } },
      { id: 'sq-nth', level: 2, make() { const d = nz(-5, 7), c = nz(-8, 10); const t = [1, 2, 3, 4].map(n => d * n + c); const right = lin(d, c, 'n');
        return mc(`Find the nth term of ${t.map(show).join(', ')}, …`, right, [lin(1, d, 'n'), lin(d, c + d, 'n'), lin(d, -c, 'n'), lin(c, d, 'n'), lin(d, c + 1, 'n'), lin(d + 1, c, 'n'), lin(d, c - d, 'n')],
          [`Difference: ${show(d)} → start with ${expr([[d, 'n']])}`, `${expr([[d, 'n']])} gives ${[1, 2, 3].map(n => show(d * n)).join(', ')} …`, `We need ${c > 0 ? c + ' more' : -c + ' less'} each time.`, `nth term = ${right}`], { marks: 2 }); } },
      { id: 'sq-term', level: 2, make() { const d = nz(-6, 8), c = nz(-9, 9), n = pick([10, 20, 50, 100]);
        return num(`The nth term of a sequence is ${lin(d, c, 'n')}. Work out the ${n}th term.`, d * n + c, [`Put n = ${n}: ${d} × ${n} ${c < 0 ? '−' : '+'} ${Math.abs(c)}`, `= ${show(d * n)} ${c < 0 ? '−' : '+'} ${Math.abs(c)} = ${show(d * n + c)}`]); } },
      { id: 'sq-isin', level: 3, make() { const d = ri(2, 7), c = nz(-5, 8), N = ri(40, 150); const n = (N - c) / d, isIn = Number.isInteger(n) && n >= 1;
        return mc(`Is ${N} a term in the sequence with nth term ${lin(d, c, 'n')}?`, isIn ? `Yes — it is term ${n}` : 'No', isIn ? ['No', `Yes — it is term ${n + 1}`, `Yes — it is term ${N - d}`] : [`Yes — it is term ${Math.round(n)}`, `Yes — it is term ${Math.floor(n)}`, `Yes — it is term ${Math.ceil(n) + 1}`, `Yes — it is term ${N}`],
          [`Set ${lin(d, c, 'n')} = ${N}`, `${d}n = ${N - c}`, `n = ${fix(n)}`, isIn ? `A whole number, so yes: term ${n}.` : `Not a whole number, so ${N} is not in the sequence.`], { marks: 2 }); } },
      { id: 'sq-type', level: 3, make() { const o = pick([['1, 4, 9, 16, 25', 'Square numbers'], ['1, 3, 6, 10, 15', 'Triangular numbers'], ['1, 1, 2, 3, 5, 8', 'Fibonacci'], ['1, 8, 27, 64', 'Cube numbers'], ['2, 6, 18, 54', 'Geometric'], ['7, 11, 15, 19', 'Arithmetic']]);
        return mc(`What type of sequence is ${o[0]}, …?`, o[1], ['Square numbers', 'Triangular numbers', 'Fibonacci', 'Cube numbers', 'Geometric', 'Arithmetic'].filter(x => x !== o[1]).sort(() => Math.random() - .5),
          [`Square: n². Cube: n³. Triangular: add 2, 3, 4…`, `Fibonacci: add the two before. Arithmetic: + same. Geometric: × same.`, `${o[0]} → ${o[1]}`]); } }
    ]
  };

  /* ---------- 7. Coordinates & straight lines ---------- */
  const coords = {
    id: 'coords', title: 'Coordinates & Straight Lines', grade: '2–4', spec: ['A8', 'A9'],
    blurb: 'Coordinates in all four quadrants, plotting lines and midpoints.',
    videos: [V('VM3i6-gvKSA', 'Plotting a line with a table', ['co-table', 'co-on', 'co-yint']), V('4w4RbiHvwuk', 'Straight-line equations you need to know', ['co-hv', 'co-xint', 'co-through']), V('MpJUxVl_Egw', 'Midpoint of a line', ['co-mid'])],
    cards: [
      { title: 'Coordinates', lines: ['(x, y): along the corridor, then up the stairs.', 'x first (across), y second (up/down).', 'Negative x → left. Negative y → down.'] },
      { title: 'Plotting a line', lines: ['Make a table of x values.', 'Work out y for each with the equation.', 'Plot the points, join with a ruler.'] },
      { title: 'Special lines', lines: ['x = 3 is VERTICAL.', 'y = 3 is HORIZONTAL.', 'y = x goes diagonally up through (0, 0).'] },
      { title: 'Crossing the axes', lines: ['y-axis: put x = 0. y = 2x + 3 crosses at (0, 3).', 'x-axis: put y = 0 and solve.'] },
      { title: 'Midpoint', lines: ['Add the x values and halve. Add the y values and halve.', '(2, 5) and (8, −1) → (5, 2)'] }
    ],
    flash: [
      { f: 'Which comes first in (x, y)?', b: 'x — across' }, { f: 'x = 4 is a … line', b: 'Vertical' }, { f: 'y = −2 is a … line', b: 'Horizontal' },
      { f: 'Where does y = 5x − 3 cross the y-axis?', b: '(0, −3)' }, { f: 'Midpoint of (0, 0) and (6, 4)', b: '(3, 2)' }, { f: 'To find the x-axis crossing…', b: 'Put y = 0 and solve' }
    ],
    gens: [
      { id: 'co-table', level: 1, make() { const m = nz(-4, 5), c = nz(-6, 6), x = nz(-4, 5);
        return num(`y = ${lin(m, c)}. What is y when x = ${show(x)}?`, m * x + c, [`Substitute: y = ${m} × ${br(x)} ${c < 0 ? '−' : '+'} ${Math.abs(c)}`, `= ${show(m * x)} ${c < 0 ? '−' : '+'} ${Math.abs(c)} = ${show(m * x + c)}`]); } },
      { id: 'co-on', level: 1, make() { const m = nz(-3, 4), c = nz(-5, 5), x = ri(1, 5); const good = `(${x}, ${show(m * x + c)})`;
        return mc(`Which point lies on the line y = ${lin(m, c)}?`, good, [[x, m * x + c + 1], [m * x + c, x], [x + 1, m * x + c], [x, m * x - c], [x - 1, m * x + c], [x + 2, m * x + c + 1]].filter(([px, py]) => py !== m * px + c).map(([px, py]) => `(${show(px)}, ${show(py)})`),
          [`Test each point: put its x into the equation.`, `x = ${x}: y = ${m} × ${x} ${c < 0 ? '−' : '+'} ${Math.abs(c)} = ${show(m * x + c)}`, `So ${good} is on the line.`]); } },
      { id: 'co-hv', level: 1, make() { const k = nz(-6, 6); const dir = pick(['horizontal', 'vertical']); const right = dir === 'horizontal' ? `y = ${show(k)}` : `x = ${show(k)}`;
        return mc(`Which of these lines is ${dir}?`, right, [dir === 'horizontal' ? `x = ${show(k)}` : `y = ${show(k)}`, `y = x`, `y = ${show(k)}x`, `y = −x`],
          [`y = a number: every point has that y → horizontal.`, `x = a number: every point has that x → vertical.`, `Answer: ${right}`]); } },
      { id: 'co-mid', level: 2, make() { const x1 = ri(-6, 8), y1 = ri(-6, 8), dx = 2 * ri(-5, 5), dy = 2 * ri(-5, 5); if (dx === 0 && dy === 0) return this.make(); const x2 = x1 + dx, y2 = y1 + dy, mx = x1 + dx / 2, my = y1 + dy / 2;
        const P = (a, b) => `(${show(a)}, ${show(b)})`;
        return mc(`Find the midpoint of ${P(x1, y1)} and ${P(x2, y2)}`, P(mx, my), [P(dx / 2, dy / 2), P(x1 + x2, y1 + y2), P(my, mx), P(mx, my + 1), P(mx + 1, my), P(mx - 1, my - 1)],
          [`Add the x values and halve: (${show(x1)} + ${br(x2)}) ÷ 2 = ${show(mx)}`, `Add the y values and halve: (${show(y1)} + ${br(y2)}) ÷ 2 = ${show(my)}`, `Midpoint ${P(mx, my)}`], { marks: 2 }); } },
      { id: 'co-yint', level: 2, make() { const m = nz(-5, 6), c = nz(-9, 9);
        return num(`The line y = ${lin(m, c)} crosses the y-axis at (0, k). Find k.`, c, [`On the y-axis, x = 0.`, `y = ${m} × 0 ${c < 0 ? '−' : '+'} ${Math.abs(c)} = ${show(c)}`]); } },
      { id: 'co-xint', level: 3, make() { const m = nz(-4, 5), x = nz(-6, 6), c = -m * x; if (c === 0) return this.make();
        return num(`The line y = ${lin(m, c)} crosses the x-axis at (h, 0). Find h.`, x, [`On the x-axis, y = 0: ${lin(m, c)} = 0`, `${m}x = ${show(-c)}`, `x = ${show(x)}`], { marks: 2 }); } },
      { id: 'co-through', level: 3, make() { const m = nz(-4, 5), c = nz(-6, 6), x2 = ri(1, 4); const right = `y = ${lin(m, c)}`;
        return mc(`Which line passes through (0, ${show(c)}) and (${x2}, ${show(m * x2 + c)})?`, right, [`y = ${lin(c, m)}`, `y = ${lin(m, -c)}`, `y = ${lin(-m, c)}`, `y = ${lin(m + 1, c)}`],
          [`Through (0, ${show(c)}) → crosses the y-axis at ${show(c)}.`, `Gradient = change in y ÷ change in x = ${show(m * x2)} ÷ ${x2} = ${show(m)}`, `${right}`], { marks: 2 }); } }
    ]
  };

  const SRC = [
    { name: 'Physics & Maths Tutor', note: 'Edexcel topic questions + mark schemes', url: 'https://www.physicsandmathstutor.com/maths-revision/gcse-questions-edexcel/' },
    { name: 'Corbettmaths', note: 'Videos, practice questions, 5-a-day', url: 'https://corbettmaths.com/contents/' },
    { name: 'Maths Genie', note: 'Exam questions by topic and grade', url: 'https://www.mathsgenie.co.uk/' }
  ];
  const r3 = [notation, subs, expand, linear, formulae, seq, coords];
  r3.forEach(t => { t.sources = SRC; });
  const M = window.MU_CONTENT && window.MU_CONTENT.maths;
  if (M) { const reg = M.regions.find(r => r.id === 'r3'); reg.topics = r3; reg.built = true; }
})();
