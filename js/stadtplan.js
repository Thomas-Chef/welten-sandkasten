// Stadtplan: Jeder Ort bekommt ein Straßennetz. Häuser stehen in Reihen an der Straße, mit der Tür nach vorn.
// k zählt die Querstraßen (0 liegt vor dem Zentrum), m die Längsstraßen. Gebaut wird eine Straße erst, wenn jemand sie braucht.
const SP_G = 4;
function strPlan(t) {
  if (t.sp) return t.sp; const e = t.ep, r = hash(t.id, 7), typ = e === 3 || e >= 5 && e < 8 ? 'raster' : e < 2 ? 'pfad' : 'krumm';
  return t.sp = typ === 'raster' ? { t: typ, v: 10 + (r * 3 | 0), a: r > .7 ? .8 : 0, f: .05, s: r * 6, j: 0 } : typ === 'pfad' ? { t: typ, v: 13, a: 1.9, f: .17, s: r * 6, j: 2 } : { t: typ, v: 11, a: 1.7, f: .13, s: r * 6, j: 2.4 };
}
const strY = (t, k, x) => { const p = strPlan(t), d = x - t.x; return t.y + 1 + k * SP_G + (p.a ? Math.round(p.a * clamp((Math.abs(d) - 3) / 7, 0, 1) * Math.sin(d * p.f + p.s + k * .22)) : 0); };
const strBand = (t, x, y) => { let k = Math.round((y - t.y - 1) / SP_G) - 1; while (strY(t, k, x) < y) k++; return k; }; // Streifen über der Querstraße k
const strX = (t, m, b) => { const p = strPlan(t); return Math.round(t.x + (m + .5) * p.v + (p.j ? (hash(m + 40, b + 40, t.id) - .5) * 2 * p.j : 0)); };
const burgRand = (t, x, y) => { if (!t.bg) return 0; const dx = Math.abs(x - t.bg[0]), dy = y - t.bg[1]; return dx > 7 || dy < -7 || dy > 4 ? 0 : dx === 7 || dy === -7 || dy === 4 ? 1 : 2; }; // 1 Gasse um die Burg, 2 Burghof
function strasse(t, x, y) { // Liegt hier laut Plan eine Straße?
  const q = burgRand(t, x, y); if (q) return q === 1; if (x === t.x && y === t.y) return false; const k0 = Math.round((y - t.y - 1) / SP_G);
  for (let k = k0 - 1; k <= k0 + 1; k++) { const a = strY(t, k, x), b = strY(t, k, x - 1); if (y === a || a !== b && y >= Math.min(a, b) && y <= Math.max(a, b)) return true; }
  const b = strBand(t, x, y), p = strPlan(t), m = Math.round((x - t.x) / p.v - .5); for (let n = m - 1; n <= m + 1; n++) if (strX(t, n, b) === x) return true; return false;
}
const istWeg = i => W.over[i] === OV.path || W.over[i] === OV.road;
function legStr(t, i) { if (W.bAt[i] || W.ext[i] === 1) return; if (W.H[i] < SHORE) { if (W.H[i] > DEEP) setExt(i, 6); return; } if (W.ext[i]) { if (W.ext[i] !== 6) return; } W.over[i] = t.ep >= 3 ? OV.road : OV.path; W.pl[i] = 0; dirty(i); }

/* ---------- Wege legen: billigster Weg über den Plan bis vor das Zentrum ---------- */
function strWeg(t, x, y) {
  const w = W.w, zx = t.x, zy = t.y + 1, x0 = Math.max(0, Math.min(x, zx) - 14), x1 = Math.min(w - 1, Math.max(x, zx) + 14), y0 = Math.max(0, Math.min(y, zy) - 12), y1 = Math.min(W.h - 1, Math.max(y, zy) + 12), nw = x1 - x0 + 1, D = new Float32Array(nw * (y1 - y0 + 1)).fill(1e9), F = new Int32Array(D.length).fill(-1), H = [], key = (a, b) => (b - y0) * nw + a - x0;
  const push = (p, i) => { H.push([p, i]); let k = H.length - 1; while (k) { const q = (k - 1) >> 1; if (H[q][0] <= H[k][0]) break; [H[q], H[k]] = [H[k], H[q]]; k = q; } }, pop = () => { const o = H[0], l = H.pop(); if (H.length) { H[0] = l; let k = 0; for (;;) { let m = k; for (const c of [2 * k + 1, 2 * k + 2]) if (c < H.length && H[c][0] < H[m][0]) m = c; if (m === k) break; [H[m], H[k]] = [H[k], H[m]]; k = m; } } return o; };
  const s = key(x, y), z = key(zx, zy); D[s] = 0; push(0, s); let g = 0; while (H.length && g++ < 6000) { const [p, i] = pop(); if (i === z) break; if (p > D[i] + .001) continue; const X = i % nw + x0, Y = (i / nw | 0) + y0;
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const A = X + a, B = Y + b; if (A < x0 || B < y0 || A > x1 || B > y1) continue; const j = idx(A, B), n = key(A, B); if (W.bAt[j] && n !== z || W.over[j] === OV.lava || W.H[j] < DEEP || W.H[j] > PEAK || burgRand(t, A, B) === 2) continue; const e = W.ext[j], c = istWeg(j) && !e ? .35 : (strasse(t, A, B) ? 1 : 3.4) + (W.H[j] < SHORE ? e === 6 ? 0 : 5 : 0) + (e && e !== 6 ? e === 1 ? 2 : 9 : 0) + (W.over[j] === OV.farm ? 1.5 : 0), d = D[i] + c; if (d < D[n]) { D[n] = d; F[n] = i; push(d, n); } } }
  if (F[z] < 0) return null; const o = []; for (let i = z; i >= 0; i = F[i]) o.push(idx(i % nw + x0, (i / nw | 0) + y0)); return o.reverse();
}
layPath = function (t, x, y) { const fy = y + 1; if (!inb(x, fy)) return; const P = strWeg(t, x, W.bAt[idx(x, fy)] ? y : fy); if (P) for (const i of P) legStr(t, i); };

/* ---------- Bauplätze an der Straße ---------- */
const SP_MITTE = new Set(['markt', 'tempel', 'schule', 'rathaus', 'bank', 'gericht', 'kaufhaus', 'theater', 'oper', 'bibliothek', 'post', 'apotheke', 'museum', 'hotel', 'cafe', 'taverne', 'baeckerei', 'gildehaus', 'kiosk', 'marktstand', 'brunnen', 'denkmal', 'hochhaus', 'kontor', 'glockenturm', 'konzerthaus', 'supermarkt', 'schneider']);
const SP_RAND = new Set(['werkstatt', 'fabrik', 'manufaktur', 'saegewerk', 'holzplatz', 'schmiede', 'toepferofen', 'raffinerie', 'oeltank', 'hochofen', 'halde', 'kraftwerk', 'lager', 'container', 'gerberei', 'ziegelei', 'recycling', 'umspannwerk', 'serverhalle', 'reaktor', 'roboterfabrik', 'kuehlturm', 'sportplatz', 'friedhof', 'solarfeld', 'windrad', 'gewaechshaus', 'imkerei', 'kelterei', 'kaeserei', 'halle', 'flugplatz', 'kaserne', 'turm', 'schiessstand', 'gefaengnis', 'wasserturm']);
const SP_PLATZ = new Set(['brunnen', 'denkmal', 'marktstand', 'markt', 'kiosk']); // darf auf dem Marktplatz stehen
const aufPlatz = (t, x, y) => t.stage >= 2 && Math.abs(x - t.x) <= 4 && y > t.y && y < t.y + 5;
function slotOk(t, b, x, y, K, w, h) { // 0 geht nicht, sonst Abzug + 1
  if (!inb(x - 2, y - 4) || !inb(x + 2, y + 1)) return 0; const n = Math.max(0, Math.ceil((w / 2 - 9) / 16)), r = Math.min(4, Math.max(1, Math.ceil((h - 9) / 16))); let ab = 1;
  for (let X = x - n; X <= x + n; X++) { if (!inb(X, y)) return 0; for (let q = 0; q < r; q++) { const Y = y - q, i = idx(X, Y); if (q < 3 && strasse(t, X, Y)) return 0; if (burgRand(t, X, Y) === 2) return 0; if (!q || q === 1) { if (W.H[i] < SHORE + .004 || W.H[i] >= ROCK + .04 || W.ext[i] || W.over[i] === OV.lava) return 0; if (W.bAt[i] && W.bAt[i] !== b.id) return 0; } if (q === 3) ab += .5; if (W.over[i] === OV.farm) ab += .7; } if (!SP_PLATZ.has(b.kind) && aufPlatz(t, X, y)) return 0; }
  if (W.areas?.length && areaAt(x + .5, y + .5)) return 0; const q = kiste(b, x, y); for (const o of K) if (trifft(q, o)) return 0; return ab;
}
function strSlot(t, b, bl, o = {}) { // bester Platz für dieses Gebäude; o.nah = [x,y,r] sucht in der Nähe
  const [w, h] = mass(b), n = Math.max(2, bl), R = 4.5 + Math.sqrt(n) * 2.1, C = o.nah || [t.x, t.y], Q = o.nah ? o.nah[2] : R * 1.45, K = o.K || umfeld(C[0], C[1], Q + 8, 1).filter(q => q !== b).map(q => kiste(q)), L = [], mitte = SP_MITTE.has(b.kind), rand = SP_RAND.has(b.kind), k0 = Math.floor((C[1] - Q - t.y) / SP_G) - 1, k1 = Math.ceil((C[1] + Q - t.y) / SP_G) + 1, h0 = W.H[idx(t.x, t.y)];
  for (let k = k0; k <= k1; k++) for (let x = Math.max(3, Math.round(C[0] - Q)); x <= Math.min(W.w - 4, C[0] + Q); x++) { const y = strY(t, k, x) - 1; if (y < 5 || y > W.h - 3) continue; const i = idx(x, y); if (W.bAt[i] && W.bAt[i] !== b.id || W.H[i] < SHORE) continue; const dx = x - t.x, dy = (y - t.y) * 1.15, a = Math.atan2(dy, dx), d = Math.hypot(dx, dy) / beule(t, a); if (o.nah ? Math.hypot(x - C[0], y - C[1]) > Q : d > R * 1.25) continue;
    let s = o.nah ? -Math.hypot(x - C[0], y - C[1]) : mitte ? -d * .9 : rand ? -Math.abs(d - R * .8) * .6 - Math.abs(Math.sin((a - (t.fw || 0)) / 2)) * R * .7 : -d * .55 - (t.fo ? Math.min(6, formOff(t, x, y, n)) * .16 : 0); if (istWeg(idx(x, y + 1))) s += 2.2; if (k === 0) s += .9; if (SP_PLATZ.has(b.kind) && aufPlatz(t, x, y)) s += 6; s += hash(x, y, t.id + n) * 1.4 - Math.abs(W.H[i] - h0) * 14 - (W.pl[i] ? .3 : 0) - (W.H[i] < BEACH ? 1.2 : 0); L.push([s, x, y]); }
  L.sort((p, q) => q[0] - p[0]); let best = null, bs = -1e9; for (const [s, x, y] of L) { if (s <= bs) break; const q = slotOk(t, b, x, y, K, w, h); if (q && s - (q - 1) > bs) { bs = s - (q - 1); best = [x, y]; } } return best;
}
{ const f0 = findSite; let feld = null; const po0 = platzOk; platzOk = function (x, y) { if (feld) { const u = ((x - feld.x) % 8 + 8) % 8, v = ((y - feld.y) % 6 + 6) % 6; return u !== 0 && v !== 0 && !strasse(feld, x, y) && !burgRand(feld, x, y) && Math.hypot(x - feld.x, y - feld.y) > 5 + Math.sqrt(feld.pop || 1) * .9; } return po0(x, y); }; // Felder: rechteckige Parzellen mit Feldrain
  findSite = function (t, kind, bl) {
    if (kind === 'acker') { feld = t; try { return f0(t, kind, bl); } finally { feld = null; } } if (kind === 'hafen' || kind === 'burg' || kind === 'mine') return f0(t, kind, bl);
    const b = { kind, x: t.x, y: t.y, lvl: kind === 'haus' ? t.stage > 1 ? 3 : 1 : 1, ep: t.ep, bk: townBk(t) }, n = bl.reduce((a, q) => a + (!isWall(q) && !q.gid && !q.burg), 0), K = umfeld(t.x, t.y, 40, 1).map(q => kiste(q)); return strSlot(t, b, n, { K }) || (kind === 'haus' ? strSlot(t, { ...b, lvl: 1 }, n + 14, { K }) : strSlot(t, b, n + 24, { K })) || (n < 5 ? f0(t, kind, bl) : null);
  }; }
// Umziehen und Abreißen: der alte Platz wird wieder Wiese, neue Plätze liegen an der Straße
const strFrei = (b, x, y) => { const t = b.sid && town(b.sid); return !t || b.gid || b.burg || !strasse(t, x, y) && burgRand(t, x, y) !== 2; };
{ const n0 = naechster; naechster = function (b, x, y, r, L) { const t = b.sid && !b.gid && !b.burg && !PBOX && W.blds.has(b.id) && town(b.sid); if (t && b.kind !== 'zentrum' && W.H[idx(clampX(x), clampY(y))] >= SHORE) { const s = strSlot(t, b, 10, { nah: [x, y, Math.max(r, 9)], K: (L || umfeld(x, y, r + 14)).filter(o => o !== b).map(o => kiste(o)) }); if (s) return s; } return n0(b, x, y, r, L); };
  const u0 = umsetzen; umsetzen = function (b, x, y) { const t = b.sid && town(b.sid), a = idx(b.x, b.y); u0(b, x, y); if (t && !W.bAt[a] && istWeg(a) && !strasse(t, a % W.w, a / W.w | 0)) { W.over[a] = 0; dirty(a); } if (t && !b.gid && b.kind !== 'zentrum') layPath(t, x, y); };
  const w0 = weg; weg = function (b) { w0(b); const t = b.sid && town(b.sid), a = idx(b.x, b.y); if (t && istWeg(a) && !strasse(t, b.x, b.y)) { W.over[a] = 0; dirty(a); } }; }

/* ---------- Pflege: Marktplatz, Pflaster, alte Wege ---------- */
function strPflege(t) {
  if (t.stage >= 2) { const tief = t.stage >= 3 ? 4 : 2, br = t.stage >= 3 ? 4 : 3; for (let y = t.y + 1; y <= t.y + tief; y++) for (let x = t.x - br; x <= t.x + br; x++) if (inb(x, y)) { const i = idx(x, y), b = W.blds.get(W.bAt[i]); if (b || W.ext[i] || W.H[i] < SHORE || istWeg(i) && (t.ep < 3 || W.over[i] === OV.road)) continue; legStr(t, i); } }
  if (t.ep < 3) return; const L = []; const R = 8 + t.stage * 4; for (let y = Math.max(0, t.y - R); y <= Math.min(W.h - 1, t.y + R); y++) for (let x = Math.max(0, t.x - R); x <= Math.min(W.w - 1, t.x + R); x++) { const i = idx(x, y); if (W.over[i] === OV.path && !W.bAt[i] && !W.ext[i]) L.push([Math.hypot(x - t.x, y - t.y), i, x, y]); } L.sort((a, b) => a[0] - b[0]); for (const [, i, x, y] of L.slice(0, 14)) { W.over[i] = strasse(t, x, y) || aufPlatz(t, x, y) || areaAt(x + .5, y + .5) ? OV.road : W.over[i]; dirty(i); }
}
// Ordnet einen gewachsenen alten Ort nach dem Plan neu
const SP_FEST = b => b.gid || b.burg || b.kind === 'acker' || b.kind === 'hafen' || b.kind === 'mine' || b.kind === 'zentrum' || b.kind === 'burg' || b.kind === 'bahnhof' || LAIRS[b.kind] || MONU[b.kind] || PUMP[b.kind] || b.res || isCamp(b);
function ordneOrt(t) {
  const B = townBlds(t), W0 = B.filter(b => isWall(b) && !b.burg), M = B.filter(b => !isWall(b) && !SP_FEST(b)); if (W0.length + M.length < 2) return; for (const b of W0) weg(b);
  const R = 24; for (let y = Math.max(0, t.y - R); y <= Math.min(W.h - 1, t.y + R); y++) for (let x = Math.max(0, t.x - R); x <= Math.min(W.w - 1, t.x + R); x++) { const i = idx(x, y); if (istWeg(i) && !W.bAt[i] && !W.ext[i] && !areaAt(x + .5, y + .5) && (!W.own[i] || W.own[i] === (t.id & 65535))) { W.over[i] = 0; dirty(i); } }
  for (const b of M) { const i = idx(b.x, b.y); W.bAt[i] = 0; W.over[i] = 0; bigDirty(b.x, b.y); W.blds.delete(b.id); } M.sort((a, b) => WOHN.has(a.kind) - WOHN.has(b.kind) || Math.hypot(a.x - t.x, a.y - t.y) - Math.hypot(b.x - t.x, b.y - t.y)); let n = 3;
  for (const b of M) { n++; let s = strSlot(t, b, n); while (!s && b.lvl > 1) { b.lvl--; s = strSlot(t, b, n + 8); } s ||= strSlot(t, b, n + 40); if (!s) continue; b.x = s[0]; b.y = s[1]; W.blds.set(b.id, b); W.bAt[idx(b.x, b.y)] = b.id; W.over[idx(b.x, b.y)] = OV.path; lichten(b); bigDirty(b.x, b.y); layPath(t, b.x, b.y); }
  for (const b of B) if (['mine', 'hafen', 'bahnhof'].includes(b.kind)) layPath(t, b.x, b.y); for (let k = 0; k < 6; k++) strPflege(t); if (W0.length > 12) { t.wr = 0; t.wd = 0; placeWalls(t, 999, 1); t.wd = 1; }
}
{ const lw0 = loadWorld; loadWorld = function (s) { const r = lw0(s); if (!(s.rules?.plan >= 1)) { if (!W.land) for (const t of W.towns) try { ordneOrt(t); } catch (e) { console.warn(e); } W.rules.plan = 1; } return r; }; const nw0 = newWorld; newWorld = function (...a) { const r = nw0(...a); W.rules.plan = 1; return r; }; }
