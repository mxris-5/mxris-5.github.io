/* Mario's Universe — Maths Region 8 (part 2): Grade 7–9 Summit — geometry, proof, statistics (Edexcel 1MA1: A6, A16, A20, A22, A25, G10, G11, G22, G23, G25, S3, S4, P9) */
(function () {
  const { ri, nz, pick, shuffle, fix, round, show, br, gcd, num, mc, expr, lin, V, register } = window.MUQ;
  const D = Math.PI / 180;
  const frac = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? show(n) : `${n < 0 ? '−' : ''}${Math.abs(n)}/${d}`; };
  const fval = s => { s = String(s).replace(/−/g, '-'); const [a, b] = s.split('/').map(Number); return b ? a / b : a; };
  const fsame = (x, y) => Math.abs(fval(x) - fval(y)) < 1e-9;
  const P = (x, y) => `(${show(x)}, ${show(y)})`;
  const isPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };

  const circleEq = {
    id: 'circleeq', title: 'Circle Equations & Tangents', grade: '8–9', spec: ['A16'],
    blurb: 'x² + y² = r², points on circles, and the equation of a tangent.',
    videos: [],
    cards: [
      { title: 'The equation', lines: ['Circle, centre (0, 0), radius r:', 'x² + y² = r²', 'x² + y² = 49 → radius 7'] },
      { title: 'On, inside or outside?', lines: ['Work out x² + y² for the point.', 'Equal to r² → on. Less → inside. More → outside.'] },
      { title: 'Tangent at a point', lines: ['The tangent is perpendicular to the radius.', '1. Gradient of radius = y ÷ x', '2. Tangent gradient = negative reciprocal', '3. Use y − b = m(x − a)'] },
      { title: 'Shortcut to check', lines: ['Tangent to x² + y² = r² at (a, b):', 'ax + by = r²'] }
    ],
    flash: [
      { f: 'Radius of x² + y² = 36', b: '6' }, { f: 'Equation: centre (0, 0), radius 5', b: 'x² + y² = 25' }, { f: 'A tangent meets the radius at…', b: '90°' },
      { f: 'Is (3, 4) on x² + y² = 25?', b: 'Yes — 9 + 16 = 25' }, { f: 'Radius gradient 2. Tangent gradient?', b: '−1/2' }, { f: 'Tangent to x² + y² = 25 at (3, 4)', b: '3x + 4y = 25' }
    ],
    gens: [
      { id: 'ce-radius', level: 1, make() { const r = ri(2, 15); const ask = Math.random() < .5;
        if (ask) return num(`A circle has equation x² + y² = ${r * r}. What is its radius?`, r, [`x² + y² = r², so r² = ${r * r}`, `r = √${r * r} = ${r}`]);
        return mc(`Write down the equation of the circle with centre (0, 0) and radius ${r}.`, `x² + y² = ${r * r}`, [`x² + y² = ${r}`, `x² + y² = ${2 * r}`, `x + y = ${r}`, `x² − y² = ${r * r}`], [`x² + y² = r²`, `${r}² = ${r * r}`]); } },
      { id: 'ce-on', level: 2, make() { const a = nz(-8, 8), b = nz(-8, 8), s = a * a + b * b, r2 = pick([s, s, s + ri(1, 10), Math.max(1, s - ri(1, 10))]); const ans = s === r2 ? 'On the circle' : s < r2 ? 'Inside the circle' : 'Outside the circle';
        return mc(`Is the point ${P(a, b)} on, inside or outside the circle x² + y² = ${r2}?`, ans, ['On the circle', 'Inside the circle', 'Outside the circle', 'You can\'t tell without a diagram'], [`${br(a)}² + ${br(b)}² = ${a * a} + ${b * b} = ${s}`, s === r2 ? `${s} = ${r2} → on the circle.` : s < r2 ? `${s} < ${r2} → inside.` : `${s} > ${r2} → outside.`]); } },
      { id: 'ce-grad', level: 2, make() { const a = nz(-6, 6), b = nz(-6, 6); const r2 = a * a + b * b;
        return mc(`The point ${P(a, b)} lies on the circle x² + y² = ${r2}. What is the gradient of the tangent at this point?`, frac(-a, b), [frac(b, a), frac(a, b), frac(-b, a), frac(-a, b) === '1' ? '−1' : '1', '0', frac(-2 * a, b), frac(a, 2 * b)],
          [`Gradient of the radius from (0, 0): ${show(b)} ÷ ${show(a)} = ${frac(b, a)}`, `The tangent is perpendicular: negative reciprocal = ${frac(-a, b)}`], { marks: 2, same: fsame }); } },
      { id: 'ce-tangent', level: 3, make() { const a = nz(-6, 6), b = nz(-6, 6); const r2 = a * a + b * b; const E = (p, q, r) => `${expr([[p, 'x'], [q, 'y']])} = ${show(r)}`;
        return mc(`Find the equation of the tangent to x² + y² = ${r2} at the point ${P(a, b)}.`, E(a, b, r2), [E(b, a, r2), E(a, -b, r2), E(a, b, Math.round(Math.sqrt(r2) * 100) / 100), E(-a, b, r2), E(a, b, 0), E(b, -a, 0)],
          [`Radius gradient = ${frac(b, a)}, so tangent gradient = ${frac(-a, b)}`, `y − ${br(b)} = ${frac(-a, b)}(x − ${br(a)})`, `Multiply out and tidy: ${E(a, b, r2)}`], { marks: 3, same: (x, y) => x === y }); } }
    ]
  };

  const iteration = {
    id: 'iteration', title: 'Iteration', grade: '7–8', spec: ['A20'],
    blurb: 'Sign changes, rearranging, and using iterative formulae.',
    videos: [],
    cards: [
      { title: 'Sign change', lines: ['If f(a) and f(b) have different signs, a root lies between a and b.', '(As long as the graph is continuous.)'] },
      { title: 'Rearranging', lines: ['x³ + 4x − 1 = 0', '4x = 1 − x³', 'x = (1 − x³)/4'] },
      { title: 'Iterating', lines: ['xₙ₊₁ = formula in xₙ', 'Type x₀, press =, type the formula with ANS, press = again and again.', 'Don\'t round between steps.'] }
    ],
    flash: [
      { f: 'Sign change between x = 1 and x = 2 means…', b: 'A root lies between 1 and 2' }, { f: 'Rearrange x³ + 2x − 5 = 0 to x = …', b: 'x = (5 − x³)/2' }, { f: 'x₀ = 1, xₙ₊₁ = √(xₙ + 3). x₁?', b: '2' },
      { f: 'On the calculator, use…', b: 'ANS to repeat the formula' }, { f: 'Round between iterations?', b: 'No — only at the end' }, { f: 'The answers settling down means…', b: 'They converge to the root' }
    ],
    gens: [
      { id: 'it-sign', level: 2, make() { const p = ri(1, 6), q = nz(-30, 30); const f = x => x * x * x + p * x + q; let k = null; for (let i = -5; i <= 4; i++) if (f(i) < 0 && f(i + 1) > 0) k = i; if (k === null) return this.make(); const I = j => `between ${show(j)} and ${show(j + 1)}`;
        return mc(`f(x) = ${expr([[1, 'x³'], [p, 'x'], [q, '']])}. Between which two consecutive integers does the root of f(x) = 0 lie?`, I(k), [I(k - 1), I(k + 1), I(k - 2), I(k + 2), I(-k - 1)],
          [`f(${show(k)}) = ${show(f(k))} (negative)`, `f(${show(k + 1)}) = ${show(f(k + 1))} (positive)`, `Sign change → root ${I(k)}.`], { marks: 2 }); } },
      { id: 'it-rearr', level: 2, make() { const p = ri(2, 7), q = ri(1, 9);
        return mc(`Which of these is a correct rearrangement of x³ + ${p}x − ${q} = 0?`, `x = (${q} − x³)/${p}`, [`x = (${q} + x³)/${p}`, `x = (x³ − ${q})/${p}`, `x = ∛(${q} + ${p}x)`, `x = (${p} − x³)/${q}`, `x = ${q} − ${p}x³`],
          [`Get the x term alone: ${p}x = ${q} − x³`, `Divide by ${p}: x = (${q} − x³)/${p}`], { marks: 2 }); } },
      { id: 'it-run', level: 3, make() { const p = ri(2, 12), q = ri(1, 5), x0 = ri(1, 3); const g = x => Math.cbrt(p + q * x); const x1 = g(x0), x2 = g(x1), x3 = g(x2);
        return num(`Using xₙ₊₁ = ∛(${p} + ${q === 1 ? '' : q}xₙ) with x₀ = ${x0}, find x₃ to 3 decimal places.`, round(x3, 3), [`x₁ = ∛(${p} + ${q} × ${x0}) = ${x1.toFixed(6)}…`, `x₂ = ${x2.toFixed(6)}…`, `x₃ = ${x3.toFixed(6)}…`, `= ${round(x3, 3).toFixed(3)}`], { marks: 3 }); } }
    ]
  };

  const qineq = {
    id: 'qineqseq', title: 'Quadratic Inequalities & Sequences', grade: '7–9', spec: ['A22', 'A24', 'A25'],
    blurb: 'Solving quadratic inequalities, quadratic nth terms, geometric and Fibonacci sequences.',
    videos: [],
    cards: [
      { title: 'Quadratic inequalities', lines: ['1. Solve = 0 to find the critical values.', '2. Sketch the U-shaped graph.', '< 0 → between the roots. > 0 → outside the roots.'] },
      { title: 'Example', lines: ['x² − x − 6 < 0', '(x − 3)(x + 2) < 0', '−2 < x < 3'] },
      { title: 'Quadratic nth term', lines: ['Second difference ÷ 2 = coefficient of n².', 'Subtract an² from the sequence; find the linear part.'] },
      { title: 'Geometric & Fibonacci', lines: ['Geometric: multiply by r each time. nth term arⁿ⁻¹.', 'Fibonacci-type: add the two previous terms.'] }
    ],
    flash: [
      { f: 'Solve x² < 9', b: '−3 < x < 3' }, { f: 'Solve x² > 16', b: 'x < −4 or x > 4' }, { f: '(x − 1)(x − 5) < 0', b: '1 < x < 5' },
      { f: 'Second difference 6 → n² coefficient', b: '3' }, { f: 'Next term: 2, 6, 18, 54…', b: '162' }, { f: 'Next term: 1, 1, 2, 3, 5…', b: '8' }
    ],
    gens: [
      { id: 'qi-solve', level: 2, make() { const p = nz(-7, 7), q = nz(-7, 7); if (p === q) return this.make(); const lo = Math.min(p, q), hi = Math.max(p, q), sym = pick(['<', '>', '≤', '≥']);
        const poly = expr([[1, 'x²'], [-(p + q), 'x'], [p * q, '']]); const inc = sym === '≤' || sym === '≥'; const s = inc ? '≤' : '<', g = inc ? '≥' : '>'; const L = show(lo), H = show(hi);
        const between = `${L} ${s} x ${s} ${H}`, outside = `x ${s} ${L} or x ${g} ${H}`;
        const ans = sym === '<' || sym === '≤' ? between : outside;
        return mc(`Solve ${poly} ${sym} 0`, ans, [ans === between ? outside : between, `${show(-hi)} ${s} x ${s} ${show(-lo)}`, `x ${s} ${show(-hi)} or x ${g} ${show(-lo)}`, `x ${s} ${L}`, `x ${g} ${H}`],
          [`Factorise: (${lin(1, -p)})(${lin(1, -q)}) = 0 → x = ${L} or x = ${H}`, `y = ${poly} is a U-shape crossing at ${L} and ${H}.`, sym === '<' || sym === '≤' ? `${sym} 0 → below the axis → between: ${ans}` : `${sym} 0 → above the axis → outside: ${ans}`], { marks: 3 }); } },
      { id: 'qi-count', level: 3, make() { const k = ri(5, 60), sym = pick(['<', '≤']); let c = 0; for (let n = -10; n <= 10; n++) if (sym === '<' ? n * n < k : n * n <= k) c++;
        return num(`How many integers n satisfy n² ${sym} ${k}?`, c, [`Find the biggest whole number whose square is ${sym} ${k}: ${Math.floor(Math.sqrt(sym === '<' ? k - 0.5 : k))}`, `So n goes from −${Math.floor(Math.sqrt(sym === '<' ? k - 0.5 : k))} to ${Math.floor(Math.sqrt(sym === '<' ? k - 0.5 : k))} (including 0).`, `That's ${c} integers.`], { marks: 2 }); } },
      { id: 'sq-nth', level: 3, make() { const a = ri(1, 3), b = ri(-5, 5), c = ri(-6, 6); const T = n => a * n * n + b * n + c; const seq = [1, 2, 3, 4, 5].map(T).map(show).join(', ');
        const f = (A, B, C) => expr([[A, 'n²'], [B, 'n'], [C, '']]);
        return mc(`Find the nth term of the quadratic sequence ${seq}, …`, f(a, b, c), [f(2 * a, b, c), f(a, b + 1, c - 1), f(a, c, b), f(a, -b, c), f(2 * a, b - a, c), f(a, b - 1, c + 1)].filter(x => x !== f(a, b, c)),
          [`First differences: ${[1, 2, 3, 4].map(n => show(T(n + 1) - T(n))).join(', ')}`, `Second difference ${2 * a} → ${a}n²`, `Sequence − ${a}n²: ${[1, 2, 3, 4, 5].map(n => show(T(n) - a * n * n)).join(', ')} → ${lin(b, c, 'n')}`, `nth term = ${f(a, b, c)}`], { marks: 3, same: (x, y) => x === y }); } },
      { id: 'sq-geo', level: 2, make() { const a = ri(1, 5), r = pick([2, 3, -2, 0.5]), n = ri(5, 7); if (r === 0.5 && a * 64 % 1) return this.make(); const A = r === 0.5 ? a * 64 : a; const t = k => fix(A * Math.pow(r, k - 1));
        return num(`A geometric sequence starts ${[1, 2, 3].map(t).map(show).join(', ')}, … Find the ${n}th term.`, t(n), [`Common ratio r = ${show(t(2))} ÷ ${show(t(1))} = ${show(r)}`, `Keep multiplying: ${[1, 2, 3, 4, 5, 6, 7].slice(0, n).map(t).map(show).join(', ')}`, `${n}th term = ${show(t(n))}`]); } },
      { id: 'sq-fib', level: 2, make() { const a = ri(1, 9), b = ri(1, 9), n = ri(6, 8); const s = [a, b]; while (s.length < n) s.push(s[s.length - 1] + s[s.length - 2]);
        return num(`A Fibonacci-type sequence starts ${a}, ${b}, … (each term is the sum of the two before). Find the ${n}th term.`, s[n - 1], [`Add the previous two each time:`, s.join(', '), `${n}th term = ${s[n - 1]}`]); } }
    ]
  };

  const proof = {
    id: 'proof', title: 'Algebraic Proof', grade: '7–9', spec: ['A6'],
    blurb: 'Even, odd, consecutive numbers, and disproving with a counterexample.',
    videos: [V('gPRsK8kKi7Q', 'Proof — part 1', ['pf-forms', 'pf-consec']), V('5jXHWWtB_FE', 'Proof — part 2', ['pf-diff', 'pf-counter'])],
    cards: [
      { title: 'The building blocks', lines: ['Any integer: n', 'Even: 2n.  Odd: 2n + 1', 'Consecutive: n, n + 1, n + 2', 'Multiple of 5: 5n'] },
      { title: 'How to prove', lines: ['1. Write it with n.', '2. Expand and simplify.', '3. Factorise to show the property: 3(n + 1) is a multiple of 3.', '4. Write a conclusion sentence.'] },
      { title: 'Example', lines: ['(n + 1)² − (n − 1)²', '= n² + 2n + 1 − (n² − 2n + 1)', '= 4n → always a multiple of 4'] },
      { title: 'Disproving', lines: ['One counterexample is enough.', '"All primes are odd" — false: 2 is prime and even.'] }
    ],
    flash: [
      { f: 'General even number', b: '2n' }, { f: 'General odd number', b: '2n + 1' }, { f: 'Two consecutive odd numbers', b: '2n + 1 and 2n + 3' },
      { f: 'n + (n + 1) + (n + 2) =', b: '3n + 3 = 3(n + 1)' }, { f: 'To disprove a statement you need…', b: 'One counterexample' }, { f: '(n + 2)² − (n − 2)² =', b: '8n' }
    ],
    gens: [
      { id: 'pf-forms', level: 1, make() { const o = pick([['an even number', '2n'], ['an odd number', '2n + 1'], ['a multiple of 5', '5n'], ['two consecutive integers', 'n and n + 1'], ['two consecutive even numbers', '2n and 2n + 2'], ['two consecutive odd numbers', '2n + 1 and 2n + 3']]);
        return mc(`n is an integer. Which expression always represents ${o[0]}?`, o[1], shuffle(['2n', '2n + 1', '5n', 'n and n + 1', '2n and 2n + 2', '2n + 1 and 2n + 3', 'n + 2', 'n and 2n'].filter(x => x !== o[1])), [`Even = 2n, odd = 2n + 1. Consecutive means one after another.`, `${o[0]}: ${o[1]}`]); } },
      { id: 'pf-consec', level: 2, make() { const k = pick([3, 4, 5]); const t = k * (k - 1) / 2; const terms = Array.from({ length: k }, (_, i) => i ? `(n + ${i})` : 'n').join(' + ');
        return mc(`Simplify ${terms}`, `${k}n + ${t}`, [`${k}n + ${k}`, `${k}n`, `n + ${t}`, `${k}n + ${t + 1}`, `${k + 1}n + ${t}`],
          [`Collect the n's: ${k}n. Collect the numbers: ${Array.from({ length: k - 1 }, (_, i) => i + 1).join(' + ')} = ${t}`, `= ${k}n + ${t}`, k === 4 ? `= 2(2n + 3), so the sum of 4 consecutive integers is always even (but not always a multiple of 4).` : `= ${k}(n + ${t / k}), so the sum of ${k} consecutive integers is always a multiple of ${k}.`]); } },
      { id: 'pf-diff', level: 3, make() { const a = ri(1, 6), b = pick([1, 2]); const L = b === 1 ? 'n' : '2n';
        return mc(`Expand and simplify (${L} + ${a})² − (${L} − ${a})²`, `${4 * a * b}n`, ['0', `${2 * a * a}`, `${2 * a * b}n`, `2${b === 1 ? '' : '(2n)'}${b === 1 ? 'n²' : '²'} + ${2 * a * a}`, `${4 * a}n`, `${8 * a * b}n`].filter(x => x !== `${4 * a * b}n`),
          [`(${L} + ${a})² = ${b === 1 ? 'n²' : '4n²'} + ${2 * a * b}n + ${a * a}`, `(${L} − ${a})² = ${b === 1 ? 'n²' : '4n²'} − ${2 * a * b}n + ${a * a}`, `Subtract: ${4 * a * b}n — so it's always a multiple of ${4 * a * b}.`], { marks: 3 }); } },
      { id: 'pf-counter', level: 2, make() { const o = pick(['prime', 'pos']);
        if (o === 'prime') { const ps = [1, 2, 3, 5, 6, 8, 9, 11].filter(n => isPrime(2 * n + 1)); const cs = [4, 7, 10, 12, 13].filter(n => !isPrime(2 * n + 1)); const c = pick(cs); const opts = shuffle(ps).slice(0, 4).map(n => `n = ${n}`);
          return mc(`Which value of n shows that "2n + 1 is always prime" is FALSE?`, `n = ${c}`, opts, [`Try it: 2 × ${c} + 1 = ${2 * c + 1}`, `${2 * c + 1} is not prime (${2 * c + 1} = ${(() => { for (let i = 2; ; i++) if ((2 * c + 1) % i === 0) return i + ' × ' + (2 * c + 1) / i; })()}).`, `One counterexample disproves the statement.`]); }
        return mc(`"x² is always greater than x." Which value of x shows this is FALSE?`, pick(['x = 0.5', 'x = 1', 'x = 0']), ['x = 2', 'x = 3', 'x = −1', 'x = −2', 'x = 10'], [`Try it: for 0 ≤ x ≤ 1, x² is NOT bigger than x.`, `e.g. 0.5² = 0.25, which is less than 0.5. 1² = 1, which is equal.`, `One counterexample disproves the statement.`]); } }
    ]
  };

  const sineRule = {
    id: 'sinecos', title: 'Sine Rule, Cosine Rule & ½ab sin C', grade: '7–8', spec: ['G22', 'G23'],
    blurb: 'Trigonometry for triangles that aren\'t right-angled.',
    videos: [V('MBKmLYqjCLE', 'Area of a triangle (½ab sin C)', ['tr-area'])],
    cards: [
      { title: 'Labelling', lines: ['Side a is opposite angle A, b opposite B, c opposite C.'] },
      { title: 'Sine rule', lines: ['a/sin A = b/sin B = c/sin C', 'Use when you have a side AND its opposite angle.'] },
      { title: 'Cosine rule', lines: ['a² = b² + c² − 2bc cos A', 'Use with 2 sides + the angle between, or all 3 sides.', 'cos A = (b² + c² − a²) / 2bc'] },
      { title: 'Area', lines: ['Area = ½ab sin C', 'Two sides and the angle BETWEEN them.'] }
    ],
    flash: [
      { f: 'Sine rule', b: 'a/sin A = b/sin B' }, { f: 'Cosine rule (side)', b: 'a² = b² + c² − 2bc cos A' }, { f: 'Area of any triangle', b: '½ab sin C' },
      { f: 'All three sides, want an angle →', b: 'Cosine rule' }, { f: 'A side and its opposite angle known →', b: 'Sine rule' }, { f: 'Two sides and included angle, want the area →', b: '½ab sin C' }
    ],
    gens: [
      { id: 'tr-area', level: 1, make() { const a = ri(4, 20), b = ri(4, 20), C = ri(20, 150); const v = round(0.5 * a * b * Math.sin(C * D), 1);
        return num(`A triangle has sides ${a} cm and ${b} cm with an angle of ${C}° between them. Find its area to 1 decimal place, in cm².`, v, [`Area = ½ab sin C`, `= ½ × ${a} × ${b} × sin ${C}° = ${(0.5 * a * b * Math.sin(C * D)).toFixed(4)}…`, `= ${v.toFixed(1)} cm²`], { marks: 2 }); } },
      { id: 'tr-sinside', level: 2, make() { const A = ri(25, 100), B = ri(25, 150 - A), b = ri(5, 20); const v = round(b * Math.sin(A * D) / Math.sin(B * D), 1);
        return num(`In triangle ABC, angle A = ${A}°, angle B = ${B}° and side b = ${b} cm. Find side a to 1 decimal place, in cm.`, v, [`Sine rule: a/sin A = b/sin B`, `a = ${b} × sin ${A}° ÷ sin ${B}°`, `= ${(b * Math.sin(A * D) / Math.sin(B * D)).toFixed(4)}… = ${v.toFixed(1)} cm`], { marks: 3 }); } },
      { id: 'tr-sinangle', level: 3, make() { const B = ri(40, 120), b = ri(10, 20), a = ri(3, b - 1); const s = a * Math.sin(B * D) / b; const A = Math.asin(s) / D; const v = round(A, 1);
        return num(`In triangle ABC, a = ${a} cm, b = ${b} cm and angle B = ${B}°. Angle A is acute. Find angle A to 1 decimal place, in degrees.`, v, [`Sine rule: sin A / a = sin B / b`, `sin A = ${a} × sin ${B}° ÷ ${b} = ${s.toFixed(5)}…`, `A = sin⁻¹(${s.toFixed(5)}…) = ${A.toFixed(4)}… = ${v.toFixed(1)}°`], { marks: 3 }); } },
      { id: 'tr-cosside', level: 2, make() { const b = ri(4, 20), c = ri(4, 20), A = ri(20, 140); const a2 = b * b + c * c - 2 * b * c * Math.cos(A * D); const v = round(Math.sqrt(a2), 1);
        return num(`In triangle ABC, b = ${b} cm, c = ${c} cm and angle A = ${A}°. Find side a to 1 decimal place, in cm.`, v, [`Cosine rule: a² = b² + c² − 2bc cos A`, `a² = ${b * b} + ${c * c} − 2 × ${b} × ${c} × cos ${A}° = ${a2.toFixed(4)}…`, `a = ${Math.sqrt(a2).toFixed(4)}… = ${v.toFixed(1)} cm`], { marks: 3 }); } },
      { id: 'tr-cosangle', level: 3, make() { const a = ri(4, 15), b = ri(4, 15), c = ri(Math.abs(a - b) + 1, a + b - 1); const cosC = (a * a + b * b - c * c) / (2 * a * b); const C = Math.acos(cosC) / D; const v = round(C, 1);
        return num(`A triangle has sides a = ${a} cm, b = ${b} cm and c = ${c} cm. Find angle C (opposite side c) to 1 decimal place, in degrees.`, v, [`cos C = (a² + b² − c²) / 2ab`, `= (${a * a} + ${b * b} − ${c * c}) / ${2 * a * b} = ${cosC.toFixed(5)}…`, `C = cos⁻¹(…) = ${C.toFixed(4)}… = ${v.toFixed(1)}°`], { marks: 3 }); } },
      { id: 'tr-which', level: 1, make() { const o = pick([['all three sides, and want an angle', 'Cosine rule'], ['two sides and the angle between them, and want the third side', 'Cosine rule'], ['two angles and one side, and want another side', 'Sine rule'], ['two sides and the angle between them, and want the area', '½ab sin C']]);
        return mc(`In a triangle that is NOT right-angled, you know ${o[0]}. Which should you use?`, o[1], shuffle(['Sine rule', 'Cosine rule', '½ab sin C', 'SOH CAH TOA'].filter(x => x !== o[1])), [`Side + its opposite angle → sine rule.`, `Two sides + included angle, or three sides → cosine rule.`, `Area → ½ab sin C. SOH CAH TOA only works in right-angled triangles.`]); } }
    ]
  };

  const circleTh = {
    id: 'circleth', title: 'Circle Theorems', grade: '7–9', spec: ['G10'],
    blurb: 'The seven theorems — with reasons, exactly as the mark scheme wants.',
    videos: [],
    cards: [
      { title: 'Centre & circumference', lines: ['The angle at the centre is twice the angle at the circumference.', 'The angle in a semicircle is 90°.', 'Angles in the same segment are equal.'] },
      { title: 'Cyclic quadrilaterals', lines: ['Opposite angles in a cyclic quadrilateral add up to 180°.'] },
      { title: 'Tangents', lines: ['A tangent meets a radius at 90°.', 'Two tangents from the same point are equal in length.'] },
      { title: 'Alternate segment', lines: ['The angle between a tangent and a chord equals the angle in the alternate segment.'] },
      { title: 'Chords', lines: ['The perpendicular from the centre to a chord bisects the chord.'] },
      { title: 'Exam tip', lines: ['Write the theorem in words for EVERY step — reasons carry marks.'] }
    ],
    flash: [
      { f: 'Angle in a semicircle', b: '90°' }, { f: 'Angle at centre vs circumference', b: 'Centre is twice the circumference' }, { f: 'Opposite angles in a cyclic quadrilateral', b: 'Add up to 180°' },
      { f: 'Tangent and radius meet at…', b: '90°' }, { f: 'Two tangents from a point are…', b: 'Equal in length' }, { f: 'Angles in the same segment are…', b: 'Equal' }
    ],
    gens: [
      { id: 'ct-centre', level: 1, make() { const x = ri(15, 85), ask = pick(['centre', 'circ']);
        if (ask === 'centre') return num(`Points A, B and C lie on a circle, centre O. Angle ACB = ${x}°. Find angle AOB, in degrees.`, 2 * x, [`The angle at the centre is twice the angle at the circumference.`, `${x} × 2 = ${2 * x}°`], { marks: 2 });
        return num(`Points A, B and C lie on a circle, centre O. Angle AOB = ${2 * x}°. Find angle ACB, in degrees.`, x, [`The angle at the centre is twice the angle at the circumference.`, `${2 * x} ÷ 2 = ${x}°`], { marks: 2 }); } },
      { id: 'ct-cyclic', level: 1, make() { const x = ri(40, 140);
        return num(`ABCD is a cyclic quadrilateral. Angle ABC = ${x}°. Find angle ADC, in degrees.`, 180 - x, [`Opposite angles in a cyclic quadrilateral add up to 180°.`, `180 − ${x} = ${180 - x}°`], { marks: 2 }); } },
      { id: 'ct-semi', level: 2, make() { const x = ri(15, 75);
        return num(`AB is a diameter of a circle and C is a point on the circumference. Angle CAB = ${x}°. Find angle ABC, in degrees.`, 90 - x, [`The angle in a semicircle is 90°, so angle ACB = 90°.`, `Angles in a triangle add up to 180°: 180 − 90 − ${x} = ${90 - x}°`], { marks: 2 }); } },
      { id: 'ct-tangent', level: 2, make() { const x = ri(20, 75);
        return num(`PA is a tangent to a circle, centre O, at A. Angle AOP = ${x}°. Find angle APO, in degrees.`, 90 - x, [`A tangent meets a radius at 90°, so angle OAP = 90°.`, `Angles in a triangle: 180 − 90 − ${x} = ${90 - x}°`], { marks: 2 }); } },
      { id: 'ct-twotan', level: 3, make() { const x = ri(20, 140);
        return num(`PA and PB are tangents to a circle, centre O, touching it at A and B. Angle APB = ${x}°. Find angle AOB, in degrees.`, 180 - x, [`Tangent meets radius at 90°: angles OAP and OBP are both 90°.`, `Angles in a quadrilateral add up to 360°: 360 − 90 − 90 − ${x} = ${180 - x}°`], { marks: 3 }); } },
      { id: 'ct-name', level: 2, make() { const o = pick([['Angle ACB = angle ADB, where C and D are on the circle on the same side of chord AB.', 'Angles in the same segment are equal'], ['The angle between tangent PT and chord AB equals the angle ACB on the other side of the chord.', 'Alternate segment theorem'], ['Angle AOB is double angle ACB.', 'Angle at the centre is twice the angle at the circumference'], ['Angles ABC and ADC in quadrilateral ABCD (all on the circle) add up to 180°.', 'Opposite angles in a cyclic quadrilateral add to 180°']]);
        return mc(`Which circle theorem explains this? ${o[0]}`, o[1], shuffle(['Angles in the same segment are equal', 'Alternate segment theorem', 'Angle at the centre is twice the angle at the circumference', 'Opposite angles in a cyclic quadrilateral add to 180°', 'Angle in a semicircle is 90°'].filter(x => x !== o[1])), [`Reason: ${o[1]}.`]); } }
    ]
  };

  const vecProof = {
    id: 'vecproof', title: 'Vector Proof', grade: '8–9', spec: ['G25'],
    blurb: 'Paths, midpoints, ratios on a line, parallel vectors and straight lines.',
    videos: [],
    cards: [
      { title: 'Paths', lines: ['OA = a, OB = b', 'AB = AO + OB = −a + b = b − a'] },
      { title: 'Midpoints & ratios', lines: ['M midpoint of AB: OM = a + ½(b − a) = ½(a + b)', 'P on AB with AP : PB = 1 : 2 → AP = ⅓AB'] },
      { title: 'Parallel', lines: ['One vector is a multiple of the other.', '6a + 3b = 3(2a + b) → parallel to 2a + b'] },
      { title: 'Straight line (collinear)', lines: ['Show AB is a multiple of BC.', 'Then say: parallel AND share point B → A, B, C are on a straight line.'] }
    ],
    flash: [
      { f: 'OA = a, OB = b. AB =', b: 'b − a' }, { f: 'M is the midpoint of AB. OM =', b: '½(a + b)' }, { f: 'Is 4a − 2b parallel to 2a − b?', b: 'Yes — it\'s 2(2a − b)' },
      { f: 'To prove collinear…', b: 'Show parallel AND a shared point' }, { f: 'BA in terms of a and b (OA = a, OB = b)', b: 'a − b' }, { f: 'AP : PB = 1 : 3. AP = ? × AB', b: '¼' }
    ],
    gens: [
      { id: 'vp-ab', level: 1, make() { const o = pick([['AB', 'b − a'], ['BA', 'a − b'], ['AO', '−a'], ['BO', '−b']]);
        return mc(`OA = a and OB = b. Write ${o[0]} in terms of a and b.`, o[1], shuffle(['b − a', 'a − b', 'a + b', '−a', '−b', '−a − b'].filter(x => x !== o[1])), [`Go from ${o[0][0]} to ${o[0][1]} via O.`, `Backwards along a vector → minus.`, `${o[0]} = ${o[1]}`]); } },
      { id: 'vp-ratio', level: 3, make() { const m = ri(1, 4), n = ri(1, 4); if (m === n && m !== 1) return this.make(); const t = m + n;
        const E = (p, q, s) => { const g = gcd(gcd(p, q), s); p /= g; q /= g; s /= g; const inner = `${p === 1 ? '' : p}a + ${q === 1 ? '' : q}b`; return s === 1 ? inner : `1/${s}(${inner})`; };
        return mc(`OA = a and OB = b. P is on AB with AP : PB = ${m} : ${n}. Find OP in terms of a and b.`, E(n, m, t), [E(m, n, t), `${m}/${t}(b − a)`, E(1, 1, t), E(n, m, m), E(1, 1, 2), E(n + 1, m, t + 1), 'a + b', 'b − a'].filter(x => x !== E(n, m, t)),
          [`AB = b − a`, `AP = ${m}/${t} of AB = ${m}/${t}(b − a)`, `OP = a + ${m}/${t}(b − a) = (${n}/${t})a + (${m}/${t})b`, `= ${E(n, m, t)}`], { marks: 3, same: (x, y) => x === y }); } },
      { id: 'vp-parallel', level: 2, make() { const p = nz(-4, 5), q = nz(-4, 5); if (gcd(p, q) !== 1) return this.make(); const k = pick([2, 3, 4, -2]);
        const V2 = (x, y) => expr([[x, 'a'], [y, 'b']]);
        return mc(`Which vector is parallel to ${V2(p, q)}?`, V2(k * p, k * q), [V2(k * p, q), V2(p, k * q), V2(q, p), V2(k * p, k * q + 1), V2(p + k, q + k), V2(-q, p)],
          [`Parallel vectors are multiples of each other.`, `${V2(k * p, k * q)} = ${show(k)}(${V2(p, q)})`], { same: (x, y) => { const c = s => { const r = s.replace(/−/g, '-').replace(/ /g, ''); const ma = r.match(/([-+]?\d*)a/), mb = r.match(/([-+]?\d*)b/); const v = z => z === '' || z === '+' ? 1 : z === '-' ? -1 : +z; return [ma ? v(ma[1]) : 0, mb ? v(mb[1]) : 0]; }; const [u1, v1] = c(x), [u2, v2] = c(y); return u1 * v2 === u2 * v1; } }); } },
      { id: 'vp-collinear', level: 2, make() { return mc(`AB = 2a + 6b and BC = a + 3b. What can you conclude?`, 'A, B and C lie on a straight line', ['AB and BC are perpendicular', 'A, B and C form a right-angled triangle', 'AB and BC are equal in length'],
          [`AB = 2(a + 3b) = 2 × BC, so AB is parallel to BC.`, `They share the point B → A, B and C lie on a straight line (collinear).`], { marks: 2 }); } }
    ]
  };

  const stats = {
    id: 'histbox', title: 'Histograms, Cumulative Frequency & Box Plots', grade: '6–8', spec: ['S3', 'S4'],
    blurb: 'Frequency density, reading cumulative frequency, and comparing box plots.',
    videos: [],
    cards: [
      { title: 'Histograms', lines: ['Bars can be different widths.', 'Frequency density = frequency ÷ class width', 'Frequency = area of the bar.'] },
      { title: 'Cumulative frequency', lines: ['A running total.', 'Plot at the END of each class.', 'Median at ½ of the total; LQ at ¼; UQ at ¾.'] },
      { title: 'Box plots', lines: ['Five values: minimum, LQ, median, UQ, maximum.', 'IQR = UQ − LQ'] },
      { title: 'Comparing', lines: ['Compare an AVERAGE (median) and a SPREAD (IQR or range).', 'Say what it means in context.'] }
    ],
    flash: [
      { f: 'Frequency density =', b: 'Frequency ÷ class width' }, { f: 'In a histogram, frequency =', b: 'Area of the bar' }, { f: 'IQR =', b: 'Upper quartile − lower quartile' },
      { f: 'Cumulative frequency is plotted at…', b: 'The end of each class' }, { f: 'Smaller IQR means…', b: 'More consistent (less spread)' }, { f: 'Five values on a box plot', b: 'Min, LQ, median, UQ, max' }
    ],
    gens: [
      { id: 'hg-fd', level: 1, make() { const w = pick([5, 10, 20, 2, 4, 25]), fd = pick([0.5, 1, 1.5, 2, 2.4, 3, 4, 6]); const f = fix(w * fd); if (!Number.isInteger(f)) return this.make(); const lo = ri(0, 10) * w;
        return num(`The class ${lo} < x ≤ ${lo + w} has a frequency of ${f}. Work out its frequency density.`, fd, [`Class width = ${lo + w} − ${lo} = ${w}`, `Frequency density = ${f} ÷ ${w} = ${show(fd)}`]); } },
      { id: 'hg-freq', level: 2, make() { const w = pick([5, 10, 20, 15, 30]), fd = pick([0.4, 0.8, 1.2, 2, 2.6, 3.5]); const f = fix(w * fd); if (!Number.isInteger(f)) return this.make(); const lo = ri(1, 8) * 10;
        return num(`On a histogram, the bar for ${lo} < t ≤ ${lo + w} has a frequency density of ${show(fd)}. How many values are in this class?`, f, [`Frequency = frequency density × class width`, `${show(fd)} × ${w} = ${f}`], { marks: 2 }); } },
      { id: 'bp-iqr', level: 1, make() { const mn = ri(5, 20), lq = mn + ri(2, 10), md = lq + ri(2, 10), uq = md + ri(2, 10), mx = uq + ri(2, 12); const ask = pick(['IQR', 'range']);
        return num(`A box plot shows: minimum ${mn}, lower quartile ${lq}, median ${md}, upper quartile ${uq}, maximum ${mx}. Find the ${ask === 'IQR' ? 'interquartile range' : 'range'}.`, ask === 'IQR' ? uq - lq : mx - mn, ask === 'IQR' ? [`IQR = UQ − LQ = ${uq} − ${lq} = ${uq - lq}`] : [`Range = max − min = ${mx} − ${mn} = ${mx - mn}`]); } },
      { id: 'cf-read', level: 2, make() { const ends = [10, 20, 30, 40, 50]; let c = 0; const cf = ends.map(() => (c += ri(3, 25))); const i = ri(0, 3), ask = pick(['at most', 'more than']); const v = ask === 'at most' ? cf[i] : cf[4] - cf[i];
        return num(`Cumulative frequency for test marks: ≤10: ${cf[0]}, ≤20: ${cf[1]}, ≤30: ${cf[2]}, ≤40: ${cf[3]}, ≤50: ${cf[4]}. How many students scored ${ask} ${ends[i]} marks?`, v, ask === 'at most' ? [`Read straight off: ≤${ends[i]} → ${cf[i]}`] : [`Total ${cf[4]}. At most ${ends[i]}: ${cf[i]}`, `More than ${ends[i]}: ${cf[4]} − ${cf[i]} = ${v}`], { marks: 1 }); } },
      { id: 'bp-compare', level: 3, make() { const mA = ri(40, 70), mB = mA + nz(-12, 12), iA = ri(8, 25), iB = iA + nz(-8, 8); if (iB <= 2) return this.make();
        const hi = mA > mB ? 'A' : 'B', lo = hi === 'A' ? 'B' : 'A', con = iA < iB ? 'A' : 'B', notc = con === 'A' ? 'B' : 'A';
        return mc(`Class A: median ${mA}, IQR ${iA}. Class B: median ${mB}, IQR ${iB}. Which comparison is correct?`, `Class ${hi} did better on average; class ${con}'s marks were more consistent.`, [`Class ${lo} did better on average; class ${con}'s marks were more consistent.`, `Class ${hi} did better on average; class ${notc}'s marks were more consistent.`, `Class ${lo} did better on average; class ${notc}'s marks were more consistent.`],
          [`Average: compare medians — ${hi} is higher (${Math.max(mA, mB)} vs ${Math.min(mA, mB)}).`, `Consistency: compare IQRs — ${con} is smaller (${Math.min(iA, iB)} vs ${Math.max(iA, iB)}), so less spread.`], { marks: 2 }); } }
    ]
  };

  const condP = {
    id: 'condprob', title: 'Conditional Probability', grade: '7–9', spec: ['P8', 'P9'],
    blurb: 'Given that… — Venn diagrams, two-way tables, without replacement.',
    videos: [],
    cards: [
      { title: '"Given that"', lines: ['P(A | B) = probability of A, given B has happened.', 'Shrink the total to just B.'] },
      { title: 'From a Venn or table', lines: ['P(A | B) = number in A and B ÷ number in B'] },
      { title: 'Without replacement', lines: ['After taking one, there\'s one fewer of that colour AND one fewer in total.', '5 red, 3 blue: P(2nd red | 1st red) = 4/7'] },
      { title: 'Independent events', lines: ['A and B are independent if P(A and B) = P(A) × P(B).'] }
    ],
    flash: [
      { f: 'P(A | B) means…', b: 'P(A) given B has happened' }, { f: 'P(A | B) from a Venn', b: 'n(A and B) ÷ n(B)' }, { f: 'Independent if…', b: 'P(A and B) = P(A) × P(B)' },
      { f: '6 red, 4 blue. First red not replaced. P(next red)?', b: '5/9' }, { f: 'Given that… means…', b: 'Use only that group as the total' }, { f: 'P(A) = 0.5, P(B) = 0.4, independent. P(A and B)?', b: '0.2' }
    ],
    gens: [
      { id: 'cp-venn', level: 2, make() { const a = ri(2, 20), both = ri(1, 15), b = ri(2, 20), none = ri(0, 15); const ask = pick(['A|B', 'B|A']); const den = ask === 'A|B' ? both + b : both + a;
        return mc(`A Venn diagram shows: ${a} in A only, ${both} in both A and B, ${b} in B only, ${none} in neither. A person is chosen at random. Find P(${ask === 'A|B' ? 'A | B' : 'B | A'}).`, frac(both, den), [frac(both, a + b + both + none), frac(both, a + b + both), frac(ask === 'A|B' ? b : a, den), frac(both, ask === 'A|B' ? a + both : b + both), frac(both + 1, den), frac(both, den + 1), frac(den, a + b + both + none)],
          [`Given ${ask === 'A|B' ? 'B' : 'A'} → only look inside ${ask === 'A|B' ? 'B' : 'A'}: ${both} + ${ask === 'A|B' ? b : a} = ${den}`, `Of those, ${both} are also in ${ask === 'A|B' ? 'A' : 'B'}.`, `P = ${both}/${den}${gcd(both, den) > 1 ? ' = ' + frac(both, den) : ''}`], { marks: 2, same: fsame }); } },
      { id: 'cp-table', level: 2, make() { const gy = ri(5, 25), gn = ri(5, 25), by = ri(5, 25), bn = ri(5, 25); const who = pick(['girl', 'boy']); const y = who === 'girl' ? gy : by, n = who === 'girl' ? gn : bn;
        return mc(`In a survey, ${gy} girls and ${by} boys have a pet; ${gn} girls and ${bn} boys don't. A ${who} is chosen at random. What is the probability they have a pet?`, frac(y, y + n), [frac(y, gy + gn + by + bn), frac(y, gy + by), frac(n, y + n), frac(y, n), frac(y + 1, y + n)],
          [`Given it's a ${who} → total = ${y} + ${n} = ${y + n}`, `${who === 'girl' ? 'Girls' : 'Boys'} with a pet: ${y}`, `P = ${y}/${y + n}${gcd(y, y + n) > 1 ? ' = ' + frac(y, y + n) : ''}`], { marks: 2, same: fsame }); } },
      { id: 'cp-without', level: 3, make() { const r = ri(2, 9), b = ri(2, 9), t = r + b; const ask = pick(['both red', 'second red given first red', 'one of each']);
        if (ask === 'second red given first red') return mc(`A bag has ${r} red and ${b} blue counters. One is taken and NOT replaced. Given the first is red, find P(the second is red).`, frac(r - 1, t - 1), [frac(r, t), frac(r - 1, t), frac(r, t - 1), frac(r * (r - 1), t * (t - 1)), frac(b, t - 1)], [`After a red is taken: ${r - 1} red left, ${t - 1} counters left.`, `P = ${r - 1}/${t - 1}${gcd(r - 1, t - 1) > 1 ? ' = ' + frac(r - 1, t - 1) : ''}`], { marks: 2, same: fsame });
        if (ask === 'both red') return mc(`A bag has ${r} red and ${b} blue counters. Two are taken without replacement. Find P(both red).`, frac(r * (r - 1), t * (t - 1)), [frac(r * r, t * t), frac(r * (r - 1), t * t), frac(2 * r - 1, 2 * t - 1), frac(r - 1, t - 1), frac(r, t)], [`P(1st red) = ${r}/${t}`, `P(2nd red | 1st red) = ${r - 1}/${t - 1}`, `${r}/${t} × ${r - 1}/${t - 1} = ${r * (r - 1)}/${t * (t - 1)} = ${frac(r * (r - 1), t * (t - 1))}`], { marks: 3, same: fsame });
        return mc(`A bag has ${r} red and ${b} blue counters. Two are taken without replacement. Find P(one of each colour).`, frac(2 * r * b, t * (t - 1)), [frac(r * b, t * (t - 1)), frac(2 * r * b, t * t), frac(r * b, t * t), frac(r + b, t * (t - 1)), frac(1, 2)], [`Red then blue: ${r}/${t} × ${b}/${t - 1}`, `Blue then red: ${b}/${t} × ${r}/${t - 1}`, `Add: ${2 * r * b}/${t * (t - 1)} = ${frac(2 * r * b, t * (t - 1))}`], { marks: 3, same: fsame }); } },
      { id: 'cp-indep', level: 3, make() { const pa = pick([0.2, 0.3, 0.4, 0.5, 0.6]), pb = pick([0.2, 0.25, 0.4, 0.5, 0.7]); const yes = Math.random() < .5; const pab = yes ? fix(pa * pb) : fix(pa * pb + pick([0.05, -0.05, 0.1])); if (pab <= 0 || pab > Math.min(pa, pb)) return this.make();
        const Y = 'Independent, because P(A) × P(B) = P(A and B)', N = 'Not independent, because P(A) × P(B) ≠ P(A and B)';
        return mc(`P(A) = ${pa}, P(B) = ${pb} and P(A and B) = ${pab}. Are A and B independent?`, yes ? Y : N, [yes ? N : Y, 'Independent, because P(A and B) is less than P(A)', 'Not independent, because P(A) ≠ P(B)'],
          [`P(A) × P(B) = ${pa} × ${pb} = ${fix(pa * pb)}`, yes ? `This equals P(A and B) = ${pab} → independent.` : `This is not ${pab} → not independent.`], { marks: 2 }); } }
    ]
  };

  register('r8', (window.MU_R8A || []).concat([circleEq, iteration, qineq, proof, sineRule, circleTh, vecProof, stats, condP]));
})();
