/* Mario's Universe — art: line icons, the ranger character, planets, Deco emblems. */
(() => {
  'use strict';
  const MU = window.MU;

  /* ---------- line icons (24×24, stroke = currentColor) ---------- */
  const P = {
    home: '<path d="M3 11 12 3l9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
    planet: '<circle cx="12" cy="12" r="6"/><ellipse cx="12" cy="12" rx="11" ry="3.6" transform="rotate(-20 12 12)"/>',
    review: '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/>',
    locker: '<path d="M6 10a6 6 0 0 1 12 0v4a6 6 0 0 1-12 0z"/><path d="M7 11h10l-1.5 3h-7z"/>',
    more: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    flame: '<path d="M12 3c1 4 6 5.5 6 11a6 6 0 0 1-12 0c0-3 1.5-4.5 3-6 .5 2 1.5 3 2.5 3C12 8 11 6 12 3z"/>',
    coin: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7l3 5-3 5-3-5z"/>',
    clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="1"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',
    unlock: '<rect x="5" y="10.5" width="14" height="10" rx="1"/><path d="M8 10.5V7a4 4 0 0 1 7.5-2"/>',
    check: '<path d="M4 12.5 9.5 18 20 6.5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    sound: '<path d="M4 9.5h4l5-4v13l-5-4H4z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/>',
    mute: '<path d="M4 9.5h4l5-4v13l-5-4H4z"/><path d="M17 9.5l5 5M22 9.5l-5 5"/>',
    swap: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
    bolt: '<path d="M13 2 5 13.5h6L10 22l9-12h-6z"/>',
    shield: '<path d="M12 3 4.5 6v6c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6z"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H4.5a3 3 0 0 0 3.5 4M16 6h3.5a3 3 0 0 1-3.5 4M12 13v4M8.5 20h7l-1-3h-5z"/>',
    sword: '<path d="M14.5 4.5 20 4l-.5 5.5L9 20l-3-3z"/><path d="M5 14l5 5M3.5 20.5 6 18"/>',
    book: '<path d="M4 5.5C7 4 9.5 4 12 6c2.5-2 5-2 8-.5V19c-3-1.5-5.5-1.5-8 .5-2.5-2-5-2-8-.5z"/><path d="M12 6v13.5"/>',
    cards: '<rect x="3" y="7" width="12" height="14" rx="1"/><path d="M8 3.5h12v14"/>',
    pen: '<path d="M4 20l1-4.5L16 4.5l3.5 3.5-11 11z"/><path d="M14 7l3 3"/>',
    play: '<path d="M7 4.5v15l12-7.5z"/>',
    star: '<path d="M12 3l2.6 5.8 6.4.6-4.8 4.3 1.4 6.3L12 16.8 6.4 20l1.4-6.3L3 9.4l6.4-.6z"/>',
    wind: '<path d="M3 9h11a3 3 0 1 0-3-3M3 15h15a3 3 0 1 1-3 3M3 12h8"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
    offline: '<path d="M2 8.5a15 15 0 0 1 20 0M5.5 12a10 10 0 0 1 13 0M9 15.5a5 5 0 0 1 6 0"/><path d="M3 3l18 18"/>',
    right: '<path d="M9 5l7 7-7 7"/>',
    left: '<path d="M15 5l-7 7 7 7"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="1"/><path d="M16 10.5l5-3v9l-5-3z"/>',
    walk: '<circle cx="13" cy="4.5" r="2"/><path d="M10 21l2.5-6.5L15 17v4M8 12l3.5-4.5 3 2 3 1M11.5 7.5 10 13"/>',
    gift: '<rect x="3.5" y="9" width="17" height="11.5" rx="1"/><path d="M2.5 9h19M12 9v11.5M12 9C9 9 7 7.8 7 6s2-2.5 5 3c3-5.5 5-4.8 5-3s-2 3-5 3"/>',
    season: '<path d="M4 6h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4z"/><path d="M10 6v12" stroke-dasharray="2 2"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="1"/><path d="M16 8V4H4v12h4"/>',
    install: '<path d="M12 3v12M7 10l5 5 5-5M4 19h16"/>'
  };
  MU.icon = (n, size = 20, extra = '') => `<svg class="ic ${extra}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;

  /* ---------- colour helpers ---------- */
  const hex = (h) => { h = h.replace('#', ''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
  const mix = (c, t, k) => { const a = hex(c), b = hex(t); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * k).toString(16).padStart(2, '0')).join(''); };

  /* ---------- the ranger (customisable character) ---------- */
  let uid = 0;
  MU.ranger = (size = 220, eq) => {
    eq = eq || MU.S.eq; const id = 'r' + (++uid);
    const suit = MU.item(eq.suit) || MU.item('suit-cobalt'), trim = MU.item(eq.trim) || MU.item('trim-gold');
    const helm = eq.helm || 'helm-std', back = eq.back || 'back-none', aura = MU.item(eq.aura);
    const base = suit.col, hi = mix(base, '#ffffff', 0.35), lo = mix(base, '#000000', 0.45), tr = trim.col, under = '#14151f';
    const nebula = suit.fx === 'nebula';
    const fillMain = `url(#${id}g)`;
    const auraSvg = aura && aura.col ? `<ellipse cx="100" cy="170" rx="88" ry="135" fill="url(#${id}a)"/>` : '';
    let backSvg = '';
    if (back === 'back-cape') backSvg = `<path d="M66 96 C58 160 50 230 40 290 L160 290 C150 230 142 160 134 96 Z" fill="url(#${id}c)"/><path d="M66 96 C58 160 50 230 40 290" stroke="${tr}" stroke-width="2" fill="none" opacity=".8"/><path d="M134 96 C142 160 150 230 160 290" stroke="${tr}" stroke-width="2" fill="none" opacity=".8"/>`;
    if (back === 'back-jet') backSvg = `<rect x="62" y="92" width="22" height="62" rx="9" fill="${lo}" stroke="${tr}" stroke-width="1.5"/><rect x="116" y="92" width="22" height="62" rx="9" fill="${lo}" stroke="${tr}" stroke-width="1.5"/>
      <path d="M65 154 L73 186 L81 154 Z" fill="url(#${id}f)"/><path d="M119 154 L127 186 L135 154 Z" fill="url(#${id}f)"/>`;
    if (back === 'back-wings') backSvg = `<g opacity=".9" fill="url(#${id}w)" stroke="${tr}" stroke-width="1.2"><path d="M80 104 L10 60 L30 110 L4 120 L34 140 L14 168 L78 140 Z"/><path d="M120 104 L190 60 L170 110 L196 120 L166 140 L186 168 L122 140 Z"/></g>`;
    let helmSvg = '';
    if (helm === 'helm-crest') helmSvg = `<path d="M100 14 C112 22 116 34 114 44 L100 40 L86 44 C84 34 88 22 100 14 Z" fill="${tr}"/>`;
    if (helm === 'helm-horns') helmSvg = `<path d="M80 42 C66 34 62 20 66 8 C72 22 80 28 88 32 Z" fill="${tr}"/><path d="M120 42 C134 34 138 20 134 8 C128 22 120 28 112 32 Z" fill="${tr}"/>`;
    if (helm === 'helm-halo') helmSvg = `<ellipse cx="100" cy="14" rx="26" ry="6" fill="none" stroke="${tr}" stroke-width="3"/><ellipse cx="100" cy="14" rx="26" ry="6" fill="none" stroke="#fff" stroke-width="1" opacity=".7"/>`;
    if (helm === 'helm-crown') helmSvg = `<path d="M78 34 L80 16 L90 26 L100 10 L110 26 L120 16 L122 34 Z" fill="${tr}" stroke="${mix(tr, '#000000', 0.3)}" stroke-width="1"/><circle cx="100" cy="22" r="2.6" fill="#fff"/>`;
    return `<svg width="${size}" height="${size * 1.5}" viewBox="0 0 200 300" class="ranger" aria-hidden="true">
      <defs>
        <linearGradient id="${id}g" x1="0" x2="1" y1="0" y2="0">${nebula ? '<stop offset="0" stop-color="#6d3ad6"/><stop offset=".5" stop-color="#2a1660"/><stop offset="1" stop-color="#c43aa8"/>' : `<stop offset="0" stop-color="${hi}"/><stop offset=".55" stop-color="${base}"/><stop offset="1" stop-color="${lo}"/>`}</linearGradient>
        <linearGradient id="${id}v" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#e9fbff"/><stop offset=".35" stop-color="${tr}"/><stop offset="1" stop-color="#0a0f22"/></linearGradient>
        <linearGradient id="${id}c" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${lo}"/><stop offset="1" stop-color="${mix(base, '#000000', 0.7)}"/></linearGradient>
        <linearGradient id="${id}f" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="${tr}"/><stop offset="1" stop-color="${tr}" stop-opacity="0"/></linearGradient>
        <linearGradient id="${id}w" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${tr}" stop-opacity=".75"/><stop offset="1" stop-color="${tr}" stop-opacity=".05"/></linearGradient>
        <radialGradient id="${id}a"><stop offset="0" stop-color="${aura && aura.col ? aura.col : '#000'}" stop-opacity=".55"/><stop offset="1" stop-color="${aura && aura.col ? aura.col : '#000'}" stop-opacity="0"/></radialGradient>
      </defs>
      ${auraSvg}${backSvg}
      ${(() => { const side = `
        <path d="M84 170 C80 196 76 214 76 232 C75 250 74 266 72 282 L91 282 C92 266 94 250 96 232 C98 214 99 194 100 176 Z" fill="${fillMain}"/>
        <path d="M76 222 L96 224 L95 244 L75 242 Z" fill="${under}" stroke="${tr}" stroke-width="1.4"/>
        <path d="M66 280 L92 280 L94 294 L60 294 C60 288 62 283 66 280 Z" fill="${under}" stroke="${tr}" stroke-width="1" />
        <path d="M86 186 C84 200 82 210 81 220 M84 250 C83 260 82 268 81 276" stroke="${tr}" stroke-width="1.4" fill="none" opacity=".85"/>
        <path d="M66 96 C57 112 52 130 52 148 L65 151 C67 134 71 119 77 107 Z" fill="${fillMain}"/>
        <path d="M52 147 C50 165 47 180 47 194 L62 197 C62 182 63 166 65 151 Z" fill="${fillMain}"/>
        <path d="M45 172 L63 175 L62 199 L44 197 Z" fill="${under}" stroke="${tr}" stroke-width="1.3"/>
        <path d="M44 198 C42 206 46 214 54 214 C60 214 63 208 62 199 Z" fill="${under}"/>
        <path d="M58 112 C55 124 54 134 54 142" stroke="${tr}" stroke-width="1.3" fill="none" opacity=".8"/>
        <path d="M52 93 C50 77 72 72 85 81 L83 109 C68 113 55 107 52 93 Z" fill="${fillMain}" stroke="${tr}" stroke-width="1.6"/>
        <path d="M58 90 C60 82 70 80 78 84" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none" stroke-linecap="round"/>`;
        return `<g>${side}</g><g transform="translate(200 0) scale(-1 1)">${side}</g>`; })()}
      <path d="M68 90 C80 84 120 84 132 90 L127 128 C124 144 118 158 116 172 L84 172 C82 158 76 144 73 128 Z" fill="${fillMain}"/>
      <path d="M78 98 C90 94 110 94 122 98 L118 124 C112 132 88 132 82 124 Z" fill="${under}" opacity=".5"/>
      <path d="M80 122 C90 130 110 130 120 122" stroke="${tr}" stroke-width="1.4" fill="none" opacity=".8"/>
      <path d="M100 100 L110 113 L100 126 L90 113 Z" fill="${tr}"/><path d="M100 106 L105 113 L100 120 L95 113 Z" fill="#fff" opacity=".85"/>
      <path d="M90 138 L110 138 M89 148 L111 148 M90 158 L110 158" stroke="${under}" stroke-width="2" opacity=".55"/>
      <path d="M82 166 L118 166 L117 178 L83 178 Z" fill="${under}"/><path d="M95 166 L105 166 L105 178 L95 178 Z" fill="${tr}"/>
      <!-- neck + helmet -->
      <rect x="92" y="74" width="16" height="16" fill="${under}"/>
      <path d="M100 22 C120 22 130 36 130 54 C130 70 120 82 100 84 C80 82 70 70 70 54 C70 36 80 22 100 22 Z" fill="${fillMain}"/>
      <path d="M76 50 C82 44 118 44 124 50 L120 64 C112 70 88 70 80 64 Z" fill="url(#${id}v)" stroke="${tr}" stroke-width="1.4"/>
      <path d="M82 52 C90 49 100 49 106 50" stroke="#fff" stroke-width="2" opacity=".75" fill="none" stroke-linecap="round"/>
      <path d="M100 24 L100 44" stroke="${tr}" stroke-width="1.6" opacity=".9"/>
      ${helmSvg}
    </svg>`;
  };

  /* ---------- planets ---------- */
  MU.planet3d = (s, ring) => `<div class="planet3d" style="--c1:${s.c1};--c2:${s.c2};--glow:${s.c1}66;--glow2:${s.c1}22"><div class="ball"></div>${ring ? '<div class="ring"></div>' : ''}</div>`;

  /* ---------- Deco sunburst emblem ---------- */
  MU.emblem = (ic, size = 120) => {
    let rays = ''; for (let i = 0; i < 24; i++) { const a = i * 15; rays += `<line x1="60" y1="60" x2="60" y2="${i % 2 ? 10 : 2}" transform="rotate(${a} 60 60)" stroke="url(#emg)" stroke-width="${i % 2 ? 1 : 1.6}"/>`; }
    return `<div class="emblem" style="width:${size}px;height:${size}px"><svg viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true">
      <defs><linearGradient id="emg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f3dca2"/><stop offset="1" stop-color="#9c7a36"/></linearGradient></defs>
      ${rays}<circle cx="60" cy="60" r="30" fill="#0b0c16" stroke="url(#emg)" stroke-width="1.6"/><circle cx="60" cy="60" r="25" fill="none" stroke="#d9b66d" stroke-opacity=".4"/>
      <rect x="54" y="2" width="12" height="12" transform="rotate(45 60 8)" fill="#d9b66d"/></svg><div class="emblem-ic">${MU.icon(ic, size * 0.26)}</div></div>`;
  };
})();
