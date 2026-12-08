/* Mario's Universe offline support: saves the app on the device so it works with no internet. */
const VERSION = 'mu-v17';
const FILES = ['./', 'index.html', 'style.css', 'cs.css', 'fx.js', 'content/maths.js', 'content/maths_r2.js', 'content/maths_r3.js', 'content/qlib.js', 'content/maths_r4.js', 'content/maths_r5.js', 'content/maths_r6.js', 'content/maths_r7.js', 'content/maths_r8.js', 'content/maths_r8b.js', 'content/cs.js', 'content/cs_r1.js', 'content/cs_r3.js', 'content/cs_r4.js', 'content/cs_r5.js', 'content/cs_r7.js', 'content/cs_r8.js', 'content/cs_r9.js', 'content/learn_a.js', 'content/learn_b.js', 'content/learn_c.js', 'content/learn_d.js', 'content/sci.js', 'content/sci_b1.js', 'content/sci_b2.js', 'content/sci_b3.js', 'content/sci_c1.js', 'content/sci_c2.js', 'content/sci_p1.js', 'content/sci_p2.js', 'content/sci_x.js', 'content/eng.js', 'content/eng_r1.js', 'content/eng_r3.js', 'content/eng_r5.js', 'content/eng_r7.js', 'content/eng_r8.js', 'content/eng_r11.js', 'content/eng_r12.js', 'content/fr_vocab.js', 'content/fr.js', 'content/fr_r1.js', 'content/fr_r2.js', 'content/fr_r3.js', 'content/fr_r4.js', 'content/fr_r5.js', 'content/fr_r8.js', 'content/fr_r9.js', 'content/fr_r10.js', 'content/fr_r11.js', 'content/fr_r12.js', 'content/rs_sources.js', 'content/rs.js', 'content/rs_skills.js', 'content/rs_c1.js', 'content/rs_c2.js', 'content/rs_islam.js', 'content/rs_mark.js', 'content/rs_vault.js', 'content/rs_mocks.js', 'content/lit_quotes.js', 'content/lit_texts.js', 'content/lit.js', 'content/lit_r1.js', 'content/lit_r3.js', 'content/lit_r6.js', 'content/lit_r8.js', 'content/lit_r10.js', 'content/lit_r12.js', 'content/hist_dates.js', 'content/hist_sources.js', 'content/hist.js', 'content/hist_tasks.js', 'content/hist_r1.js', 'content/hist_med.js', 'content/hist_wf.js', 'content/hist_cw.js', 'content/hist_h8.js', 'content/hist_wg.js', 'content/hist_vault.js', 'content/hist_mocks.js', 'core.js', 'art.js', 'screens.js', 'main.js', 'manifest.webmanifest', 'maris/', 'maris/index.html', 'mum/', 'mum/index.html', 'manifest-maris.webmanifest', 'manifest-mum.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // videos etc. go straight to the internet
  // Use the saved copy straight away, and refresh it in the background when online.
  e.respondWith(caches.open(VERSION).then(async (cache) => {
    const hit = await cache.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request, { cache: 'no-cache' }).then((res) => { if (res && res.ok) cache.put(e.request, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
});
