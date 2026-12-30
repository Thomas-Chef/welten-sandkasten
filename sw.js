// Von bauen.js erzeugt. Hält das ganze Spiel offline bereit. Eine neue Fassung wird erst
// vollständig geladen und geprüft, dann übernimmt sie, sobald app.js es erlaubt.
const FASSUNG = '332aee8285b4c69e', DATEIEN = {
 "js/anlagen.js": "c6855dbca199d57a",
 "js/bahn.js": "6c544fd33dd04a20",
 "js/bauplan.js": "e5e1a015ef05d603",
 "js/bosse.js": "ce13806120fe43e0",
 "js/burgen.js": "2b3301a0eb1dfd47",
 "js/culture.js": "b6d38d5e955952ca",
 "js/data.js": "4ee8dd312a31571c",
 "js/dungeon.js": "fa02834464669113",
 "js/editors.js": "81a5c86da1608dea",
 "js/epochen.js": "907dbb9fcd464a09",
 "js/extras.js": "d083251af498ed54",
 "js/fahrzeuge.js": "bf97fa2d8096b9ca",
 "js/forschung.js": "5b37c635807c9711",
 "js/geo.js": "1bdef538e62e0aca",
 "js/innen.js": "ac67c7f7f2ee0cc6",
 "js/kalterkrieg.js": "8792517d708b5d44",
 "js/kampagne.js": "01504e77c7182705",
 "js/krieg.js": "afb881c8999f59c2",
 "js/laender-daten.js": "04280c4db50bc64a",
 "js/laender.js": "1913b0850417dbe4",
 "js/main.js": "f20e80d57e6a4750",
 "js/medien.js": "ec4f64a055ee72f0",
 "js/modus.js": "d72d401858006fa8",
 "js/monumente.js": "ed34d4a0ba7d4cc4",
 "js/neuland.js": "c88ba2ce82e75516",
 "js/pixel.js": "6b1dc335b81c3aff",
 "js/platz.js": "d712bf7f04a22c0c",
 "js/politics.js": "f638452f85e35364",
 "js/render.js": "6936dec35f3345ea",
 "js/settings.js": "d8d112450836af9a",
 "js/sichern.js": "440fde0cec7d2624",
 "js/siege.js": "20670da389e75870",
 "js/sim.js": "1d710c70d13dd519",
 "js/society.js": "f1bfc6b8a818f185",
 "js/tiere.js": "ca8f4481ef92f1b5",
 "js/tools.js": "e0b461c29b9bbe14",
 "js/tutorial.js": "e2e1932e92a21b0f",
 "js/ui.js": "8f15d70e43b32662",
 "js/verliese.js": "18a95245bc9f4b6c",
 "js/wesen.js": "6afc00e6c74d49ad",
 "js/wirtschaft.js": "54487fafc05825dd",
 "js/world.js": "eb76a13573d47e73",
 "js/zeitraum.js": "bd8876def8c00faa",
 "css/style.css": "07fca26972167d51",
 "symbole/symbol-180.png": "66adb036f27197ef",
 "symbole/symbol-192.png": "2b8db2f1a5d1dfcc",
 "symbole/symbol-32.png": "bb1d9d156c23ab65",
 "symbole/symbol-512.png": "96282e9f9f06820d",
 "symbole/symbol-maske-512.png": "67157ff4ffd43111",
 "schrift/figtree.woff2": "4ba7d3d096695818",
 "schrift/pixelify.woff2": "4a5633a0c9c1b73a",
 "manifest.webmanifest": "88b7816f80e12b03",
 "css/schrift.css": "24d3d1fcc31cb1e0",
 "js/app.js": "0a891dd6aea1b296",
 "index.html": "20f71560fd490018"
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
