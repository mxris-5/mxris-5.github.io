/* Mario's Universe — shared question toolkit for content files. */
(function () {
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const nz = (a, b) => { let n = 0; while (n === 0) n = ri(a, b); return n; };
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fix = (x) => Number(Number(x).toFixed(8));
  const round = (x, dp) => { const p = Math.pow(10, dp); return Math.round((x + Number.EPSILON) * p) / p; };
  const show = (n) => (n < 0 ? '−' : '') + Math.abs(n).toLocaleString('en-GB', { maximumFractionDigits: 8 });
  const money = (n) => '£' + Number(n).toFixed(2);
  const br = (n) => (n < 0 ? `(${show(n)})` : show(n));
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const lcm = (a, b) => a / gcd(a, b) * b;
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '/': 'ᐟ' };
  const sup = (n) => String(n).split('').map(d => SUP[d] || d).join('');
  const num = (q, answer, explain, extra) => Object.assign({ type: 'num', q, answer: fix(answer), explain }, extra || {});
  // Multiple choice: always 4 options when possible, never two that are identical.
  // `same(a,b)` (optional) flags wrong options that are secretly equal to the answer.
  const mc = (q, correct, cands, explain, extra) => {
    const same = extra && extra.same; const wrong = [];
    for (const c of cands) { const s = String(c); if (s !== String(correct) && !wrong.includes(s) && !(same && same(s, String(correct)))) wrong.push(s); if (wrong.length === 3) break; }
    const out = Object.assign({ type: 'mc', q, answer: String(correct), options: [String(correct)].concat(wrong), explain }, extra || {}); delete out.same; return out;
  };
  const expr = (terms) => { let out = ''; for (const [c, v] of terms) { if (c === 0) continue;
    const abs = Math.abs(c), body = v ? (abs === 1 ? v : abs + v) : String(abs);
    out += out ? (c < 0 ? ' − ' : ' + ') + body : (c < 0 ? '−' : '') + body; } return out || '0'; };
  const lin = (a, b, v = 'x') => expr([[a, v], [b, '']]);
  const V = (id, title, gens) => ({ id, title, by: 'Cognito', gens: gens || null });
  const SRC = [
    { name: 'Physics & Maths Tutor', note: 'Edexcel past-paper questions by topic, with mark schemes', url: 'https://www.physicsandmathstutor.com/maths-revision/gcse-questions-edexcel/', embed: true },
    { name: 'Corbettmaths', note: 'Videos, practice questions and 5-a-day', url: 'https://corbettmaths.com/contents/', embed: true },
    { name: 'Maths Genie', note: 'Exam questions by topic and grade (opens separately)', url: 'https://www.mathsgenie.co.uk/', embed: false }
  ];
  const register = (rid, topics) => { const M = window.MU_CONTENT && window.MU_CONTENT.maths; if (!M) return;
    topics.forEach(t => { t.sources = SRC; }); const reg = M.regions.find(r => r.id === rid); reg.topics = topics; reg.built = true; };
  window.MUQ = { ri, nz, pick, shuffle, fix, round, show, money, br, gcd, lcm, sup, num, mc, expr, lin, V, SRC, register };
})();
