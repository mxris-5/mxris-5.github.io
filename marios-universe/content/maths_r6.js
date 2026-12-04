/* Mario's Universe — Maths Region 6: Data & Probability (Edexcel 1MA1: S1, S2, S4, S5, S6, P1–P8) */
(function () {
  const { ri, nz, pick, shuffle, fix, round, show, gcd, num, mc, register } = window.MUQ;
  const F = (n, d) => { const g = gcd(n, d); return d / g === 1 ? `${n / g}` : `${n / g}/${d / g}`; };
  const fsame = (x, y) => { const v = s => { const [a, b] = s.split('/').map(Number); return b ? a / b : a; }; return Math.abs(v(x) - v(y)) < 1e-9; };

  const charts = {
    id: 'charts', title: 'Sampling & Charts', grade: '2–4', spec: ['S1', 'S2'],
    blurb: 'Types of data, sampling, pie charts and two-way tables.',
    videos: [],
    cards: [
      { title: 'Types of data', lines: ['Qualitative: words (colours, names).', 'Discrete: counted (number of pets).', 'Continuous: measured (height, time).'] },
      { title: 'Sampling', lines: ['A sample should be random and big enough.', 'Bias: a sample that misses some groups.', 'E.g. surveying only one class about the whole school.'] },
      { title: 'Pie charts', lines: ['Angle = frequency ÷ total × 360°.', '15 out of 60 → 15/60 × 360 = 90°'] },
      { title: 'Two-way tables', lines: ['Rows and columns add up to totals.', 'Fill in the gaps by subtracting from totals.'] }
    ],
    flash: [
      { f: 'Height is … data', b: 'Continuous' }, { f: 'Number of goals is … data', b: 'Discrete' }, { f: 'Pie chart angle formula', b: 'frequency ÷ total × 360' },
      { f: 'A biased sample is…', b: 'Not representative of the population' }, { f: '45 out of 90 on a pie chart', b: '180°' }, { f: 'Favourite colour is … data', b: 'Qualitative' }
    ],
    gens: [
      { id: 'ch-type', level: 1, make() { const o = pick([['the heights of students', 'Continuous'], ['the time taken to run 100 m', 'Continuous'], ['the number of pets people own', 'Discrete'], ['shoe sizes', 'Discrete'], ['favourite football team', 'Qualitative'], ['eye colour', 'Qualitative']]);
        return mc(`What type of data is ${o[0]}?`, o[1], ['Continuous', 'Discrete', 'Qualitative', 'Primary'].filter(x => x !== o[1]), [`Qualitative = words. Discrete = counted. Continuous = measured.`, `${o[0][0].toUpperCase() + o[0].slice(1)}: ${o[1].toLowerCase()}.`]); } },
      { id: 'ch-bias', level: 2, make() { const o = pick([['A school wants to know what all its students think about lunches. It asks 20 students in Year 7 only.', 'Biased — only one year group is asked'], ['A council asks people in a gym how often they exercise, to find out about the whole town.', 'Biased — gym users exercise more than average'], ['A shop asks 200 customers chosen at random over a whole week what they think.', 'Fair — random and a good size']]);
        return mc(`${o[0]} Is the sample fair or biased?`, o[1], shuffle(['Biased — only one year group is asked', 'Biased — gym users exercise more than average', 'Fair — random and a good size', 'Fair — any sample is fine', 'Biased — the sample is too big'].filter(x => x !== o[1])), [`A fair sample is random and represents the whole population.`, o[1]], { marks: 1 }); } },
      { id: 'ch-pie', level: 2, make() { const tot = pick([30, 36, 40, 45, 60, 72, 90, 120, 180]); const opts = []; for (let f = 1; f < tot; f++) if (Number.isInteger(f / tot * 360)) opts.push(f); const f = pick(opts.filter(x => x > 1));
        return num(`In a survey of ${tot} people, ${f} chose tennis. Work out the angle for tennis on a pie chart, in degrees.`, f / tot * 360, [`Angle = ${f} ÷ ${tot} × 360`, `= ${f / tot * 360}°`], { marks: 2 }); } },
      { id: 'ch-pie-rev', level: 3, make() { const tot = pick([40, 60, 72, 90, 120]); const a = pick([30, 45, 60, 72, 90, 120]); const f = a / 360 * tot; if (!Number.isInteger(f)) return this.make();
        return num(`A pie chart shows ${tot} people. The sector for "bus" has an angle of ${a}°. How many people travel by bus?`, f, [`${a}° out of 360° is ${a}/360 of the people.`, `${a} ÷ 360 × ${tot} = ${f}`], { marks: 2 }); } },
      { id: 'ch-twoway', level: 2, make() { const bA = ri(5, 20), bB = ri(5, 20), gA = ri(5, 20), gB = ri(5, 20); const boys = bA + bB, totA = bA + gA, total = boys + gA + gB;
        return num(`In a two-way table: ${boys} boys in total, ${bA} boys chose art, ${totA} students chose art altogether, and there are ${total} students. How many girls did NOT choose art?`, gB, [`Girls who chose art: ${totA} − ${bA} = ${gA}`, `Total girls: ${total} − ${boys} = ${gA + gB}`, `Girls not choosing art: ${gA + gB} − ${gA} = ${gB}`], { marks: 3 }); } }
    ]
  };

  const averages = {
    id: 'averages', title: 'Averages & Spread', grade: '2–4', spec: ['S4', 'S5'],
    blurb: 'Mean, median, mode, range and the mean from a frequency table.',
    videos: [],
    cards: [
      { title: 'The averages', lines: ['Mean: add up, divide by how many.', 'Median: middle value in order.', 'Mode: most common.'] },
      { title: 'Range', lines: ['Biggest − smallest.', 'Measures how spread out the data is.'] },
      { title: 'Median with an even count', lines: ['Order them. Take the two middle values.', 'Median = halfway between them.', '3, 5, 8, 10 → (5 + 8) ÷ 2 = 6.5'] },
      { title: 'Mean from a frequency table', lines: ['Multiply each value by its frequency.', 'Add those up, then ÷ total frequency.'] },
      { title: 'Missing value', lines: ['Mean of 5 numbers is 8 → total is 40.', 'Total − known values = missing value.'] }
    ],
    flash: [
      { f: 'Mean of 2, 4, 9', b: '5' }, { f: 'Median of 3, 7, 1, 9, 4', b: '4' }, { f: 'Range of 12, 3, 18, 7', b: '15' },
      { f: 'Mode means…', b: 'Most common value' }, { f: 'Median of 2, 4, 6, 10', b: '5' }, { f: 'Mean of 4 numbers is 6. Total?', b: '24' }
    ],
    gens: [
      { id: 'av-mean', level: 1, make() { const n = ri(4, 7), m = ri(4, 20); const xs = Array.from({ length: n - 1 }, () => ri(1, 30)); const last = m * n - xs.reduce((a, b) => a + b, 0); if (last < 0 || last > 40) return this.make(); xs.push(last); const d = shuffle(xs);
        return num(`Find the mean of: ${d.join(', ')}`, m, [`Total: ${d.join(' + ')} = ${m * n}`, `÷ ${n} = ${m}`]); } },
      { id: 'av-median', level: 1, make() { const n = ri(5, 8); const d = Array.from({ length: n }, () => ri(1, 40)); const s = d.slice().sort((a, b) => a - b); const med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
        return num(`Find the median of: ${d.join(', ')}`, med, [`In order: ${s.join(', ')}`, n % 2 ? `Middle value: ${med}` : `Two middle values: ${s[n / 2 - 1]} and ${s[n / 2]} → halfway = ${show(med)}`]); } },
      { id: 'av-mode-range', level: 1, make() { const mode = ri(2, 20); const d = shuffle([mode, mode, mode, ...Array.from({ length: 4 }, () => ri(1, 30)).filter(x => x !== mode)]); const counts = {}; d.forEach(x => counts[x] = (counts[x] || 0) + 1); if (Object.values(counts).filter(c => c >= 3).length > 1) return this.make();
        if (Math.random() < .5) return num(`Find the mode of: ${d.join(', ')}`, mode, [`The value that appears most often: ${mode} (${counts[mode]} times)`]);
        const r = Math.max(...d) - Math.min(...d); return num(`Find the range of: ${d.join(', ')}`, r, [`Biggest: ${Math.max(...d)}, smallest: ${Math.min(...d)}`, `${Math.max(...d)} − ${Math.min(...d)} = ${r}`]); } },
      { id: 'av-missing', level: 2, make() { const n = ri(4, 6), m = ri(5, 15); const known = Array.from({ length: n - 1 }, () => ri(2, 25)); const miss = m * n - known.reduce((a, b) => a + b, 0); if (miss < 1 || miss > 40) return this.make();
        return num(`The mean of ${n} numbers is ${m}. ${n - 1} of them are ${known.join(', ')}. Find the missing number.`, miss, [`Total of all ${n}: ${m} × ${n} = ${m * n}`, `Known total: ${known.reduce((a, b) => a + b, 0)}`, `Missing: ${m * n} − ${known.reduce((a, b) => a + b, 0)} = ${miss}`], { marks: 2 }); } },
      { id: 'av-freq', level: 3, make() { const vals = [0, 1, 2, 3, 4], fr = vals.map(() => ri(1, 12)); const tf = fr.reduce((a, b) => a + b, 0), fx = vals.reduce((a, v, i) => a + v * fr[i], 0); const mean = round(fx / tf, 2);
        return num(`Goals scored per match — 0 goals: ${fr[0]} matches, 1: ${fr[1]}, 2: ${fr[2]}, 3: ${fr[3]}, 4: ${fr[4]}. Work out the mean number of goals, to 2 decimal places.`, mean, [`Value × frequency: ${vals.map((v, i) => `${v}×${fr[i]}`).join(' + ')} = ${fx}`, `Total frequency: ${tf}`, `Mean = ${fx} ÷ ${tf} = ${mean.toFixed(2)}`], { marks: 3 }); } }
    ]
  };

  const scatter = {
    id: 'scatter', title: 'Scatter Graphs', grade: '3–4', spec: ['S6'],
    blurb: 'Correlation, lines of best fit, predictions and their limits.',
    videos: [],
    cards: [
      { title: 'Correlation', lines: ['Positive: both go up together.', 'Negative: one goes up, the other goes down.', 'None: no pattern.'] },
      { title: 'Line of best fit', lines: ['A straight line through the middle of the points.', 'Roughly equal points on each side.', 'Ignore outliers.'] },
      { title: 'Predictions', lines: ['Interpolation (inside the data range): reliable.', 'Extrapolation (outside the range): unreliable.'] },
      { title: 'Careful', lines: ['Correlation does NOT prove one thing causes the other.'] }
    ],
    flash: [
      { f: 'Temperature up, ice-cream sales up', b: 'Positive correlation' }, { f: 'Car age up, value down', b: 'Negative correlation' }, { f: 'Predicting outside the data range is called…', b: 'Extrapolation (unreliable)' },
      { f: 'A point far from the rest', b: 'Outlier' }, { f: 'Does correlation prove causation?', b: 'No' }, { f: 'Line of best fit should…', b: 'Follow the trend with points either side' }
    ],
    gens: [
      { id: 'sg-corr', level: 1, make() { const o = pick([['outside temperature and ice creams sold', 'Positive correlation'], ['age of a car and its value', 'Negative correlation'], ['shoe size and maths test score', 'No correlation'], ['hours revised and test score', 'Positive correlation'], ['outside temperature and heating bills', 'Negative correlation']]);
        return mc(`What type of correlation would you expect between ${o[0]}?`, o[1], ['Positive correlation', 'Negative correlation', 'No correlation', 'Perfect correlation'].filter(x => x !== o[1]), [`Positive: both increase. Negative: one up, one down. None: no link.`, o[1]]); } },
      { id: 'sg-extrap', level: 2, make() { const lo = ri(1, 4) * 10, hi = lo + ri(3, 6) * 10, out = hi + ri(2, 6) * 10;
        return mc(`A line of best fit is drawn for heights between ${lo} cm and ${hi} cm. Is it reliable to use it to predict for a height of ${out} cm?`, 'No — it is outside the range of the data', ['Yes — the line can be extended forever', 'Yes — if the correlation is positive', 'No — lines of best fit are never reliable'], [`${out} cm is outside the data (${lo}–${hi} cm).`, `Predicting outside the data is extrapolation, which is unreliable.`], { marks: 1 }); } },
      { id: 'sg-predict', level: 2, make() { const m = pick([2, 3, 4, 5]), c = ri(5, 30), x = ri(3, 12);
        return num(`A line of best fit has equation y = ${m}x + ${c}. Use it to estimate y when x = ${x}.`, m * x + c, [`Substitute x = ${x}: ${m} × ${x} + ${c}`, `= ${m * x + c}`]); } },
      { id: 'sg-cause', level: 3, make() { return mc(`A study finds positive correlation between ice-cream sales and sunburn. What can you conclude?`, 'They are linked, but one does not necessarily cause the other', ['Ice cream causes sunburn', 'Sunburn causes people to buy ice cream', 'There is no relationship'], [`Correlation shows a relationship, not a cause.`, `Here, hot sunny weather is behind both.`]); } }
    ]
  };

  const prob = {
    id: 'prob', title: 'Probability Basics', grade: '2–4', spec: ['P1', 'P2', 'P3', 'P4', 'P5'],
    blurb: 'Probability scale, P(not), expected outcomes and relative frequency.',
    videos: [],
    cards: [
      { title: 'The probability scale', lines: ['0 = impossible, 1 = certain.', 'P(event) = favourable outcomes ÷ total outcomes.', 'Write as a fraction, decimal or %.'] },
      { title: 'Not happening', lines: ['P(not A) = 1 − P(A)', 'P(rain) = 0.3 → P(no rain) = 0.7'] },
      { title: 'Probabilities add to 1', lines: ['All possible outcomes together = 1.', 'Missing probability = 1 − the others.'] },
      { title: 'Expected outcomes', lines: ['Expected number = probability × number of trials.', 'Roll a dice 60 times: expect 60 × 1/6 = 10 sixes.'] },
      { title: 'Relative frequency', lines: ['= times it happened ÷ number of trials.', 'More trials → closer to the true probability.'] }
    ],
    flash: [
      { f: 'P(certain event)', b: '1' }, { f: 'P(rain) = 0.35. P(no rain)?', b: '0.65' }, { f: 'Probability of a 4 on a fair dice', b: '1/6' },
      { f: 'Expected number of heads in 50 flips', b: '25' }, { f: 'Relative frequency formula', b: 'successes ÷ trials' }, { f: 'More trials makes relative frequency…', b: 'More reliable' }
    ],
    gens: [
      { id: 'pb-single', level: 1, make() { const r = ri(1, 9), b = ri(1, 9), g = ri(0, 6); const t = r + b + g; if (t < 5) return this.make();
        return mc(`A bag has ${g ? `${r} red, ${b} blue and ${g} green` : `${r} red and ${b} blue`} counters. One is picked at random. What is the probability it is red?`, F(r, t), [F(r, r + b) === F(r, t) ? `${r}/${t + 1}` : F(r, r + b), `${r}/${b}`, F(b, t), `1/${r}`, `${r}/${t - 1}`, `${r + 1}/${t}`, `${r}/${t + 2}`], [`Total counters: ${t}`, `Red counters: ${r}`, `P(red) = ${r}/${t}${F(r, t) !== `${r}/${t}` ? ` = ${F(r, t)}` : ''}`], { same: fsame }); } },
      { id: 'pb-not', level: 1, make() { const p = fix(ri(5, 95) / 100); return num(`The probability that it rains tomorrow is ${p}. What is the probability it does NOT rain?`, fix(1 - p), [`P(not) = 1 − P(event)`, `1 − ${p} = ${fix(1 - p)}`]); } },
      { id: 'pb-missing', level: 2, make() { const a = ri(5, 40), b = ri(5, 40), c = ri(5, 30); const d = 100 - a - b - c; if (d < 2) return this.make();
        return num(`A spinner lands on red, blue, green or yellow. P(red) = ${a / 100}, P(blue) = ${b / 100}, P(green) = ${c / 100}. Find P(yellow).`, d / 100, [`All probabilities add to 1.`, `1 − ${a / 100} − ${b / 100} − ${c / 100} = ${d / 100}`], { marks: 2 }); } },
      { id: 'pb-expected', level: 2, make() { const o = pick([[6, 'A fair dice is rolled', 'a 6'], [2, 'A fair coin is flipped', 'heads'], [4, 'A fair four-sided spinner is spun', 'a 1'], [5, 'A fair five-sided spinner is spun', 'red (one of its five equal sections)']]); const n = o[0] * ri(5, 40);
        return num(`${o[1]} ${n} times. How many times would you expect to get ${o[2]}?`, n / o[0], [`P(${o[2].split(' (')[0]}) = 1/${o[0]}`, `Expected = 1/${o[0]} × ${n} = ${n / o[0]}`]); } },
      { id: 'pb-relfreq', level: 3, make() { const n = pick([20, 25, 40, 50, 80, 100, 200]), k = ri(1, n - 1); const rf = fix(k / n);
        return num(`A drawing pin is dropped ${n} times. It lands point-up ${k} times. Work out the relative frequency of landing point-up, as a decimal.`, rf, [`Relative frequency = successes ÷ trials`, `${k} ÷ ${n} = ${rf}`]); } }
    ]
  };

  const combined = {
    id: 'combined', title: 'Combined Events & Tree Diagrams', grade: '4–6', spec: ['P6', 'P7', 'P8'],
    blurb: 'Listing outcomes, sample spaces, AND/OR rules and tree diagrams.',
    videos: [],
    cards: [
      { title: 'Listing outcomes', lines: ['3 starters and 4 mains → 3 × 4 = 12 meals.', 'Be systematic so you miss none.'] },
      { title: 'Sample space (two dice)', lines: ['36 equally likely outcomes.', 'Total of 7: (1,6) (2,5) (3,4) (4,3) (5,2) (6,1) → 6/36 = 1/6'] },
      { title: 'AND → multiply', lines: ['Independent events: P(A and B) = P(A) × P(B)', '0.3 × 0.6 = 0.18'] },
      { title: 'OR → add', lines: ['Mutually exclusive: P(A or B) = P(A) + P(B)'] },
      { title: 'Tree diagrams', lines: ['Multiply ALONG the branches.', 'Add the end results you need.', 'Without replacement: the second-branch fractions change.'] }
    ],
    flash: [
      { f: 'AND means…', b: 'Multiply' }, { f: 'OR (mutually exclusive) means…', b: 'Add' }, { f: 'Outcomes when rolling two dice', b: '36' },
      { f: 'P(two heads) with two coins', b: '1/4' }, { f: 'On a tree diagram, along the branches you…', b: 'Multiply' }, { f: 'Without replacement, the second probabilities…', b: 'Change (one fewer item)' }
    ],
    gens: [
      { id: 'ce-list', level: 1, make() { const a = ri(2, 6), b = ri(2, 6); return num(`A café offers ${a} drinks and ${b} sandwiches. How many different drink-and-sandwich combinations are there?`, a * b, [`Each drink goes with each sandwich.`, `${a} × ${b} = ${a * b}`]); } },
      { id: 'ce-and', level: 2, make() { const p = fix(ri(1, 9) / 10), q = fix(ri(1, 9) / 10);
        return num(`P(Sam is late) = ${p}. P(it rains) = ${q}. The events are independent. Find P(Sam is late AND it rains).`, fix(p * q), [`AND with independent events → multiply.`, `${p} × ${q} = ${fix(p * q)}`]); } },
      { id: 'ce-dice', level: 2, make() { const s = ri(2, 12); let c = 0; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (i + j === s) c++;
        return mc(`Two fair dice are rolled and the scores are added. What is the probability of a total of ${s}?`, F(c, 36), [`${c}/11`, `1/${s}`, F(c + 1, 36), F(Math.max(1, c - 1), 36), `${s}/36`], [`There are 6 × 6 = 36 equally likely outcomes.`, `Ways to make ${s}: ${c}`, `P = ${c}/36${F(c, 36) !== `${c}/36` ? ` = ${F(c, 36)}` : ''}`], { marks: 2, same: fsame }); } },
      { id: 'ce-coins', level: 1, make() { const n = ri(2, 3), k = pick(['all heads', 'all tails']); return mc(`${n} fair coins are flipped. What is the probability of ${k}?`, `1/${Math.pow(2, n)}`, [`1/${n}`, `1/${2 * n}`, `${n}/${Math.pow(2, n)}`, `1/2`, `1/${Math.pow(2, n) + 1}`, `1/${n * n * 2}`], [`Each coin: 1/2. They're independent → multiply.`, `${Array(n).fill('1/2').join(' × ')} = 1/${Math.pow(2, n)}`]); } },
      { id: 'ce-without', level: 3, make() { const r = ri(2, 7), b = ri(2, 7), t = r + b;
        return mc(`A bag has ${r} red and ${b} blue sweets. Two are taken out without replacement. What is the probability both are red?`, F(r * (r - 1), t * (t - 1)), [F(r * r, t * t), F(r * (r - 1), t * t), F(r - 1, t - 1), F(2 * r, t), F(r, t)], [`First red: ${r}/${t}`, `Second red (one red gone): ${r - 1}/${t - 1}`, `Multiply: ${r}/${t} × ${r - 1}/${t - 1} = ${r * (r - 1)}/${t * (t - 1)}${F(r * (r - 1), t * (t - 1)) !== `${r * (r - 1)}/${t * (t - 1)}` ? ` = ${F(r * (r - 1), t * (t - 1))}` : ''}`], { marks: 3, same: fsame }); } },
      { id: 'ce-tree-either', level: 3, make() { const p = fix(ri(2, 8) / 10);
        return num(`The probability a bus is late is ${p} each day, independently. Find the probability it is late on exactly one of two days.`, fix(2 * p * (1 - p)), [`Late then on time: ${p} × ${fix(1 - p)} = ${fix(p * (1 - p))}`, `On time then late: ${fix(1 - p)} × ${p} = ${fix(p * (1 - p))}`, `Add (either way): ${fix(2 * p * (1 - p))}`], { marks: 3 }); } }
    ]
  };

  register('r6', [charts, averages, scatter, prob, combined]);
})();
