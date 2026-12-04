/* Mario's Universe — Maths Region 8 (part 1): Grade 7–9 Summit — number & algebra (Edexcel 1MA1: N7, N8, N10, N15, N16, A4, A7, A11, A13, A15, A18, R15) */
(function () {
  const { ri, nz, pick, shuffle, fix, round, show, br, gcd, sup, num, mc, expr, lin, V } = window.MUQ;
  const frac = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? show(n) : `${n < 0 ? '−' : ''}${Math.abs(n)}/${d}`; };
  const fval = s => { s = String(s).replace(/−/g, '-'); const [a, b] = s.split('/').map(Number); return b ? a / b : a; };
  const fsame = (x, y) => Math.abs(fval(x) - fval(y)) < 1e-9;
  const SQF = [2, 3, 5, 6, 7, 10, 11, 13];
  const rt = (k, m) => k === 1 ? `√${m}` : `${k}√${m}`;
  const P = (x, y) => `(${show(x)}, ${show(y)})`;
  const sq = (p) => `(${lin(1, p)})²`;

  const surds = {
    id: 'surds', title: 'Surds', grade: '7–8', spec: ['N8'],
    blurb: 'Simplifying, adding, multiplying, expanding brackets and rationalising.',
    videos: [V('wzAotwNPhm8', 'Surds — part 1', ['su-simplify', 'su-mult']), V('ApPCgZWxzro', 'Surds — part 2', ['su-add', 'su-expand']), V('-5Z0xfYr0yE', 'Surds — part 3', ['su-ration', 'su-square'])],
    cards: [
      { title: 'What a surd is', lines: ['A square root that isn\'t a whole number: √2, √3, √5…', 'Leaving it as a surd keeps the answer EXACT.'] },
      { title: 'The two rules', lines: ['√a × √b = √(ab)', '√a ÷ √b = √(a/b)', '√a × √a = a'] },
      { title: 'Simplifying', lines: ['Find the biggest square factor.', '√50 = √25 × √2 = 5√2', '√72 = √36 × √2 = 6√2'] },
      { title: 'Adding', lines: ['Only LIKE surds add: 3√2 + 5√2 = 8√2', 'Simplify first: √12 + √27 = 2√3 + 3√3 = 5√3'] },
      { title: 'Rationalising', lines: ['Get the surd off the bottom.', 'Multiply top and bottom by the surd:', '6/√3 = 6√3/3 = 2√3'] },
      { title: 'Expanding', lines: ['(3 + √2)(3 − √2) = 9 − 2 = 7', '(1 + √5)² = 1 + 2√5 + 5 = 6 + 2√5'] }
    ],
    flash: [
      { f: 'Simplify √18', b: '3√2' }, { f: 'Simplify √48', b: '4√3' }, { f: '√5 × √5', b: '5' }, { f: '√3 × √12', b: '6' },
      { f: '2√7 + 3√7', b: '5√7' }, { f: 'Rationalise 1/√2', b: '√2/2' }, { f: '(4 + √3)(4 − √3)', b: '13' }
    ],
    gens: [
      { id: 'su-simplify', level: 1, make() { const m = pick(SQF.slice(0, 6)), k = ri(2, 7), n = k * k * m;
        return mc(`Simplify √${n}`, rt(k, m), [rt(m, k), rt(k * k, m), rt(k, k * m), rt(2 * k, m), rt(k - 1, m), rt(k + 1, m)], [`Biggest square factor of ${n}: ${k * k}`, `√${n} = √${k * k} × √${m} = ${k}√${m}`], { marks: 1, same: (x, y) => { const v = s => { const r = s.match(/^(\d*)√(\d+)$/); return (r[1] ? +r[1] : 1) * Math.sqrt(+r[2]); }; return Math.abs(v(x) - v(y)) < 1e-9; } }); } },
      { id: 'su-mult', level: 1, make() { const m = pick(SQF), a = ri(1, 5), b = ri(2, 5); const ans = a * b * m;
        return num(`Work out ${rt(a, m)} × ${rt(b, m)}`, ans, [`Multiply the numbers: ${a} × ${b} = ${a * b}`, `√${m} × √${m} = ${m}`, `${a * b} × ${m} = ${ans}`], { marks: 1 }); } },
      { id: 'su-add', level: 2, make() { const m = pick(SQF.slice(0, 5)), p = ri(1, 5), q = ri(2, 6); if (p === q) return this.make(); const sub = Math.random() < .35 && p !== q;
        const r = sub ? Math.abs(p - q) : p + q, big = Math.max(p, q), small = Math.min(p, q); const A = sub ? big : p, B = sub ? small : q;
        return mc(`Simplify √${A * A * m} ${sub ? '−' : '+'} √${B * B * m}`, rt(r, m), [`√${sub ? A * A * m - B * B * m : A * A * m + B * B * m}`, rt(sub ? A + B : Math.abs(A - B) || r + 1, m), rt(r, 2 * m), rt(r * r, m), rt(r + 1, m)],
          [`√${A * A * m} = ${rt(A, m)}`, `√${B * B * m} = ${rt(B, m)}`, `${rt(A, m)} ${sub ? '−' : '+'} ${rt(B, m)} = ${rt(r, m)}`], { marks: 2, same: (x, y) => x === y }); } },
      { id: 'su-expand', level: 2, make() { const a = ri(2, 9), m = pick(SQF); if (a * a === m) return this.make();
        return num(`Expand and simplify (${a} + √${m})(${a} − √${m})`, a * a - m, [`First × first: ${a} × ${a} = ${a * a}`, `The middle terms cancel: −${a}√${m} + ${a}√${m} = 0`, `√${m} × −√${m} = −${m}`, `${a * a} − ${m} = ${show(a * a - m)}`], { marks: 2 }); } },
      { id: 'su-ration', level: 3, make() { const m = pick(SQF.slice(0, 6)), t = ri(1, 6), k = m * t;
        return mc(`Rationalise the denominator and simplify: ${k}/√${m}`, rt(t, m), [`${k}√${m}`, rt(k, m) + `/${m * m}`, `√${m}/${k}`, rt(m, t), rt(t + 1, m), `${t}`],
          [`Multiply top and bottom by √${m}:`, `${k}√${m} / ${m}`, `${k} ÷ ${m} = ${t} → ${rt(t, m)}`], { marks: 2 }); } },
      { id: 'su-square', level: 3, make() { const a = ri(1, 6), m = pick(SQF), s = pick([1, -1]); const c = a * a + m, d = 2 * a;
        const ans = `${c} ${s < 0 ? '−' : '+'} ${rt(d, m)}`;
        return mc(`Expand and simplify (${a} ${s < 0 ? '−' : '+'} √${m})²`, ans, [`${a * a - m} ${s < 0 ? '−' : '+'} ${rt(d, m)}`, `${c}`, `${c} ${s < 0 ? '−' : '+'} ${rt(a, m)}`, `${c} ${s < 0 ? '+' : '−'} ${rt(d, m)}`, `${a * a} ${s < 0 ? '−' : '+'} ${rt(d, m)}`],
          [`(${a} ${s < 0 ? '−' : '+'} √${m})(${a} ${s < 0 ? '−' : '+'} √${m})`, `= ${a * a} ${s < 0 ? '−' : '+'} ${rt(a, m)} ${s < 0 ? '−' : '+'} ${rt(a, m)} + ${m}`, `= ${ans}`], { marks: 2 }); } }
    ]
  };

  // display helpers for recurring decimals: a dot above each recurring digit
  const dot = d => String(d).split('').map(c => c + '̇').join('');
  const recurring = {
    id: 'recur', title: 'Recurring Decimals', grade: '6–8', spec: ['N10'],
    blurb: 'Which fractions recur, and turning recurring decimals into fractions.',
    videos: [V('zNe2qXCDPIM', 'Fractions to recurring decimals', ['rd-which', 'rd-one']), V('RCnSGUpoKbE', 'Recurring decimals to fractions', ['rd-two', 'rd-mixed'])],
    cards: [
      { title: 'Notation', lines: ['A dot over a digit means it repeats.', '0.3̇ = 0.333…', '0.1̇2̇ = 0.121212…'] },
      { title: 'Terminating or recurring?', lines: ['Simplify the fraction first.', 'Denominator has only 2s and 5s as prime factors → terminates.', 'Any other prime (3, 7, 11…) → recurs.'] },
      { title: 'Into a fraction (1 digit repeats)', lines: ['x = 0.444…', '10x = 4.444…', 'Subtract: 9x = 4 → x = 4/9'] },
      { title: 'Two digits repeat', lines: ['x = 0.272727…', '100x = 27.2727…', '99x = 27 → x = 27/99 = 3/11'] },
      { title: 'Repeat starts later', lines: ['x = 0.1666…', '100x = 16.666…  and  10x = 1.666…', '90x = 15 → x = 15/90 = 1/6'] }
    ],
    flash: [
      { f: '0.3̇ as a fraction', b: '1/3' }, { f: '0.7̇ as a fraction', b: '7/9' }, { f: '0.1̇8̇ as a fraction', b: '18/99 = 2/11' },
      { f: 'Does 3/8 terminate or recur?', b: 'Terminates (8 = 2³) — 0.375' }, { f: 'Does 5/12 terminate or recur?', b: 'Recurs (12 has a factor 3)' }, { f: '0.16̇ as a fraction', b: '1/6' }
    ],
    gens: [
      { id: 'rd-one', level: 1, make() { const d = ri(1, 8);
        return mc(`Write 0.${dot(d)} (that is, 0.${String(d).repeat(3)}…) as a fraction in its simplest form.`, frac(d, 9), [frac(d, 10), `${d}/99`, frac(d, 100), frac(d + 1, 9), frac(9, d * 10)],
          [`x = 0.${String(d).repeat(3)}…`, `10x = ${d}.${String(d).repeat(3)}…`, `Subtract: 9x = ${d} → x = ${d}/9${gcd(d, 9) > 1 ? ' = ' + frac(d, 9) : ''}`], { marks: 2, same: fsame }); } },
      { id: 'rd-two', level: 2, make() { const a = ri(0, 9), b = ri(1, 9); if (a === b) return this.make(); const n = 10 * a + b; const s = `${a}${b}`;
        return mc(`Show that 0.${dot(s)} (0.${s.repeat(3)}…) can be written as a fraction. Which fraction is it, in its simplest form?`, frac(n, 99), [frac(n, 100), frac(n, 90), frac(n, 9), frac(n + 1, 99), frac(n, 999)],
          [`x = 0.${s}${s}…`, `100x = ${n}.${s}${s}…`, `Subtract: 99x = ${n} → x = ${n}/99${gcd(n, 99) > 1 ? ' = ' + frac(n, 99) : ''}`], { marks: 2, same: fsame }); } },
      { id: 'rd-mixed', level: 3, make() { const a = ri(1, 8), b = ri(1, 9); if (a === b) return this.make(); const n = 10 * a + b - a;
        return mc(`Write 0.${a}${dot(b)} (0.${a}${String(b).repeat(4)}…) as a fraction in its simplest form.`, frac(n, 90), [frac(10 * a + b, 99), frac(10 * a + b, 90), frac(n, 99), frac(b, 9), frac(n + 1, 90)],
          [`x = 0.${a}${String(b).repeat(3)}…`, `100x = ${a}${b}.${String(b).repeat(3)}… and 10x = ${a}.${String(b).repeat(3)}…`, `Subtract: 90x = ${10 * a + b} − ${a} = ${n}`, `x = ${n}/90${gcd(n, 90) > 1 ? ' = ' + frac(n, 90) : ''}`], { marks: 3, same: fsame }); } },
      { id: 'rd-which', level: 2, make() { const term = shuffle([[1, 8], [3, 4], [7, 20], [9, 25], [3, 16], [11, 40], [7, 50], [13, 20], [1, 5], [17, 80]]).slice(0, 3); const rec = pick([[1, 3], [2, 7], [5, 6], [4, 9], [7, 12], [1, 11], [5, 13], [7, 15], [3, 14], [11, 30]]);
        return mc(`Which of these fractions gives a RECURRING decimal?`, `${rec[0]}/${rec[1]}`, term.map(t => `${t[0]}/${t[1]}`),
          [`Look at the denominator (fraction already simplified).`, `Only 2s and 5s → terminates. Any other prime → recurs.`, `${rec[1]} has a prime factor other than 2 or 5 → ${rec[0]}/${rec[1]} recurs.`]); } }
    ]
  };

  const bounds = {
    id: 'bounds', title: 'Upper & Lower Bounds', grade: '6–8', spec: ['N15', 'N16'],
    blurb: 'Error intervals, truncation, and bounds in calculations.',
    videos: [],
    cards: [
      { title: 'Bounds', lines: ['Rounded to the nearest 10 → could be 5 either side.', '"Half the unit" up and down.', '7.4 (1 d.p.): lower 7.35, upper 7.45'] },
      { title: 'Error interval', lines: ['7.35 ≤ x < 7.45', 'Lower bound: ≤. Upper bound: <.'] },
      { title: 'Truncation', lines: ['Truncated = chopped off, not rounded.', 'Truncated to 1 d.p. as 4.7 → 4.7 ≤ x < 4.8'] },
      { title: 'Calculations', lines: ['Biggest answer for + and ×: upper × upper.', 'Biggest for ÷: upper ÷ LOWER.', 'Biggest for −: upper − LOWER.'] }
    ],
    flash: [
      { f: '60 to the nearest 10: lower bound', b: '55' }, { f: '3.2 to 1 d.p.: upper bound', b: '3.25' }, { f: 'Error interval for 8 (nearest whole)', b: '7.5 ≤ x < 8.5' },
      { f: 'Maximum of a ÷ b uses…', b: 'Upper a ÷ lower b' }, { f: 'Minimum of a − b uses…', b: 'Lower a − upper b' }, { f: '5.9 truncated to 1 d.p.: interval', b: '5.9 ≤ x < 6' }
    ],
    gens: [
      { id: 'bd-basic', level: 1, make() { const o = pick([['the nearest 10', 10, ri(3, 99) * 10], ['the nearest whole number', 1, ri(2, 99)], ['1 decimal place', 0.1, fix(ri(11, 199) / 10)], ['the nearest 100', 100, ri(2, 60) * 100]]); const ask = pick(['lower', 'upper']);
        const h = fix(o[1] / 2), v = ask === 'lower' ? fix(o[2] - h) : fix(o[2] + h);
        return num(`A length is ${show(o[2])} m, rounded to ${o[0]}. What is its ${ask} bound, in m?`, v, [`Half of ${show(o[1])} is ${show(h)}.`, `${ask === 'lower' ? 'Lower' : 'Upper'} bound = ${show(o[2])} ${ask === 'lower' ? '−' : '+'} ${show(h)} = ${show(v)}`]); } },
      { id: 'bd-interval', level: 2, make() { const o = pick([['1 decimal place', 0.1, fix(ri(11, 199) / 10)], ['2 decimal places', 0.01, fix(ri(101, 999) / 100)], ['the nearest 10', 10, ri(3, 99) * 10]]); const h = fix(o[1] / 2), lo = fix(o[2] - h), hi = fix(o[2] + h);
        return mc(`x = ${show(o[2])}, rounded to ${o[0]}. Write down the error interval for x.`, `${show(lo)} ≤ x < ${show(hi)}`, [`${show(lo)} < x ≤ ${show(hi)}`, `${show(o[2])} ≤ x < ${show(fix(o[2] + o[1]))}`, `${show(fix(o[2] - o[1]))} ≤ x < ${show(fix(o[2] + o[1]))}`, `${show(lo)} ≤ x ≤ ${show(hi)}`],
          [`Half the unit: ${show(h)} either side.`, `Lower bound ${show(lo)} (included, ≤), upper bound ${show(hi)} (not included, <).`], { marks: 2 }); } },
      { id: 'bd-trunc', level: 2, make() { const v = fix(ri(11, 199) / 10), up = fix(v + 0.1);
        return mc(`A number x is truncated to 1 decimal place. The result is ${show(v)}. Write down the error interval for x.`, `${show(v)} ≤ x < ${show(up)}`, [`${show(fix(v - 0.05))} ≤ x < ${show(fix(v + 0.05))}`, `${show(fix(v - 0.1))} < x ≤ ${show(v)}`, `${show(v)} < x ≤ ${show(up)}`, `${show(v)} ≤ x ≤ ${show(up)}`],
          [`Truncating chops digits off — it never rounds up.`, `So x is at least ${show(v)} but less than ${show(up)}.`], { marks: 2 }); } },
      { id: 'bd-calc', level: 3, make() { const a = ri(4, 20), b = ri(3, 15), ask = pick(['upper', 'lower']); const A = ask === 'upper' ? a + .5 : a - .5, B = ask === 'upper' ? b + .5 : b - .5;
        return num(`A rectangle measures ${a} cm by ${b} cm, each to the nearest cm. Work out the ${ask} bound for its area, in cm².`, fix(A * B), [`${ask === 'upper' ? 'Upper' : 'Lower'} bounds of the sides: ${A} and ${B}`, `${A} × ${B} = ${show(fix(A * B))} cm²`], { marks: 2 }); } },
      { id: 'bd-speed', level: 3, make() { const d = ri(10, 60) * 10, t = ri(30, 90), ask = pick(['upper', 'lower']); const D = ask === 'upper' ? d + 5 : d - 5, T = ask === 'upper' ? t - .5 : t + .5; const v = round(D / T, 2);
        return num(`A runner covers ${d} m (to the nearest 10 m) in ${t} s (to the nearest second). Work out the ${ask} bound for the speed, in m/s, to 2 decimal places.`, v,
          [`Speed = distance ÷ time.`, ask === 'upper' ? `Biggest: upper distance ÷ LOWER time = ${D} ÷ ${T}` : `Smallest: lower distance ÷ UPPER time = ${D} ÷ ${T}`, `= ${(D / T).toFixed(5)}… = ${v.toFixed(2)} m/s`], { marks: 3 }); } }
    ]
  };

  const fracIdx = {
    id: 'fracidx', title: 'Fractional & Negative Indices', grade: '7–8', spec: ['N6', 'N7'],
    blurb: 'Roots as powers, negative fractional powers, and the index laws.',
    videos: [V('DvNYkbafpIY', 'Powers — part 6', null)],
    cards: [
      { title: 'Negative', lines: ['Means "1 over".', '5⁻² = 1/25'] },
      { title: 'Fraction', lines: ['a^(1/2) means a to the power ½.', 'Bottom of the fraction = the root.', '25^(1/2) = √25 = 5', '8^(1/3) = ∛8 = 2'] },
      { title: 'Both at once', lines: ['Root first, then power, then flip if negative.', '8^(2/3) = (∛8)² = 2² = 4', '8^(−2/3) = 1/4'] },
      { title: 'Fractions', lines: ['(4/9)^(1/2) = 2/3', '(4/9)^(−1/2) = 3/2 (flip!)'] },
      { title: 'Index laws', lines: ['xᵃ × xᵇ = xᵃ⁺ᵇ', 'xᵃ ÷ xᵇ = xᵃ⁻ᵇ', '(xᵃ)ᵇ = xᵃᵇ', 'x⁰ = 1'] }
    ],
    flash: [
      { f: '16^(1/2)', b: '4' }, { f: '27^(1/3)', b: '3' }, { f: '27^(2/3)', b: '9' }, { f: '4^(−1/2)', b: '1/2' },
      { f: '(x³)⁴', b: 'x¹²' }, { f: 'x⁵ ÷ x⁻²', b: 'x⁷' }, { f: '(25/4)^(−1/2)', b: '2/5' }
    ],
    gens: [
      { id: 'fi-root', level: 1, make() { const n = pick([2, 2, 3, 3, 4]), r = n === 2 ? ri(2, 12) : n === 3 ? ri(2, 6) : ri(2, 3); const b = Math.pow(r, n);
        return num(`Work out ${b}^(1/${n})`, r, [`A power of 1/${n} means the ${n === 2 ? 'square' : n === 3 ? 'cube' : n + 'th'} root.`, `${r}${n === 2 ? '²' : n === 3 ? '³' : '⁴'} = ${b}, so the answer is ${r}`]); } },
      { id: 'fi-frac', level: 2, make() { const n = pick([2, 3, 3, 4]), r = n === 2 ? ri(2, 10) : n === 3 ? ri(2, 5) : 2, p = ri(2, n === 4 ? 3 : n === 2 ? 3 : 2); if (gcd(p, n) !== 1) return this.make(); const b = Math.pow(r, n);
        return num(`Work out ${b}^(${p}/${n})`, Math.pow(r, p), [`Root first: ${n === 2 ? '√' : n === 3 ? '∛' : '⁴√'}${b} = ${r}`, `Then the power: ${r}^${p} = ${Math.pow(r, p)}`], { marks: 2 }); } },
      { id: 'fi-negfrac', level: 3, make() { const n = pick([2, 3]), r = n === 2 ? ri(2, 9) : ri(2, 5), p = n === 2 ? pick([1, 3]) : pick([1, 2]); if (n === 2 && p === 3 && r > 5) return this.make(); const b = Math.pow(r, n), v = Math.pow(r, p);
        return mc(`Work out ${b}^(−${p === 1 ? '' : p}${p === 1 ? '1' : ''}/${n}), giving your answer as a fraction.`.replace('(−/', '(−1/'), `1/${v}`, [`${v}`, `−${v}`, `−1/${v}`, `1/${b * p}`, `1/${Math.pow(r, p + 1)}`],
          [`Root: ${n === 2 ? '√' : '∛'}${b} = ${r}`, `Power: ${r}^${p} = ${v}`, `Negative → flip: 1/${v}`], { marks: 2 }); } },
      { id: 'fi-fracbase', level: 3, make() { const a = ri(1, 6), b = ri(2, 7); if (gcd(a, b) !== 1 || a === b) return this.make(); const neg = Math.random() < .6;
        return mc(`Work out (${a * a}/${b * b})^(${neg ? '−' : ''}1/2)`, neg ? frac(b, a) : frac(a, b), [neg ? frac(a, b) : frac(b, a), `${a * a}/${b}`, neg ? `−${frac(a, b)}` : frac(a * a, b * b), frac(a * 2, b * 2 + 1), neg ? `−${frac(b, a)}` : `${a}/${b * b}`],
          [`Square root of top and bottom: √${a * a}/√${b * b} = ${a}/${b}`, neg ? `Negative power → flip: ${frac(b, a)}` : `Answer: ${frac(a, b)}`], { marks: 2, same: fsame }); } },
      { id: 'fi-laws', level: 2, make() { const k = pick(['mul', 'div', 'pow']), a = nz(-5, 9), b = nz(-5, 6);
        if (k === 'mul') return num(`x${sup(a)} × x${sup(b)} = xⁿ. Find n.`, a + b, [`Multiplying → add the powers.`, `${show(a)} + ${br(b)} = ${show(a + b)}`]);
        if (k === 'div') return num(`x${sup(a)} ÷ x${sup(b)} = xⁿ. Find n.`, a - b, [`Dividing → subtract the powers.`, `${show(a)} − ${br(b)} = ${show(a - b)}`]);
        return num(`(x${sup(a)})${sup(b)} = xⁿ. Find n.`, a * b, [`Power of a power → multiply.`, `${show(a)} × ${br(b)} = ${show(a * b)}`]); } }
    ]
  };

  const ctsq = {
    id: 'ctsq', title: 'Completing the Square & the Quadratic Formula', grade: '7–8', spec: ['A11', 'A18'],
    blurb: 'Solving any quadratic — exact surds, decimals and turning points.',
    videos: [V('maejPmUzqpM', 'The quadratic formula', ['qf-solve', 'qf-disc']), V('ov3r4hXBU98', 'Completing the square — part 1', ['cq-form', 'cq-tp']), V('qaF2CTijjJQ', 'Completing the square — part 2', ['cq-solve'])],
    cards: [
      { title: 'Quadratic formula', lines: ['ax² + bx + c = 0', 'x = (−b ± √(b² − 4ac)) / 2a', 'It\'s on the formula sheet? NO — learn it.'] },
      { title: 'Use it when…', lines: ['It won\'t factorise, or', 'the question says "to 2 decimal places".'] },
      { title: 'The discriminant', lines: ['b² − 4ac > 0 → two solutions', '= 0 → one (repeated) solution', '< 0 → no real solutions'] },
      { title: 'Completing the square', lines: ['x² + bx + c = (x + b/2)² − (b/2)² + c', 'x² + 6x + 1 = (x + 3)² − 9 + 1 = (x + 3)² − 8'] },
      { title: 'Turning point', lines: ['y = (x + p)² + q has its minimum at (−p, q).', 'Sign of p flips; q stays.'] }
    ],
    flash: [
      { f: 'The quadratic formula', b: 'x = (−b ± √(b² − 4ac)) / 2a' }, { f: 'x² + 4x + 1 in completed-square form', b: '(x + 2)² − 3' }, { f: 'Turning point of y = (x − 5)² + 2', b: '(5, 2)' },
      { f: 'b² − 4ac < 0 means…', b: 'No real solutions' }, { f: 'Solve (x + 1)² = 7', b: 'x = −1 ± √7' }, { f: 'x² − 10x + 30 completed', b: '(x − 5)² + 5' }
    ],
    gens: [
      { id: 'cq-form', level: 2, make() { const p = nz(-6, 6), c = ri(-12, 15); const b = 2 * p, q = c - p * p;
        const f = (pp, qq) => `${sq(pp)}${qq === 0 ? '' : qq < 0 ? ' − ' + Math.abs(qq) : ' + ' + qq}`;
        return mc(`Write ${expr([[1, 'x²'], [b, 'x'], [c, '']])} in the form (x + p)² + q`, f(p, q), [f(b, q), f(p, c), f(-p, q), f(p, c + p * p), f(b, c - b * b), f(p, -q)],
          [`Halve the x coefficient: ${show(b)} ÷ 2 = ${show(p)} → ${sq(p)}`, `${sq(p)} gives an extra ${p * p}, so subtract it: ${show(c)} − ${p * p} = ${show(q)}`, `= ${f(p, q)}`], { marks: 2 }); } },
      { id: 'cq-tp', level: 2, make() { const p = nz(-6, 6), q = ri(-10, 10);
        return mc(`What are the coordinates of the turning point of y = ${sq(p)}${q === 0 ? '' : q < 0 ? ' − ' + Math.abs(q) : ' + ' + q}?`, P(-p, q), [P(p, q), P(-p, -q), P(p, -q), P(q, -p), P(-p, q + p * p)],
          [`y = (x + p)² + q has turning point (−p, q).`, `p = ${show(p)}, q = ${show(q)} → ${P(-p, q)}`], { marks: 1 }); } },
      { id: 'cq-solve', level: 3, make() { const p = nz(-6, 6), r = pick([2, 3, 5, 6, 7, 10, 11]); const b = 2 * p, c = p * p - r;
        const ans = `x = ${show(-p)} ± √${r}`;
        return mc(`Solve ${expr([[1, 'x²'], [b, 'x'], [c, '']])} = 0 by completing the square. Give exact answers.`, ans, [`x = ${show(p)} ± √${r}`, `x = ${show(-p)} ± ${r}`, `x = ${show(-p)} ± √${r + p * p}`, `x = ${show(-b)} ± √${r}`, `x = ${show(p)} ± ${r}`],
          [`${sq(p)} − ${p * p} ${c < 0 ? '−' : '+'} ${Math.abs(c)} = 0`, `${sq(p)} = ${r}`, `x ${p < 0 ? '−' : '+'} ${Math.abs(p)} = ±√${r}`, ans], { marks: 3 }); } },
      { id: 'qf-solve', level: 3, make() { const a = ri(1, 4), b = nz(-9, 9), c = nz(-9, 9); const disc = b * b - 4 * a * c; if (disc <= 0 || Number.isInteger(Math.sqrt(disc))) return this.make(); const ask = pick(['larger', 'smaller']);
        const x1 = (-b + Math.sqrt(disc)) / (2 * a), x2 = (-b - Math.sqrt(disc)) / (2 * a); const v = round(ask === 'larger' ? x1 : x2, 2);
        return num(`Solve ${expr([[a, 'x²'], [b, 'x'], [c, '']])} = 0. Give the ${ask} solution to 2 decimal places.`, v,
          [`a = ${a}, b = ${show(b)}, c = ${show(c)}`, `b² − 4ac = ${b * b} − ${br(4 * a * c)} = ${disc}`, `x = (${show(-b)} ${ask === 'larger' ? '+' : '−'} √${disc}) ÷ ${2 * a} = ${(ask === 'larger' ? x1 : x2).toFixed(5)}…`, `= ${v.toFixed(2)}`], { marks: 3 }); } },
      { id: 'qf-disc', level: 2, make() { const a = ri(1, 3), b = ri(-8, 8), c = ri(-8, 8); const d = b * b - 4 * a * c; const ans = d > 0 ? '2' : d === 0 ? '1' : '0';
        if (Math.random() < .3 && d !== 0) return this.make();
        return mc(`How many real solutions does ${expr([[a, 'x²'], [b, 'x'], [c, '']])} = 0 have?`, ans, ['2', '1', '0', 'Infinitely many'],
          [`Discriminant b² − 4ac = ${b * b} − ${br(4 * a * c)} = ${d}`, d > 0 ? `Positive → 2 solutions.` : d === 0 ? `Zero → 1 (repeated) solution.` : `Negative → no real solutions.`], { marks: 2 }); } }
    ]
  };

  const algfrac = {
    id: 'algfrac', title: 'Algebraic Fractions', grade: '7–9', spec: ['A4', 'A6'],
    blurb: 'Simplifying by factorising, adding, and solving equations with fractions.',
    videos: [],
    cards: [
      { title: 'Simplifying', lines: ['Factorise top AND bottom.', 'Cancel common BRACKETS (never single terms).', '(x² − 9)/(x + 3) = (x + 3)(x − 3)/(x + 3) = x − 3'] },
      { title: 'Adding', lines: ['Common denominator = multiply the bottoms.', '2/(x + 1) + 3/(x + 2)', '= [2(x + 2) + 3(x + 1)] / (x + 1)(x + 2)', '= (5x + 7) / (x + 1)(x + 2)'] },
      { title: 'Solving', lines: ['Multiply everything by the denominators.', '12/(x + 1) = 4 → 12 = 4(x + 1) → x = 2'] }
    ],
    flash: [
      { f: 'Simplify (x² + 5x + 6)/(x + 2)', b: 'x + 3' }, { f: 'Simplify (x² − 16)/(x − 4)', b: 'x + 4' }, { f: 'First step to simplify an algebraic fraction', b: 'Factorise top and bottom' },
      { f: '1/x + 1/(x + 1)', b: '(2x + 1)/x(x + 1)' }, { f: 'Solve 10/(x − 2) = 5', b: 'x = 4' }, { f: 'Can you cancel the x in (x + 3)/x?', b: 'No — only whole factors cancel' }
    ],
    gens: [
      { id: 'af-simp', level: 2, make() { const p = nz(-7, 7), q = nz(-7, 7); if (p === q) return this.make();
        return mc(`Simplify (${expr([[1, 'x²'], [p + q, 'x'], [p * q, '']])}) / (${lin(1, p)})`, lin(1, q), [lin(1, p), lin(1, -q), lin(1, p * q), lin(1, p + q), `x² ${q < 0 ? '−' : '+'} ${Math.abs(q)}`],
          [`Factorise the top: (${lin(1, p)})(${lin(1, q)})`, `Cancel the common bracket (${lin(1, p)}).`, `= ${lin(1, q)}`], { marks: 2 }); } },
      { id: 'af-simp2', level: 3, make() { const a = ri(1, 8), r = nz(-7, 7); if (r === a || r === -a) return this.make();
        const top = `x² − ${a * a}`, bot = expr([[1, 'x²'], [a + r, 'x'], [a * r, '']]);
        return mc(`Simplify fully (${top}) / (${bot})`, `(${lin(1, -a)})/(${lin(1, r)})`, [`(${lin(1, a)})/(${lin(1, r)})`, `(${lin(1, -a)})/(${lin(1, -r)})`, `−${a * a}/${a * r}`, `(${lin(1, r)})/(${lin(1, -a)})`, `(${lin(1, -a)})/(${lin(1, a)})`],
          [`Top: difference of two squares = (x + ${a})(x − ${a})`, `Bottom: (x + ${a})(${lin(1, r)})`, `Cancel (x + ${a}): (${lin(1, -a)})/(${lin(1, r)})`], { marks: 3 }); } },
      { id: 'af-add', level: 3, make() { const a = ri(1, 5), b = ri(1, 5), p = ri(1, 6), q = ri(1, 6); if (p === q) return this.make(); const A = a + b, B = a * q + b * p;
        const den = `(${lin(1, p)})(${lin(1, q)})`;
        return mc(`Write ${a}/(${lin(1, p)}) + ${b}/(${lin(1, q)}) as a single fraction.`, `(${lin(A, B)})/${den}`, [`${A}/(${lin(2, p + q)})`, `(${lin(A, a * p + b * q)})/${den}`, `${A}/${den}`, `(${lin(A, B)})/(${lin(1, p + q)})`, `(${lin(A, B + 1)})/${den}`],
          [`Common denominator: ${den}`, `${a}(${lin(1, q)}) + ${b}(${lin(1, p)})`, `= ${lin(a, a * q)} + ${lin(b, b * p)} = ${lin(A, B)}`, `Answer: (${lin(A, B)})/${den}`], { marks: 3 }); } },
      { id: 'af-solve', level: 2, make() { const m = ri(2, 6), x = nz(-6, 9), p = nz(-5, 5); if (x + p === 0) return this.make(); const k = m * (x + p);
        return num(`Solve ${show(k)}/(${lin(1, p)}) = ${m}`, x, [`Multiply both sides by (${lin(1, p)}): ${show(k)} = ${m}(${lin(1, p)})`, `${show(k)} = ${lin(m, m * p)}`, `${m}x = ${show(k - m * p)} → x = ${show(x)}`], { marks: 3 }); } }
    ]
  };

  const functions = {
    id: 'functions', title: 'Functions: Inverse & Composite', grade: '7–8', spec: ['A7'],
    blurb: 'Function notation, fg(x), and inverse functions.',
    videos: [],
    cards: [
      { title: 'Notation', lines: ['f(x) = 3x + 1 is a rule.', 'f(4) = 3 × 4 + 1 = 13'] },
      { title: 'Composite', lines: ['fg(x) = f(g(x)) — do g FIRST, then f.', 'f(x) = 2x, g(x) = x + 3: fg(1) = f(4) = 8'] },
      { title: 'Inverse', lines: ['f⁻¹ undoes f.', 'Write y = f(x), rearrange to make x the subject, swap to f⁻¹(x).', 'f(x) = 3x − 2 → f⁻¹(x) = (x + 2)/3'] }
    ],
    flash: [
      { f: 'fg(x) means…', b: 'f(g(x)) — do g first' }, { f: 'f(x) = x + 5. f⁻¹(x)?', b: 'x − 5' }, { f: 'f(x) = 2x − 1. f(3)?', b: '5' },
      { f: 'f(x) = 4x. f⁻¹(x)?', b: 'x/4' }, { f: 'f(x) = x², g(x) = x + 1. gf(3)?', b: '10' }, { f: 'f(x) = x², g(x) = x + 1. fg(3)?', b: '16' }
    ],
    gens: [
      { id: 'fn-eval', level: 1, make() { const a = nz(-5, 6), b = nz(-9, 9), k = nz(-5, 6), sq2 = Math.random() < .4;
        if (sq2) return num(`f(x) = x² ${b < 0 ? '−' : '+'} ${Math.abs(b)}. Find f(${show(k)}).`, k * k + b, [`Replace x with ${show(k)}: ${br(k)}² ${b < 0 ? '−' : '+'} ${Math.abs(b)}`, `= ${k * k} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${show(k * k + b)}`]);
        return num(`f(x) = ${lin(a, b)}. Find f(${show(k)}).`, a * k + b, [`Replace x with ${show(k)}: ${show(a)} × ${br(k)} ${b < 0 ? '−' : '+'} ${Math.abs(b)}`, `= ${show(a * k + b)}`]); } },
      { id: 'fn-comp', level: 2, make() { const a = nz(-4, 5), b = nz(-6, 6), c = nz(-6, 6), k = nz(-4, 4), order = pick(['fg', 'gf']);
        const f = x => a * x + b, g = x => x * x + c; const inner = order === 'fg' ? g(k) : f(k), out = order === 'fg' ? f(inner) : g(inner);
        return num(`f(x) = ${lin(a, b)} and g(x) = x² ${c < 0 ? '−' : '+'} ${Math.abs(c)}. Find ${order}(${show(k)}).`, out,
          [`${order}(${show(k)}) means ${order[0]}(${order[1]}(${show(k)})) — do ${order[1]} first.`, `${order[1]}(${show(k)}) = ${show(inner)}`, `${order[0]}(${show(inner)}) = ${show(out)}`], { marks: 2 }); } },
      { id: 'fn-compx', level: 3, make() { const a = nz(-4, 5), b = nz(-6, 6), c = nz(-4, 5), d = nz(-6, 6); if (a === 1 && c === 1) return this.make();
        return mc(`f(x) = ${lin(a, b)} and g(x) = ${lin(c, d)}. Find fg(x).`, `fg(x) = ${lin(a * c, a * d + b)}`, [`fg(x) = ${lin(a * c, c * b + d)}`, `fg(x) = ${lin(a + c, b + d)}`, `fg(x) = ${lin(a * c, b * d)}`, `fg(x) = ${lin(a * c, d + b)}`, `fg(x) = ${lin(a * c, a * d - b)}`, `fg(x) = ${lin(a * c, a * d + b + 1)}`, `fg(x) = ${lin(a * c + 1, a * d + b)}`],
          [`fg(x) = f(g(x)) = ${show(a)}(${lin(c, d)}) ${b < 0 ? '−' : '+'} ${Math.abs(b)}`, `= ${lin(a * c, a * d)} ${b < 0 ? '−' : '+'} ${Math.abs(b)}`, `= ${lin(a * c, a * d + b)}`], { marks: 2 }); } },
      { id: 'fn-inv', level: 2, make() { const a = ri(2, 7), b = nz(-9, 9);
        return mc(`f(x) = ${lin(a, b)}. Find f⁻¹(x).`, `f⁻¹(x) = (${lin(1, -b)})/${a}`, [`f⁻¹(x) = (${lin(1, b)})/${a}`, `f⁻¹(x) = ${a}x ${-b < 0 ? '−' : '+'} ${Math.abs(b)}`, `f⁻¹(x) = x/${a} ${-b < 0 ? '−' : '+'} ${Math.abs(b)}`, `f⁻¹(x) = 1/(${lin(a, b)})`],
          [`y = ${lin(a, b)}`, `${b < 0 ? 'Add' : 'Subtract'} ${Math.abs(b)}: y ${-b < 0 ? '−' : '+'} ${Math.abs(b)} = ${a}x`, `Divide by ${a}: x = (${lin(1, -b, 'y')})/${a}`, `So f⁻¹(x) = (${lin(1, -b)})/${a}`], { marks: 2 }); } },
      { id: 'fn-invval', level: 3, make() { const a = ri(2, 7), b = nz(-9, 9), x = nz(-6, 8); const k = a * x + b;
        return num(`f(x) = ${lin(a, b)}. Find f⁻¹(${show(k)}).`, x, [`f⁻¹(${show(k)}) is the x where f(x) = ${show(k)}.`, `${lin(a, b)} = ${show(k)} → ${a}x = ${show(k - b)} → x = ${show(x)}`], { marks: 2 }); } }
    ]
  };

  const transf = {
    id: 'graphtrans', title: 'Graph Transformations', grade: '8–9', spec: ['A12', 'A13'],
    blurb: 'Translating and reflecting y = f(x), and where points move to.',
    videos: [],
    cards: [
      { title: 'Outside the bracket — vertical', lines: ['y = f(x) + a → up by a.', 'Translation by the vector (0 over a).', 'y = −f(x) → reflect in the x-axis.'] },
      { title: 'Inside the bracket — horizontal (and backwards!)', lines: ['y = f(x + a) → LEFT by a.', 'Translation by (−a over 0).', 'y = f(−x) → reflect in the y-axis.'] },
      { title: 'Moving a point', lines: ['(2, 5) on y = f(x).', 'y = f(x) + 3 → (2, 8)', 'y = f(x − 4) → (6, 5)', 'y = −f(x) → (2, −5)', 'y = f(−x) → (−2, 5)'] }
    ],
    flash: [
      { f: 'y = f(x) + 4', b: 'Translate up 4: (0 over 4)' }, { f: 'y = f(x + 2)', b: 'Translate left 2: (−2 over 0)' }, { f: 'y = f(x − 3)', b: 'Translate right 3: (3 over 0)' },
      { f: 'y = −f(x)', b: 'Reflect in the x-axis' }, { f: 'y = f(−x)', b: 'Reflect in the y-axis' }, { f: '(1, 4) under y = f(x) − 2', b: '(1, 2)' }
    ],
    gens: [
      { id: 'gt-describe', level: 2, make() { const a = ri(1, 6), k = pick(['up', 'down', 'left', 'right', 'refx', 'refy']);
        const T = (x, y) => `Translation by (${show(x)} over ${show(y)})`;
        const map = { up: [`y = f(x) + ${a}`, T(0, a)], down: [`y = f(x) − ${a}`, T(0, -a)], left: [`y = f(x + ${a})`, T(-a, 0)], right: [`y = f(x − ${a})`, T(a, 0)], refx: ['y = −f(x)', 'Reflection in the x-axis'], refy: ['y = f(−x)', 'Reflection in the y-axis'] }[k];
        return mc(`Describe the single transformation that maps y = f(x) onto ${map[0]}.`, map[1], [T(0, a), T(0, -a), T(a, 0), T(-a, 0), 'Reflection in the x-axis', 'Reflection in the y-axis'].filter(x => x !== map[1]).sort(() => Math.random() - .5),
          [`Outside the bracket → vertical, same direction. Inside → horizontal, opposite direction.`, `A minus outside → reflect in x-axis. Minus inside (−x) → reflect in y-axis.`, `${map[0]}: ${map[1].toLowerCase()}`], { marks: 1 }); } },
      { id: 'gt-point', level: 3, make() { const x = nz(-5, 6), y = nz(-5, 6), a = ri(1, 5), k = pick(['up', 'down', 'left', 'right', 'refx', 'refy']);
        const map = { up: [`y = f(x) + ${a}`, [x, y + a]], down: [`y = f(x) − ${a}`, [x, y - a]], left: [`y = f(x + ${a})`, [x - a, y]], right: [`y = f(x − ${a})`, [x + a, y]], refx: ['y = −f(x)', [x, -y]], refy: ['y = f(−x)', [-x, y]] }[k];
        return mc(`The point ${P(x, y)} lies on the curve y = f(x). What point does it move to on the curve ${map[0]}?`, P(...map[1]), [P(x + a, y), P(x - a, y), P(x, y + a), P(x, y - a), P(-x, y), P(x, -y), P(-x, -y)].sort(() => Math.random() - .5),
          [`${map[0]}:`, k === 'left' || k === 'right' ? `Inside the bracket → x changes, opposite way to the sign.` : k === 'up' || k === 'down' ? `Outside → y changes, same way as the sign.` : `Reflection: ${k === 'refx' ? 'y changes sign' : 'x changes sign'}.`, `${P(x, y)} → ${P(...map[1])}`], { marks: 1 }); } }
    ]
  };

  const curves = {
    id: 'curves', title: 'Gradients & Areas Under Graphs', grade: '8–9', spec: ['A15', 'R14', 'R15'],
    blurb: 'Rates of change from tangents, acceleration, and distance from area.',
    videos: [],
    cards: [
      { title: 'Gradient = rate of change', lines: ['Distance–time: gradient = speed.', 'Velocity–time: gradient = acceleration.'] },
      { title: 'Curves', lines: ['Draw a tangent at the point.', 'Gradient of the tangent = rate of change there.'] },
      { title: 'Area under velocity–time', lines: ['= distance travelled.', 'Split into triangles, rectangles and trapezia.', 'Trapezium: ½(a + b)h'] },
      { title: 'Estimating area under a curve', lines: ['Split into strips (trapezia), add them up.', 'Curve bends upwards (like y = x²) → trapezia OVERestimate.'] }
    ],
    flash: [
      { f: 'Gradient of a velocity–time graph', b: 'Acceleration' }, { f: 'Area under a velocity–time graph', b: 'Distance travelled' }, { f: 'Gradient of a distance–time graph', b: 'Speed' },
      { f: '0 to 20 m/s in 4 s: acceleration', b: '5 m/s²' }, { f: 'To find the rate of change on a curve…', b: 'Draw a tangent and find its gradient' }, { f: 'Area of a trapezium', b: '½(a + b)h' }
    ],
    gens: [
      { id: 'gc-accel', level: 1, make() { const u = ri(0, 10), t = ri(2, 10), a = pick([0.5, 1, 1.5, 2, 2.5, 3, 4]); const v = fix(u + a * t); if (!Number.isInteger(v)) return this.make();
        return num(`On a velocity–time graph, a car's velocity rises steadily from ${u} m/s to ${v} m/s in ${t} seconds. Work out the acceleration, in m/s².`, a, [`Acceleration = gradient = change in velocity ÷ time`, `(${v} − ${u}) ÷ ${t} = ${show(a)} m/s²`]); } },
      { id: 'gc-dist', level: 2, make() { const u = ri(0, 12), v = ri(u + 2, 30), t = ri(2, 12) * 2;
        return num(`A velocity–time graph is a straight line from ${u} m/s at 0 s to ${v} m/s at ${t} s. Work out the distance travelled in this time, in metres.`, (u + v) / 2 * t, [`Distance = area under the graph (a trapezium).`, `½ × (${u} + ${v}) × ${t} = ${show((u + v) / 2 * t)} m`], { marks: 3 }); } },
      { id: 'gc-tangent', level: 2, make() { const x1 = ri(-3, 3), dx = ri(1, 4), g = nz(-6, 6), y1 = ri(-5, 10); const x2 = x1 + dx, y2 = y1 + g * dx;
        return num(`A tangent is drawn to a curve at x = ${show(x1 + 1)}. The tangent passes through ${P(x1, y1)} and ${P(x2, y2)}. Estimate the rate of change of y at x = ${show(x1 + 1)}.`, g, [`Rate of change = gradient of the tangent.`, `(${show(y2)} − ${br(y1)}) ÷ (${show(x2)} − ${br(x1)}) = ${show(g * dx)} ÷ ${dx} = ${show(g)}`], { marks: 2 }); } },
      { id: 'gc-strips', level: 3, make() { const c = ri(0, 5), n = ri(3, 4); const f = x => x * x + c; let s = 0; const parts = []; for (let i = 0; i < n; i++) { const a = (f(i) + f(i + 1)) / 2; s += a; parts.push(`½(${f(i)} + ${f(i + 1)})`); }
        return num(`Use ${n} strips of equal width to estimate the area under y = x²${c ? ' + ' + c : ''} between x = 0 and x = ${n}.`, s, [`Strips of width 1 — each is a trapezium.`, `y-values: ${Array.from({ length: n + 1 }, (_, i) => f(i)).join(', ')}`, `${parts.join(' + ')} = ${show(s)}`, `(This is an overestimate — the curve bends upwards.)`], { marks: 3 }); } },
      { id: 'gc-meaning', level: 1, make() { const o = pick([['the gradient of a distance–time graph', 'Speed'], ['the gradient of a velocity–time graph', 'Acceleration'], ['the area under a velocity–time graph', 'Distance travelled']]);
        return mc(`What does ${o[0]} represent?`, o[1], shuffle(['Speed', 'Acceleration', 'Distance travelled', 'Time taken'].filter(x => x !== o[1])), [`Distance–time gradient → speed. Velocity–time gradient → acceleration. Velocity–time area → distance.`]); } }
    ]
  };

  window.MU_R8A = [surds, recurring, bounds, fracIdx, ctsq, algfrac, functions, transf, curves];
})();
