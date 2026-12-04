/* Mario's Universe — Computer Science Region 3: Data representation (1.2.3 units, 1.2.4 data storage, 1.2.5 compression).
   Number questions are generated and worked out by code; tests/checks_cs.js re-works every one from the question text. */
(function () {
  const { V, Q, bank, ids, register, ri, pick, shuffle, mc, num, show } = window.CSQ;
  const L = window.MU_LEARN = window.MU_LEARN || {};
  const learn = (id, read, example, watch, code) => { L[id] = { read, example, watch, code }; };
  const b8 = (n) => (n & 255).toString(2).padStart(8, '0');
  const hx = (n) => n.toString(16).toUpperCase().padStart(2, '0');
  const PV = [128, 64, 32, 16, 8, 4, 2, 1];
  const parts = (n) => PV.filter((p, i) => b8(n)[i] === '1');
  const fixn = (x) => Number(Number(x).toFixed(8));
  const flip = (n, k) => n ^ (1 << k);

  /* ================= 1.2.3 Units & capacity ================= */
  const unitsB = bank('units', [
    Q(1, 'What is the smallest unit of data?', 'A bit', ['A byte', 'A nibble', 'A kilobyte'], 'A bit is a single 0 or 1.'),
    Q(1, 'How many bits are in a nibble?', '4', ['8', '2', '16'], '1 nibble = 4 bits.'),
    Q(1, 'How many bits are in a byte?', '8', ['4', '10', '16'], '1 byte = 8 bits.'),
    Q(1, 'Which list is in order from SMALLEST to LARGEST?', 'KB, MB, GB, TB', ['MB, KB, GB, TB', 'KB, GB, MB, TB', 'TB, GB, MB, KB'], 'Kilo → Mega → Giga → Tera → Peta, each 1,000 times bigger.'),
    Q(1, 'Which is the largest?', '1 petabyte', ['1 terabyte', '1 gigabyte', '1 megabyte'], 'Peta is 1,000 times bigger than tera.'),
    Q(2, 'How many bytes are in 1 kilobyte (as used in the OCR specification)?', '1,000', ['100', '8', '1,000,000'], 'OCR uses 1 KB = 1,000 bytes (1,024 is also accepted).'),
    Q(2, 'How many megabytes are in 1 gigabyte?', '1,000', ['100', '10', '1,000,000'], 'Each step up the units is ×1,000.')
  ]);
  const whyB = bank('units-why', [
    Q(1, 'Why must data be stored in binary?', 'Computers are made of switches (transistors) that are either on or off', ['Binary takes up less storage space than denary numbers', 'Binary is easier for people to read and check than denary', 'Binary is more secure, because hackers cannot read it'], 'Each switch has two states — on (1) and off (0) — so data must be in binary.'),
    Q(1, 'In binary, which two digits are used?', '0 and 1', ['1 and 2', '0 to 9', 'A to F'], 'Binary is base 2: only 0 and 1.'),
    Q(2, 'Which types of data does a computer store as binary?', 'All of them — numbers, text, images, sound and instructions', ['Only numbers — text and images are stored as they are', 'Only text and numbers — sound and images are analogue', 'Only program instructions — data is stored as denary'], 'Everything inside a computer is represented as binary.'),
    Q(2, 'What are the tiny switches inside a CPU called?', 'Transistors', ['Registers', 'Pixels', 'Samples'], 'Billions of transistors, each on (1) or off (0).')
  ]);
  const UNIT = { bits: 1, nibbles: 4, bytes: 8, KB: 8e3, MB: 8e6, GB: 8e9, TB: 8e12, PB: 8e15 };
  const conv = { id: 'units-conv', level: 1, make() {
    const pairs = [['KB', 'bytes', 1, 9], ['bytes', 'bits', 1, 64], ['bytes', 'nibbles', 1, 50], ['MB', 'KB', 1, 20], ['GB', 'MB', 1, 16], ['TB', 'GB', 1, 12], ['PB', 'TB', 1, 5],
      ['bits', 'bytes', 0, 0], ['MB', 'GB', 0, 0], ['KB', 'MB', 0, 0], ['GB', 'TB', 0, 0]];
    const [from, to, up, max] = pick(pairs); let v;
    if (up) v = ri(1, max) * (Math.random() < 0.3 ? 1 : 1) + (Math.random() < 0.25 && from !== 'bytes' ? 0.5 : 0);
    else v = from === 'bits' ? 8 * ri(2, 40) : 100 * ri(3, 95);
    const ans = fixn(v * UNIT[from] / UNIT[to]);
    const f = UNIT[from] / UNIT[to];
    return num(`Convert ${show(v)} ${from} into ${to}. (Use 1 KB = 1,000 bytes.)`, ans,
      [f >= 1 ? `Going to a smaller unit → multiply. 1 ${from.replace(/s$/, '')} = ${show(f)} ${to}.` : `Going to a bigger unit → divide. 1 ${to.replace(/s$/, '')} = ${show(1 / f)} ${from}.`,
        f >= 1 ? `${show(v)} × ${show(f)} = ${show(ans)}` : `${show(v)} ÷ ${show(1 / f)} = ${show(ans)}`]); } };
  const fit = { id: 'units-fit', level: 2, make() {
    const cap = pick([2, 4, 8, 16, 32, 64]), s = pick([3, 4, 5, 6, 7, 8, 12, 15, 25, 40, 75, 150]), thing = pick(['photos', 'songs', 'videos']);
    const ans = Math.floor(cap * 1000 / s);
    return num(`A memory card has ${cap} GB free. Each of the ${thing} is ${s} MB. How many whole ${thing} can it store? (1 GB = 1,000 MB)`, ans,
      [`${cap} GB = ${show(cap * 1000)} MB`, `${show(cap * 1000)} ÷ ${s} = ${show(fixn(cap * 1000 / s))}`, (cap * 1000) % s ? `Only whole ${thing} count, so round DOWN: ${show(ans)}` : `Exactly ${show(ans)}`], { marks: 2 }); } };
  const total = { id: 'units-total', level: 3, make() {
    const a = ri(2, 9) * 100, b = ri(1, 9) * 50, n = ri(2, 6), c = ri(1, 4) * 0.5;
    const tot = fixn(a / 1000 + n * b / 1000 + c);
    return num(`A folder holds one ${a} KB file, ${n} files of ${b} KB each, and one ${c} MB file. What is the total size in MB? (1 MB = 1,000 KB)`, tot,
      [`${n} × ${b} = ${n * b} KB`, `KB total: ${a} + ${n * b} = ${a + n * b} KB = ${show(fixn((a + n * b) / 1000))} MB`, `${show(fixn((a + n * b) / 1000))} + ${c} = ${show(tot)} MB`], { marks: 2 }); } };
  const units = {
    id: 'cs-units', title: 'Units & Data Capacity', grade: '2–5', spec: ['1.2.3'],
    blurb: 'Bits to petabytes, why binary, and storage calculations.',
    videos: [V('jBXWZbHPLWI', 'Units of data storage', [...ids(unitsB), 'units-conv']), V('T5gIiz0VeyI', 'Processing binary data', ids(whyB)), V('KzgbVfnJ7I4', 'Data capacity calculations', ['units-conv', 'units-fit', 'units-total'])],
    cards: [
      { title: 'The small units', lines: ['Bit = a single 0 or 1.', 'Nibble = 4 bits.', 'Byte = 8 bits.'] },
      { title: 'The big units (×1,000 each)', lines: ['Kilobyte (KB) = 1,000 bytes', 'Megabyte (MB) = 1,000 KB', 'Gigabyte (GB) = 1,000 MB', 'Terabyte (TB) = 1,000 GB', 'Petabyte (PB) = 1,000 TB'] },
      { title: 'Converting', lines: ['To a SMALLER unit → multiply.', 'To a BIGGER unit → divide.', 'bytes → bits: × 8.'] },
      { title: 'Why binary?', lines: ['Computers are built from transistors (switches).', 'A switch is on (1) or off (0).', 'So ALL data is stored in binary.'] },
      { title: 'How many fit?', lines: ['Change both to the same unit.', 'Divide space by file size.', 'Round DOWN to whole files.'] }
    ],
    flash: [{ f: 'Bits in a nibble', b: '4' }, { f: 'Bits in a byte', b: '8' }, { f: 'Bytes in 1 KB', b: '1,000 (1,024 also accepted)' }, { f: 'After TB comes…', b: 'PB (petabyte)' },
      { f: '3 GB in MB', b: '3,000 MB' }, { f: 'Why binary?', b: 'Transistors are on/off — two states' }, { f: 'To a smaller unit you…', b: 'Multiply' }],
    gens: [...unitsB, ...whyB, conv, fit, total]
  };
  learn('cs-units', [
    'Computers are made of billions of tiny switches called transistors. Each switch is either on (1) or off (0), so every kind of data — numbers, text, images, sound and program instructions — must be stored in binary.',
    'A bit is one binary digit. A nibble is 4 bits. A byte is 8 bits. After that each unit is 1,000 times bigger: kilobyte (KB), megabyte (MB), gigabyte (GB), terabyte (TB), petabyte (PB). The OCR exam uses 1,000; using 1,024 is also accepted.',
    'To convert to a smaller unit, multiply. To convert to a bigger unit, divide. To find how many files fit on a device, put both sizes in the same unit, divide, and round down.'
  ], { q: 'How many 5 MB songs fit on a 2 GB card?', steps: ['2 GB = 2,000 MB', '2,000 ÷ 5 = 400'], a: '400 songs' },
  'Read the question for which unit it wants the answer in, and show the conversion step — it earns marks.');

  /* ================= 1.2.4 Binary ⇄ denary ================= */
  const binDen = { id: 'bin-to-den', level: 1, make() { const n = ri(1, 255);
    return num(`Convert the binary number ${b8(n)} into denary.`, n, [`Place values: 128 64 32 16 8 4 2 1`, `Add the place values under each 1: ${parts(n).join(' + ')} = ${n}`]); } };
  const denBin = { id: 'den-to-bin', level: 1, make() { const n = ri(1, 255);
    const ks = shuffle([0, 1, 2, 3, 4, 5, 6, 7]);
    const c = shuffle([parseInt(b8(n).split('').reverse().join(''), 2), (n + 1) & 255, (n - 1) & 255].filter(x => x !== n && x > 0)).concat(ks.slice(0, 3).map(k => flip(n, k))).map(b8);
    return mc(`Convert the denary number ${n} into 8-bit binary.`, b8(n), c, [`Place values: 128 64 32 16 8 4 2 1`, `${n} = ${parts(n).join(' + ')}`, `Put a 1 under each of those, 0 everywhere else: ${b8(n)}`]); } };
  const binMax = { id: 'bin-max', level: 2, make() { const n = ri(2, 8), m = Math.pow(2, n) - 1;
    return Math.random() < 0.5 ? num(`What is the largest denary number that can be stored in ${n} bits?`, m, [`Largest = all 1s.`, `2^${n} − 1 = ${Math.pow(2, n)} − 1 = ${m}`])
      : num(`How many different values can be represented with ${n} bits?`, m + 1, [`Each extra bit doubles the number of values.`, `2^${n} = ${m + 1} (from 0 to ${m})`]); } };
  const msb = { id: 'bin-msb', level: 2, make() { const n = ri(1, 255), s = b8(n), lsb = Math.random() < 0.5;
    return mc(`In the 8-bit number ${s}, what is the ${lsb ? 'least' : 'most'} significant bit (${lsb ? 'LSB' : 'MSB'}) and its place value?`, lsb ? `${s[7]}, worth 1` : `${s[0]}, worth 128`,
      lsb ? [`${s[0]}, worth 128`, `${s[7] === '1' ? '0' : '1'}, worth 1`, `${s[7]}, worth 2`, `${s[7]}, worth 128`] : [`${s[7]}, worth 1`, `${s[0] === '1' ? '0' : '1'}, worth 128`, `${s[0]}, worth 1`, `${s[0]}, worth 256`],
      [`MSB = the left-most bit (place value 128 in 8 bits).`, `LSB = the right-most bit (place value 1).`]); } };
  const pad = { id: 'bin-pad', level: 1, make() { const n = ri(2, 63), s = n.toString(2);
    return mc(`Which 8-bit binary number has the same value as ${s}?`, b8(n), [s.padEnd(8, '0'), b8(n << 1), b8(parseInt(s.split('').reverse().join(''), 2)), b8(n + 1)],
      [`Adding 0s on the LEFT doesn't change the value.`, `${s} = ${b8(n)} = ${n}`]); } };
  const binBits = { id: 'bin-bits', level: 3, make() { const n = ri(2, 255), b = n.toString(2).length;
    return num(`What is the minimum number of bits needed to store the denary number ${n} in binary?`, b,
      [`Find the smallest number of bits whose largest value (2ⁿ − 1) is at least ${n}.`, `${b - 1} bits only go up to ${Math.pow(2, b - 1) - 1}; ${b} bits go up to ${Math.pow(2, b) - 1}.`, `${n} = ${n.toString(2)} → ${b} bits`], { marks: 2 }); } };
  const binary = {
    id: 'cs-binary', title: 'Binary & Denary', grade: '2–5', spec: ['1.2.4'],
    blurb: 'Converting between denary and 8-bit binary (0–255).',
    videos: [V('pCIUh20mNlA', 'Converting between denary & 8 bit binary', ['bin-to-den', 'den-to-bin', 'bin-pad'])],
    cards: [
      { title: 'Place values', lines: ['128  64  32  16  8  4  2  1', 'Each column is double the one on its right.'] },
      { title: 'Binary → denary', lines: ['Write the place values above the bits.', 'Add the values that have a 1.', '00010101 = 16 + 4 + 1 = 21'] },
      { title: 'Denary → binary', lines: ['Go left to right: does the place value fit?', 'Yes → 1 and subtract. No → 0.', '75 = 64 + 8 + 2 + 1 = 01001011'] },
      { title: 'Range', lines: ['8 bits: 0 to 255 (256 values).', 'n bits: 2ⁿ values, max 2ⁿ − 1.'] },
      { title: 'MSB and LSB', lines: ['MSB: left-most bit (worth 128).', 'LSB: right-most bit (worth 1).', 'Leading 0s change nothing: 101 = 00000101'] }
    ],
    flash: [{ f: '8-bit place values', b: '128 64 32 16 8 4 2 1' }, { f: '00001010 in denary', b: '10' }, { f: '255 in binary', b: '11111111' }, { f: 'Largest number in 8 bits', b: '255' },
      { f: 'Values with 4 bits', b: '16' }, { f: 'MSB means…', b: 'Most significant bit (left-most)' }, { f: '20 in binary', b: '00010100' }],
    gens: [binDen, denBin, pad, binMax, msb, binBits]
  };
  learn('cs-binary', [
    'Denary is base 10 (digits 0–9). Binary is base 2 (digits 0 and 1). In 8-bit binary the column values are 128, 64, 32, 16, 8, 4, 2, 1 — each one double the column to its right.',
    'Binary to denary: add up the column values that have a 1 under them. Denary to binary: work from 128 down. If the value fits, write 1 and subtract it; if not, write 0.',
    '8 bits can store 256 different values, 0 to 255. With n bits there are 2ⁿ values and the largest is 2ⁿ − 1. The left-most bit is the most significant bit (MSB); the right-most is the least significant bit (LSB). Zeros on the left change nothing: 11010 is the same as 00011010.'
  ], { q: 'Convert 150 into 8-bit binary.', steps: ['128 fits: 1, leaves 22.', '64 no, 32 no: 0 0.', '16 fits: 1, leaves 6.', '8 no: 0. 4 fits: 1, leaves 2. 2 fits: 1, leaves 0. 1 no: 0.'], a: '10010110' },
  'Always write the full 8 bits in the exam, including the leading zeros.', '128  64  32  16   8   4   2   1\n  1   0   0   1   0   1   1   0   = 150');

  /* ================= Binary addition & shifts ================= */
  const addQ = (over) => { let a, b; do { a = ri(20, 230); b = ri(20, 230); } while (over ? a + b < 256 : a + b > 255);
    const s = a + b, res = b8(s), of = s > 255, bad1 = b8(a | b), bad2 = b8(a ^ b);
    const lab = (bits, o) => `${bits}${o ? ' — overflow' : ' — no overflow'}`;
    return { a, b, s, res, of, ans: lab(res, of), cands: [lab(res, !of), lab(bad1 === res ? b8(s + 2) : bad1, of), lab(bad2 === res ? b8(s - 2) : bad2, !of), lab(bad2 === res ? b8(s + 4) : bad2, of)] }; };
  const addG = (id, level, over) => ({ id, level, make() { const o = addQ(over);
    return mc('Add these two 8-bit binary numbers. What is the 8-bit result, and is there an overflow?', o.ans, o.cands,
      [`Work right to left: 1+1 = 0 carry 1; 1+1+1 = 1 carry 1.`, `In denary: ${o.a} + ${o.b} = ${o.s}.`, o.of ? `${o.s} is more than 255, so a 9th bit is needed — overflow. The 8 bits kept are ${o.res}.` : `${o.s} fits in 8 bits: ${o.res}.`],
      { code: `  ${b8(o.a)}\n+ ${b8(o.b)}`, marks: level === 3 ? 2 : 1 }); } });
  const addOk = addG('badd', 2, false), addOver = addG('badd-of', 3, true);
  const shiftBits = { id: 'shift-bits', level: 2, make() { const left = Math.random() < 0.5, k = ri(1, 3), n = ri(1, 255), r = left ? (n << k) & 255 : n >> k;
    const c = [left ? n >> k : (n << k) & 255, left ? (n << (k + 1)) & 255 : n >> (k + 1), left ? (n << (k > 1 ? k - 1 : 2)) & 255 : n >> (k > 1 ? k - 1 : 2), left ? ((n << k) | (n >> (8 - k))) & 255 : ((n >> k) | (n << (8 - k))) & 255, r ^ 1, r ^ 128].map(b8);
    return mc(`What is ${b8(n)} after a ${left ? 'left' : 'right'} shift of ${k} place${k > 1 ? 's' : ''}?`, b8(r), c,
      [`Move every bit ${k} place${k > 1 ? 's' : ''} to the ${left ? 'left' : 'right'}.`, `Fill the gaps on the ${left ? 'right' : 'left'} with 0s; bits pushed off the end are lost.`, `Result: ${b8(r)}`]); } };
  const shiftVal = { id: 'shift-val', level: 3, make() { const left = Math.random() < 0.5, k = ri(1, 3); let n;
    if (left) n = ri(1, Math.floor(255 / Math.pow(2, k))); else n = ri(8, 255);
    const r = left ? n << k : n >> k, lost = !left && (n % Math.pow(2, k) !== 0);
    return num(`The 8-bit number ${b8(n)} is shifted ${left ? 'left' : 'right'} by ${k} place${k > 1 ? 's' : ''}. What is the new value in denary?`, r,
      [`${b8(n)} = ${n}`, left ? `A left shift of ${k} multiplies by 2^${k} = ${Math.pow(2, k)}: ${n} × ${Math.pow(2, k)} = ${r}` : `A right shift of ${k} divides by 2^${k} = ${Math.pow(2, k)}: ${n} ÷ ${Math.pow(2, k)} = ${show(n / Math.pow(2, k))}`,
        !left ? (lost ? `Bits fall off the right, so the remainder is lost: ${r} (${b8(r)})` : `= ${r} (${b8(r)})`) : `= ${b8(r)}`], { marks: 2 }); } };
  const shiftEff = { id: 'shift-eff', level: 1, make() { const k = ri(1, 4), left = Math.random() < 0.5;
    return mc(`What is the effect of a ${left ? 'left' : 'right'} binary shift of ${k} place${k > 1 ? 's' : ''}?`, `${left ? 'Multiplies' : 'Divides'} the number by ${Math.pow(2, k)}`,
      [`${left ? 'Divides' : 'Multiplies'} the number by ${Math.pow(2, k)}`, `${left ? 'Multiplies' : 'Divides'} the number by ${k}`, `${left ? 'Multiplies' : 'Divides'} the number by ${Math.pow(2, k + 1)}`, left ? `Adds ${k} to the number` : `Subtracts ${k} from the number`],
      [`Each place left doubles (×2). Each place right halves (÷2).`, `${k} place${k > 1 ? 's' : ''}: 2^${k} = ${Math.pow(2, k)}`]); } };
  const binadd = {
    id: 'cs-binadd', title: 'Binary Addition & Shifts', grade: '4–7', spec: ['1.2.4'],
    blurb: 'Adding 8-bit numbers, overflow, and left/right shifts.',
    videos: [V('3K_Nw_pDzUQ', 'Adding two 8 bit binary integers', ['badd', 'badd-of']), V('B_3W5C7ppE4', 'Binary shifts', ['shift-eff', 'shift-bits', 'shift-val'])],
    cards: [
      { title: 'Addition rules', lines: ['0 + 0 = 0', '0 + 1 = 1', '1 + 1 = 0 carry 1', '1 + 1 + 1 = 1 carry 1'] },
      { title: 'Overflow', lines: ['The answer is bigger than 255.', 'It needs a 9th bit that doesn\'t fit.', 'The extra bit is lost → wrong answer.'] },
      { title: 'Left shift', lines: ['Move bits left, fill right with 0s.', '1 place = ×2, 2 places = ×4, 3 = ×8.', 'Bits off the left are lost.'] },
      { title: 'Right shift', lines: ['Move bits right, fill left with 0s.', '1 place = ÷2, 2 places = ÷4, 3 = ÷8.', 'Bits off the right are lost (remainder gone).'] }
    ],
    flash: [{ f: '1 + 1 in binary', b: '0 carry 1' }, { f: '1 + 1 + 1 in binary', b: '1 carry 1' }, { f: 'Overflow is…', b: 'A result too big for the bits available' },
      { f: 'Left shift 3 places =', b: '× 8' }, { f: 'Right shift 2 places =', b: '÷ 4' }, { f: '00000101 left shift 1', b: '00001010' }],
    gens: [addOk, addOver, shiftEff, shiftBits, shiftVal]
  };
  learn('cs-binadd', [
    'Binary addition works like column addition, from right to left: 0 + 0 = 0, 0 + 1 = 1, 1 + 1 = 0 carry 1, and 1 + 1 + 1 = 1 carry 1.',
    'If the answer is bigger than 255, it needs a 9th bit. That bit can\'t be stored in 8 bits — this is called overflow, and the answer that is kept is wrong.',
    'A binary shift moves every bit left or right. A left shift of 1 place multiplies by 2 (2 places ×4, 3 places ×8). A right shift of 1 place divides by 2. Gaps fill with 0s, and bits pushed off the end are lost — so a right shift drops any remainder, and a big left shift can overflow.'
  ], { q: 'Add 01011010 and 00111100.', steps: ['Right to left: 0+0=0, 1+0=1, 0+1=1, 1+1=0 c1, 1+1+1=1 c1, 0+1+1=0 c1, 1+0+1=0 c1, 0+0+1=1', 'Check: 90 + 60 = 150'], a: '10010110 (no overflow)' },
  'Write the carries under the sum so you don\'t lose them. Check your answer by converting to denary.', '  01011010   (90)\n+ 00111100   (60)\n  --------\n  10010110   (150)');

  /* ================= Hexadecimal ================= */
  const hexWrong = (n) => [hx(((n & 15) << 4) | (n >> 4)), hx((n + 16) & 255), hx((n + 1) & 255), hx((n - 1 + 256) & 255), hx(n ^ 8), String(Math.floor(n / 16)) + String(n % 16)].filter(s => s.length === 2 || /^\d+$/.test(s));
  const denHex = { id: 'den-hex', level: 2, make() { const n = ri(10, 255);
    return mc(`Convert the denary number ${n} into 2-digit hexadecimal.`, hx(n), hexWrong(n), [`${n} ÷ 16 = ${Math.floor(n / 16)} remainder ${n % 16}`, `${Math.floor(n / 16)} → ${hx(n)[0]}, ${n % 16} → ${hx(n)[1]} (A=10 … F=15)`, `Answer: ${hx(n)}`]); } };
  const hexDen = { id: 'hex-den', level: 2, make() { const n = ri(10, 255), h = hx(n);
    return num(`Convert the hexadecimal number ${h} into denary.`, n, [`First digit is sixteens, second is ones (A=10 … F=15).`, `${h[0]} = ${parseInt(h[0], 16)}, ${h[1]} = ${parseInt(h[1], 16)}`, `${parseInt(h[0], 16)} × 16 + ${parseInt(h[1], 16)} = ${n}`]); } };
  const binHex = { id: 'bin-hex', level: 2, make() { const n = ri(10, 255), s = b8(n);
    return mc(`Convert the binary number ${s} into hexadecimal.`, hx(n), hexWrong(n), [`Split into two nibbles: ${s.slice(0, 4)} ${s.slice(4)}`, `${s.slice(0, 4)} = ${n >> 4} → ${hx(n)[0]}, ${s.slice(4)} = ${n & 15} → ${hx(n)[1]}`, `Answer: ${hx(n)}`]); } };
  const hexBin = { id: 'hex-bin', level: 3, make() { const n = ri(10, 255), h = hx(n);
    const c = [b8(((n & 15) << 4) | (n >> 4)), b8(n ^ 16), b8(n ^ 1), b8(n ^ 128), b8(n ^ 2)];
    return mc(`Convert the hexadecimal number ${h} into 8-bit binary.`, b8(n), c, [`Each hex digit becomes 4 bits (8 4 2 1).`, `${h[0]} = ${parseInt(h[0], 16)} → ${b8(n).slice(0, 4)}`, `${h[1]} = ${parseInt(h[1], 16)} → ${b8(n).slice(4)}`, `Answer: ${b8(n)}`], { marks: 2 }); } };
  const hexB = bank('hex-why', [
    Q(1, 'Hexadecimal is base…', '16', ['2', '8', '10'], 'Hex uses 16 digits: 0–9 then A–F.'),
    Q(1, 'In hexadecimal, what denary value does the digit C represent?', '12', ['11', '13', '3'], 'A=10, B=11, C=12, D=13, E=14, F=15.'),
    Q(1, 'In hexadecimal, what denary value does F represent?', '15', ['16', '6', '14'], 'F is the largest hex digit: 15.'),
    Q(2, 'Why do programmers use hexadecimal?', 'It is shorter and easier for people to read than binary', ['Computers can process hex faster than they process binary', 'Hex numbers take up less storage space inside the computer', 'Hex is needed for a computer to connect to the internet'], 'Computers still store binary. Hex is just a human-friendly shorthand — one hex digit = 4 bits.'),
    Q(2, 'How many bits does one hexadecimal digit represent?', '4', ['8', '2', '16'], 'One hex digit = one nibble = 4 bits.'),
    Q(2, 'What is the largest value two hex digits can hold?', 'FF (255)', ['99 (99)', 'FF (256)', '1F (31)'], 'FF = 15 × 16 + 15 = 255, the same as 11111111.')
  ]);
  const hex = {
    id: 'cs-hex', title: 'Hexadecimal', grade: '4–6', spec: ['1.2.4'],
    blurb: 'Hex to denary, denary to hex, and binary ⇄ hex.',
    videos: [V('nmbr7GxN6TA', 'Converting between denary and 2 digit hexadecimal', ['den-hex', 'hex-den', 'bin-hex', ...ids(hexB)])],
    cards: [
      { title: 'Hex digits', lines: ['0 1 2 3 4 5 6 7 8 9', 'A=10  B=11  C=12', 'D=13  E=14  F=15'] },
      { title: 'Hex → denary', lines: ['Columns: 16s and 1s.', '3C = 3 × 16 + 12 = 60'] },
      { title: 'Denary → hex', lines: ['Divide by 16.', 'Answer = first digit, remainder = second.', '200 = 12 r 8 → C8'] },
      { title: 'Binary ⇄ hex', lines: ['Split binary into 4-bit nibbles.', '1011 0110 → B 6 → B6', 'Each hex digit → 4 bits.'] },
      { title: 'Why hex?', lines: ['Shorter than binary.', 'Easier to read, fewer mistakes.', 'Used for colour codes and MAC addresses.'] }
    ],
    flash: [{ f: 'Hex digit for 11', b: 'B' }, { f: 'Hex digit for 15', b: 'F' }, { f: '2A in denary', b: '42' }, { f: '255 in hex', b: 'FF' }, { f: '1111 0000 in hex', b: 'F0' }, { f: 'Why use hex?', b: 'Easier for humans to read than binary' }],
    gens: [...hexB, denHex, hexDen, binHex, hexBin]
  };
  learn('cs-hex', [
    'Hexadecimal (hex) is base 16. It uses the digits 0–9 and then the letters A–F for 10–15. Two hex digits can show any value from 00 to FF (0 to 255).',
    'Hex to denary: the first digit counts sixteens, the second counts ones. So 3C = 3 × 16 + 12 = 60. Denary to hex: divide by 16 — the whole-number answer is the first digit and the remainder is the second.',
    'Binary to hex: split the 8 bits into two nibbles of 4 and convert each (8 4 2 1). Hex to binary: turn each digit back into 4 bits. Programmers use hex because it is shorter and easier to read than binary, so they make fewer mistakes — the computer still stores binary.'
  ], { q: 'Convert 10110110 into hexadecimal.', steps: ['Split: 1011 | 0110', '1011 = 8 + 2 + 1 = 11 → B', '0110 = 4 + 2 = 6 → 6'], a: 'B6' },
  'Don\'t say hex "uses less memory" — it doesn\'t. It is only easier for humans.');

  /* ================= Characters ================= */
  const charB = bank('chars', [
    Q(1, 'What is a character set?', 'All the characters a computer can use, each with a unique binary code', ['The fonts that are installed on a computer, such as Arial', 'The keys on a keyboard, in the order they are laid out', 'A list of the passwords that a user is allowed to choose from'], 'Each character (letter, digit, symbol) is given its own code.'),
    Q(1, 'Which character set has many more characters, including emoji and other alphabets?', 'Unicode', ['ASCII', 'Binary', 'Hexadecimal'], 'Unicode covers the world\'s languages and emoji.'),
    Q(2, 'How many characters can 8-bit (extended) ASCII represent?', '256', ['128', '255', '65,536'], '2⁸ = 256 different codes.'),
    Q(2, 'Why does Unicode use more bits per character than ASCII?', 'To give enough codes for every language and symbol', ['To make text files smaller and quicker to send', 'Because Unicode is only ever used to store numbers', 'To make web pages download faster over Wi-Fi'], 'More bits → more possible codes. ASCII has too few for every language.'),
    Q(2, 'Which is a drawback of Unicode compared with ASCII?', 'Text files take up more storage', ['It can\'t show capital letters', 'It only works in English', 'It can\'t store digits'], 'More bits per character = bigger files.'),
    Q(3, 'In ASCII, "B" is 66. Why is "C" 67?', 'Characters are in logical order, so each letter is one more than the last', ['Codes are chosen at random when the character set is made', 'Codes only go up in steps of 1 for vowels, not consonants', 'C is drawn with one more line than B, so it gets one more'], 'Codes are ordered: A, B, C… so you can work codes out (and sort text).', { m: 1 }),
    Q(3, 'Why does the number of bits per character matter?', 'More bits per character means more characters can be represented', ['More bits make every character the same width on screen', 'Fewer bits always means more characters', 'It changes the font that is used'], 'n bits gives 2ⁿ different characters.', { m: 1 })
  ]);
  const ascii = { id: 'chars-code', level: 2, make() { const upper = Math.random() < 0.6, base = upper ? 65 : 97, i = ri(0, 3), j = ri(i + 1, 25);
    const ki = String.fromCharCode(base + i), kj = String.fromCharCode(base + j);
    return num(`In ASCII, the character "${ki}" has the code ${base + i}. What is the code for "${kj}"?`, base + j, [`Letters are in order, one apart.`, `"${kj}" is ${j - i} letter${j - i > 1 ? 's' : ''} after "${ki}".`, `${base + i} + ${j - i} = ${base + j}`]); } };
  const charBits = { id: 'chars-bits', level: 3, make() { if (Math.random() < 0.5) { const n = ri(3, 200), b = Math.ceil(Math.log2(n));
      return num(`A character set must hold ${n} different characters. What is the minimum number of bits needed per character?`, b, [`Find the smallest power of 2 that is at least ${n}.`, `2^${b - 1} = ${Math.pow(2, b - 1)} is too few; 2^${b} = ${Math.pow(2, b)} is enough.`, `So ${b} bits.`]); }
    const b = ri(4, 10); return num(`A character set uses ${b} bits per character. How many different characters can it represent?`, Math.pow(2, b), [`n bits → 2ⁿ characters.`, `2^${b} = ${Math.pow(2, b)}`]); } };
  const textSize = { id: 'chars-size', level: 2, make() { const n = ri(5, 400), bits = pick([8, 8, 16]), unit = pick(['bits', 'bytes']);
    const ans = n * bits / (unit === 'bytes' ? 8 : 1);
    return num(`A message of ${n} characters is stored using ${bits} bits per character. What is its size in ${unit}?`, ans, [`Size = bits per character × number of characters`, `${bits} × ${n} = ${n * bits} bits`, unit === 'bytes' ? `÷ 8 = ${ans} bytes` : `= ${ans} bits`]); } };
  const chars = {
    id: 'cs-chars', title: 'Representing Characters', grade: '3–6', spec: ['1.2.4', '1.2.3'],
    blurb: 'Character sets, ASCII and Unicode, and text file sizes.',
    videos: [V('9oYV4JvSsok', 'Representing characters', [...ids(charB), 'chars-code', 'chars-size'])],
    cards: [
      { title: 'Character set', lines: ['Every character has a unique binary code.', 'Letters, digits, symbols, spaces.'] },
      { title: 'ASCII', lines: ['7-bit: 128 characters. 8-bit: 256.', 'English letters, digits, symbols.', 'OCR exams use 8 bits per character.'] },
      { title: 'Unicode', lines: ['Up to 16 or 32 bits per character.', 'Every alphabet + emoji.', 'Bigger files than ASCII.'] },
      { title: 'Logical order', lines: ['Codes run in order: A=65, B=66, C=67…', 'a=97. Digits "0"=48.', 'You don\'t need to learn the codes.'] },
      { title: 'Text file size', lines: ['bits per character × number of characters'] }
    ],
    flash: [{ f: 'Character set?', b: 'Characters with a unique binary code each' }, { f: 'ASCII 8-bit characters', b: '256' }, { f: 'Unicode advantage', b: 'Represents all languages and emoji' },
      { f: 'Unicode drawback', b: 'More storage per character' }, { f: 'If A = 65, F = ?', b: '70' }, { f: 'Text file size formula', b: 'bits per character × number of characters' }],
    gens: [...charB, ascii, textSize, charBits]
  };
  learn('cs-chars', [
    'Text is stored by giving every character — letters, digits, punctuation, spaces — its own binary code. The full list of characters and codes is called a character set.',
    'ASCII is a small character set for English. Standard ASCII uses 7 bits (128 characters); extended ASCII uses 8 bits (256). In OCR exams, ASCII uses 8 bits per character. Unicode uses more bits so it can include every alphabet and emoji — but files are bigger.',
    'Codes are in logical order: if "A" is 65 then "B" is 66, "C" is 67 and so on. More bits per character means more possible characters: n bits gives 2ⁿ. Text file size = bits per character × number of characters.'
  ], { q: 'How many bytes does "COMPUTER" take in 8-bit ASCII?', steps: ['8 characters × 8 bits = 64 bits', '64 ÷ 8 = 8 bytes'], a: '8 bytes' },
  'Spaces and punctuation are characters too — count them.');

  /* ================= Images ================= */
  const imgB = bank('img', [
    Q(1, 'What is a pixel?', 'The smallest single dot of colour in an image', ['A type of file that is used to store images', 'The total number of colours used in an image', 'Extra data that describes an image\'s size'], 'Pixel = picture element.'),
    Q(1, 'What is colour depth?', 'The number of bits used for each pixel\'s colour', ['The total number of pixels that make up the image', 'How bright the colours in the image appear on screen', 'The width of the image when it is printed, in cm'], 'More bits per pixel → more possible colours.'),
    Q(1, 'What is resolution?', 'The number of pixels in the image (width × height)', ['The number of bits used to store each pixel\'s colour', 'The file type of the image, such as JPEG or PNG', 'The physical size of the screen the image is shown on'], 'e.g. 1920 × 1080 pixels.'),
    Q(2, 'What is metadata in an image file?', 'Data about the image, e.g. width, height and colour depth', ['The binary colour code for every pixel in the image', 'A smaller copy of the image used as a preview', 'The password needed to open and edit the file'], 'Metadata = data about data. It tells the computer how to rebuild the image.'),
    Q(2, 'What happens if you increase the colour depth?', 'More colours, better quality, bigger file', ['Fewer colours, smaller file', 'More pixels, smaller file', 'The image becomes black and white'], 'More bits per pixel = more colours but more storage.'),
    Q(2, 'What happens if you increase the resolution?', 'More pixels, more detail, bigger file', ['Fewer pixels and a smaller file', 'More colours in each pixel', 'The file gets smaller and sharper'], 'More pixels to store = bigger file.'),
    Q(3, 'Why is width and height stored as metadata?', 'So the computer knows how to arrange the pixels to display the image', ['So the computer can compress the image to make the file smaller', 'So the image downloads faster when it is shared on the internet', 'So that fewer bits are needed to store each pixel\'s colour'], 'Without it, the computer would not know where each row of pixels ends.', { m: 1 }),
    Q(3, 'An image is changed from 1-bit to 8-bit colour. What happens to the file size?', 'It becomes 8 times bigger', ['It doubles', 'It halves', 'It stays the same'], 'Size = width × height × colour depth, and colour depth went from 1 to 8.', { m: 1 })
  ]);
  const cols = { id: 'img-cols', level: 1, make() { if (Math.random() < 0.55) { const d = pick([1, 2, 3, 4, 5, 6, 7, 8, 16]); return num(`An image has a colour depth of ${d} bit${d > 1 ? 's' : ''}. How many different colours can it use?`, Math.pow(2, d), [`Colours = 2^(colour depth)`, `2^${d} = ${Math.pow(2, d).toLocaleString('en-GB')}`]); }
    const c = ri(3, 250), d = Math.ceil(Math.log2(c)); return num(`An image needs ${c} different colours. What is the minimum colour depth (bits per pixel)?`, d, [`Find the smallest power of 2 that is at least ${c}.`, `2^${d} = ${Math.pow(2, d)}${d > 1 ? `, while 2^${d - 1} = ${Math.pow(2, d - 1)} is too few` : ''}.`, `So ${d} bits.`]); } };
  const imgSize = { id: 'img-size', level: 2, make() { const w = pick([8, 16, 20, 32, 40, 50, 64, 80, 100, 200]), h = pick([8, 10, 16, 20, 25, 40, 50, 100]), d = pick([1, 2, 4, 8, 16, 24]), unit = pick(['bits', 'bytes', 'bytes', 'KB']);
    const bits = w * h * d, ans = unit === 'bits' ? bits : unit === 'bytes' ? bits / 8 : bits / 8000;
    return num(`An image is ${w} pixels wide and ${h} pixels high, with a colour depth of ${d} bit${d > 1 ? 's' : ''}. What is the file size in ${unit}?${unit === 'KB' ? ' (1 KB = 1,000 bytes)' : ''} Ignore metadata.`, ans,
      [`Size = colour depth × width × height`, `${d} × ${w} × ${h} = ${bits.toLocaleString('en-GB')} bits`, unit === 'bits' ? `= ${bits.toLocaleString('en-GB')} bits` : unit === 'bytes' ? `÷ 8 = ${show(ans)} bytes` : `÷ 8 = ${show(bits / 8)} bytes, ÷ 1,000 = ${show(ans)} KB`], { marks: 2 }); } };
  const images = {
    id: 'cs-images', title: 'Representing Images', grade: '3–7', spec: ['1.2.4', '1.2.3'],
    blurb: 'Pixels, colour depth, resolution, metadata and file size.',
    videos: [V('6EfxuAOKZKc', 'Representing images', [...ids(imgB), 'img-cols', 'img-size'])],
    cards: [
      { title: 'Bitmap images', lines: ['Made of pixels.', 'Each pixel\'s colour is a binary code.'] },
      { title: 'Colour depth', lines: ['Bits per pixel.', '1 bit = 2 colours. 8 bits = 256.', 'n bits → 2ⁿ colours.'] },
      { title: 'Resolution', lines: ['Number of pixels: width × height.', 'Higher → more detail.'] },
      { title: 'Effect on file', lines: ['Higher colour depth → better quality, bigger file.', 'Higher resolution → better quality, bigger file.'] },
      { title: 'Metadata', lines: ['Data about the image:', 'width, height, colour depth.', 'Tells the computer how to display it.'] },
      { title: 'File size (bits)', lines: ['colour depth × width × height', '÷ 8 for bytes.'] }
    ],
    flash: [{ f: 'Pixel?', b: 'Smallest dot of colour in an image' }, { f: 'Colour depth?', b: 'Bits per pixel' }, { f: 'Colours with 4-bit depth', b: '16' }, { f: 'Resolution?', b: 'Number of pixels (w × h)' },
      { f: 'Image size formula', b: 'colour depth × width × height' }, { f: 'Metadata examples', b: 'Width, height, colour depth' }],
    gens: [...imgB, cols, imgSize]
  };
  learn('cs-images', [
    'A bitmap image is a grid of tiny dots called pixels. Each pixel\'s colour is stored as a binary code.',
    'Colour depth is the number of bits used per pixel. 1 bit gives 2 colours (black and white), 2 bits give 4, 8 bits give 256 — n bits give 2ⁿ colours. Resolution is the number of pixels, width × height.',
    'A higher colour depth or a higher resolution makes the image look better but makes the file bigger. Metadata — such as width, height and colour depth — is stored with the image so the computer knows how to display it.',
    'File size in bits = colour depth × width × height. Divide by 8 for bytes, and by 1,000 again for kilobytes.'
  ], { q: 'An image is 100 × 50 pixels with 8-bit colour. Find its size in bytes.', steps: ['8 × 100 × 50 = 40,000 bits', '40,000 ÷ 8 = 5,000 bytes'], a: '5,000 bytes' },
  'Colour depth is bits PER PIXEL, not the number of colours. 256 colours = 8 bits.');

  /* ================= Sound ================= */
  const sndB = bank('snd', [
    Q(1, 'How is analogue sound turned into binary?', 'Its amplitude is measured (sampled) at regular intervals', ['It is written down as a list of musical notes and their lengths', 'It is split into pixels, and each pixel\'s colour is stored', 'It is measured once, and stored as one very large number'], 'Each sample is stored as a binary number.'),
    Q(1, 'What is the sample rate?', 'The number of samples taken each second', ['The number of bits in each sample', 'The length of the recording', 'How loud the sound is'], 'Sample rate is measured in hertz (Hz).'),
    Q(1, 'What is bit depth (sound)?', 'The number of bits used to store each sample', ['The number of samples taken every second', 'The total length of the recording in seconds', 'The number of speakers the sound plays from'], 'More bits per sample → more accurate amplitude values.'),
    Q(2, 'What happens if the sample rate is increased?', 'Closer to the original sound, bigger file', ['Worse quality, but a smaller file', 'Same quality, but a smaller file', 'The sound plays back faster than before'], 'More samples per second capture the wave more accurately.'),
    Q(2, 'What happens if the bit depth is increased?', 'Each sample is more accurate, bigger file', ['Fewer samples are taken, so the file is smaller', 'The recording becomes longer than the original', 'Each sample is less accurate, but the file is smaller'], 'More possible values per sample = more accurate.'),
    Q(2, 'Sample rate is measured in…', 'Hertz (Hz)', ['Bits', 'Bytes', 'Pixels'], 'e.g. 44,100 Hz = 44,100 samples per second (CD quality).'),
    Q(3, 'Why is a digital recording never a perfect copy of the original sound?', 'Samples are taken at intervals, so the wave between them isn\'t recorded', ['Binary can only store whole numbers from 0 up to 10, so detail is lost', 'Microphones are only able to record about half of the sound wave', 'Digital files always lose some data every time they are saved'], 'Higher sample rate and bit depth get closer, but it\'s still an approximation.', { m: 1 })
  ]);
  const sndSize = { id: 'snd-size', level: 2, make() { const r = pick([1000, 2000, 4000, 5000, 8000, 10000, 16000, 20000]), b = pick([8, 16, 24]), t = ri(2, 30), unit = pick(['bits', 'bytes', 'KB']);
    const bits = r * b * t, ans = unit === 'bits' ? bits : unit === 'bytes' ? bits / 8 : bits / 8000;
    return num(`A sound is recorded for ${t} seconds at a sample rate of ${r.toLocaleString('en-GB')} Hz with a bit depth of ${b} bits. What is the file size in ${unit}?${unit === 'KB' ? ' (1 KB = 1,000 bytes)' : ''}`, ans,
      [`Size = sample rate × duration × bit depth`, `${r.toLocaleString('en-GB')} × ${t} × ${b} = ${bits.toLocaleString('en-GB')} bits`, unit === 'bits' ? `= ${bits.toLocaleString('en-GB')} bits` : unit === 'bytes' ? `÷ 8 = ${show(ans)} bytes` : `÷ 8 = ${show(bits / 8)} bytes, ÷ 1,000 = ${show(ans)} KB`], { marks: 2 }); } };
  const sndCmp = { id: 'snd-cmp', level: 3, make() { const k = pick([2, 3, 4]), what = pick(['sample rate', 'bit depth', 'length of the recording']);
    return num(`A sound file is 3 MB. The ${what} is multiplied by ${k} and nothing else changes. What is the new file size in MB?`, 3 * k, [`File size = sample rate × duration × bit depth.`, `Multiplying one of them by ${k} multiplies the size by ${k}.`, `3 × ${k} = ${3 * k} MB`]); } };
  const sound = {
    id: 'cs-sound', title: 'Representing Sound', grade: '3–7', spec: ['1.2.4', '1.2.3'],
    blurb: 'Sampling, sample rate, bit depth and sound file size.',
    videos: [V('Ed7AFAzB8PM', 'Representing sound', [...ids(sndB), 'snd-size'])],
    cards: [
      { title: 'Sampling', lines: ['Sound is an analogue wave.', 'Measure its amplitude at regular intervals.', 'Store each sample in binary.'] },
      { title: 'Sample rate', lines: ['Samples per second (Hz).', 'Higher → closer to the original, bigger file.'] },
      { title: 'Bit depth', lines: ['Bits per sample.', 'Higher → more accurate samples, bigger file.'] },
      { title: 'File size (bits)', lines: ['sample rate × duration (s) × bit depth', '÷ 8 for bytes.'] }
    ],
    flash: [{ f: 'Sample rate?', b: 'Samples taken per second (Hz)' }, { f: 'Bit depth?', b: 'Bits per sample' }, { f: 'Sound size formula', b: 'sample rate × duration × bit depth' },
      { f: 'Higher sample rate →', b: 'Better quality, bigger file' }, { f: 'CD-quality sample rate', b: '44,100 Hz' }],
    gens: [...sndB, sndSize, sndCmp]
  };
  learn('cs-sound', [
    'Sound is an analogue wave. To store it, the computer measures the height (amplitude) of the wave at regular intervals. Each measurement is a sample, stored as a binary number.',
    'Sample rate is how many samples are taken per second, in hertz (CD quality is 44,100 Hz). Bit depth is how many bits store each sample. Raising either one makes the recording closer to the original sound — and makes the file bigger.',
    'File size in bits = sample rate × duration in seconds × bit depth. Divide by 8 for bytes.'
  ], { q: '10 seconds of sound at 1,000 Hz and 8-bit depth. Size in bytes?', steps: ['1,000 × 10 × 8 = 80,000 bits', '80,000 ÷ 8 = 10,000 bytes'], a: '10,000 bytes' },
  'Duration must be in SECONDS. 2 minutes = 120 seconds.');

  /* ================= 1.2.5 Compression ================= */
  const cmpB = bank('cmp', [
    Q(1, 'Why are files compressed?', 'To make them smaller', ['To improve their quality', 'To make them secure', 'To change their file type'], 'Smaller files use less storage and transfer faster.'),
    Q(1, 'Which type of compression permanently removes some data?', 'Lossy', ['Lossless', 'Encryption', 'Defragmentation'], 'Lossy removes data people are unlikely to notice.'),
    Q(1, 'Which type of compression lets the original file be rebuilt exactly?', 'Lossless', ['Lossy', 'Sampling', 'Shifting'], 'Lossless loses nothing.'),
    Q(2, 'Give a benefit of compressing files before emailing them.', 'They upload and download faster', ['They can\'t be read by hackers', 'They have better image quality', 'They never contain viruses'], 'Smaller file → less data to send.'),
    Q(2, 'Which file should NOT be compressed with lossy compression?', 'A program (.exe) file', ['A holiday photo', 'A music track for streaming', 'A video for a website'], 'Losing any data from a program or text would break it.'),
    Q(2, 'Which is a disadvantage of lossy compression?', 'Quality is reduced and the original can\'t be recovered', ['The file gets bigger, so it takes up more storage space', 'It only works on text files, not on images or sound', 'The file size never goes down, so nothing is gained'], 'Data is gone for good.'),
    Q(2, 'Which is a disadvantage of lossless compression?', 'The file isn\'t reduced as much as with lossy', ['Data is permanently lost and can\'t be recovered', 'Quality is noticeably worse than the original', 'It can\'t be used on text or program files at all'], 'Lossless keeps everything, so it can\'t shrink the file as far.'),
    Q(3, 'A streaming service sends music to phones. Which compression and why?', 'Lossy — much smaller files stream quickly and the loss is hard to hear', ['Lossless — it always makes files the smallest they can possibly be', 'Lossy — it improves the sound quality so the music sounds better', 'None — music files are not allowed to be compressed when streamed'], 'Lossy gives the biggest size reduction, and listeners rarely notice.'),
    Q(3, 'A bank compresses customer records to send. Which compression and why?', 'Lossless — every character must be kept exactly', ['Lossy — it gives the smallest possible file to send', 'Lossy — small changes to the numbers don\'t matter', 'Lossless — it removes digits that aren\'t needed'], 'Text and numbers must be exact, so no data can be lost.')
  ]);
  const compress = {
    id: 'cs-compress', title: 'Compression', grade: '3–6', spec: ['1.2.5'],
    blurb: 'Why we compress, and lossy vs lossless.',
    videos: [V('kOFA8FPL5kE', 'Compression', ids(cmpB))],
    cards: [
      { title: 'Why compress?', lines: ['Less storage space.', 'Faster to upload, download and stream.', 'Less bandwidth used.'] },
      { title: 'Lossy', lines: ['Permanently removes data.', '+ Much smaller files.', '− Lower quality, can\'t get the original back.', 'Use for photos, music, video.'] },
      { title: 'Lossless', lines: ['No data lost — the original can be rebuilt exactly.', '+ Perfect quality.', '− Files aren\'t reduced as much.', 'Use for text, programs, data.'] }
    ],
    flash: [{ f: 'Lossy?', b: 'Removes data permanently — smaller, lower quality' }, { f: 'Lossless?', b: 'Original can be rebuilt exactly' }, { f: 'Compress text with…', b: 'Lossless' },
      { f: 'Compress streamed music with…', b: 'Lossy' }, { f: 'Why compress?', b: 'Less storage, faster transfer' }],
    gens: cmpB
  };
  learn('cs-compress', [
    'Compression makes files smaller, so they take up less storage and are faster to send, upload, download and stream.',
    'Lossy compression permanently removes some data — usually detail people won\'t notice. Files get much smaller, but quality drops and you can\'t get the original back. It suits photos, music and video.',
    'Lossless compression shrinks a file without losing anything; the original can be rebuilt exactly. Files don\'t shrink as much. It is essential for text, programs and data, where every bit matters.'
  ], { q: 'Which compression for a spreadsheet of exam results? Why?', steps: ['Every number must stay exactly right.', 'So no data can be lost.'], a: 'Lossless' },
  'In scenario questions, name the type AND give a reason linked to the file.');

  register('c3', [units, binary, binadd, hex, chars, images, sound, compress]);
})();
