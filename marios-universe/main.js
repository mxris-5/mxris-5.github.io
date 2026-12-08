/* Mario's Universe — main: flows, actions, rendering, start-up. */
(() => {
  'use strict';
  const MU = window.MU, UI = MU.UI;
  const $app = document.getElementById('app');
  const S = () => MU.S;
  let tickHandle = null;
  const restartTick = (ms) => { clearInterval(tickHandle); tickHandle = ms ? setInterval(tick, ms) : (S().timer ? setInterval(tick, 1000) : null); };

  /* ---------- quiz engine ---------- */
  const autoSay = (q) => { if (q && q.say && MU.speakFr) setTimeout(() => MU.speakFr(q.say), 250); };
  const startQuiz = (o) => { UI.quiz = Object.assign({ i: 0, input: '', picked: null, revealed: false, score: 0, results: [] }, o); UI.view = 'quiz'; render(); window.scrollTo(0, 0); autoSay(UI.quiz.qs[0]); };
  const reveal = (ok) => { const Q = UI.quiz, q = Q.qs[Q.i]; Q.revealed = true; Q.lastOk = ok; if (ok) Q.score++;
    Q.results.push({ ok, q }); MU.record(q, ok); ok ? MU.SFX.right() : MU.SFX.wrong(); MU.save(); render();
    if (!ok) { const el = document.querySelector('.qtext'); if (el) el.classList.add('shake'); } };
  const finishQuiz = () => { const Q = UI.quiz, xp = Q.results.length * 2 + Q.score * 5; MU.addXP(xp, Q.sid || 'maths'); MU.save();
    const cb = Q.onDone; UI.quiz = null; cb && cb(Q.score, Q.results.length, xp, Q.results); };
  const summary = (o) => { UI.view = 'summary'; UI.summary = o; render(); window.scrollTo(0, 0); if (o.big) { MU.celebrate(); MU.SFX.win(); } else MU.SFX.coin(); };

  /* ---------- daily briefing ---------- */
  const startDaily = () => {
    const due = MU.dueKeys().slice(0, 10).map(k => { const [t, g] = k.split(':'); return MU.makeQ(t, g); }).filter(Boolean);
    let pool = MU.doneTopicIds(); if (!pool.length) pool = ['pv'];
    const qs = MU.shuffle(due.concat(MU.buildSet(pool, 10 - due.length, [1, 2]))).slice(0, 10);
    startQuiz({ title: 'Daily briefing', qs, onDone: (score, n, xp) => {
      MU.touchStreak(); S().daily = MU.today(); let coins = 10 + score * 3, note = '';
      if (Math.random() < 0.25) { const bonus = MU.ri(25, 75); coins += bonus; note = `<b class="gold">Supply drop:</b> +${bonus} bonus credits.`; }
      MU.addCoins(coins); MU.save(); const nm = MU.nextMission();
      summary({ ic: 'flame', kicker: 'Briefing complete', title: `${score} / ${n}`, sub: `${S().streak}-day streak secured.`, big: score >= 8,
        stats: [[`+${coins}`, 'Credits'], [`+${xp}`, 'XP'], [S().streak, 'Streak']], note,
        next: nm ? (nm.boss ? 'bossIntro' : 'topic') : 'home', nextData: nm ? (nm.boss ? `data-r="${nm.rid}"` : `data-id="${nm.t.id}"`) : '',
        nextLabel: nm ? (nm.boss ? 'Next: Guardian' : `Next: ${nm.t.title}`) : 'Home', alt: ['home', 'Back to base'] }); } });
  };
  const startReview = () => { const qs = MU.dueKeys().slice(0, 10).map(k => { const [t, g] = k.split(':'); return MU.makeQ(t, g); }).filter(Boolean);
    if (!qs.length) return MU.toast('Nothing due right now');
    startQuiz({ title: 'Review', qs: MU.shuffle(qs), onDone: (score, n, xp) => { MU.addCoins(score * 2); MU.save();
      summary({ ic: 'review', kicker: 'Review complete', title: `${score} / ${n}`, sub: 'Wrong answers return tomorrow. Right ones return later.', stats: [[`+${score * 2}`, 'Credits'], [`+${xp}`, 'XP'], [MU.dueKeys().length, 'Still due']], next: 'tab', nextData: 'data-t="review"', nextLabel: 'Done' }); } }); };

  /* ---------- missions ---------- */
  // Flow: warm-up → (video → quiz on that video) for every video → key cards → flashcards → exam questions
  const STEP = { learn: 'Learn', warm: 'Warm-up', video: 'Video', vq: 'Video quiz', cards: 'Key cards', flash: 'Flashcards', exam: 'Exam questions' };
  const topicVideos = (t) => (t.videos && t.videos.length) ? t.videos : (t.video ? [t.video] : []);
  MU.STEPS = ['warm', 'cards', 'flash', 'exam'];
  const startMission = (tid) => { const t = MU.findTopic(tid).t, vids = topicVideos(t), steps = ['warm'];
    if (MU.learnFor(tid)) steps.push('learn');
    vids.forEach((v, i) => steps.push('video:' + i, 'vq:' + i)); if (!vids.length) steps.push('vq:-1'); steps.push('cards', 'flash', 'exam');
    UI.mission = { tid, step: 0, steps, warm: 0, exam: 0, examOf: 0 }; MU.STEPS = steps; runStep(); };
  const runStep = () => { const M = UI.mission, ft = MU.findTopic(M.tid), t = ft.t, [step, arg] = M.steps[M.step].split(':'), vids = topicVideos(t);
    const title = `${t.title} · ${STEP[step]}`;
    if (step === 'warm') startQuiz({ title, mission: true, sid: ft.sid, note: 'No pressure — this just shows what you already know.', qs: MU.buildSet([t.id], 3, [1]), onDone: (s) => { M.warm = s; missionNext(); } });
    else if (step === 'learn') { UI.learn = { tid: t.id, mission: true }; UI.view = 'learn'; render(); }
    else if (step === 'video') { UI.vidIdx = +arg; UI.view = 'video'; render(); }
    else if (step === 'vq') { const v = vids[+arg], ids = v && v.gens ? v.gens : null, n = vids.length > 3 ? 2 : 3;
      const qs = ids ? MU.buildSetFrom(t.id, ids, n) : MU.buildSet([t.id], n, [1, 2]);
      startQuiz({ title: v ? `Quiz · ${v.title}` : title, mission: true, sid: ft.sid, swappable: true, note: v ? 'Straight after the video — lock it in.' : '', qs, onDone: () => missionNext() }); }
    else if (step === 'exam') startQuiz({ title, mission: true, sid: ft.sid, showMarks: true, qs: MU.buildLadder(t.id, [1, 2, 2, 3, 3, 3]), onDone: (s, n) => { M.exam = s; M.examOf = n; missionNext(); } });
    else if (step === 'cards') { UI.cards = { tid: t.id, i: 0, mission: true }; UI.view = 'cards'; render(); }
    else if (step === 'flash') startFlash(t.id, true);
    window.scrollTo(0, 0); };
  const missionNext = () => { const M = UI.mission; if (!M) return; M.step++; if (M.step >= M.steps.length) return missionDone(); runStep(); };
  const missionDone = () => { const M = UI.mission, ft = MU.findTopic(M.tid), first = !MU.topicDone(M.tid), prev = S().missions[M.tid] || {};
    S().missions[M.tid] = { done: true, best: Math.max(prev.best || 0, M.exam), of: M.examOf, date: MU.today() };
    const coins = (first ? 60 : 20) + M.exam * 5, xp = first ? 120 : 40; MU.addCoins(coins); MU.addXP(xp, ft.sid); S().stats.missions++;
    for (const g of ft.t.gens) { const k = M.tid + ':' + g.id; if (!S().deck[k]) S().deck[k] = { box: 1, r: 0, w: 0, due: MU.addDays(MU.today(), 1) }; }
    MU.touchStreak(); MU.save(); UI.mission = null; const nm = MU.nextMission(), ps = MU.pathStats(ft.sid);
    summary({ ic: 'trophy', kicker: 'Mission cleared', title: ft.t.title, sub: `Exam questions ${M.exam} / ${M.examOf}`, big: true,
      stats: [[`+${coins}`, 'Credits'], [`+${xp}`, 'XP'], [`${ps.spec}/${ps.specTotal}`, 'Spec points']],
      note: 'Take a five-minute break before the next mission — your brain consolidates while you rest.', next: 'breakRoom', nextLabel: 'Take a break',
      alt: nm ? [nm.boss ? 'bossIntro' : 'topic', nm.boss ? 'Next: Guardian' : `Next: ${nm.t.title}`, nm.boss ? `data-r="${nm.rid}"` : `data-id="${nm.t.id}"`] : ['home', 'Home'] }); };

  /* ---------- flashcards ---------- */
  const startFlash = (tid, mission) => { const t = MU.findTopic(tid).t; UI.flash = { tid, queue: MU.shuffle(t.flash.map((_, i) => i)), on: false, got: 0, total: t.flash.length, mission }; UI.view = 'flash'; render(); };

  /* ---------- time trial ---------- */
  const startSpeed = (tid, mission) => { UI.speed = { tid, end: Date.now() + 60000, score: 0, q: MU.buildSet([tid], 1, [1, 2])[0], input: '', mission }; UI.view = 'speed'; render(); restartTick(250); autoSay(UI.speed.q); };
  const speedAnswer = (ok) => { const P = UI.speed; MU.record(P.q, ok);
    if (ok) { P.score++; MU.SFX.right(); P.flash = 'pop'; if (ok === 'accent') MU.toast(`Accents: ${P.q.answer}`); } else { MU.SFX.wrong(); P.flash = 'shake'; MU.toast(`Answer: ${P.q.type === 'num' ? MU.showNum(P.q.answer) : P.q.answer}`); }
    P.q = MU.buildSet([P.tid], 1, [1, 2])[0]; P.input = ''; P.caret = null; P.peek = false; render(); focusTxt(); autoSay(P.q); };
  const stopSpeed = () => { UI.speed = null; restartTick(); };
  const speedEnd = () => { const P = UI.speed; stopSpeed(); const ghost = S().ghosts[P.tid] || 0, beat = P.score > ghost; if (beat) S().ghosts[P.tid] = P.score;
    const coins = P.score * 2 + (beat ? 20 : 0), xp = P.score * 4 + 10; MU.addCoins(coins); MU.addXP(xp, MU.findTopic(P.tid).sid); MU.save();
    if (P.mission) { MU.toast(beat ? `New record: ${P.score}` : `Time trial: ${P.score}`); return missionNext(); }
    summary({ ic: 'bolt', kicker: beat ? 'New record' : 'Time trial', title: `${P.score} correct`, sub: beat ? 'You beat your record.' : `Your record is ${ghost}. Go again?`, big: beat,
      stats: [[`+${coins}`, 'Credits'], [`+${xp}`, 'XP'], [Math.max(ghost, P.score), 'Record']], next: 'speed', nextData: `data-id="${P.tid}"`, nextLabel: 'Go again', alt: ['topic', 'Back to topic', `data-id="${P.tid}"`] }); };

  /* ---------- guardian ---------- */
  const startBoss = (rid) => { const R = MU.regionById(rid), r = R.r, sid = R.sid;
    startQuiz({ title: 'Strike', qs: MU.buildSet(r.topics.map(t => t.id), 10, [2, 3]), showMarks: true, sid, boss: rid, onDone: (score) => {
      const win = score >= 7, coins = win ? 200 : score * 5; MU.addCoins(coins);
      if (win) { const first = !S().bosses[rid]; S().bosses[rid] = true; if (first) MU.addXP(250, sid); } MU.save();
      summary(win ? { ic: 'trophy', kicker: 'Guardian defeated', title: `${score} / 10`, sub: 'Region cleared.', big: true, stats: [[`+${coins}`, 'Credits'], ['+250', 'XP'], [score, 'Strikes']], next: 'world', nextData: `data-s="${sid}"`, nextLabel: 'Back to the map' }
        : { ic: 'shield', kicker: 'Guardian holds', title: `${score} / 10`, sub: 'Seven strikes needed. Every attempt makes you sharper.', stats: [[`+${coins}`, 'Credits'], [score, 'Strikes'], [7, 'Needed']], next: 'startBoss', nextData: `data-r="${rid}"`, nextLabel: 'Rematch', alt: ['world', 'Train first', `data-s="${sid}"`] }); } }); };

  /* ---------- focus timer + break room ---------- */
  const startTimer = () => { S().timer = { end: Date.now() + 25 * 60000 }; MU.save(); MU.toast('Focus session — 25 minutes. Phone face down.'); restartTick(1000); render(); };
  const openBreak = () => { UI.brk = { end: Date.now() + 5 * 60000, over: false, mode: null }; UI.view = 'break'; restartTick(250); render(); window.scrollTo(0, 0); };
  function tick() {
    const left = (end) => Math.max(0, Math.ceil((end - Date.now()) / 1000)); const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    if (UI.speed) { const l = left(UI.speed.end); set('spT', l); if (l <= 0) speedEnd(); }
    if (UI.brk && UI.brk.end) { const l = left(UI.brk.end); set('brkT', `${Math.floor(l / 60)}:${MU.pad2(l % 60)}`); if (l <= 0 && !UI.brk.over) { UI.brk.over = true; endGame(true); render(); MU.toast('Break over — back to it'); } }
    if (UI.game) { const l = left(UI.game.end); set('gT', l); if (l <= 0) endGame(); }
    if (UI.view === 'write' && UI.write && UI.write.end) { const W = UI.write, l = left(W.end); set('wT', `${Math.floor(l / 60)}:${MU.pad2(l % 60)}`);
      if (W.stage === 'write' && l <= (W.sid === 'french' ? 120 : W.sid === 'rs' || W.sid === 'history' ? 180 : 300) && !W.warned) { W.warned = true; MU.toast(W.sid === 'french' ? '2 minutes left — check verb endings, accents and genders' : W.sid === 'rs' ? '3 minutes left — write your justified conclusion now' : W.sid === 'history' ? '3 minutes left — finish your point and write your judgement' : W.sid === 'englit' ? '5 minutes left — write your final point that answers the question' : '5 minutes left — stop and check your punctuation'); }
      if (l <= 0 && !W.over) { W.over = true; MU.SFX.win(); MU.toast(W.stage === 'plan' ? 'Planning time is up — start writing' : 'Time! Finish your sentence, then mark it'); } }
    if (UI.view === 'rsmock' && UI.rsmock && UI.rsmock.end) { const l = left(UI.rsmock.end); set('wT', `${Math.floor(l / 60)}:${MU.pad2(l % 60)}`); if (l <= 0 && !UI.rsmock.over) { UI.rsmock.over = true; MU.SFX.win(); MU.toast('Time! Finish this part, then mark it'); } }
    if (S().timer) { const l = left(S().timer.end); set('tmr', `${Math.floor(l / 60)}:${MU.pad2(l % 60)}`);
      if (l <= 0) { S().timer = null; MU.save(); MU.SFX.win(); MU.toast('Focus session complete — take a break'); MU.addXP(30, 'maths'); openBreak(); } }
  }
  let breathTimer = null;
  const runBreath = () => { clearTimeout(breathTimer); let ph = 0, cyc = 0; const w = ['Breathe in', 'Hold', 'Breathe out', 'Hold'];
    const step = () => { const b = document.getElementById('breath'), t = document.getElementById('bTxt'); if (!b || !t) return;
      t.textContent = w[ph]; if (ph === 0) b.classList.add('in'); if (ph === 2) b.classList.remove('in'); ph = (ph + 1) % 4; if (ph === 0) cyc++;
      if (cyc < 4) breathTimer = setTimeout(step, 4000); else t.textContent = 'Reset complete'; };
    setTimeout(step, 60); };
  // Signal lock: tap teal signals, avoid red diamonds; combo multiplies points
  let spawnHandle = null;
  const startGame = () => { UI.game = { end: Date.now() + 30000, score: 0, combo: 0 }; clearInterval(spawnHandle);
    const spawn = () => { const g = document.getElementById('game'); if (!g || !UI.game) return; const bad = Math.random() < 0.25, life = Math.max(650, 1200 - (30000 - (UI.game.end - Date.now())) / 40);
      const d = document.createElement('button'); d.className = 'target ' + (bad ? 'bad' : 'good'); d.dataset.a = bad ? 'gBad' : 'gGood';
      d.style.left = MU.ri(6, Math.max(8, g.clientWidth - 66)) + 'px'; d.style.top = MU.ri(30, g.clientHeight - 66) + 'px'; g.appendChild(d);
      setTimeout(() => { if (d.isConnected) { d.remove(); if (!bad && UI.game) { UI.game.combo = 0; const c = document.getElementById('gC'); if (c) c.textContent = ''; } } }, life); };
    spawnHandle = setInterval(spawn, 480); };
  const endGame = (silent) => { clearInterval(spawnHandle); if (!UI.game) return; const sc = UI.game.score; UI.game = null; const best = S().ghosts._signal || 0; if (sc > best) S().ghosts._signal = sc; MU.save();
    if (!silent) { MU.toast(sc > best ? `New record: ${sc}` : `Score ${sc} · record ${Math.max(best, sc)}`); if (UI.brk) { UI.brk.mode = null; render(); } } };

  /* ---------- writing studio: drafts save as you type ---------- */
  let draftT = null;
  const saveDraft = () => { const W = UI.write; if (!W || !W.id) return; S().wdraft = { id: W.id, sid: W.sid, stage: W.stage, plan: W.plan, text: W.text, end: W.end, start: W.start, tick: W.tick }; MU.save(); };
  // Timed tasks with their own timings and checklists: French Paper 4, Religious Studies 12-markers, English Literature essays
  const frTask = (W) => !W ? null : W.sid === 'french' ? (window.FR_TASKS || []).find(t => t.id === W.id) : W.sid === 'rs' ? (window.RS_TASKS || []).find(t => t.id === W.id) : W.sid === 'englit' ? (window.LIT_TASKS || []).find(t => t.id === W.id) : W.sid === 'history' ? (window.HIST_TASKS || []).find(t => t.id === W.id) : null;
  document.addEventListener('input', (e) => { if (e.target.id === 'txtin' || e.target.id === 'selfin') { const o = UI.view === 'quiz' ? UI.quiz : UI.view === 'speed' ? UI.speed : null; if (o) o.input = e.target.value; return; }
    if (e.target.id === 'rmtext' && UI.rsmock) { UI.rsmock.text = e.target.value; return; }
    const W = UI.write; if (!W || UI.view !== 'write') return;
    if (e.target.id === 'wtext') { W.text = e.target.value; const c = document.getElementById('wWC'); if (c) c.textContent = MU.wordCount(W.text); }
    else if (e.target.classList.contains('wplan')) W.plan[+e.target.dataset.k] = e.target.value; else return;
    clearTimeout(draftT); draftT = setTimeout(saveDraft, 600); });

  /* ---------- render ---------- */
  const FOCUS = ['quiz', 'video', 'cards', 'flash', 'speed', 'summary', 'break', 'bossIntro', 'web', 'learn', 'write', 'rsmock'];
  const render = MU.render = () => {
    const v = UI.view; let html;
    if (v === 'quiz') html = MU.quizScreen(); else if (v === 'summary') html = MU.summaryScreen(); else if (v === 'video') html = MU.videoScreen();
    else if (v === 'cards') html = MU.cardsScreen(); else if (v === 'flash') html = MU.flashScreen(); else if (v === 'speed') html = MU.speedScreen();
    else if (v === 'break') html = MU.breakScreen(); else if (v === 'world') html = MU.worldScreen(UI.world); else if (v === 'topic') html = MU.topicScreen(UI.topic);
    else if (v === 'bossIntro') html = MU.bossIntroScreen(UI.region);
    else if (v === 'learn') html = MU.learnScreen(); else if (v === 'write') html = MU.writeScreen(); else if (v === 'rsmock') html = MU.rsMockScreen(); else if (v === 'web') html = MU.webScreen(); else if (v === 'papers') html = MU.papersScreen();
    else html = ({ map: MU.mapScreen, review: MU.reviewScreen, locker: MU.lockerScreen, season: MU.seasonScreen, more: MU.moreScreen }[UI.tab] || MU.homeScreen)();
    const focus = FOCUS.includes(v);
    $app.className = focus ? 'focus' : '';
    $app.innerHTML = (v === 'web' ? '' : MU.topbar()) + html + (focus ? '' : MU.nav());
    if (v === 'web') { const f = $app.querySelector('.webframe'); if (f) f.addEventListener('load', () => { const l = $app.querySelector('.webload'); if (l) l.remove(); }); }
    if (window.MU_FX) window.MU_FX.setBackground(!focus || v === 'summary' || v === 'bossIntro');
    if (S().timer) tick();
    if (UI.tab === 'season' && !v) { const el = document.getElementById('tnow'); if (el) el.scrollIntoView({ inline: 'center', block: 'nearest' }); }
  };
  const focusTxt = () => { const el = document.getElementById('txtin'); if (el && !('ontouchstart' in window)) try { el.focus(); } catch (e) { } };
  const go = (tab) => { UI.tab = tab; UI.view = null; window.scrollTo(0, 0); render(); };
  const setView = (v, extra) => { Object.assign(UI, extra || {}); UI.view = v; window.scrollTo(0, 0); render(); };

  /* ---------- actions ---------- */
  const PARENT_HASH = '287939acd584f44a4a6aec3ea38dd2deb5b1afa83af803f379843dc0a0dfc7ad';
  const sha256 = async (t) => { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)); return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join(''); };
  let resetArmed = false;
  const typeKey = (obj, k) => { let s = obj.input || '', c = obj.caret == null ? s.length : Math.min(obj.caret, s.length);
    if (k === 'del') { if (c > 0) { s = s.slice(0, c - 1) + s.slice(c); c--; } }
    else if (k === '-') { if (s.startsWith('−')) { s = s.slice(1); c = Math.max(0, c - 1); } else { s = '−' + s; c++; } }
    else if (k === '.') { if (!s.includes('.')) { const before = s.slice(0, c); const ins = (before === '' || before === '−') ? '0.' : '.'; s = before + ins + s.slice(c); c += ins.length; } }
    else if (k === 'left') c = Math.max(0, c - 1);
    else if (k === 'right') c = Math.min(s.length, c + 1);
    else if (s.replace(/[−.]/g, '').length < 10) { if (c === 0 && s.startsWith('−')) c = 1; s = s.slice(0, c) + k + s.slice(c); c++; }
    obj.input = s; obj.caret = c;
    const box = document.getElementById('ansbox'); if (box) box.innerHTML = MU.ansInner(obj, true); if (k !== 'left' && k !== 'right') MU.SFX.tap(); };
  const activeEntry = () => (UI.view === 'quiz' && UI.quiz && !UI.quiz.revealed) ? UI.quiz : (UI.view === 'speed' && UI.speed) ? UI.speed : null;
  // Number pad: act on finger-down (no tap delay), and ignore the click that follows.
  let padDown = 0;
  // Accent keys keep the keyboard open (no focus change when tapped)
  document.addEventListener('mousedown', (e) => { if (e.target.closest('.acc')) e.preventDefault(); });
  document.addEventListener('pointerdown', (e) => {
    const box = e.target.closest('#ansbox'); const o = activeEntry();
    if (box && o) { const ch = e.target.closest('.ch'); let c = (o.input || '').length;
      if (ch) { const r = ch.getBoundingClientRect(); c = +ch.dataset.i + (e.clientX > r.left + r.width / 2 ? 1 : 0); }
      o.caret = c; box.innerHTML = MU.ansInner(o, true); return; }
    const el = e.target.closest('.pad [data-a]'); if (!el || el.classList.contains('go')) return;
    const fn = A[el.dataset.a]; if (!fn) return; e.preventDefault(); padDown = Date.now(); el.classList.add('hit'); setTimeout(() => el.classList.remove('hit'), 120); fn(el.dataset, el);
  });
  const A = MU.A = {
    tab: (d) => go(d.t), home: () => go('home'), noop: () => { },
    world: (d) => setView('world', { world: d.s || 'maths' }),
    topic: (d) => setView('topic', { topic: d.id }),
    soonPlanet: (d) => { const s = MU.subj(d.s), m = document.createElement('div'); m.className = 'modal'; m.dataset.a = 'closeModal';
      m.innerHTML = `<div class="sheet" data-a="noop"><div class="row"><div style="width:90px">${MU.planet3d(s, true)}</div><div class="grow"><span class="tag">${MU.esc(s.board)}</span><h2 style="margin-top:6px">${MU.esc(s.planet)}</h2><p class="dim">${MU.esc(s.name)}</p></div></div>
        <div class="label">In construction</div><p class="small">This world will follow the ${MU.esc(s.board.split(' ·')[0])} specification point by point, from grade 1 to grade 9. Planned sectors:</p>
        <div class="soonlist">${(MU.PREVIEW[s.id] || []).map(x => `<span>${MU.esc(x)}</span>`).join('')}</div><div class="spacer"></div>${MU.btn('closeModal', 'Close', { cls: 'line' })}</div>`;
      document.body.appendChild(m); },
    closeModal: () => document.querySelectorAll('.modal').forEach(m => m.remove()),
    soonTopic: () => MU.toast('This mission is being built'),
    lockedTopic: () => MU.toast('Clear the previous mission first'),
    lockedBoss: () => MU.toast('Clear every mission in this region first'),
    startDaily, startReview,
    recap: (d) => startQuiz({ title: 'Recap', sid: MU.findTopic(d.id).sid, qs: MU.buildSet([d.id], 5, [1, 2, 3]), onDone: (s, n, xp) => { MU.addCoins(s * 2); MU.save(); summary({ ic: 'review', kicker: 'Recap complete', title: `${s} / ${n}`, stats: [[`+${s * 2}`, 'Credits'], [`+${xp}`, 'XP'], [n, 'Questions']], next: 'tab', nextData: 'data-t="review"', nextLabel: 'Done' }); } }),
    practice: (d) => startQuiz({ title: 'Practice', sid: MU.findTopic(d.id).sid, showMarks: true, qs: MU.buildLadder(d.id, [1, 2, 2, 3, 3, 3, 3, 3]), onDone: (s, n, xp) => { MU.addCoins(s * 2); MU.save(); summary({ ic: 'pen', kicker: 'Practice complete', title: `${s} / ${n}`, stats: [[`+${s * 2}`, 'Credits'], [`+${xp}`, 'XP'], [n, 'Questions']], next: 'practice', nextData: `data-id="${d.id}"`, nextLabel: 'More questions', alt: ['topic', 'Back to topic', `data-id="${d.id}"`] }); } }),
    openWeb: (d) => { UI.webBack = { view: UI.view, tab: UI.tab }; UI.web = { url: d.u, name: d.n }; setView('web'); },
    closeWeb: () => { const b = UI.webBack || {}; UI.web = null; UI.tab = b.tab || UI.tab; setView(b.view || null); },
    papers: (d) => { UI.papersSid = d.s || 'maths'; setView('papers'); },
    learnOnly: (d) => setView('learn', { learn: { tid: d.id, mission: false } }),
    learnDone: () => { const L = UI.learn; UI.learn = null; const lf = L && MU.findTopic(L.tid); MU.addXP(5, lf ? lf.sid : 'maths'); MU.save(); if (L && L.mission) return missionNext(); setView('topic'); },
    speakLearn: () => { const L = MU.learnFor(UI.learn.tid); MU.speak(L.read.join(' ')); },
    mockPaper: (d) => { const sid = (d && d.s) || 'maths', W = MU.subj(sid); let pool = MU.doneIn(sid); if (pool.length < 3) pool = MU.allTopics().filter(x => x.sid === sid && !x.t.soon).map(x => x.t.id).slice(0, 12);
      const qs = MU.buildSet(pool, 12, [2, 3]); if (!qs.length) return MU.toast('Nothing to test yet');
      startQuiz({ title: 'Mock paper', sid, showMarks: true, qs, onDone: (score, n, xp, res) => {
        const of = res.reduce((a, r) => a + (r.q.marks || 1), 0), got = res.reduce((a, r) => a + (r.ok ? (r.q.marks || 1) : 0), 0), pct = of ? Math.round(100 * got / of) : 0;
        const s = S(), rec = { d: MU.today(), marks: got, of }; if (sid === 'maths') s.mocks = (s.mocks || []).concat([rec]).slice(-30); else { s.mocksBy = s.mocksBy || {}; s.mocksBy[sid] = (s.mocksBy[sid] || []).concat([rec]).slice(-30); } const coins = 10 + got * 2; MU.addCoins(coins); MU.save();
        const miss = Array.from(new Set(res.filter(r => !r.ok).map(r => r.q.tid).filter(Boolean))).map(id => { const f = MU.findTopic(id); return f ? f.t.title : null; }).filter(Boolean).slice(0, 4);
        summary({ ic: 'pen', kicker: 'Mock paper', title: `${got} / ${of} marks`, sub: `${pct}% · ${score} of ${n} questions fully right.`, big: pct >= 70,
          stats: [[`${pct}%`, 'Score'], [`+${coins}`, 'Credits'], [`+${xp}`, 'XP']], note: miss.length ? `<b class="gold">Revisit:</b> ${miss.map(MU.esc).join(' · ')}` : 'Full marks on every topic tested.',
          next: 'world', nextData: `data-s="${sid}"`, nextLabel: `Back to ${W.planet}`, alt: ['mockPaper', 'Sit another', `data-s="${sid}"`] }); } }); },
    startMission: (d) => startMission(d.id), missionNext,
    writeHub: (d) => { const sid = (d && d.s) || (UI.write && UI.write.sid) || 'englang'; UI.write = { stage: 'hub', p: d && d.p ? +d.p : 0, sid }; restartTick(); setView('write'); },
    writeExit: () => { const sid = (UI.write && UI.write.sid) || 'englang'; UI.write = null; restartTick(); setView('world', { world: sid }); },
    writePick: (d) => { const sid = d.s || 'englang', T = frTask({ sid, id: d.id });
      UI.write = { stage: 'plan', id: d.id, sid, plan: [], text: '', tick: {}, end: Date.now() + (T ? T.planMins : 5) * 60000, start: Date.now() }; saveDraft(); restartTick(1000); setView('write'); },
    writeResume: () => { const d = S().wdraft; if (!d) return; UI.write = Object.assign({ plan: [], text: '', tick: {} }, d, { stage: d.stage === 'plan' ? 'plan' : 'write' });
      const FT = frTask(UI.write); if (!UI.write.end || UI.write.end < Date.now()) UI.write.end = Date.now() + (UI.write.stage === 'plan' ? (FT ? FT.planMins : 5) : (FT ? FT.mins : 40)) * 60000; restartTick(1000); setView('write'); },
    writeGo: () => { const W = UI.write, FT = frTask(W); W.stage = 'write'; W.end = Date.now() + (FT ? FT.mins : 40) * 60000; W.warned = W.over = false; saveDraft(); restartTick(1000); setView('write'); },
    writeMark: () => { const W = UI.write, FT = frTask(W); if (MU.wordCount(W.text) < (FT ? FT.minWords : 30)) return MU.toast(FT ? `Write at least ${FT.minWords} words first` : 'Write a bit more first — at least a paragraph'); W.stage = 'mark'; W.end = null; saveDraft(); restartTick(); setView('write'); },
    writeTick: (d) => { const W = UI.write; W.tick[d.k] = !W.tick[d.k]; MU.SFX.tap(); const y = window.scrollY; render(); window.scrollTo(0, y); },
    writeSave: () => { const W = UI.write, FT = frTask(W);
      if (FT && W.sid === 'rs') { const C = window.RS_CHECK, sum = (k) => C[k].reduce((a, c, i) => a + (W.tick[k + i] ? c[1] : 0), 0), got = sum('d'), sp = FT.spag ? sum('spag') : 0, words = MU.wordCount(W.text), s = S();
        s.writes = (s.writes || []).concat([{ d: MU.today(), sid: 'rs', id: W.id, title: FT.title, got, spag: sp, spagOf: FT.spag ? 3 : 0, of: 12, words }]).slice(-40);
        s.wdraft = null; const coins = 20 + got * 3, xp = 50; MU.addCoins(coins); MU.addXP(xp, 'rs'); MU.touchStreak(); MU.save(); UI.write = null; restartTick();
        return summary({ ic: 'pen', kicker: '12-marker saved', title: `${got} / 12${FT.spag ? ` + ${sp} SPaG` : ''}`, sub: `${FT.title} · ${words} words`, big: got >= 10,
          stats: [[`${got}/12`, got >= 10 ? 'Level 4' : got >= 7 ? 'Level 3' : got >= 4 ? 'Level 2' : 'Level 1'], [words, 'Words'], [`+${coins}`, 'Credits']], note: 'Look at the ticks you could NOT give yourself — usually "judged the arguments" or "focus word". That is your target next time.',
          next: 'writeHub', nextData: 'data-s="rs"', nextLabel: 'Back to the 12-mark studio', alt: ['world', 'Back to Sanctum', 'data-s="rs"'] }); }
      if (FT) { const got = FT.check.reduce((a, c, i) => a + (W.tick['c' + i] ? c[1] : 0), 0), words = MU.wordCount(W.text), s = S();
        s.writes = (s.writes || []).concat([{ d: MU.today(), sid: W.sid, id: W.id, title: FT.title, got, of: FT.marks, words }]).slice(-40);
        const wsid = W.sid; s.wdraft = null; const coins = 20 + got * 2, xp = 50; MU.addCoins(coins); MU.addXP(xp, wsid); MU.touchStreak(); MU.save(); UI.write = null; restartTick();
        return summary({ ic: 'pen', kicker: 'Writing saved', title: `${got} / ${FT.marks}`, sub: `${FT.title} · ${words} words`, big: got >= FT.marks * 0.7,
          stats: [[`${got}/${FT.marks}`, 'Marks'], [words, 'Words'], [`+${coins}`, 'Credits']], note: wsid === 'history' ? 'Look at the ticks you could NOT give yourself — usually "analysed, not described" or "weighed the factors". Read the grade 9 model and copy one linking sentence into your notes.' : wsid === 'englit' ? 'Look at the ticks you could NOT give yourself — that is your target next time. Then read the model and copy its best sentence into your notes.' : 'Look at the ticks you could NOT give yourself — that is your target next time. Copy one sentence from the model into your phrase bank.',
          next: 'writeHub', nextData: `data-s="${wsid}"`, nextLabel: wsid === 'englit' || wsid === 'history' ? 'Back to the Essay studio' : 'Back to the Writing studio', alt: ['world', `Back to ${MU.subj(wsid).planet}`, `data-s="${wsid}"`] }); }
      const C = window.ENG_CHECK, T = (window.ENG_TASKS || []).find(t => t.id === W.id) || {};
      const sum = (k) => C[k].reduce((a, c, i) => a + (W.tick[k + i] ? c[1] : 0), 0), ao5 = sum('ao5'), ao6 = sum('ao6'), words = MU.wordCount(W.text);
      const s = S(); s.writes = (s.writes || []).concat([{ d: MU.today(), id: W.id, title: T.title, ao5, ao6, words, mins: Math.round((Date.now() - (W.start || Date.now())) / 60000) }]).slice(-40);
      s.wdraft = null; const coins = 30 + Math.round((ao5 + ao6) / 2), xp = 60; MU.addCoins(coins); MU.addXP(xp, 'englang'); MU.touchStreak(); MU.save(); UI.write = null; restartTick();
      summary({ ic: 'pen', kicker: 'Writing saved', title: `${ao5 + ao6} / 40`, sub: `${T.title || 'Question 5'} · ${words} words`, big: ao5 + ao6 >= 30,
        stats: [[`${ao5}/24`, 'AO5'], [`${ao6}/16`, 'AO6'], [`+${coins}`, 'Credits']], note: 'Look at the ticks you could NOT give yourself — that is your target for the next piece.',
        next: 'writeHub', nextLabel: 'Back to the Writing studio', alt: ['world', 'Back to Wordspire', 'data-s="englang"'] }); },
    /* Religious Studies mini mock papers: write each part, then tick the checklist */
    rsMockHub: (d) => { const sid = (d && d.s) || (UI.rsmock && UI.rsmock.sid) || 'rs'; UI.rsmock = { stage: 'hub', sid }; restartTick(); setView('rsmock'); },
    rsMockExit: () => { const sid = (UI.rsmock && UI.rsmock.sid) || 'rs'; UI.rsmock = null; restartTick(); setView('world', { world: sid }); },
    rsMockStart: (d) => { const sid = (d && d.s) || 'rs', M = ((sid === 'history' ? window.HIST_MOCKS : window.RS_MOCKS) || []).find(m => m.id === d.id); if (!M) return; UI.rsmock = { stage: 'go', sid, id: M.id, i: 0, text: '', tick: {}, got: [], marking: false, end: Date.now() + M.mins * 60000 }; restartTick(1000); setView('rsmock'); },
    rsMockMark: () => { const R = UI.rsmock, el = document.getElementById('rmtext'); if (el) R.text = el.value; if (MU.wordCount(R.text) < 3) return MU.toast('Write your answer first'); R.marking = true; R.tick = {}; MU.SFX.tap(); setView('rsmock'); },
    rsMockTick: (d) => { const R = UI.rsmock; R.tick[d.k] = !R.tick[d.k]; MU.SFX.tap(); const y = window.scrollY; render(); window.scrollTo(0, y); },
    rsMockNext: () => { const R = UI.rsmock, hs = R.sid === 'history', M = ((hs ? window.HIST_MOCKS : window.RS_MOCKS) || []).find(m => m.id === R.id), p = M.parts[R.i], C = window.RS_CHECK;
      const list = p.check || C.d.concat(p.spag ? C.spag : []); R.got.push(list.reduce((a, c, i) => a + (R.tick['t' + i] ? c[1] : 0), 0));
      if (R.i + 1 < M.parts.length) { R.i++; R.text = ''; R.tick = {}; R.marking = false; return setView('rsmock'); }
      const of = M.parts.reduce((a, q) => a + q.m + (q.spag ? (q.spagOf || 3) : 0), 0), marks = R.got.reduce((a, b) => a + b, 0), s = S(), pct = Math.round(100 * marks / of), key = hs ? 'historyfull' : 'rsfull', sid = hs ? 'history' : 'rs';
      s.mocksBy = s.mocksBy || {}; s.mocksBy[key] = (s.mocksBy[key] || []).concat([{ d: MU.today(), id: M.id, title: M.title, marks, of }]).slice(-30);
      const coins = 15 + marks * 2; MU.addCoins(coins); MU.addXP(60, sid); MU.touchStreak(); MU.save(); UI.rsmock = null; restartTick();
      summary({ ic: 'pen', kicker: 'Mini mock saved', title: `${marks} / ${of} marks`, sub: `${M.title} · ${pct}%`, big: pct >= 70, stats: [[`${pct}%`, 'Score'], [R.got.join(' · '), hs ? M.parts.map(q => 'Q' + q.k).join(' ') : '(a) (b) (c) (d)'], [`+${coins}`, 'Credits']],
        note: hs ? 'Most marks are in the 12 and 16-mark questions. If those were your lowest, practise them in the Essay studio next.' : 'Most marks are in (d). If (d) was your lowest, practise in the 12-mark studio next.', next: 'rsMockHub', nextData: `data-s="${sid}"`, nextLabel: 'Back to mini mocks', alt: ['world', `Back to ${MU.subj(sid).planet}`, `data-s="${sid}"`] }); },
    vid: (d) => { UI.vidIdx = +d.k; render(); },
    quitMission: () => { if (UI.speed) stopSpeed(); UI.mission = UI.quiz = UI.flash = UI.cards = null; MU.save(); go('home'); },
    quitSpeed: () => { stopSpeed(); setView('topic'); },
    pick: (d) => { const Q = UI.quiz; if (Q.revealed) return; const q = Q.qs[Q.i]; Q.picked = q.options[+d.k]; reveal(Q.picked === q.answer); },
    key: (d) => { const Q = UI.quiz; if (Q && !Q.revealed) typeKey(Q, d.k); },
    submit: () => { const Q = UI.quiz; if (!Q || Q.revealed) return; const q = Q.qs[Q.i]; const el = document.getElementById('txtin'); if (el) Q.input = el.value;
      if (!Q.input || !String(Q.input).trim()) return MU.toast('Enter an answer first');
      if (q.type === 'txt') { Q.chk = MU.checkFr(Q.input, q); return reveal(Q.chk.ok); } reveal(MU.checkNum(Q.input, q.answer)); },
    nextQ: () => { const Q = UI.quiz; if (Q.i + 1 >= Q.qs.length) return finishQuiz(); Q.i++; Q.input = ''; Q.caret = null; Q.picked = null; Q.revealed = false; Q.chk = null; Q.selfShown = false; Q.peek = false; render(); window.scrollTo(0, 0); focusTxt(); autoSay(Q.qs[Q.i]); },
    acc: (d) => { const el = document.getElementById('txtin') || document.getElementById('wtext'); if (!el) return; const a = el.selectionStart == null ? el.value.length : el.selectionStart, b = el.selectionEnd == null ? a : el.selectionEnd;
      el.value = el.value.slice(0, a) + d.c + el.value.slice(b); try { el.setSelectionRange(a + d.c.length, a + d.c.length); } catch (e) { } el.dispatchEvent(new Event('input', { bubbles: true })); MU.SFX.tap(); },
    sayQ: (d) => { const o = UI.view === 'speed' ? UI.speed && UI.speed.q : UI.quiz && UI.quiz.qs[UI.quiz.i]; if (o && o.say) MU.speakFr(o.say, d && d.slow); },
    peekQ: () => { const o = UI.view === 'speed' ? UI.speed : UI.quiz; if (!o) return; o.peek = true; const el = document.getElementById('txtin'); if (el) o.input = el.value; render(); },
    sayModel: () => { const q = UI.quiz && UI.quiz.qs[UI.quiz.i]; if (q) MU.speakFr(q.answer); },
    sayModelN: (d) => { const L = UI.learn && MU.learnFor(UI.learn.tid); const m = L && L.models && L.models[+d.k]; if (m) MU.speakFr(m.text, d.slow); },
    selfShow: () => { const Q = UI.quiz; if (!Q) return; const el = document.getElementById('selfin'); if (el) Q.input = el.value; Q.selfShown = true; render(); },
    selfGot: () => { const Q = UI.quiz; if (Q && !Q.revealed) reveal(true); },
    selfNot: () => { const Q = UI.quiz; if (Q && !Q.revealed) reveal(false); },
    quitQuiz: () => { const Q = UI.quiz; UI.quiz = null; if (Q && Q.results.length) { MU.addXP(Q.results.length * 2, Q.sid || 'maths'); MU.save(); } go(UI.tab); },
    speakQ: () => { const q = UI.quiz.qs[UI.quiz.i]; if (q.say && q.sid === 'french') return MU.speakFr(q.say); MU.speak(q.q + (q.options ? '. Options: ' + q.options.join('. ') : '')); },
    swap: () => { const M = UI.mission; if (!M) return; UI.quiz = null; if (Math.random() < 0.5) { MU.toast('Swapped to a time trial'); startSpeed(M.tid, true); } else { MU.toast('Swapped to flashcards'); startFlash(M.tid, true); } },
    swapFlash: () => { if (!UI.mission) return; MU.toast('Swapped to a time trial'); startSpeed(UI.mission.tid, true); },
    cardNext: () => { const C = UI.cards, t = MU.findTopic(C.tid).t; if (C.i + 1 < t.cards.length) { C.i++; render(); } else if (C.mission) { UI.cards = null; missionNext(); } else { UI.cards = null; setView('topic'); } },
    cardPrev: () => { UI.cards.i = Math.max(0, UI.cards.i - 1); render(); },
    cardsOnly: (d) => { UI.cards = { tid: d.id, i: 0 }; setView('cards'); },
    speakCard: () => { const c = MU.findTopic(UI.cards.tid).t.cards[UI.cards.i]; MU.speak(c.title + '. ' + c.lines.join('. ')); },
    flashOnly: (d) => startFlash(d.id, false),
    flip: () => { UI.flash.on = !UI.flash.on; MU.SFX.tap(); render(); },
    flashGot: () => { const F = UI.flash; F.queue.shift(); F.got++; F.on = false; MU.SFX.right();
      if (!F.queue.length) { MU.addXP(F.total * 2, MU.findTopic(F.tid).sid); MU.save(); UI.flash = null; if (F.mission) return missionNext(); MU.toast('All flashcards done'); return setView('topic'); } render(); },
    flashAgain: () => { const F = UI.flash; F.queue.push(F.queue.shift()); F.on = false; render(); },
    speakFlash: () => { const F = UI.flash, ft = MU.findTopic(F.tid), c = ft.t.flash[F.queue[0]]; if (ft.sid === 'french' && !F.on) return MU.speakFr(c.f); MU.speak(F.on ? c.b : c.f); },
    speed: (d) => startSpeed(d.id, false),
    spKey: (d) => { if (UI.speed) typeKey(UI.speed, d.k); },
    spGo: () => { const P = UI.speed; if (!P) return; const el = document.getElementById('txtin'); if (el) P.input = el.value; if (!P.input) return;
      if (P.q.type === 'txt') { const c = MU.checkFr(P.input, P.q); return speedAnswer(c.ok ? (c.accent ? 'accent' : true) : false); } speedAnswer(MU.checkNum(P.input, P.q.answer)); },
    spPick: (d) => { const P = UI.speed; if (P) speedAnswer(P.q.options[+d.k] === P.q.answer); },
    bossIntro: (d) => setView('bossIntro', { region: d.r }), startBoss: (d) => startBoss(d.r),
    lockerTab: (d) => { UI.lockerTab = d.s; render(); },
    itemTap: (d) => { const i = MU.item(d.id), s = S();
      if (s.owned.includes(i.id)) { s.eq[i.slot] = i.id; MU.save(); MU.SFX.tap(); return render(); }
      if (i.season) return MU.toast(`Unlocks at season tier ${i.season}`);
      if (s.coins < i.price) return MU.toast(`${i.price - s.coins} more credits needed`);
      s.coins -= i.price; s.owned.push(i.id); s.eq[i.slot] = i.id; MU.save(); MU.SFX.coin(); MU.toast(`Unlocked ${i.name}`); render(); },
    startTimer: () => { UI.view = null; UI.brk = null; endGame(true); startTimer(); },
    openTimer: () => { if (!S().timer) return; const mins = Math.max(0, Math.ceil((S().timer.end - Date.now()) / 60000)); const m = document.createElement('div'); m.className = 'modal'; m.dataset.a = 'closeModal';
      m.innerHTML = `<div class="sheet" data-a="noop"><span class="tag">Focus session</span><h2 style="margin-top:8px">${mins} minute${mins === 1 ? '' : 's'} left</h2><p class="dim small">Keep going — you get a bonus and a break at the end.</p>
        <div class="spacer"></div>${MU.btn('closeModal', 'Keep going', {})}<div class="spacer"></div>${MU.btn('stopTimer', 'Stop focus session', { cls: 'line' })}</div>`; document.body.appendChild(m); },
    stopTimer: () => { S().timer = null; MU.save(); document.querySelectorAll('.modal').forEach(m => m.remove()); restartTick(); MU.toast('Focus session stopped'); render(); },
    breakRoom: () => openBreak(),
    brkMenu: () => { clearTimeout(breathTimer); UI.brk.mode = null; render(); },
    breathe: () => { UI.brk.mode = 'breathe'; render(); runBreath(); },
    game: () => { UI.brk.mode = 'game'; render(); startGame(); },
    gGood: (d, el) => { if (!UI.game) return; UI.game.combo++; const pts = Math.min(4, 1 + Math.floor(UI.game.combo / 4)); UI.game.score += pts; MU.SFX.coin(); el.remove();
      const s = document.getElementById('gS'), c = document.getElementById('gC'); if (s) s.textContent = UI.game.score; if (c) c.textContent = pts > 1 ? `Combo ×${pts}` : ''; },
    gBad: (d, el) => { if (!UI.game) return; UI.game.score = Math.max(0, UI.game.score - 3); UI.game.combo = 0; MU.SFX.wrong(); el.remove();
      const s = document.getElementById('gS'), c = document.getElementById('gC'); if (s) s.textContent = UI.game.score; if (c) c.textContent = 'Combo lost'; },
    endBreak: () => { clearTimeout(breathTimer); endGame(true); UI.brk = null; restartTick(); go('home'); },
    saveName: () => { const v = (document.getElementById('nm').value || '').trim(); if (!v) return; S().name = v.slice(0, 16); MU.save(); MU.toast('Saved'); render(); },
    toggleSound: () => { S().settings.sound = !S().settings.sound; MU.save(); render(); },
    exportCode: async () => { const code = btoa(unescape(encodeURIComponent(JSON.stringify(S()))));
      try { await navigator.clipboard.writeText(code); MU.toast('Code copied'); } catch (e) { const ta = document.getElementById('imp'); ta.value = code; ta.select(); MU.toast('Copy the code from the box'); } },
    importCode: () => { const raw = (document.getElementById('imp').value || '').trim(); if (!raw) return MU.toast('Paste a code first');
      try { const o = JSON.parse(decodeURIComponent(escape(atob(raw)))); if (!o || o.v !== 1) throw 0; localStorage.setItem('mu-save-v1', JSON.stringify(o)); MU.S = MU.load(); MU.save(); MU.toast('Progress loaded'); go('home'); }
      catch (e) { MU.toast("That code didn't work"); } },
    parentUnlock: async () => { const v = document.getElementById('ppw').value || ''; if (await sha256(v) === PARENT_HASH) { UI.parent = true; MU.toast('Parent controls unlocked'); render(); } else { MU.toast('Wrong password'); MU.SFX.wrong(); } },
    parentLock: () => { UI.parent = false; render(); },
    resetAsk: () => { if (!UI.parent) return; if (!resetArmed) { resetArmed = true; MU.toast('Tap again to confirm — this wipes all progress'); setTimeout(() => resetArmed = false, 4000); return; }
      MU.S = MU.fresh(); MU.save(); resetArmed = false; UI.parent = false; MU.toast('Reset complete'); boot(); },
    testUnlock: () => { if (!UI.parent) return; S().testUnlock = !S().testUnlock; MU.save(); MU.toast(S().testUnlock ? 'Test mode on' : 'Test mode off'); render(); },
    testCoins: () => { if (!UI.parent) return; S().coins += 500; MU.save(); MU.toast('+500 credits'); render(); },
    replayIntro: () => window.MU_FX && window.MU_FX.playIntro({ name: S().name, returning: true, sub: 'Your GCSE universe', onDone: () => { } })
  };

  document.addEventListener('click', (e) => { const el = e.target.closest('[data-a]'); if (!el) return; if (el.closest('.pad') && !el.classList.contains('go') && Date.now() - padDown < 1000) { e.preventDefault(); return; } const fn = A[el.dataset.a]; if (fn) { e.preventDefault(); fn(el.dataset, el); } });
  document.addEventListener('keydown', (e) => {
    if (e.target.id === 'txtin' && e.key === 'Enter') { e.preventDefault(); const fn = A[e.target.dataset.go]; if (fn) fn({}); return; }
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    const Q = UI.view === 'quiz' && UI.quiz, P = UI.view === 'speed' && UI.speed, k = e.key;
    const num = (fnKey, fnGo) => { if (/^[0-9]$/.test(k)) fnKey({ k }); else if (k === '-') fnKey({ k: '-' }); else if (k === '.') fnKey({ k: '.' }); else if (k === 'Backspace') fnKey({ k: 'del' }); else if (k === 'ArrowLeft') fnKey({ k: 'left' }); else if (k === 'ArrowRight') fnKey({ k: 'right' }); else if (k === 'Enter') fnGo(); };
    if (Q) { const q = Q.qs[Q.i]; if (Q.revealed) { if (k === 'Enter' || k === ' ') { e.preventDefault(); A.nextQ(); } return; }
      if (q.type === 'mc') { const n = '1234abcd'.indexOf(k.toLowerCase()); if (n >= 0 && q.options[n % 4] !== undefined) A.pick({ k: n % 4 }); return; } if (q.type === 'txt' || q.type === 'self') return; num(A.key, A.submit); }
    else if (P) { if (P.q.type === 'mc') { const n = '1234'.indexOf(k); if (n >= 0) A.spPick({ k: n }); return; } if (P.q.type === 'txt') return; num(A.spKey, A.spGo); }
    else if (UI.view === 'flash' && (k === ' ' || k === 'Enter')) { e.preventDefault(); A.flip(); }
  });
  window.addEventListener('online', render); window.addEventListener('offline', render);

  /* ---------- start-up ---------- */
  const boot = () => { UI.view = null; UI.tab = 'home'; const s = S();
    if (!MU.doneTopicIds().length) { UI.view = 'summary'; UI.summary = { ic: 'planet', kicker: 'Welcome', title: `Your universe, ${s.name}`, sub: 'Every subject is a world. Every world is built from its exam specification, grade 1 to grade 9. Mission 01 starts at the very beginning.',
      stats: [[s.coins, 'Credits'], ['0', 'Season tier'], ['8', 'Worlds']], next: 'startMission', nextData: 'data-id="pv"', nextLabel: 'Begin mission 01', alt: ['home', 'Explore first'] }; }
    else if (s.daily !== MU.today()) { UI.view = 'summary'; UI.summary = { ic: 'flame', kicker: 'Welcome back', title: s.name, sub: s.streak ? `${s.streak}-day streak. Keep it alive.` : 'Your daily briefing is ready.',
      stats: [[s.coins, 'Credits'], [s.streak, 'Streak'], [MU.tierOf(s.xp), 'Season tier']], next: 'startDaily', nextLabel: 'Start daily briefing', alt: ['home', 'Later'] }; }
    render(); };
  if (S().timer && S().timer.end < Date.now()) S().timer = null;
  restartTick();
  const returning = S().stats.answered > 0;
  if (window.MU_FX && !sessionStorage.getItem('mu-intro')) {
    try { sessionStorage.setItem('mu-intro', '1'); } catch (e) { }
    window.MU_FX.playIntro({ name: S().name, returning, sub: returning ? (S().streak ? `${S().streak}-day streak` : 'Ready when you are') : 'Your GCSE universe', onDone: boot });
  } else boot();

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    const hadSW = !!navigator.serviceWorker.controller; let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (!hadSW || reloaded) return; reloaded = true; location.reload(); });
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => { reg.update(); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update(); }); reg.addEventListener('updatefound', () => { const nw = reg.installing; nw && nw.addEventListener('statechange', () => { if (nw.state === 'installed' && navigator.serviceWorker.controller) MU.toast('Update downloaded — ready next launch'); }); }); }).catch(() => { });
  }
  window.__MU = { S: () => MU.S, UI, A, render };
})();
