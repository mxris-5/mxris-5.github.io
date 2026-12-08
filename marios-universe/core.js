/* Mario's Universe — core: data, save, rewards, review deck, question engine. */
(() => {
  'use strict';
  const MU = window.MU = window.MU || {};
  const CONTENT = window.MU_CONTENT || {};
  MU.CONTENT = CONTENT;

  /* ---------- helpers ---------- */
  MU.esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  MU.shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  MU.pick = (a) => a[Math.floor(Math.random() * a.length)];
  MU.ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  MU.pad2 = (n) => String(n).padStart(2, '0');
  const dstr = (d) => `${d.getFullYear()}-${MU.pad2(d.getMonth() + 1)}-${MU.pad2(d.getDate())}`;
  MU.today = () => dstr(new Date());
  MU.addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); const dt = new Date(y, m - 1, d); dt.setDate(dt.getDate() + n); return dstr(dt); };
  MU.daysBetween = (a, b) => { const p = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); }; return Math.round((p(b) - p(a)) / 864e5); };
  MU.showNum = (n) => (n < 0 ? '−' : '') + Math.abs(n).toLocaleString('en-GB', { maximumFractionDigits: 6 });

  /* ---------- subjects ---------- */
  MU.SUBJECTS = [
    { id: 'maths', name: 'Maths', planet: 'Numeria', board: 'Edexcel · Higher', c1: '#ffc93c', c2: '#ff6a3d' },
    { id: 'science', name: 'Combined Science', planet: 'Atomos', board: 'Edexcel · Higher', c1: '#3ddc84', c2: '#0e7490' },
    { id: 'englang', name: 'English Language', planet: 'Wordspire', board: 'AQA', c1: '#f048c8', c2: '#7c3aed' },
    { id: 'englit', name: 'English Literature', planet: 'Quillhaven', board: 'AQA', c1: '#a78bfa', c2: '#db2777' },
    { id: 'cs', name: 'Computer Science', planet: 'Bytecore', board: 'OCR', c1: '#22d3ee', c2: '#2563eb' },
    { id: 'history', name: 'History', planet: 'Chronos', board: 'Edexcel', c1: '#f59e0b', c2: '#7f1d1d' },
    { id: 'rs', name: 'Religious Studies', planet: 'Sanctum', board: 'Edexcel', c1: '#fde68a', c2: '#d97706' },
    { id: 'french', name: 'French', planet: 'Lumière', board: 'AQA · Foundation', c1: '#60a5fa', c2: '#ef4444' }
  ];
  MU.PREVIEW = {
    science: ['Cells & control', 'Genetics', 'Health & disease', 'Ecosystems', 'Atomic structure', 'Bonding', 'Rates of reaction', 'Fuels & Earth', 'Forces & motion', 'Energy', 'Waves & EM spectrum', 'Electricity', 'Magnetism', 'Radioactivity', 'Required practicals (6-markers)', 'Equations to learn'],
    englang: ['Paper 1: Q1–Q5 game plans', 'Paper 2: Q1–Q5 game plans', 'Creative writing', 'Persuasive writing', 'Language techniques', 'Spelling & punctuation'],
    englit: ['Shakespeare play', '19th-century novel', 'Modern text', 'Poetry anthology', 'Unseen poetry', 'Quote vault', 'Themes & characters'],
    cs: ['Systems architecture', 'Memory & storage', 'Binary & hex', 'Networks', 'Cyber security', 'Systems software', 'Ethics & law', 'Algorithms', 'Python programming', 'Logic gates', 'Trace tables'],
    history: ['Medicine in Britain 1250–present', 'WW1: the Western Front', 'Henry VIII & his ministers', 'The Cold War 1941–91', 'Weimar & Nazi Germany', 'Dates & timelines', 'Answer templates'],
    rs: ['Christianity: beliefs', 'Christianity: practices', 'Sources of wisdom', 'Forms of expression', 'Islam: beliefs', 'Islam: practices', "St Mark's Gospel", 'Key quotes'],
    french: ['Vocab packs by theme', 'Tenses made simple', 'Listening practice', 'Reading practice', 'Speaking prep', 'Writing frames']
  };
  MU.subj = (id) => MU.SUBJECTS.find(s => s.id === id);
  MU.world = (id) => CONTENT[id];
  MU.allTopics = () => {
    const out = [];
    for (const s of MU.SUBJECTS) { const w = MU.world(s.id); if (!w) continue;
      for (const r of w.regions) r.topics.forEach((t, i) => { if (!t.soon) out.push({ sid: s.id, rid: r.id, idx: i, t }); }); }
    return out;
  };
  MU.findTopic = (tid) => MU.allTopics().find(x => x.t.id === tid);

  /* ---------- locker items (character parts) ---------- */
  MU.ITEMS = [
    { id: 'suit-obsidian', slot: 'suit', name: 'Obsidian', price: 0, col: '#23263a' },
    { id: 'suit-cobalt', slot: 'suit', name: 'Cobalt', price: 0, col: '#2c4fd8' },
    { id: 'suit-crimson', slot: 'suit', name: 'Crimson', price: 120, col: '#b3243a' },
    { id: 'suit-emerald', slot: 'suit', name: 'Emerald', price: 120, col: '#12865e' },
    { id: 'suit-ivory', slot: 'suit', name: 'Ivory', price: 180, col: '#d8d2c4' },
    { id: 'suit-violet', slot: 'suit', name: 'Royal Violet', price: 180, col: '#5a2fb8' },
    { id: 'suit-gold', slot: 'suit', name: 'Legend Gold', price: 600, col: '#c4952c' },
    { id: 'suit-nebula', slot: 'suit', name: 'Nebula', season: 10, col: '#3b1d7a', fx: 'nebula' },
    { id: 'trim-gold', slot: 'trim', name: 'Gold', price: 0, col: '#e7c36d' },
    { id: 'trim-cyan', slot: 'trim', name: 'Cyan', price: 80, col: '#5fe0ff' },
    { id: 'trim-magenta', slot: 'trim', name: 'Magenta', price: 80, col: '#ff4fd8' },
    { id: 'trim-ember', slot: 'trim', name: 'Ember', price: 80, col: '#ff7a2f' },
    { id: 'trim-lime', slot: 'trim', name: 'Lime', price: 80, col: '#a6f04a' },
    { id: 'trim-white', slot: 'trim', name: 'Starlight', price: 120, col: '#f4f6ff' },
    { id: 'helm-std', slot: 'helm', name: 'Standard', price: 0 },
    { id: 'helm-crest', slot: 'helm', name: 'Crested', price: 150 },
    { id: 'helm-horns', slot: 'helm', name: 'Horned', price: 220 },
    { id: 'helm-halo', slot: 'helm', name: 'Halo', season: 15 },
    { id: 'helm-crown', slot: 'helm', name: 'Crown', price: 700 },
    { id: 'back-none', slot: 'back', name: 'None', price: 0 },
    { id: 'back-cape', slot: 'back', name: 'Cape', price: 160 },
    { id: 'back-jet', slot: 'back', name: 'Jetpack', price: 260 },
    { id: 'back-wings', slot: 'back', name: 'Energy wings', season: 25 },
    { id: 'aura-none', slot: 'aura', name: 'None', price: 0 },
    { id: 'aura-ember', slot: 'aura', name: 'Ember', price: 180, col: '#ff6a3d' },
    { id: 'aura-frost', slot: 'aura', name: 'Frost', price: 180, col: '#7dd3fc' },
    { id: 'aura-volt', slot: 'aura', name: 'Volt', price: 240, col: '#facc15' },
    { id: 'aura-prism', slot: 'aura', name: 'Prism', season: 35, col: '#f048c8' },
    { id: 'bg-deep', slot: 'bg', name: 'Deep space', price: 0, grad: 'radial-gradient(circle at 50% 30%, #1d2350, #07070d 70%)' },
    { id: 'bg-aurora', slot: 'bg', name: 'Aurora', season: 5, grad: 'radial-gradient(circle at 50% 30%, #0e6b63, #1b1350 55%, #07070d)' },
    { id: 'bg-sunset', slot: 'bg', name: 'Solar flare', price: 150, grad: 'radial-gradient(circle at 50% 30%, #b2492b, #3b1030 55%, #07070d)' },
    { id: 'bg-deco', slot: 'bg', name: 'Gilded', price: 250, grad: 'repeating-conic-gradient(from 0deg at 50% 100%, #1a1527 0 6deg, #241c33 6deg 12deg)' },
    { id: 'bg-champion', slot: 'bg', name: 'Champion', season: 40, grad: 'radial-gradient(circle at 50% 30%, #8a6420, #2a1d08 60%, #07070d)' }
  ];
  MU.item = (id) => MU.ITEMS.find(i => i.id === id);
  const DEFAULT_EQ = { suit: 'suit-cobalt', trim: 'trim-gold', helm: 'helm-std', back: 'back-none', aura: 'aura-none', bg: 'bg-deep' };
  const DEFAULT_OWNED = ['suit-obsidian', 'suit-cobalt', 'trim-gold', 'helm-std', 'back-none', 'aura-none', 'bg-deep'];

  /* ---------- season + ranks ---------- */
  MU.XP_PER_TIER = 150; MU.MAX_TIER = 60;
  MU.tierOf = (xp) => Math.min(MU.MAX_TIER, Math.floor(xp / MU.XP_PER_TIER));
  MU.tierReward = (n) => { const it = MU.ITEMS.find(i => i.season === n); return it ? { item: it.id } : { coins: n % 10 === 0 ? 100 : 20 }; };
  MU.RANKS = [['Bronze', 0], ['Silver', 600], ['Gold', 1800], ['Diamond', 4000], ['Champion', 8000]];
  MU.rankOf = (x) => { let r = MU.RANKS[0]; for (const k of MU.RANKS) if (x >= k[1]) r = k; return r; };

  /* ---------- save data ---------- */
  // Each person's copy saves separately: Mario uses the main link (key unchanged); /maris/ and /mum/ set MU_PROFILE.
  const PROFILE = window.MU_PROFILE || null, KEY = PROFILE ? 'mu-save-v1-' + PROFILE.id : 'mu-save-v1'; MU.SAVE_KEY = KEY; MU.PROFILE = PROFILE;
  MU.fresh = () => ({ v: 1, name: (PROFILE && PROFILE.name) || 'Mario', testUnlock: !!(PROFILE && PROFILE.open), coins: 50, xp: 0, sxp: {}, streak: 0, bestStreak: 0, last: null, shields: 0,
    owned: DEFAULT_OWNED.slice(), eq: Object.assign({}, DEFAULT_EQ), missions: {}, bosses: {}, deck: {}, ghosts: {}, claimed: 0,
    settings: { sound: true }, stats: { answered: 0, correct: 0, missions: 0 }, timer: null, started: MU.today() });
  MU.load = () => {
    let S; try { S = Object.assign(MU.fresh(), JSON.parse(localStorage.getItem(KEY) || 'null') || {}); } catch (e) { S = MU.fresh(); }
    // Upgrade older saves to the new character parts (keeps coins and progress)
    if (!S.eq || !S.eq.trim) { S.eq = Object.assign({}, DEFAULT_EQ); S.owned = DEFAULT_OWNED.slice(); }
    for (const id of DEFAULT_OWNED) if (!S.owned.includes(id)) S.owned.push(id);
    // Season items already earned stay unlocked
    for (let t = 1; t <= MU.tierOf(S.xp); t++) { const r = MU.tierReward(t); if (r.item && !S.owned.includes(r.item)) S.owned.push(r.item); }
    return S;
  };
  MU.S = MU.load();
  MU.save = () => { try { localStorage.setItem(KEY, JSON.stringify(MU.S)); } catch (e) { } };

  /* ---------- sound ---------- */
  let actx = null;
  const beep = (freqs, dur = 0.09, type = 'sine', vol = 0.1) => {
    if (!MU.S.settings.sound) return;
    try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); let t = actx.currentTime;
      for (const f of freqs) { const o = actx.createOscillator(), g = actx.createGain(); o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g).connect(actx.destination); o.start(t); o.stop(t + dur); t += dur * 0.8; } } catch (e) { }
  };
  MU.SFX = { right: () => beep([660, 990], 0.1, 'triangle'), wrong: () => beep([200, 150], 0.14, 'sawtooth', 0.05),
    coin: () => beep([988, 1319], 0.07, 'triangle', 0.06), win: () => beep([523, 659, 784, 1047], 0.12, 'triangle'), tap: () => beep([480], 0.03, 'sine', 0.04) };

  /* ---------- read aloud ---------- */
  MU.speak = (text) => {
    try { if (!('speechSynthesis' in window)) return MU.toast('Read-aloud is not available here');
      speechSynthesis.cancel();
      const t = String(text).replace(/−/g, ' minus ').replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/²/g, ' squared ');
      const u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; u.rate = 0.95; speechSynthesis.speak(u); } catch (e) { }
  };

  // French read-aloud (Lumière): uses a French voice on the device, works offline where the device has one.
  MU.frVoice = () => { try { const vs = speechSynthesis.getVoices(); return vs.find(v => /^fr[-_]FR/i.test(v.lang)) || vs.find(v => /^fr/i.test(v.lang)) || null; } catch (e) { return null; } };
  MU.speakFr = (text, slow) => {
    try { if (!('speechSynthesis' in window)) { MU.toast('No audio on this device — tap "Show the words" instead'); return false; }
      speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(String(text)); u.lang = 'fr-FR'; const v = MU.frVoice();
      if (v) u.voice = v; else if (speechSynthesis.getVoices().length) MU.toast('No French voice found — add one in Settings › Accessibility › Spoken Content');
      u.rate = slow ? 0.6 : 0.88; speechSynthesis.speak(u); return true; } catch (e) { return false; }
  };
  try { if ('speechSynthesis' in window) { speechSynthesis.getVoices(); speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', () => { }); } } catch (e) { }
  // Typed French answers: accents are taught, not punished (window.FRQ.check does the comparing).
  MU.checkFr = (input, q) => (window.FRQ ? window.FRQ.check(input, q.accept || [q.answer]) : { ok: String(input).trim().toLowerCase() === String(q.answer).toLowerCase() });

  /* ---------- toasts + celebration ---------- */
  MU.toast = (msg) => { const d = document.createElement('div'); d.className = 'toast'; d.textContent = msg; document.getElementById('toasts').appendChild(d); setTimeout(() => d.remove(), 2700); };
  MU.celebrate = () => {
    const cols = ['#e7c36d', '#f3dca2', '#5fd4c8', '#ffffff'];
    for (let i = 0; i < 36; i++) { const c = document.createElement('div'); c.className = 'spark';
      c.style.left = Math.random() * 100 + 'vw'; c.style.background = MU.pick(cols); c.style.animationDelay = Math.random() * 0.5 + 's';
      document.body.appendChild(c); setTimeout(() => c.remove(), 2600); }
  };

  /* ---------- rewards ---------- */
  MU.addCoins = (n) => { MU.S.coins += n; };
  MU.addXP = (n, sid) => {
    const S = MU.S; const before = MU.tierOf(S.xp); S.xp += n; if (sid) S.sxp[sid] = (S.sxp[sid] || 0) + n;
    for (let t = before + 1; t <= MU.tierOf(S.xp); t++) { const r = MU.tierReward(t);
      if (r.item) { if (!S.owned.includes(r.item)) S.owned.push(r.item); setTimeout(() => MU.toast(`Season tier ${t} — unlocked ${MU.item(r.item).name}`), 600); }
      else { S.coins += r.coins; setTimeout(() => MU.toast(`Season tier ${t} — +${r.coins} credits`), 600); }
      S.claimed = t; }
  };

  /* ---------- streak ---------- */
  MU.touchStreak = () => {
    const S = MU.S, t = MU.today(); if (S.last === t) return;
    if (!S.last) S.streak = 1;
    else { const gap = MU.daysBetween(S.last, t);
      if (gap === 1) S.streak += 1;
      else if (gap > 1 && S.shields >= gap - 1) { S.shields -= (gap - 1); S.streak += 1; setTimeout(() => MU.toast('Streak shield used — streak saved'), 800); }
      else S.streak = 1; }
    S.last = t; S.bestStreak = Math.max(S.bestStreak, S.streak);
    if (S.streak % 7 === 0 && S.shields < 3) { S.shields += 1; setTimeout(() => MU.toast('7-day streak — you earned a streak shield'), 1400); }
  };

  /* ---------- review deck (spaced repetition) ---------- */
  const GAPS = [1, 1, 3, 7, 14, 30];
  MU.record = (q, ok) => {
    const S = MU.S, k = q.tid + ':' + q.gid; const c = S.deck[k] || { box: 0, r: 0, w: 0, due: MU.today() };
    if (ok) { c.box = Math.min(5, c.box + 1); c.r++; } else { c.box = 0; c.w++; }
    c.due = MU.addDays(MU.today(), GAPS[c.box]); S.deck[k] = c; S.stats.answered++; if (ok) S.stats.correct++;
  };
  MU.dueKeys = () => Object.keys(MU.S.deck).filter(k => MU.S.deck[k].due <= MU.today()).sort((a, b) => MU.S.deck[a].box - MU.S.deck[b].box);

  /* ---------- questions ---------- */
  MU.makeQ = (tid, gid) => {
    const ft = MU.findTopic(tid); if (!ft) return null; const g = ft.t.gens.find(x => x.id === gid); if (!g) return null;
    const q = g.make();
    return Object.assign({}, q, { tid, gid, sid: ft.sid, level: g.level, topic: ft.t.title, options: q.options ? MU.shuffle(Array.from(new Set(q.options))) : null });
  };
  MU.buildSet = (tids, n, levels) => {
    const pool = [];
    for (const tid of tids) { const ft = MU.findTopic(tid); if (!ft) continue; for (const g of ft.t.gens) if (!levels || levels.includes(g.level)) pool.push([tid, g.id]); }
    const out = []; let bag = [];
    while (out.length < n && pool.length) { if (!bag.length) bag = MU.shuffle(pool); const [tid, gid] = bag.pop(); out.push(MU.makeQ(tid, gid)); }
    return out;
  };
  // A set drawn only from chosen question types (used for the quiz after each video)
  MU.buildSetFrom = (tid, gids, n) => { const out = []; let bag = []; while (out.length < n) { if (!bag.length) bag = MU.shuffle(gids); const q = MU.makeQ(tid, bag.pop()); if (q) out.push(q); else if (!gids.length) break; } return out; };
  MU.buildLadder = (tid, levels) => levels.map(l => MU.buildSet([tid], 1, [l])[0]).filter(Boolean);
  MU.checkNum = (input, answer) => { const v = Number(String(input).replace(/−/g, '-').replace(/,/g, '').trim());
    return input !== '' && input !== '-' && input !== '−' && Number.isFinite(v) && Math.abs(v - answer) < 1e-9; };

  /* ---------- progress ---------- */
  MU.topicDone = (tid) => !!(MU.S.missions[tid] && MU.S.missions[tid].done);
  MU.regionTopics = (sid, rid) => MU.world(sid).regions.find(r => r.id === rid).topics;
  MU.unlocked = (sid, rid, idx) => { const ts = MU.regionTopics(sid, rid); if (ts[idx].soon) return false;
    return MU.S.testUnlock || idx === 0 || MU.topicDone(ts[idx - 1].id); };
  MU.nextMission = (sid = 'maths') => {
    const w = MU.world(sid); if (!w) return null;
    for (const r of w.regions) { if (!r.built) continue;
      for (let i = 0; i < r.topics.length; i++) { const t = r.topics[i]; if (!t.soon && !MU.topicDone(t.id)) return { sid, rid: r.id, idx: i, t }; }
      if (r.topics.every(t => !t.soon) && !MU.S.bosses[r.id]) return { sid, rid: r.id, boss: true, r }; }
    return null;
  };
  MU.regionById = (rid) => { for (const s of MU.SUBJECTS) { const w = MU.world(s.id); if (!w) continue; const r = w.regions.find(x => x.id === rid); if (r) return { sid: s.id, r }; } return null; };
  MU.doneIn = (sid) => MU.allTopics().filter(x => x.sid === sid && MU.topicDone(x.t.id)).map(x => x.t.id);
  MU.learnFor = (tid) => (window.MU_LEARN || {})[tid] || null;
  MU.doneTopicIds = () => MU.allTopics().filter(x => MU.topicDone(x.t.id)).map(x => x.t.id);
  // Progress is measured against the exam board specification, not just missions
  MU.pathStats = (sid) => {
    const w = MU.world(sid); let total = 0, done = 0, top = '—';
    const specAll = w.spec || [], got = new Set();
    for (const r of w.regions) for (const t of r.topics) { total++;
      if (!t.soon && MU.topicDone(t.id)) { done++; top = t.grade; (t.spec || []).forEach(c => got.add(c)); } }
    const specTotal = specAll.length || total;
    // Worlds marked strictSpec count only the points in their spec list (e.g. RS: the optional Catholic 1A regions are extra)
    const n = w.strictSpec ? Array.from(got).filter(c => specAll.includes(c)).length : got.size;
    return { total, done, top, spec: n, specTotal, pct: Math.round(100 * n / specTotal) };
  };
  MU.regionStats = (r) => { const n = r.topics.length, d = r.topics.filter(t => !t.soon && MU.topicDone(t.id)).length; return { n, d }; };
})();
