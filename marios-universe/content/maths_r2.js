/* Mario's Universe — Maths Region 2: Number Toolkit (Edexcel 1MA1: N2, N4, N6, N7, N8, N10, N12, N13, N14, N15, R1, G14)
   Videos: Cognito (YouTube). Every answer is worked out by code. */
(function () {
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const fix = (x) => Number(Number(x).toFixed(8));
  const show = (n) => (n < 0 ? '−' : '') + Math.abs(n).toLocaleString('en-GB', { maximumFractionDigits: 8 });
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const lcm = (a, b) => a / gcd(a, b) * b;
  const num = (q, answer, explain, extra) => Object.assign({ type: 'num', q, answer: fix(answer), explain }, extra || {});
  // Multiple choice with 3 unique wrong options (never the right one)
  const mc = (q, correct, cands, explain, extra) => {
    const fv = (x) => { const m = String(x).match(/^(?:(\d+) )?(\d+)\/(\d+)$/); return m ? (+(m[1] || 0) + m[2] / m[3]) : (/^\d+$/.test(String(x)) ? +x : null); };
    const cv = fv(correct);
    const wrong = []; for (const c of cands) { const s = String(c); const v = fv(s);
      if (s !== String(correct) && !wrong.includes(s) && !(cv !== null && v !== null && Math.abs(v - cv) < 1e-9 && /simplest|mixed number/.test(q))) wrong.push(s); if (wrong.length === 3) break; }
    return Object.assign({ type: 'mc', q, answer: String(correct), options: [String(correct)].concat(wrong), explain }, extra || {});
  };
  const isPrime = (n) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  const factors = (n) => { const f = []; for (let i = 1; i <= n; i++) if (n % i === 0) f.push(i); return f; };
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const sup = (n) => String(n).split('').map(d => SUP[d]).join('');
  const pf = (n) => { const out = {}; let p = 2; while (n > 1) { while (n % p === 0) { out[p] = (out[p] || 0) + 1; n /= p; } p++; } return out; };
  const pfStr = (o) => Object.keys(o).map(Number).sort((a, b) => a - b).map(p => o[p] > 1 ? p + sup(o[p]) : String(p)).join(' × ');
  // fractions
  const fr = (n, d) => { const g = gcd(n, d); return [n / g, d / g]; };
  const fstr = (n, d) => { [n, d] = fr(n, d); return d === 1 ? String(n) : `${n}/${d}`; };
  const mixed = (n, d) => { [n, d] = fr(n, d); if (d === 1) return String(n); const w = Math.floor(n / d), r = n % d; return w ? `${w} ${r}/${d}` : `${r}/${d}`; };

  const V = (id, title, gens) => ({ id, title, by: 'Cognito', gens });

  /* ---------- 1. Factors, multiples & primes ---------- */
  const fmp = {
    id: 'fmp', title: 'Factors, Multiples & Primes', grade: '2–3', spec: ['N4'],
    blurb: 'Factors, multiples, prime numbers and prime factor trees.',
    videos: [V('PrSf78pnTyE', 'Multiples and factors', ['fmp-is-factor', 'fmp-multiple', 'fmp-count']), V('GjzKpryaTYk', 'Prime numbers', ['fmp-prime', 'fmp-next-prime']), V('FL4MPqfbFbw', 'Prime factor trees', ['fmp-from-index', 'fmp-pf'])],
    cards: [
      { title: 'Factors', lines: ['A factor divides into a number exactly.', 'Factors of 12: 1, 2, 3, 4, 6, 12.', 'Find them in pairs: 1×12, 2×6, 3×4.'] },
      { title: 'Multiples', lines: ['Multiples are the times table.', 'Multiples of 6: 6, 12, 18, 24 …', 'They go on forever.'] },
      { title: 'Prime numbers', lines: ['A prime has exactly 2 factors: 1 and itself.', '1 is NOT prime (only one factor).', '2 is the only even prime.', 'Primes under 30: 2 3 5 7 11 13 17 19 23 29'] },
      { title: 'Prime factor tree', lines: ['Split the number into any factor pair.', 'Keep splitting until every branch ends in a prime.', '60 → 6 × 10 → 2 × 3 × 2 × 5'] },
      { title: 'Index form', lines: ['Write the primes in order.', 'Use powers for repeats.', '60 = 2² × 3 × 5'] }
    ],
    flash: [
      { f: 'What is a factor?', b: 'A number that divides in exactly' },
      { f: 'Is 1 a prime number?', b: 'No — it only has one factor' },
      { f: 'The only even prime number', b: '2' },
      { f: 'Primes under 20', b: '2, 3, 5, 7, 11, 13, 17, 19' },
      { f: '60 as a product of prime factors', b: '2² × 3 × 5' },
      { f: 'Factors of 18', b: '1, 2, 3, 6, 9, 18' }
    ],
    gens: [
      { id: 'fmp-is-factor', level: 1, make() {
        const n = pick([24, 30, 36, 40, 42, 48, 54, 60, 72, 84]); const fs = factors(n).filter(f => f > 1 && f < n);
        const good = pick(fs); const bad = []; while (bad.length < 3) { const c = ri(4, Math.min(n - 1, 30)); if (n % c && !bad.includes(c)) bad.push(c); }
        return mc(`Which of these is a factor of ${n}?`, good, bad, [`A factor divides in exactly.`, `${n} ÷ ${good} = ${n / good}, a whole number.`, `The others leave a remainder.`]);
      } },
      { id: 'fmp-multiple', level: 1, make() {
        const k = ri(3, 9), good = k * ri(4, 12); const bad = []; while (bad.length < 3) { const c = ri(good - 12, good + 12); if (c > 0 && c % k && !bad.includes(c)) bad.push(c); }
        return mc(`Which of these is a multiple of ${k}?`, good, bad, [`Multiples of ${k} are in the ${k} times table.`, `${good} = ${k} × ${good / k}`]);
      } },
      { id: 'fmp-prime', level: 1, make() {
        const primes = [7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]; const p = pick(primes);
        const traps = [1, 9, 15, 21, 25, 27, 33, 35, 39, 49, 51, 57].sort(() => Math.random() - .5);
        return mc(`Which of these is a prime number?`, p, traps, [`A prime has exactly two factors: 1 and itself.`, `${p} only divides by 1 and ${p}.`, `Watch out: 1 is not prime, and numbers like 9, 21, 51 split up (9 = 3 × 3, 21 = 3 × 7, 51 = 3 × 17).`]);
      } },
      { id: 'fmp-count', level: 2, make() {
        const n = pick([12, 18, 20, 24, 28, 30, 32, 36, 40, 45, 48]); const f = factors(n);
        return num(`How many factors does ${n} have?`, f.length, [`List them in pairs: ${f.slice(0, Math.ceil(f.length / 2)).map(a => `${a}×${n / a}`).join(', ')}`, `Factors: ${f.join(', ')}`, `That's ${f.length} factors.`]);
      } },
      { id: 'fmp-next-prime', level: 2, make() {
        const start = ri(20, 60); let p = start + 1; while (!isPrime(p)) p++;
        return num(`What is the first prime number after ${start}?`, p, [`Check each number after ${start} in turn.`, `${p} has no factors except 1 and itself.`]);
      } },
      { id: 'fmp-from-index', level: 2, make() {
        const o = {}; o[2] = ri(1, 3); o[3] = ri(1, 2); if (Math.random() < .5) o[5] = 1; let n = 1; for (const p in o) n *= Math.pow(+p, o[p]);
        return num(`Work out the value of ${pfStr(o)}`, n, Object.keys(o).map(p => `${p}${o[p] > 1 ? sup(o[p]) : ''} = ${Math.pow(+p, o[p])}`).concat([`Multiply: ${Object.keys(o).map(p => Math.pow(+p, o[p])).join(' × ')} = ${n}`]));
      } },
      { id: 'fmp-pf', level: 3, make() {
        const o = {}; o[2] = ri(1, 4); o[3] = ri(1, 2); if (Math.random() < .6) o[pick([5, 7])] = 1; let n = 1; for (const p in o) n *= Math.pow(+p, o[p]);
        const right = pfStr(o); const w1 = Object.assign({}, o); w1[2] += 1; const w2 = Object.assign({}, o); w2[3] = o[3] === 1 ? 2 : 1;
        const ks = Object.keys(o).map(Number); const a = Math.pow(2, o[2]), b = n / a;
        return mc(`Write ${n} as a product of its prime factors.`, right, [pfStr(w1), pfStr(w2), `${a} × ${b}`, `2 × ${n / 2}`, pfStr(Object.assign({}, o, { 3: o[3] + 1 })), pfStr(Object.assign({}, o, { 2: o[2] + 2 }))],
          [`Build a factor tree: keep splitting until every branch is prime.`, `Primes found: ${ks.map(p => Array(o[p]).fill(p).join(' × ')).join(' × ')}`, `Index form: ${right}`, `Answers like ${a} × ${b} lose the mark — ${a} isn't prime.`], { marks: 2 });
      } }
    ]
  };

  /* ---------- 2. HCF & LCM ---------- */
  const hcflcm = {
    id: 'hcf', title: 'HCF & LCM', grade: '3–4', spec: ['N4'],
    blurb: 'Highest common factor, lowest common multiple, and spotting which one a question wants.',
    videos: [V('1F9CTS3aH9c', 'Highest common factor', ['hcf-small', 'hcf-big', 'hcf-from-pf']), V('RMJs_I9Nydw', 'Lowest common multiple', ['lcm-small', 'lcm-big', 'hcf-lcm-context'])],
    cards: [
      { title: 'HCF', lines: ['Highest Common Factor.', 'The BIGGEST number that divides into both.', 'HCF of 12 and 18 = 6.'] },
      { title: 'LCM', lines: ['Lowest Common Multiple.', 'The SMALLEST number in both times tables.', 'LCM of 4 and 6 = 12.'] },
      { title: 'Listing method', lines: ['HCF: list the factors of each, pick the biggest shared one.', 'LCM: list multiples of each until one matches.'] },
      { title: 'Prime factor method', lines: ['Write both numbers as prime factors.', 'HCF: multiply the primes they SHARE (lowest powers).', 'LCM: multiply ALL primes (highest powers).'] },
      { title: 'Which one?', lines: ['"Split into groups", "biggest", "share equally" → HCF.', '"Happen together again", "smallest", "both at once" → LCM.'] }
    ],
    flash: [
      { f: 'HCF stands for…', b: 'Highest Common Factor' },
      { f: 'LCM stands for…', b: 'Lowest Common Multiple' },
      { f: 'HCF of 12 and 18', b: '6' },
      { f: 'LCM of 4 and 6', b: '12' },
      { f: '"When will they next happen at the same time?" needs…', b: 'LCM' },
      { f: '"Largest number of identical packs" needs…', b: 'HCF' }
    ],
    gens: [
      { id: 'hcf-small', level: 1, make() {
        const g = ri(2, 8), a = g * ri(2, 6), b = g * ri(2, 6); if (a === b) return this.make(); const h = gcd(a, b);
        return num(`Find the HCF of ${a} and ${b}`, h, [`Factors of ${a}: ${factors(a).join(', ')}`, `Factors of ${b}: ${factors(b).join(', ')}`, `Biggest one in both lists: ${h}`]);
      } },
      { id: 'lcm-small', level: 1, make() {
        const a = ri(2, 10), b = ri(2, 12); if (a === b) return this.make(); const l = lcm(a, b);
        const ma = []; for (let i = a; i <= l; i += a) ma.push(i); const mb = []; for (let i = b; i <= l; i += b) mb.push(i);
        return num(`Find the LCM of ${a} and ${b}`, l, [`Multiples of ${a}: ${ma.join(', ')}`, `Multiples of ${b}: ${mb.join(', ')}`, `First number in both: ${l}`]);
      } },
      { id: 'hcf-big', level: 2, make() {
        const g = pick([6, 8, 9, 12, 14, 15, 18]), m1 = ri(2, 7), m2 = ri(2, 7); if (gcd(m1, m2) !== 1) return this.make(); const a = g * m1, b = g * m2;
        return num(`Find the highest common factor (HCF) of ${a} and ${b}`, g, [`${a} = ${pfStr(pf(a))}`, `${b} = ${pfStr(pf(b))}`, `Multiply the primes they share: HCF = ${g}`], { marks: 2 });
      } },
      { id: 'lcm-big', level: 2, make() {
        const a = pick([12, 15, 18, 20, 24, 30]), b = pick([8, 9, 14, 16, 21, 25, 28]); if (a === b) return this.make(); const l = lcm(a, b);
        return num(`Find the lowest common multiple (LCM) of ${a} and ${b}`, l, [`${a} = ${pfStr(pf(a))}`, `${b} = ${pfStr(pf(b))}`, `Take every prime at its highest power: LCM = ${pfStr(pf(l))} = ${l}`], { marks: 2 });
      } },
      { id: 'hcf-lcm-context', level: 3, make() {
        if (Math.random() < .5) { const a = pick([6, 8, 10, 12, 15]), b = pick([9, 14, 16, 18, 20]); if (a === b) return this.make(); const l = lcm(a, b);
          return num(`A red light flashes every ${a} seconds. A blue light flashes every ${b} seconds. They flash together now. How many seconds until they next flash together?`, l,
            [`"Next happen together" → LCM.`, `${a} = ${pfStr(pf(a))}, ${b} = ${pfStr(pf(b))}`, `LCM = ${l} seconds`], { marks: 2 }); }
        const g = pick([4, 6, 8, 12]), a = g * ri(3, 7), b = g * ri(3, 7); if (gcd(a, b) !== g) return this.make();
        return num(`Sam has ${a} pens and ${b} pencils. He puts them into identical packs with nothing left over. What is the greatest number of packs he can make?`, g,
          [`"Greatest number of identical packs" → HCF.`, `Factors shared by ${a} and ${b}: ${factors(g).join(', ')}`, `HCF = ${g} packs`], { marks: 2 });
      } },
      { id: 'hcf-from-pf', level: 3, make() {
        const A = { 2: ri(2, 4), 3: ri(1, 2), 5: 1 }, B = { 2: ri(1, 3), 3: ri(1, 3), 7: 1 };
        const h = Math.pow(2, Math.min(A[2], B[2])) * Math.pow(3, Math.min(A[3], B[3]));
        return num(`A = ${pfStr(A)} and B = ${pfStr(B)}. Find the HCF of A and B.`, h,
          [`Shared primes: 2 and 3.`, `Take the LOWER power of each: 2${sup(Math.min(A[2], B[2]))} × 3${Math.min(A[3], B[3]) > 1 ? sup(Math.min(A[3], B[3])) : ''}`, `= ${h}`], { marks: 2 });
      } }
    ]
  };

  /* ---------- 3. Powers & roots ---------- */
  const powers = {
    id: 'pow', title: 'Powers & Roots', grade: '2–4', spec: ['N6', 'N7'],
    blurb: 'Squares, cubes, roots and the first laws of indices.',
    videos: [V('ZLlwb4syPx4', 'Powers and the 3 basic rules', ['pow-square', 'pow-cube', 'pow-power', 'pow-zero']), V('tHCM6qNdVSc', 'Multiplying and dividing powers', ['pow-law-mult', 'pow-law-div', 'pow-law-pow']), V('qd9PvihkdS4', 'Estimating square roots', ['pow-root', 'pow-estimate'])],
    cards: [
      { title: 'Squares & cubes', lines: ['5² = 5 × 5 = 25', '4³ = 4 × 4 × 4 = 64', 'Learn squares to 15² and cubes 1, 8, 27, 64, 125, 1000.'] },
      { title: 'Roots undo powers', lines: ['√49 = 7 because 7² = 49.', '∛27 = 3 because 3³ = 27.'] },
      { title: 'Multiplying powers', lines: ['Same base → ADD the powers.', '5³ × 5⁴ = 5⁷'] },
      { title: 'Dividing powers', lines: ['Same base → SUBTRACT the powers.', '7⁸ ÷ 7³ = 7⁵'] },
      { title: 'Power of a power', lines: ['MULTIPLY the powers.', '(2³)⁴ = 2¹²', 'Anything to the power 0 = 1.'] },
      { title: 'Estimating roots', lines: ['Find the square numbers either side.', '√50: 49 < 50 < 64', 'So √50 is between 7 and 8 (just over 7).'] }
    ],
    flash: [
      { f: '12²', b: '144' }, { f: '5³', b: '125' }, { f: '∛64', b: '4' },
      { f: 'aᵐ × aⁿ = ?', b: 'aᵐ⁺ⁿ (add the powers)' }, { f: '(aᵐ)ⁿ = ?', b: 'aᵐⁿ (multiply the powers)' }, { f: '9⁰', b: '1' }
    ],
    gens: [
      { id: 'pow-square', level: 1, make() { const n = ri(2, 15); return num(`Work out ${n}²`, n * n, [`${n}² means ${n} × ${n}.`, `= ${n * n}`]); } },
      { id: 'pow-cube', level: 1, make() { const n = pick([1, 2, 3, 4, 5, 10]); return num(`Work out ${n}³`, n * n * n, [`${n}³ means ${n} × ${n} × ${n}.`, `= ${n * n * n}`]); } },
      { id: 'pow-root', level: 1, make() {
        if (Math.random() < .6) { const n = ri(2, 15); return num(`Work out √${n * n}`, n, [`Which number squared makes ${n * n}?`, `${n} × ${n} = ${n * n}, so √${n * n} = ${n}`]); }
        const n = pick([2, 3, 4, 5, 10]); return num(`Work out ∛${n * n * n}`, n, [`Which number cubed makes ${n * n * n}?`, `${n} × ${n} × ${n} = ${n * n * n}`]);
      } },
      { id: 'pow-power', level: 2, make() { const b = pick([2, 3]), e = b === 2 ? ri(4, 7) : ri(3, 4); const v = Math.pow(b, e);
        return num(`Work out ${b}${sup(e)}`, v, [`Multiply ${b} by itself ${e} times.`, `${Array(e).fill(b).join(' × ')} = ${v}`]); } },
      { id: 'pow-law-mult', level: 2, make() { const b = ri(2, 9), m = ri(2, 8), n = ri(2, 8);
        return num(`${b}${sup(m)} × ${b}${sup(n)} = ${b}ⁿ. Find n.`, m + n, [`Same base, multiplying → add the powers.`, `${m} + ${n} = ${m + n}`]); } },
      { id: 'pow-law-div', level: 2, make() { const b = ri(2, 9), n = ri(2, 6), m = n + ri(1, 7);
        return num(`${b}${sup(m)} ÷ ${b}${sup(n)} = ${b}ᵏ. Find k.`, m - n, [`Same base, dividing → subtract the powers.`, `${m} − ${n} = ${m - n}`]); } },
      { id: 'pow-law-pow', level: 3, make() { const b = pick(['x', 'y', '5', '2']), m = ri(2, 5), n = ri(2, 4);
        return num(`(${b}${sup(m)})${sup(n)} = ${b}ᵖ. Find p.`, m * n, [`A power of a power → multiply the powers.`, `${m} × ${n} = ${m * n}`], { marks: 1 }); } },
      { id: 'pow-zero', level: 3, make() { const b = ri(2, 99);
        return mc(`What is the value of ${b}⁰?`, '1', ['0', String(b), 'It has no value'], [`Any number (except 0) to the power 0 equals 1.`, `e.g. ${b}² ÷ ${b}² = ${b}⁰, and anything divided by itself is 1.`]); } },
      { id: 'pow-estimate', level: 3, make() { let n; do { n = ri(5, 140); } while (Number.isInteger(Math.sqrt(n))); const lo = Math.floor(Math.sqrt(n));
        return mc(`√${n} lies between which two whole numbers?`, `${lo} and ${lo + 1}`, [`${lo - 1} and ${lo}`, `${lo + 1} and ${lo + 2}`, `${Math.floor(n / 2)} and ${Math.floor(n / 2) + 1}`, `${lo * lo} and ${(lo + 1) * (lo + 1)}`, `${lo} and ${lo + 2}`],
          [`Find the square numbers either side of ${n}.`, `${lo}² = ${lo * lo} and ${lo + 1}² = ${(lo + 1) * (lo + 1)}`, `So √${n} is between ${lo} and ${lo + 1}.`], { marks: 1 }); } }
    ]
  };

  /* ---------- 4. Rounding & estimating ---------- */
  // Exact rounding with whole numbers (avoids decimal errors): value = m × 10^e
  const roundSF = (m, e, s) => { const len = String(m).length, drop = len - s; if (drop <= 0) return fix(m * Math.pow(10, e));
    const q = Math.floor((m + 5 * Math.pow(10, drop - 1)) / Math.pow(10, drop)); return fix(q * Math.pow(10, e + drop)); };
  const sfWord = (s) => `${s} significant figure${s > 1 ? 's' : ''}`;
  const rounding = {
    id: 'rnd', title: 'Rounding & Estimating', grade: '2–4', spec: ['N14', 'N15'],
    blurb: 'Decimal places, significant figures, estimates and error intervals.',
    videos: [V('qRL_taeUAPw', 'Rounding to decimal places', ['rnd-nearest', 'rnd-dp']), V('-X0amVzMKFo', 'Significant figures', ['rnd-sf', 'rnd-error']), V('JTQ2Wh5E2js', 'Estimating', ['rnd-estimate', 'rnd-estimate-div'])],
    cards: [
      { title: 'The rounding rule', lines: ['Look at the NEXT digit.', '5 or more → round up.', '4 or less → stay the same.'] },
      { title: 'Decimal places', lines: ['Count digits after the decimal point.', '3.476 to 1 dp → 3.5', '3.476 to 2 dp → 3.48'] },
      { title: 'Significant figures', lines: ['Start counting at the first non-zero digit.', '0.004 72 to 1 sf → 0.005', '34 567 to 2 sf → 35 000 (keep the zeros!)'] },
      { title: 'Estimating', lines: ['Round every number to 1 significant figure.', 'Then work it out.', '38.7 × 5.12 ≈ 40 × 5 = 200'] },
      { title: 'Error intervals', lines: ['x = 4.6 to 1 dp.', 'Half a step down and up: 4.55 and 4.65.', '4.55 ≤ x < 4.65'] }
    ],
    flash: [
      { f: 'Round 3.476 to 1 dp', b: '3.5' }, { f: 'Round 0.00472 to 1 sf', b: '0.005' }, { f: 'Round 34 567 to 2 sf', b: '35 000' },
      { f: 'First step of estimating', b: 'Round every number to 1 sf' }, { f: 'Error interval: x = 4.6 to 1 dp', b: '4.55 ≤ x < 4.65' }, { f: 'Next digit is 5 → round…', b: 'Up' }
    ],
    gens: [
      { id: 'rnd-nearest', level: 1, make() { const to = pick([10, 100, 1000]), n = ri(to + 1, to * 99); if (n % to === 0) return this.make(); const r = Math.floor((n + to / 2) / to) * to, dig = Math.floor((n % to) / (to / 10));
        return num(`Round ${show(n)} to the nearest ${show(to)}`, r, [`Look at the digit just after: ${dig}.`, `${dig >= 5 ? '5 or more → round up' : '4 or less → round down'}.`, `${show(n)} → ${show(r)}`]); } },
      { id: 'rnd-dp', level: 1, make() { const dp = ri(1, 2), extra = ri(1, 2), k = dp + extra, m = ri(Math.pow(10, k) + 1, 99 * Math.pow(10, k)); if (m % 10 === 0) return this.make();
        const x = fix(m / Math.pow(10, k)), r = fix(Math.floor((m + 5 * Math.pow(10, extra - 1)) / Math.pow(10, extra)) / Math.pow(10, dp));
        const nextDigit = String(m).slice(-extra)[0];
        return num(`Round ${x} to ${dp} decimal place${dp > 1 ? 's' : ''}`, r, [`Keep ${dp} digit${dp > 1 ? 's' : ''} after the point, then look at the next one: ${nextDigit}.`, `${nextDigit >= 5 ? '5 or more → round up' : '4 or less → stays the same'}.`, `Answer: ${r.toFixed(dp)}`]); } },
      { id: 'rnd-sf', level: 2, make() { const s = ri(1, 3); const big = Math.random() < .5;
        const m = ri(1001, 99999); const e = big ? 0 : -ri(5, 7); if (m % 10 === 0) return this.make(); const x = fix(m * Math.pow(10, e)), r = roundSF(m, e, s);
        return num(`Round ${show(x)} to ${sfWord(s)}`, r, [`Start counting at the first non-zero digit: ${String(m)[0]}.`, `Keep ${s} figure${s > 1 ? 's' : ''}, look at the next digit: ${String(m)[s]}.`, `Answer: ${show(r)}${big ? ' (zeros keep the place value)' : ''}`], { marks: 1 }); } },
      { id: 'rnd-estimate', level: 2, make() {
        const a = fix(ri(15, 94) + ri(1, 9) / 10), b = fix(ri(2, 9) + ri(11, 89) / 100); const ra = roundSF(Math.round(a * 10), -1, 1), rb = roundSF(Math.round(b * 100), -2, 1);
        if (ra === 0 || rb === 0) return this.make(); const ans = fix(ra * rb);
        return num(`Estimate ${a} × ${b} by rounding each number to 1 significant figure.`, ans, [`${a} → ${show(ra)}`, `${b} → ${show(rb)}`, `${show(ra)} × ${show(rb)} = ${show(ans)}`], { marks: 2 }); } },
      { id: 'rnd-estimate-div', level: 3, make() {
        const a = fix(ri(41, 89) + ri(1, 9) / 10), b = fix(ri(2, 8) + ri(1, 4) / 10), c = pick([0.48, 0.52, 0.19, 0.21, 0.098, 0.103]);
        const ra = roundSF(Math.round(a * 10), -1, 1), rb = roundSF(Math.round(b * 10), -1, 1), rc = roundSF(Math.round(c * 1000), -3, 1); const ans = fix(ra * rb / rc);
        if (!Number.isInteger(ans)) return this.make();
        return num(`Estimate (${a} × ${b}) ÷ ${c}`, ans, [`Round to 1 sf: ${show(ra)}, ${show(rb)}, ${show(rc)}`, `${show(ra)} × ${show(rb)} = ${show(fix(ra * rb))}`, `${show(fix(ra * rb))} ÷ ${show(rc)} = ${show(ans)}`, `Dividing by a number less than 1 makes it bigger.`], { marks: 3 }); } },
      { id: 'rnd-error', level: 3, make() {
        if (Math.random() < .5) { const v = fix(ri(11, 99) / 10), lo = fix(v - 0.05), hi = fix(v + 0.05);
          return mc(`x = ${v}, rounded to 1 decimal place. Write down the error interval for x.`, `${lo} ≤ x < ${hi}`, [`${lo} < x ≤ ${hi}`, `${fix(v - 0.1)} ≤ x < ${fix(v + 0.1)}`, `${v} ≤ x < ${fix(v + 0.1)}`],
            [`1 dp means steps of 0.1. Half a step is 0.05.`, `Lower bound: ${v} − 0.05 = ${lo} (included: ≤)`, `Upper bound: ${v} + 0.05 = ${hi} (not included: <)`], { marks: 2 }); }
        const v = ri(3, 19) * 10; const lo = v - 5, hi = v + 5;
        return mc(`A length is ${v} cm, rounded to the nearest 10 cm. Write down the error interval for the length L.`, `${lo} ≤ L < ${hi}`, [`${lo} < L ≤ ${hi}`, `${v - 10} ≤ L < ${v + 10}`, `${v} ≤ L < ${v + 10}`],
          [`Nearest 10 → half a step is 5.`, `${v} − 5 = ${lo}, ${v} + 5 = ${hi}`, `${lo} ≤ L < ${hi}`], { marks: 2 }); } }
    ]
  };

  /* ---------- 5. Fractions ---------- */
  const fractions = {
    id: 'frac', title: 'Fractions', grade: '2–4', spec: ['N2', 'N8'],
    blurb: 'Simplify, add, subtract, multiply, divide and use mixed numbers.',
    videos: [V('OfolhNzfVAk', 'Simplifying fractions', ['frac-simplify']), V('3fY1AqnrUhQ', 'Adding and subtracting fractions', ['frac-add']), V('qeWRewXB91g', 'Multiplying and dividing fractions', ['frac-mult', 'frac-div']), V('BKnPKiSrUm8', 'Mixed numbers and improper fractions', ['frac-improper', 'frac-mixed-add']), V('T6uqFvTRgjk', 'Fraction of an amount', ['frac-of'])],
    cards: [
      { title: 'Simplifying', lines: ['Divide top and bottom by the same number.', '12/18 → ÷6 → 2/3', 'Fully simplified = nothing else divides both.'] },
      { title: 'Fraction of an amount', lines: ['Divide by the bottom, times by the top.', '3/5 of 40: 40 ÷ 5 = 8, 8 × 3 = 24'] },
      { title: 'Adding & subtracting', lines: ['Make the bottoms the same first.', '1/3 + 1/4 = 4/12 + 3/12 = 7/12', 'Never add the bottoms together.'] },
      { title: 'Multiplying', lines: ['Top × top, bottom × bottom.', '2/3 × 4/5 = 8/15'] },
      { title: 'Dividing — KFC', lines: ['Keep the first. Flip the second. Change ÷ to ×.', '2/3 ÷ 4/5 = 2/3 × 5/4 = 10/12 = 5/6'] },
      { title: 'Mixed numbers', lines: ['2 3/4 → (2 × 4 + 3)/4 = 11/4', 'Turn mixed numbers into improper fractions before × or ÷.'] }
    ],
    flash: [
      { f: 'Simplify 12/18', b: '2/3' }, { f: '3/5 of 40', b: '24' }, { f: '1/3 + 1/4', b: '7/12' },
      { f: 'Dividing fractions: KFC means…', b: 'Keep, Flip, Change' }, { f: '2 3/4 as an improper fraction', b: '11/4' }, { f: '2/3 × 4/5', b: '8/15' }
    ],
    gens: [
      { id: 'frac-simplify', level: 1, make() { let n, d; do { n = ri(1, 9); d = ri(n + 1, 12); } while (gcd(n, d) !== 1); const k = ri(2, 6), N = n * k, D = d * k;
        const half = gcd(N, D) > 2 && k % 2 === 0 ? fstr(N / 2, D / 2) : `${N}/${D}`;
        return mc(`Write ${N}/${D} in its simplest form.`, `${n}/${d}`, [half !== `${N}/${D}` ? `${N / 2}/${D / 2}` : `${N + 1}/${D}`, `${d}/${n}`, `${n}/${d + 1}`, `${N}/${D}`, `${n + 1}/${d}`, `${n}/${d + 2}`].filter(x => x !== `${n}/${d}`),
          [`Find the biggest number that divides ${N} and ${D}: ${k}.`, `${N} ÷ ${k} = ${n}, ${D} ÷ ${k} = ${d}`, `${n}/${d}`]); } },
      { id: 'frac-of', level: 1, make() { const d = pick([3, 4, 5, 6, 8, 10]), n = ri(1, d - 1), amt = d * ri(3, 15);
        return num(`Work out ${n}/${d} of ${amt}`, amt / d * n, [`Divide by the bottom: ${amt} ÷ ${d} = ${amt / d}`, `Times by the top: ${amt / d} × ${n} = ${amt / d * n}`]); } },
      { id: 'frac-add', level: 2, make() { const b = ri(2, 7), d = ri(2, 8); if (b === d) return this.make(); const a = ri(1, b - 1), c = ri(1, d - 1); if (gcd(a, b) !== 1 || gcd(c, d) !== 1) return this.make(); const sub = Math.random() < .4 && a / b > c / d;
        const N = sub ? a * d - c * b : a * d + c * b, D = b * d; const right = mixed(N, D).includes(' ') ? fstr(N, D) : fstr(N, D);
        return mc(`Work out ${a}/${b} ${sub ? '−' : '+'} ${c}/${d}. Give your answer in its simplest form.`, right, [`${sub ? a - c : a + c}/${b + d}`, fstr(N + 1, D), fstr(sub ? N + 2 : N - 1, D), `${sub ? Math.abs(a - c) : a + c}/${b * d}`, fstr(N + 3, D)].filter(o => { const [x, y] = o.split('/').map(Number); return y ? Math.abs(x / y - N / D) > 1e-9 : Math.abs(x - N / D) > 1e-9; }),
          [`Common denominator: ${b} × ${d} = ${D}`, `${a}/${b} = ${a * d}/${D} and ${c}/${d} = ${c * b}/${D}`, `${a * d} ${sub ? '−' : '+'} ${c * b} = ${N}, so ${N}/${D}`, `Simplest form: ${right}`], { marks: 2 }); } },
      { id: 'frac-mult', level: 2, make() { const b = ri(2, 9), d = ri(2, 9), a = ri(1, b - 1), c = ri(1, d - 1); if (gcd(a, b) !== 1 || gcd(c, d) !== 1 || a * d === b * c) return this.make(); const right = fstr(a * c, b * d);
        return mc(`Work out ${a}/${b} × ${c}/${d}. Give your answer in its simplest form.`, right, [fstr(a * d, b * c), `${a + c}/${b + d}`, fstr(a * c + 1, b * d), fstr(a * c, b + d)],
          [`Top × top: ${a} × ${c} = ${a * c}`, `Bottom × bottom: ${b} × ${d} = ${b * d}`, `${a * c}/${b * d} = ${right}`]); } },
      { id: 'frac-improper', level: 2, make() { const w = ri(1, 5), d = ri(2, 9), n = ri(1, d - 1); if (gcd(n, d) !== 1) return this.make(); const N = w * d + n;
        return mc(`Write ${w} ${n}/${d} as an improper fraction.`, `${N}/${d}`, [`${w + n}/${d}`, `${w * n}/${d}`, `${N}/${d + w}`, `${w * d}/${n}`],
          [`Whole number × bottom: ${w} × ${d} = ${w * d}`, `Add the top: ${w * d} + ${n} = ${N}`, `${N}/${d}`]); } },
      { id: 'frac-div', level: 3, make() { const b = ri(2, 9), d = ri(2, 9), a = ri(1, b - 1), c = ri(1, d - 1); if (gcd(a, b) !== 1 || gcd(c, d) !== 1 || a * d === b * c) return this.make(); const right = mixed(a * d, b * c);
        return mc(`Work out ${a}/${b} ÷ ${c}/${d}. Give your answer in its simplest form.`, right, [mixed(a * c, b * d), mixed(b * c, a * d), mixed(a * d + 1, b * c), `${a * d}/${b * c}` === right ? mixed(a * d, b * c + 1) : `${a * d}/${b * c}`],
          [`KFC: Keep ${a}/${b}, Flip ${c}/${d} → ${d}/${c}, Change ÷ to ×.`, `${a}/${b} × ${d}/${c} = ${a * d}/${b * c}`, `Simplest form: ${right}`], { marks: 2 }); } },
      { id: 'frac-mixed-add', level: 3, make() { const w1 = ri(1, 4), w2 = ri(1, 4), b = pick([2, 3, 4]), d = pick([3, 5, 6]); if (b === d) return this.make(); const a = ri(1, b - 1), c = ri(1, d - 1);
        const N = (w1 * b + a) * d + (w2 * d + c) * b, D = b * d; const right = mixed(N, D);
        return mc(`Work out ${w1} ${a}/${b} + ${w2} ${c}/${d}. Give your answer as a mixed number.`, right, [mixed(N - D, D), mixed(N + 1, D), `${w1 + w2} ${a + c}/${b + d}`, mixed(N, D + 1)],
          [`Improper fractions: ${w1 * b + a}/${b} + ${w2 * d + c}/${d}`, `Common denominator ${D}: ${(w1 * b + a) * d}/${D} + ${(w2 * d + c) * b}/${D} = ${N}/${D}`, `As a mixed number: ${right}`], { marks: 3 }); } }
    ]
  };

  /* ---------- 6. Fractions, decimals & percentages ---------- */
  const fdp = {
    id: 'fdp', title: 'Fractions, Decimals & Percentages', grade: '2–4', spec: ['N10', 'N12'],
    blurb: 'Convert between all three, compare them, and recurring decimals.',
    videos: [V('rzKl-Nvaf6g', 'Converting fractions, decimals and percentages', ['fdp-d2p', 'fdp-p2d', 'fdp-order']), V('jfOGPDgMrp0', 'Fractions to decimals', ['fdp-f2d', 'fdp-compare-amounts']), V('oDF2p7Mpjsc', 'Decimals to fractions', ['fdp-d2f']), V('zNe2qXCDPIM', 'Recurring decimals', ['fdp-recurring'])],
    cards: [
      { title: 'Decimal ↔ percentage', lines: ['Decimal → % : × 100', '0.35 = 35%', '% → decimal : ÷ 100', '7% = 0.07'] },
      { title: 'Fraction → decimal', lines: ['Divide the top by the bottom.', '3/8 = 3 ÷ 8 = 0.375'] },
      { title: 'Decimal → fraction', lines: ['Write it over 10, 100 or 1000, then simplify.', '0.45 = 45/100 = 9/20'] },
      { title: 'Must-know set', lines: ['1/2 = 0.5 = 50%', '1/4 = 0.25 = 25%', '1/5 = 0.2 = 20%', '1/8 = 0.125 = 12.5%', '1/3 = 0.333… = 33.3…%'] },
      { title: 'Comparing', lines: ['Turn them all into decimals (or all into %).', 'Then compare like for like.'] }
    ],
    flash: [
      { f: '0.35 as a percentage', b: '35%' }, { f: '7% as a decimal', b: '0.07' }, { f: '3/8 as a decimal', b: '0.375' },
      { f: '0.45 as a fraction', b: '9/20' }, { f: '1/3 as a decimal', b: '0.333… (0.3 recurring)' }, { f: 'Best way to compare F, D and %', b: 'Turn them all into decimals' }
    ],
    gens: [
      { id: 'fdp-d2p', level: 1, make() { const p = ri(1, 99) + pick([0, 0, 0, 0.5]); const d = fix(p / 100);
        return num(`Write ${d} as a percentage. (Type the number only.)`, p, [`Decimal → percentage: × 100.`, `${d} × 100 = ${p}%`]); } },
      { id: 'fdp-p2d', level: 1, make() { const p = pick([ri(1, 9), ri(10, 99), ri(101, 150)]); const d = fix(p / 100);
        return num(`Write ${p}% as a decimal.`, d, [`Percentage → decimal: ÷ 100.`, `${p} ÷ 100 = ${d}`]); } },
      { id: 'fdp-f2d', level: 1, make() { const d = pick([2, 4, 5, 8, 10, 20, 25]), n = ri(1, d - 1); if (gcd(n, d) !== 1) return this.make(); const v = fix(n / d);
        return num(`Write ${n}/${d} as a decimal.`, v, [`Fraction → decimal: divide the top by the bottom.`, `${n} ÷ ${d} = ${v}`]); } },
      { id: 'fdp-d2f', level: 2, make() { const d = pick([20, 25, 50, 4, 5, 8]), n = ri(1, d - 1); if (gcd(n, d) !== 1) return this.make(); const v = fix(n / d), places = String(v).split('.')[1].length, P = Math.pow(10, places), top = Math.round(v * P);
        return mc(`Write ${v} as a fraction in its simplest form.`, `${n}/${d}`, [`${top}/${P}`, `${n}/${d * 2}`, `${top}/${P * 10}`, `${n + 1}/${d}`].filter(x => x !== `${n}/${d}`),
          [`${v} = ${top}/${P}`, `Simplify (÷${gcd(top, P)}): ${n}/${d}`]); } },
      { id: 'fdp-order', level: 2, make() {
        const pool = [[1, 2], [3, 5], [5, 8], [2, 3], [3, 4], [7, 10], [4, 5], [5, 6]]; const f = pick(pool), fv = f[0] / f[1];
        const vals = [{ s: `${f[0]}/${f[1]}`, v: fv }, { s: `${fix(fv + pick([-0.04, 0.03, 0.06]))}`, v: 0 }, { s: `${Math.round(fv * 100 + pick([-6, -2, 4]))}%`, v: 0 }, { s: `${fix(fv - 0.1)}`, v: 0 }];
        vals[1].v = Number(vals[1].s); vals[2].v = parseFloat(vals[2].s) / 100; vals[3].v = Number(vals[3].s);
        const best = vals.reduce((a, b) => b.v > a.v ? b : a); if (vals.filter(x => Math.abs(x.v - best.v) < 1e-9).length > 1) return this.make();
        return mc(`Which is the largest? ${vals.map(x => x.s).join(',  ')}`, best.s, vals.filter(x => x !== best).map(x => x.s),
          [`Turn them all into decimals:`, vals.map(x => `${x.s} = ${fix(x.v)}`).join(',  '), `Largest: ${best.s}`], { marks: 1 }); } },
      { id: 'fdp-recurring', level: 3, make() { const opt = pick([['1/3', '0.333…', ['0.3', '0.13', '3.3']], ['2/3', '0.666…', ['0.6', '0.67', '0.23']], ['1/9', '0.111…', ['0.9', '0.19', '1.9']], ['4/9', '0.444…', ['0.49', '0.94', '0.4']], ['1/6', '0.1666…', ['0.16', '0.6', '0.61']]]);
        return mc(`Write ${opt[0]} as a decimal.`, opt[1], opt[2], [`Divide: ${opt[0].replace('/', ' ÷ ')}.`, `The division never ends — the digits repeat.`, `${opt[0]} = ${opt[1]} (a recurring decimal)`]); } },
      { id: 'fdp-compare-amounts', level: 3, make() { const p = pick([15, 25, 35, 45, 60]), A = pick([40, 60, 80, 120]), fd = pick([3, 4, 5]), fn = ri(1, fd - 1), B = fd * ri(6, 20);
        const x = fix(p / 100 * A), y = fix(B / fd * fn); if (x === y) return this.make();
        return num(`Which is bigger: ${p}% of ${A} or ${fn}/${fd} of ${B}? Give the bigger value.`, Math.max(x, y), [`${p}% of ${A} = ${p / 100} × ${A} = ${x}`, `${fn}/${fd} of ${B} = ${B} ÷ ${fd} × ${fn} = ${y}`, `Bigger: ${Math.max(x, y)}`], { marks: 2 }); } }
    ]
  };

  /* ---------- 7. Units & measures ---------- */
  const units = {
    id: 'units', title: 'Units & Measures', grade: '2–3', spec: ['N13', 'R1', 'G14'],
    blurb: 'Converting length, mass, capacity, time and money.',
    videos: [],
    cards: [
      { title: 'Length', lines: ['10 mm = 1 cm', '100 cm = 1 m', '1000 m = 1 km'] },
      { title: 'Mass & capacity', lines: ['1000 g = 1 kg', '1000 kg = 1 tonne', '1000 ml = 1 litre', '100 cl = 1 litre'] },
      { title: 'Big → small, small → big', lines: ['Going to a SMALLER unit → multiply.', 'Going to a BIGGER unit → divide.', '3.2 km = 3200 m'] },
      { title: 'Time', lines: ['60 seconds = 1 minute. 60 minutes = 1 hour.', 'Time is NOT decimal: 1.5 hours = 1 hour 30 minutes.', '3¼ hours = 195 minutes.'] },
      { title: 'Area units (trap!)', lines: ['1 m = 100 cm, but…', '1 m² = 100 × 100 = 10 000 cm²'] }
    ],
    flash: [
      { f: 'cm in 1 m', b: '100' }, { f: 'g in 1 kg', b: '1000' }, { f: 'ml in 1 litre', b: '1000' },
      { f: '1.5 hours in minutes', b: '90' }, { f: '1 m² in cm²', b: '10 000' }, { f: 'Converting to a smaller unit — multiply or divide?', b: 'Multiply' }
    ],
    gens: [
      { id: 'u-length', level: 1, make() { const c = pick([['km', 'm', 1000], ['m', 'cm', 100], ['cm', 'mm', 10]]); const big = Math.random() < .5;
        const v = fix(ri(11, 95) / 10); if (big) return num(`Convert ${v} ${c[0]} into ${c[1]}`, fix(v * c[2]), [`1 ${c[0]} = ${c[2]} ${c[1]}`, `Smaller unit → multiply: ${v} × ${c[2]} = ${fix(v * c[2])}`]);
        const w = ri(2, 99) * (c[2] === 10 ? 1 : 10); return num(`Convert ${w} ${c[1]} into ${c[0]}`, fix(w / c[2]), [`1 ${c[0]} = ${c[2]} ${c[1]}`, `Bigger unit → divide: ${w} ÷ ${c[2]} = ${fix(w / c[2])}`]); } },
      { id: 'u-mass', level: 1, make() { if (Math.random() < .5) { const v = fix(ri(5, 95) / 10); return num(`Convert ${v} kg into grams`, fix(v * 1000), [`1 kg = 1000 g`, `${v} × 1000 = ${fix(v * 1000)} g`]); }
        const g = ri(1, 99) * 50; return num(`Convert ${g} g into kg`, fix(g / 1000), [`1 kg = 1000 g`, `${g} ÷ 1000 = ${fix(g / 1000)} kg`]); } },
      { id: 'u-time', level: 1, make() { const h = ri(1, 5), q = pick([[1, 4, 15], [1, 2, 30], [3, 4, 45], [1, 3, 20]]);
        return num(`How many minutes are there in ${h} ${q[0]}/${q[1]} hours?`, h * 60 + q[2], [`${h} hours = ${h} × 60 = ${h * 60} minutes`, `${q[0]}/${q[1]} of an hour = ${q[2]} minutes`, `${h * 60} + ${q[2]} = ${h * 60 + q[2]}`]); } },
      { id: 'u-capacity', level: 2, make() { if (Math.random() < .5) { const l = fix(ri(3, 45) / 10); return num(`How many millilitres are in ${l} litres?`, fix(l * 1000), [`1 litre = 1000 ml`, `${l} × 1000 = ${fix(l * 1000)} ml`]); }
        const ml = ri(2, 40) * 25; return num(`Write ${ml} ml in litres.`, fix(ml / 1000), [`1 litre = 1000 ml`, `${ml} ÷ 1000 = ${fix(ml / 1000)} litres`]); } },
      { id: 'u-money', level: 2, make() { const p = ri(105, 2999); if (Math.random() < .5) return num(`Write £${(p / 100).toFixed(2)} in pence.`, p, [`£1 = 100p`, `${(p / 100).toFixed(2)} × 100 = ${p}p`]);
        return num(`Write ${p}p in pounds. (Type the number only.)`, fix(p / 100), [`100p = £1`, `${p} ÷ 100 = £${(p / 100).toFixed(2)}`]); } },
      { id: 'u-area', level: 3, make() { const v = pick([['m²', 'cm²', '10 000', ['100', '1000', '1 000 000'], '100 × 100'], ['cm²', 'mm²', '100', ['10', '1000', '20'], '10 × 10'], ['m³', 'cm³', '1 000 000', ['1000', '10 000', '100'], '100 × 100 × 100']]);
        return mc(`How many ${v[1]} are in 1 ${v[0]}?`, v[2], v[3], [`Area and volume units are squared or cubed.`, `1 ${v[0]} = ${v[4]} = ${v[2]} ${v[1]}`, `Students often write ${v[3][0]} — that's the trap.`], { marks: 1 }); } },
      { id: 'u-time-calc', level: 3, make() { const sh = ri(13, 20), sm = pick([5, 15, 25, 35, 40, 45, 50, 55]), dh = ri(1, 2), dm = pick([20, 25, 35, 40, 45, 50]);
        const tot = sh * 60 + sm + dh * 60 + dm, eh = Math.floor(tot / 60) % 24, em = tot % 60; const t = (h, m) => `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
        const right = t(eh, em); const wrong = [t((sh + dh) % 24, (sm + dm) % 60), t((eh + 1) % 24, em), t((eh + 23) % 24, em), t(eh, (em + 10) % 60), t(eh, (em + 50) % 60)];
        return mc(`A film starts at ${t(sh, sm)} and lasts ${dh} hour${dh > 1 ? 's' : ''} ${dm} minutes. What time does it finish?`, right, wrong,
          [`Add the hours: ${t(sh, sm)} + ${dh} h = ${t(sh + dh, sm)}`, `Add ${dm} minutes: ${sm} + ${dm} = ${sm + dm} minutes${sm + dm >= 60 ? ` = 1 hour ${sm + dm - 60} min` : ''}`, `Finish: ${right}`, `Time isn't decimal — 60 minutes make an hour, not 100.`], { marks: 2 }); } }
    ]
  };

  // Source links (open the real sites; questions stay on their pages)
  const SRC = [
    { name: 'Physics & Maths Tutor', note: 'Edexcel topic questions + mark schemes', url: 'https://www.physicsandmathstutor.com/maths-revision/gcse-questions-edexcel/' },
    { name: 'Corbettmaths', note: 'Videos, practice questions, 5-a-day', url: 'https://corbettmaths.com/contents/' },
    { name: 'Maths Genie', note: 'Exam questions by topic and grade', url: 'https://www.mathsgenie.co.uk/' }
  ];
  const r2 = [fmp, hcflcm, powers, rounding, fractions, fdp, units];
  r2.forEach(t => { t.sources = SRC; });

  const M = window.MU_CONTENT && window.MU_CONTENT.maths;
  if (M) {
    const reg = M.regions.find(r => r.id === 'r2'); reg.topics = r2; reg.built = true;
    M.regions[0].topics.forEach(t => { t.sources = SRC; });
    // Extra Cognito video for BIDMAS
    const bid = M.regions[0].topics.find(t => t.id === 'bid'); if (bid) bid.videos = [V('70cAYYCJBuQ', 'How to use BODMAS')];
  }
})();
