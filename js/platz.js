// Platz für Gebäude: jedes Bild bekommt seine eigene Fläche, nichts steht mehr übereinander. Dazu winzige Dorfanfänge und krumme Umrisse
const MASS = new Map(), OHNE = new Set(['mauer', 'tor', 'acker']), WOHN = new Set(['haus', 'huette', 'reihenhaus', 'hochhaus', 'lager', 'marktstand', 'brunnen', 'denkmal', 'spielplatz']);
function mass(b) { // Bildgröße in Pixeln, so wie das fertige Gebäude gezeichnet wird
  if (b.kl) return [38, 26]; const l = b.lvl || 1, k = [b.kind, b.ep, l, b.bk, b.vt || ''].join(); let m = MASS.get(k);
  if (!m) { try { const c = vtBildM(b, drawBuilding(b.kind, b.ep, '#d8403a', l, 1, b.bk)); m = [c.width, c.height]; } catch (_) { m = [24, 24]; } MASS.set(k, m); } return m;
}
const vtBildM = (b, c) => typeof vtBild === 'function' && c.width ? vtBild(b, 1, c) : c;
const kiste = (b, x = b.x, y = b.y) => { const [w, h] = mass(b); return [x * 16 + 8 - w / 2 + 1.5, (y + 1) * 16 - h + 4, x * 16 + 8 + w / 2 - 1.5, (y + 1) * 16]; };
const trifft = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
const umfeld = (x, y, r, mauern) => { const L = []; for (const b of W.blds.values()) if (Math.abs(b.x - x) <= r && Math.abs(b.y - y) <= r && (mauern && b.kind !== 'acker' || !OHNE.has(b.kind))) L.push(b); return L; };
const stoert = (b, x = b.x, y = b.y, L) => { const q = kiste(b, x, y); return (L || umfeld(x, y, 14)).filter(o => o !== b && trifft(q, kiste(o))); };
const RINGE = []; for (let y = -18; y <= 18; y++) for (let x = -18; x <= 18; x++) RINGE.push([x, y, Math.hypot(x, y)]); RINGE.sort((a, b) => a[2] - b[2]);
let PBOX = null; // Rahmen, wenn gerade ein Gebiet gebaut wird
function naechster(b, x, y, r, L) { // nächster freier Platz für dieses Gebäude
  if (!inb(x, y)) return null; const nass = W.H[idx(x, y)] < SHORE; L ||= umfeld(x, y, r + 14); const K = L.filter(o => o !== b).map(o => kiste(o));
  for (const [dx, dy, d] of RINGE) { if (d > r) break; const X = x + dx, Y = y + dy; if (!inb(X, Y)) continue; const i = idx(X, Y); if (W.bAt[i] && W.bAt[i] !== b.id) continue;
    if (d) { if (PBOX) { if (X < PBOX[0] || X > PBOX[2] || Y < PBOX[1] || Y > PBOX[3]) continue; } else if (W.ext[i] && !nass) continue; if (nass ? !(W.H[i] < SHORE && W.H[i] > DEEP) : W.H[i] < SHORE + .005 || W.H[i] >= ROCK + .04 || W.over[i] === OV.lava) continue; }
    const q = kiste(b, X, Y); if (!K.some(o => trifft(q, o))) return [X, Y]; } return null;
}
function umsetzen(b, x, y) { const a = idx(b.x, b.y), i = idx(x, y); if (W.bAt[a] === b.id) W.bAt[a] = 0; if (W.H[a] >= SHORE && W.over[a] === 0) W.over[a] = OV.path; bigDirty(b.x, b.y); b.x = x; b.y = y; W.bAt[i] = b.id; if (W.H[i] >= SHORE) W.over[i] = OV.path; lichten(b); bigDirty(x, y); }
function lichten(b) { const [w, h] = mass(b), r = Math.floor((w / 2 - 6) / 16), n = Math.min(4, Math.floor((h - 8) / 16)); for (let y = b.y - n; y <= b.y; y++) for (let x = b.x - r; x <= b.x + r; x++) if (inb(x, y)) { const i = idx(x, y); if (W.pl[i]) { W.pl[i] = 0; dirty(i); } } }
// Macht Platz, wenn etwas Wichtiges wächst: Wohnhäuser ziehen um
function raeume(b, alle) { const L = stoert(b); if (L.some(o => !alle && (!WOHN.has(o.kind) || o.gid))) return false; for (const o of L) { if (o.kind === 'zentrum' && !alle) return false; const s = naechster(o, o.x, o.y, 13, umfeld(o.x, o.y, 27).concat(b)); if (s) umsetzen(o, s[0], s[1]); else if (WOHN.has(o.kind) || alle) weg(o); else return false; } return true; }
function weg(b) { W.blds.delete(b.id); const i = idx(b.x, b.y); if (W.bAt[i] === b.id) W.bAt[i] = 0; bigDirty(b.x, b.y); }

{ const pb0 = placeBuilding; placeBuilding = function (kind, x, y, t, prog = 1, ep) {
  if (OHNE.has(kind)) return pb0(kind, x, y, t, prog, ep); const q = { kind, x, y, lvl: 1, ep: ep ?? (t ? t.ep : W.ep), bk: t ? townBk(t) : bkAt(x, y) };
  if (kind === 'zentrum') { if (t && t.stage < 2 && !W.land) q.kl = 1; const alt = W.blds.get(W.bAt[idx(x, y)]); if (alt) { const s = naechster(alt, x + 1, y + 1, 12); if (s) umsetzen(alt, s[0], s[1]); else weg(alt); } raeume(q, 1); const b = pb0(kind, x, y, t, prog, ep); if (b && q.kl) b.kl = 1; if (b) lichten(b); return b; }
  const s = kind === 'burg' ? (raeume(q), stoert(q).length ? null : [x, y]) : naechster(q, x, y, PBOX ? 9 : 7); if (!s) return null; if (PBOX) W.ext[idx(s[0], s[1])] = 0; const b = pb0(kind, s[0], s[1], t, prog, ep); if (b?.id) { lichten(b); if (b.x !== x || b.y !== y) bigDirty(b.x, b.y); } return b; }; }
{ const pa0 = placeArea; placeArea = function (k, x, y, ...a) { const A = GEBIET[k]; if (!A) return null; const h = A.h + (A.ort === 'kueste' ? 0 : -1), w = A.w - (A.ort === 'kueste' ? 0 : 1); PBOX = [(x | 0) - w, (y | 0) - h, (x | 0) + w, (y | 0) + h]; try { return pa0(k, x, y, ...a); } finally { PBOX = null; } }; }
{ const mm0 = milModern; milModern = function (a, t) { PBOX = [a.x - a.w, a.y - a.h, a.x + a.w, a.y + a.h]; try { return mm0(a, t); } finally { PBOX = null; } }; }

// Bauplatzsuche: Liste einmal holen, dann jede Stelle prüfen
let SUCH = null;
function platzOk(x, y) { if (!SUCH) return true; const q = kiste(SUCH.b, x, y); return !SUCH.K.some(o => trifft(q, o)); }
{ const f0 = findSite; findSite = function (t, kind, bl) { if (kind === 'acker') return f0(t, kind, bl); const b = { kind, x: t.x, y: t.y, lvl: 1, ep: t.ep, bk: townBk(t) }; SUCH = { b, K: umfeld(t.x, t.y, 34, 1).map(o => kiste(o)) }; try { return f0(t, kind, bl); } finally { SUCH = null; } }; }
burgPlatz = function (t) { // Die Burg bekommt gleich Platz für später
  let q = null, bs = -1e9; const klein = { kind: 'burg', lvl: 1, ep: t.ep, bk: townBk(t) }, gross = { ...klein, lvl: 6 }, L = umfeld(t.x, t.y, 26), fest = L.filter(o => !WOHN.has(o.kind) || o.gid);
  for (let dy = -9; dy <= 9; dy++) for (let dx = -9; dx <= 9; dx++) { const x = t.x + dx, y = t.y + dy, d = Math.hypot(dx, dy); if (d < 1.8 || !inb(x - 1, y - 1) || !inb(x + 1, y + 1)) continue; const i = idx(x, y); if (!buildable(i) || W.H[i] > PEAK || stoert(klein, x, y, fest).length) continue; const s = -d * 1.5 + (W.H[i] - .45) * 10 - stoert(gross, x, y, fest).length * 6 - stoert(klein, x, y, L).length; if (s > bs) bs = s, q = [x, y]; } return q; };
burgFrei = function (t, x, y) { const b = { kind: 'burg', x, y, lvl: 1, ep: t.ep, bk: townBk(t) }, o = W.blds.get(W.bAt[idx(x, y)]); if (o) { const s = naechster(o, x + 1, y + 2, 13, umfeld(x, y, 28).concat(b)); if (s) umsetzen(o, s[0], s[1]); else weg(o); } raeume(b); };

/* ---------- Wachsen nur mit Platz ---------- */
{ const u0 = upgrade; upgrade = function (b) { if ((b.lvl || 1) >= (UPMAX[b.kind] || 1)) return false; const n = { ...b, lvl: (b.lvl || 1) + 1 }; if (stoert(n, b.x, b.y, umfeld(b.x, b.y, 14).filter(o => o !== b)).length) { if (b.kind !== 'burg' && b.kind !== 'zentrum') { b.eng = W.t + 90; return false; } b.lvl++; const ok = raeume(b); b.lvl--; if (!ok) { b.eng = W.t + 90; return false; } } const r = u0(b); if (r) lichten(b); return r; }; }
function neueZeit(b, ep) { // Umbau ins neue Zeitalter. Passt es nicht, bleibt ein Altbau stehen
  const e0 = b.ep, l0 = b.lvl; b.ep = ep; const L = umfeld(b.x, b.y, 14); while (stoert(b, b.x, b.y, L).length && b.lvl > 1 && b.kind !== 'burg') b.lvl--; if (!stoert(b, b.x, b.y, L).length) { lichten(b); return true; }
  b.lvl = l0; if (b.kind === 'zentrum' || b.kind === 'burg') { raeume(b, b.kind === 'zentrum'); return true; } const s = !b.gid && WOHN.has(b.kind) && naechster(b, b.x, b.y, 9); if (s) { umsetzen(b, s[0], s[1]); return true; } b.ep = e0; b.alt = ep; return false;
}
function pruefePlatz(t) { // Villen, neue Viertel oder Umbauten können breiter werden: dann zieht ein Haus um
  const L = umfeld(t.x, t.y, 34); for (const b of L) { if (b.sid !== t.id || b.gid || !WOHN.has(b.kind) || !stoert(b, b.x, b.y, L).length) continue; const s = naechster(b, b.x, b.y, 12); if (s) umsetzen(b, s[0], s[1]); else if (b.lvl > 1) b.lvl--, bigDirty(b.x, b.y); else if (b.vt) b.vt = '', bigDirty(b.x, b.y); else weg(b); } }
function zentrumWaechst(t) { if (t.stage < 2) return; const b = [...W.blds.values()].find(b => b.sid === t.id && b.kind === 'zentrum' && b.kl); if (!b) return; delete b.kl; raeume(b, 1); lichten(b); bigDirty(b.x, b.y); addFx({ v: 'puff', x: b.x + .5, y: b.y + .5, r: 1.4, c: '#d8c49a' }); logEv(`${t.name} baut ein richtiges Zentrum: ${bldName(b)}.`, b.x, b.y); }
// Ordnet alles neu: einmal in alten Welten und wenn ein ganzes Zeitalter springt
function entzerre() {
  const rang = b => b.kind === 'zentrum' ? 0 : LAIRS[b.kind] || MONU[b.kind] ? 1 : b.kind === 'burg' ? 2 : b.gid ? 3 : WOHN.has(b.kind) ? 5 : 4, L = [...W.blds.values()].filter(b => !OHNE.has(b.kind)).sort((a, b) => rang(a) - rang(b) || a.id - b.id), G = new Map(), key = (x, y) => (x >> 4) * 4096 + (y >> 4), da = (x, y) => { const o = []; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const q = G.get(((x >> 4) + i) * 4096 + (y >> 4) + j); if (q) o.push(...q); } return o; }; let n = 0, weit = 0;
  for (const b of L) { const N = da(b.x, b.y); if (stoert(b, b.x, b.y, N).length) { while (b.lvl > 1 && stoert(b, b.x, b.y, N).length) b.lvl--; if (stoert(b, b.x, b.y, N).length) { const s = naechster(b, b.x, b.y, 14, N); if (s) { umsetzen(b, s[0], s[1]); n++; } else { weg(b); weit++; continue; } } } const k = key(b.x, b.y); (G.get(k) || G.set(k, []).get(k)).push(b); } return [n, weit];
}
{ const se0 = setEpoch; setEpoch = function (ep, soft, ww) { se0(ep, soft, ww); if (!soft && W.blds.size) entzerre(); }; }
{ const lw0 = loadWorld; loadWorld = function (s) { const r = lw0(s); if (!(s.rules?.platz >= 2)) { entzerre(); W.rules.platz = 2; } return r; }; const nw0 = newWorld; newWorld = function (...a) { const r = nw0(...a); W.rules.platz = 2; return r; }; }

/* ---------- Umrisse: kein Ort ist mehr kreisrund ---------- */
const beule = (t, a) => 1 + .24 * Math.cos(2 * (a - (t.fw || 0))) + .13 * Math.sin(3 * a + t.id) + .07 * Math.sin(5 * a + t.id * 2);
updTerritory = function () {
  W.own.fill(0); const best = new Float32Array(W.n).fill(1e9), nB = new Map(); for (const b of W.blds.values()) if (b.sid && !isWall(b)) nB.set(b.sid, (nB.get(b.sid) || 0) + 1);
  for (const t of W.towns) { const R = 4 + Math.sqrt(Math.min(t.pop || 1, (nB.get(t.id) || 1) * 4)) * 1.9; disc(t.x + .5, t.y + .5, R * 1.45, (i, x, y) => { const d = Math.hypot(x - t.x, y - t.y) / (R * beule(t, Math.atan2(y - t.y, x - t.x))); if (d < 1 && W.H[i] >= SEA && d < best[i]) best[i] = d, W.own[i] = t.id & 65535; }); } if (typeof markTerr === 'function') markTerr(); };
