// Atelier d'Écriture - service worker.
// Garde l'appli et ses polices sur l'appareil, pour qu'elle s'ouvre sans internet.
// Les textes ne passent jamais par ici : ils restent dans le stockage du navigateur.
// Les demandes à l'IA (clé API ou IA locale) ne sont pas interceptées.
const VERSION = 'e2fd6be8df';
const APP = 'atelier-app-' + VERSION;
const FONTS = 'atelier-fonts';
const CORE = ['./', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png',
  './icons/icon-maskable-512.png', './icons/apple-touch-icon.png', './icons/favicon-32.png'];
const FONT_CSS = 'https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@400;500;600&display=swap';
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

const sleep = ms => new Promise(r => setTimeout(r, ms));
const withTimeout = (p, ms) => new Promise((res, rej) => {
  const t = setTimeout(() => rej(new Error('timeout')), ms);
  p.then(v => { clearTimeout(t); res(v); }, e => { clearTimeout(t); rej(e); });
});

// Polices : la feuille de Google et les fichiers des alphabets latins seulement
async function cacheFonts() {
  try {
    const c = await caches.open(FONTS);
    if (await c.match(FONT_CSS, { ignoreVary: true })) return;
    const r = await fetch(FONT_CSS, { mode: 'cors', credentials: 'omit' });
    if (!r.ok) return;
    const css = await r.clone().text();
    const urls = [];
    for (const block of css.split('/*').slice(1)) {
      const name = block.slice(0, block.indexOf('*/')).trim();
      if (name !== 'latin' && name !== 'latin-ext') continue;
      const m = block.match(/url\((['"]?)(https:\/\/fonts\.gstatic\.com\/[^)'"]+)\1\)/);
      if (m) urls.push(m[2]);
    }
    await Promise.all(urls.map(u => fetch(u, { mode: 'cors', credentials: 'omit' })
      .then(x => (x.ok ? c.put(u, x) : null)).catch(() => null)));
    await c.put(FONT_CSS, r);
  } catch (e) { /* sans internet : polices de secours */ }
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(APP);
    await c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })));
    await Promise.race([cacheFonts(), sleep(15000)]);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('atelier-app-') && k !== APP) await caches.delete(k);
    await self.clients.claim();
  })());
});

// Page : la version en ligne d'abord (mises à jour), celle de l'appareil si internet manque
async function page(req) {
  const c = await caches.open(APP);
  const net = fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(res => {
    if (res.ok && res.type === 'basic') c.put('./', res.clone());
    return res;
  });
  try {
    const res = await withTimeout(net, 4000);
    if (res.ok) return res;
    return (await c.match('./')) || res;
  } catch (e) {
    return (await c.match('./')) || net;
  }
}

// Fichiers du site : réponse immédiate depuis l'appareil, mise à jour en arrière-plan
async function asset(e, req) {
  const c = await caches.open(APP);
  const hit = await c.match(req, { ignoreSearch: true });
  const net = fetch(req).then(res => {
    if (res.ok && res.type === 'basic') c.put(req, res.clone());
    return res;
  }).catch(() => null);
  if (hit) { e.waitUntil(net); return hit; }
  return (await net) || Response.error();
}

async function font(req) {
  const c = await caches.open(FONTS);
  const hit = await c.match(req, { ignoreVary: true });
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) c.put(req, res.clone());
  return res;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin === self.location.origin) {
    if (u.pathname.endsWith('/sw.js')) return;
    // Garde-fou : une page qui ne s'ouvre pas en 10 secondes passe directement par le réseau
    e.respondWith(req.mode === 'navigate' ? withTimeout(page(req), 10000).catch(() => fetch(req)) : asset(e, req));
    return;
  }
  if (FONT_HOSTS.includes(u.hostname)) e.respondWith(font(req));
});
