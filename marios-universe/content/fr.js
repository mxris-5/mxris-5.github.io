/* Mario's Universe — French world "Lumière" (AQA GCSE French 8652, Foundation tier, exams from 2026).
   Built from the AQA specification (v1.2): themes 3.1, Foundation grammar 3.2.1, the Foundation vocabulary list (fr_vocab.js)
   and Appendix 1 sound-symbol correspondences. Every text, role-play, task and model answer is written for this app.
   Verb forms are produced by the conjugation tables below (checked by tests/fr_check.js against an independent table). */
(function () {
  const { ri, pick, shuffle, mc } = window.MUQ;
  const VOC = window.FR_VOCAB || [];

  /* ---------- the specification points progress is measured against ---------- */
  const SPEC = ['SSC sounds', 'Nouns & articles', 'Adjectives', 'Determiners', 'Pronouns', 'Present tense', 'Negatives', 'Questions',
    'Modals', 'Perfect tense', 'Imperfect', 'Near future', 'Reflexives', 'Imperative', 'Prepositions', 'Comparatives',
    'T1 Identity', 'T1 Healthy living', 'T1 Education & work', 'T2 Free time', 'T2 Festivals', 'T2 Celebrity', 'T3 Travel', 'T3 Media & tech', 'T3 Environment & home',
    'P1 Listening', 'P1 Dictation', 'P2 Role-play', 'P2 Read aloud', 'P2 Photo card', 'P3 Reading', 'P3 Translation', 'P4 Photo', 'P4 50 words', 'P4 Grammar', 'P4 Translation', 'P4 90 words'];

  /* ---------- text helpers ---------- */
  const deacc = (s) => String(s).replace(/œ/g, 'oe').replace(/Œ/g, 'OE').replace(/æ/g, 'ae').normalize('NFD').replace(/[̀-ͯ]/g, '');
  // Make two answers comparable: case, curly apostrophes, punctuation, spacing.
  const norm = (s) => String(s).toLowerCase().replace(/[’‘`´ʼ]/g, "'").replace(/[«»"“”.,!?;:…()]/g, ' ').replace(/\s*'\s*/g, "'").replace(/-/g, '-').replace(/\s+/g, ' ').trim();
  // Check a typed French answer. Returns { ok, accent } — accent: right letters, but an accent missing or wrong.
  const check = (input, answers) => { const a = norm(input); if (!a) return { ok: false };
    for (const x of answers) if (norm(x) === a) return { ok: true, accent: false };
    for (const x of answers) if (deacc(norm(x)) === deacc(a)) return { ok: true, accent: true };
    return { ok: false }; };
  // Word-by-word comparison for feedback (dictation): marks which of the target words were missed.
  const diffWords = (input, target) => { const A = norm(input).split(' '), B = norm(target).split(' '); const n = A.length, m = B.length;
    const L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = deacc(A[i]) === deacc(B[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const ok = new Array(m).fill(false); let i = 0, j = 0;
    while (i < n && j < m) { if (deacc(A[i]) === deacc(B[j])) { ok[j] = A[i] === B[j] ? 'y' : 'a'; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
    return String(target).split(/\s+/).map((w, k) => [w, ok[k] || 'n']); };

  /* ---------- question makers ---------- */
  // Typed French answer. answers: first is the model answer shown; the rest are also accepted.
  const txt = (q, answers, explain, extra) => Object.assign({ type: 'txt', q, answer: answers[0], accept: answers, explain: Array.isArray(explain) ? explain : [explain] }, extra || {});
  // Self-marked: write or say it, then compare with the model and the key points.
  const self = (q, model, points, explain, extra) => Object.assign({ type: 'self', q, answer: model, points: points || [], explain: Array.isArray(explain) ? explain : [explain || 'Compare with the model, point by point.'] }, extra || {});
  // A fact question (same shape as the other worlds): level, question, answer, wrong answers, explanation, extras
  const Q = (l, q, a, w, e, x) => Object.assign({ l, q, a, w, e: Array.isArray(e) ? e : [e] }, x || {});
  const bank = (prefix, items) => {
    const by = {}; items.forEach(it => { (by[it.l] = by[it.l] || []).push(it); });
    return Object.keys(by).map(l => { const arr = by[l]; let last = -1;
      return { id: `${prefix}-${l}`, level: +l, bank: arr, make() {
        let k = ri(0, arr.length - 1); if (arr.length > 1 && k === last) k = (k + 1) % arr.length; last = k; const it = arr[k];
        const extra = { marks: it.m || (it.l === 3 ? 2 : 1) }; ['say', 'text', 'textTitle', 'textFrom', 'hide'].forEach(f => { if (it[f] != null) extra[f] = it[f]; });
        if (it.text != null && it.textFrom == null) extra.textFrom = 0;
        if (it.kind === 'txt') return txt(it.q, [it.a].concat(it.w || []), it.e, extra);
        if (it.kind === 'self') return self(it.q, it.a, it.w, it.e, extra);
        return mc(it.q, it.a, shuffle(it.w), it.e, extra); } }; });
  };
  const gen = (id, level, make) => ({ id, level, make });
  const ids = (gens) => gens.map(g => g.id);

  /* ---------- vocabulary ---------- */
  const NOUN = { m: 1, f: 1 };
  const clean = (e) => String(e).replace(/\s*\((?:m|f|m, f|pl|mpl|fpl|f\)pl|sing|subj|obj|emph|reflex|indirect obj|m, f before a vowel or h|mpl, mixed gender pl|m, mixed gender|sing informal|pl, sing formal|formal|m, f, mixed gender pl)\)/g, '').replace(/\s+/g, ' ').trim();
  const senses = (e) => clean(e).toLowerCase().split(/[,;/]| or /).map(s => s.replace(/^\(to\)\s*|^the\s+|^a\s+|^an\s+/, '').trim()).filter(Boolean);
  const vowel = (w) => /^[aeiouyàâéèêëîïôûüœh]/i.test(w);
  const isPlain = (f) => !/[;…(\/?!*]/.test(f) && !/^[A-Z]/.test(f);
  const art = (v) => v.p === 'm' ? (vowel(v.f) ? "l'" : 'le ') + v.f : v.p === 'f' ? (vowel(v.f) ? "l'" : 'la ') + v.f : v.p === 'mp' || v.p === 'fp' ? 'les ' + v.f : v.f;
  const indef = (v) => (v.p === 'm' ? 'un ' : 'une ') + v.f;
  const show = (v) => v.p === 'v' ? v.f.split(';')[0].trim() : (NOUN[v.p] || v.p === 'mp' || v.p === 'fp') ? art(v) : v.f;
  const vocab = (topics, pos) => VOC.filter(v => (!topics || topics.some(t => t === 'g' ? !v.t.length : v.t.includes(t))) && (!pos || pos.includes(v.p)));
  const overlap = (a, b) => { const A = senses(a.e), B = senses(b.e); return A.some(x => B.includes(x)) || deacc(a.f) === deacc(b.f); };
  const grp = (p) => /^(m|f|mf|mp|fp)$/.test(p) ? 'n' : p;
  const distract = (v, pool, n, key) => { const out = [], seen = new Set([key(v)]), same = pool.filter(c => grp(c.p) === grp(v.p));
    for (const c of shuffle(same).concat(shuffle(pool))) { if (out.length >= n) break; const k = key(c); if (c === v || seen.has(k) || overlap(c, v)) continue; seen.add(k); out.push(c); } return out; };
  // Vocabulary question makers for a set of topics
  const vocabGens = (prefix, topics, opt) => {
    opt = opt || {}; const pool = vocab(topics).filter(v => v.p !== 'w' && v.p !== 'i' && !/[…]/.test(v.f) && v.e.length < 60 && !(v.p === 'a' && /\((f|mpl|fpl|f\)|m\/f)/.test(v.e)) && !/^(d|pr|c|p)$/.test(v.p));
    const nouns = pool.filter(v => NOUN[v.p] && isPlain(v.f) && !v.t.includes('cu'));
    const typed = pool.filter(v => (NOUN[v.p] || v.p === 'a' || v.p === 'v' || v.p === 'av') && !/[;…(*?!]/.test(v.f) && !/^[A-Z]/.test(v.f) && !/^se |^s'/.test(v.f));
    const out = [];
    out.push(gen(`${prefix}-mean`, 1, () => { const v = pick(pool), ds = distract(v, pool, 3, x => clean(x.e));
      return mc(`What does "${show(v)}" mean?`, clean(v.e), ds.map(d => clean(d.e)), [`${show(v)} = ${clean(v.e)}.`], { say: show(v) }); }));
    out.push(gen(`${prefix}-fr`, 1, () => { const v = pick(pool), ds = distract(v, pool, 3, x => show(x));
      return mc(`Which is the French for "${clean(v.e)}"?`, show(v), ds.map(show), [`${clean(v.e)} = ${show(v)}.`]); }));
    out.push(gen(`${prefix}-hear`, 2, () => { const v = pick(pool), ds = distract(v, pool, 3, x => clean(x.e));
      return mc('Listen. What does the word mean?', clean(v.e), ds.map(d => clean(d.e)), [`You heard: ${show(v)} = ${clean(v.e)}.`], { say: show(v), hide: true }); }));
    if (nouns.length > 6) out.push(gen(`${prefix}-gen`, 2, () => { const v = pick(nouns);
      return mc(`Masculine or feminine? ___ ${v.f} (${clean(v.e)})`, v.p === 'm' ? 'un' : 'une', [v.p === 'm' ? 'une' : 'un'], [`${indef(v)} — ${v.p === 'm' ? 'masculine (le/un)' : 'feminine (la/une)'}.`, 'Always learn a noun with its article — the gender is part of the word.']); }));
    if (typed.length > 6) out.push(gen(`${prefix}-type`, 3, () => { const v = pick(typed), n = NOUN[v.p];
      const variants = v.f.split('/').map(s => s.trim()); const ans = n ? variants.map(w => art(Object.assign({}, v, { f: w }))) : variants;
      return txt(`Type the French for "${clean(v.e)}"${n ? ' — with le, la or l\'' : v.p === 'v' ? ' (the infinitive)' : ''}.`, ans, [`${clean(v.e)} = ${ans[0]}.`, n ? 'Gender matters in the writing paper: learn the article with the noun.' : 'Accents count in writing — check every é, è, ê, à, ç.'], { marks: 1 }); }));
    const dict = typed.filter(v => !/\//.test(v.f));
    if (!opt.noDictation) out.push(gen(`${prefix}-dict`, 3, () => { const v = pick(dict); const w = show(v);
      return txt('Dictation: listen and type the word you hear.', [w], [`You heard "${w}" (${clean(v.e)}).`, 'Silent final letters and accents are where marks go.'], { say: w, hide: true, marks: 1 }); }));
    return out;
  };

  /* ---------- verbs: present tense tables ---------- */
  const P6 = ['je', 'tu', 'il/elle/on', 'nous', 'vous', 'ils/elles'];
  const SUBJ = [['je', 0], ['tu', 1], ['il', 2], ['elle', 2], ['on', 2], ['nous', 3], ['vous', 4], ['ils', 5], ['elles', 5]];
  const T = (s) => s.split(' ');
  const IRR = {
    'être': T('suis es est sommes êtes sont'), 'avoir': T('ai as a avons avez ont'), 'aller': T('vais vas va allons allez vont'), 'faire': T('fais fais fait faisons faites font'),
    'pouvoir': T('peux peux peut pouvons pouvez peuvent'), 'vouloir': T('veux veux veut voulons voulez veulent'), 'devoir': T('dois dois doit devons devez doivent'), 'savoir': T('sais sais sait savons savez savent'),
    'mettre': T('mets mets met mettons mettez mettent'), 'promettre': T('promets promets promet promettons promettez promettent'),
    'dire': T('dis dis dit disons dites disent'), 'lire': T('lis lis lit lisons lisez lisent'), 'écrire': T('écris écris écrit écrivons écrivez écrivent'), 'décrire': T('décris décris décrit décrivons décrivez décrivent'),
    'voir': T('vois vois voit voyons voyez voient'), 'croire': T('crois crois croit croyons croyez croient'), 'boire': T('bois bois boit buvons buvez boivent'),
    'connaître': T('connais connais connaît connaissons connaissez connaissent'), 'courir': T('cours cours court courons courez courent'),
    'recevoir': T('reçois reçois reçoit recevons recevez reçoivent'), 'rire': T('ris ris rit rions riez rient'), 'sourire': T('souris souris sourit sourions souriez sourient'),
    'suivre': T('suis suis suit suivons suivez suivent'), 'vivre': T('vis vis vit vivons vivez vivent'), 'mourir': T('meurs meurs meurt mourons mourez meurent')
  };
  // The anchor-verb clusters named in the specification
  const CLUSTER = { prendre: ['prendre', 'comprendre', 'apprendre', 'surprendre'], venir: ['venir', 'devenir', 'revenir'], partir: ['partir', 'sortir', 'dormir', 'servir'],
    ouvrir: ['ouvrir', 'découvrir'], traduire: ['traduire', 'conduire', 'construire', 'détruire', 'réduire'], entendre: ['entendre', 'attendre', 'vendre', 'répondre', 'perdre', 'descendre'],
    choisir: ['choisir', 'finir', 'réussir', 'remplir'] };
  const clusterOf = (inf) => Object.keys(CLUSTER).find(k => CLUSTER[k].includes(inf));
  const erForms = (inf) => { const st = inf.slice(0, -2);
    let f = [st + 'e', st + 'es', st + 'e', st + 'ons', st + 'ez', st + 'ent'];
    if (/ger$/.test(inf)) f[3] = st + 'eons';
    if (/cer$/.test(inf)) f[3] = st.slice(0, -1) + 'çons';
    const grave = (s) => s.replace(/[eé]([^aeiouéèê]+)$/, 'è$1');
    if (/^(acheter|lever|peser|se lever|amener|mener)$/.test(inf) || /é[^aeiouéèê]+er$/.test(inf)) { const b = grave(st); [0, 1, 2, 5].forEach(i => { f[i] = b + ['e', 'es', 'e', '', '', 'ent'][i]; }); }
    if (/^(appeler|jeter|rappeler)$/.test(inf)) { const b = st + st.slice(-1); [0, 1, 2, 5].forEach(i => { f[i] = b + ['e', 'es', 'e', '', '', 'ent'][i]; }); }
    if (/(oyer|uyer)$/.test(inf) || /ayer$/.test(inf)) { const b = st.slice(0, -1) + 'i'; [0, 1, 2, 5].forEach(i => { f[i] = b + ['e', 'es', 'e', '', '', 'ent'][i]; }); }
    return f; };
  const present = (inf) => { if (IRR[inf]) return IRR[inf].slice(); const c = clusterOf(inf), st = inf.slice(0, -2);
    if (c === 'prendre') { const b = inf.slice(0, -3); return [b + 'ds', b + 'ds', b + 'd', b + 'ons', b + 'ez', b + 'nent']; }
    if (c === 'venir') { const b = inf.slice(0, -5); return [b + 'viens', b + 'viens', b + 'vient', b + 'venons', b + 'venez', b + 'viennent']; }
    if (c === 'partir') { const b = inf.slice(0, -2), sg = b.slice(0, -1); return [sg + 's', sg + 's', sg + 't', b + 'ons', b + 'ez', b + 'ent']; }
    if (c === 'ouvrir') { const b = st; return [b + 'e', b + 'es', b + 'e', b + 'ons', b + 'ez', b + 'ent']; }
    if (c === 'traduire') { const b = inf.slice(0, -2); return [b + 's', b + 's', b + 't', b + 'sons', b + 'sez', b + 'sent']; }
    if (c === 'entendre') { const b = st; return [b + 's', b + 's', b, b + 'ons', b + 'ez', b + 'ent']; }
    if (c === 'choisir') { const b = st; return [b + 'is', b + 'is', b + 'it', b + 'issons', b + 'issez', b + 'issent']; }
    if (/er$/.test(inf)) return erForms(inf);
    return null; };
  const REFL = (inf) => /^(se |s')/.test(inf);
  const base = (inf) => inf.replace(/^se |^s'/, '');
  const reflPron = ['me', 'te', 'se', 'nous', 'vous', 'se'];
  const withRefl = (p, form) => { const r = reflPron[p]; return (r.length === 2 && vowel(form) && /^[aeiouyéèêàh]/i.test(form)) ? r[0] + "'" + form : r + ' ' + form; };
  // Full subject + verb: "je joue", "j'aime", "il se lève"
  const subj = (s, form) => s === 'je' && /^[aeiouyéèêàh]/i.test(form) ? "j'" + form : s + ' ' + form;
  const conj = (inf, s) => { const p = SUBJ.find(x => x[0] === s)[1], b = base(inf), f = present(b)[p];
    if (!REFL(inf)) return subj(s, f); const rp = withRefl(p, f); return (s === 'je' && /^m'/.test(rp)) ? 'je ' + rp : s + ' ' + rp; };

  /* ---------- perfect tense ---------- */
  const PP_IRR = { 'être': 'été', 'avoir': 'eu', 'faire': 'fait', 'mettre': 'mis', 'promettre': 'promis', 'dire': 'dit', 'lire': 'lu', 'écrire': 'écrit', 'décrire': 'décrit',
    'voir': 'vu', 'croire': 'cru', 'boire': 'bu', 'connaître': 'connu', 'courir': 'couru', 'recevoir': 'reçu', 'rire': 'ri', 'sourire': 'souri', 'suivre': 'suivi',
    'vivre': 'vécu', 'mourir': 'mort', 'pouvoir': 'pu', 'vouloir': 'voulu', 'devoir': 'dû', 'savoir': 'su' };
  const pp = (inf) => { const b = base(inf); if (PP_IRR[b]) return PP_IRR[b]; const c = clusterOf(b);
    if (c === 'prendre') return b.replace(/prendre$/, 'pris'); if (c === 'venir') return b.slice(0, -2) + 'u'; if (c === 'partir' || c === 'choisir') return b.slice(0, -1);
    if (c === 'ouvrir') return b.slice(0, -3) + 'ert'; if (c === 'traduire') return b.slice(0, -2) + 't'; if (c === 'entendre') return b.slice(0, -2) + 'u';
    if (/er$/.test(b)) return b.slice(0, -2) + 'é'; return null; };
  const ETRE = ['aller', 'venir', 'devenir', 'revenir', 'arriver', 'partir', 'sortir', 'entrer', 'rentrer', 'rester', 'tomber', 'monter', 'descendre', 'retourner', 'mourir', 'naître'];
  const usesEtre = (inf) => REFL(inf) || ETRE.includes(base(inf));
  // g: 'm' | 'f' | 'mp' | 'fp' — who the subject is (only matters with être)
  const agree = (p, g) => p + ({ m: '', f: 'e', mp: 's', fp: 'es' }[g] || '');
  const perfect = (inf, s, g) => { const p = SUBJ.find(x => x[0] === s)[1], aux = usesEtre(inf) ? IRR['être'][p] : IRR['avoir'][p], part = usesEtre(inf) ? agree(pp(inf), g || 'm') : pp(inf);
    if (REFL(inf)) return s === 'je' ? 'je me suis ' + part : s + ' ' + withRefl(p, aux) + ' ' + part; return subj(s, aux) + ' ' + part; };

  /* ---------- imperfect (je, tu, il/elle/on only at Foundation) ---------- */
  const impStem = (inf) => { const b = base(inf); if (b === 'être') return 'ét'; const n = present(b)[3]; return n.replace(/ons$/, ''); };
  const imperfect = (inf, s) => { const p = SUBJ.find(x => x[0] === s)[1]; if (p > 2) return null; const f = impStem(inf) + ['ais', 'ais', 'ait'][p];
    if (REFL(inf)) return s + ' ' + withRefl(p, f); return subj(s, f); };
  /* ---------- near future ---------- */
  const future = (inf, s) => { const p = SUBJ.find(x => x[0] === s)[1]; let v = base(inf); if (REFL(inf)) v = (reflPron[p].length === 2 && vowel(v) ? reflPron[p][0] + "'" : reflPron[p] + ' ') + v; return subj(s, IRR['aller'][p]) + ' ' + v; };

  /* ---------- English, for translation and meaning questions ---------- */
  const EN_SUBJ = { je: 'I', tu: 'you', il: 'he', elle: 'she', on: 'we', nous: 'we', vous: 'you', ils: 'they', elles: 'they' };

  /* ---------- verb drill makers ---------- */
  const verbDrill = (prefix, verbs, level, opt) => { opt = opt || {}; const persons = opt.persons || SUBJ.map(x => x[0]);
    return gen(`${prefix}`, level, () => { const inf = pick(verbs), s = pick(persons), ans = conj(inf, s), p = SUBJ.find(x => x[0] === s)[1];
      const forms = present(base(inf)); const wrong = shuffle(forms.filter((f, i) => i !== p && f !== forms[p]).map(f => REFL(inf) ? conj(inf, s).replace(forms[p], f) : subj(s, f)));
      // Plus "wrong pattern" endings the exam punishes: -er endings on non -er verbs and vice versa
      const b = base(inf), st = b.slice(0, -2), extra = IRR[b] || REFL(inf) ? [] : [subj(s, st + 'ent'), subj(s, st + 'ez'), subj(s, b)].filter(x => x !== ans);
      if (opt.typed) return txt(`Type the present tense: ${s} + ${inf}`, [ans, forms[p]], [`${inf} → ${P6.join(' / ')}: ${forms.join(', ')}.`, `So: ${ans}.`], { marks: 1, hint: 'Write the subject too, e.g. je joue' });
      return mc(`Present tense: ${s} (${inf})`, ans, wrong.concat(shuffle(extra)), [`${inf}: ${forms.map((f, i) => P6[i].split('/')[0] + ' ' + f).join(', ')}.`, `${s} → ${ans}.`]); }); };

  /* ---------- sources (real AQA papers, opened in the in-app viewer) ---------- */
  const AQA = 'https://www.aqa.org.uk/files/';
  const PAPERS = [
    { name: 'Paper 1 Listening · Foundation sample', note: 'AQA 8652/LF question paper (sample set 1)', url: AQA + 'resources.french.AQA-8652LF-SQP_PDF/c71be1ac8f2fa56828486d910af31933f585de65.pdf', embed: true },
    { name: 'Paper 1 Listening · sound file', note: 'The real Foundation recording (MP3, needs internet)', url: AQA + 'resources.french.AQA-8652LF-SSF_MP3/fd1e7b5a845bcec9ff4b0da7baa9d539957a4782.mp3', embed: true },
    { name: 'Paper 1 Listening · mark scheme', note: 'AQA 8652/LF mark scheme', url: AQA + 'resources.french.AQA-8652LF-SMS_PDF/2fe90b307ec5e1ca784745f7d2af943f7e44c1ad.pdf', embed: true },
    { name: 'Paper 1 Listening · transcript', note: 'What is said on the recording', url: AQA + 'resources.french.AQA-8652LF-STR_PDF/45ad1d3c0b8cee3c99cc6b491b9011600ef2c2b8.pdf', embed: true },
    { name: 'Paper 2 Speaking · sample cards', note: 'Role-plays, read-aloud texts and photo cards (Foundation and Higher)', url: AQA + 'resources.french.AQA-8652SFH-STB_PDF/585d85a1046e7d42e8fa78ffbbbc615237956248.pdf', embed: true },
    { name: 'Paper 2 Speaking · mark scheme', note: 'How the speaking test is marked', url: AQA + '35c631b5-dac5-4dd3-89cc-4feb94f58f0c/4556de7721919cac9a68b7048ee9828c628a06cc.pdf', embed: true },
    { name: 'Paper 3 Reading · Foundation sample', note: 'AQA 8652/RF question paper (sample set 1)', url: AQA + 'resources.french.AQA-8652RF-SQP_PDF/2ff0fa42fb06272872f84fc7be38bb580f7f864d.pdf', embed: true },
    { name: 'Paper 3 Reading · mark scheme', note: 'AQA 8652/RF mark scheme', url: AQA + 'resources.french.AQA-8652RF-SMS_PDF/36dadca33c2f23a32acd7087f3d5e8b23ff15553.pdf', embed: true },
    { name: 'Paper 4 Writing · Foundation sample', note: 'AQA 8652/WF question paper (sample set 1)', url: AQA + 'resources.french.AQA-8652WF-SQP_PDF/77e2132aa36f718b5d83855a457edfa01e4649b1.pdf', embed: true },
    { name: 'Paper 4 Writing · mark scheme', note: 'AQA 8652/WF mark scheme', url: AQA + 'resources.french.AQA-8652WF-SMS_PDF/2c9428c3df853f95bae6bff6b27d260933efddc4.pdf', embed: true },
    { name: 'AQA 8652 assessment resources', note: 'All sample sets, commentaries and future past papers (opens separately)', url: 'https://www.aqa.org.uk/subjects/french/gcse/french-8652/assessment-resources', embed: false }
  ];
  const BY = { L: [0, 1, 2, 3], S: [4, 5], R: [6, 7], W: [8, 9], G: [6, 8] };
  const register = (rid, topics) => { const W = window.MU_CONTENT.french, reg = W.regions.find(r => r.id === rid);
    topics.forEach(t => { t.sources = (BY[t.paper] || BY.G).map(i => PAPERS[i]); delete t.paper; }); reg.topics = reg.built ? reg.topics.concat(topics) : topics; reg.built = true; };

  // Build a topic. learn = { read: [...], ex: [question, [steps], answer], tip, models: [[label, text, why]] }
  const L = window.MU_LEARN = window.MU_LEARN || {};
  const topic = (o) => { const t = { id: o.id, title: o.title, grade: o.grade, spec: o.spec, blurb: o.blurb, videos: o.videos || [],
    cards: o.cards.map(c => ({ title: c[0], lines: c.slice(1) })), flash: o.flash.map(x => ({ f: x[0], b: x[1] })), gens: o.gens, paper: o.paper || 'G' };
    if (o.writing) t.writing = o.writing;
    if (o.learn) { const l = o.learn; L[o.id] = { read: l.read, example: l.ex ? { q: l.ex[0], steps: l.ex[1], a: l.ex[2] } : null, watch: l.tip, fr: true,
      models: l.models ? l.models.map(m => ({ label: m[0], text: m[1], why: m[2], fr: m[3] !== false })) : null, text: l.text || null, textTitle: l.textTitle || null }; }
    return t; };

  window.FRQ = { SPEC, Q, bank, gen, ids, txt, self, mc, ri, pick, shuffle, register, topic, check, norm, deacc, diffWords,
    VOC, vocab, vocabGens, clean, senses, show, art, indef, vowel, distract,
    P6, SUBJ, IRR, CLUSTER, present, conj, subj, pp, usesEtre, agree, perfect, imperfect, future, base, REFL, verbDrill, EN_SUBJ, PAPERS };

  const soon = (title, spec, grade) => ({ title, spec, grade, soon: true });
  const R = (id, name, grades, topics) => ({ id, name, grades, topics, built: false });
  window.MU_CONTENT = window.MU_CONTENT || {};
  window.MU_CONTENT.french = {
    id: 'french', name: 'French', board: 'AQA 8652 · Foundation', spec: SPEC,
    regions: [
      R('f1', 'Sounds & Spelling', '1–5', [soon('Sounds', ['SSC sounds'], '1–3')]),
      R('f2', 'Core Grammar I · Words', '1–4', [soon('Nouns', ['Nouns & articles'], '1–3')]),
      R('f3', 'Core Grammar II · The Present', '1–5', [soon('Present tense', ['Present tense'], '1–4')]),
      R('f4', 'Past & Future', '2–5', [soon('Perfect tense', ['Perfect tense'], '2–5')]),
      R('f5', 'Theme 1 · People & Lifestyle', '1–5', [soon('Identity', ['T1 Identity'], '1–4')]),
      R('f6', 'Theme 2 · Popular Culture', '1–5', [soon('Free time', ['T2 Free time'], '1–4')]),
      R('f7', 'Theme 3 · The World Around Us', '1–5', [soon('Travel', ['T3 Travel'], '1–4')]),
      R('f8', 'The Opinion Toolkit', '1–5', [soon('Opinions', ['P4 50 words'], '1–4')]),
      R('f9', 'Translation', '2–5', [soon('French to English', ['P3 Translation'], '2–5')]),
      R('f10', 'Speaking Exam', '1–5', [soon('Role-play', ['P2 Role-play'], '1–5')]),
      R('f11', 'Writing Exam', '1–5', [soon('Photo task', ['P4 Photo'], '1–5')]),
      R('f12', 'Listening & Reading Exams', '1–5', [soon('Listening', ['P1 Listening'], '1–5')])
    ]
  };
})();
