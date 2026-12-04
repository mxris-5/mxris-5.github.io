/* Mario's Universe — Maths Region 4: Ratio & Percentages (Edexcel 1MA1: R2–R11, R16, N11) */
(function () {
  const { ri, nz, pick, fix, round, show, money, gcd, num, mc, V, register } = window.MUQ;

  const ratio = {
    id: 'ratio', title: 'Ratio', grade: '3–4', spec: ['R3', 'R4', 'R5', 'R6', 'R8', 'N11'],
    blurb: 'Simplifying, sharing in a ratio, ratios as fractions and 1 : n.',
    videos: [V('UcPVAh4igpI', 'What ratios are and how to simplify them', ['rt-simplify', 'rt-scale']), V('0loUi7GI-wY', 'Harder ratios and 1 : n', ['rt-1n']), V('OILoaRRxfJw', 'Converting ratios into fractions', ['rt-frac']), V('RePoSTH5Tkg', 'Proportional division', ['rt-share', 'rt-diff'])],
    cards: [
      { title: 'Simplifying', lines: ['Divide every part by the same number.', '12 : 18 → ÷6 → 2 : 3', 'Same units first: 50p : £2 = 50 : 200 = 1 : 4'] },
      { title: 'Sharing in a ratio', lines: ['Share £60 in the ratio 2 : 3.', 'Total parts: 2 + 3 = 5', 'One part: 60 ÷ 5 = 12', 'Shares: 2 × 12 = £24 and 3 × 12 = £36'] },
      { title: 'Ratio → fraction', lines: ['Red : blue = 3 : 5', 'Total parts = 8', 'Fraction red = 3/8, blue = 5/8'] },
      { title: 'Using one part you know', lines: ['Boys : girls = 3 : 4 and there are 12 boys.', '3 parts = 12 → 1 part = 4', 'Girls = 4 × 4 = 16'] },
      { title: 'The form 1 : n', lines: ['Divide both sides by the first number.', '4 : 10 → 1 : 2.5'] }
    ],
    flash: [
      { f: 'Simplify 15 : 25', b: '3 : 5' }, { f: 'Share £40 in the ratio 3 : 1 (larger share)', b: '£30' }, { f: 'A : B = 2 : 7. Fraction that is A', b: '2/9' },
      { f: '5 : 20 in the form 1 : n', b: '1 : 4' }, { f: 'First step when sharing', b: 'Add the parts to get the total' }, { f: 'Simplify 50p : £1', b: '1 : 2' }
    ],
    gens: [
      { id: 'rt-simplify', level: 1, make() { let a = ri(1, 7), b = ri(1, 9); if (gcd(a, b) !== 1 || a === b) return this.make(); const k = ri(2, 9);
        return mc(`Write ${a * k} : ${b * k} in its simplest form.`, `${a} : ${b}`, [`${b} : ${a}`, `${a + 1} : ${b}`, `${a} : ${b + 1}`, `1 : ${b * k - a * k}`, `${a * k - 1} : ${b * k - 1}`],
          [`Find the biggest number that divides both: ${k}.`, `${a * k} ÷ ${k} = ${a}, ${b * k} ÷ ${k} = ${b}`, `${a} : ${b}`]); } },
      { id: 'rt-share', level: 1, make() { const a = ri(1, 5), b = ri(2, 7); if (a === b) return this.make(); const part = ri(3, 25), total = (a + b) * part, big = Math.max(a, b) * part;
        return num(`Share £${total} in the ratio ${a} : ${b}. How much is the larger share, in £?`, big, [`Total parts: ${a} + ${b} = ${a + b}`, `One part: ${total} ÷ ${a + b} = ${part}`, `Larger share: ${Math.max(a, b)} × ${part} = £${big}`]); } },
      { id: 'rt-scale', level: 2, make() { const a = ri(2, 5), b = ri(2, 7); if (a === b) return this.make(); const k = ri(2, 9);
        return num(`The ratio of boys to girls in a club is ${a} : ${b}. There are ${a * k} boys. How many girls are there?`, b * k, [`${a} parts = ${a * k} boys`, `1 part = ${a * k} ÷ ${a} = ${k}`, `Girls = ${b} × ${k} = ${b * k}`]); } },
      { id: 'rt-frac', level: 2, make() { const a = ri(1, 7), b = ri(1, 9); if (gcd(a, b) !== 1 || a === b) return this.make(); const t = a + b;
        const f = (n, d) => { const g = gcd(n, d); return `${n / g}/${d / g}`; };
        return mc(`In a bag, red : blue counters = ${a} : ${b}. What fraction of the counters are red?`, f(a, t), [`${a}/${b}`, f(b, t), `${b}/${a}`, `1/${a}`, `${a}/${t + 1}`],
          [`Total parts: ${a} + ${b} = ${t}`, `Red is ${a} of those ${t} parts.`, `Fraction red = ${f(a, t)}`, `Careful: ${a}/${b} compares red to blue, not to the total.`], { same: (x, y) => { const v = s => { const [p, q] = s.split('/').map(Number); return p / q; }; return Math.abs(v(x) - v(y)) < 1e-9; } }); } },
      { id: 'rt-1n', level: 2, make() { const a = pick([2, 4, 5, 8, 10]), n = pick([1.5, 2.5, 3, 3.5, 4, 1.25, 0.5]); const b = fix(a * n);
        return num(`Write ${a} : ${show(b)} in the form 1 : n. What is n?`, n, [`Divide both numbers by ${a}.`, `${a} ÷ ${a} = 1, ${show(b)} ÷ ${a} = ${show(n)}`, `1 : ${show(n)}`]); } },
      { id: 'rt-diff', level: 3, make() { const a = ri(1, 5), b = a + ri(1, 5), part = ri(2, 15), diff = (b - a) * part;
        return num(`Amy and Ben share money in the ratio ${a} : ${b}. Ben gets £${diff} more than Amy. How much does Amy get, in £?`, a * part, [`Difference in parts: ${b} − ${a} = ${b - a}`, `${b - a} parts = £${diff}, so 1 part = £${part}`, `Amy: ${a} × ${part} = £${a * part}`], { marks: 3 }); } }
    ]
  };

  const proportion = {
    id: 'propn', title: 'Proportion & Best Buys', grade: '3–4', spec: ['R7', 'R10'],
    blurb: 'Recipes, unit prices, best value and simple inverse proportion.',
    videos: [V('2eJCrbEhaWQ', 'Scaling up and down with proportion', ['pr-unitary', 'pr-recipe', 'pr-inverse']), V('03JX5c2AY8M', 'Best buy questions', ['pr-best'])],
    cards: [
      { title: 'Unitary method', lines: ['Find the value of ONE first.', '5 pens cost £3.50 → 1 pen = 70p', '8 pens = 8 × 70p = £5.60'] },
      { title: 'Recipes', lines: ['Find the multiplier.', 'Serves 4 → want 10: × 10/4 = × 2.5', '300 g × 2.5 = 750 g'] },
      { title: 'Best buys', lines: ['Work out the price per 1 item (or per 1 g).', 'Lower price per unit = better value.', 'Always show both unit prices.'] },
      { title: 'Inverse proportion', lines: ['More workers → less time.', '6 workers take 10 days = 60 worker-days.', '4 workers: 60 ÷ 4 = 15 days.'] }
    ],
    flash: [
      { f: 'Unitary method: first step', b: 'Find the value of one' }, { f: '3 apples cost 90p. 7 apples cost…', b: '£2.10' }, { f: 'Best value means…', b: 'Lowest price per unit' },
      { f: '2 people take 6 hours. 3 people take…', b: '4 hours' }, { f: 'Recipe for 2 → for 5: multiply by', b: '2.5' }, { f: 'More workers, same job →', b: 'Less time (inverse proportion)' }
    ],
    gens: [
      { id: 'pr-unitary', level: 1, make() { const n = ri(2, 8), unit = ri(15, 95), m = ri(2, 12); if (m === n) return this.make();
        return num(`${n} pens cost ${money(n * unit / 100)}. How much do ${m} pens cost, in £?`, fix(m * unit / 100), [`1 pen: ${money(n * unit / 100)} ÷ ${n} = ${money(unit / 100)}`, `${m} pens: ${m} × ${money(unit / 100)} = ${money(m * unit / 100)}`]); } },
      { id: 'pr-recipe', level: 2, make() { const p1 = pick([2, 4, 6, 8]), p2 = pick([3, 5, 10, 12, 14]), per = ri(2, 12) * 25; if (p1 === p2) return this.make(); const amt = per * p1, ans = per * p2;
        return num(`A recipe for ${p1} people uses ${amt} g of flour. How much flour is needed for ${p2} people, in grams?`, ans, [`Flour for 1 person: ${amt} ÷ ${p1} = ${per} g`, `For ${p2} people: ${per} × ${p2} = ${ans} g`]); } },
      { id: 'pr-best', level: 2, make() { const s1 = pick([250, 400, 500]), s2 = pick([750, 1000, 1200]), u1 = ri(30, 60) / 100, u2 = u1 + pick([-0.08, -0.05, 0.05, 0.07]);
        const p1 = round(s1 / 100 * u1, 2), p2 = round(s2 / 100 * u2, 2), c1 = p1 / s1, c2 = p2 / s2; if (Math.abs(c1 - c2) < 0.0002) return this.make(); const best = c1 < c2 ? 'Small' : 'Large';
        return mc(`Small box: ${s1} g for ${money(p1)}. Large box: ${s2} g for ${money(p2)}. Which is better value?`, `${best} box`, [`${best === 'Small' ? 'Large' : 'Small'} box`, 'They are the same', 'You can\'t tell'],
          [`Price per 100 g — small: ${money(p1)} ÷ ${s1 / 100} = ${(p1 / s1 * 100).toFixed(3)}`, `Large: ${money(p2)} ÷ ${s2 / 100} = ${(p2 / s2 * 100).toFixed(3)}`, `Lower price per 100 g → ${best.toLowerCase()} box.`], { marks: 3 }); } },
      { id: 'pr-inverse', level: 3, make() { const w1 = pick([2, 3, 4, 6, 8]), d1 = pick([6, 9, 10, 12, 15]), total = w1 * d1; const opts = []; for (let w = 2; w <= 12; w++) if (w !== w1 && total % w === 0) opts.push(w); if (!opts.length) return this.make(); const w2 = pick(opts);
        return num(`${w1} builders take ${d1} days to build a wall. How many days would ${w2} builders take, working at the same rate?`, total / w2, [`Total work: ${w1} × ${d1} = ${total} builder-days`, `${w2} builders: ${total} ÷ ${w2} = ${total / w2} days`, `More builders → fewer days (inverse proportion).`], { marks: 2 }); } }
    ]
  };

  const percent = {
    id: 'pct', title: 'Percentages', grade: '3–5', spec: ['R9'],
    blurb: 'Percentages of amounts, multipliers, percentage change and reverse percentages.',
    videos: [V('bD7UXhOhTng', 'Percentage of a number', ['pc-of', 'pc-as']), V('MTxNPBupKMo', 'Increase and decrease with multipliers', ['pc-mult', 'pc-incdec']), V('6CM8fUhatEc', 'Percentage change', ['pc-change']), V('dIeb2ryQ1ko', 'Reverse percentages', ['pc-reverse'])],
    cards: [
      { title: 'Percentage of an amount', lines: ['10% = ÷ 10. 1% = ÷ 100.', '35% of 80 = 30% + 5% = 24 + 4 = 28', 'Calculator: 0.35 × 80'] },
      { title: 'Multipliers', lines: ['Increase by 15% → × 1.15', 'Decrease by 15% → × 0.85', '£240 up 15%: 240 × 1.15 = £276'] },
      { title: 'Percentage change', lines: ['change ÷ original × 100', '80 → 92: change 12', '12 ÷ 80 × 100 = 15% increase'] },
      { title: 'Reverse percentages', lines: ['After 20% off it costs £64. Original?', '£64 is 80% of the original.', '64 ÷ 0.8 = £80', 'Never take 20% of £64!'] },
      { title: 'One as a % of another', lines: ['18 out of 40 → 18 ÷ 40 × 100 = 45%'] }
    ],
    flash: [
      { f: '10% of 350', b: '35' }, { f: 'Multiplier for a 7% increase', b: '1.07' }, { f: 'Multiplier for a 30% decrease', b: '0.7' },
      { f: 'Percentage change formula', b: 'change ÷ original × 100' }, { f: 'Reverse %: after 10% off, £45. Original?', b: '£50' }, { f: '12 out of 48 as a %', b: '25%' }
    ],
    gens: [
      { id: 'pc-of', level: 1, make() { const p = pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 60, 75]), a = ri(2, 30) * 20;
        return num(`Work out ${p}% of ${a}`, p * a / 100, [`10% of ${a} = ${a / 10}`, p % 10 === 5 ? `5% = ${a / 20}` : `1% = ${a / 100}`, `${p}% = ${p / 100} × ${a} = ${show(p * a / 100)}`]); } },
      { id: 'pc-mult', level: 1, make() { const p = pick([3, 5, 7, 12, 15, 20, 25, 35, 40, 2.5]), up = Math.random() < .5; const m = fix(up ? 1 + p / 100 : 1 - p / 100);
        return num(`What decimal multiplier ${up ? 'increases' : 'decreases'} an amount by ${p}%?`, m, [`${up ? '100% + ' : '100% − '}${p}% = ${fix(up ? 100 + p : 100 - p)}%`, `As a decimal: ${m}`]); } },
      { id: 'pc-incdec', level: 2, make() { const p = pick([5, 10, 12, 15, 20, 25, 30, 35]), a = ri(4, 60) * 20, up = Math.random() < .5; const m = up ? 1 + p / 100 : 1 - p / 100, r = round(a * m, 2);
        return num(`${up ? 'Increase' : 'Decrease'} £${a} by ${p}%. Give the new amount in £.`, r, [`Multiplier: ${fix(m)}`, `${a} × ${fix(m)} = ${show(r)}`], { marks: 2 }); } },
      { id: 'pc-change', level: 2, make() { const o = ri(4, 40) * 20, p = pick([5, 10, 15, 20, 25, 30, 40, 45]), up = Math.random() < .5; const n = fix(o * (up ? 1 + p / 100 : 1 - p / 100));
        return num(`A price changes from £${o} to £${show(n)}. Work out the percentage ${up ? 'increase' : 'decrease'}.`, p, [`Change: ${show(Math.abs(n - o))}`, `÷ original: ${show(Math.abs(n - o))} ÷ ${o} = ${p / 100}`, `× 100 = ${p}%`], { marks: 2 }); } },
      { id: 'pc-reverse', level: 3, make() { const p = pick([10, 15, 20, 25, 30, 40]), o = ri(4, 40) * 20, up = Math.random() < .4; const after = fix(o * (up ? 1 + p / 100 : 1 - p / 100));
        return num(`After a ${p}% ${up ? 'increase' : 'reduction'}, a coat costs £${show(after)}. What was the price before the ${up ? 'increase' : 'reduction'}, in £?`, o,
          [`£${show(after)} is ${up ? 100 + p : 100 - p}% of the original.`, `Original = ${show(after)} ÷ ${fix(up ? 1 + p / 100 : 1 - p / 100)} = £${o}`, `Common mistake: ${up ? 'subtracting' : 'adding'} ${p}% of £${show(after)} — that gives the wrong answer.`], { marks: 3 }); } },
      { id: 'pc-as', level: 3, make() { const b = pick([20, 25, 40, 50, 80, 200]), p = pick([5, 15, 35, 45, 60, 85]); const a = b * p / 100; if (!Number.isInteger(a)) return this.make();
        return num(`In a test, Ali scores ${a} out of ${b}. What percentage is this?`, p, [`${a} ÷ ${b} = ${p / 100}`, `× 100 = ${p}%`]); } }
    ]
  };

  const compound = {
    id: 'cmeasures', title: 'Speed, Density & Pressure', grade: '4–5', spec: ['R11', 'R1'],
    blurb: 'Compound measures: the three formula triangles and converting units.',
    videos: [],
    cards: [
      { title: 'Speed', lines: ['speed = distance ÷ time', 'distance = speed × time', 'time = distance ÷ speed'] },
      { title: 'Density', lines: ['density = mass ÷ volume', 'mass = density × volume', 'g/cm³ or kg/m³'] },
      { title: 'Pressure', lines: ['pressure = force ÷ area', 'Units: N/m² (newtons per square metre)'] },
      { title: 'Time trap', lines: ['45 minutes = 0.75 hours (÷ 60).', '2 h 30 min = 2.5 h, NOT 2.3 h.'] },
      { title: 'km/h → m/s', lines: ['× 1000 then ÷ 3600.', '18 km/h = 18000 m ÷ 3600 s = 5 m/s'] }
    ],
    flash: [
      { f: 'Speed formula', b: 'distance ÷ time' }, { f: 'Density formula', b: 'mass ÷ volume' }, { f: 'Pressure formula', b: 'force ÷ area' },
      { f: '30 minutes in hours', b: '0.5' }, { f: '36 km/h in m/s', b: '10' }, { f: 'Units of density', b: 'g/cm³ or kg/m³' }
    ],
    gens: [
      { id: 'cm-speed', level: 1, make() { const s = ri(3, 18) * 5, t = pick([1.5, 2, 2.5, 3, 4, 0.5]); const d = s * t;
        return num(`A car travels ${show(d)} km in ${show(t)} hours. Work out its average speed in km/h.`, s, [`Speed = distance ÷ time`, `${show(d)} ÷ ${show(t)} = ${s} km/h`]); } },
      { id: 'cm-time', level: 2, make() { const s = pick([40, 48, 60, 72, 80, 90]), mins = pick([15, 20, 30, 40, 45, 50]); const d = s * mins / 60; if (!Number.isInteger(d)) return this.make();
        return num(`A train travels ${d} km at ${s} km/h. How many minutes does the journey take?`, mins, [`Time = distance ÷ speed = ${d} ÷ ${s} = ${fix(d / s)} hours`, `× 60 = ${mins} minutes`]); } },
      { id: 'cm-density', level: 2, make() { const dens = pick([2, 2.5, 4, 7.5, 8, 9, 11]), v = ri(2, 20) * 10; const m = fix(dens * v);
        return num(`A metal block has mass ${show(m)} g and volume ${v} cm³. Work out its density in g/cm³.`, dens, [`Density = mass ÷ volume`, `${show(m)} ÷ ${v} = ${show(dens)} g/cm³`]); } },
      { id: 'cm-mass', level: 2, make() { const dens = pick([0.8, 1.2, 2.7, 7.8, 19.3]), v = ri(2, 30) * 5; const m = fix(dens * v);
        return num(`A material has density ${show(dens)} g/cm³. Work out the mass of ${v} cm³ of it, in grams.`, m, [`Mass = density × volume`, `${show(dens)} × ${v} = ${show(m)} g`]); } },
      { id: 'cm-pressure', level: 3, make() { const a = pick([0.5, 1.5, 2, 2.5, 4, 0.25]), p = ri(2, 40) * 20; const f = fix(p * a);
        return num(`A force of ${show(f)} N acts on an area of ${show(a)} m². Work out the pressure in N/m².`, p, [`Pressure = force ÷ area`, `${show(f)} ÷ ${show(a)} = ${show(p)} N/m²`], { marks: 2 }); } },
      { id: 'cm-convert', level: 3, make() { const ms = pick([5, 10, 15, 20, 25, 30]); const kmh = ms * 3.6;
        return num(`Convert ${show(kmh)} km/h into metres per second.`, ms, [`${show(kmh)} km = ${show(kmh * 1000)} m per hour`, `1 hour = 3600 s`, `${show(kmh * 1000)} ÷ 3600 = ${ms} m/s`], { marks: 2 }); } }
    ]
  };

  const scale = {
    id: 'scale', title: 'Scale Drawings & Maps', grade: '3–4', spec: ['R2'],
    blurb: 'Map scales, scale drawings and scale factors.',
    videos: [V('6XpBX-7cDPE', 'Using scales on maps and scale diagrams')],
    cards: [
      { title: 'Map scales', lines: ['1 : 50 000 means 1 cm on the map = 50 000 cm in real life.', '50 000 cm = 500 m = 0.5 km'] },
      { title: 'Map → real', lines: ['Multiply by the scale, then convert units.', '4 cm × 50 000 = 200 000 cm = 2 km'] },
      { title: 'Real → map', lines: ['Convert to cm, then divide by the scale.', '3.5 km = 350 000 cm ÷ 25 000 = 14 cm'] },
      { title: 'Unit ladder', lines: ['100 cm = 1 m', '1000 m = 1 km', '1 km = 100 000 cm'] }
    ],
    flash: [
      { f: 'cm in 1 km', b: '100 000' }, { f: '1 : 25 000 map, 2 cm =', b: '500 m' }, { f: 'Map → real: multiply or divide?', b: 'Multiply' },
      { f: 'Real → map: multiply or divide?', b: 'Divide' }, { f: 'Scale 1 cm : 5 m, drawing 3 cm =', b: '15 m' }, { f: '1 : 100 000 — 1 cm is', b: '1 km' }
    ],
    gens: [
      { id: 'sc-map', level: 1, make() { const sc = pick([10000, 20000, 25000, 50000, 100000]), cm = pick([2, 3, 4, 5, 6, 8, 1.5, 2.5]); const km = fix(cm * sc / 100000);
        return num(`A map has a scale of 1 : ${show(sc)}. Two towns are ${show(cm)} cm apart on the map. How far apart are they in real life, in km?`, km, [`${show(cm)} × ${show(sc)} = ${show(cm * sc)} cm`, `÷ 100 000 (cm in a km) = ${show(km)} km`], { marks: 2 }); } },
      { id: 'sc-drawing', level: 1, make() { const m = pick([2, 5, 10, 20]), cm = fix(ri(11, 89) / 10);
        return num(`A scale drawing uses 1 cm to represent ${m} m. A wall measures ${show(cm)} cm on the drawing. How long is the real wall, in metres?`, fix(cm * m), [`Each cm is ${m} m.`, `${show(cm)} × ${m} = ${show(fix(cm * m))} m`]); } },
      { id: 'sc-reverse', level: 2, make() { const sc = pick([20000, 25000, 50000]), cm = ri(2, 16); const km = fix(cm * sc / 100000);
        return num(`On a 1 : ${show(sc)} map, how many cm would represent a real distance of ${show(km)} km?`, cm, [`${show(km)} km = ${show(km * 100000)} cm`, `÷ ${show(sc)} = ${cm} cm`], { marks: 2 }); } },
      { id: 'sc-ratio', level: 3, make() { const cm = pick([1, 2, 4, 5]), km = pick([1, 2, 5, 10]); const n = km * 100000 / cm;
        return mc(`On a map, ${cm} cm represents ${km} km. Write the scale as a ratio in the form 1 : n.`, `1 : ${show(n)}`, [`1 : ${show(n / 100)}`, `1 : ${show(km / cm)}`, `1 : ${show(n * 10)}`, `${cm} : ${km}`],
          [`${km} km = ${show(km * 100000)} cm`, `${cm} : ${show(km * 100000)}`, `÷ ${cm}: 1 : ${show(n)}`], { marks: 2 }); } }
    ]
  };

  const growth = {
    id: 'growth', title: 'Growth, Decay & Interest', grade: '4–5', spec: ['R16', 'R9'],
    blurb: 'Simple interest, compound interest and depreciation.',
    videos: [V('fqDOKz2m5rY', 'Simple interest', ['gr-simple']), V('MTxNPBupKMo', 'Multipliers (the key to compound interest)', ['gr-compound', 'gr-depreciate', 'gr-mult'])],
    cards: [
      { title: 'Simple interest', lines: ['Same amount of interest every year.', '£500 at 3% for 4 years:', '3% of 500 = £15 a year × 4 = £60'] },
      { title: 'Compound interest', lines: ['Interest is added on, then earns interest itself.', 'Amount = P × (multiplier)ⁿ', '£2000 at 5% for 3 years = 2000 × 1.05³ = £2315.25'] },
      { title: 'Depreciation', lines: ['Value goes DOWN by a % each year.', 'Car £12 000, loses 15% a year:', '12 000 × 0.85² = £8670 after 2 years'] },
      { title: 'Watch out', lines: ['Compound ≠ simple.', 'Never just multiply the % by the years for compound questions.'] }
    ],
    flash: [
      { f: 'Compound interest formula', b: 'P × (multiplier)ⁿ' }, { f: 'Multiplier for 4% growth', b: '1.04' }, { f: 'Multiplier for 20% depreciation', b: '0.8' },
      { f: '£100 at 10% compound for 2 years', b: '£121' }, { f: '£100 at 10% simple for 2 years', b: '£120' }, { f: 'Depreciation means value…', b: 'goes down' }
    ],
    gens: [
      { id: 'gr-simple', level: 1, make() { const P = ri(2, 40) * 100, r = pick([2, 3, 4, 5, 6]), n = ri(2, 6); const I = P * r / 100 * n;
        return num(`£${show(P)} is invested at ${r}% simple interest per year. How much interest is earned in ${n} years, in £?`, I, [`One year: ${r}% of ${show(P)} = £${show(P * r / 100)}`, `${n} years: ${show(P * r / 100)} × ${n} = £${show(I)}`]); } },
      { id: 'gr-compound', level: 2, make() { const P = ri(5, 50) * 100, r = pick([2, 3, 4, 5, 6, 8]), n = ri(2, 4); const A = round(P * Math.pow(1 + r / 100, n), 2);
        return num(`£${show(P)} is invested at ${r}% compound interest per year. What is it worth after ${n} years? Give your answer to the nearest penny, in £.`, A, [`Multiplier: ${fix(1 + r / 100)}`, `${show(P)} × ${fix(1 + r / 100)}${['', '', '²', '³', '⁴'][n]} = ${A.toFixed(2)}`], { marks: 3 }); } },
      { id: 'gr-depreciate', level: 2, make() { const P = ri(6, 30) * 1000, r = pick([10, 15, 20, 25]), n = ri(2, 3); const A = round(P * Math.pow(1 - r / 100, n), 2);
        return num(`A car costs £${show(P)}. It loses ${r}% of its value each year. What is it worth after ${n} years, in £?`, A, [`Multiplier: ${fix(1 - r / 100)}`, `${show(P)} × ${fix(1 - r / 100)}${['', '', '²', '³'][n]} = £${show(A)}`], { marks: 3 }); } },
      { id: 'gr-mult', level: 3, make() { const r = pick([3, 4, 6, 7, 15]), n = ri(3, 9), up = Math.random() < .6; const m = fix(up ? 1 + r / 100 : 1 - r / 100);
        return mc(`Which calculation gives the value of £P after ${n} years of ${r}% ${up ? 'compound growth' : 'depreciation'} per year?`, `P × ${m}${window.MUQ.sup(n)}`,
          [`P × ${fix(r / 100)}${window.MUQ.sup(n)}`, `P × ${m} × ${n}`, `P + ${r * n}%`, `P × ${fix(up ? 1 - r / 100 : 1 + r / 100)}${window.MUQ.sup(n)}`],
          [`Each year multiplies by ${m}.`, `${n} years → × ${m} ${n} times = × ${m}${window.MUQ.sup(n)}`]); } },
      { id: 'gr-years', level: 3, make() { const P = pick([1000, 2000, 5000]), r = pick([5, 8, 10, 12]), target = round(P * pick([1.25, 1.3, 1.4, 1.5]), 0);
        let n = 0, v = P; while (v <= target) { v *= 1 + r / 100; n++; }
        return num(`£${show(P)} is invested at ${r}% compound interest. After how many whole years will it first be worth more than £${show(target)}?`, n,
          [`Multiply by ${fix(1 + r / 100)} year by year:`, Array.from({ length: n }, (_, i) => `Year ${i + 1}: £${round(P * Math.pow(1 + r / 100, i + 1), 2).toFixed(2)}`).join(' · '), `First above £${show(target)} after ${n} years.`], { marks: 2 }); } }
    ]
  };

  register('r4', [ratio, proportion, percent, compound, scale, growth]);
})();
