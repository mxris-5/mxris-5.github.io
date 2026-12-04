/* Mario's Universe — space effects: warp-speed intro + living spiral galaxy. Plain canvas, no libraries. */
(() => {
  'use strict';
  const DPR = Math.min(2, window.devicePixelRatio || 1);
  const TAU = Math.PI * 2;
  const rand = (a, b) => a + Math.random() * (b - a);

  /* ---------- Galaxy model (shared) ---------- */
  function makeGalaxy(count) {
    const pts = [];
    const ARMS = 2;
    for (let i = 0; i < count; i++) {
      const core = Math.random() < 0.2, dust = !core && Math.random() < 0.18;
      let r, a, col, s;
      if (core) {
        r = Math.pow(Math.random(), 2.2) * 0.22;
        a = rand(0, TAU);
        const w = Math.random();
        col = w < 0.5 ? [255, 236, 200] : w < 0.8 ? [255, 214, 160] : [255, 250, 240];
        s = rand(0.6, 1.6);
      } else if (dust) {
        r = 0.1 + Math.pow(Math.random(), 0.8) * 0.85; a = rand(0, TAU);
        col = Math.random() < 0.7 ? [120, 160, 255] : [200, 190, 255]; s = rand(0.4, 0.9);
      } else {
        r = 0.08 + Math.pow(Math.random(), 0.75) * 0.92;
        const arm = Math.floor(Math.random() * ARMS);
        const spread = (0.42 / (0.5 + r * 1.6)) * (Math.random() + Math.random() - 1) * 2.4;
        a = arm * (TAU / ARMS) + Math.log(r * 12 + 1) * 2.35 + spread;
        const w = Math.random();
        if (w < 0.06) col = [255, 120, 190];        // pink star-forming knots
        else if (w < 0.5) col = [150, 200, 255];    // blue arms
        else if (w < 0.82) col = [110, 170, 255];
        else col = [230, 240, 255];
        s = rand(0.5, 1.5) * (w < 0.06 ? 1.6 : 1);
      }
      pts.push({ r, a, col, s, tw: rand(0, TAU), sp: 0.16 / Math.sqrt(r + 0.05) });
    }
    return pts;
  }
  function makeStars(n) {
    const out = [];
    for (let i = 0; i < n; i++) out.push({ x: Math.random(), y: Math.random(), s: Math.random() < 0.06 ? rand(1.2, 2.2) : rand(0.3, 1), tw: rand(0, TAU), warm: Math.random() < 0.25 });
    return out;
  }

  function drawSpike(ctx, x, y, len, alpha, rgb) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, len * 0.45);
    g.addColorStop(0, `rgba(255,255,255,${alpha})`); g.addColorStop(0.25, `rgba(${rgb},${alpha * 0.5})`); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, len * 0.45, 0, TAU); ctx.fill();
    ctx.strokeStyle = `rgba(${rgb},${alpha * 0.8})`; ctx.lineWidth = 1 * DPR;
    ctx.beginPath(); ctx.moveTo(x - len, y); ctx.lineTo(x + len, y); ctx.moveTo(x, y - len); ctx.lineTo(x, y + len); ctx.stroke();
  }

  function Galaxy(canvas, opts) {
    const ctx = canvas.getContext('2d');
    const o = Object.assign({ count: 2800, tilt: 0.62, scale: 0.46, cy: 0.5, dim: 1, stars: 240, spikes: 7 }, opts || {});
    const pts = makeGalaxy(o.count), stars = makeStars(o.stars);
    const spikes = Array.from({ length: o.spikes }, () => ({ x: Math.random(), y: Math.random(), ph: rand(0, TAU), len: rand(10, 22) }));
    let W = 0, H = 0, raf = 0, t = 0, last = 0, running = false, fps = o.fps || 60, alpha = o.dim;
    const resize = () => { W = canvas.width = Math.round(canvas.clientWidth * DPR); H = canvas.height = Math.round(canvas.clientHeight * DPR); };
    const frame = (now) => {
      if (!running) return;
      raf = requestAnimationFrame(frame);
      if (now - last < 1000 / fps - 2) return;
      const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now; t += dt;
      if (canvas.clientWidth * DPR !== W || canvas.clientHeight * DPR !== H) resize();
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#03020c'; ctx.fillRect(0, 0, W, H);
      // nebula wash
      const neb = ctx.createRadialGradient(W * 0.5, H * o.cy, 0, W * 0.5, H * o.cy, Math.max(W, H) * 0.7);
      neb.addColorStop(0, `rgba(40,60,140,${0.35 * alpha})`); neb.addColorStop(0.5, `rgba(30,15,80,${0.22 * alpha})`); neb.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = neb; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      // background stars
      for (const s of stars) { const a = (0.45 + 0.55 * Math.sin(t * 1.3 + s.tw)) * alpha;
        ctx.fillStyle = s.warm ? `rgba(255,200,170,${a})` : `rgba(210,225,255,${a})`; const z = s.s * DPR; ctx.fillRect(s.x * W, s.y * H, z, z); }
      // galaxy
      const R = Math.min(W, H * 1.6) * o.scale, cx = W * 0.5, cy = H * o.cy;
      const cosT = Math.cos(-0.35), sinT = Math.sin(-0.35);
      for (const p of pts) {
        const ang = p.a + t * p.sp;
        let x = Math.cos(ang) * p.r * R, y = Math.sin(ang) * p.r * R * o.tilt;
        const xr = x * cosT - y * sinT, yr = x * sinT + y * cosT;
        const tw = 0.65 + 0.35 * Math.sin(t * 2 + p.tw);
        ctx.fillStyle = `rgba(${p.col[0]},${p.col[1]},${p.col[2]},${0.75 * tw * alpha})`;
        const z = p.s * DPR; ctx.fillRect(cx + xr, cy + yr, z, z);
      }
      // glowing core
      const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.32);
      cg.addColorStop(0, `rgba(255,245,225,${0.95 * alpha})`); cg.addColorStop(0.25, `rgba(255,210,160,${0.45 * alpha})`); cg.addColorStop(0.6, `rgba(120,140,255,${0.12 * alpha})`); cg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = cg; ctx.beginPath(); ctx.ellipse(cx, cy, R * 0.32, R * 0.32 * (o.tilt + 0.25), -0.35, 0, TAU); ctx.fill();
      // bright foreground stars with diffraction spikes
      for (const s of spikes) { const a = (0.55 + 0.45 * Math.sin(t * 0.9 + s.ph)) * alpha; drawSpike(ctx, s.x * W, s.y * H, s.len * DPR, a, '170,200,255'); }
    };
    this.start = () => { if (running) return; running = true; last = 0; resize(); raf = requestAnimationFrame(frame); };
    this.stop = () => { running = false; cancelAnimationFrame(raf); };
    this.setAlpha = (a) => { alpha = a; };
    this.isRunning = () => running;
    window.addEventListener('resize', resize);
  }

  /* ---------- Warp-speed tunnel ---------- */
  function Warp(canvas) {
    const ctx = canvas.getContext('2d');
    let W, H, raf, running = false, t0 = 0, speed = 0.4;
    const N = 520, stars = [];
    const reset = (s, far) => { s.x = rand(-1, 1); s.y = rand(-1, 1); s.z = far ? rand(0.6, 1) : rand(0.05, 1); s.pz = s.z;
      const k = Math.random(); s.c = k < 0.6 ? [140, 220, 255] : k < 0.8 ? [255, 255, 255] : k < 0.9 ? [255, 140, 220] : [255, 220, 140]; };
    for (let i = 0; i < N; i++) { const s = {}; reset(s, false); stars.push(s); }
    const resize = () => { W = canvas.width = Math.round(canvas.clientWidth * DPR); H = canvas.height = Math.round(canvas.clientHeight * DPR); };
    const frame = (now) => {
      if (!running) return; raf = requestAnimationFrame(frame);
      const el = (now - t0) / 1000; speed = 0.25 + Math.pow(Math.min(el / 2.2, 1), 2) * 2.6;
      ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = 'rgba(2,4,18,0.35)'; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      const cx = W / 2, cy = H / 2, f = Math.min(W, H) * 0.5;
      for (const s of stars) {
        s.pz = s.z; s.z -= speed * 0.016;
        if (s.z <= 0.02) { reset(s, true); continue; }
        const x = cx + (s.x / s.z) * f, y = cy + (s.y / s.z) * f, px = cx + (s.x / s.pz) * f, py = cy + (s.y / s.pz) * f;
        const a = Math.min(1, (1 - s.z) * 1.4);
        ctx.strokeStyle = `rgba(${s.c[0]},${s.c[1]},${s.c[2]},${a})`; ctx.lineWidth = (1 - s.z) * 2.6 * DPR + 0.4;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(x, y); ctx.stroke();
      }
      // centre glow grows as we approach
      const g = Math.min(1, el / 2.4), rr = Math.min(W, H) * (0.06 + 0.22 * g);
      const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, rr);
      cg.addColorStop(0, `rgba(235,250,255,${0.55 + 0.45 * g})`); cg.addColorStop(0.35, `rgba(90,200,255,${0.35 * g + 0.1})`); cg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, TAU); ctx.fill();
    };
    this.start = () => { running = true; resize(); ctx.fillStyle = '#02040f'; ctx.fillRect(0, 0, W, H); t0 = performance.now(); raf = requestAnimationFrame(frame); };
    this.stop = () => { running = false; cancelAnimationFrame(raf); };
  }

  /* ---------- Background galaxy behind the app ---------- */
  let bg = null;
  const bgCanvas = () => document.getElementById('bgfx');
  const setBackground = (on) => {
    const c = bgCanvas(); if (!c) return;
    if (!bg) bg = new Galaxy(c, { count: 3000, scale: 0.55, cy: 0.3, dim: 0.75, fps: 30, stars: 200, spikes: 5 });
    if (on && !document.hidden) { c.style.opacity = '1'; bg.start(); }
    else { c.style.opacity = '0.35'; bg.stop(); }
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden && bg) bg.stop(); else if (bg && window.MU_FX._bgWanted) bg.start(); });

  /* ---------- Intro sequence ---------- */
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function playIntro(o) {
    const el = document.createElement('div'); el.id = 'intro';
    el.innerHTML = `<canvas class="fx warp"></canvas><canvas class="fx gal"></canvas><div class="flash"></div>
      <div class="intro-ui"><div class="kicker">Welcome ${o.returning ? 'back' : 'to your'}</div>
      <h1 class="brand"><span>${o.name.toUpperCase()}'S</span><span>UNIVERSE</span></h1>
      <div class="sub">${o.sub || ''}</div><button class="enter" id="enterBtn">Tap to enter</button></div>
      <button class="skip" id="skipBtn">Skip ›</button>`;
    document.body.appendChild(el);
    const warpC = el.querySelector('.warp'), galC = el.querySelector('.gal');
    const warp = new Warp(warpC), gal = new Galaxy(galC, { count: 4600, scale: 0.55, cy: 0.4, spikes: 8 });
    let phase = 0, timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    const toGalaxy = () => {
      if (phase >= 1) return; phase = 1;
      el.classList.add('flashing'); later(() => { warp.stop(); warpC.style.display = 'none'; gal.start(); el.classList.add('galaxy'); }, 260);
      later(() => el.classList.add('titled'), 700);
    };
    const finish = () => {
      if (phase === 2) return; phase = 2; timers.forEach(clearTimeout);
      el.classList.add('leaving'); setTimeout(() => { gal.stop(); warp.stop(); el.remove(); o.onDone && o.onDone(); }, 650);
    };
    if (reduce) { warpC.style.display = 'none'; gal.start(); el.classList.add('galaxy', 'titled'); phase = 1; }
    else { warp.start(); later(toGalaxy, 2300); }
    el.querySelector('#enterBtn').addEventListener('click', (e) => { e.stopPropagation(); if (phase === 0) toGalaxy(); else finish(); });
    el.querySelector('#skipBtn').addEventListener('click', (e) => { e.stopPropagation(); finish(); });
    el.addEventListener('click', () => { if (phase === 0) toGalaxy(); });
  }

  window.MU_FX = { playIntro, setBackground: (on) => { window.MU_FX._bgWanted = on; setBackground(on); }, _bgWanted: false };
})();
