/* PrepMeal : tout est mis en cache pour fonctionner sans connexion. */
const CACHE = 'prepmeal-v1';
const FICHIERS = [
"./",
"index.html",
"style.css",
"app.js",
"manifest.webmanifest",
"seed.json",
"icons/icon-180.png",
"icons/icon-192.png",
"icons/icon-512.png",
"photos/araignee-a-l-espagnol.jpg",
"photos/boulette-de-viande-a-la-tomate.jpg",
"photos/burger-et-pain-patate.jpg",
"photos/burger-frites-bacon.jpg",
"photos/canard-patates-haricots-verts.jpg",
"photos/chicken-pop-corn.jpg",
"photos/crous.jpg",
"photos/fajitas.jpg",
"photos/gateau-chocolat-banane.jpg",
"photos/gnocchi-saumon.jpg",
"photos/gnocchis-au-reblochon.jpg",
"photos/haricots-blanc-a-la-tomate.jpg",
"photos/nouilles-aux-boeufs.jpg",
"photos/nouilles-de-riz-brocoli.jpg",
"photos/orzo-au-poulet.jpg",
"photos/pates-carbonara.jpg",
"photos/pizza-air-fryer.jpg",
"photos/poulet-au-chorizo.jpg",
"photos/risotto-poulet-chorizo.jpg",
"photos/riz-cantonnais.jpg",
"photos/riz-epinard-saumon.jpg",
"photos/salade-de-gesiers.jpg",
"photos/salade-nectarine.jpg"
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Réponse immédiate depuis le cache, puis mise à jour en arrière-plan quand il y a du réseau.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const enCache = await c.match(req, { ignoreSearch: true });
    const reseau = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => null);
    if (enCache) { e.waitUntil(reseau); return enCache; }
    return (await reseau) || (req.mode === 'navigate' ? c.match('index.html') : Response.error());
  }));
});
