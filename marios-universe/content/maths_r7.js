/* Mario's Universe — Maths Region 7: Higher Algebra & Geometry (Edexcel 1MA1: A9–A12, A14, A18, A19, A22, N5, N7, N9, G5, G6, G19–G21, G25, R10, R12–R14) */
(function () {
  const { ri, nz, pick, shuffle, fix, round, show, br, gcd, sup, num, mc, expr, lin, V, register } = window.MUQ;
  const D = Math.PI / 180;
  const frac = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); n /= g; d /= g; return d === 1 ? show(n) : `${n < 0 ? '−' : ''}${Math.abs(n)}/${d}`; };
  const fsame = (x, y) => { const v = s => { s = s.replace('−', '-'); const [a, b] = s.split('/').map(Number); return b ? a / b : a; }; return Math.abs(v(x) - v(y)) < 1e-9; };
  const P = (x, y) => `(${show(x)}, ${show(y)})`;
  const col = (a, b) => `(${show(a)} over ${show(b)})`;
  const sf = (a, n) => `${show(a)} × 10${sup(n)}`;

  const gradient = {
    id: 'gradient', title: 'Gradient & Intercept', grade: '4–6', spec: ['A9', 'A10', 'R14'],
    blurb: 'y = mx + c, gradients from two points, parallel and perpendicular lines.',
    videos: [V('nUk47WSiS30', 'What y = mx + c means', ['gi-read']), V('T0g6M0YlXvk', 'Gradient from two points', ['gi-two']), V('UdHaBsfatxc', 'Equation of a line from two points', ['gi-eq']), V('0SD0z2VMS7M', 'Parallel lines', ['gi-par']), V('tXxIwT6ZSwQ', 'Perpendicular lines', ['gi-perp'])],
    cards: [
      { title: 'y = mx + c', lines: ['m = gradient (steepness).', 'c = y-intercept (where it crosses the y-axis).', 'y = 3x − 2: gradient 3, crosses at (0, −2).'] },
      { title: 'Gradient from two points', lines: ['m = change in y ÷ change in x', '(1, 2) and (4, 11): 9 ÷ 3 = 3'] },
      { title: 'Equation from two points', lines: ['1. Find m.', '2. Put one point into y = mx + c to find c.'] },
      { title: 'Parallel lines', lines: ['Same gradient.', 'y = 2x + 1 and y = 2x − 7 are parallel.'] },
      { title: 'Perpendicular lines', lines: ['Gradients multiply to −1.', 'Flip and change the sign: 3 → −1/3', 'Grade 7 skill.'] }
    ],
    flash: [
      { f: 'In y = mx + c, m is the…', b: 'Gradient' }, { f: 'In y = mx + c, c is the…', b: 'y-intercept' }, { f: 'Gradient formula', b: 'change in y ÷ change in x' },
      { f: 'Parallel lines have…', b: 'The same gradient' }, { f: 'Perpendicular gradient to 4', b: '−1/4' }, { f: 'Gradient of y = 5 − 2x', b: '−2' }
    ],
    gens: [
      { id: 'gi-read', level: 1, make() { const m = nz(-6, 6), c = nz(-9, 9), ask = pick(['gradient', 'y-intercept']); const form = Math.random() < .7 ? lin(m, c) : expr([[c, ''], [m, 'x']]);
        return num(`What is the ${ask} of the line y = ${form}?`, ask === 'gradient' ? m : c, [`Compare with y = mx + c.`, `m = ${show(m)} (gradient), c = ${show(c)} (y-intercept)`]); } },
      { id: 'gi-two', level: 2, make() { const x1 = ri(-5, 5), y1 = ri(-6, 6), dx = nz(1, 5), m = pick([nz(-4, 4), 0.5, -0.5, 1.5]); const dy = fix(m * dx), x2 = x1 + dx, y2 = fix(y1 + dy); if (!Number.isInteger(y2)) return this.make();
        return num(`Find the gradient of the line through ${P(x1, y1)} and ${P(x2, y2)}.`, m, [`Change in y: ${show(y2)} − ${br(y1)} = ${show(dy)}`, `Change in x: ${show(x2)} − ${br(x1)} = ${dx}`, `Gradient = ${show(dy)} ÷ ${dx} = ${show(m)}`], { marks: 2 }); } },
      { id: 'gi-eq', level: 3, make() { const m = nz(-4, 4), c = nz(-8, 8), x1 = ri(-3, 2), x2 = x1 + ri(1, 4); const y1 = m * x1 + c, y2 = m * x2 + c;
        return mc(`Find the equation of the line through ${P(x1, y1)} and ${P(x2, y2)}.`, `y = ${lin(m, c)}`, [`y = ${lin(m, -c)}`, `y = ${lin(-m, c)}`, `y = ${lin(c, m)}`, `y = ${lin(m, y1)}`, `y = ${lin(m + 1, c)}`],
          [`m = (${show(y2)} − ${br(y1)}) ÷ (${show(x2)} − ${br(x1)}) = ${show(m)}`, `Put ${P(x1, y1)} into y = ${show(m)}x + c: ${show(y1)} = ${show(m * x1)} + c → c = ${show(c)}`, `y = ${lin(m, c)}`], { marks: 3 }); } },
      { id: 'gi-par', level: 2, make() { const m = nz(-5, 5), c = nz(-9, 9), x = ri(-3, 4), y = ri(-6, 8); const c2 = y - m * x; if (c2 === c) return this.make();
        return mc(`Find the equation of the line parallel to y = ${lin(m, c)} that passes through ${P(x, y)}.`, `y = ${lin(m, c2)}`, [`y = ${lin(m, c)}`, `y = ${lin(-m, c2)}`, `y = ${lin(m, y)}`, `y = ${lin(m, c2 + 1)}`, `y = ${lin(m, c2 - 1)}`, `y = ${lin(m + 1, c2)}`], [`Parallel → same gradient: ${show(m)}`, `${show(y)} = ${show(m)} × ${br(x)} + c → c = ${show(c2)}`, `y = ${lin(m, c2)}`], { marks: 3 }); } },
      { id: 'gi-perp', level: 3, make() { const m = pick([2, 3, 4, 5, -2, -3, -4, 0.5, -0.5]); const pm = -1 / m; const right = m === 0.5 ? '−2' : m === -0.5 ? '2' : frac(-1, m);
        return mc(`What is the gradient of a line perpendicular to y = ${show(m)}x + 1?`, right, [show(m), show(-m), frac(1, m === 0.5 || m === -0.5 ? (m > 0 ? 2 : -2) : m), `${show(m)}/1`, frac(-1, m === 0.5 || m === -0.5 ? 1 : m * 2)],
          [`Perpendicular gradients multiply to −1.`, `−1 ÷ ${show(m)} = ${show(fix(pm))}`, `"Flip it and change the sign": ${right}`], { marks: 2, same: fsame }); } }
    ]
  };

  const graphs = {
    id: 'graphs', title: 'Graphs: Shapes & Real Life', grade: '4–6', spec: ['A12', 'A14'],
    blurb: 'Quadratic, cubic and reciprocal shapes, conversion and distance–time graphs.',
    videos: [V('ia51_eXDAQ0', 'Quadratic graphs', ['rg-shape', 'rg-quad-val']), V('wCA1VskgTag', 'Cubic graphs', ['rg-shape']), V('1xmdZ2Wqznc', 'Reciprocal graphs', ['rg-shape']), V('YrTfh2VChJo', 'Conversion graphs', ['rg-convert', 'rg-dt', 'rg-speed'])],
    cards: [
      { title: 'Graph shapes', lines: ['Linear y = mx + c: straight line.', 'Quadratic y = x²: U-shape (∩ if −x²).', 'Cubic y = x³: S-shaped curve.', 'Reciprocal y = 1/x: two curves, never touch the axes.'] },
      { title: 'Plotting curves', lines: ['Make a table of values.', 'Square negatives carefully: (−2)² = 4.', 'Join with a smooth curve, not a ruler.'] },
      { title: 'Conversion graphs', lines: ['Read across, then down.', 'Straight line through (0, 0) → direct proportion.'] },
      { title: 'Distance–time graphs', lines: ['Gradient = speed.', 'Flat line = stopped.', 'Steeper = faster.'] }
    ],
    flash: [
      { f: 'Shape of y = x²', b: 'U-shaped parabola' }, { f: 'Shape of y = 1/x', b: 'Two curves (reciprocal)' }, { f: 'On a distance–time graph, gradient =', b: 'Speed' },
      { f: 'Flat section on a distance–time graph', b: 'Stationary' }, { f: 'Shape of y = x³', b: 'S-shaped cubic' }, { f: '(−3)² =', b: '9' }
    ],
    gens: [
      { id: 'rg-shape', level: 1, make() { const o = pick([['y = x² − 4', 'Quadratic (U-shaped curve)'], ['y = 2x + 1', 'Linear (straight line)'], ['y = x³ + 1', 'Cubic (S-shaped curve)'], ['y = 3/x', 'Reciprocal (two separate curves)'], ['y = 5 − x²', 'Quadratic (∩-shaped curve)']]);
        return mc(`What type of graph is ${o[0]}?`, o[1], shuffle(['Quadratic (U-shaped curve)', 'Linear (straight line)', 'Cubic (S-shaped curve)', 'Reciprocal (two separate curves)', 'Quadratic (∩-shaped curve)'].filter(x => x !== o[1])), [`x² → quadratic. x³ → cubic. 1/x → reciprocal. Just x → straight line.`, `${o[0]}: ${o[1].toLowerCase()}`]); } },
      { id: 'rg-quad-val', level: 2, make() { const x = nz(-4, 4), b = ri(-4, 4), c = nz(-6, 6); const y = x * x + b * x + c;
        return num(`For y = ${expr([[1, 'x²'], [b, 'x'], [c, '']])}, find y when x = ${show(x)}.`, y, [`x² = ${br(x)}² = ${x * x}`, b ? `${b}x = ${show(b * x)}` : `No x term.`, `y = ${x * x}${b ? ` ${b * x < 0 ? '−' : '+'} ${Math.abs(b * x)}` : ''} ${c < 0 ? '−' : '+'} ${Math.abs(c)} = ${show(y)}`]); } },
      { id: 'rg-convert', level: 1, make() { const rate = pick([1.15, 1.2, 1.25, 1.3]), p = ri(2, 40) * 10; return num(`£1 = €${rate}. Convert £${p} into euros.`, fix(p * rate), [`Multiply by the rate: ${p} × ${rate}`, `= €${show(fix(p * rate))}`]); } },
      { id: 'rg-dt', level: 2, make() { const o = pick([['a horizontal (flat) section', 'The person is stopped'], ['a steeper section', 'They are moving faster'], ['a line sloping back down towards zero distance', 'They are returning to the start']]);
        return mc(`On a distance–time graph, what does ${o[0]} show?`, o[1], shuffle(['The person is stopped', 'They are moving faster', 'They are returning to the start', 'They are speeding up constantly'].filter(x => x !== o[1])), [`Gradient = speed. Flat = stopped. Steeper = faster. Back down = returning.`]); } },
      { id: 'rg-speed', level: 3, make() { const s = pick([20, 24, 30, 36, 40, 48, 60]), mins = pick([15, 20, 30, 45, 90]); const d = s * mins / 60; if (!Number.isInteger(d)) return this.make();
        return num(`A distance–time graph shows a cyclist travels ${d} km in ${mins} minutes at a steady speed. Work out the speed in km/h.`, s, [`${mins} minutes = ${fix(mins / 60)} hours`, `Speed = ${d} ÷ ${fix(mins / 60)} = ${s} km/h`], { marks: 2 }); } }
    ]
  };

  const ineq = {
    id: 'ineq', title: 'Inequalities', grade: '4–5', spec: ['A22'],
    blurb: 'Symbols, number lines, solving and listing integers.',
    videos: [V('e_tY6X5PwWw', 'What inequalities are', ['in-symbol', 'in-integers']), V('u-YNzmlZWeg', 'Solving inequalities with one sign', ['in-solve', 'in-neg']), V('L_AfY1Bqosk', 'Solving inequalities with two signs', ['in-double'])],
    cards: [
      { title: 'The symbols', lines: ['<  less than    >  greater than', '≤  less than or equal    ≥  greater than or equal'] },
      { title: 'Number lines', lines: ['Open circle ○: not included (< or >).', 'Filled circle ●: included (≤ or ≥).'] },
      { title: 'Solving', lines: ['Exactly like an equation…', '3x + 2 < 14 → 3x < 12 → x < 4', '…except:'] },
      { title: 'The flip rule', lines: ['Multiply or divide by a NEGATIVE → flip the sign.', '−2x > 6 → x < −3'] },
      { title: 'Integers', lines: ['−2 < n ≤ 3 → n = −1, 0, 1, 2, 3', 'Check the ends carefully.'] }
    ],
    flash: [
      { f: '≥ means…', b: 'Greater than or equal to' }, { f: 'Filled circle on a number line means…', b: 'Included (≤ or ≥)' }, { f: 'Solve 2x > 10', b: 'x > 5' },
      { f: 'Dividing by a negative…', b: 'Flips the inequality sign' }, { f: 'Integers with −1 ≤ n < 3', b: '−1, 0, 1, 2' }, { f: 'Solve −x < 4', b: 'x > −4' }
    ],
    gens: [
      { id: 'in-symbol', level: 1, make() { const k = nz(-5, 8), o = pick([['x ≥ ' + show(k), 'A filled (solid) circle at ' + show(k) + ' with an arrow to the right'], ['x < ' + show(k), 'An open (empty) circle at ' + show(k) + ' with an arrow to the left'], ['x > ' + show(k), 'An open (empty) circle at ' + show(k) + ' with an arrow to the right'], ['x ≤ ' + show(k), 'A filled (solid) circle at ' + show(k) + ' with an arrow to the left']]);
        const all = ['A filled (solid) circle at ' + show(k) + ' with an arrow to the right', 'An open (empty) circle at ' + show(k) + ' with an arrow to the left', 'An open (empty) circle at ' + show(k) + ' with an arrow to the right', 'A filled (solid) circle at ' + show(k) + ' with an arrow to the left'];
        return mc(`How is ${o[0]} shown on a number line?`, o[1], all.filter(x => x !== o[1]), [`≤ or ≥ → filled circle (included). < or > → open circle.`, `"x greater…" → arrow right. "x less…" → arrow left.`]); } },
      { id: 'in-solve', level: 2, make() { const a = ri(2, 6), x = nz(-5, 8), b = nz(-10, 10), sym = pick(['<', '>', '≤', '≥']); const r = a * x + b;
        return mc(`Solve ${lin(a, b)} ${sym} ${show(r)}`, `x ${sym} ${show(x)}`, [`x ${sym} ${show(x + 1)}`, `x ${{ '<': '>', '>': '<', '≤': '≥', '≥': '≤' }[sym]} ${show(x)}`, `x ${sym} ${show(fix((r + b) / a))}`, `x ${sym} ${show(r - b)}`, `x ${sym} ${show(x - 1)}`],
          [`${b > 0 ? 'Subtract' : 'Add'} ${Math.abs(b)}: ${a}x ${sym} ${show(r - b)}`, `Divide by ${a}: x ${sym} ${show(x)}`], { marks: 2 }); } },
      { id: 'in-neg', level: 3, make() { const a = -ri(2, 5), x = nz(-6, 6), sym = pick(['<', '>', '≤', '≥']); const r = a * x; const flip = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' }[sym];
        return mc(`Solve ${show(a)}x ${sym} ${show(r)}`, `x ${flip} ${show(x)}`, [`x ${sym} ${show(x)}`, `x ${flip} ${show(-x)}`, `x ${sym} ${show(-x)}`], [`Divide both sides by ${show(a)}.`, `Dividing by a NEGATIVE flips the sign: ${sym} becomes ${flip}.`, `x ${flip} ${show(x)}`], { marks: 2 }); } },
      { id: 'in-double', level: 3, make() { const a = ri(2, 4), b = nz(-6, 6), lo = ri(-4, 1), hi = lo + ri(2, 5); const L = a * lo + b, H = a * hi + b;
        return mc(`Solve ${show(L)} < ${lin(a, b)} ≤ ${show(H)}`, `${show(lo)} < x ≤ ${show(hi)}`, [`${show(lo)} ≤ x < ${show(hi)}`, `${show(L - b)} < x ≤ ${show(H - b)}`, `${show(lo - 1)} < x ≤ ${show(hi)}`, `${show(lo)} < x ≤ ${show(hi + 1)}`],
          [`Do the same to all three parts.`, `${b > 0 ? '−' : '+'}${Math.abs(b)}: ${show(L - b)} < ${a}x ≤ ${show(H - b)}`, `÷${a}: ${show(lo)} < x ≤ ${show(hi)}`], { marks: 3 }); } },
      { id: 'in-integers', level: 2, make() { const lo = ri(-4, 2), hi = lo + ri(2, 4), s1 = pick(['<', '≤']), s2 = pick(['<', '≤']); const out = []; for (let n = lo - 1; n <= hi + 1; n++) { if ((s1 === '<' ? n > lo : n >= lo) && (s2 === '<' ? n < hi : n <= hi)) out.push(n); }
        const alt = (a, b) => { const o = []; for (let n = lo - 1; n <= hi + 1; n++) if ((a ? n >= lo : n > lo) && (b ? n <= hi : n < hi)) o.push(n); return o.map(show).join(', '); };
        return mc(`List all the integers n where ${show(lo)} ${s1} n ${s2} ${show(hi)}.`, out.map(show).join(', '), [alt(true, true), alt(false, false), alt(true, false), alt(false, true)], [`${s1 === '≤' ? `${show(lo)} is included` : `${show(lo)} is NOT included`} (${s1}).`, `${s2 === '≤' ? `${show(hi)} is included` : `${show(hi)} is NOT included`} (${s2}).`, `n = ${out.map(show).join(', ')}`], { marks: 2 }); } }
    ]
  };

  const simul = {
    id: 'simul', title: 'Simultaneous Equations', grade: '5–6', spec: ['A19', 'A21'],
    blurb: 'Elimination, substitution, graphs and word problems.',
    videos: [V('N7Zk-FQ6YeA', 'What simultaneous equations are', ['si-add', 'si-graph']), V('68hMhae269k', 'Solving by elimination', ['si-sub', 'si-scale']), V('3G8uFHEdqH0', 'Solving with graphs', ['si-graph', 'si-word'])],
    cards: [
      { title: 'The idea', lines: ['Two equations, two unknowns.', 'Find the x and y that work in BOTH.'] },
      { title: 'Elimination', lines: ['Make one letter\'s numbers match.', 'Same signs → subtract. Different signs → add.', 'Solve, then substitute back.'] },
      { title: 'Example', lines: ['2x + y = 11 and x − y = 1', 'Add: 3x = 12 → x = 4', '2(4) + y = 11 → y = 3'] },
      { title: 'Scaling first', lines: ['3x + 2y = 16 and x + 5y = 14', '× the second by 3: 3x + 15y = 42', 'Subtract: 13y = 26 → y = 2, then x = 4'] },
      { title: 'Graphs', lines: ['The solution is where the two lines cross.'] }
    ],
    flash: [
      { f: 'Same signs in elimination →', b: 'Subtract' }, { f: 'Different signs in elimination →', b: 'Add' }, { f: 'Graphically, the solution is…', b: 'Where the lines intersect' },
      { f: 'Solve x + y = 10, x − y = 4', b: 'x = 7, y = 3' }, { f: 'After finding one letter…', b: 'Substitute back to find the other' }, { f: 'Always…', b: 'Check in both equations' }
    ],
    gens: [
      { id: 'si-add', level: 1, make() { const x = nz(-4, 8), y = nz(-4, 8), a = ri(1, 3); const e1 = `${lin(a, 0)} + y = ${show(a * x + y)}`.replace('+ y = ', '+ y = '), e2 = `x − y = ${show(x - y)}`; const ask = pick(['x', 'y']);
        return num(`Solve: ${a === 1 ? 'x' : a + 'x'} + y = ${show(a * x + y)} and x − y = ${show(x - y)}. Find ${ask}.`, ask === 'x' ? x : y, [`The y's have different signs → add the equations.`, `${a + 1}x = ${show(a * x + y + x - y)} → x = ${show(x)}`, `Substitute: ${a === 1 ? '' : a}${a === 1 ? '' : ' × '}${br(x)} + y = ${show(a * x + y)} → y = ${show(y)}`], { marks: 3 }); } },
      { id: 'si-sub', level: 2, make() { const x = nz(-3, 7), y = nz(-3, 7), a = ri(2, 5), b = ri(1, 4), c = ri(1, 4); if (a === c) return this.make(); const ask = pick(['x', 'y']);
        return num(`Solve: ${a}x + ${b === 1 ? '' : b}y = ${show(a * x + b * y)} and ${c === 1 ? '' : c}x + ${b === 1 ? '' : b}y = ${show(c * x + b * y)}. Find ${ask}.`, ask === 'x' ? x : y,
          [`The y's match with the same sign → subtract.`, `${a - c}x = ${show((a - c) * x)} → x = ${show(x)}`, `Substitute back: ${a} × ${br(x)} + ${b}y = ${show(a * x + b * y)} → y = ${show(y)}`], { marks: 3 }); } },
      { id: 'si-scale', level: 3, make() { const x = nz(-3, 6), y = nz(-3, 6), a = ri(2, 5), b = ri(2, 5), d = ri(2, 6); if (a * d === b) return this.make(); const ask = pick(['x', 'y']);
        return num(`Solve: ${a}x + ${b}y = ${show(a * x + b * y)} and x + ${d}y = ${show(x + d * y)}. Find ${ask}.`, ask === 'x' ? x : y,
          [`Multiply the second equation by ${a}: ${a}x + ${a * d}y = ${show(a * (x + d * y))}`, `Subtract: ${a * d - b}y = ${show((a * d - b) * y)} → y = ${show(y)}`, `Substitute into x + ${d}y = ${show(x + d * y)}: x = ${show(x)}`], { marks: 4 }); } },
      { id: 'si-word', level: 3, make() { const ad = ri(6, 15), ch = ri(3, ad - 1), a1 = ri(1, 3), c1 = ri(1, 4), a2 = ri(1, 3), c2 = ri(1, 4); if (a1 * c2 === a2 * c1) return this.make();
        return num(`${a1} adult and ${c1} child tickets cost £${a1 * ad + c1 * ch}. ${a2} adult and ${c2} child tickets cost £${a2 * ad + c2 * ch}. How much is one adult ticket, in £?`, ad,
          [`Let adult = a, child = c.`, `${a1}a + ${c1}c = ${a1 * ad + c1 * ch} and ${a2}a + ${c2}c = ${a2 * ad + c2 * ch}`, `Solve simultaneously: a = ${ad}, c = ${ch}`, `Check: ${a1}×${ad} + ${c1}×${ch} = ${a1 * ad + c1 * ch} ✓`], { marks: 4 }); } },
      { id: 'si-graph', level: 2, make() { const x = nz(-4, 5), y = nz(-4, 5);
        return mc(`The lines of two simultaneous equations cross at ${P(x, y)}. What is the solution?`, `x = ${show(x)}, y = ${show(y)}`, [`x = ${show(y)}, y = ${show(x)}`, `x = ${show(-x)}, y = ${show(-y)}`, `x = 0, y = 0`, `x = ${show(x)}, y = ${show(x)}`, `x = ${show(x + 1)}, y = ${show(y)}`, `x = ${show(x)}, y = ${show(y + 1)}`], [`The crossing point satisfies both equations.`, `So x = ${show(x)} and y = ${show(y)}.`]); } }
    ]
  };

  const quad = {
    id: 'quad', title: 'Quadratics: Factorise & Solve', grade: '5–6', spec: ['A4', 'A11', 'A18'],
    blurb: 'Factorising x² + bx + c, difference of two squares, solving by factorising.',
    videos: [V('3kE_Q-JdlO4', 'Factorising quadratics (x² coefficient 1)', ['qu-fact', 'qu-solve', 'qu-roots']), V('JmyBxpYPIS0', 'Difference of two squares', ['qu-dots']), V('nfLb8MPO99U', 'Factorising when the x² coefficient is more than 1', ['qu-a'])],
    cards: [
      { title: 'Factorising x² + bx + c', lines: ['Find two numbers that MULTIPLY to c and ADD to b.', 'x² + 7x + 12: 3 × 4 = 12, 3 + 4 = 7', '= (x + 3)(x + 4)'] },
      { title: 'Signs', lines: ['c positive, b negative → both negative.', 'c negative → one positive, one negative.'] },
      { title: 'Difference of two squares', lines: ['x² − a² = (x + a)(x − a)', 'x² − 25 = (x + 5)(x − 5)'] },
      { title: 'Solving', lines: ['Rearrange to = 0. Factorise.', 'Each bracket = 0.', '(x + 3)(x − 2) = 0 → x = −3 or x = 2'] }
    ],
    flash: [
      { f: 'Factorise x² + 5x + 6', b: '(x + 2)(x + 3)' }, { f: 'Factorise x² − 9', b: '(x + 3)(x − 3)' }, { f: 'Solve (x − 4)(x + 1) = 0', b: 'x = 4 or x = −1' },
      { f: 'Two numbers that multiply to c and add to…', b: 'b' }, { f: 'Factorise x² − x − 6', b: '(x − 3)(x + 2)' }, { f: 'First step to solve x² + 3x = 10', b: 'Rearrange to x² + 3x − 10 = 0' }
    ],
    gens: [
      { id: 'qu-fact', level: 1, make() { const p = nz(-7, 7), q = nz(-7, 7); if (p + q === 0 || p === q) return this.make(); const b = p + q, c = p * q; const f = (u, v) => `(${lin(1, u)})(${lin(1, v)})`;
        return mc(`Factorise x² ${b < 0 ? '−' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}x ${c < 0 ? '−' : '+'} ${Math.abs(c)}`, f(Math.min(p, q), Math.max(p, q)), [f(-p, -q), f(p, -q), f(-p, q), f(1, c), f(b, 1)],
          [`Need two numbers that multiply to ${show(c)} and add to ${show(b)}.`, `${show(p)} and ${show(q)}: ${br(p)} × ${br(q)} = ${show(c)}, ${show(p)} + ${br(q)} = ${show(b)}`, `= ${f(Math.min(p, q), Math.max(p, q))}`], { marks: 2, same: (x, y) => x === y || x.replace(/\((.+?)\)\((.+?)\)/, '($2)($1)') === y }); } },
      { id: 'qu-dots', level: 2, make() { const a = ri(2, 12); const L = pick(['x', 'y']);
        return mc(`Factorise ${L}² − ${a * a}`, `(${L} + ${a})(${L} − ${a})`, [`(${L} − ${a})(${L} − ${a})`, `(${L} + ${a})(${L} + ${a})`, `(${L} − ${a * a})(${L} + 1)`, `${L}(${L} − ${a * a})`], [`Difference of two squares: ${L}² − ${a}² = (${L} + ${a})(${L} − ${a})`, `Check: the middle terms cancel.`], { marks: 1 }); } },
      { id: 'qu-solve', level: 2, make() { const p = nz(-8, 8), q = nz(-8, 8); if (p === q) return this.make(); const b = -(p + q), c = p * q;
        return mc(`Solve x² ${b < 0 ? '−' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}x ${c < 0 ? '−' : '+'} ${Math.abs(c)} = 0`.replace(' + 0x', '').replace(' − 0x', ''), `x = ${show(Math.min(p, q))} or x = ${show(Math.max(p, q))}`, [`x = ${show(-Math.max(p, q))} or x = ${show(-Math.min(p, q))}`, `x = ${show(Math.min(p, q))} or x = ${show(-Math.max(p, q))}`, `x = ${show(c)} or x = ${show(b)}`, `x = ${show(-Math.min(p, q))} or x = ${show(Math.max(p, q))}`],
          [`Factorise: (${lin(1, -p)})(${lin(1, -q)}) = 0`, `So ${lin(1, -p)} = 0 or ${lin(1, -q)} = 0`, `x = ${show(p)} or x = ${show(q)}`], { marks: 3 }); } },
      { id: 'qu-roots', level: 3, make() { const p = nz(-9, 9), q = nz(-9, 9); if (p === q || p + q === 0) return this.make(); const b = -(p + q), c = p * q;
        return num(`The equation x² ${b < 0 ? '−' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}x ${c < 0 ? '−' : '+'} ${Math.abs(c)} = 0 has two solutions. What is the larger one?`, Math.max(p, q), [`Factorise: (${lin(1, -p)})(${lin(1, -q)}) = 0`, `x = ${show(p)} or x = ${show(q)}`, `Larger: ${show(Math.max(p, q))}`], { marks: 3 }); } },
      { id: 'qu-a', level: 3, make() { const a = pick([2, 3]), p = nz(-5, 5), q = nz(-5, 5); if (gcd(a, Math.abs(p)) !== 1) return this.make(); const A = a, B = a * q + p, C = p * q; if (B === 0) return this.make();
        const right = `(${lin(a, p)})(${lin(1, q)})`; return mc(`Factorise ${expr([[A, 'x²'], [B, 'x'], [C, '']])}`, right, [`(${lin(a, q)})(${lin(1, p)})`, `(${lin(a, -p)})(${lin(1, -q)})`, `(${lin(1, p)})(${lin(a, q)})`, `${a}(${lin(1, p)})(${lin(1, q)})`, `(${lin(a, q)})(${lin(1, -p)})`, `(${lin(a, p)})(${lin(1, -q)})`, `(${lin(a, -p)})(${lin(1, q)})`],
          [`Check by expanding: (${lin(a, p)})(${lin(1, q)})`, `= ${a}x² ${a * q < 0 ? '−' : '+'} ${Math.abs(a * q)}x ${p < 0 ? '−' : '+'} ${Math.abs(p)}x ${C < 0 ? '−' : '+'} ${Math.abs(C)}`, `= ${expr([[A, 'x²'], [B, 'x'], [C, '']])} ✓`], { marks: 2, same: (x, y) => x.replace(/\((.+?)\)\((.+?)\)/, '($2)($1)') === y }); } }
    ]
  };

  const indices = {
    id: 'stdform', title: 'Index Laws & Standard Form', grade: '4–6', spec: ['N7', 'N9'],
    blurb: 'Negative powers, standard form, and calculating with it.',
    videos: [V('FvRDjFHg0E8', 'Negative powers', ['ix-neg']), V('H3ewmorcYjU', 'What standard form is', ['sf-from']), V('cW8e4KknHS8', 'Converting into standard form', ['sf-to', 'sf-small']), V('u3FZaXs3hDE', 'Multiplying and dividing in standard form', ['sf-mult', 'sf-div'])],
    cards: [
      { title: 'Negative powers', lines: ['A negative power means "1 over".', '2⁻³ = 1/2³ = 1/8 = 0.125'] },
      { title: 'Standard form', lines: ['A × 10ⁿ with 1 ≤ A < 10.', '45 000 = 4.5 × 10⁴', '0.00072 = 7.2 × 10⁻⁴'] },
      { title: 'Big or small?', lines: ['Positive power → big number.', 'Negative power → small number (less than 1).'] },
      { title: 'Multiplying & dividing', lines: ['Multiply/divide the numbers. Add/subtract the powers.', '(3 × 10⁴) × (2 × 10⁵) = 6 × 10⁹', 'Fix A if it\'s not between 1 and 10.'] }
    ],
    flash: [
      { f: '5⁻²', b: '1/25' }, { f: '36 000 in standard form', b: '3.6 × 10⁴' }, { f: '0.005 in standard form', b: '5 × 10⁻³' },
      { f: '2.1 × 10³ as an ordinary number', b: '2100' }, { f: '(4 × 10³) × (2 × 10²)', b: '8 × 10⁵' }, { f: 'In A × 10ⁿ, A must be…', b: 'At least 1 and less than 10' }
    ],
    gens: [
      { id: 'ix-neg', level: 2, make() { const b = pick([2, 4, 5, 10]), n = b === 10 ? ri(1, 3) : b === 2 ? ri(1, 4) : ri(1, 2);
        return num(`Work out ${b}${sup('-' + n)} as a decimal.`, fix(1 / Math.pow(b, n)), [`A negative power means 1 over: 1/${b}${sup(n)}`, `= 1/${Math.pow(b, n)} = ${fix(1 / Math.pow(b, n))}`]); } },
      { id: 'sf-from', level: 1, make() { const a = fix(ri(11, 99) / 10), n = pick([2, 3, 4, 5, -1, -2, -3]);
        return num(`Write ${sf(a, n)} as an ordinary number.`, fix(a * Math.pow(10, n)), [n > 0 ? `× 10${sup(n)}: move the digits ${n} places left (bigger).` : `× 10${sup(n)}: move the digits ${-n} places right (smaller).`, `= ${show(fix(a * Math.pow(10, n)))}`]); } },
      { id: 'sf-to', level: 1, make() { const a = fix(ri(11, 99) / 10), n = ri(3, 7); const v = fix(a * Math.pow(10, n));
        return mc(`Write ${show(v)} in standard form.`, sf(a, n), [sf(a, n - 1), sf(a, n + 1), sf(fix(a * 10), n - 1), sf(fix(a / 10), n + 1)], [`Put the decimal point after the first digit: ${show(a)}`, `How many places did it move? ${n}`, `${sf(a, n)}`]); } },
      { id: 'sf-small', level: 2, make() { const a = fix(ri(11, 99) / 10), n = -ri(2, 5); const v = fix(a * Math.pow(10, n));
        return mc(`Write ${v} in standard form.`, sf(a, n), [sf(a, -n), sf(a, n + 1), sf(a, n - 1), sf(fix(a * 10), n - 1)], [`First non-zero digit first: ${show(a)}`, `The point moves ${-n} places → power ${n}`, `${sf(a, n)}`]); } },
      { id: 'sf-mult', level: 2, make() { const a = ri(2, 9), b = ri(2, 9), m = ri(2, 6), n = ri(2, 6); const p = a * b; const A = p >= 10 ? fix(p / 10) : p, N = p >= 10 ? m + n + 1 : m + n;
        return mc(`Work out (${a} × 10${sup(m)}) × (${b} × 10${sup(n)}). Give your answer in standard form.`, sf(A, N), [sf(p, m + n), sf(A, m * n), sf(a + b, m + n), sf(A, N + 1), sf(A, N - 1), sf(fix(A + 1), N)], [`Numbers: ${a} × ${b} = ${p}`, `Powers: 10${sup(m)} × 10${sup(n)} = 10${sup(m + n)}`, p >= 10 ? `${p} × 10${sup(m + n)} = ${sf(A, N)} (fix so A < 10)` : `= ${sf(A, N)}`], { marks: 2 }); } },
      { id: 'sf-div', level: 3, make() { const b = ri(2, 4), q = ri(2, Math.floor(9 / b)), a = b * q, m = ri(5, 9), n = ri(1, 4);
        return mc(`Work out (${a} × 10${sup(m)}) ÷ (${b} × 10${sup(n)}). Give your answer in standard form.`, sf(q, m - n), [sf(q, m + n), sf(a - b, m - n), sf(q, m - n - 1), sf(q, m - n + 1), sf(b, m - n), sf(a, m - n)], [`Numbers: ${a} ÷ ${b} = ${q}`, `Powers: 10${sup(m)} ÷ 10${sup(n)} = 10${sup(m - n)}`, `= ${sf(q, m - n)}`], { marks: 2 }); } }
    ]
  };

  const pyth = {
    id: 'pyth', title: 'Pythagoras', grade: '4–5', spec: ['G20'],
    blurb: 'a² + b² = c² — finding the long side, a short side, and distances.',
    videos: [V('CnHgqfBSgco', 'Pythagoras\' theorem and how to use it')],
    cards: [
      { title: 'The theorem', lines: ['Right-angled triangles only.', 'a² + b² = c²', 'c is the hypotenuse — the longest side, opposite the right angle.'] },
      { title: 'Finding the long side', lines: ['Square, ADD, square root.', '3, 4 → 9 + 16 = 25 → √25 = 5'] },
      { title: 'Finding a short side', lines: ['Square, SUBTRACT, square root.', '13, 5 → 169 − 25 = 144 → √144 = 12'] },
      { title: 'Distance between points', lines: ['Across = difference in x. Up = difference in y.', 'Distance = √(across² + up²)'] }
    ],
    flash: [
      { f: 'Pythagoras\' theorem', b: 'a² + b² = c²' }, { f: 'The hypotenuse is…', b: 'The longest side, opposite the right angle' }, { f: 'Long side → add or subtract?', b: 'Add' },
      { f: 'Short side → add or subtract?', b: 'Subtract' }, { f: 'Hypotenuse of 6 and 8', b: '10' }, { f: 'Short side: hypotenuse 10, other side 6', b: '8' }
    ],
    gens: [
      { id: 'py-hyp', level: 1, make() { const t = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15]]); const exact = Math.random() < .5;
        if (exact) return num(`A right-angled triangle has shorter sides ${t[0]} cm and ${t[1]} cm. Find the hypotenuse, in cm.`, t[2], [`c² = ${t[0]}² + ${t[1]}² = ${t[0] ** 2} + ${t[1] ** 2} = ${t[2] ** 2}`, `c = √${t[2] ** 2} = ${t[2]} cm`]);
        const a = ri(3, 15), b = ri(3, 15); const c = round(Math.sqrt(a * a + b * b), 1); return num(`A right-angled triangle has shorter sides ${a} cm and ${b} cm. Find the hypotenuse to 1 decimal place, in cm.`, c, [`c² = ${a * a} + ${b * b} = ${a * a + b * b}`, `c = √${a * a + b * b} = ${Math.sqrt(a * a + b * b).toFixed(4)}…`, `= ${c.toFixed(1)} cm`], { marks: 2 }); } },
      { id: 'py-short', level: 2, make() { const c = ri(10, 25), a = ri(3, c - 2); const b = round(Math.sqrt(c * c - a * a), 1);
        return num(`A right-angled triangle has hypotenuse ${c} cm and one side ${a} cm. Find the other side to 1 decimal place, in cm.`, b, [`Short side → subtract: ${c}² − ${a}² = ${c * c} − ${a * a} = ${c * c - a * a}`, `√${c * c - a * a} = ${Math.sqrt(c * c - a * a).toFixed(4)}…`, `= ${b.toFixed(1)} cm`], { marks: 3 }); } },
      { id: 'py-check', level: 3, make() { const t = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10]]); const yes = Math.random() < .5; const s = yes ? t : [t[0], t[1], t[2] + 1];
        return mc(`A triangle has sides ${s[0]} cm, ${s[1]} cm and ${s[2]} cm. Is it right-angled?`, yes ? `Yes — ${s[0]}² + ${s[1]}² = ${s[2]}²` : `No — ${s[0]}² + ${s[1]}² ≠ ${s[2]}²`, [yes ? `No — ${s[0]}² + ${s[1]}² ≠ ${s[2]}²` : `Yes — ${s[0]}² + ${s[1]}² = ${s[2]}²`, 'Yes — all triangles with whole-number sides are', 'You can\'t tell without the angles'],
          [`${s[0]}² + ${s[1]}² = ${s[0] ** 2 + s[1] ** 2}`, `${s[2]}² = ${s[2] ** 2}`, yes ? `Equal → right-angled.` : `Not equal → not right-angled.`], { marks: 2 }); } },
      { id: 'py-dist', level: 3, make() { const t = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]]); const x1 = ri(-5, 4), y1 = ri(-5, 4), sx = pick([1, -1]), sy = pick([1, -1]); const x2 = x1 + sx * t[0], y2 = y1 + sy * t[1];
        return num(`Find the distance between ${P(x1, y1)} and ${P(x2, y2)}.`, t[2], [`Across: ${t[0]}, up/down: ${t[1]}`, `√(${t[0]}² + ${t[1]}²) = √${t[2] ** 2} = ${t[2]}`], { marks: 3 }); } }
    ]
  };

  const trig = {
    id: 'trig', title: 'Trigonometry (SOHCAHTOA)', grade: '5–6', spec: ['G20', 'G21'],
    blurb: 'Finding sides and angles in right-angled triangles, plus exact values.',
    videos: [V('WFH_7n7hpHo', 'SOH CAH TOA', ['tg-which', 'tg-side', 'tg-angle']), V('csAOTDu36t0', 'All the trigonometry you need', ['tg-exact'])],
    cards: [
      { title: 'Label the sides', lines: ['Hypotenuse: longest, opposite the right angle.', 'Opposite: across from the angle θ.', 'Adjacent: next to θ (not the hypotenuse).'] },
      { title: 'SOH CAH TOA', lines: ['sin θ = O/H', 'cos θ = A/H', 'tan θ = O/A'] },
      { title: 'Finding a side', lines: ['O = H × sin θ', 'H = O ÷ sin θ', 'Calculator in DEGREES mode.'] },
      { title: 'Finding an angle', lines: ['Use the inverse: θ = sin⁻¹(O/H)', 'Shift + sin on the calculator.'] },
      { title: 'Exact values', lines: ['sin 30 = cos 60 = 1/2', 'sin 60 = cos 30 = √3/2', 'tan 45 = 1, tan 30 = 1/√3, tan 60 = √3', 'sin 45 = cos 45 = √2/2'] }
    ],
    flash: [
      { f: 'SOH means…', b: 'sin = opposite ÷ hypotenuse' }, { f: 'CAH means…', b: 'cos = adjacent ÷ hypotenuse' }, { f: 'TOA means…', b: 'tan = opposite ÷ adjacent' },
      { f: 'sin 30°', b: '1/2' }, { f: 'tan 45°', b: '1' }, { f: 'cos 30°', b: '√3/2' }
    ],
    gens: [
      { id: 'tg-which', level: 1, make() { const o = pick([['the opposite side and the hypotenuse', 'sin'], ['the adjacent side and the hypotenuse', 'cos'], ['the opposite and adjacent sides', 'tan']]);
        return mc(`You know (or want) ${o[0]}. Which ratio should you use?`, o[1], ['sin', 'cos', 'tan', 'Pythagoras'].filter(x => x !== o[1]), [`SOH: O & H → sin. CAH: A & H → cos. TOA: O & A → tan.`, `Answer: ${o[1]}`]); } },
      { id: 'tg-side', level: 2, make() { const th = ri(15, 75), h = ri(5, 25), k = pick(['opp', 'adj', 'oppTan']);
        if (k === 'opp') { const v = round(h * Math.sin(th * D), 1); return num(`In a right-angled triangle, the hypotenuse is ${h} cm and one angle is ${th}°. Find the side opposite this angle, to 1 decimal place, in cm.`, v, [`SOH: O = H × sin θ`, `O = ${h} × sin ${th}° = ${(h * Math.sin(th * D)).toFixed(4)}…`, `= ${v.toFixed(1)} cm`], { marks: 3 }); }
        if (k === 'adj') { const v = round(h * Math.cos(th * D), 1); return num(`In a right-angled triangle, the hypotenuse is ${h} cm and one angle is ${th}°. Find the side adjacent to this angle, to 1 decimal place, in cm.`, v, [`CAH: A = H × cos θ`, `A = ${h} × cos ${th}° = ${(h * Math.cos(th * D)).toFixed(4)}…`, `= ${v.toFixed(1)} cm`], { marks: 3 }); }
        const v = round(h * Math.tan(th * D), 1); return num(`In a right-angled triangle, the side adjacent to an angle of ${th}° is ${h} cm. Find the opposite side, to 1 decimal place, in cm.`, v, [`TOA: O = A × tan θ`, `O = ${h} × tan ${th}° = ${(h * Math.tan(th * D)).toFixed(4)}…`, `= ${v.toFixed(1)} cm`], { marks: 3 }); } },
      { id: 'tg-angle', level: 3, make() { const h = ri(8, 25), o = ri(2, h - 1), k = pick(['sin', 'cos', 'tan']);
        const ang = k === 'sin' ? Math.asin(o / h) / D : k === 'cos' ? Math.acos(o / h) / D : Math.atan(o / h) / D; const v = round(ang, 1);
        const words = { sin: [`the opposite side is ${o} cm and the hypotenuse is ${h} cm`, `sin⁻¹(${o} ÷ ${h})`], cos: [`the adjacent side is ${o} cm and the hypotenuse is ${h} cm`, `cos⁻¹(${o} ÷ ${h})`], tan: [`the opposite side is ${o} cm and the adjacent side is ${h} cm`, `tan⁻¹(${o} ÷ ${h})`] }[k];
        return num(`In a right-angled triangle, for the angle θ, ${words[0]}. Find θ to 1 decimal place, in degrees.`, v, [`Use ${k}: ${k} θ = ${o}/${h}`, `θ = ${words[1]} = ${ang.toFixed(4)}…`, `= ${v.toFixed(1)}°`], { marks: 3 }); } },
      { id: 'tg-exact', level: 2, make() { const o = pick([['sin 30°', '1/2'], ['cos 60°', '1/2'], ['tan 45°', '1'], ['sin 60°', '√3/2'], ['cos 30°', '√3/2'], ['tan 60°', '√3'], ['sin 90°', '1'], ['cos 0°', '1'], ['sin 0°', '0'], ['sin 45°', '√2/2'], ['tan 30°', '1/√3']]);
        return mc(`Without a calculator: what is ${o[0]}?`, o[1], shuffle(['1/2', '√3/2', '1', '√3', '0', '√2/2', '1/√3'].filter(x => x !== o[1])), [`Learn: sin 30 = cos 60 = 1/2, sin 60 = cos 30 = √3/2.`, `tan 45 = 1, tan 60 = √3, tan 30 = 1/√3. sin 45 = cos 45 = √2/2.`, `${o[0]} = ${o[1]}`]); } }
    ]
  };

  const similar = {
    id: 'similar', title: 'Congruence & Similarity', grade: '5–7', spec: ['G5', 'G6', 'G19', 'R12'],
    blurb: 'Congruence conditions, similar shapes, and area and volume scale factors.',
    videos: [V('aK8i7LKZd9o', 'Congruent triangle rules', ['cs-rules']), V('8-4KQw8unfY', 'Similar shapes', ['cs-side', 'cs-area', 'cs-vol'])],
    cards: [
      { title: 'Congruent', lines: ['Exactly the same shape AND size.', 'Triangle tests: SSS, SAS, ASA (or AAS), RHS.', 'AAA does NOT prove congruence (could be bigger).'] },
      { title: 'Similar', lines: ['Same shape, different size.', 'Angles are equal; sides are in the same ratio.', 'Scale factor k = new length ÷ old length.'] },
      { title: 'Areas & volumes', lines: ['Lengths × k', 'Areas × k²', 'Volumes × k³', 'Grade 7–8 skill.'] }
    ],
    flash: [
      { f: 'Four congruence conditions', b: 'SSS, SAS, ASA, RHS' }, { f: 'Does AAA prove congruence?', b: 'No — only similarity' }, { f: 'Similar shapes: length scale factor 3, area scale factor', b: '9' },
      { f: 'Length scale factor 2, volume scale factor', b: '8' }, { f: 'Similar means…', b: 'Same shape, sides in the same ratio' }, { f: 'RHS stands for', b: 'Right angle, Hypotenuse, Side' }
    ],
    gens: [
      { id: 'cs-rules', level: 1, make() { const o = pick([['All three sides are equal', 'SSS'], ['Two sides and the angle between them are equal', 'SAS'], ['Two angles and the side between them are equal', 'ASA'], ['Both have a right angle, equal hypotenuses and one other equal side', 'RHS']]);
        if (Math.random() < .25) return mc(`Two triangles have all three angles equal. Are they definitely congruent?`, 'No — they are similar but could be different sizes', ['Yes — AAA proves congruence', 'Yes — if they are isosceles', 'No — triangles are never congruent'], [`AAA shows the shapes are similar, not that they are the same size.`, `Congruence needs SSS, SAS, ASA or RHS.`], { marks: 1 });
        return mc(`Which congruence condition does this show? "${o[0]}."`, o[1], shuffle(['SSS', 'SAS', 'ASA', 'RHS', 'AAA'].filter(x => x !== o[1])), [`SSS: 3 sides. SAS: 2 sides + included angle. ASA: 2 angles + side. RHS: right angle, hypotenuse, side.`, `Answer: ${o[1]}`]); } },
      { id: 'cs-side', level: 2, make() { const k = pick([1.5, 2, 2.5, 3, 4, 0.5]), a = ri(2, 12) * 2, b = ri(2, 12) * 2;
        return num(`Triangles ABC and DEF are similar. AB = ${a} cm and DE = ${fix(a * k)} cm. BC = ${b} cm. Find EF, in cm.`, fix(b * k), [`Scale factor = ${fix(a * k)} ÷ ${a} = ${show(k)}`, `EF = ${b} × ${show(k)} = ${show(fix(b * k))} cm`], { marks: 2 }); } },
      { id: 'cs-area', level: 3, make() { const k = ri(2, 5), A = ri(3, 20);
        return num(`Two shapes are similar. The larger is an enlargement of the smaller with length scale factor ${k}. The smaller has area ${A} cm². Find the area of the larger, in cm².`, A * k * k, [`Areas scale by k²: ${k}² = ${k * k}`, `${A} × ${k * k} = ${A * k * k} cm²`], { marks: 2 }); } },
      { id: 'cs-vol', level: 3, make() { const k = ri(2, 4), V2 = ri(2, 15) * 5;
        return num(`Two solids are similar, with length scale factor ${k}. The smaller has volume ${V2} cm³. Find the volume of the larger, in cm³.`, V2 * k * k * k, [`Volumes scale by k³: ${k}³ = ${k ** 3}`, `${V2} × ${k ** 3} = ${V2 * k ** 3} cm³`], { marks: 2 }); } }
    ]
  };

  const propn2 = {
    id: 'propn2', title: 'Direct & Inverse Proportion', grade: '6–7', spec: ['R10', 'R13'],
    blurb: 'y ∝ x, y ∝ x², y ∝ 1/x — finding k and using it.',
    videos: [V('z9JlSDzSy3c', 'What directly proportional means', ['dp-direct', 'dp-graph']), V('eGKT1EFseJc', 'Algebra for direct proportion', ['dp-sq']), V('OCZSFmHnNI4', 'What inversely proportional means', ['dp-inv'])],
    cards: [
      { title: 'Direct proportion', lines: ['y ∝ x means y = kx.', 'Double x → double y.', 'Graph: straight line through (0, 0).'] },
      { title: 'The method', lines: ['1. Write y = kx (or kx², k/x…).', '2. Use the given pair to find k.', '3. Use k to answer.'] },
      { title: 'Example', lines: ['y ∝ x². y = 50 when x = 5.', '50 = k × 25 → k = 2', 'x = 3: y = 2 × 9 = 18'] },
      { title: 'Inverse proportion', lines: ['y ∝ 1/x means y = k/x.', 'Double x → halve y.'] }
    ],
    flash: [
      { f: 'y ∝ x as an equation', b: 'y = kx' }, { f: 'y ∝ 1/x as an equation', b: 'y = k/x' }, { f: 'Direct proportion graph', b: 'Straight line through the origin' },
      { f: 'y ∝ x, y = 12 when x = 4. k?', b: '3' }, { f: 'Inversely proportional: double x →', b: 'y halves' }, { f: 'First step in a proportion question', b: 'Write the equation with k' }
    ],
    gens: [
      { id: 'dp-direct', level: 1, make() { const k = nz(2, 9), x1 = ri(2, 10), x2 = ri(2, 15); if (x1 === x2) return this.make();
        return num(`y is directly proportional to x. When x = ${x1}, y = ${k * x1}. Find y when x = ${x2}.`, k * x2, [`y = kx → ${k * x1} = k × ${x1} → k = ${k}`, `y = ${k} × ${x2} = ${k * x2}`], { marks: 3 }); } },
      { id: 'dp-sq', level: 2, make() { const k = pick([0.5, 2, 3, 4, 5]), x1 = ri(2, 6), x2 = ri(2, 8); if (x1 === x2) return this.make();
        return num(`y is directly proportional to x². When x = ${x1}, y = ${show(fix(k * x1 * x1))}. Find y when x = ${x2}.`, fix(k * x2 * x2), [`y = kx² → ${show(fix(k * x1 * x1))} = k × ${x1 * x1} → k = ${show(k)}`, `y = ${show(k)} × ${x2}² = ${show(fix(k * x2 * x2))}`], { marks: 4 }); } },
      { id: 'dp-inv', level: 2, make() { const k = pick([12, 24, 36, 48, 60, 72, 120]), divs = []; for (let d = 2; d <= 12; d++) if (k % d === 0) divs.push(d); const x1 = pick(divs), x2 = pick(divs.filter(d => d !== x1));
        return num(`y is inversely proportional to x. When x = ${x1}, y = ${k / x1}. Find y when x = ${x2}.`, k / x2, [`y = k/x → ${k / x1} = k ÷ ${x1} → k = ${k}`, `y = ${k} ÷ ${x2} = ${k / x2}`], { marks: 3 }); } },
      { id: 'dp-graph', level: 3, make() { return mc(`Which graph shows that y is directly proportional to x?`, 'A straight line through the origin', ['A straight line that crosses the y-axis at 5', 'A curve that gets closer to the axes', 'A horizontal line'], [`y = kx is a straight line with gradient k through (0, 0).`, `A line that doesn't go through (0, 0) is linear but NOT proportional.`]); } }
    ]
  };

  const vectors = {
    id: 'vectors', title: 'Vectors', grade: '5–7', spec: ['G24', 'G25'],
    blurb: 'Column vectors, adding, subtracting, scaling, and vector paths.',
    videos: [],
    cards: [
      { title: 'Column vectors', lines: ['(3 over −2): 3 right, 2 down.', 'Top: x (across). Bottom: y (up/down).'] },
      { title: 'Adding & subtracting', lines: ['Add the tops, add the bottoms.', '(2 over 1) + (3 over −4) = (5 over −3)'] },
      { title: 'Multiplying by a number', lines: ['3 × (2 over −1) = (6 over −3)', 'Same direction, 3 times as long.'] },
      { title: 'Vector paths', lines: ['AB = a, BC = b → AC = a + b', 'Going backwards changes the sign: BA = −a'] }
    ],
    flash: [
      { f: '(1 over 4) + (2 over −1)', b: '(3 over 3)' }, { f: '2 × (3 over −2)', b: '(6 over −4)' }, { f: 'If AB = a, BA =', b: '−a' },
      { f: 'AB = a, BC = b. AC =', b: 'a + b' }, { f: 'Top number of a column vector', b: 'Movement in x (across)' }, { f: 'Parallel vectors are…', b: 'Multiples of each other' }
    ],
    gens: [
      { id: 've-add', level: 1, make() { const a = nz(-6, 6), b = nz(-6, 6), c = nz(-6, 6), d = nz(-6, 6), sub = Math.random() < .4;
        const r = sub ? [a - c, b - d] : [a + c, b + d];
        return mc(`Work out ${col(a, b)} ${sub ? '−' : '+'} ${col(c, d)}`, col(...r), [col(sub ? a + c : a - c, sub ? b + d : b - d), col(r[1], r[0]), col(a * c, b * d), col(r[0], -r[1]), col(-r[0], r[1]), col(r[0] + 1, r[1]), col(r[0], r[1] + 1)], [`${sub ? 'Subtract' : 'Add'} the tops: ${show(a)} ${sub ? '−' : '+'} ${br(c)} = ${show(r[0])}`, `${sub ? 'Subtract' : 'Add'} the bottoms: ${show(b)} ${sub ? '−' : '+'} ${br(d)} = ${show(r[1])}`]); } },
      { id: 've-scalar', level: 1, make() { const k = nz(-4, 4), a = nz(-6, 6), b = nz(-6, 6); if (k === 1) return this.make();
        return mc(`Work out ${show(k)} × ${col(a, b)}`, col(k * a, k * b), [col(k + a, k + b), col(k * a, b), col(-k * a, -k * b), col(k * b, k * a), col(k * a, -k * b), col(-k * a, k * b), col(a, k * b)], [`Multiply both numbers by ${show(k)}.`, `= ${col(k * a, k * b)}`]); } },
      { id: 've-path', level: 2, make() { const o = pick([['AC', 'a + b'], ['CA', '−a − b'], ['BA', '−a'], ['CB', '−b']]);
        return mc(`AB = a and BC = b. Write ${o[0]} in terms of a and b.`, o[1], shuffle(['a + b', '−a − b', '−a', '−b', 'a − b', 'b − a'].filter(x => x !== o[1])), [`Follow a route from start to finish.`, `Going backwards along a vector changes its sign.`, `${o[0]} = ${o[1]}`]); } },
      { id: 've-parallel', level: 3, make() { const a = nz(-4, 4), b = nz(-4, 4), k = pick([2, 3, -2, 0.5]); if (k === 0.5 && (a % 2 || b % 2)) return this.make();
        return mc(`Which vector is parallel to ${col(a, b)}?`, col(fix(k * a), fix(k * b)), [col(a + 1, b), col(b, a), col(fix(k * a), b), col(a, fix(k * b)), col(a + 2, b), col(a, b + 1), col(b, -a)].filter(x => x !== col(fix(k * a), fix(k * b))), [`Parallel vectors are multiples of each other.`, `${col(fix(k * a), fix(k * b))} = ${show(k)} × ${col(a, b)}`], { same: (x, y) => { const p = s => s.slice(1, -1).split(' over ').map(z => Number(z.replace('−', '-'))); const [u, v] = p(x); return u * b === v * a; } }); } }
    ]
  };

  const counting = {
    id: 'counting', title: 'Counting Strategies', grade: '4–6', spec: ['N5'],
    blurb: 'Systematic listing and the product rule for counting.',
    videos: [],
    cards: [
      { title: 'Listing', lines: ['Be systematic: fix the first choice, vary the rest.', 'Then change the first choice.'] },
      { title: 'Product rule', lines: ['Choices multiply.', '3 shirts × 4 trousers = 12 outfits.'] },
      { title: 'With repeats allowed', lines: ['4-digit PIN (0–9): 10 × 10 × 10 × 10 = 10 000'] },
      { title: 'Without repeats', lines: ['Each choice has one fewer option.', '4-digit code, no repeated digits: 10 × 9 × 8 × 7 = 5040', 'Arrange 4 letters: 4 × 3 × 2 × 1 = 24'] }
    ],
    flash: [
      { f: '3 starters, 5 mains: number of meals', b: '15' }, { f: '3-digit codes using 0–9 with repeats', b: '1000' }, { f: 'Ways to arrange 3 letters', b: '6' },
      { f: '2-digit codes, no repeats, digits 0–9', b: '90' }, { f: 'The product rule says…', b: 'Multiply the number of choices' }, { f: 'Ways to arrange 5 different books', b: '120' }
    ],
    gens: [
      { id: 'cn-product', level: 1, make() { const a = ri(2, 8), b = ri(2, 8), c = ri(2, 5); const three = Math.random() < .5;
        return num(`A menu has ${a} starters, ${b} mains${three ? ` and ${c} desserts` : ''}. How many different ${three ? 'three' : 'two'}-course meals can be chosen?`, three ? a * b * c : a * b, [`Product rule: multiply the choices.`, three ? `${a} × ${b} × ${c} = ${a * b * c}` : `${a} × ${b} = ${a * b}`]); } },
      { id: 'cn-repeat', level: 2, make() { const n = ri(2, 5); return num(`How many ${n}-digit codes can be made using the digits 0 to 9, if digits can be repeated?`, Math.pow(10, n), [`10 choices for each of the ${n} digits.`, `${Array(n).fill(10).join(' × ')} = ${show(Math.pow(10, n))}`]); } },
      { id: 'cn-norepeat', level: 3, make() { const n = ri(2, 4); let v = 1; const f = []; for (let i = 0; i < n; i++) { v *= 10 - i; f.push(10 - i); }
        return num(`How many ${n}-digit codes can be made using the digits 0 to 9 if no digit is used more than once?`, v, [`First digit: 10 choices, then one fewer each time.`, `${f.join(' × ')} = ${show(v)}`], { marks: 2 }); } },
      { id: 'cn-arrange', level: 3, make() { const n = ri(3, 6); let v = 1; const f = []; for (let i = n; i >= 1; i--) { v *= i; f.push(i); }
        return num(`In how many different orders can ${n} different books be placed on a shelf?`, v, [`${n} choices for the first spot, then ${n - 1}, and so on.`, `${f.join(' × ')} = ${v}`], { marks: 2 }); } }
    ]
  };

  register('r7', [gradient, graphs, ineq, simul, quad, indices, pyth, trig, similar, propn2, vectors, counting]);
})();
