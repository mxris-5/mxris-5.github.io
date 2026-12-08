/* Mario's Universe — screens (HTML templates). */
(() => {
  'use strict';
  const MU = window.MU;
  const { esc, icon } = MU;
  const UI = MU.UI = MU.UI || { tab: 'home', view: null, lockerTab: 'suit' };
  const S = () => MU.S;
  const label = (t) => `<div class="label">${esc(t)}</div>`;
  const btn = (a, text, opts = {}) => `<button class="btn ${opts.cls || ''}" data-a="${a}" ${opts.data || ''}>${opts.ic ? icon(opts.ic, 18) : ''}<span>${esc(text)}</span></button>`;
  MU.btn = btn;

  /* ---------- chrome ---------- */
  MU.topbar = () => {
    const tmr = S().timer ? `<button class="chip timer" data-a="openTimer">${icon('clock', 15)}<span id="tmr">--:--</span></button>` : '';
    return `<div class="topbar"><div class="in">
      <button class="av-mini" data-a="tab" data-t="locker" aria-label="Locker">${MU.ranger(30)}</button>
      <div class="grow wordmark">${esc(S().name)}'s Universe</div>${tmr}
      <span class="chip flame" title="Day streak">${icon('flame', 15)}${S().streak}</span>
      <span class="chip coin" title="Credits">${icon('coin', 15)}${S().coins}</span></div></div>`;
  };
  MU.nav = () => {
    const due = MU.dueKeys().length;
    const b = (t, ic, l, extra = '') => `<button data-a="tab" data-t="${t}" class="${UI.tab === t && !UI.view ? 'on' : ''}">${icon(ic, 22)}${l}${extra}</button>`;
    return `<div class="nav"><div class="in">${b('home', 'home', 'Home')}${b('map', 'planet', 'Worlds')}${b('review', 'review', 'Review', due ? `<span class="badge">${due}</span>` : '')}${b('locker', 'locker', 'Locker')}${b('more', 'more', 'More')}</div></div>`;
  };
  const offline = () => navigator.onLine ? '' : `<div class="offline">${icon('offline', 14)} Offline — all features except video</div>`;

  /* ---------- worlds grid ---------- */
  MU.worldsGrid = () => `<div class="worlds">${MU.SUBJECTS.map((s, i) => { const built = !!MU.world(s.id); const ps = built ? MU.pathStats(s.id) : null;
    return `<button class="world ${built ? 'open' : 'locked'}" data-a="${built ? 'world' : 'soonPlanet'}" data-s="${s.id}">${MU.planet3d(s, i % 3 === 0)}
      <div class="nm">${esc(s.planet)}</div><div class="sj">${esc(s.name)}</div><span class="st">${built ? `${ps.spec}/${ps.specTotal} spec points` : 'In construction'}</span></button>`; }).join('')}</div>`;

  /* ---------- home ---------- */
  MU.homeScreen = () => {
    const s = S(), h = new Date().getHours(); const greet = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
    const nm = MU.nextMission(), due = MU.dueKeys().length, ps = MU.pathStats('maths'), rk = MU.rankOf(s.sxp.maths || 0);
    const tier = MU.tierOf(s.xp), inTier = s.xp - tier * MU.XP_PER_TIER;
    let hero;
    if (!MU.doneTopicIds().length) hero = `<div class="panel hero deco"><div class="fan"></div><span class="tag">Start here</span><h1 style="margin-top:8px">Mission 01 — Place Value</h1><p class="dim">The first step on the path to grade 9. About 30 minutes, in short stages.</p><div class="spacer"></div>${btn('startMission', 'Begin mission', { ic: 'play', data: 'data-id="pv"' })}</div>`;
    else if (s.daily === MU.today()) hero = `<div class="panel hero teal deco"><span class="tag teal">Daily briefing</span><h2 style="margin-top:8px">Complete</h2><p class="dim">${s.streak}-day streak${s.shields ? ` · ${s.shields} shield${s.shields > 1 ? 's' : ''}` : ''}. Return tomorrow to extend it.</p></div>`;
    else hero = `<div class="panel hero deco"><div class="fan"></div><span class="tag">Daily briefing · 5 min</span><h1 style="margin-top:8px">Ten questions</h1><p class="dim">Keep your streak alive and earn credits.</p><div class="spacer"></div>${btn('startDaily', 'Start briefing', { ic: 'play' })}</div>`;
    let a;
    if (nm && nm.boss) a = `<button class="panel tap" data-a="bossIntro" data-r="${nm.rid}"><span class="tag red">Boss encounter</span><h2 style="margin-top:8px">${esc(nm.r.name)} Guardian</h2><p class="dim small">Ten exam questions. Defeat it to clear the region.</p></button>`;
    else if (nm) a = `<button class="panel tap" data-a="topic" data-id="${nm.t.id}"><span class="tag">Next mission</span><h2 style="margin-top:8px">${esc(nm.t.title)}</h2><p class="dim small">${esc(nm.t.blurb)} · Grade ${nm.t.grade}</p></button>`;
    else a = `<div class="panel"><span class="tag">All missions cleared</span><p class="dim small">New regions are being built. Keep your review going.</p></div>`;
    const nc = MU.world('cs') ? MU.nextMission('cs') : null;
    if (nc && nc.boss) a += `<button class="panel tap" data-a="bossIntro" data-r="${nc.rid}"><span class="tag red">Computer Science · Boss</span><h2 style="margin-top:8px">${esc(nc.r.name)} Guardian</h2><p class="dim small">Ten exam questions. Defeat it to clear the region.</p></button>`;
    else if (nc) a += `<button class="panel tap" data-a="topic" data-id="${nc.t.id}"><span class="tag">Next · Computer Science</span><h2 style="margin-top:8px">${esc(nc.t.title)}</h2><p class="dim small">${esc(nc.t.blurb)} · Grade ${nc.t.grade}</p></button>`;
    const ns = MU.world('science') ? MU.nextMission('science') : null;
    if (ns && ns.boss) a += `<button class="panel tap" data-a="bossIntro" data-r="${ns.rid}"><span class="tag red">Combined Science · Boss</span><h2 style="margin-top:8px">${esc(ns.r.name)} Guardian</h2><p class="dim small">Ten exam questions. Defeat it to clear the region.</p></button>`;
    else if (ns) a += `<button class="panel tap" data-a="topic" data-id="${ns.t.id}"><span class="tag">Next · Combined Science</span><h2 style="margin-top:8px">${esc(ns.t.title)}</h2><p class="dim small">${esc(ns.t.blurb)} · Grade ${ns.t.grade}</p></button>`;
    const ne = MU.world('englang') ? MU.nextMission('englang') : null;
    if (ne && ne.boss) a += `<button class="panel tap" data-a="bossIntro" data-r="${ne.rid}"><span class="tag red">English Language · Boss</span><h2 style="margin-top:8px">${esc(ne.r.name)} Guardian</h2><p class="dim small">Ten exam questions. Defeat it to clear the region.</p></button>`;
    else if (ne) a += `<button class="panel tap" data-a="topic" data-id="${ne.t.id}"><span class="tag">Next · English Language</span><h2 style="margin-top:8px">${esc(ne.t.title)}</h2><p class="dim small">${esc(ne.t.blurb)} · Grade ${ne.t.grade}</p></button>`;
    const nl = MU.world('englit') ? MU.nextMission('englit') : null;
    if (nl && nl.boss) a += `<button class="panel tap" data-a="bossIntro" data-r="${nl.rid}"><span class="tag red">English Literature · Boss</span><h2 style="margin-top:8px">${esc(nl.r.name)} Guardian</h2><p class="dim small">Ten exam questions. Defeat it to clear the region.</p></button>`;
    else if (nl) a += `<button class="panel tap" data-a="topic" data-id="${nl.t.id}"><span class="tag">Next · English Literature</span><h2 style="margin-top:8px">${esc(nl.t.title)}</h2><p class="dim small">${esc(nl.t.blurb)} · Grade ${nl.t.grade}</p></button>`;
    const nf = MU.world('french') ? MU.nextMission('french') : null;
    if (nf && nf.boss) a += `<button class="panel tap" data-a="bossIntro" data-r="${nf.rid}"><span class="tag red">French · Boss</span><h2 style="margin-top:8px">${esc(nf.r.name)} Guardian</h2><p class="dim small">Ten exam questions. Defeat it to clear the region.</p></button>`;
    else if (nf) a += `<button class="panel tap" data-a="topic" data-id="${nf.t.id}"><span class="tag">Next · French</span><h2 style="margin-top:8px">${esc(nf.t.title)}</h2><p class="dim small">${esc(nf.t.blurb)} · Grade ${nf.t.grade}</p></button>`;
    const nr = MU.world('rs') ? MU.nextMission('rs') : null;
    if (nr && nr.boss) a += `<button class="panel tap" data-a="bossIntro" data-r="${nr.rid}"><span class="tag red">Religious Studies · Boss</span><h2 style="margin-top:8px">${esc(nr.r.name)} Guardian</h2><p class="dim small">Ten exam questions. Defeat it to clear the region.</p></button>`;
    else if (nr) a += `<button class="panel tap" data-a="topic" data-id="${nr.t.id}"><span class="tag">Next · Religious Studies</span><h2 style="margin-top:8px">${esc(nr.t.title)}</h2><p class="dim small">${esc(nr.t.blurb)} · Grade ${nr.t.grade}</p></button>`;
    const nh = MU.world('history') ? MU.nextMission('history') : null;
    if (nh && nh.boss) a += `<button class="panel tap" data-a="bossIntro" data-r="${nh.rid}"><span class="tag red">History · Boss</span><h2 style="margin-top:8px">${esc(nh.r.name)} Guardian</h2><p class="dim small">Ten exam questions. Defeat it to clear the region.</p></button>`;
    else if (nh) a += `<button class="panel tap" data-a="topic" data-id="${nh.t.id}"><span class="tag">Next · History</span><h2 style="margin-top:8px">${esc(nh.t.title)}</h2><p class="dim small">${esc(nh.t.blurb)} · Grade ${nh.t.grade}</p></button>`;
    const ph = MU.world('history') ? MU.pathStats('history') : null;
    const pc = MU.world('cs') ? MU.pathStats('cs') : null, pe = MU.world('englang') ? MU.pathStats('englang') : null, pf = MU.world('french') ? MU.pathStats('french') : null, pr = MU.world('rs') ? MU.pathStats('rs') : null, pl = MU.world('englit') ? MU.pathStats('englit') : null;
    const last = MU.doneTopicIds().slice(-1)[0];
    const b = due ? `<button class="panel tap" data-a="startReview"><span class="tag teal">Review</span><h2 style="margin-top:8px">${due} question${due === 1 ? '' : 's'} due</h2><p class="dim small">Lock in what you learned before it fades.</p></button>`
      : last ? `<button class="panel tap" data-a="speed" data-id="${last}"><span class="tag teal">Time trial</span><h2 style="margin-top:8px">Beat your record</h2><p class="dim small">60 seconds of ${esc(MU.findTopic(last).t.title)}. Record: ${s.ghosts[last] || 0}</p></button>` : '';
    return `${offline()}<div class="hubhead"><div class="kicker">${greet}</div><h1 class="brand"><span>${esc(s.name)}'s</span><span>UNIVERSE</span></h1><div class="hubrule"><i></i></div></div>
      <div class="stack" style="margin-top:18px">${hero}</div>
      ${label('Choose your world')}${MU.worldsGrid()}
      ${label('Your missions')}<div class="stack">${a}${b}</div>
      ${label('Progress')}<div class="stack">
        <button class="panel tap" data-a="world" data-s="maths"><div class="row"><div class="grow"><span class="tag">Maths · Edexcel</span><h2 style="margin-top:6px">${ps.spec} of ${ps.specTotal} spec points</h2></div><b class="gold" style="font-family:var(--display);font-size:22px">${ps.pct}%</b></div>
          <div class="bar"><i style="width:${ps.pct}%"></i></div><p class="dim small" style="margin-top:8px">${ps.done} of ${ps.total} missions · ${rk[0]} rank · Highest grade cleared ${ps.top}</p></button>
        ${pc ? `<button class="panel tap" data-a="world" data-s="cs"><div class="row"><div class="grow"><span class="tag">Computer Science · OCR</span><h2 style="margin-top:6px">${pc.spec} of ${pc.specTotal} spec sections</h2></div><b class="gold" style="font-family:var(--display);font-size:22px">${pc.pct}%</b></div>
          <div class="bar"><i style="width:${pc.pct}%"></i></div><p class="dim small" style="margin-top:8px">${pc.done} of ${pc.total} missions · ${MU.rankOf(s.sxp.cs || 0)[0]} rank · Highest grade cleared ${pc.top}</p></button>` : ''}
        ${pe ? `<button class="panel tap" data-a="world" data-s="englang"><div class="row"><div class="grow"><span class="tag">English Language · AQA</span><h2 style="margin-top:6px">${pe.spec} of ${pe.specTotal} skills</h2></div><b class="gold" style="font-family:var(--display);font-size:22px">${pe.pct}%</b></div>
          <div class="bar"><i style="width:${pe.pct}%"></i></div><p class="dim small" style="margin-top:8px">${pe.done} of ${pe.total} missions · ${MU.rankOf(s.sxp.englang || 0)[0]} rank · Highest grade cleared ${pe.top}</p></button>` : ''}
        ${pl ? `<button class="panel tap" data-a="world" data-s="englit"><div class="row"><div class="grow"><span class="tag">English Literature · AQA</span><h2 style="margin-top:6px">${pl.spec} of ${pl.specTotal} spec points</h2></div><b class="gold" style="font-family:var(--display);font-size:22px">${pl.pct}%</b></div>
          <div class="bar"><i style="width:${pl.pct}%"></i></div><p class="dim small" style="margin-top:8px">${pl.done} of ${pl.total} missions · ${MU.rankOf(s.sxp.englit || 0)[0]} rank · Highest grade cleared ${pl.top}</p></button>` : ''}
        ${pf ? `<button class="panel tap" data-a="world" data-s="french"><div class="row"><div class="grow"><span class="tag">French · AQA Foundation</span><h2 style="margin-top:6px">${pf.spec} of ${pf.specTotal} spec points</h2></div><b class="gold" style="font-family:var(--display);font-size:22px">${pf.pct}%</b></div>
          <div class="bar"><i style="width:${pf.pct}%"></i></div><p class="dim small" style="margin-top:8px">${pf.done} of ${pf.total} missions · ${MU.rankOf(s.sxp.french || 0)[0]} rank · Highest grade cleared ${pf.top}</p></button>` : ''}
        ${pr ? `<button class="panel tap" data-a="world" data-s="rs"><div class="row"><div class="grow"><span class="tag">Religious Studies · Edexcel A</span><h2 style="margin-top:6px">${pr.spec} of ${pr.specTotal} spec points</h2></div><b class="gold" style="font-family:var(--display);font-size:22px">${pr.pct}%</b></div>
          <div class="bar"><i style="width:${pr.pct}%"></i></div><p class="dim small" style="margin-top:8px">${pr.done} of ${pr.total} missions · ${MU.rankOf(s.sxp.rs || 0)[0]} rank · Highest grade cleared ${pr.top}</p></button>` : ''}
        ${ph ? `<button class="panel tap" data-a="world" data-s="history"><div class="row"><div class="grow"><span class="tag">History · Edexcel 1HI0</span><h2 style="margin-top:6px">${ph.spec} of ${ph.specTotal} spec points</h2></div><b class="gold" style="font-family:var(--display);font-size:22px">${ph.pct}%</b></div>
          <div class="bar"><i style="width:${ph.pct}%"></i></div><p class="dim small" style="margin-top:8px">${ph.done} of ${ph.total} missions · ${MU.rankOf(s.sxp.history || 0)[0]} rank · Highest grade cleared ${ph.top}</p></button>` : ''}
        <button class="panel tap" data-a="tab" data-t="season"><div class="row"><div class="grow"><span class="tag">Season 1</span><h2 style="margin-top:6px">Tier ${tier}</h2></div><span class="dim small">${MU.XP_PER_TIER - inTier} XP to next</span></div><div class="bar"><i style="width:${Math.round(100 * inTier / MU.XP_PER_TIER)}%"></i></div></button>
      </div>
      ${label('Tools')}<div class="row">${S().timer ? btn('openTimer', 'Focus on — stop?', { cls: 'line', ic: 'clock' }) : btn('startTimer', 'Focus 25', { cls: 'line', ic: 'clock' })}${btn('breakRoom', 'Break room', { cls: 'line', ic: 'wind' })}</div>`;
  };

  MU.mapScreen = () => `<div class="hubhead"><div class="kicker">Navigation</div><h1 style="margin-top:8px">Your worlds</h1><p class="dim">One world per subject. Each is built from its exam board specification, from grade 1 to grade 9.</p></div>${label('Subjects')}${MU.worldsGrid()}`;

  /* ---------- world (subject path) ---------- */
  MU.worldScreen = (sid) => {
    const s = MU.subj(sid), w = MU.world(sid), ps = MU.pathStats(sid); let n = 0;
    const regions = w.regions.map((r, ri) => { const rs = MU.regionStats(r);
      const nodes = r.topics.map((t, i) => { n++;
        if (t.soon) return `<button class="node soon" data-a="soonTopic"><div class="dia"><span>${icon('lock', 15)}</span></div><div class="grow"><div class="tt">${esc(t.title)}</div><div class="meta">Grade ${t.grade} · in construction</div><div class="spec">${(t.spec || []).join(' · ')}</div></div></button>`;
        const done = MU.topicDone(t.id), open = MU.unlocked(sid, r.id, i), next = open && !done;
        return `<button class="node ${done ? 'done' : next ? 'next' : 'locked'}" data-a="${open ? 'topic' : 'lockedTopic'}" data-id="${t.id}"><div class="dia"><span>${done ? icon('check', 18) : open ? String(n).padStart(2, '0') : icon('lock', 15)}</span></div>
          <div class="grow"><div class="tt">${esc(t.title)}</div><div class="meta">Grade ${t.grade}${done ? ' · cleared' : ''}</div><div class="spec">${(t.spec || []).join(' · ')}</div></div></button>`; }).join('');
      const allBuilt = r.topics.every(t => !t.soon), allDone = S().testUnlock || (allBuilt && r.topics.every(t => MU.topicDone(t.id)));
      const boss = allBuilt ? `<button class="node boss ${S().bosses[r.id] ? 'done' : ''}" data-a="${allDone ? 'bossIntro' : 'lockedBoss'}" data-r="${r.id}"><div class="dia"><span>${icon('sword', 18)}</span></div><div class="grow"><div class="tt">Region Guardian</div><div class="meta">${S().bosses[r.id] ? 'Defeated' : allDone ? 'Ready to fight' : 'Clear every mission to unlock'}</div></div></button>` : '';
      return `<div class="label">Region ${String(ri + 1).padStart(2, '0')}</div><div class="region-head"><h2>${esc(r.name)}</h2><span class="tag">Grades ${r.grades} · ${rs.d}/${rs.n}</span></div><div class="path">${nodes}${boss}</div>`; }).join('');
    return `<div class="stack"><div class="row"><button class="iconbtn" data-a="tab" data-t="map">${icon('left', 18)}</button><span class="tag">${esc(s.board)}</span></div>
      <div class="panel hero deco"><div class="row"><div style="width:96px">${MU.planet3d(s, true)}</div><div class="grow"><h1>${esc(s.planet)}</h1><p class="dim">${esc(s.name)}</p></div></div>
        <div class="spacer"></div><div class="row"><span class="grow small">${ps.spec} of ${ps.specTotal} specification points</span><b class="gold">${ps.pct}%</b></div><div class="bar"><i style="width:${ps.pct}%"></i></div>
        <p class="dim small" style="margin-top:8px">${ps.done} of ${ps.total} missions. The path climbs from grade 1 to grade ${sid === 'french' ? '5 (the top Foundation grade)' : '9'} — every point in the specification is on it.</p></div>${MU.PAPERS_BY[sid] ? MU.examHall(sid) : ''}</div>${regions}`;
  };



  /* ---------- answer box with a text cursor ---------- */
  /* ---------- reading extracts (English) and model answers ---------- */
  MU.extract = (text, from, title) => { if (!text) return ''; const n0 = from == null ? 1 : from;
    return `<div class="extract">${title ? `<div class="xt">${esc(title)}</div>` : ''}${String(text).split('\n').map((l, i) => `<div class="xl">${n0 ? `<i>${n0 + i}</i>` : ''}<span>${esc(l)}</span></div>`).join('')}</div>`; };
  MU.models = (ms) => (ms || []).map((m, i) => `<div class="panel model"><span class="tag">${esc(m.label)}</span><p class="mtext" ${m.fr ? 'lang="fr"' : ''}>${esc(m.text)}</p>${m.fr ? `<div class="row" style="margin:6px 0">${btn('sayModelN', 'Hear it', { cls: 'sm line', ic: 'sound', data: `data-k="${i}"` })}${btn('sayModelN', 'Slow', { cls: 'sm line', data: `data-k="${i}" data-slow="1"` })}</div>` : ''}${m.why ? `<p class="small"><b class="gold">Why it scores:</b> ${esc(m.why)}</p>` : ''}</div>`).join('');

  MU.ansInner = (o, live) => { const s = o.input || '', c = o.caret == null ? s.length : Math.min(o.caret, s.length); const car = live ? '<i class="caret"></i>' : '';
    if (!s) return `${car}<span class="ph">Enter answer</span>`;
    return Array.from(s).map((ch, i) => (i === c ? car : '') + `<span class="ch" data-i="${i}">${esc(ch)}</span>`).join('') + (c >= s.length ? car : ''); };

  /* ---------- learn ---------- */
  MU.learnScreen = () => { const Lr = UI.learn, t = MU.findTopic(Lr.tid).t, L = MU.learnFor(Lr.tid), ex = L.example;
    return `<div class="stack">${Lr.mission ? MU.missionBar() : `<div class="row"><button class="iconbtn" data-a="topic" data-id="${t.id}">${icon('x', 18)}</button><span class="tag">Learn</span></div>`}
      <div class="row"><div class="grow"><div class="kicker">Learn · 2-minute read</div><h1 style="margin-top:8px">${esc(t.title)}</h1></div><button class="iconbtn" data-a="speakLearn" aria-label="Read aloud">${icon('sound', 18)}</button></div>
      <div class="panel learn">${L.read.map(p => `<p>${esc(p)}</p>`).join('')}</div>${L.code ? `<pre class="code">${esc(L.code)}</pre>` : ''}${L.text ? MU.extract(L.text, 1, L.textTitle) : ''}${L.models ? `<div class="label">Model answers</div>${MU.models(L.models)}` : ''}
      ${ex ? `<div class="panel learn ex"><span class="tag">Worked example</span><p class="exq">${esc(ex.q)}</p>${ex.code ? `<pre class="code">${esc(ex.code)}</pre>` : ''}<ol>${ex.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p class="gold"><b>Answer: ${esc(ex.a)}</b></p></div>` : ''}
      ${L.watch ? `<div class="panel learn small"><b class="gold">Watch out:</b> ${esc(L.watch)}</div>` : ''}
      ${btn('learnDone', Lr.mission ? 'Got it — next step' : 'Done', { ic: 'right' })}</div>`; };
  /* ---------- in-app web viewer ---------- */
  MU.srcList = (list) => list.map((x, i) => x.embed
    ? `<button class="panel tap srcrow" data-a="openWeb" data-u="${esc(x.url)}" data-n="${esc(x.name)}"><div class="grow"><b>${esc(x.name)}</b><div class="dim small">${esc(x.note)}</div></div>${icon('right', 18)}</button>`
    : `<a class="panel tap srcrow" href="${esc(x.url)}" target="_blank" rel="noopener"><div class="grow"><b>${esc(x.name)}</b><div class="dim small">${esc(x.note)}</div></div><span class="tag">Opens outside</span></a>`).join('');
  MU.webScreen = () => { const W = UI.web;
    const body = navigator.onLine ? `<div class="webwrap"><div class="webload dim small">Loading ${esc(W.name)}…</div><iframe class="webframe" src="${esc(W.url)}" title="${esc(W.name)}" allow="fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`
      : `<div class="panel center"><p>${icon('offline', 18)} You're offline. This page needs internet.</p></div>`;
    return `<div class="webbar"><button class="iconbtn" data-a="closeWeb" aria-label="Back">${icon('left', 18)}</button><div class="grow"><b>${esc(W.name)}</b><div class="tiny dim">Inside Mario's Universe</div></div>
      <a class="iconbtn" href="${esc(W.url)}" target="_blank" rel="noopener" aria-label="Open in browser" title="Open in browser">${icon('right', 16)}</a></div>${body}`; };

  /* ---------- exam hall ---------- */
  MU.PAPERS = [
    { name: 'Paper 1 · Non-calculator', note: 'Every Edexcel Higher Paper 1 with mark schemes and video solutions', url: 'https://www.physicsandmathstutor.com/past-papers/gcse-maths/edexcel-paper-1/', embed: true },
    { name: 'Paper 2 · Calculator', note: 'Every Edexcel Higher Paper 2 with mark schemes', url: 'https://www.physicsandmathstutor.com/past-papers/gcse-maths/edexcel-paper-2/', embed: true },
    { name: 'Paper 3 · Calculator', note: 'Every Edexcel Higher Paper 3 with mark schemes', url: 'https://www.physicsandmathstutor.com/past-papers/gcse-maths/edexcel-paper-3/', embed: true },
    { name: 'Questions by topic', note: 'Real Edexcel questions sorted by topic', url: 'https://www.physicsandmathstutor.com/maths-revision/gcse-questions-edexcel/', embed: true },
    { name: 'Corbettmaths practice papers', note: 'Exam-style papers and 5-a-day', url: 'https://corbettmaths.com/contents/', embed: true },
    { name: 'Maths Genie', note: 'Past papers by grade with video solutions', url: 'https://www.mathsgenie.co.uk/papers.php', embed: false }
  ];
  MU.examHall = (sid = 'maths') => { const done = MU.doneIn(sid).length, mocks = (sid === 'maths' ? S().mocks : (S().mocksBy || {})[sid]) || [], best = mocks.reduce((b, m) => Math.max(b, Math.round(100 * m.marks / m.of)), 0);
    return `<div class="label">Exam hall</div><div class="panel deco"><div class="row">${icon('pen', 26)}<div class="grow"><h3 style="margin:0">Mock paper</h3><p class="dim small">12 exam-style questions from every mission you've cleared, with marks. Aim for about a minute per mark.</p></div></div>
      ${done >= 3 || S().testUnlock ? btn('mockPaper', 'Sit a mock paper', { ic: 'play', data: `data-s="${sid}"` }) : `<p class="small gold">Clear ${3 - done} more mission${3 - done > 1 ? 's' : ''} to unlock.</p>`}
      ${mocks.length ? `<p class="dim small" style="margin-top:8px">${mocks.length} sat · best ${best}% · last ${mocks[mocks.length - 1].marks}/${mocks[mocks.length - 1].of} marks</p>` : ''}</div>
      <button class="panel tap" data-a="papers" data-s="${sid}"><div class="row">${icon('book', 26)}<div class="grow"><h3 style="margin:0">Past-paper vault</h3><p class="dim small">Real ${sid === 'cs' ? 'OCR' : sid === 'englang' || sid === 'englit' || sid === 'french' ? 'AQA' : 'Edexcel'} papers and mark schemes, opened inside the app.</p></div>${icon('right', 18)}</div></button>${sid === 'french' ? `<button class="panel tap" data-a="writeHub" data-s="french"><div class="row">${icon('clock', 26)}<div class="grow"><h3 style="margin:0">Writing studio</h3><p class="dim small">Timed Paper 4 practice: photo sentences, 50 words, translation, 90 words. Then mark yourself.</p></div>${icon('right', 18)}</div></button>` : ''}${sid === 'englit' ? `<button class="panel tap" data-a="writeHub" data-s="englit"><div class="row">${icon('clock', 26)}<div class="grow"><h3 style="margin:0">Essay studio</h3><p class="dim small">Timed essays for every question type — plan, write against the clock, then mark yourself against the AO checklist.</p></div>${icon('right', 18)}</div></button>` : ''}${sid === 'englang' ? `<button class="panel tap" data-a="writeHub"><div class="row">${icon('clock', 26)}<div class="grow"><h3 style="margin:0">Writing studio</h3><p class="dim small">Timed Question 5 practice: plan, write against the clock, then mark yourself.</p></div>${icon('right', 18)}</div></button>` : ''}${sid === 'rs' ? `<button class="panel tap" data-a="writeHub" data-s="rs"><div class="row">${icon('clock', 26)}<div class="grow"><h3 style="margin:0">12-mark studio</h3><p class="dim small">Timed (d) answers: plan, write for 12 minutes, then mark yourself against the checklist. Scores are saved.</p></div>${icon('right', 18)}</div></button>
      <button class="panel tap" data-a="rsMockHub"><div class="row">${icon('pen', 26)}<div class="grow"><h3 style="margin:0">Mini mock papers</h3><p class="dim small">One full exam question, (a) to (d), 24 marks in about 25 minutes. Write, then mark each part.</p></div>${icon('right', 18)}</div></button>` : ''}${sid === 'history' ? `<button class="panel tap" data-a="writeHub" data-s="history"><div class="row">${icon('clock', 26)}<div class="grow"><h3 style="margin:0">Essay studio</h3><p class="dim small">Timed 8, 12 and 16-mark answers for all three papers: plan with the scaffold, write against the clock, then mark yourself. Scores are saved.</p></div>${icon('right', 18)}</div></button>
      <button class="panel tap" data-a="rsMockHub" data-s="history"><div class="row">${icon('pen', 26)}<div class="grow"><h3 style="margin:0">Mini mock papers</h3><p class="dim small">One exam section at a time in the real 2025 format — sources included. Write each part, then mark it against the model.</p></div>${icon('right', 18)}</div></button>` : ''}`; };
  MU.PAPERS_BY = { maths: MU.PAPERS, cs: [
    { name: 'Paper 1 · Computer systems', note: 'Every OCR J277/01 paper with mark schemes', url: 'https://www.physicsandmathstutor.com/past-papers/gcse-computer-science/ocr-paper-1/', embed: true },
    { name: 'Paper 2 · Algorithms & programming', note: 'Every OCR J277/02 paper with mark schemes', url: 'https://www.physicsandmathstutor.com/past-papers/gcse-computer-science/ocr-paper-2/', embed: true },
    { name: 'Revision notes · Computer systems', note: 'Notes and questions for Paper 1 topics', url: 'https://www.physicsandmathstutor.com/computer-science-revision/gcse-ocr/computer-systems/', embed: true },
    { name: 'Revision notes · Algorithms & programming', note: 'Notes and questions for Paper 2 topics', url: 'https://www.physicsandmathstutor.com/computer-science-revision/gcse-ocr/computational-thinking-algorithms-and-programming/', embed: true },
    { name: 'OCR J277 home page', note: 'The official specification and sample papers (opens separately)', url: 'https://www.ocr.org.uk/qualifications/gcse/computer-science-j277-from-2020/', embed: false }
  ], science: [
    { name: 'Paper 1 · Biology 1', note: 'Edexcel 1SC0/1BH papers with mark schemes (Topics 1–5)', url: 'https://www.physicsandmathstutor.com/past-papers/gcse-science/edexcel-biology-1/', embed: true },
    { name: 'Paper 2 · Biology 2', note: 'Edexcel 1SC0/2BH papers with mark schemes (Topics 1, 6–9)', url: 'https://www.physicsandmathstutor.com/past-papers/gcse-science/edexcel-biology-2/', embed: true },
    { name: 'Paper 3 · Chemistry 1', note: 'Edexcel 1SC0/1CH papers with mark schemes (Topics 1–4)', url: 'https://www.physicsandmathstutor.com/past-papers/gcse-science/edexcel-chemistry-1/', embed: true },
    { name: 'Paper 4 · Chemistry 2', note: 'Edexcel 1SC0/2CH papers with mark schemes (Topics 1, 6–8)', url: 'https://www.physicsandmathstutor.com/past-papers/gcse-science/edexcel-chemistry-2/', embed: true },
    { name: 'Paper 5 · Physics 1', note: 'Edexcel 1SC0/1PH papers with mark schemes (Topics 1–6)', url: 'https://www.physicsandmathstutor.com/past-papers/gcse-science/edexcel-physics-1/', embed: true },
    { name: 'Paper 6 · Physics 2', note: 'Edexcel 1SC0/2PH papers with mark schemes (Topics 1, 8–15)', url: 'https://www.physicsandmathstutor.com/past-papers/gcse-science/edexcel-physics-2/', embed: true },
    { name: 'Pearson Edexcel Combined Science', note: 'The official specification PDF (opens separately)', url: 'https://qualifications.pearson.com/content/dam/pdf/GCSE/Science/2016/Specification/gcse-combinedscience-spec.pdf', embed: false }
  ] };
  MU.PAPERS_BY.englang = [
    { name: 'Paper 1 · Explorations in creative reading and writing', note: 'Every AQA 8700/1 paper, insert and mark scheme', url: 'https://www.physicsandmathstutor.com/past-papers/gcse-english-language/aqa-paper-1', embed: true },
    { name: 'Paper 2 · Writers\' viewpoints and perspectives', note: 'Every AQA 8700/2 paper, insert and mark scheme', url: 'https://www.physicsandmathstutor.com/past-papers/gcse-english-language/aqa-paper-2', embed: true },
    { name: 'AQA: the 2026 changes', note: 'What changed in the questions from summer 2026 (opens separately)', url: 'https://www.aqa.org.uk/english-language-changes', embed: false },
    { name: 'AQA 8700 assessment resources', note: 'Official papers, mark schemes and the 2026 sample papers (opens separately)', url: 'https://www.aqa.org.uk/subjects/english/gcse/english-8700/assessment-resources', embed: false }
  ];
  MU.PAPERS_BY.french = (window.FRQ && window.FRQ.PAPERS) || [];
  MU.PAPERS_BY.rs = (window.RSQ && window.RSQ.PAPERS) || [];
  MU.PAPERS_BY.history = (window.HISTQ && window.HISTQ.PAPERS) || [];
  MU.PAPERS_BY.englit = [
    { name: 'Paper 1 · Shakespeare and the 19th-century novel', note: 'Every AQA 8702/1 paper with mark schemes (PMT)', url: 'https://www.physicsandmathstutor.com/?p=14244', embed: true },
    { name: 'AQA 8702 assessment resources', note: 'Official Paper 1 and Paper 2 question papers, mark schemes and examiner reports (opens separately)', url: 'https://www.aqa.org.uk/subjects/english/gcse/english-literature-8702/assessment-resources', embed: false },
    { name: 'AQA 8702 specification at a glance', note: 'The official exam format (opens separately)', url: 'https://www.aqa.org.uk/subjects/english/gcse/english-literature-8702/specification/specification-at-a-glance', embed: false },
    { name: 'PMT · AQA GCSE English revision', note: 'Notes and past questions for every set text', url: 'https://www.physicsandmathstutor.com/english-revision/gcse-aqa/', embed: true }
  ];
  const PAPER_INFO = {
    history: { tag: 'Edexcel 1HI0 · from 2025', about: 'Three papers. Paper 1 (1 h 20, 52 marks, 30%): the Western Front (Q1a, Q1b, Q2a, Q2b) and Medicine in Britain (Q3, Q4, then Q5 or Q6 with 4 SPaG marks). Paper 2 (1 h 50, 64 marks, 40%): Booklet P, the Cold War (Q1a, Q1b, Q2, Q3), and Booklet B, Henry VIII (Q1a, Q1b, Q2, then Q3 or Q4). Paper 3 (1 h 30, 52 marks, 30%): Weimar and Nazi Germany (Q1, Q2a or Q2b, Q3a–d with 4 SPaG marks).', how: 'papers from 2024 and earlier are still great practice, but from 2025 the first question on Paper 1 and Paper 2B is split into two 2-mark parts, Paper 2P Q1 into two 4-mark parts, and Paper 3 Q2 gives a choice. Time yourself, mark with the mark scheme, then read the examiners\' report.', cr: 'Papers © Pearson Education Ltd, opened from qualifications.pearson.com and the sites shown.' },
    rs: { tag: 'Edexcel 1RA0 · RS A', about: 'Paper 1 Christianity (1h 45, 102 marks, 50%), Paper 2 Islam (50 min, 51 marks, 25%) and Paper 4 St Mark\'s Gospel (50 min, 51 marks, 25%). Every question has four parts: (a) 3, (b) 4, (c) 5 and (d) 12 marks, plus SPaG on some (d) questions.', how: 'sit one full question at a time with a timer (about a minute per mark), mark it with the mark scheme, then read the examiners\' report to see what top answers did. Redo the missions for anything you dropped marks on.', cr: 'Papers © Pearson Education Ltd, opened from qualifications.pearson.com.' },
    french: { tag: 'AQA 8652 · Foundation', about: 'Four papers, each 25%: Listening (35 min, 40 marks, includes dictation), Speaking (7–9 min + 15 min prep, 50 marks), Reading (45 min, 50 marks, includes translation into English) and Writing (1 h 10, 50 marks). All at Foundation tier: grades 1–5.', how: 'these are AQA\'s official sample papers for the new 8652 exam. Do one paper with a timer, mark it with the mark scheme, then redo the missions for every question you dropped marks on. Old 8658 papers are a different format — don\'t use them as a model.', cr: 'Papers © AQA, opened from aqa.org.uk.' },
    maths: { tag: 'Edexcel 1MA1 · Higher', about: 'Three papers in the real exam, 80 marks each, 1 hour 30 minutes. Paper 1 has no calculator.', how: 'do a paper with a timer, then mark it with the mark scheme. Write down every topic you dropped marks on and do that mission again.', cr: 'Papers © Pearson Edexcel, hosted by the sites shown.' },
    cs: { tag: 'OCR J277', about: 'Two papers in the real exam, 80 marks each, 1 hour 30 minutes. No calculator. Paper 2 Section B is programming, written in OCR Exam Reference Language or a high-level language.', how: 'do a paper with a timer, then mark it with the mark scheme. Write down every topic you dropped marks on and do that mission again.', cr: 'Papers © OCR, hosted by the sites shown.' },
    englit: { tag: 'AQA 8702', about: 'Two closed-book papers. Paper 1 (1 h 45, 64 marks, 40%): Macbeth (30 + 4 for SPaG) and A Christmas Carol (30), each starting from a printed extract. Paper 2 (2 h 15, 96 marks, 60%): Animal Farm (30 + 4, choice of two questions, no extract), a Love and Relationships comparison (30), and unseen poetry (24 + 8).', how: 'on each paper, find the questions on Macbeth, A Christmas Carol, Animal Farm and Love and Relationships — skip the other set texts. Time yourself, then mark with the mark scheme and the Essay studio checklist.', cr: 'Papers © AQA, hosted by the sites shown.' },
    englang: { tag: 'AQA 8700', about: 'Two papers, each 1 hour 45 minutes and 80 marks (50% each). Paper 1: one fiction extract + creative writing. Paper 2: two non-fiction texts (19th century + modern) + viewpoint writing.', how: 'past papers before 2026 still work for practice — but on Paper 1, Q1 is now four multiple-choice questions, Q3 names one effect, Q4 has no "student", and Q5 narrative is often a story opening. Do Q5 in the Writing studio, then mark it.', cr: 'Papers © AQA, hosted by the sites shown.' },
    science: { tag: 'Edexcel 1SC0 · Higher', about: 'Six papers in the real exam — two each for Biology, Chemistry and Physics. Each is 1 hour 10 minutes and 60 marks. You get a double grade, from 9-9 down to 1-1. Calculators allowed. Physics papers come with an equation sheet, but many equations must be learnt.', how: 'do a paper with a timer (just over a minute per mark), then mark it with the mark scheme. Write down every topic you dropped marks on and do that mission again. Always sit the Higher (H) papers.', cr: 'Papers © Pearson Edexcel, hosted by the sites shown.' } };
  MU.papersScreen = () => { const sid = UI.papersSid || 'maths', I = PAPER_INFO[sid];
    return `<div class="stack"><div class="row"><button class="iconbtn" data-a="world" data-s="${sid}">${icon('left', 18)}</button><span class="tag">${I.tag}</span></div>
    <div class="panel hero deco"><div class="fan"></div><span class="tag">Past-paper vault</span><h1 style="margin-top:8px">Real exam papers</h1><p class="dim">${I.about}</p></div>
    <div class="panel small"><b>How to use them:</b> ${I.how}</div>
    ${MU.srcList(MU.PAPERS_BY[sid])}<p class="dim tiny center">${I.cr}</p></div>`; };

  /* ---------- topic ---------- */
  MU.topicScreen = (tid) => {
    const ft = MU.findTopic(tid), t = ft.t, m = S().missions[tid];
    return `<div class="stack"><div class="row"><button class="iconbtn" data-a="world" data-s="${ft.sid}">${icon('left', 18)}</button><span class="tag">${esc(MU.subj(ft.sid).planet)}</span></div>
      <div class="panel hero deco"><div class="fan"></div><span class="tag">Grade ${t.grade} · ${(t.spec || []).join(' · ')}</span><h1 style="margin-top:8px">${esc(t.title)}</h1><p class="dim">${esc(t.blurb)}</p>
        ${m && m.done ? `<p class="small gold">Cleared · best exam score ${m.best}/${m.of}</p>` : ''}</div>
      ${btn('startMission', m && m.done ? 'Replay mission' : 'Begin mission', { ic: 'play', data: `data-id="${tid}"` })}
      <p class="dim small center">Warm-up · Learn · each video then its quiz · Key cards · Flashcards · Exam questions</p>
      <div class="row">${btn('speed', 'Time trial', { cls: 'line', ic: 'bolt', data: `data-id="${tid}"` })}${btn('flashOnly', 'Flashcards', { cls: 'line', ic: 'cards', data: `data-id="${tid}"` })}</div>
      <div class="row">${MU.learnFor(tid) ? btn('learnOnly', 'Learn', { cls: 'line', ic: 'book', data: `data-id="${tid}"` }) : ''}${btn('cardsOnly', 'Key cards', { cls: 'line', ic: 'book', data: `data-id="${tid}"` })}${btn('practice', 'Practice', { cls: 'line', ic: 'pen', data: `data-id="${tid}"` })}</div>
      ${t.writing ? btn('writeHub', ft.sid === 'rs' ? 'Timed 12-marker · 12-mark studio' : ft.sid === 'history' ? 'Timed answer · Essay studio' : 'Timed writing · Writing studio', { cls: 'line', ic: 'clock', data: ft.sid === 'englang' ? `data-p="${t.writing}"` : `data-s="${ft.sid}"` }) : ''}
      <p class="dim small center">Time-trial record: ${S().ghosts[tid] || 0}</p>
      ${t.sources ? `<div class="label">Exam practice</div><p class="dim small">Real exam questions on these sites — they open right here in the app (needs internet).</p>${MU.srcList(t.sources)}` : ''}</div>`;
  };

  /* ---------- quiz ---------- */
  const pad = (a, go) => `<div class="pad">${['7', '8', '9'].map(k => `<button data-a="${a}" data-k="${k}">${k}</button>`).join('')}<button class="del" data-a="${a}" data-k="del" aria-label="Delete">${icon('left', 20)}</button>
    ${['4', '5', '6'].map(k => `<button data-a="${a}" data-k="${k}">${k}</button>`).join('')}<button class="go" data-a="${go}">${go === 'submit' ? 'Check' : 'Go'}</button>
    ${['1', '2', '3'].map(k => `<button data-a="${a}" data-k="${k}">${k}</button>`).join('')}<button data-a="${a}" data-k="-">−</button><button data-a="${a}" data-k="0">0</button><button data-a="${a}" data-k=".">.</button></div>`;
  MU.pad = pad;
  /* ---------- French: accent keys, audio buttons, typed and self-marked answers ---------- */
  const ACC = ['é', 'è', 'ê', 'à', 'â', 'ç', 'î', 'ô', 'û', 'ù', 'ë', 'ï', 'œ'];
  MU.accentBar = () => `<div class="accbar">${ACC.map(c => `<button class="acc" data-a="acc" data-c="${c}" tabindex="-1" aria-label="Type ${c}">${c}</button>`).join('')}</div>`;
  MU.sayBar = (q, revealed, peek) => !q.say ? '' : `<div class="saybar"><button class="btn sm" data-a="sayQ">${icon('sound', 18)}<span>Play</span></button><button class="btn sm line" data-a="sayQ" data-slow="1">${icon('sound', 16)}<span>Slow</span></button>${q.hide && !revealed ? (peek ? `<span class="peek">${esc(q.say)}</span>` : `<button class="btn sm line" data-a="peekQ"><span>Show the words</span></button>`) : ''}</div>`;
  MU.txtInput = (o, go) => `<input id="txtin" class="txtin" type="text" lang="fr" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" placeholder="Type your answer…" value="${esc(o.input || '')}" data-go="${go}">${MU.accentBar()}`;
  MU.selfModel = (q) => `<div class="panel model"><span class="tag">Model answer</span><p class="mtext" lang="fr">${esc(q.answer)}</p>${q.points && q.points.length ? `<p class="small gold" style="margin-top:8px">Check you have:</p><ul class="pts">${q.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${q.say ? '' : `<button class="btn sm line" data-a="sayModel">${icon('sound', 16)}<span>Hear it</span></button>`}</div>`;
  MU.diffHtml = (input, target) => !window.FRQ ? '' : `<p class="diff">${window.FRQ.diffWords(input, target).map(([w, k]) => `<span class="w${k}">${esc(w)}</span>`).join(' ')}</p><p class="tiny dim">Green: right · gold: accent to fix · red: missed or wrong</p>`;

  MU.missionBar = () => { const M = UI.mission; if (!M) return '';
    return `<div class="row"><button class="iconbtn" data-a="quitMission" aria-label="Leave mission">${icon('x', 18)}</button><div class="steps grow">${M.steps.map((s, i) => `<i class="${i < M.step ? 'done' : i === M.step ? 'now' : ''}"></i>`).join('')}</div></div>`; };
  MU.quizScreen = () => {
    const Q = UI.quiz, q = Q.qs[Q.i], n = Q.qs.length;
    const head = Q.mission ? MU.missionBar() : `<div class="row"><button class="iconbtn" data-a="quitQuiz" aria-label="Quit">${icon('x', 18)}</button><div class="grow bar"><i style="width:${Math.round(100 * (Q.i + (Q.revealed ? 1 : 0)) / n)}%"></i></div><span class="tag">${Q.i + 1}/${n}</span></div>`;
    const marks = Q.showMarks && q.marks ? `<span class="marks">${q.marks} mark${q.marks > 1 ? 's' : ''}</span>` : '';
    const bossBar = Q.boss ? `<div class="row"><span class="tag red">Guardian HP</span><div class="grow boss-hp"><i style="width:${Math.max(0, 100 - Q.score * 100 / 7)}%"></i></div></div>` : '';
    let body;
    if (q.type === 'mc') body = `<div class="opts">${q.options.map((o, k) => { let c = ''; if (Q.revealed) { if (o === q.answer) c = 'right'; else if (o === Q.picked) c = 'wrong'; }
      return `<button class="opt ${c}" data-a="pick" data-k="${k}" ${Q.revealed ? 'disabled' : ''}><span class="k"><span>${'ABCD'[k]}</span></span>${esc(o)}</button>`; }).join('')}</div>`;
    else if (q.type === 'txt') body = Q.revealed ? `<div class="ansbox txt ${Q.lastOk ? 'right' : 'wrong'}" lang="fr">${esc(Q.input || '')}</div>` : `${MU.txtInput(Q, 'submit')}${btn('submit', 'Check', { ic: 'right' })}`;
    else if (q.type === 'self') body = !Q.selfShown ? `<textarea id="selfin" class="wtext selfin" lang="fr" spellcheck="false" autocapitalize="sentences" placeholder="Write your answer here — or say it out loud, then reveal.">${esc(Q.input || '')}</textarea>${btn('selfShow', 'Show the model answer', { ic: 'right' })}`
      : `${Q.input ? `<div class="panel small"><span class="tag">Yours</span><p class="mtext" lang="fr" style="white-space:pre-wrap">${esc(Q.input)}</p></div>` : ''}${MU.selfModel(q)}${Q.revealed ? '' : `<p class="small dim center">Be honest — would an examiner give you the marks?</p><div class="row">${btn('selfNot', 'Not yet', { cls: 'line' })}${btn('selfGot', 'Got it', { cls: 'teal', ic: 'check' })}</div>`}`;
    else body = `<div class="ansbox ${Q.revealed ? (Q.lastOk ? 'right' : 'wrong') : ''}" id="ansbox">${MU.ansInner(Q, !Q.revealed)}</div>${Q.revealed ? '' : pad('key', 'submit')}`;
    let verdict = '';
    if (Q.revealed) { const ok = Q.lastOk;
      verdict = `<div class="verdict ${ok ? 'ok' : 'no'} pop"><h3>${icon(ok ? 'check' : 'x', 18)}${ok ? MU.pick(['Correct', 'Precise', 'Locked in', 'Exactly right']) : 'Not quite'}</h3>
        ${q.type === 'txt' && ok && Q.chk && Q.chk.accent ? `<p>Right — now fix the accents: <b lang="fr">${esc(q.answer)}</b></p>` : ''}
        ${ok || q.type === 'self' ? '' : `<p>Answer: <b ${q.type === 'txt' ? 'lang="fr"' : ''}>${esc(q.type === 'num' ? MU.showNum(q.answer) : q.answer)}</b></p>`}${q.type === 'txt' && !ok && Q.input && /\s/.test(q.answer) ? MU.diffHtml(Q.input, q.answer) : ''}<ol class="why">${q.explain.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>
        ${btn('nextQ', Q.i + 1 < n ? 'Continue' : 'Finish', { cls: ok ? '' : 'line', ic: 'right' })}`; }
    return `<div class="stack">${head}${bossBar}
      <div class="row"><span class="tag">${esc(Q.title)}</span>${marks}<div class="grow"></div>${Q.swappable && !Q.revealed ? `<button class="iconbtn" data-a="swap" aria-label="Swap activity">${icon('swap', 18)}</button>` : ''}<button class="iconbtn" data-a="speakQ" aria-label="Read aloud">${icon('sound', 18)}</button></div>
      ${Q.note && Q.i === 0 && !Q.revealed ? `<p class="dim small">${esc(Q.note)}</p>` : ''}<div class="qtext${q.sid === 'french' ? ' fr' : q.sid === 'englit' || q.sid === 'history' ? ' lit' : ''}">${esc(q.q)}</div>${MU.sayBar(q, Q.revealed, Q.peek)}${MU.extract(q.text, q.textFrom, q.textTitle)}${q.code ? `<pre class="code">${esc(q.code)}</pre>` : ''}${body}${verdict}</div>`;
  };

  /* ---------- summary ---------- */
  MU.summaryScreen = () => { const o = UI.summary;
    return `<div class="stack center" style="padding-top:10px">${MU.emblem(o.ic || 'star', 84)}<div class="kicker">${esc(o.kicker || 'Report')}</div><h1>${esc(o.title)}</h1>${o.sub ? `<p class="dim">${esc(o.sub)}</p>` : ''}
      ${o.stats ? `<div class="stats">${o.stats.map(x => `<div><b>${x[0]}</b><span>${esc(x[1])}</span></div>`).join('')}</div>` : ''}
      ${o.note ? `<div class="panel small" style="text-align:left">${o.note}</div>` : ''}
      ${btn(o.next || 'home', o.nextLabel || 'Continue', { ic: 'right', data: o.nextData || '' })}
      ${o.alt ? btn(o.alt[0], o.alt[1], { cls: 'line', data: o.alt[2] || '' }) : ''}</div>`; };

  /* ---------- video / cards / flash ---------- */
  MU.videoScreen = () => { const M = UI.mission, t = MU.findTopic(M.tid).t, vids = t.videos && t.videos.length ? t.videos : [t.video], k = Math.min(UI.vidIdx || 0, vids.length - 1), v = vids[k];
    const player = navigator.onLine ? `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${v.id}?rel=0&modestbranding=1&playsinline=1" title="${esc(v.title)}" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen></iframe></div><p class="dim small">Video: ${esc(v.by)} on YouTube</p>`
      : `<div class="panel center"><p>${icon('offline', 18)} Offline — the video step is skipped.</p></div>`;
    const list = vids.length > 1 ? `<div class="tabs">${vids.map((x, i) => `<button class="${i === k ? 'on' : ''}" data-a="vid" data-k="${i}">${i + 1}. ${esc(x.title)}</button>`).join('')}</div>` : '';
    return `<div class="stack">${MU.missionBar()}<span class="tag">${esc(t.title)} · Video ${vids.length > 1 ? `${k + 1} of ${vids.length}` : ''}</span><h2>${esc(v.title)}</h2><p class="dim small">A short quiz on this video comes straight after.</p>${player}
      ${btn('missionNext', 'Watched — continue', { ic: 'right' })}${btn('missionNext', 'Skip', { cls: 'line' })}</div>`; };
  MU.cardsScreen = () => { const C = UI.cards, t = MU.findTopic(C.tid).t, c = t.cards[C.i], last = C.i === t.cards.length - 1;
    return `<div class="stack">${C.mission ? MU.missionBar() : `<div class="row"><button class="iconbtn" data-a="topic" data-id="${t.id}">${icon('left', 18)}</button></div>`}
      <div class="row"><span class="tag">Key card ${C.i + 1} / ${t.cards.length}</span><div class="grow"></div><button class="iconbtn" data-a="speakCard">${icon('sound', 18)}</button></div>
      <div class="panel deco keycard pop"><h2>${esc(c.title)}</h2>${c.lines.map(l => `<div class="line">${esc(l)}</div>`).join('')}</div>
      <div class="row">${C.i > 0 ? `<button class="iconbtn" style="height:52px;width:52px" data-a="cardPrev">${icon('left', 20)}</button>` : ''}${btn('cardNext', last ? (C.mission ? 'Got it — flashcards' : 'Done') : 'Next', { ic: 'right' })}</div></div>`; };
  MU.flashScreen = () => { const F = UI.flash, t = MU.findTopic(F.tid).t, c = t.flash[F.queue[0]];
    return `<div class="stack">${F.mission ? MU.missionBar() : `<div class="row"><button class="iconbtn" data-a="topic" data-id="${t.id}">${icon('left', 18)}</button></div>`}
      <div class="row"><span class="tag">Flashcards ${F.got}/${F.total}</span><div class="grow"></div>${F.mission ? `<button class="iconbtn" data-a="swapFlash">${icon('swap', 18)}</button>` : ''}<button class="iconbtn" data-a="speakFlash">${icon('sound', 18)}</button></div>
      <div class="bar teal"><i style="width:${Math.round(100 * F.got / F.total)}%"></i></div>
      <button class="flip ${F.on ? 'on' : ''}" data-a="flip"><div class="in"><div class="face front"><small>Question</small>${esc(c.f)}</div><div class="face back"><small>Answer</small>${esc(c.b)}</div></div></button>
      <p class="dim small center">${F.on ? 'Did you know it?' : 'Answer in your head, then tap to flip'}</p>
      ${F.on ? `<div class="row">${btn('flashAgain', 'Again', { cls: 'line' })}${btn('flashGot', 'Got it', { cls: 'teal', ic: 'check' })}</div>` : ''}</div>`; };

  /* ---------- time trial ---------- */
  MU.speedScreen = () => { const P = UI.speed, q = P.q, t = MU.findTopic(P.tid).t, ghost = S().ghosts[P.tid] || 0;
    const body = q.type === 'mc' ? `<div class="opts">${q.options.map((o, k) => `<button class="opt" data-a="spPick" data-k="${k}"><span class="k"><span>${'ABCD'[k]}</span></span>${esc(o)}</button>`).join('')}</div>`
      : q.type === 'txt' ? `${MU.txtInput(P, 'spGo')}${btn('spGo', 'Go', { ic: 'right' })}`
      : `<div class="ansbox" id="ansbox">${MU.ansInner(P, true)}</div>${pad('spKey', 'spGo')}`;
    return `<div class="stack">${P.mission ? MU.missionBar() : `<div class="row"><button class="iconbtn" data-a="quitSpeed">${icon('x', 18)}</button><span class="tag teal">Time trial · ${esc(t.title)}</span></div>`}
      <div class="stats"><div><b id="spS">${P.score}</b><span>Score</span></div><div><b id="spT">60</b><span>Seconds</span></div><div><b>${ghost}</b><span>Record</span></div></div>
      <div class="qtext ${P.flash || ''}${q.sid === 'englit' || q.sid === 'history' ? ' lit' : ''}">${esc(q.q)}</div>${MU.sayBar(q, false, P.peek)}${MU.extract(q.text, q.textFrom, q.textTitle)}${q.code ? `<pre class="code">${esc(q.code)}</pre>` : ''}${body}</div>`; };

  /* ---------- boss ---------- */
  MU.bossIntroScreen = (rid) => { const R = MU.regionById(rid), r = R.r;
    return `<div class="stack center">${MU.emblem('sword', 84)}<div class="kicker">Boss encounter</div><h1>${esc(r.name)} Guardian</h1>
      <p class="dim">Ten exam-style questions drawn from every mission in this region.</p><div class="panel small" style="text-align:left">Every correct answer strikes the guardian. <b class="gold">Seven strikes</b> defeats it and clears the region.</div>
      ${btn('startBoss', 'Engage', { cls: 'danger', ic: 'sword', data: `data-r="${rid}"` })}${btn('world', 'Not yet', { cls: 'line', data: `data-s="${R.sid}"` })}</div>`; };

  /* ---------- review ---------- */
  MU.reviewScreen = () => { const s = S(), due = MU.dueKeys(), total = Object.keys(s.deck).length, strong = Object.values(s.deck).filter(c => c.box >= 3).length, done = MU.doneTopicIds();
    return `<div class="hubhead"><div class="kicker">Memory</div><h1 style="margin-top:8px">Review</h1><p class="dim">Questions return just before you would forget them.</p></div>
      <div class="stats" style="margin-top:14px"><div><b>${due.length}</b><span>Due now</span></div><div><b>${strong}</b><span>Locked in</span></div><div><b>${total}</b><span>Tracked</span></div></div>
      <div style="margin-top:14px">${due.length ? btn('startReview', `Review ${Math.min(10, due.length)} now`, { ic: 'play' }) : `<div class="panel center"><p>Nothing due right now.</p><p class="dim small">Clear a mission and its questions join your review.</p></div>`}</div>
      ${done.length ? label('Recap a topic') + `<div class="stack">${done.map(id => `<button class="panel tap" data-a="recap" data-id="${id}"><div class="row"><div class="grow"><b>${esc(MU.findTopic(id).t.title)}</b><div class="dim small">Five mixed questions with full working</div></div>${icon('right', 18)}</div></button>`).join('')}</div>` : ''}`; };

  /* ---------- locker ---------- */
  MU.lockerScreen = () => { const s = S();
    const slots = [['suit', 'Armour'], ['trim', 'Trim'], ['helm', 'Helmet'], ['back', 'Back'], ['aura', 'Aura'], ['bg', 'Backdrop']];
    const list = MU.ITEMS.filter(i => i.slot === UI.lockerTab).map(i => { const own = s.owned.includes(i.id), eq = s.eq[i.slot] === i.id;
      let sw = '';
      if (i.slot === 'suit' || i.slot === 'trim' || i.slot === 'aura') sw = i.col ? `<div class="swatch" style="background:${i.fx === 'nebula' ? 'linear-gradient(135deg,#6d3ad6,#c43aa8)' : i.col}"></div>` : icon('x', 20);
      else if (i.slot === 'bg') sw = `<div class="swatch" style="background:${i.grad}"></div>`;
      else { const prev = Object.assign({}, s.eq, { [i.slot]: i.id }); sw = `<div style="height:40px;overflow:hidden">${MU.ranger(40, prev)}</div>`; }
      const pr = eq ? 'Equipped' : own ? 'Equip' : i.season ? `Tier ${i.season}` : `${i.price} cr`;
      return `<button class="item ${eq ? 'eq' : ''} ${!own && (i.season || s.coins < i.price) ? 'cant' : ''}" data-a="itemTap" data-id="${i.id}"><div class="sw">${sw}</div><div class="nm">${esc(i.name)}</div><div class="pr">${pr}</div></button>`; }).join('');
    const bg = MU.item(s.eq.bg) || MU.item('bg-deep');
    return `<div class="hubhead"><div class="kicker">Armoury</div><h1 style="margin-top:8px">Locker</h1></div>
      <div class="stage" style="background:${bg.grad};margin-top:12px"><div class="plinth"></div>${MU.ranger(206)}</div>
      <div class="row" style="margin-top:12px"><div class="grow"><b>${esc(s.name)}</b><div class="dim small">${s.coins} credits available</div></div>${btn('tab', 'Season pass', { cls: 'sm line', ic: 'season', data: 'data-t="season"' })}</div>
      <div class="tabs" style="margin-top:12px">${slots.map(x => `<button class="${UI.lockerTab === x[0] ? 'on' : ''}" data-a="lockerTab" data-s="${x[0]}">${x[1]}</button>`).join('')}</div>
      <div class="items" style="margin-top:12px">${list}</div><p class="dim small center">Earn credits from briefings, missions, time trials and guardians.</p>`; };

  MU.seasonScreen = () => { const s = S(), tier = MU.tierOf(s.xp), inTier = s.xp - tier * MU.XP_PER_TIER, rk = MU.rankOf(s.sxp.maths || 0);
    const tiers = []; for (let n = 1; n <= MU.MAX_TIER; n++) { const r = MU.tierReward(n), it = r.item && MU.item(r.item);
      tiers.push(`<div class="tier ${n <= tier ? 'got' : ''} ${n === tier + 1 ? 'now' : ''}" ${n === tier + 1 ? 'id="tnow"' : ''}><div class="n">Tier ${n}</div><div class="r">${it ? icon('star', 22) : icon('coin', 22)}</div><div class="t">${it ? esc(it.name) : r.coins + ' cr'}</div></div>`); }
    return `<div class="row"><button class="iconbtn" data-a="tab" data-t="home">${icon('left', 18)}</button></div>
      <div class="panel hero deco" style="margin-top:12px"><div class="fan"></div><span class="tag">Season 1 · ends at your exams</span><h1 style="margin-top:8px">Tier ${tier} <span class="dim" style="font-size:16px">/ ${MU.MAX_TIER}</span></h1><p class="dim">${MU.XP_PER_TIER - inTier} XP to tier ${Math.min(MU.MAX_TIER, tier + 1)}</p><div class="bar"><i style="width:${Math.round(100 * inTier / MU.XP_PER_TIER)}%"></i></div></div>
      ${label('Rewards')}<div class="track">${tiers.join('')}</div>
      ${label('Earning XP')}<div class="panel small">Every question attempted <b class="gold">+2</b> · every correct answer <b class="gold">+5</b> · mission cleared <b class="gold">+120</b> · guardian defeated <b class="gold">+250</b> · completed focus session <b class="gold">+30</b></div>
      ${label('Rank')}<div class="panel"><p class="small dim">${MU.RANKS.map(r => `${r[0]}${r[1] ? ` ${r[1]}` : ''}`).join(' → ')}</p><h2>Maths: ${rk[0]}</h2><p class="dim small">${s.sxp.maths || 0} XP</p><h2 style="margin-top:10px">Computer Science: ${MU.rankOf(s.sxp.cs || 0)[0]}</h2><p class="dim small">${s.sxp.cs || 0} XP</p><h2 style="margin-top:10px">English Language: ${MU.rankOf(s.sxp.englang || 0)[0]}</h2><p class="dim small">${s.sxp.englang || 0} XP</p><h2 style="margin-top:10px">English Literature: ${MU.rankOf(s.sxp.englit || 0)[0]}</h2><p class="dim small">${s.sxp.englit || 0} XP</p><h2 style="margin-top:10px">French: ${MU.rankOf(s.sxp.french || 0)[0]}</h2><p class="dim small">${s.sxp.french || 0} XP</p><h2 style="margin-top:10px">Religious Studies: ${MU.rankOf(s.sxp.rs || 0)[0]}</h2><p class="dim small">${s.sxp.rs || 0} XP</p><h2 style="margin-top:10px">History: ${MU.rankOf(s.sxp.history || 0)[0]}</h2><p class="dim small">${s.sxp.history || 0} XP</p></div>`; };

  /* ---------- break room ---------- */
  MU.breakScreen = () => { const B = UI.brk;
    if (B.over) return `<div class="stack center">${MU.emblem('bolt', 84)}<h1>Break over</h1><p class="dim">Rested and ready. Back in.</p>${btn('home', 'Back to it', { ic: 'right' })}${btn('startTimer', 'Another 25 minutes', { cls: 'line', ic: 'clock' })}</div>`;
    let inner;
    if (B.mode === 'breathe') inner = `<div class="panel center"><div class="breath" id="breath"></div><h2 id="bTxt">Breathe in</h2><p class="dim small">In 4 · hold 4 · out 4 · hold 4</p>${btn('brkMenu', 'Done', { cls: 'line' })}</div>`;
    else if (B.mode === 'game') inner = `<div class="row"><span class="chip coin">${icon('target', 15)}<span id="gS">0</span></span><div class="grow"></div><span class="chip timer">${icon('clock', 15)}<span id="gT">30</span></span></div><div class="game" id="game"><div class="grid"></div><div class="combo" id="gC"></div></div><p class="dim small center">Tap the teal signals. Avoid the red diamonds. Chain hits for a combo.</p>`;
    else inner = `<button class="panel tap" data-a="breathe"><div class="row">${icon('wind', 26)}<div class="grow"><h3>Box breathing</h3><p class="dim small">One minute. Calms you down and resets focus.</p></div>${icon('right', 18)}</div></button>
      <button class="panel tap" data-a="game"><div class="row">${icon('target', 26)}<div class="grow"><h3>Signal lock</h3><p class="dim small">30-second reflex test. Beat your record: ${S().ghosts._signal || 0}</p></div>${icon('right', 18)}</div></button>
      <div class="panel"><div class="row">${icon('walk', 26)}<div class="grow"><h3>Move</h3><p class="dim small">Stand, stretch, drink water. It genuinely helps memory.</p></div></div></div>`;
    return `<div class="stack"><div class="row"><div class="grow"><div class="kicker">Recharge</div><h1 style="margin-top:6px">Break room</h1></div><span class="chip timer" id="brkT">5:00</span></div>${inner}${btn('endBreak', 'End break early', { cls: 'sm line' })}</div>`; };

  /* ---------- writing studio (English Q5) ---------- */
  const mmss = (ms) => { const l = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(l / 60)}:${MU.pad2(l % 60)}`; };
  MU.wordCount = (t) => (String(t || '').trim().match(/\S+/g) || []).length;
  const lvl = (m, of) => { const q = of / 4; return m === 0 ? 'Nothing yet' : `Level ${Math.min(4, Math.ceil(m / q))}`; };
  MU.frWriteScreen = () => { const W = UI.write, hist = W.sid === 'history', lit = W.sid === 'englit' || hist, tasks = (hist ? window.HIST_TASKS : W.sid === 'englit' ? window.LIT_TASKS : window.FR_TASKS) || [], fr = lit ? '' : 'lang="fr"';
    const back = `<div class="row"><button class="iconbtn" data-a="${W.stage === 'hub' ? 'writeExit' : 'writeHub'}" data-s="${W.sid}" aria-label="Back">${icon('left', 18)}</button><span class="tag">${hist ? 'Essay studio · History' : lit ? 'Essay studio · Literature' : 'Writing studio · Paper 4'}</span></div>`;
    if (W.stage === 'hub') { const hist = (S().writes || []).filter(h => h.sid === W.sid).slice(-8).reverse(), d = S().wdraft && S().wdraft.sid === W.sid ? S().wdraft : null;
      const groups = Array.from(new Set(tasks.map(t => t.group)));
      return `<div class="stack">${back}<div class="panel hero deco"><div class="fan"></div><span class="tag">${hist ? 'Plan · write · mark' : lit ? 'Closed book · timed' : '1 h 10 · 50 marks'}</span><h1 style="margin-top:8px">${lit ? 'Essay studio' : 'Writing studio'}</h1><p class="dim">${hist ? 'Every long-answer question type on all three papers, timed like the exam. Plan with the scaffold, write, then tick only what is really in your answer and compare with the grade 9 model.' : lit ? 'Every question type, timed like the exam. Plan, write, then mark yourself honestly against the AO checklist and compare with the model.' : 'Every Paper 4 task, timed. Plan, write, then mark yourself against the checklist. Spellcheck is off, like the exam.'}</p></div>
        ${d ? `<button class="panel tap" data-a="writeResume"><span class="tag teal">Draft saved</span><h3 style="margin-top:6px">Resume: ${esc((tasks.find(t => t.id === d.id) || {}).title || 'your draft')}</h3><p class="dim small">${MU.wordCount(d.text)} words so far</p></button>` : ''}
        ${groups.map(g => `${label(g)}<div class="stack">${tasks.filter(t => t.group === g).map(t => `<button class="panel tap" data-a="writePick" data-id="${t.id}" data-s="${W.sid}"><div class="row"><div class="grow"><span class="tag">${esc(t.kind)} · ${t.mins} min</span><h3 style="margin-top:6px">${esc(t.title)}</h3></div>${icon('right', 18)}</div></button>`).join('')}</div>`).join('')}
        ${hist.length ? `${label('Your scores')}<div class="panel small">${hist.map(h => `<div class="row whist"><span class="grow">${esc(h.title)} <span class="dim">· ${esc(h.d)} · ${h.words} words</span></span><b class="gold">${h.got}/${h.of}</b></div>`).join('')}</div>` : ''}</div>`; }
    const T = tasks.find(t => t.id === W.id);
    const prompt = `<div class="panel"><span class="tag">${esc(T.kind)} · ${T.marks} marks</span><p class="wprompt" ${T.frPrompt ? 'lang="fr"' : ''}>${esc(T.prompt)}</p>${T.bullets ? `<ul class="pts" ${fr}>${T.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}${T.en ? `<p class="dim small">${esc(T.en)}</p>` : ''}<p class="dim tiny">Task written for this app, in the style of ${hist ? 'Pearson 1HI0 (2025 format)' : lit ? 'AQA 8702' : 'AQA 8652 Paper 4'}.</p></div>${T.extract ? MU.extract(T.extract, 1, T.extractTitle) : ''}`;
    if (W.stage === 'plan') return `<div class="stack">${back}<div class="row"><div class="grow"><div class="kicker">Step 1 · Plan</div></div><span class="chip timer" id="wT">${mmss(W.end - Date.now())}</span></div>${prompt}
      ${T.plan.map((p, i) => `<label class="wlab">${esc(p)}<textarea class="wplan" data-k="${i}" rows="2" ${fr}>${esc(W.plan[i] || '')}</textarea></label>`).join('')}
      ${btn('writeGo', `Start writing · ${T.mins} minutes`, { ic: 'play' })}</div>`;
    if (W.stage === 'write') return `<div class="stack">${back}<div class="row"><div class="grow"><div class="kicker">Step 2 · Write</div><span class="dim small"><span id="wWC">${MU.wordCount(W.text)}</span> words${T.words ? ` · aim for about ${T.words}` : ''}</span></div><span class="chip timer" id="wT">${mmss(W.end - Date.now())}</span></div>
      ${prompt}<details class="panel small"><summary class="gold">Your plan</summary>${T.plan.map((p, i) => W.plan[i] ? `<p><b>${esc(p)}:</b> ${esc(W.plan[i])}</p>` : '').join('') || '<p class="dim">No plan written.</p>'}</details>
      <textarea id="wtext" class="wtext" ${fr} placeholder="${lit ? 'Start writing…' : 'Écris ici…'}" spellcheck="false" autocapitalize="sentences">${esc(W.text || '')}</textarea>${lit ? '' : MU.accentBar()}
      <p class="dim tiny center">Spellcheck is off, like the real exam. Your draft saves as you type.</p>${btn('writeMark', 'Finished — mark it', { ic: 'right' })}</div>`;
    if (W.stage === 'mark') { const got = T.check.reduce((a, c, i) => a + (W.tick['c' + i] ? c[1] : 0), 0);
      return `<div class="stack">${back}<div class="kicker">Step 3 · Mark yourself</div><p class="dim small">Read your answer again first. Tick only what is really there. Then compare with the model.</p>
        <details class="panel small" open><summary class="gold">Your writing (${MU.wordCount(W.text)} words)</summary><p class="mtext" ${fr} style="white-space:pre-wrap">${esc(W.text || '')}</p></details>
        <details class="panel small"><summary class="gold">${hist ? 'Grade 9 model answer' : 'Model answer'}</summary><p class="mtext" ${fr} style="white-space:pre-wrap">${esc(T.model)}</p>${T.modelEn ? `<p class="dim small">${esc(T.modelEn)}</p>` : ''}</details>
        ${label('Checklist')}<div class="stack">${T.check.map((c, i) => `<button class="check ${W.tick['c' + i] ? 'on' : ''}" data-a="writeTick" data-k="c${i}"><span class="box">${W.tick['c' + i] ? icon('check', 14) : ''}</span><span class="grow">${esc(c[0])}</span><b>${c[1]}</b></button>`).join('')}</div>
        <div class="stats"><div><b>${got}/${T.marks}</b><span>Your mark</span></div><div><b>${MU.wordCount(W.text)}</b><span>Words</span></div><div><b>${T.kind}</b><span>Task</span></div></div>
        ${btn('writeSave', 'Save my score', { ic: 'check' })}</div>`; }
    return ''; };
  MU.writeScreen = () => { if (UI.write && (UI.write.sid === 'french' || UI.write.sid === 'englit' || UI.write.sid === 'history')) return MU.frWriteScreen(); if (UI.write && UI.write.sid === 'rs') return MU.rsWriteScreen(); const W = UI.write, tasks = window.ENG_TASKS || [], C = window.ENG_CHECK;
    const back = `<div class="row"><button class="iconbtn" data-a="${W.stage === 'hub' ? 'writeExit' : 'writeHub'}" aria-label="Back">${icon('left', 18)}</button><span class="tag">Writing studio · Question 5</span></div>`;
    if (W.stage === 'hub') { const hist = (S().writes || []).filter(h => !h.sid || h.sid === 'englang').slice(-8).reverse(), d = S().wdraft && (!S().wdraft.sid || S().wdraft.sid === 'englang') ? S().wdraft : null;
      const list = (p) => tasks.filter(t => t.paper === p).map(t => `<button class="panel tap" data-a="writePick" data-id="${t.id}"><div class="row"><div class="grow"><span class="tag">${esc(t.kind)}</span><h3 style="margin-top:6px">${esc(t.title)}</h3></div>${icon('right', 18)}</div></button>`).join('');
      return `<div class="stack">${back}<div class="panel hero deco"><div class="fan"></div><span class="tag">45 minutes · 40 marks</span><h1 style="margin-top:8px">Writing studio</h1><p class="dim">Plan for 5 minutes, write for 35, check for 5. Then mark yourself honestly against the checklist.</p></div>
        ${d ? `<button class="panel tap" data-a="writeResume"><span class="tag teal">Draft saved</span><h3 style="margin-top:6px">Resume: ${esc((tasks.find(t => t.id === d.id) || {}).title || 'your draft')}</h3><p class="dim small">${MU.wordCount(d.text)} words so far</p></button>` : ''}
        ${(!W.p || W.p === 1) ? `${label('Paper 1 · description or story opening')}<div class="stack">${list(1)}</div>` : ''}
        ${(!W.p || W.p === 2) ? `${label('Paper 2 · viewpoint writing')}<div class="stack">${list(2)}</div>` : ''}
        ${hist.length ? `${label('Your scores')}<div class="panel small">${hist.map(h => `<div class="row whist"><span class="grow">${esc(h.title)} <span class="dim">· ${esc(h.d)} · ${h.words} words</span></span><b class="gold">${h.ao5 + h.ao6}/40</b></div>`).join('')}</div>` : ''}</div>`; }
    const T = tasks.find(t => t.id === W.id);
    const prompt = `<div class="panel"><span class="tag">${esc(T.kind)} · Paper ${T.paper}</span><p class="wprompt">${esc(T.prompt)}</p><p class="dim tiny">[24 marks for content and organisation · 16 marks for technical accuracy] · Task written for this app.</p></div>`;
    if (W.stage === 'plan') return `<div class="stack">${back}<div class="row"><div class="grow"><div class="kicker">Step 1 · Plan</div></div><span class="chip timer" id="wT">${mmss(W.end - Date.now())}</span></div>${prompt}
      ${T.plan.map((p, i) => `<label class="wlab">${esc(p)}<textarea class="wplan" data-k="${i}" rows="2">${esc(W.plan[i] || '')}</textarea></label>`).join('')}
      ${btn('writeGo', 'Start writing · 40 minutes', { ic: 'play' })}</div>`;
    if (W.stage === 'write') return `<div class="stack">${back}<div class="row"><div class="grow"><div class="kicker">Step 2 · Write</div><span class="dim small"><span id="wWC">${MU.wordCount(W.text)}</span> words</span></div><span class="chip timer" id="wT">${mmss(W.end - Date.now())}</span></div>
      <details class="panel small"><summary class="gold">Task and your plan</summary><p>${esc(T.prompt)}</p>${T.plan.map((p, i) => W.plan[i] ? `<p><b>${esc(p)}:</b> ${esc(W.plan[i])}</p>` : '').join('')}</details>
      <textarea id="wtext" class="wtext" placeholder="Start writing…" spellcheck="false" autocapitalize="sentences">${esc(W.text || '')}</textarea>
      <p class="dim tiny center">Spellcheck is off, like the real exam. Your draft saves as you type.</p>${btn('writeMark', 'Finished — mark it', { ic: 'right' })}</div>`;
    if (W.stage === 'mark') { const sum = (k) => C[k].reduce((a, c, i) => a + (W.tick[k + i] ? c[1] : 0), 0), a5 = sum('ao5'), a6 = sum('ao6');
      const items = (k) => C[k].map((c, i) => `<button class="check ${W.tick[k + i] ? 'on' : ''}" data-a="writeTick" data-k="${k + i}"><span class="box">${W.tick[k + i] ? icon('check', 14) : ''}</span><span class="grow">${esc(c[0])}</span><b>${c[1]}</b></button>`).join('');
      return `<div class="stack">${back}<div class="kicker">Step 3 · Mark yourself</div><p class="dim small">Read your piece again first. Tick only what is truly there — ask a teacher to check one piece now and then so your marking stays honest.</p>
        <details class="panel small"><summary class="gold">Your writing (${MU.wordCount(W.text)} words)</summary><p class="mtext" style="white-space:pre-wrap">${esc(W.text || '')}</p></details>
        ${label('Content & organisation · AO5')}<div class="stack">${items('ao5')}</div>
        ${label('Technical accuracy · AO6')}<div class="stack">${items('ao6')}</div>
        <div class="stats"><div><b>${a5}/24</b><span>AO5 · ${lvl(a5, 24)}</span></div><div><b>${a6}/16</b><span>AO6 · ${lvl(a6, 16)}</span></div><div><b>${a5 + a6}/40</b><span>Total</span></div></div>
        ${btn('writeSave', 'Save my score', { ic: 'check' })}</div>`; }
    return ''; };

  /* ---------- Religious Studies: 12-mark studio and mini mock papers ---------- */
  const rsPrompt = (T) => `<div class="panel"><span class="tag">${esc(T.group)} · 12 marks${T.spag ? ' + 3 SPaG' : ''}</span><p class="wprompt">${esc(T.prompt)}</p><p class="small">Evaluate this statement. In your answer you should:</p><ul class="pts">${T.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul><p class="dim tiny">Statement written for this app, in the style of Pearson 1RA0 (d) questions.</p></div>`;
  MU.rsWriteScreen = () => { const W = UI.write, tasks = window.RS_TASKS || [], C = window.RS_CHECK;
    const back = `<div class="row"><button class="iconbtn" data-a="${W.stage === 'hub' ? 'writeExit' : 'writeHub'}" data-s="rs" aria-label="Back">${icon('left', 18)}</button><span class="tag">12-mark studio</span></div>`;
    if (W.stage === 'hub') { const hist = (S().writes || []).filter(h => h.sid === 'rs').slice(-10).reverse(), d = S().wdraft && S().wdraft.sid === 'rs' ? S().wdraft : null;
      const groups = Array.from(new Set(tasks.map(t => t.group)));
      return `<div class="stack">${back}<div class="panel hero deco"><div class="fan"></div><span class="tag">3 min plan · 12 min write</span><h1 style="margin-top:8px">12-mark studio</h1><p class="dim">For, against, judge, conclude. Write against the clock, then tick only what is really in your answer.</p></div>
        ${d ? `<button class="panel tap" data-a="writeResume"><span class="tag teal">Draft saved</span><h3 style="margin-top:6px">Resume: ${esc((tasks.find(t => t.id === d.id) || {}).title || 'your draft')}</h3><p class="dim small">${MU.wordCount(d.text)} words so far</p></button>` : ''}
        ${groups.map(g => `${label(g)}<div class="stack">${tasks.filter(t => t.group === g).map(t => `<button class="panel tap" data-a="writePick" data-id="${t.id}" data-s="rs"><div class="row"><div class="grow"><span class="tag">${esc(t.title)}${t.spag ? ' · SPaG' : ''}</span><h3 style="margin-top:6px">${esc(t.prompt)}</h3></div>${icon('right', 18)}</div></button>`).join('')}</div>`).join('')}
        ${hist.length ? `${label('Your scores')}<div class="panel small">${hist.map(h => `<div class="row whist"><span class="grow">${esc(h.title)} <span class="dim">· ${esc(h.d)} · ${h.words} words</span></span><b class="gold">${h.got}/12${h.spagOf ? ` +${h.spag}` : ''}</b></div>`).join('')}</div>` : ''}</div>`; }
    const T = tasks.find(t => t.id === W.id);
    if (W.stage === 'plan') return `<div class="stack">${back}<div class="row"><div class="grow"><div class="kicker">Step 1 · Plan</div></div><span class="chip timer" id="wT">${mmss(W.end - Date.now())}</span></div>${rsPrompt(T)}
      ${T.plan.map((p, i) => `<label class="wlab">${esc(p)}<textarea class="wplan" data-k="${i}" rows="2">${esc(W.plan[i] || '')}</textarea></label>`).join('')}
      ${btn('writeGo', `Start writing · ${T.mins} minutes`, { ic: 'play' })}</div>`;
    if (W.stage === 'write') return `<div class="stack">${back}<div class="row"><div class="grow"><div class="kicker">Step 2 · Write</div><span class="dim small"><span id="wWC">${MU.wordCount(W.text)}</span> words · aim for 250–350</span></div><span class="chip timer" id="wT">${mmss(W.end - Date.now())}</span></div>
      <details class="panel small"><summary class="gold">Statement and your plan</summary><p>${esc(T.prompt)}</p>${T.plan.map((p, i) => W.plan[i] ? `<p><b>${esc(p)}:</b> ${esc(W.plan[i])}</p>` : '').join('')}</details>
      <textarea id="wtext" class="wtext" placeholder="Start writing… Paragraph 1: arguments for." spellcheck="false" autocapitalize="sentences">${esc(W.text || '')}</textarea>
      <p class="dim tiny center">Spellcheck is off, like the real exam. Your draft saves as you type.</p>${btn('writeMark', 'Finished — mark it', { ic: 'right' })}</div>`;
    if (W.stage === 'mark') { const sum = (k) => C[k].reduce((a, c, i) => a + (W.tick[k + i] ? c[1] : 0), 0), got = sum('d'), sp = sum('spag');
      const items = (k) => C[k].map((c, i) => `<button class="check ${W.tick[k + i] ? 'on' : ''}" data-a="writeTick" data-k="${k + i}"><span class="box">${W.tick[k + i] ? icon('check', 14) : ''}</span><span class="grow">${esc(c[0])}</span><b>${c[1]}</b></button>`).join('');
      return `<div class="stack">${back}<div class="kicker">Step 3 · Mark yourself</div><p class="dim small">Read your answer again first, then compare it with the arguments an examiner would credit. Tick only what is truly there.</p>
        <details class="panel small" open><summary class="gold">Your answer (${MU.wordCount(W.text)} words)</summary><p class="mtext" style="white-space:pre-wrap">${esc(W.text || '')}</p></details>
        <details class="panel small"><summary class="gold">Arguments examiners would credit</summary><p class="small gold">For the statement</p><ul class="pts">${T.model.for.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="small gold">Against the statement</p><ul class="pts">${T.model.against.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="small"><b class="gold">A justified conclusion:</b> ${esc(T.model.conc)}</p></details>
        ${label('Content · 12 marks')}<div class="stack">${items('d')}</div>
        ${T.spag ? `${label('SPaG · 3 marks')}<div class="stack">${items('spag')}</div>` : ''}
        <div class="stats"><div><b>${got}/12</b><span>${got >= 10 ? 'Level 4' : got >= 7 ? 'Level 3' : got >= 4 ? 'Level 2' : got ? 'Level 1' : 'Not yet'}</span></div>${T.spag ? `<div><b>${sp}/3</b><span>SPaG</span></div>` : ''}<div><b>${MU.wordCount(W.text)}</b><span>Words</span></div></div>
        ${btn('writeSave', 'Save my score', { ic: 'check' })}</div>`; }
    return ''; };

  MU.rsMockScreen = () => { const R = UI.rsmock, hs = R.sid === 'history', mocks = (hs ? window.HIST_MOCKS : window.RS_MOCKS) || [], C = window.RS_CHECK;
    const back = `<div class="row"><button class="iconbtn" data-a="${R.stage === 'hub' ? 'rsMockExit' : 'rsMockHub'}" data-s="${R.sid || 'rs'}" aria-label="Back">${icon('left', 18)}</button><span class="tag">Mini mock papers</span></div>`;
    if (R.stage === 'hub') { const hist = ((S().mocksBy || {})[hs ? 'historyfull' : 'rsfull'] || []).slice(-8).reverse(), papers = Array.from(new Set(mocks.map(m => m.paper)));
      const names = hs ? { P1: 'Paper 1 · Medicine & the Western Front', P2: 'Paper 2 · Cold War & Henry VIII', P3: 'Paper 3 · Weimar & Nazi Germany' } : { '1B': 'Paper 1 · Christianity (1B)', '2C': 'Paper 2 · Islam (2C)', '4A': 'Paper 4 · Mark\'s Gospel (4A)' };
      const total = (m) => m.parts.reduce((a, q) => a + q.m + (q.spag ? (q.spagOf || 3) : 0), 0);
      return `<div class="stack">${back}<div class="panel hero deco"><div class="fan"></div><span class="tag">${hs ? 'Real 2025 format · timed' : '24 marks · about 25 minutes'}</span><h1 style="margin-top:8px">Mini mock papers</h1><p class="dim">${hs ? 'One exam section at a time, with its sources and interpretations. Write each part, then mark it against the model and the checklist. Questions, sources and interpretations written for this app in the Pearson 1HI0 pattern.' : 'One full exam question at a time: (a), (b), (c) and (d). Write each part, then mark it against the model and the checklist. Questions written for this app in the Pearson pattern.'}</p></div>
        ${papers.map(p => `${label(names[p] || p)}<div class="stack">${mocks.filter(m => m.paper === p).map(m => `<button class="panel tap" data-a="rsMockStart" data-id="${m.id}" data-s="${R.sid || 'rs'}"><div class="row"><div class="grow"><span class="tag">${m.mins} min · ${total(m)} marks</span><h3 style="margin-top:6px">${esc(m.title)}</h3></div>${icon('right', 18)}</div></button>`).join('')}</div>`).join('')}
        ${hist.length ? `${label('Your scores')}<div class="panel small">${hist.map(h => `<div class="row whist"><span class="grow">${esc(h.title)} <span class="dim">· ${esc(h.d)}</span></span><b class="gold">${h.marks}/${h.of}</b></div>`).join('')}</div>` : ''}</div>`; }
    const M = mocks.find(m => m.id === R.id), p = M.parts[R.i], last = R.i === M.parts.length - 1;
    const head = `${back}<div class="row"><div class="grow"><div class="kicker">${esc(M.title)}</div><span class="dim small">Part ${R.i + 1} of ${M.parts.length} · running total ${R.got.reduce((a, b) => a + b, 0)} marks</span></div><span class="chip timer" id="wT">${mmss(R.end - Date.now())}</span></div>
      <div class="panel"><span class="tag">${hs ? 'Q' : '('}${p.k}${hs ? '' : ')'} · ${p.m} marks${p.spag ? ` + ${p.spagOf || 3} SPaG` : ''}</span><p class="wprompt">${esc(p.q)}</p>${p.bullets ? `<p class="dim small">${esc(p.bullets)}</p>` : ''}</div>${p.text ? MU.extract(p.text, 0, p.textTitle) : ''}`;
    if (!R.marking) return `<div class="stack">${head}<textarea id="rmtext" class="wtext" placeholder="${p.ph || (p.k === 'a' ? 'Three short sentences, one fact each…' : p.k === 'd' ? 'For… Against… Conclusion…' : 'Point 1… This means… Point 2…')}" spellcheck="false" autocapitalize="sentences">${esc(R.text || '')}</textarea>
      ${btn('rsMockMark', 'Finished this part — mark it', { ic: 'right' })}</div>`;
    const list = p.check || C.d.concat(p.spag ? C.spag : []);
    const got = list.reduce((a, c, i) => a + (R.tick['t' + i] ? c[1] : 0), 0), of = list.reduce((a, c) => a + c[1], 0);
    return `<div class="stack">${head}<details class="panel small" open><summary class="gold">Your answer</summary><p class="mtext" style="white-space:pre-wrap">${esc(R.text || '(nothing written)')}</p></details>
      <div class="panel model"><span class="tag">${hs ? 'Grade 9 model' : p.k === 'd' ? 'What a top answer includes' : 'Model answer'}</span><p class="mtext" style="white-space:pre-wrap">${esc(p.model)}</p></div>
      ${label('Tick what your answer really has')}<div class="stack">${list.map((c, i) => `<button class="check ${R.tick['t' + i] ? 'on' : ''}" data-a="rsMockTick" data-k="t${i}"><span class="box">${R.tick['t' + i] ? icon('check', 14) : ''}</span><span class="grow">${esc(c[0])}</span><b>${c[1]}</b></button>`).join('')}</div>
      <div class="stats"><div><b>${got}/${of}</b><span>This part</span></div><div><b>${R.got.reduce((a, b) => a + b, 0) + got}</b><span>Total so far</span></div></div>
      ${btn('rsMockNext', last ? 'Finish and save' : hs ? `Next: Q${M.parts[R.i + 1].k}` : `Next: part (${M.parts[R.i + 1].k})`, { ic: 'right' })}</div>`; };

  /* ---------- more ---------- */
  MU.moreScreen = () => { const s = S(), acc = s.stats.answered ? Math.round(100 * s.stats.correct / s.stats.answered) : 0;
    const iOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    return `<div class="hubhead"><div class="kicker">Settings</div><h1 style="margin-top:8px">More</h1></div>
      <div class="stats" style="margin-top:14px"><div><b>${s.stats.answered}</b><span>Questions</span></div><div><b>${acc}%</b><span>Accuracy</span></div><div><b>${s.bestStreak}</b><span>Best streak</span></div></div>
      ${label('Profile')}<div class="panel"><div class="lockbox"><input type="text" id="nm" maxlength="16" value="${esc(s.name)}" aria-label="Name">${btn('saveName', 'Save', { cls: 'sm' })}</div></div>
      <div class="panel row" style="margin-top:12px"><div class="grow"><h3 style="margin:0">Sound effects</h3></div><button class="iconbtn" data-a="toggleSound">${icon(s.settings.sound ? 'sound' : 'mute', 18)}</button></div>
      ${standalone ? '' : `${label('Install')}<div class="panel small">${iOS ? 'In Safari: tap <b>Share</b> → <b>Add to Home Screen</b>.' : 'In Chrome or Edge: click the <b>install</b> icon in the address bar.'}<p class="dim">Once installed it works without internet.</p></div>`}
      ${label('Move my progress')}<div class="panel"><p class="small dim">Copy your code on one device, paste it on another.</p>${btn('exportCode', 'Copy progress code', { cls: 'line', ic: 'copy' })}<div class="spacer"></div><textarea id="imp" rows="3" placeholder="Paste a progress code"></textarea><div class="spacer"></div>${btn('importCode', 'Load progress code', { cls: 'line', ic: 'install' })}</div>
      ${label('Parent controls')}<div class="panel">${UI.parent ? `<p class="small dim">Unlocked — for parents and guardians only.</p>
        ${btn('resetAsk', 'Reset everything to the start', { cls: 'danger' })}<div class="spacer"></div>
        ${btn('testUnlock', S().testUnlock ? 'Test mode on — turn off' : 'Test mode: open every mission', { cls: 'line' })}<div class="spacer"></div>
        ${btn('testCoins', 'Test: +500 credits', { cls: 'line' })}<div class="spacer"></div>${btn('replayIntro', 'Watch the intro again', { cls: 'line' })}<div class="spacer"></div>${btn('parentLock', 'Lock', { cls: 'sm line', ic: 'lock' })}`
        : `<p class="small dim">Enter the parent password.</p><div class="lockbox"><input type="password" id="ppw" autocomplete="off" placeholder="Password">${btn('parentUnlock', 'Unlock', { cls: 'sm', ic: 'unlock' })}</div>`}</div>
      <p class="dim tiny center" style="margin-top:20px">Mario's Universe · v4 · Maths videos by Cognito (and Corbettmaths for the first three missions) · Computer Science videos by Craig'n'Dave · English Language and Literature videos by Mr Bruff</p>`; };
})();
