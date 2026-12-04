/* Mario's Universe — main app. Plain JavaScript, no internet needed after first load. */
(() => {
  'use strict';
  const CONTENT = window.MU_CONTENT || {};
  const $app = document.getElementById('app');
  const $toasts = document.getElementById('toasts');

  /* ================= helpers ================= */
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pad2 = (n) => String(n).padStart(2, '0');
  const dstr = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  const today = () => dstr(new Date());
  const addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); const dt = new Date(y, m - 1, d); dt.setDate(dt.getDate() + n); return dstr(dt); };
  const daysBetween = (a, b) => { const p = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); }; return Math.round((p(b) - p(a)) / 864e5); };
  const showNum = (n) => (n < 0 ? '−' : '') + Math.abs(n).toLocaleString('en-GB', { maximumFractionDigits: 6 });

  /* ================= subjects (planets) ================= */
  const SUBJECTS = [
    { id: 'maths', name: 'Maths', planet: 'Numeria', board: 'Edexcel · Higher', c1: '#ffc93c', c2: '#ff6a3d' },
    { id: 'science', name: 'Combined Science', planet: 'Atomos', board: 'Edexcel · Higher', c1: '#3ddc84', c2: '#0e7490' },
    { id: 'englang', name: 'English Language', planet: 'Wordspire', board: 'AQA', c1: '#f048c8', c2: '#7c3aed' },
    { id: 'englit', name: 'English Literature', planet: 'Quillhaven', board: 'AQA', c1: '#a78bfa', c2: '#db2777' },
    { id: 'cs', name: 'Computer Science', planet: 'Bytecore', board: 'OCR', c1: '#22d3ee', c2: '#2563eb' },
    { id: 'history', name: 'History', planet: 'Chronos', board: 'Edexcel', c1: '#f59e0b', c2: '#7f1d1d' },
    { id: 'rs', name: 'Religious Studies', planet: 'Sanctum', board: 'Edexcel', c1: '#fde68a', c2: '#d97706' },
    { id: 'french', name: 'French', planet: 'Lumière', board: 'AQA · Foundation', c1: '#60a5fa', c2: '#ef4444' }
  ];
  const PREVIEW = {
    science: ['Cells & control', 'Genetics', 'Health & disease', 'Ecosystems', 'Atomic structure', 'Bonding', 'Rates of reaction', 'Fuels & Earth', 'Forces & motion', 'Energy', 'Waves & EM spectrum', 'Electricity', 'Magnetism', 'Radioactivity', 'Required practicals (6-markers)', 'Equations to learn'],
    englang: ['Paper 1: Q1–Q5 game plans', 'Paper 2: Q1–Q5 game plans', 'Creative writing', 'Persuasive writing', 'Language techniques', 'Spelling & punctuation power-ups'],
    englit: ['Shakespeare play', '19th-century novel', 'Modern text', 'Poetry anthology', 'Unseen poetry', 'Quote vault', 'Themes & characters'],
    cs: ['Systems architecture', 'Memory & storage', 'Binary & hex', 'Networks', 'Cyber security', 'Systems software', 'Ethics & law', 'Algorithms', 'Python programming', 'Logic gates', 'Trace tables'],
    history: ['Medicine in Britain 1250–present', 'WW1: the Western Front', 'Henry VIII & his ministers', 'The Cold War 1941–91', 'Weimar & Nazi Germany', 'Dates & timelines', 'Answer templates'],
    rs: ['Christianity: beliefs', 'Christianity: practices', 'Sources of wisdom', 'Forms of expression', 'Islam: beliefs', 'Islam: practices', "St Mark's Gospel", 'Key quotes'],
    french: ['Vocab packs by theme', 'Tenses made simple', 'Listening practice', 'Reading practice', 'Speaking prep', 'Writing frames']
  };
  const subj = (id) => SUBJECTS.find(s => s.id === id);
  const world = (id) => CONTENT[id];

  // Every built topic, with its subject + region
  const allTopics = () => {
    const out = [];
    for (const s of SUBJECTS) { const w = world(s.id); if (!w) continue;
      for (const r of w.regions) r.topics.forEach((t, i) => { if (!t.soon) out.push({ sid: s.id, rid: r.id, idx: i, t }); }); }
    return out;
  };
  const findTopic = (tid) => allTopics().find(x => x.t.id === tid);

  /* ================= locker items ================= */
  const ITEMS = [
    { id: 'suit-blue', slot: 'suit', name: 'Cobalt', price: 0, col: '#3b82f6' },
    { id: 'suit-red', slot: 'suit', name: 'Blaze', price: 60, col: '#ef4444' },
    { id: 'suit-green', slot: 'suit', name: 'Venom', price: 60, col: '#22c55e' },
    { id: 'suit-pink', slot: 'suit', name: 'Neon', price: 100, col: '#f048c8' },
    { id: 'suit-purple', slot: 'suit', name: 'Void', price: 120, col: '#7c3aed' },
    { id: 'suit-black', slot: 'suit', name: 'Shadow', price: 150, col: '#1f2937' },
    { id: 'suit-gold', slot: 'suit', name: 'Legend', price: 400, col: '#f5b301' },
    { id: 'suit-galaxy', slot: 'suit', name: 'Galaxy', season: 10, col: 'url(#gal)' },
    { id: 'hat-none', slot: 'hat', name: 'None', price: 0, ico: '⬜' },
    { id: 'hat-cap', slot: 'hat', name: 'Cap', price: 80, ico: '🧢' },
    { id: 'hat-phones', slot: 'hat', name: 'Headset', price: 120, ico: '🎧' },
    { id: 'hat-horns', slot: 'hat', name: 'Horns', price: 150, ico: '😈' },
    { id: 'hat-halo', slot: 'hat', name: 'Halo', season: 15, ico: '😇' },
    { id: 'hat-crown', slot: 'hat', name: 'Crown', price: 500, ico: '👑' },
    { id: 'trail-none', slot: 'trail', name: 'None', price: 0, ico: '⬜' },
    { id: 'trail-fire', slot: 'trail', name: 'Fire aura', price: 150, ico: '🔥', glow: '#ff6a3d' },
    { id: 'trail-ice', slot: 'trail', name: 'Ice aura', price: 150, ico: '❄️', glow: '#7dd3fc' },
    { id: 'trail-volt', slot: 'trail', name: 'Volt aura', price: 220, ico: '⚡', glow: '#facc15' },
    { id: 'trail-rainbow', slot: 'trail', name: 'Prism aura', season: 25, ico: '🌈', glow: '#f048c8' },
    { id: 'bg-space', slot: 'bg', name: 'Deep space', price: 0, ico: '🌌', grad: 'linear-gradient(135deg,#1e1b4b,#312e81)' },
    { id: 'bg-aurora', slot: 'bg', name: 'Aurora', season: 5, ico: '🟩', grad: 'linear-gradient(135deg,#064e3b,#0e7490,#7c3aed)' },
    { id: 'bg-sunset', slot: 'bg', name: 'Sunset', price: 100, ico: '🌇', grad: 'linear-gradient(135deg,#7c2d12,#db2777,#f59e0b)' },
    { id: 'bg-lava', slot: 'bg', name: 'Lava', price: 150, ico: '🌋', grad: 'linear-gradient(135deg,#450a0a,#b91c1c,#f97316)' },
    { id: 'bg-matrix', slot: 'bg', name: 'Code rain', price: 150, ico: '💚', grad: 'linear-gradient(135deg,#022c22,#065f46,#000)' },
    { id: 'bg-gold', slot: 'bg', name: 'Champion', season: 40, ico: '🏆', grad: 'linear-gradient(135deg,#78350f,#f59e0b,#fde68a)' }
  ];
  const item = (id) => ITEMS.find(i => i.id === id);

  /* ================= season pass ================= */
  const XP_PER_TIER = 150, MAX_TIER = 60;
  const tierOf = (xp) => Math.min(MAX_TIER, Math.floor(xp / XP_PER_TIER));
  const tierReward = (n) => { const it = ITEMS.find(i => i.season === n); return it ? { item: it.id } : { coins: n % 10 === 0 ? 100 : 20 }; };
  const RANKS = [['Bronze', 0, '🥉'], ['Silver', 600, '🥈'], ['Gold', 1800, '🥇'], ['Diamond', 4000, '💎'], ['Champion', 8000, '🏆']];
  const rankOf = (x) => { let r = RANKS[0]; for (const k of RANKS) if (x >= k[1]) r = k; return r; };

  /* ================= save data ================= */
  const KEY = 'mu-save-v1';
  const fresh = () => ({ v: 1, name: 'Mario', coins: 50, xp: 0, sxp: {}, streak: 0, bestStreak: 0, last: null, shields: 0,
    owned: ['suit-blue', 'hat-none', 'trail-none', 'bg-space'], eq: { suit: 'suit-blue', hat: 'hat-none', trail: 'trail-none', bg: 'bg-space' },
    missions: {}, bosses: {}, deck: {}, ghosts: {}, claimed: 0, settings: { sound: true }, stats: { answered: 0, correct: 0, missions: 0 },
    timer: null, started: today() });
  let S;
  try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || 'null') || {}); } catch (e) { S = fresh(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage full or blocked */ } };

  /* ================= sound ================= */
  let actx = null;
  const beep = (freqs, dur = 0.09, type = 'sine', vol = 0.12) => {
    if (!S.settings.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      let t = actx.currentTime;
      for (const f of freqs) { const o = actx.createOscillator(), g = actx.createGain(); o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g).connect(actx.destination); o.start(t); o.stop(t + dur); t += dur * 0.8; }
    } catch (e) { }
  };
  const SFX = { right: () => beep([660, 880], 0.1, 'triangle'), wrong: () => beep([220, 160], 0.14, 'sawtooth', 0.06),
    coin: () => beep([988, 1319], 0.08, 'square', 0.05), win: () => beep([523, 659, 784, 1047], 0.12, 'triangle'), tap: () => beep([520], 0.04, 'sine', 0.05) };

  /* ================= read aloud ================= */
  const speak = (text) => {
    try {
      if (!('speechSynthesis' in window)) return toast('Read-aloud is not available here');
      speechSynthesis.cancel();
      const t = String(text).replace(/−/g, ' minus ').replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/²/g, ' squared ').replace(/\?/g, '? ');
      const u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; u.rate = 0.95; speechSynthesis.speak(u);
    } catch (e) { }
  };

  /* ================= toasts + confetti ================= */
  const toast = (msg) => { const d = document.createElement('div'); d.className = 'toast'; d.textContent = msg; $toasts.appendChild(d); setTimeout(() => d.remove(), 2700); };
  const confetti = (n = 40) => {
    const cols = ['#22d3ee', '#f048c8', '#ffc93c', '#3ddc84', '#8b5cf6'];
    for (let i = 0; i < n; i++) { const c = document.createElement('div'); c.className = 'confetti';
      c.style.left = Math.random() * 100 + 'vw'; c.style.background = pick(cols); c.style.animationDelay = Math.random() * 0.5 + 's';
      c.style.borderRadius = Math.random() < 0.5 ? '50%' : '2px'; document.body.appendChild(c); setTimeout(() => c.remove(), 2600); }
  };

  /* ================= rewards ================= */
  const addCoins = (n) => { S.coins += n; };
  const addXP = (n, sid) => {
    const before = tierOf(S.xp); S.xp += n; if (sid) S.sxp[sid] = (S.sxp[sid] || 0) + n;
    const after = tierOf(S.xp);
    for (let t = before + 1; t <= after; t++) {
      const r = tierReward(t);
      if (r.item) { if (!S.owned.includes(r.item)) S.owned.push(r.item); setTimeout(() => toast(`Season tier ${t}! Unlocked: ${item(r.item).name}`), 600); }
      else { S.coins += r.coins; setTimeout(() => toast(`Season tier ${t}! +${r.coins} coins`), 600); }
      S.claimed = t;
    }
  };

  /* ================= streak ================= */
  const touchStreak = () => {
    const t = today(); if (S.last === t) return;
    if (!S.last) S.streak = 1;
    else { const gap = daysBetween(S.last, t);
      if (gap === 1) S.streak += 1;
      else if (gap > 1 && S.shields >= gap - 1) { S.shields -= (gap - 1); S.streak += 1; setTimeout(() => toast(`🛡️ Streak shield used — streak saved!`), 800); }
      else S.streak = 1; }
    S.last = t; S.bestStreak = Math.max(S.bestStreak, S.streak);
    if (S.streak % 7 === 0 && S.shields < 3) { S.shields += 1; setTimeout(() => toast('🛡️ 7-day streak! You earned a streak shield'), 1400); }
  };

  /* ================= review deck (spaced repetition) ================= */
  const GAPS = [1, 1, 3, 7, 14, 30];
  const record = (q, ok) => {
    const k = q.tid + ':' + q.gid; const c = S.deck[k] || { box: 0, r: 0, w: 0, due: today() };
    if (ok) { c.box = Math.min(5, c.box + 1); c.r++; } else { c.box = 0; c.w++; }
    c.due = addDays(today(), GAPS[c.box]); S.deck[k] = c;
    S.stats.answered++; if (ok) S.stats.correct++;
  };
  const dueKeys = () => Object.keys(S.deck).filter(k => S.deck[k].due <= today()).sort((a, b) => S.deck[a].box - S.deck[b].box);

  /* ================= question making ================= */
  const makeQ = (tid, gid) => {
    const ft = findTopic(tid); if (!ft) return null; const g = ft.t.gens.find(x => x.id === gid); if (!g) return null;
    const q = g.make();
    return Object.assign({}, q, { tid, gid, sid: ft.sid, level: g.level, topic: ft.t.title, options: q.options ? shuffle(Array.from(new Set(q.options))) : null });
  };
  const buildSet = (tids, n, levels) => {
    const pool = [];
    for (const tid of tids) { const ft = findTopic(tid); if (!ft) continue; for (const g of ft.t.gens) if (!levels || levels.includes(g.level)) pool.push([tid, g.id]); }
    const out = []; let bag = [];
    while (out.length < n && pool.length) { if (!bag.length) bag = shuffle(pool); const [tid, gid] = bag.pop(); out.push(makeQ(tid, gid)); }
    return out;
  };
  const buildLadder = (tid, levels) => levels.map(l => buildSet([tid], 1, [l])[0]).filter(Boolean);

  /* ================= progress helpers ================= */
  const topicDone = (tid) => !!(S.missions[tid] && S.missions[tid].done);
  const regionTopics = (sid, rid) => world(sid).regions.find(r => r.id === rid).topics;
  const unlocked = (sid, rid, idx) => S.testUnlock || idx === 0 || topicDone(regionTopics(sid, rid)[idx - 1].id);
  const nextMission = (sid = 'maths') => {
    const w = world(sid); if (!w) return null;
    for (const r of w.regions) { if (!r.built) continue;
      for (let i = 0; i < r.topics.length; i++) { const t = r.topics[i]; if (!t.soon && !topicDone(t.id)) return { sid, rid: r.id, idx: i, t }; }
      if (!S.bosses[r.id]) return { sid, rid: r.id, boss: true, r }; }
    return null;
  };
  const doneTopicIds = () => allTopics().filter(x => topicDone(x.t.id)).map(x => x.t.id);
  const pathStats = (sid) => {
    const w = world(sid); let total = 0, done = 0, top = '—';
    for (const r of w.regions) for (const t of r.topics) { total++; if (!t.soon && topicDone(t.id)) { done++; top = t.grade; } }
    return { total, done, pct: Math.round(100 * done / total), top };
  };

  /* ================= UI state ================= */
  const UI = { tab: 'home', view: null, quiz: null, mission: null, flash: null, cards: null, speed: null, boss: null, brk: null, lockerTab: 'suit', topic: null, region: null };
  let tickHandle = null;

  /* ================= avatar ================= */
  const avatar = (size = 160, eq = S.eq) => {
    const suit = item(eq.suit) || ITEMS[0], hat = item(eq.hat), tr = item(eq.trail);
    const glow = tr && tr.glow ? `<circle cx="80" cy="92" r="70" fill="${tr.glow}" opacity=".28" filter="url(#bl)"/>` : '';
    const hatSvg = hat && hat.id !== 'hat-none' ? `<text x="80" y="${hat.id === 'hat-halo' ? 26 : 36}" font-size="${hat.id === 'hat-phones' ? 70 : 44}" text-anchor="middle" dominant-baseline="middle">${hat.ico}</text>` : '';
    return `<svg width="${size}" height="${size}" viewBox="0 0 160 160" aria-hidden="true">
      <defs><filter id="bl"><feGaussianBlur stdDeviation="8"/></filter>
      <linearGradient id="gal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#312e81"/><stop offset=".5" stop-color="#7c3aed"/><stop offset="1" stop-color="#db2777"/></linearGradient></defs>
      ${glow}
      <rect x="44" y="92" width="72" height="54" rx="22" fill="${suit.col}"/>
      <rect x="52" y="132" width="20" height="22" rx="8" fill="${suit.col}"/><rect x="88" y="132" width="20" height="22" rx="8" fill="${suit.col}"/>
      <rect x="54" y="104" width="52" height="10" rx="5" fill="rgba(255,255,255,.25)"/>
      <circle cx="80" cy="66" r="38" fill="${suit.col}"/>
      <rect x="54" y="52" width="52" height="28" rx="14" fill="#0b1026"/>
      <rect x="62" y="58" width="16" height="6" rx="3" fill="#7dd3fc" opacity=".9"/>
      ${hatSvg}
    </svg>`;
  };

  /* ================= layout ================= */
  const topbar = () => {
    const tmr = S.timer ? `<button class="pill timerchip" data-a="openTimer"><span>⏱</span><span id="tmr">--:--</span></button>` : '';
    return `<div class="topbar"><div class="in">
      <button class="mini-av" data-a="tab" data-t="locker">${avatar(36)}</button>
      <div class="grow" style="font-weight:900;font-size:16px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis">${esc(S.name)}'s Universe</div>
      ${tmr}
      <span class="pill fire" title="Streak">🔥 ${S.streak}</span>
      <span class="pill gold" title="Coins">🪙 ${S.coins}</span>
    </div></div>`;
  };
  const nav = () => {
    const due = dueKeys().length;
    const b = (t, ic, label, extra = '') => `<button data-a="tab" data-t="${t}" class="${UI.tab === t && !UI.view ? 'on' : ''}"><span class="ic">${ic}</span>${label}${extra}</button>`;
    return `<div class="nav"><div class="in">${b('home', '🏠', 'Home')}${b('map', '🪐', 'Universe')}${b('review', '🔁', 'Review', due ? `<span class="badge">${due}</span>` : '')}${b('locker', '🧑‍🚀', 'Locker')}${b('more', '⚙️', 'More')}</div></div>`;
  };
  const offlineNote = () => navigator.onLine ? '' : `<div class="offline">📴 Offline — everything works except videos</div>`;

  /* ================= screens ================= */
  const planet3d = (s, ring) => `<div class="planet3d" style="--c1:${s.c1};--c2:${s.c2};--glow:${s.c1}88;--glow2:${s.c1}33"><div class="ball"></div>${ring ? '<div class="ring"></div>' : ''}</div>`;
  const worldsGrid = () => `<div class="worlds">${SUBJECTS.map((s, i) => { const built = !!world(s.id); const ps = built ? pathStats(s.id) : null;
      return `<button class="world ${built ? 'open' : 'locked'}" data-a="${built ? 'world' : 'soonPlanet'}" data-s="${s.id}">${planet3d(s, i % 3 === 0)}
        <div class="nm">${esc(s.planet)}</div><div class="sj">${esc(s.name)}</div><span class="st">${built ? `Ready · ${ps.pct}%` : 'Coming soon'}</span></button>`; }).join('')}</div>`;
  const homeScreen = () => {
    const dailyDone = S.daily === today();
    const nm = nextMission();
    const due = dueKeys().length;
    const ps = pathStats('maths'); const rk = rankOf(S.sxp.maths || 0);
    const tier = tierOf(S.xp), inTier = S.xp - tier * XP_PER_TIER;
    const daily = !doneTopicIds().length
      ? `<div class="card hero"><span class="tag">Start here</span><h1 style="margin-top:8px">Mission 1: Place Value</h1><p>From the very basics. Clear it to unlock your daily drop.</p><div class="spacer"></div><button class="btn gold" data-a="startMission" data-id="pv">▶ Start</button></div>`
      : dailyDone
      ? `<div class="card hero green"><span class="tag">Daily drop</span><h2 style="margin-top:8px">Done for today ✅</h2><p>Streak: 🔥 ${S.streak} day${S.streak === 1 ? '' : 's'}${S.shields ? ` · 🛡️ ${S.shields}` : ''}. Come back tomorrow to keep it going.</p></div>`
      : `<div class="card hero"><span class="tag">Daily drop · 5 min</span><h1 style="margin-top:8px">10 quick questions</h1><p>Finish to keep your 🔥 streak and grab coins.</p><div class="spacer"></div><button class="btn gold" data-a="startDaily">▶ Start</button></div>`;
    let choiceA = '';
    if (nm && nm.boss) choiceA = `<button class="card glow" style="text-align:left;width:100%" data-a="bossIntro" data-r="${nm.rid}"><span class="tag" style="background:#7f1d1d">Boss fight</span><h3 style="margin-top:8px">👾 ${esc(nm.r.name)} Boss</h3><p class="dim small">10 exam questions. Beat it to clear the region.</p></button>`;
    else if (nm) choiceA = `<button class="card glow" style="text-align:left;width:100%" data-a="topic" data-id="${nm.t.id}"><span class="tag">Next mission</span><h3 style="margin-top:8px">${nm.t.icon} ${esc(nm.t.title)}</h3><p class="dim small">${esc(nm.t.blurb)}</p></button>`;
    else choiceA = `<div class="card"><h3>🎉 Every mission cleared!</h3><p class="dim small">New regions are on the way. Keep your review going.</p></div>`;
    const lastDone = doneTopicIds().slice(-1)[0];
    const choiceB = due
      ? `<button class="card" style="text-align:left;width:100%" data-a="startReview"><span class="tag" style="background:#0e7490">Review</span><h3 style="margin-top:8px">🔁 ${due} question${due === 1 ? '' : 's'} due</h3><p class="dim small">Lock in what you learned before.</p></button>`
      : lastDone ? `<button class="card" style="text-align:left;width:100%" data-a="speed" data-id="${lastDone}"><span class="tag" style="background:#7c3aed">Speed round</span><h3 style="margin-top:8px">⚡ Beat your ghost</h3><p class="dim small">60 seconds on ${esc(findTopic(lastDone).t.title)}. Best: ${S.ghosts[lastDone] || 0}</p></button>`
      : `<button class="card" style="text-align:left;width:100%" data-a="tab" data-t="locker"><span class="tag" style="background:#7c3aed">Locker</span><h3 style="margin-top:8px">🧑‍🚀 Style your character</h3><p class="dim small">Spend coins on suits, hats and auras.</p></button>`;
    return `${offlineNote()}<div class="stack">
      <div class="hubhead"><div class="kicker">${new Date().getHours() < 12 ? 'Good morning' : new Date().getHours() < 18 ? 'Good afternoon' : 'Good evening'}</div><h1 class="brand"><span>${esc(S.name.toUpperCase())}'S</span><span>UNIVERSE</span></h1></div>
      ${daily}
      <h3 style="margin-top:20px">Choose your world</h3>
      ${worldsGrid()}
      <h3 style="margin-top:20px">Pick your mission</h3>
      ${choiceA}${choiceB}
      <div class="card"><div class="row"><div class="grow"><h3>Season 1 · Tier ${tier}</h3><p class="dim small">Ends at your exams. ${XP_PER_TIER - inTier} XP to the next tier.</p></div><button class="btn sm ghost" data-a="tab" data-t="season">View</button></div>
        <div class="bar gold"><i style="width:${Math.round(100 * inTier / XP_PER_TIER)}%"></i></div></div>
      <div class="card"><div class="row"><div class="grow"><h3>📐 Maths</h3><p class="dim small">${rk[2]} ${rk[0]} rank · Highest grade topic cleared: ${ps.top}</p></div><b style="font-size:22px">${ps.pct}%</b></div>
        <div class="bar green"><i style="width:${ps.pct}%"></i></div><p class="dim small">${ps.done} of ${ps.total} topics on the Maths path</p></div>
      <div class="row"><button class="btn ghost" data-a="startTimer">⏱ Focus 25 min</button><button class="btn ghost" data-a="breakRoom">🎮 Break room</button></div>
    </div>`;
  };

  const mapScreen = () => `<div class="stack"><h1>Your Universe</h1><p class="dim">One planet per subject. Tap a planet to land.</p>
    ${worldsGrid()}</div>`;

  const worldScreen = (sid) => {
    const s = subj(sid), w = world(sid); const ps = pathStats(sid);
    const regions = w.regions.map((r, ri_) => {
      if (!r.built) return `<div class="card region"><div class="row"><div class="big-emoji" style="font-size:32px">${r.icon}</div><div class="grow"><h3>${esc(r.name)}</h3><p class="dim small">Grades ${r.grades} · 🔒 Landing soon</p></div></div>
        <div class="soonlist">${r.topics.map(t => `<span>${esc(t.title)}</span>`).join('')}</div></div>`;
      const nodes = r.topics.map((t, i) => { const done = topicDone(t.id), open = unlocked(sid, r.id, i); const isNext = open && !done;
        return `<button class="node ${done ? 'done' : isNext ? 'next' : open ? '' : 'locked'}" data-a="${open ? 'topic' : 'lockedTopic'}" data-id="${t.id}" style="width:100%">
          <div class="dot">${open ? t.icon : '🔒'}</div><div><div style="font-weight:900">${esc(t.title)}</div><div class="small dim">Grade ${t.grade}${done ? ' · ✅ Cleared' : ''}</div></div></button>`; }).join('');
      const allDone = S.testUnlock || r.topics.every(t => topicDone(t.id)); const beat = S.bosses[r.id];
      const boss = `<button class="node boss ${beat ? 'done' : allDone ? 'next' : 'locked'}" data-a="${allDone ? 'bossIntro' : 'lockedBoss'}" data-r="${r.id}" style="width:100%">
        <div class="dot">${allDone ? '👾' : '🔒'}</div><div><div style="font-weight:900">Region Boss</div><div class="small dim">${beat ? '✅ Defeated' : 'Clear every topic to unlock'}</div></div></button>`;
      return `<div class="region"><h2>${r.icon} Region ${ri_ + 1}: ${esc(r.name)}</h2><p class="dim small">Grades ${r.grades}</p><div class="path">${nodes}${boss}</div></div>`;
    }).join('');
    return `<div class="stack"><button class="btn sm ghost" data-a="tab" data-t="map">← Universe</button>
      <div class="card hero" style="background:radial-gradient(circle at 85% 20%, ${s.c1}, ${s.c2} 60%, #1a1145)"><span class="tag">${esc(s.board)}</span><h1 style="margin-top:8px">${esc(s.planet)}</h1><p>${esc(s.name)} · ${ps.done}/${ps.total} topics</p><p class="small">The path climbs from grade 1 to grade 9, one step at a time.</p></div>
      ${regions}</div>`;
  };

  const topicScreen = (tid) => {
    const ft = findTopic(tid); const t = ft.t; const m = S.missions[tid];
    return `<div class="stack"><button class="btn sm ghost" data-a="world" data-s="${ft.sid}">← ${esc(subj(ft.sid).planet)}</button>
      <div class="card hero cool"><span class="tag">Grade ${t.grade}</span><h1 style="margin-top:8px">${t.icon} ${esc(t.title)}</h1><p>${esc(t.blurb)}</p>
      ${m && m.done ? `<p class="small">✅ Cleared · best exam score ${m.best}/${m.of}</p>` : ''}</div>
      <button class="btn gold" data-a="startMission" data-id="${tid}">${m && m.done ? '↻ Replay mission' : '▶ Start mission'}</button>
      <p class="dim small center">About 30 minutes: quiz → video → quiz → key cards → flashcards → exam questions</p>
      <div class="row"><button class="btn ghost" data-a="speed" data-id="${tid}">⚡ Speed round</button><button class="btn ghost" data-a="flashOnly" data-id="${tid}">🃏 Flashcards</button></div>
      <div class="row"><button class="btn ghost" data-a="cardsOnly" data-id="${tid}">📖 Key cards</button><button class="btn ghost" data-a="practice" data-id="${tid}">✏️ Practice</button></div>
      <p class="dim small center">Speed round best (your ghost): ${S.ghosts[tid] || 0}</p></div>`;
  };

  /* ---------- quiz engine ---------- */
  // UI.quiz = { title, qs, i, mode, input, picked, revealed, score, results:[], onDone, showMarks, sid }
  const startQuiz = (opts) => { UI.quiz = Object.assign({ i: 0, input: '', picked: null, revealed: false, score: 0, results: [] }, opts); UI.view = 'quiz'; render(); };
  const quizScreen = () => {
    const Q = UI.quiz; const q = Q.qs[Q.i]; const n = Q.qs.length;
    const head = `<div class="row"><button class="btn sm ghost" data-a="quitQuiz">✕</button><div class="grow"><div class="bar"><i style="width:${Math.round(100 * (Q.i + (Q.revealed ? 1 : 0)) / n)}%"></i></div></div><b>${Q.i + 1}/${n}</b></div>`;
    const marks = Q.showMarks && q.marks ? `<span class="marks">[${q.marks} mark${q.marks > 1 ? 's' : ''}]</span>` : '';
    let body = '';
    if (q.type === 'mc') {
      body = `<div class="opts">${q.options.map((o, k) => { let cls = '';
        if (Q.revealed) { if (o === q.answer) cls = 'right'; else if (o === Q.picked) cls = 'wrong'; }
        return `<button class="opt ${cls}" data-a="pick" data-k="${k}" ${Q.revealed ? 'disabled' : ''}><span class="k">${'ABCD'[k]}</span>${esc(o)}</button>`; }).join('')}</div>`;
    } else {
      const cls = Q.revealed ? (Q.lastOk ? 'right' : 'wrong') : '';
      body = `<div class="ansbox ${cls}" id="ansbox">${Q.input ? esc(Q.input) : '<span class="ph">Type your answer</span>'}</div>`;
      if (!Q.revealed) body += `<div class="pad">
        ${['7', '8', '9'].map(k => `<button data-a="key" data-k="${k}">${k}</button>`).join('')}<button class="del" data-a="key" data-k="del">⌫</button>
        ${['4', '5', '6'].map(k => `<button data-a="key" data-k="${k}">${k}</button>`).join('')}<button class="go" data-a="submit">Check</button>
        ${['1', '2', '3'].map(k => `<button data-a="key" data-k="${k}">${k}</button>`).join('')}
        <button data-a="key" data-k="-">−</button><button data-a="key" data-k="0">0</button><button data-a="key" data-k=".">.</button></div>`;
    }
    let verdict = '';
    if (Q.revealed) {
      const ok = Q.lastOk;
      verdict = `<div class="verdict ${ok ? 'ok' : 'no'} pop"><h3>${ok ? pick(['✅ Nailed it!', '✅ Correct!', '✅ Yes! That\'s it.', '✅ Spot on!']) : '❌ Not quite'}</h3>
        ${ok ? '' : `<p>Answer: <b>${esc(q.type === 'num' ? showNum(q.answer) : q.answer)}</b></p>`}
        <ol class="why">${q.explain.map((s, k) => `<li data-n="${k + 1}">${esc(s)}</li>`).join('')}</ol></div>
        <button class="btn ${ok ? 'green' : ''}" data-a="nextQ">${Q.i + 1 < n ? 'Next →' : 'Finish'}</button>`;
    }
    const swap = Q.swappable && !Q.revealed ? `<button class="btn sm ghost" data-a="swap">🔀 Swap it</button>` : '';
    return `<div class="stack">${head}
      <div class="row"><span class="tag">${esc(Q.title)}</span>${marks}<div class="grow"></div>${swap}<button class="speak" data-a="speakQ">🔊</button></div>
      ${Q.note && Q.i === 0 && !Q.revealed ? `<p class="dim small">${esc(Q.note)}</p>` : ''}<div class="qtext">${esc(q.q)}</div>${body}${verdict}</div>`;
  };
  const checkNum = (input, answer) => {
    const v = Number(String(input).replace(/−/g, '-').replace(/,/g, '').trim());
    return input !== '' && input !== '-' && Number.isFinite(v) && Math.abs(v - answer) < 1e-9;
  };
  const reveal = (ok) => {
    const Q = UI.quiz; const q = Q.qs[Q.i]; Q.revealed = true; Q.lastOk = ok; if (ok) Q.score++;
    Q.results.push({ ok, q }); record(q, ok); ok ? SFX.right() : SFX.wrong(); save(); render();
    if (!ok) { const el = document.querySelector('.qtext'); if (el) el.classList.add('shake'); }
  };
  const finishQuiz = () => {
    const Q = UI.quiz; const xp = Q.results.length * 2 + Q.score * 5; addXP(xp, Q.sid || 'maths'); save();
    const cb = Q.onDone; UI.quiz = null; cb && cb(Q.score, Q.results.length, xp);
  };

  /* ---------- summary screen ---------- */
  const summary = (o) => { UI.view = 'summary'; UI.summary = o; render(); if (o.big) { confetti(); SFX.win(); } else SFX.coin(); };
  const summaryScreen = () => { const o = UI.summary;
    return `<div class="stack center"><div class="big-emoji pop">${o.emoji || '🎉'}</div><h1>${esc(o.title)}</h1>${o.sub ? `<p class="dim">${esc(o.sub)}</p>` : ''}
      <div class="row">${(o.stats || []).map(s => `<div class="stat"><b>${s[0]}</b><span>${esc(s[1])}</span></div>`).join('')}</div>
      ${o.note ? `<div class="card"><p>${o.note}</p></div>` : ''}
      <button class="btn gold" data-a="${o.next || 'home'}" ${o.nextData || ''}>${esc(o.nextLabel || 'Continue')}</button>
      ${o.alt ? `<button class="btn ghost" data-a="${o.alt[0]}" ${o.alt[2] || ''}>${esc(o.alt[1])}</button>` : ''}</div>`; };

  /* ---------- daily drop ---------- */
  const startDaily = () => {
    const due = dueKeys().slice(0, 10).map(k => { const [tid, gid] = k.split(':'); return makeQ(tid, gid); }).filter(Boolean);
    let pool = doneTopicIds(); if (!pool.length) pool = [nextMission() && !nextMission().boss ? nextMission().t.id : 'pv'];
    const fill = buildSet(pool, 10 - due.length, [1, 2]);
    const qs = shuffle(due.concat(fill)).slice(0, 10);
    startQuiz({ title: 'Daily drop', qs, mode: 'daily', onDone: (score, n, xp) => {
      touchStreak(); S.daily = today();
      let coins = 10 + score * 3; let note = '';
      if (Math.random() < 0.25) { const bonus = ri(25, 75); coins += bonus; note = `🎁 <b>Bonus chest!</b> +${bonus} extra coins.`; }
      addCoins(coins); save();
      const nm = nextMission();
      summary({ emoji: '🔥', title: `${score}/${n} — streak ${S.streak}!`, sub: 'Daily drop done. Your streak is safe.', big: score >= 8,
        stats: [[`+${coins}`, 'coins'], [`+${xp}`, 'XP'], [`🔥 ${S.streak}`, 'day streak']], note,
        next: nm ? (nm.boss ? 'bossIntro' : 'topic') : 'home', nextData: nm ? (nm.boss ? `data-r="${nm.rid}"` : `data-id="${nm.t.id}"`) : '',
        nextLabel: nm ? (nm.boss ? 'Next: Boss fight →' : `Next: ${nm.t.title} →`) : 'Home', alt: ['home', 'Back to home'] });
    } });
  };

  /* ---------- review ---------- */
  const reviewScreen = () => { const due = dueKeys(); const total = Object.keys(S.deck).length;
    const strong = Object.values(S.deck).filter(c => c.box >= 3).length;
    return `<div class="stack"><h1>Review</h1><p class="dim">Questions come back just before you'd forget them.</p>
      <div class="row"><div class="stat"><b>${due.length}</b><span>due now</span></div><div class="stat"><b>${strong}</b><span>locked in</span></div><div class="stat"><b>${total}</b><span>question types</span></div></div>
      ${due.length ? `<button class="btn gold" data-a="startReview">▶ Review ${Math.min(10, due.length)} now</button>` : `<div class="card center"><p>✅ Nothing due right now.</p><p class="dim small">Clear a mission and its questions join your review.</p></div>`}
      ${doneTopicIds().length ? `<h3 style="margin-top:16px">Recap a topic</h3>${doneTopicIds().map(id => { const t = findTopic(id).t; return `<button class="card row" style="width:100%;text-align:left" data-a="recap" data-id="${id}"><span style="font-size:28px">${t.icon}</span><div class="grow"><b>${esc(t.title)}</b><div class="small dim">5 mixed questions with full explanations</div></div><span>›</span></button>`; }).join('')}` : ''}
    </div>`; };
  const startReview = () => { const qs = dueKeys().slice(0, 10).map(k => { const [tid, gid] = k.split(':'); return makeQ(tid, gid); }).filter(Boolean);
    if (!qs.length) return toast('Nothing due right now ✅');
    startQuiz({ title: 'Review', qs: shuffle(qs), mode: 'review', onDone: (score, n, xp) => { addCoins(score * 2); save();
      summary({ emoji: '🧠', title: `${score}/${n} reviewed`, sub: 'Wrong ones come back tomorrow. Right ones come back later.', stats: [[`+${score * 2}`, 'coins'], [`+${xp}`, 'XP']], next: 'tab', nextData: 'data-t="review"', nextLabel: 'Done' }); } }); };

  /* ---------- missions ---------- */
  const STEPS = ['warm', 'video', 'check', 'cards', 'flash', 'exam'];
  const STEP_NAMES = { warm: 'Warm-up', video: 'Video', check: 'Check quiz', cards: 'Key cards', flash: 'Flashcards', exam: 'Exam questions' };
  const startMission = (tid) => { UI.mission = { tid, step: 0, warm: 0, exam: 0, examOf: 0 }; runStep(); };
  const missionBar = () => { const M = UI.mission; return `<div class="row"><button class="btn sm ghost" data-a="quitMission">✕</button><div class="steps grow">${STEPS.map((s, i) => `<i class="${i < M.step ? 'done' : i === M.step ? 'now' : ''}"></i>`).join('')}</div></div>`; };
  const runStep = () => {
    const M = UI.mission; const ft = findTopic(M.tid); const t = ft.t; const step = STEPS[M.step];
    const title = `${t.title} · ${STEP_NAMES[step]}`;
    if (step === 'warm') startQuiz({ title, note: 'No pressure — just have a go. It shows what you already know.', qs: buildSet([t.id], 3, [1]), sid: ft.sid, mission: true, onDone: (s) => { M.warm = s; missionNext(); } });
    else if (step === 'check') startQuiz({ title, qs: buildSet([t.id], 3, [1, 2]), sid: ft.sid, mission: true, swappable: true, onDone: () => missionNext() });
    else if (step === 'exam') startQuiz({ title, qs: buildLadder(t.id, [1, 2, 2, 3, 3, 3]), sid: ft.sid, mission: true, showMarks: true, onDone: (s, n) => { M.exam = s; M.examOf = n; missionNext(); } });
    else if (step === 'video') { UI.view = 'video'; render(); }
    else if (step === 'cards') { UI.cards = { tid: t.id, i: 0, mission: true }; UI.view = 'cards'; render(); }
    else if (step === 'flash') { startFlash(t.id, true); }
  };
  const missionNext = () => { const M = UI.mission; M.step++; if (M.step >= STEPS.length) return missionDone(); runStep(); };
  const missionDone = () => {
    const M = UI.mission; const ft = findTopic(M.tid); const first = !topicDone(M.tid);
    const prev = S.missions[M.tid] || {}; S.missions[M.tid] = { done: true, best: Math.max(prev.best || 0, M.exam), of: M.examOf, date: today() };
    const coins = (first ? 60 : 20) + M.exam * 5; const xp = first ? 120 : 40; addCoins(coins); addXP(xp, ft.sid); S.stats.missions++;
    // mission questions join the review deck soon
    for (const g of ft.t.gens) { const k = M.tid + ':' + g.id; if (!S.deck[k]) S.deck[k] = { box: 1, r: 0, w: 0, due: addDays(today(), 1) }; }
    touchStreak(); save(); UI.mission = null;
    const nm = nextMission();
    summary({ emoji: '🏁', title: 'Mission cleared!', sub: `${ft.t.title} · exam questions ${M.exam}/${M.examOf}`, big: true,
      stats: [[`+${coins}`, 'coins'], [`+${xp}`, 'bonus XP'], [`${pathStats(ft.sid).pct}%`, 'Maths path']],
      note: 'Take a 5-minute break before the next one. Your brain locks things in while you rest.',
      next: 'breakRoom', nextLabel: '🎮 Take a break',
      alt: nm ? [nm.boss ? 'bossIntro' : 'topic', nm.boss ? 'Next: Boss fight' : `Next: ${nm.t.title}`, nm.boss ? `data-r="${nm.rid}"` : `data-id="${nm.t.id}"`] : ['home', 'Home'] });
  };
  const videoScreen = () => {
    const M = UI.mission; const t = findTopic(M.tid).t; const v = t.video;
    const skipHint = M.warm === 3 ? `<div class="card"><p>⭐ You got all 3 warm-up questions right. You can skip the video if you like.</p></div>` : '';
    const player = navigator.onLine
      ? `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${v.id}?rel=0&modestbranding=1&playsinline=1" title="${esc(v.title)}" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen></iframe></div><p class="dim small">Video by ${esc(v.by)}</p>`
      : `<div class="card center"><p>📴 You're offline, so the video is skipped.</p><p class="dim small">Everything else works.</p></div>`;
    return `<div class="stack">${missionBar()}<span class="tag">${esc(t.title)} · Video</span><h2>Watch: ${esc(v.title)}</h2>${skipHint}${player}
      <button class="btn green" data-a="missionNext">I've watched it →</button><button class="btn ghost" data-a="missionNext">Skip</button></div>`;
  };
  const cardsScreen = () => {
    const C = UI.cards; const t = findTopic(C.tid).t; const c = t.cards[C.i]; const last = C.i === t.cards.length - 1;
    return `<div class="stack">${C.mission ? missionBar() : `<button class="btn sm ghost" data-a="topic" data-id="${t.id}">← Back</button>`}
      <div class="row"><span class="tag">${esc(t.title)} · Key card ${C.i + 1}/${t.cards.length}</span><div class="grow"></div><button class="speak" data-a="speakCard">🔊</button></div>
      <div class="card keycard pop"><h2>${esc(c.title)}</h2>${c.lines.map(l => `<div class="line">${esc(l)}</div>`).join('')}</div>
      <div class="row">${C.i > 0 ? `<button class="btn ghost" data-a="cardPrev">←</button>` : ''}<button class="btn ${last ? 'green' : ''}" data-a="cardNext">${last ? (C.mission ? 'Got it → Flashcards' : 'Done') : 'Next →'}</button></div></div>`;
  };

  /* ---------- flashcards ---------- */
  const startFlash = (tid, mission) => { const t = findTopic(tid).t; UI.flash = { tid, queue: shuffle(t.flash.map((_, i) => i)), on: false, got: 0, total: t.flash.length, mission }; UI.view = 'flash'; render(); };
  const flashScreen = () => {
    const F = UI.flash; const t = findTopic(F.tid).t; const c = t.flash[F.queue[0]];
    return `<div class="stack">${F.mission ? missionBar() : `<button class="btn sm ghost" data-a="topic" data-id="${t.id}">← Back</button>`}
      <div class="row"><span class="tag">Flashcards ${F.got}/${F.total}</span><div class="grow"></div>${F.mission ? `<button class="btn sm ghost" data-a="swapFlash">🔀 Swap it</button>` : ''}<button class="speak" data-a="speakFlash">🔊</button></div>
      <div class="bar green"><i style="width:${Math.round(100 * F.got / F.total)}%"></i></div>
      <button class="flip ${F.on ? 'on' : ''}" data-a="flip" style="width:100%"><div class="in"><div class="face front">${esc(c.f)}</div><div class="face back">${esc(c.b)}</div></div></button>
      <p class="dim small center">${F.on ? 'Did you know it?' : 'Say the answer in your head, then tap to flip'}</p>
      ${F.on ? `<div class="row"><button class="btn pink" data-a="flashAgain">↺ Again</button><button class="btn green" data-a="flashGot">✓ Got it</button></div>` : ''}</div>`;
  };

  /* ---------- speed round (beat your ghost) ---------- */
  const startSpeed = (tid, mission) => {
    UI.speed = { tid, end: Date.now() + 60000, score: 0, q: buildSet([tid], 1, [1, 2])[0], input: '', mission, flash: '' };
    UI.view = 'speed'; render(); clearInterval(tickHandle); tickHandle = setInterval(tick, 250);
  };
  const speedScreen = () => {
    const P = UI.speed; const q = P.q; const t = findTopic(P.tid).t; const ghost = S.ghosts[P.tid] || 0;
    let body = q.type === 'mc'
      ? `<div class="opts">${q.options.map((o, k) => `<button class="opt" data-a="spPick" data-k="${k}"><span class="k">${'ABCD'[k]}</span>${esc(o)}</button>`).join('')}</div>`
      : `<div class="ansbox">${P.input ? esc(P.input) : '<span class="ph">Type your answer</span>'}</div><div class="pad">
        ${['7', '8', '9'].map(k => `<button data-a="spKey" data-k="${k}">${k}</button>`).join('')}<button class="del" data-a="spKey" data-k="del">⌫</button>
        ${['4', '5', '6'].map(k => `<button data-a="spKey" data-k="${k}">${k}</button>`).join('')}<button class="go" data-a="spGo">Go</button>
        ${['1', '2', '3'].map(k => `<button data-a="spKey" data-k="${k}">${k}</button>`).join('')}
        <button data-a="spKey" data-k="-">−</button><button data-a="spKey" data-k="0">0</button><button data-a="spKey" data-k=".">.</button></div>`;
    return `<div class="stack">${P.mission ? missionBar() : `<button class="btn sm ghost" data-a="quitSpeed">✕ Stop</button>`}<div class="row"><span class="tag" style="background:#7c3aed">⚡ Speed round · ${esc(t.title)}</span><div class="grow"></div><b id="spT" style="font-size:22px">60</b></div>
      <div class="row"><div class="stat"><b id="spS">${P.score}</b><span>you</span></div><div class="stat"><b>${ghost}</b><span>👻 ghost</span></div></div>
      <div class="qtext ${P.flash}">${esc(q.q)}</div>${body}</div>`;
  };
  const speedAnswer = (ok) => { const P = UI.speed; record(P.q, ok); if (ok) { P.score++; SFX.right(); P.flash = 'pop'; } else { SFX.wrong(); P.flash = 'shake'; toast(`Answer: ${P.q.type === 'num' ? showNum(P.q.answer) : P.q.answer}`); }
    P.q = buildSet([P.tid], 1, [1, 2])[0]; P.input = ''; render(); };
  const speedEnd = () => {
    const P = UI.speed; UI.speed = null; clearInterval(tickHandle); tickHandle = S.timer ? setInterval(tick, 1000) : null;
    const ghost = S.ghosts[P.tid] || 0; const beat = P.score > ghost; if (beat) S.ghosts[P.tid] = P.score;
    const coins = P.score * 2 + (beat ? 20 : 0); const xp = P.score * 4 + 10; addCoins(coins); addXP(xp, findTopic(P.tid).sid); save();
    if (P.mission) { toast(beat ? `👻 New best: ${P.score}!` : `Speed round: ${P.score}`); return missionNext(); }
    summary({ emoji: beat ? '👻' : '⚡', title: beat ? `New best: ${P.score}!` : `${P.score} correct`, sub: beat ? 'You beat your ghost.' : `Your ghost scored ${ghost}. So close — go again?`, big: beat,
      stats: [[`+${coins}`, 'coins'], [`+${xp}`, 'XP']], next: 'speed', nextData: `data-id="${P.tid}"`, nextLabel: '↻ Go again', alt: ['topic', 'Back to topic', `data-id="${P.tid}"`] });
  };

  /* ---------- boss fight ---------- */
  const bossIntroScreen = (rid) => { const r = world('maths').regions.find(x => x.id === rid);
    return `<div class="stack center"><div class="big-emoji pop" style="font-size:90px">👾</div><h1>${esc(r.name)} Boss</h1>
      <p class="dim">10 exam-style questions from every topic in this region.</p><div class="card"><p>Each right answer hits the boss.</p><p><b>7 hits</b> wins. Win to clear the region and earn a big reward.</p></div>
      <button class="btn pink" data-a="startBoss" data-r="${rid}">⚔️ Fight</button><button class="btn ghost" data-a="world" data-s="maths">Not yet</button></div>`; };
  const startBoss = (rid) => { const r = world('maths').regions.find(x => x.id === rid);
    const qs = buildSet(r.topics.map(t => t.id), 10, [2, 3]);
    startQuiz({ title: 'Boss fight', qs, mode: 'boss', showMarks: true, sid: 'maths', boss: rid, onDone: (score) => {
      const win = score >= 7; const coins = win ? 200 : score * 5; addCoins(coins);
      if (win) { const first = !S.bosses[rid]; S.bosses[rid] = true; if (first) addXP(250, 'maths'); }
      save();
      summary(win ? { emoji: '🏆', title: 'Boss defeated!', sub: `${score}/10 hits. Region cleared.`, big: true, stats: [[`+${coins}`, 'coins'], ['+250', 'XP']], next: 'world', nextData: 'data-s="maths"', nextLabel: 'Back to the map' }
        : { emoji: '💥', title: `${score}/10 — so close`, sub: 'You need 7 hits. Every attempt makes you stronger.', stats: [[`+${coins}`, 'coins']], next: 'startBoss', nextData: `data-r="${rid}"`, nextLabel: '⚔️ Rematch', alt: ['world', 'Train first', 'data-s="maths"'] });
    } }); };

  /* ---------- locker + season ---------- */
  const lockerScreen = () => {
    const slots = [['suit', 'Suits'], ['hat', 'Hats'], ['trail', 'Auras'], ['bg', 'Backdrops']];
    const list = ITEMS.filter(i => i.slot === UI.lockerTab).map(i => { const own = S.owned.includes(i.id), eq = S.eq[i.slot] === i.id;
      const sw = i.slot === 'suit' ? `<svg width="34" height="34"><defs><linearGradient id="gal2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#312e81"/><stop offset=".5" stop-color="#7c3aed"/><stop offset="1" stop-color="#db2777"/></linearGradient></defs><circle cx="17" cy="17" r="15" fill="${i.col === 'url(#gal)' ? 'url(#gal2)' : i.col}"/></svg>` : i.ico;
      const label = eq ? '✓ Wearing' : own ? 'Equip' : i.season ? `Season tier ${i.season}` : `🪙 ${i.price}`;
      const cant = !own && (i.season || S.coins < i.price);
      return `<button class="item ${eq ? 'eq' : ''} ${cant ? 'cant' : ''}" data-a="itemTap" data-id="${i.id}"><div class="sw">${sw}</div><div>${esc(i.name)}</div><div class="small dim">${label}</div></button>`; }).join('');
    const bg = item(S.eq.bg) || ITEMS.find(i => i.id === 'bg-space');
    return `<div class="stack"><h1>Locker</h1><div class="avatar-stage" style="background:${bg.grad}">${avatar(200)}</div>
      <div class="row"><div class="grow"><b>${esc(S.name)}</b><div class="small dim">🪙 ${S.coins} coins to spend</div></div><button class="btn sm ghost" data-a="tab" data-t="season">🎟️ Season</button></div>
      <div class="tabs">${slots.map(s => `<button class="${UI.lockerTab === s[0] ? 'on' : ''}" data-a="lockerTab" data-s="${s[0]}">${s[1]}</button>`).join('')}</div>
      <div class="items">${list}</div><p class="dim small center">Earn coins from the daily drop, missions, speed rounds and bosses.</p></div>`;
  };
  const seasonScreen = () => {
    const tier = tierOf(S.xp), inTier = S.xp - tier * XP_PER_TIER;
    const tiers = []; for (let n = 1; n <= MAX_TIER; n++) { const r = tierReward(n); const it = r.item && item(r.item);
      tiers.push(`<div class="tier ${n <= tier ? 'got' : ''} ${n === tier + 1 ? 'now' : ''}" ${n === tier + 1 ? 'id="tnow"' : ''}><div class="n">TIER ${n}</div><div class="r">${it ? (it.ico || '🎽') : '🪙'}</div><div class="t">${it ? esc(it.name) : r.coins + ' coins'}</div>${n <= tier ? '<div class="small">✓</div>' : ''}</div>`); }
    const rk = rankOf(S.sxp.maths || 0);
    return `<div class="stack"><button class="btn sm ghost" data-a="tab" data-t="home">← Home</button>
      <div class="card hero"><span class="tag">Season 1 · ends at exams</span><h1 style="margin-top:8px">Tier ${tier} / ${MAX_TIER}</h1><p>${XP_PER_TIER - inTier} XP to tier ${Math.min(MAX_TIER, tier + 1)}</p><div class="bar gold"><i style="width:${Math.round(100 * inTier / XP_PER_TIER)}%"></i></div></div>
      <div class="track">${tiers.join('')}</div>
      <div class="card"><h3>How to earn XP</h3><p class="small">✏️ Every question you try: +2 · ✅ Every right answer: +5 more<br>🏁 Mission cleared: +120 · 👾 Boss beaten: +250 · ⚡ Speed rounds too</p></div>
      <div class="card"><h3>Ranks</h3><p class="small">${RANKS.map(r => `${r[2]} ${r[0]}${r[1] ? ` (${r[1]} XP)` : ''}`).join(' → ')}</p><p>Maths: <b>${rk[2]} ${rk[0]}</b> · ${S.sxp.maths || 0} XP</p></div></div>`;
  };

  /* ---------- focus timer + break room ---------- */
  const startTimer = () => { S.timer = { end: Date.now() + 25 * 60000 }; save(); toast('⏱ Focus timer on: 25 minutes. Phone face down!'); clearInterval(tickHandle); tickHandle = setInterval(tick, 1000); render(); };
  const tick = () => {
    if (UI.speed) { const left = Math.max(0, Math.ceil((UI.speed.end - Date.now()) / 1000)); const el = document.getElementById('spT'); if (el) el.textContent = left; if (left <= 0) speedEnd(); }
    if (UI.brk && UI.brk.end) { const left = Math.max(0, Math.ceil((UI.brk.end - Date.now()) / 1000)); const el = document.getElementById('brkT'); if (el) el.textContent = `${Math.floor(left / 60)}:${pad2(left % 60)}`; if (left <= 0 && !UI.brk.over) { UI.brk.over = true; render(); toast('Break over — back to it! 💪'); } }
    if (UI.game) { const left = Math.max(0, Math.ceil((UI.game.end - Date.now()) / 1000)); const el = document.getElementById('gT'); if (el) el.textContent = left; if (left <= 0) gameEnd(); }
    if (S.timer) { const left = Math.max(0, Math.ceil((S.timer.end - Date.now()) / 1000)); const el = document.getElementById('tmr'); if (el) el.textContent = `${Math.floor(left / 60)}:${pad2(left % 60)}`;
      if (left <= 0) { S.timer = null; save(); SFX.win(); toast('⏱ 25 minutes done! Time for a break.'); addXP(30, 'maths'); openBreak(); } }
  };
  const openBreak = () => { UI.brk = { end: Date.now() + 5 * 60000, over: false, mode: null }; UI.view = 'break'; clearInterval(tickHandle); tickHandle = setInterval(tick, 250); render(); };
  const breakScreen = () => { const B = UI.brk;
    if (B.over) return `<div class="stack center"><div class="big-emoji">💪</div><h1>Break over</h1><p class="dim">Your brain's had a rest. Let's go again.</p><button class="btn gold" data-a="home">Back to it →</button><button class="btn ghost" data-a="startTimer">⏱ Start another 25 min</button></div>`;
    let inner = '';
    if (B.mode === 'breathe') inner = `<div class="card center"><div class="breath" id="breath"></div><h2 id="bTxt">Breathe in…</h2><p class="dim small">In for 4 · hold for 4 · out for 4 · hold for 4</p><button class="btn ghost" data-a="brkMenu">Done</button></div>`;
    else if (B.mode === 'game') inner = gameHtml();
    else inner = `<div class="card"><h3>🫁 Box breathing</h3><p class="dim small">1 minute. Calms you down and resets focus.</p><button class="btn" data-a="breathe">Start</button></div>
      <div class="card"><h3>⭐ Star catcher</h3><p class="dim small">30 seconds. Tap the stars, dodge the bombs.</p><button class="btn pink" data-a="game">Play</button></div>
      <div class="card"><h3>🚶 Move</h3><p class="dim small">Stand up, stretch, drink some water. Your brain needs it.</p></div>`;
    return `<div class="stack"><div class="row"><h1 class="grow">Break room</h1><span class="pill cyan" id="brkT">5:00</span></div><p class="dim">5 minutes. Then you're back in.</p>${inner}<button class="btn ghost sm" data-a="endBreak">End break early</button></div>`; };
  let breathTimer = null;
  const runBreath = () => { clearTimeout(breathTimer); let phase = 0, cycles = 0; const words = ['Breathe in…', 'Hold…', 'Breathe out…', 'Hold…'];
    const step = () => { const b = document.getElementById('breath'), t = document.getElementById('bTxt'); if (!b || !t) return;
      t.textContent = words[phase]; if (phase === 0) b.classList.add('in'); if (phase === 2) b.classList.remove('in');
      phase = (phase + 1) % 4; if (phase === 0) cycles++; if (cycles < 4) breathTimer = setTimeout(step, 4000); else t.textContent = 'Nice. Feel calmer?'; };
    setTimeout(step, 50); };
  // Star catcher mini-game
  const gameHtml = () => `<div class="row"><span class="pill gold">⭐ <span id="gS">0</span></span><div class="grow"></div><span class="pill">⏱ <span id="gT">30</span></span></div><div class="game" id="game"></div>`;
  let spawnHandle = null;
  const startGame = () => { UI.game = { end: Date.now() + 30000, score: 0 }; clearInterval(spawnHandle);
    const spawn = () => { const g = document.getElementById('game'); if (!g || !UI.game) return; const bomb = Math.random() < 0.22;
      const d = document.createElement('button'); d.className = 'target'; d.textContent = bomb ? '💣' : pick(['⭐', '🌟', '💫']); d.dataset.a = bomb ? 'bomb' : 'star';
      d.style.left = ri(4, Math.max(5, g.clientWidth - 64)) + 'px'; d.style.top = ri(4, g.clientHeight - 64) + 'px'; g.appendChild(d); setTimeout(() => d.remove(), bomb ? 1500 : 1100); };
    spawnHandle = setInterval(spawn, 450); };
  const gameEnd = () => { clearInterval(spawnHandle); const sc = UI.game.score; UI.game = null; const best = S.ghosts._stars || 0; if (sc > best) S.ghosts._stars = sc; save();
    toast(sc > best ? `⭐ New best: ${sc}!` : `⭐ ${sc} stars (best ${best})`); UI.brk.mode = null; render(); };

  /* ---------- more / settings ---------- */
  const moreScreen = () => {
    const acc = S.stats.answered ? Math.round(100 * S.stats.correct / S.stats.answered) : 0;
    const iOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    return `<div class="stack"><h1>More</h1>
      <div class="row"><div class="stat"><b>${S.stats.answered}</b><span>questions</span></div><div class="stat"><b>${acc}%</b><span>correct</span></div><div class="stat"><b>${S.bestStreak}</b><span>best streak</span></div></div>
      <div class="card"><h3>Your name</h3><div class="row"><input type="text" id="nm" maxlength="16" value="${esc(S.name)}"><button class="btn sm" data-a="saveName">Save</button></div></div>
      <div class="card row"><div class="grow"><h3>Sound effects</h3></div><button class="btn sm ghost" data-a="toggleSound">${S.settings.sound ? '🔊 On' : '🔇 Off'}</button></div>
      ${standalone ? '' : `<div class="card"><h3>📲 Install the app</h3>${iOS ? '<p class="small">In Safari: tap <b>Share</b> (square with arrow) → <b>Add to Home Screen</b>.</p>' : '<p class="small">In Chrome or Edge: click the <b>install</b> icon in the address bar, or menu → <b>Install</b>.</p>'}<p class="small dim">Once installed it works with no internet.</p></div>`}
      <div class="card"><h3>🔁 Move my progress</h3><p class="small dim">Copy your code on one device, paste it on another.</p>
        <button class="btn ghost" data-a="exportCode">Copy my progress code</button><div class="spacer"></div>
        <textarea id="imp" rows="3" placeholder="Paste a progress code here"></textarea><div class="spacer"></div><button class="btn ghost" data-a="importCode">Load progress code</button></div>
      <div class="card"><h3>Coming to your universe</h3><p class="small dim">Combined Science, English Language, English Literature, Computer Science, History, RS and French planets are being built.</p></div>
      <div class="card"><h3>🔒 Parent controls</h3>${UI.parent ? `<p class="small dim">Unlocked. These are only for you.</p>
        <button class="btn danger" data-a="resetAsk">Reset everything to the start</button><div class="spacer"></div>
        <button class="btn ghost" data-a="testUnlock">${S.testUnlock ? '✓ Test mode on — turn off' : 'Test mode: unlock every mission'}</button><div class="spacer"></div>
        <button class="btn ghost" data-a="testCoins">Test: +500 coins</button><div class="spacer"></div>
        <button class="btn ghost" data-a="replayIntro">Watch the intro again</button><div class="spacer"></div>
        <button class="btn ghost sm" data-a="parentLock">Lock</button>` : `<p class="small dim">Enter the parent password.</p>
        <div class="lockbox"><input type="password" id="ppw" autocomplete="off" placeholder="Password"><button class="btn sm" data-a="parentUnlock">Unlock</button></div>`}</div>
      <p class="dim small center">Mario's Universe · v1 · Videos by Corbettmaths on YouTube</p></div>`;
  };

  /* ================= render ================= */
  const render = () => {
    let html = '';
    const v = UI.view;
    const focus = ['quiz', 'video', 'cards', 'flash', 'speed', 'summary', 'break'].includes(v);
    if (v === 'quiz') html = quizScreen();
    else if (v === 'summary') html = summaryScreen();
    else if (v === 'video') html = videoScreen();
    else if (v === 'cards') html = cardsScreen();
    else if (v === 'flash') html = flashScreen();
    else if (v === 'speed') html = speedScreen();
    else if (v === 'break') html = breakScreen();
    else if (v === 'world') html = worldScreen(UI.world);
    else if (v === 'topic') html = topicScreen(UI.topic);
    else if (v === 'bossIntro') html = bossIntroScreen(UI.region);
    else if (UI.tab === 'map') html = mapScreen();
    else if (UI.tab === 'review') html = reviewScreen();
    else if (UI.tab === 'locker') html = lockerScreen();
    else if (UI.tab === 'season') html = seasonScreen();
    else if (UI.tab === 'more') html = moreScreen();
    else html = homeScreen();
    $app.className = focus ? 'focus' : '';
    if (window.MU_FX) window.MU_FX.setBackground(!focus || v === 'summary');
    $app.innerHTML = topbar() + html + (focus ? '' : nav());
    if (S.timer) tick();
    if (UI.tab === 'season' && !v) { const el = document.getElementById('tnow'); if (el) el.scrollIntoView({ inline: 'center', block: 'nearest' }); }
  };
  const go = (tab) => { UI.tab = tab; UI.view = null; window.scrollTo(0, 0); render(); };

  /* ================= actions ================= */
  let resetArmed = false;
  // Parent password is checked against a SHA-256 fingerprint, so the password itself isn't stored in the app.
  const PARENT_HASH = '287939acd584f44a4a6aec3ea38dd2deb5b1afa83af803f379843dc0a0dfc7ad';
  const sha256 = async (t) => { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)); return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join(''); };
  const A = {
    tab: (d) => go(d.t), home: () => go('home'),
    world: (d) => { UI.view = 'world'; UI.world = d.s || 'maths'; window.scrollTo(0, 0); render(); },
    soonPlanet: (d) => { const s = subj(d.s); const m = document.createElement('div'); m.className = 'modal'; m.dataset.a = 'closeModal';
      m.innerHTML = `<div class="sheet" data-a="noop"><div class="row"><div style="width:86px">${planet3d(s, true)}</div><div class="grow"><span class="tag">${esc(s.board)}</span><h2 style="margin-top:6px">${esc(s.planet)}</h2><p class="dim">${esc(s.name)}</p></div></div>
        <p style="margin-top:14px"><b>🛠️ This world is being built.</b> Here's what will be on it:</p><div class="soonlist">${(PREVIEW[s.id] || []).map(x => `<span>${esc(x)}</span>`).join('')}</div>
        <div class="spacer"></div><button class="btn ghost" data-a="closeModal">Got it</button></div>`;
      document.body.appendChild(m); },
    closeModal: () => { document.querySelectorAll('.modal').forEach(m => m.remove()); },
    noop: () => { },
    topic: (d) => { UI.view = 'topic'; UI.topic = d.id; window.scrollTo(0, 0); render(); },
    lockedTopic: () => toast('🔒 Clear the mission before this one first'),
    lockedBoss: () => toast('🔒 Clear every topic in this region to face the boss'),
    startDaily, startReview,
    recap: (d) => startQuiz({ title: 'Recap', qs: buildSet([d.id], 5, [1, 2, 3]), sid: findTopic(d.id).sid, onDone: (s, n, xp) => { addCoins(s * 2); save(); summary({ emoji: '🧠', title: `${s}/${n}`, sub: 'Recap done.', stats: [[`+${s * 2}`, 'coins'], [`+${xp}`, 'XP']], next: 'tab', nextData: 'data-t="review"', nextLabel: 'Done' }); } }),
    practice: (d) => startQuiz({ title: 'Practice', qs: buildLadder(d.id, [1, 2, 2, 3, 3, 3, 3, 3]), sid: findTopic(d.id).sid, showMarks: true, onDone: (s, n, xp) => { addCoins(s * 2); save(); summary({ emoji: '✏️', title: `${s}/${n}`, sub: 'Practice done.', stats: [[`+${s * 2}`, 'coins'], [`+${xp}`, 'XP']], next: 'practice', nextData: `data-id="${d.id}"`, nextLabel: '↻ More questions', alt: ['topic', 'Back to topic', `data-id="${d.id}"`] }); } }),
    startMission: (d) => startMission(d.id),
    missionNext: () => missionNext(),
    quitMission: () => { if (UI.speed) { UI.speed = null; clearInterval(tickHandle); tickHandle = S.timer ? setInterval(tick, 1000) : null; }
      UI.mission = null; UI.quiz = null; UI.flash = null; UI.cards = null; UI.view = null; save(); render(); },
    quitSpeed: () => { UI.speed = null; clearInterval(tickHandle); tickHandle = S.timer ? setInterval(tick, 1000) : null; UI.view = 'topic'; render(); },
    // quiz
    pick: (d) => { const Q = UI.quiz; if (Q.revealed) return; const q = Q.qs[Q.i]; Q.picked = q.options[+d.k]; reveal(Q.picked === q.answer); },
    key: (d) => { const Q = UI.quiz; if (!Q || Q.revealed) return; SFX.tap();
      if (d.k === 'del') Q.input = Q.input.slice(0, -1);
      else if (d.k === '-') Q.input = Q.input.startsWith('−') ? Q.input.slice(1) : '−' + Q.input;
      else if (d.k === '.') { if (!Q.input.includes('.')) Q.input += (Q.input === '' || Q.input === '−' ? '0.' : '.'); }
      else if (Q.input.replace(/[−.]/g, '').length < 10) Q.input += d.k;
      const box = document.getElementById('ansbox'); if (box) box.innerHTML = Q.input ? esc(Q.input) : '<span class="ph">Type your answer</span>'; },
    submit: () => { const Q = UI.quiz; if (!Q || Q.revealed) return; if (!Q.input) return toast('Type an answer first'); reveal(checkNum(Q.input, Q.qs[Q.i].answer)); },
    nextQ: () => { const Q = UI.quiz; if (Q.i + 1 >= Q.qs.length) return finishQuiz(); Q.i++; Q.input = ''; Q.picked = null; Q.revealed = false; render(); window.scrollTo(0, 0); },
    quitQuiz: () => { const Q = UI.quiz; UI.quiz = null; UI.mission = null; UI.view = null; if (Q && Q.results.length) { addXP(Q.results.length * 2, Q.sid || 'maths'); save(); } render(); },
    speakQ: () => { const Q = UI.quiz; const q = Q.qs[Q.i]; speak(q.q + (q.options ? '. Options: ' + q.options.join('. ') : '')); },
    swap: () => { const M = UI.mission; if (!M) return; const r = ri(0, 1); UI.quiz = null;
      if (r === 0) { toast('🔀 Swapped to a speed round'); startSpeed(M.tid, true); } else { toast('🔀 Swapped to flashcards'); startFlash(M.tid, true); } },
    swapFlash: () => { const M = UI.mission; if (!M) return; toast('🔀 Swapped to a speed round'); startSpeed(M.tid, true); },
    // cards
    cardNext: () => { const C = UI.cards; const t = findTopic(C.tid).t; if (C.i + 1 < t.cards.length) { C.i++; render(); } else if (C.mission) { UI.cards = null; missionNext(); } else { UI.cards = null; UI.view = 'topic'; render(); } },
    cardPrev: () => { UI.cards.i = Math.max(0, UI.cards.i - 1); render(); },
    cardsOnly: (d) => { UI.cards = { tid: d.id, i: 0 }; UI.view = 'cards'; render(); },
    speakCard: () => { const C = UI.cards; const c = findTopic(C.tid).t.cards[C.i]; speak(c.title + '. ' + c.lines.join('. ')); },
    // flash
    flashOnly: (d) => startFlash(d.id, false),
    flip: () => { UI.flash.on = !UI.flash.on; SFX.tap(); render(); },
    flashGot: () => { const F = UI.flash; F.queue.shift(); F.got++; F.on = false; SFX.right();
      if (!F.queue.length) { const m = F.mission; addXP(F.total * 2, findTopic(F.tid).sid); save(); UI.flash = null; if (m) return missionNext(); toast('🃏 All flashcards done!'); UI.view = 'topic'; return render(); } render(); },
    flashAgain: () => { const F = UI.flash; F.queue.push(F.queue.shift()); F.on = false; render(); },
    speakFlash: () => { const F = UI.flash; const c = findTopic(F.tid).t.flash[F.queue[0]]; speak(F.on ? c.b : c.f); },
    // speed
    speed: (d) => startSpeed(d.id, false),
    spKey: (d) => { const P = UI.speed; if (!P) return; SFX.tap();
      if (d.k === 'del') P.input = P.input.slice(0, -1); else if (d.k === '-') P.input = P.input.startsWith('−') ? P.input.slice(1) : '−' + P.input;
      else if (d.k === '.') { if (!P.input.includes('.')) P.input += P.input === '' || P.input === '−' ? '0.' : '.'; } else P.input += d.k;
      const box = document.querySelector('.ansbox'); if (box) box.innerHTML = P.input ? esc(P.input) : '<span class="ph">Type your answer</span>'; },
    spGo: () => { const P = UI.speed; if (!P || !P.input) return; speedAnswer(checkNum(P.input, P.q.answer)); },
    spPick: (d) => { const P = UI.speed; if (!P) return; speedAnswer(P.q.options[+d.k] === P.q.answer); },
    // boss
    bossIntro: (d) => { UI.view = 'bossIntro'; UI.region = d.r; render(); },
    startBoss: (d) => startBoss(d.r),
    // locker
    lockerTab: (d) => { UI.lockerTab = d.s; render(); },
    itemTap: (d) => { const i = item(d.id);
      if (S.owned.includes(i.id)) { S.eq[i.slot] = i.id; save(); SFX.tap(); return render(); }
      if (i.season) return toast(`🎟️ Unlocks at season tier ${i.season}`);
      if (S.coins < i.price) return toast(`Need ${i.price - S.coins} more coins`);
      S.coins -= i.price; S.owned.push(i.id); S.eq[i.slot] = i.id; save(); SFX.coin(); confetti(20); toast(`Unlocked ${i.name}!`); render(); },
    // timer + break
    startTimer: () => { UI.view = null; UI.brk = null; startTimer(); },
    openTimer: () => { const left = Math.max(0, Math.ceil((S.timer.end - Date.now()) / 60000)); toast(`⏱ ${left} min of focus left. You've got this.`); },
    breakRoom: () => openBreak(),
    brkMenu: () => { clearTimeout(breathTimer); UI.brk.mode = null; render(); },
    breathe: () => { UI.brk.mode = 'breathe'; render(); runBreath(); },
    game: () => { UI.brk.mode = 'game'; render(); startGame(); },
    star: (d, el) => { if (!UI.game) return; UI.game.score++; SFX.coin(); el.remove(); const s = document.getElementById('gS'); if (s) s.textContent = UI.game.score; },
    bomb: (d, el) => { if (!UI.game) return; UI.game.score = Math.max(0, UI.game.score - 3); SFX.wrong(); el.remove(); const s = document.getElementById('gS'); if (s) s.textContent = UI.game.score; },
    endBreak: () => { clearTimeout(breathTimer); clearInterval(spawnHandle); UI.game = null; UI.brk = null; clearInterval(tickHandle); tickHandle = S.timer ? setInterval(tick, 1000) : null; go('home'); },
    // settings
    saveName: () => { const v = (document.getElementById('nm').value || '').trim(); if (!v) return; S.name = v.slice(0, 16); save(); toast('Saved'); render(); },
    toggleSound: () => { S.settings.sound = !S.settings.sound; save(); render(); },
    exportCode: async () => { const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
      try { await navigator.clipboard.writeText(code); toast('📋 Code copied — paste it on your other device'); }
      catch (e) { const ta = document.getElementById('imp'); ta.value = code; ta.select(); toast('Copy the code from the box'); } },
    importCode: () => { const raw = (document.getElementById('imp').value || '').trim(); if (!raw) return toast('Paste a code first');
      try { const o = JSON.parse(decodeURIComponent(escape(atob(raw)))); if (!o || o.v !== 1) throw 0; S = Object.assign(fresh(), o); save(); toast('✅ Progress loaded'); go('home'); }
      catch (e) { toast('That code didn\'t work — copy it again'); } },
    resetAsk: () => { if (!UI.parent) return; if (!resetArmed) { resetArmed = true; toast('Tap reset again to confirm. This wipes all progress.'); setTimeout(() => resetArmed = false, 4000); return; }
      S = fresh(); save(); resetArmed = false; UI.parent = false; toast('Reset done — back to the start'); boot(); },
    parentUnlock: async () => { const v = (document.getElementById('ppw').value || '');
      if (await sha256(v) === PARENT_HASH) { UI.parent = true; toast('🔓 Parent controls unlocked'); render(); } else { toast('Wrong password'); SFX.wrong(); } },
    parentLock: () => { UI.parent = false; render(); },
    testUnlock: () => { if (!UI.parent) return; S.testUnlock = !S.testUnlock; save(); toast(S.testUnlock ? 'Test mode on: every mission is open' : 'Test mode off'); render(); },
    testCoins: () => { if (!UI.parent) return; S.coins += 500; save(); toast('+500 coins'); render(); },
    replayIntro: () => { window.MU_FX && window.MU_FX.playIntro({ name: S.name, returning: true, sub: 'Your GCSE adventure', onDone: () => { } }); }
  };

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-a]'); if (!el) return;
    const fn = A[el.dataset.a]; if (fn) { e.preventDefault(); fn(el.dataset, el); }
  });
  // Laptop keyboard support
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    const Q = UI.view === 'quiz' && UI.quiz, P = UI.view === 'speed' && UI.speed;
    const k = e.key;
    if (Q) { const q = Q.qs[Q.i];
      if (Q.revealed) { if (k === 'Enter' || k === ' ') { e.preventDefault(); A.nextQ(); } return; }
      if (q.type === 'mc') { const n = '1234abcd'.indexOf(k.toLowerCase()); if (n >= 0 && q.options[n % 4] !== undefined) A.pick({ k: n % 4 }); return; }
      if (/^[0-9]$/.test(k)) A.key({ k }); else if (k === '-') A.key({ k: '-' }); else if (k === '.') A.key({ k: '.' }); else if (k === 'Backspace') A.key({ k: 'del' }); else if (k === 'Enter') A.submit();
    } else if (P) { const q = P.q;
      if (q.type === 'mc') { const n = '1234'.indexOf(k); if (n >= 0) A.spPick({ k: n }); return; }
      if (/^[0-9]$/.test(k)) A.spKey({ k }); else if (k === '-') A.spKey({ k: '-' }); else if (k === '.') A.spKey({ k: '.' }); else if (k === 'Backspace') A.spKey({ k: 'del' }); else if (k === 'Enter') A.spGo();
    } else if (UI.view === 'flash') { if (k === ' ' || k === 'Enter') { e.preventDefault(); A.flip(); } }
  });
  window.addEventListener('online', render); window.addEventListener('offline', render);

  /* ================= start ================= */
  if (S.timer && S.timer.end < Date.now()) S.timer = null;
  if (S.timer) tickHandle = setInterval(tick, 1000);
  // Opens straight into the daily drop if it hasn't been done today
  const boot = () => { UI.view = null; UI.tab = 'home';
  if (!doneTopicIds().length) { UI.view = 'summary'; UI.summary = { emoji: '🚀', title: `Welcome to your universe, ${S.name}`, sub: 'Your first mission starts from the very basics. About 30 minutes, in small steps.',
    stats: [[`🪙 ${S.coins}`, 'coins'], ['T0', 'season tier'], ['8', 'planets']], next: 'startMission', nextData: 'data-id="pv"', nextLabel: '▶ Start mission 1: Place Value', alt: ['home', 'Look around first'] }; }
  else if (S.daily !== today()) { UI.view = 'summary'; UI.summary = { emoji: '🌌', title: `Welcome back, ${S.name}`, sub: S.streak ? `🔥 ${S.streak}-day streak. Keep it alive.` : 'Your daily drop is ready.',
    stats: [[`🪙 ${S.coins}`, 'coins'], [`🔥 ${S.streak}`, 'streak'], [`T${tierOf(S.xp)}`, 'season tier']], next: 'startDaily', nextLabel: '▶ Start daily drop (5 min)', alt: ['home', 'Later'] }; }
  render(); };
  const returning = S.stats.answered > 0;
  if (window.MU_FX && !sessionStorage.getItem('mu-intro')) {
    try { sessionStorage.setItem('mu-intro', '1'); } catch (e) { }
    $app.innerHTML = '';
    window.MU_FX.playIntro({ name: S.name, returning, sub: returning ? (S.streak ? `🔥 ${S.streak}-day streak` : 'Ready when you are') : 'Your GCSE adventure starts here', onDone: boot });
  } else boot();

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').then(reg => {
      reg.addEventListener('updatefound', () => { const nw = reg.installing; nw && nw.addEventListener('statechange', () => { if (nw.state === 'installed' && navigator.serviceWorker.controller) toast('✨ New update downloaded — it\'ll be ready next time you open the app'); }); });
    }).catch(() => { });
  }
  window.__MU = { S: () => S, UI, A, render }; // for testing
})();
