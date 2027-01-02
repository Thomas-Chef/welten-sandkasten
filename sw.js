// Von bauen.js erzeugt. Hält das ganze Spiel offline bereit. Eine neue Fassung wird erst
// vollständig geladen und geprüft, dann übernimmt sie, sobald app.js es erlaubt.
const FASSUNG = '9265410b8e8f3e9c', DATEIEN = {
 "js/anlagen.js": "fd61799db5e4bd7f",
 "js/auftraege.js": "24d8626b7f02d97c",
 "js/bahn.js": "42f76774183e0883",
 "js/bauplan.js": "e5e1a015ef05d603",
 "js/bauten3.js": "190dfc7a883b4e6c",
 "js/berge.js": "1a0120cfe559171c",
 "js/bilder.js": "3bc0b68dd1a21fe7",
 "js/bosse.js": "ce13806120fe43e0",
 "js/bosse2.js": "5b4ecdd16701eb63",
 "js/brand.js": "7d4ee9602d77dedf",
 "js/brueckenkopf.js": "d774afe55cea711e",
 "js/bunker.js": "22f700166fc67749",
 "js/burgen.js": "2b3301a0eb1dfd47",
 "js/culture.js": "b6d38d5e955952ca",
 "js/data.js": "4ee8dd312a31571c",
 "js/dungeon.js": "2a350bd4c90e5c53",
 "js/editors.js": "81a5c86da1608dea",
 "js/epochen.js": "907dbb9fcd464a09",
 "js/europa-daten.js": "677e5cccb82f19d4",
 "js/europa.js": "d2fa1eb85624bc6e",
 "js/extras.js": "a28a09e030105419",
 "js/fahrzeuge.js": "06151458c80ced6d",
 "js/fluss.js": "4648bda016103c9b",
 "js/forschung.js": "5b37c635807c9711",
 "js/freikampf.js": "6fddabef7a40d692",
 "js/freizeit.js": "6ef78a7c35075662",
 "js/frieden.js": "d992b74278f02ea2",
 "js/gebiete.js": "6fe55ef789b1747f",
 "js/gegenstaende.js": "262309d414d2e441",
 "js/geo.js": "38da767068aaca29",
 "js/innen.js": "805bca02a5c7e73d",
 "js/kalterkrieg.js": "8792517d708b5d44",
 "js/kampagne.js": "b159b71f96392d98",
 "js/kraefte.js": "82b11a6dd6969839",
 "js/krieg.js": "b7d368b7f1682476",
 "js/laender-daten.js": "04280c4db50bc64a",
 "js/laender.js": "1913b0850417dbe4",
 "js/landung.js": "4426c086c69708e8",
 "js/lost.js": "cfaa7a889b706ded",
 "js/main.js": "e476e857eca0de83",
 "js/medien.js": "ec4f64a055ee72f0",
 "js/modus.js": "d72d401858006fa8",
 "js/monumente.js": "ed34d4a0ba7d4cc4",
 "js/musik.js": "2d5edef71c861b64",
 "js/neuland.js": "09d9545ce73f4757",
 "js/pixel.js": "23ca4f1ca589808c",
 "js/platz.js": "0f9c66cbb212bb83",
 "js/politics.js": "2e9e5bf9ea7db0d3",
 "js/render.js": "c33c7251b7c98a33",
 "js/richtung.js": "58cc49995d84949e",
 "js/settings.js": "d8d112450836af9a",
 "js/sichern.js": "440fde0cec7d2624",
 "js/siedeln.js": "b14e6587e3d4b504",
 "js/siege.js": "ecb81989fd28dcb2",
 "js/sim.js": "69bd4432543f084f",
 "js/society.js": "8958cb030103dabd",
 "js/stadtplan.js": "c35fb078765cace8",
 "js/texturen.js": "408265805827732f",
 "js/tiere.js": "ca8f4481ef92f1b5",
 "js/tools.js": "efa66bf23cfd5d08",
 "js/truppen.js": "826d335417050efa",
 "js/tutorial.js": "e2e1932e92a21b0f",
 "js/ui.js": "7d430f93a8002bc7",
 "js/verkehr.js": "1cbc775c349b030e",
 "js/verliese.js": "18a95245bc9f4b6c",
 "js/vielfalt.js": "0ad46c6c3f4ea516",
 "js/viertel.js": "7d1c7c328a83da67",
 "js/waffen.js": "0f436b30f15f0b0e",
 "js/wandel.js": "9a5fec0a9cc0420d",
 "js/wesen.js": "6afc00e6c74d49ad",
 "js/wirtschaft.js": "54487fafc05825dd",
 "js/world.js": "f820625948568aaa",
 "js/zeitraum.js": "bd8876def8c00faa",
 "js/ziehen.js": "9d84683ab9de50ad",
 "js/zielen.js": "c5c6f7004ef4b2e1",
 "css/style.css": "346c138c8bc795de",
 "symbole/symbol-180.png": "66adb036f27197ef",
 "symbole/symbol-192.png": "2b8db2f1a5d1dfcc",
 "symbole/symbol-32.png": "bb1d9d156c23ab65",
 "symbole/symbol-512.png": "96282e9f9f06820d",
 "symbole/symbol-maske-512.png": "67157ff4ffd43111",
 "schrift/figtree.woff2": "4ba7d3d096695818",
 "schrift/pixelify.woff2": "4a5633a0c9c1b73a",
 "manifest.webmanifest": "88b7816f80e12b03",
 "css/schrift.css": "24d3d1fcc31cb1e0",
 "js/app.js": "517d4c81656bd4ea",
 "index.html": "eede137be896f751"
};
const VOR = 'welten-', LAGER = VOR + FASSUNG, WURZEL = new URL('./', self.location).pathname;
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
async function hole(f, soll) {
  // Startseite ohne Dateinamen holen: Cloudflare leitet index.html um, und umgeleitete Antworten nimmt der Browser als Seite nicht an
  const r = await fetch(`${WURZEL}${f === 'index.html' ? '' : f}?v=${soll}`, { cache: 'reload' }); if (!r.ok) throw new Error(f + ' ' + r.status);
  const b = await r.arrayBuffer(); if (!hex(await crypto.subtle.digest('SHA-256', b)).startsWith(soll)) throw new Error(f + ' passt nicht zur Fassung');
  return new Response(b, { headers: { 'content-type': r.headers.get('content-type') || 'application/octet-stream' } });
}
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(LAGER);
  try { await Promise.all(Object.entries(DATEIEN).map(async ([f, s]) => c.put(WURZEL + f, await hole(f, s)))); }
  catch (x) { await caches.delete(LAGER); throw x; }
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith(VOR) && k !== LAGER) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('message', e => { if (e.data === 'uebernehmen') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== self.location.origin || !u.pathname.startsWith(WURZEL)) return;
  const f = u.pathname.slice(WURZEL.length) || 'index.html'; if (!(f in DATEIEN)) return;
  e.respondWith((async () => await (await caches.open(LAGER)).match(WURZEL + f) || fetch(e.request))());
});
