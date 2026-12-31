// Belagerungen, Stadtmauern, Burgen, Eskorten, Händler und Banditen
Object.assign(BUILD_N, { tor: 'Stadttor', burg: 'Burg', raeuber: 'Banditenlager' });
Object.assign(BUILD_COST, { tor: 6, burg: 80, raeuber: 0 });
Object.assign(BUILD_HP, { mauer: 480, tor: 620, burg: 1500, raeuber: 240 });
const rumble = n => typeof shake === 'function' && shake(n);
const isWall = b => b.kind === 'mauer' || b.kind === 'tor', wallAge = ep => ep > 0 && ep < 6 || ep === 8;
const clampX = x => clamp(x, .5, W.w - 1), clampY = y => clamp(y, .5, W.h - 1);

/* ---------- Bilder ---------- */
function drawSiege(kind, ep, color, bk) {
  const P = new Pix(60, 64), B = BS(bk, ep), st = ep < 2 ? '#a87a4c' : ep < 5 ? mix('#aaa59b', B.w, .25) : ep === 5 ? '#a8695a' : ep === 6 ? '#a4aba4' : ep === 7 ? '#dfeeee' : '#b0a4c8', x = 6, gy = 58, D = '#3b2630', wood = '#7a5233';
  const cren = (X, Y, w) => { for (let i = 0; i < w; i += 4) P.rect(X + i, Y - 2, 2, 2, lite(st, .1)); }, flag = (X, Y) => { P.rect(X, Y - 9, 1, 9, D); P.rect(X + 1, Y - 9, 6, 4, color); };
  if (kind === 'tor') { for (const X of [x, x + 14]) { P.rect(X, gy - 17, 6, 17, st); cren(X, gy - 17, 6); } P.rect(x + 5, gy - 14, 10, 5, st); cren(x + 6, gy - 14, 8); P.rect(x + 6, gy - 9, 8, 9, D); for (let i = 7; i < 14; i += 2) P.rect(x + i, gy - 9, 1, 8, wood); P.rect(x + 6, gy - 6, 8, 1, wood); P.rect(x + 8, gy - 13, 4, 3, color); }
  else if (kind === 'burg') {
    P.rect(x + 4, gy - 13, 38, 13, st); cren(x + 4, gy - 13, 38); P.rect(x + 16, gy - 32, 14, 24, dark(st, .08)); cren(x + 16, gy - 32, 14);
    for (const X of [x, x + 37]) { P.rect(X, gy - 25, 9, 25, st); cren(X, gy - 25, 9); if (ep > 1 && ep !== 6) P.tri(X - 1, gy - 36, 11, 11, color); P.rect(X + 4, gy - 19, 1, 5, D); }
    P.rect(x + 18, gy - 10, 10, 10, D); for (let i = 19; i < 28; i += 2) P.rect(x + i, gy - 10, 1, 8, wood); P.rect(x + 20, gy - 28, 2, 4, '#ffe28a'); P.rect(x + 25, gy - 28, 2, 4, '#ffe28a'); P.rect(x + 20, gy - 20, 6, 7, color); P.rect(x + 22, gy - 18, 2, 3, '#ffd24a');
    for (let i = 0; i < 24; i++) { const X = Math.floor(x + hash(i, 5) * 46), Y = Math.floor(gy - hash(i, 6) * 30); if (P.get(X, Y) === st) P.rect(X, Y, 3, 1, dark(st, .14)); } flag(x + 23, gy - 34);
  } else { for (const [X, s, c] of [[1, 15, '#6a5a44'], [26, 17, '#4a4038']]) { P.tri(x + X, gy - s * .75, s, s * .75, c); P.tri(x + X + s * .35, gy - s * .4, s * .3, s * .4, '#140c1a'); } P.rect(x + 18, gy - 3, 6, 2, wood); P.rect(x + 20, gy - 7, 2, 4, '#ff9a3c'); P.rect(x + 19, gy - 5, 4, 2, '#ffd24a'); for (let i = 0; i < 44; i += 4) if (i < 16 || i > 26) P.rect(x + i, gy - 5, 2, 5, wood); P.rect(x + 22, gy - 22, 1, 12, D); P.rect(x + 23, gy - 22, 8, 6, '#2a1a22'); P.rect(x + 25, gy - 21, 3, 2, '#fff'); P.rect(x + 26, gy - 19, 1, 1, '#fff'); }
  if (bk[0] === 'e' && kind !== 'raeuber') for (let i = 0; i < 60; i++) for (let j = 0; j < 64; j++) if (P.get(i, j)) { P.set(i, j, '#f7fbfb'); break; }
  return P.shade(.18, .2).outline().trim().canvas();
}

/* ---------- Stadtmauern: geschlossener Ring mit Toren ---------- */
function wallRing(t) { const o = [], R = t.wr, inn = (x, y) => Math.hypot(x - t.x, (y - t.y) / .85) <= (t.ow ? R * beule(t, Math.atan2(y - t.y, x - t.x)) : R), n = Math.ceil(R * 1.4) + 1; for (let y = t.y - n; y <= t.y + n; y++) for (let x = t.x - n; x <= t.x + n; x++) { if (!inb(x, y) || !inn(x, y)) continue; let edge = 0; for (let b = -1; b < 2 && !edge; b++) for (let a = -1; a < 2; a++) if (!inn(x + a, y + b)) { edge = 1; break; } if (edge) o.push([x, y, Math.atan2(y - t.y, x - t.x)]); }
  const gates = [0, 1.571, 3.141, -1.571].map(a => o.reduce((p, q) => Math.abs(Math.cos(q[2] - a) - 1) < Math.abs(Math.cos(p[2] - a) - 1) ? q : p, o[0])); return o.sort((a, b) => a[2] - b[2]).map(q => [q[0], q[1], gates.includes(q) || W.over[idx(q[0], q[1])] === OV.path || W.over[idx(q[0], q[1])] === OV.road ? 'tor' : 'mauer']); }
let townRadius = (t, bl) => { const L = bl.filter(b => !isWall(b) && b.kind !== 'hafen').map(b => Math.hypot(b.x - t.x, (b.y - t.y) / .85) / beule(t, Math.atan2(b.y - t.y, b.x - t.x))).sort((a, b) => a - b); return Math.max(6, L[Math.floor(L.length * .9)] || 6) + 1.6; };
function placeWalls(t, n, now) { const bl = townBlds(t); if (!t.wr) { t.ow = 1; t.wr = Math.min(17, townRadius(t, bl)); t.rg = (t.rg || 0) + 1; t.wd = 0; } let k = 0; const L = wallRing(t); for (const [x, y, kind] of L) { if (k >= n) break; const i = idx(x, y); if (W.bAt[i] || !buildable(i)) continue; if (!now) { if (t.wood < BUILD_COST[kind] + 8) return k; t.wood -= BUILD_COST[kind]; } const b = placeBuilding(kind, x, y, t, now ? 1 : 0); if (b) { b.rg = t.rg; k++; } } if (!k && !t.wd) finishWall(t, bl); return k; }
function finishWall(t, bl) { if (bl.some(b => isWall(b) && b.prog < 1)) return; t.wd = 1; for (const b of bl) if (isWall(b) && b.rg && b.rg < t.rg) { W.blds.delete(b.id); const i = idx(b.x, b.y); W.bAt[i] = 0; W.over[i] = OV.path; dirty(i); } logEv(`Die Stadtmauer von ${t.name} ist fertig.`, t.x, t.y, 1); }
function updWalls(t) { if (!wallAge(t.ep) || t.stage < 2 || (t.wT = (t.wT || 0) - 1) > 0) return; t.wT = t.siege ? 2 : 3; const bl = townBlds(t), open = bl.filter(b => isWall(b) && b.prog < 1).length; if (open > 4 || t.wood < 24) return; if (t.wd && !t.siege && t.stage > 3 && t.wr < 15 && townRadius(t, bl) > t.wr + 3) { t.wr = 0; logEv(`${t.name} ist über seine Mauer hinausgewachsen und baut eine größere.`, t.x, t.y, 1); } placeWalls(t, 3); }
function wallBlocks(c, id) { const b = W.blds.get(id); if (!b || !isWall(b) || b.prog < 1 || !b.sid || c.climb > 0 || c.sid === b.sid) return false; const s = c.S.sp; if (s.civ || s.veh) return hostile(c, b); return s.size > 2 && c.id !== W.ctl; }

/* ---------- Belagerung ---------- */
const siegeFor = ep => SPECIES.filter(s => s.veh && s.ep.includes(ep) && ['ramme', 'katapult', 'bturm', 'balliste', 'tribok'].includes(s.body));
const besieger = t => t?.siege ? realm(t.siege.by) : null;
function startSiege(r, t) { const A = r.army; A.ph = 'belagerung'; A.t0 = W.t; A.n0 = Math.max(1, soldiersOf(r).length); A.eT = 3; A.gap = null; A.st = 'ring'; t.siege = { by: r.id, at: W.t, t0: W.t }; note(r, `${r.name} belagert ${t.name}. ${t.wd ? 'Die Tore sind geschlossen.' : 'Die Bewohner verschanzen sich.'}`, t.x, t.y, 1); }
function endSiege(t, txt) { if (!t.siege) return; const r = besieger(t); t.siege = null; if (txt) { t.happy = Math.min(100, t.happy + 15); if (r) note(r, txt, t.x, t.y, 1); else logEv(txt, t.x, t.y, 1); } }
function engine(r, c, s) { const A = r.army, b = A && W.blds.get(A.camp), x = b ? b.x + rnd(-2, 3) : A.x, y = b ? b.y + rnd(1, 3) : A.y, v = spawn(s.name, clampX(x), clampY(y), { sid: c.id, tr: [], age: 1, boat: 1, pu: 1 }); if (v) { (c.veh ||= []).push(v); addFx({ v: 'puff', x: v.x, y: v.y, r: 1, c: '#c9b08a' }); } return v; }
function updSiege(r, A, S, t, c) {
  t.siege = { ...(t.siege || { t0: W.t }), by: r.id, at: W.t }; const T0 = W.t - A.t0, near1 = S.filter(s => Math.hypot(s.x - t.x, s.y - t.y) < (t.wr || 7) + 11), bl = townBlds(t), walls = bl.filter(b => isWall(b) && b.prog >= 1);
  for (const s of near1) { s.hun = Math.min(s.hun, 40); if (s.cmd) s.cmd = null; }
  if (T0 > 6 && (near1.length < 2 || near1.length < A.n0 * .3)) { endSiege(t, `Die Belagerung von ${t.name} ist gescheitert. Die Angreifer ziehen ab.`); endArmy(r); return sendArmy(r, { ph: 'heim' }); }
  if ((A.eT -= 1) <= 0) { A.eT = rnd(7, 12); const E = (c.veh || []).filter(v => siegeFor(c.ep).includes(v.S.sp) && !v.dead), L = siegeFor(c.ep), miss = L.filter(s => !E.some(v => v.sp === s.name)); if (L.length && E.length < Math.min(5, 1 + S.length / 4)) { const v = engine(r, c, pick(miss.length ? miss : L)); if (v) logEv(`Vor ${t.name} wird gebaut: ${v.sp}.`, v.x, v.y); } }
  // Hunger und Angst in der Stadt
  t.food = Math.max(0, t.food - t.pop * .05); t.happy = Math.max(3, t.happy - .3);
  if (A.st === 'ring' && !A.hold && (A.storm || A.gap && T0 > 14 || T0 > (walls.length > 6 ? 38 : 16))) { A.st = 'sturm'; note(r, `Sturm auf ${t.name}! Leitern, Rammböcke und Türme rücken vor.`, t.x, t.y, 1); }
  updMineure(r, A, near1, t, walls, T0); updSchleicher(r, A, near1, t, T0);
  if (T0 > 9 && t.escT !== A.t0 && Math.random() < .07) { t.escT = A.t0; sendEscort(t); } else if (T0 > 60 && t.escT === A.t0 && Math.random() < .012) sendEscort(t);
  if (T0 > 45 && t.food < 4 && Math.random() < .05) { note(r, `${t.name} ist ausgehungert und öffnet die Tore.`, t.x, t.y, 1); endSiege(t); captureTown(t, r); return endArmy(r); }
  if (T0 > (r.player ? 400 : 190)) { endSiege(t, `${t.name} hält stand. Nach langer Belagerung ziehen die Angreifer ab.`); endArmy(r); sendArmy(r, { ph: 'heim' }); }
}
// Wird aufgerufen, wenn ein Gebäude fällt
function onRaze(b, by) {
  if (isCamp(b)) { if (b.kind === 'bucht') W.bayCd = W.t + 200; else W.bandCd = W.t + 150; const t = by && town(by.sid); for (const c of W.cr) if (c.band === b.id) c.band = -1; if (t) { t.gold += (b.loot || 0) * .5 + 8; t.food += (b.loot || 0) * .5; t.happy = Math.min(100, t.happy + 8); t.hunt = 0; logEv(`${t.name} zerstört ${b.kind === 'bucht' ? 'eine Piratenbucht' : 'ein Banditenlager'} und holt die Beute zurück.`, b.x, b.y, 1); } return; }
  if (!isWall(b)) return; const t = town(b.sid), r = t && besieger(t); if (r?.army?.tgt === t?.id && t && r.army.ph === 'belagerung') { if (!r.army.gap) note(r, b.kind === 'tor' ? `Das Tor von ${t.name} ist aufgebrochen!` : `Bresche in der Mauer von ${t.name}!`, b.x, b.y, 1); r.army.gap = [b.x + .5, b.y + .5]; }
}
const nearWall = (t, x, y, kind) => { let q = null, bd = 1e9; for (const b of W.blds.values()) if (b.sid === t.id && isWall(b) && b.prog >= 1 && (!kind || b.kind === kind)) { const d = Math.hypot(b.x + .5 - x, b.y + .5 - y); if (d < bd) q = b, bd = d; } return q; };
function shootAt(c, e, d) { c.atk = rnd(1, 1.5); c.dir = e.x >= c.x ? 1 : -1; addFx({ v: 'shot', x: c.x, y: c.y - .5, x2: e.x, y2: e.y - .3, c: W.ep > 4 && W.ep < 8 ? '#ffe28a' : '#5a3b2a', life: .22 }); hurt(e, d, c); }
function siegeThink(c, t, arr) { // gibt true zurück, wenn das Wesen beschäftigt ist
  const S = c.S; if (c.climb > 0) c.climb -= .75;
  if (c.guard) { const v = W.byId.get(c.guard); if (!v || (!v.esc && !v.to)) { c.guard = 0; c.esc = 0; c.lock = 0; return false; } const e = nearest(c.x, c.y, 5.5, o => hostile(c, o)); if (e) { c.tgt = e.id; return true; } c.hun = Math.min(c.hun, 50); c.boat = 1; goTo(c, clampX(v.x + rnd(-1.6, 1.6)), clampY(v.y + rnd(-1.2, 1.4))); return true; }
  if (c.hunter) { if (hunterThink(c, arr)) return true; }
  if (c.role === 'trader') return traderThink(c, t, arr);
  if (c.role === 'miner' && t.cnt?.mine && !c.job && !t.siege && Math.random() < .5) { const b = findB(t, 'mine'); if (b) { if (Math.hypot(b.x + .5 - c.x, b.y + 1 - c.y) < 1.6) { c.lunge = .14; if ((c.grab = (c.grab || 0) + 1) > 5) { c.grab = 0; t.metal += 2; t.stone += 3; return false; } } else if (arr || Math.random() < .2) goTo(c, b.x + .5, b.y + 1.1); return true; } }
  const A = realm(t.rid)?.army;
  if (c.role === 'soldier' && A?.ph === 'belagerung') {
    const e = town(A.tgt); if (!e) return false; if (t.ep >= 1) c.boat = isWater(idx(c.x, c.y)) || !isLand(idx(c.x, c.y)) ? 1 : c.boat; const R = (e.wr || 7) + 3.2, foe = nearest(c.x, c.y, A.st === 'ring' ? 5.5 : 3.2, o => hostile(c, o)), escort = foe && (foe.esc || foe.guard);
    if (foe && (escort || A.st !== 'ring' || Math.hypot(foe.x - e.x, foe.y - e.y) > R - 1.5) && (S.range || escort || passable(c, foe.x, foe.y))) { c.tgt = foe.id; return true; }
    if (A.st === 'ring') { if (foe && S.range && c.atk <= 0) shootAt(c, foe, S.dmg * .6); const a = c.id * 2.399, x = clampX(e.x + Math.cos(a) * R), y = clampY(e.y + Math.sin(a) * R * .9); if (Math.hypot(x - c.x, y - c.y) > 2.2) goTo(c, x, y); else if (arr && Math.random() < .3) goTo(c, clampX(c.x + rnd(-1, 1)), clampY(c.y + rnd(-1, 1))); return true; }
    const w = nearWall(e, c.x, c.y), inside = Math.hypot(c.x - e.x, (c.y - e.y) / .85) < (e.wr || 0) - 1; if (w && !inside && !A.gap && c.id % 3 === 0 && Math.hypot(w.x + .5 - c.x, w.y + .5 - c.y) < 1.9) { c.climb = 14; addFx({ v: 'ladder', x: w.x + .5, y: w.y + .9, life: 6, c: '#a87a4c' }); goTo(c, e.x + rnd(-2, 2), e.y + rnd(-2, 2)); return true; }
    const b = nearBld(c.x, c.y, 2 + S.range * .5); if (b && b.sid === e.id && !(A.gap && isWall(b) && !inside && Math.random() < .7)) { if (c.atk <= 0) { c.atk = .8; c.lunge = .18; hitBld(b, S.dmg * (isWall(b) ? .6 : 1.1), c); if (!isWall(b) && Math.random() < .03) ignite(idx(b.x, b.y)); } if (Math.random() < .85) return true; }
    if (arr || Math.random() < .25) { if (inside || !w || c.climb > 0) goTo(c, clampX(e.x + rnd(-3, 3)), clampY(e.y + rnd(-3, 3))); else if (A.gap && Math.hypot(A.gap[0] - c.x, A.gap[1] - c.y) > 1.2) goTo(c, A.gap[0], A.gap[1]); else if (A.gap) goTo(c, e.x + rnd(-1.5, 1.5), e.y + rnd(-1.5, 1.5)); else { const q = c.id % 2 && nearWall(e, c.x, c.y, 'tor') || w; goTo(c, q.x + .5 + Math.sign(q.x - e.x) * 1.2, q.y + .5 + Math.sign(q.y - e.y) * 1.2); } } return true;
  }
  if (t.hunt && c.role === 'soldier' && !t.siege && !A) { const b = W.blds.get(t.hunt); if (!b) { t.hunt = 0; return false; } const e = nearest(c.x, c.y, 6, o => hostile(c, o)); if (e) { c.tgt = e.id; return true; } if (t.ep > 0) c.boat = 1; if (Math.hypot(b.x + .5 - c.x, b.y + .5 - c.y) < 2.2 + S.range * .5) { if (c.atk <= 0) { c.atk = .8; c.lunge = .18; hitBld(b, S.dmg * 1.3, c); } } else if (arr || Math.random() < .2) goTo(c, b.x + rnd(-1, 2), b.y + rnd(.5, 2)); c.hun = Math.min(c.hun, 54); return true; }
  if (t.siege) {
    const R = t.wr || 6, d = Math.hypot(c.x - t.x, c.y - t.y), foe = nearest(c.x, c.y, c.role === 'soldier' ? 7 : 3.5, o => hostile(c, o));
    if (c.role === 'soldier') { if (foe && (Math.hypot(foe.x - t.x, foe.y - t.y) < R - 1 || !t.wr)) { c.tgt = foe.id; return true; } if (foe && c.atk <= 0) shootAt(c, foe, S.dmg * .7); c.hun = Math.min(c.hun, 70); if (arr || Math.random() < .08) { const r = besieger(t), g2 = r?.army?.gap, a = g2 ? Math.atan2(g2[1] - t.y, g2[0] - t.x) + rnd(-.3, .3) : c.id * 1.7 + W.t * .02; goTo(c, clampX(t.x + Math.cos(a) * (R - 1.6)), clampY(t.y + Math.sin(a) * (R - 1.6) * .85)); } return true; }
    if (c.king || c.role === 'chief') { if (arr) goTo(c, t.x + rnd(-2, 3), t.y + rnd(1, 3)); return true; }
    if (foe) return false; if (c.job && Math.hypot(c.job.x - t.x, c.job.y - t.y) > R) c.job = null; if (d > R - .5) { c.job = null; goTo(c, t.x + rnd(-3, 3), t.y + rnd(-1, 3)); return true; }
    if (!c.job && c.age > 12 && Math.random() < .5) { let q = null, bd = 1; for (const b of W.blds.values()) if (b.sid === t.id && isWall(b) && b.prog >= 1) { const f = b.hp / BUILD_HP[b.kind]; if (f < bd - .05) q = b, bd = f; } if (q) { if (Math.hypot(q.x + .5 - c.x, q.y + .5 - c.y) < 1.8) { q.hp = Math.min(BUILD_HP[q.kind], q.hp + 14 * S.work); c.lunge = .14; } else if (arr || Math.random() < .3) goTo(c, q.x + .5 - Math.sign(q.x - t.x), q.y + .5 - Math.sign(q.y - t.y)); return true; } }
    if (!c.job && Math.random() < .6) { if (arr) goTo(c, t.x + rnd(-R, R) * .5, t.y + rnd(-R, R) * .4); return true; }
  }
  return false;
}
function siegeVeh(c, t, A, arr) {
  const e = town(A.tgt), s = c.S.sp; if (!e) return; c.boat = 1; const ram = s.body === 'ramme', tow = s.body === 'bturm', gap = A.gap, w = (ram && nearWall(e, c.x, c.y, 'tor')) || nearWall(e, c.x, c.y), b = w || nearBld(c.x, c.y, 3 + s.vr) || null, tx = b ? b.x + .5 : e.x, ty = b ? b.y + .5 : e.y, d = Math.hypot(tx - c.x, ty - c.y), reach = ram || tow ? 1.9 : 2 + s.vr;
  if ((ram || tow) && A.st === 'ring') { const k = W.blds.get(A.camp); if (arr && k) goTo(c, k.x + rnd(-2, 3), k.y + rnd(1, 3)); return; }
  if (d < reach && b && b.sid === e.id) {
    if (c.atk > 0) return; c.atk = ram ? 1.5 : 2.2; if (tow) { if (!c.dock) { c.dock = 1; logEv(`Ein Belagerungsturm erreicht die Mauer von ${e.name}.`, c.x, c.y); } near(c.x, c.y, 5, o => { if (o.sid && realm(town(o.sid)?.rid) === realm(t.rid) && o.role === 'soldier' && !(o.climb > 2)) { o.climb = 12; goTo(o, e.x + rnd(-2, 2), e.y + rnd(-2, 2)); } }); return; }
    if (ram) { c.lunge = .22; c.dir = tx > c.x ? 1 : -1; hitBld(b, c.S.dmg * 2.2, c); addFx({ v: 'puff', x: tx, y: ty, r: .7, c: '#c9b08a' }); rumble(1.2); return; }
    const L = Math.random() < .3 ? townBlds(e).filter(o => Math.hypot(o.x - c.x, o.y - c.y) < reach) : [], q = L.length ? pick(L) : b, foe = s.body === 'balliste' && nearest(c.x, c.y, reach, o => hostile(c, o)); if (foe) return attack(c, foe); c.dir = q.x > c.x ? 1 : -1; addFx({ v: 'stone', x: c.x, y: c.y - .8, x2: q.x + .5, y2: q.y + .2, c: s.ep.some(k => k > 4 && k < 8) ? '#2a1a22' : '#8f8b84', life: .7 }); W.jobs.push({ t: .7, f: () => { if (!W.blds.has(q.id)) return; hitBld(q, c.S.dmg * 1.25, c); addFx({ v: 'boom', x: q.x + .5, y: q.y + .3, r: .9, c: '#c9a27a', life: .4 }); if (!isWall(q) && Math.random() < .12) ignite(idx(q.x, q.y)); near(q.x + .5, q.y + .5, 1, o => { if (hostile(c, o)) hurt(o, 8, c); }); } }); return;
  }
  if (arr || Math.random() < .3) { const g2 = !w && gap ? gap : [tx, ty], a = Math.atan2(c.y - g2[1], c.x - g2[0]), k = Math.max(1, reach - .8); goTo(c, clampX(g2[0] + Math.cos(a) * k), clampY(g2[1] + Math.sin(a) * k)); }
}

/* ---------- Eskorten: Essen und Waffen für belagerte Städte ---------- */
function sendEscort(t, forced) {
  const D = W.towns.filter(o => o !== t && !o.siege && !atWar(o, t) && o.pop > 5 && (o.food > 30 || forced) && Math.hypot(o.x - t.x, o.y - t.y) < 95 && (o.rid === t.rid || realm(t.rid)?.ally.includes(o.rid) || relOf(o, t) > 8 || forced)).sort((a, b) => (a.rid === t.rid ? 0 : 40) + Math.hypot(a.x - t.x, a.y - t.y) - (b.rid === t.rid ? 0 : 40) - Math.hypot(b.x - t.x, b.y - t.y)), o = D[0]; if (!o) return null;
  const v = spawn(o.ep >= 6 && o.ep < 8 ? 'Versorgungslaster' : 'Versorgungswagen', o.x + .5, o.y + 1.5, { sid: o.id, tr: [], age: 1, boat: 1, esc: t.id }); if (!v) return null; o.food = Math.max(0, o.food - 45); const G = (o.mem || []).filter(c => c.age > 14 && !c.king && !c.guard && c.id !== W.ctl && ['soldier', 'worker'].includes(c.role || 'worker')).sort((a, b) => (b.role === 'soldier') - (a.role === 'soldier')).slice(0, 5), wp = ITEMS.filter(i => i.slot === 'w' && i.ep.includes(o.ep));
  for (const c of G) { c.role = 'soldier'; c.lock = 1; c.guard = v.id; c.esc = t.id; c.job = null; c.cmd = null; if (!c.it.w && wp.length) giveItem(c, pick(wp).n); } logEv(`${o.name} schickt eine Eskorte mit Essen und Waffen nach ${t.name}.`, o.x, o.y, 1); return v;
}
function escThink(c, arr) {
  const o = town(c.esc), h = town(c.sid); if (!o || !h || atWar(o, h)) { c.esc = 0; return; } if (o.siege) c.seen = 1; if (Math.hypot(o.x - c.x, o.y - c.y) < 3.2) { o.food += 45; o.metal += 6; o.happy = Math.min(100, o.happy + 14); const wp = ITEMS.filter(i => i.slot === 'w' && i.ep.includes(o.ep)); let n = 0; for (const m of o.mem || []) if (n < 4 && m.age > 14 && !m.it.w && wp.length && giveItem(m, pick(wp).n)) n++; addFx({ v: 'glow', x: c.x, y: c.y, r: 2, c: '#6ad06a' }); logEv(`Die Eskorte aus ${h.name} erreicht ${o.name}: 45 Nahrung und neue Waffen.`, o.x, o.y, 1); c.esc = 0; c.done = 1; goTo(c, h.x, h.y + 2); return; }
  if ((c.tries = (c.tries || 0) + 1) > 170) { c.esc = 0; c.done = 1; logEv(`Die Eskorte nach ${o.name} kehrt um.`, c.x, c.y); return; } if (arr || Math.random() < .15) goTo(c, o.x + rnd(-1.5, 1.5), o.y + rnd(.5, 2));
}

/* ---------- Händler ---------- */
function traderThink(c, t, arr) {
  c.hun = Math.min(c.hun, 50); c.boat = t.ep >= 1 ? 1 : 0; const e = nearest(c.x, c.y, 4.5, o => hostile(c, o)); if (e) { c.flee = 2.5; c.fx = c.x - e.x; c.fy = c.y - e.y; return true; }
  if (t.siege) { if (Math.hypot(t.x - c.x, t.y - c.y) < (t.wr || 7)) { if (arr) goTo(c, t.x + rnd(-2, 2), t.y + rnd(1, 3)); return true; } }
  const o = c.to && town(c.to); if (o) { if (atWar(o, t) || o.siege && o.siege.by !== t.rid && !passable(c, o.x + .5, o.y + 1) || ++c.tries > 150) { c.to = 0; return true; } if (Math.hypot(o.x - c.x, o.y - c.y) < 3) { const home = o === t; if (home) { t.gold += c.gut || 0; t.tech += 2; c.gut = 0; c.to = 0; c.cd = rnd(6, 16); } else { o.gold += 3; c.gut = 9; if (t.food > t.pop * 5 && o.food < o.pop * 3) t.food -= 8, o.food += 8; else if (o.food > o.pop * 5 && t.food < t.pop * 3) o.food -= 8, t.food += 8; if (o.rid !== t.rid) setRel(realm(t.rid), realm(o.rid), relOf(t, o) + 1.5); if (c.fa && !o.fa && Math.random() < .2) o.fa = c.fa; addFx({ v: 'glow', x: c.x, y: c.y, r: 1, c: '#ffd24a' }); W.stats.deals = (W.stats.deals || 0) + 1; c.to = t.id; c.tries = 0; } goTo(c, t.x, t.y + 2); return true; } if (arr || Math.random() < .1) goTo(c, o.x + rnd(-1.5, 1.5), o.y + rnd(.5, 2)); return true; }
  if ((c.cd -= 1) > 0) { if (arr && Math.random() < .3) goTo(c, t.x + rnd(-3, 3), t.y + rnd(1, 4)); return true; } const L = W.towns.filter(o => o !== t && !atWar(o, t) && !o.siege && Math.hypot(o.x - t.x, o.y - t.y) < 95); if (!L.length) { c.cd = 10; return true; } const q = pick(L); c.to = q.id; c.tries = 0; c.gut = 4; const g2 = (t.mem || []).find(m => m.role === 'soldier' && !m.guard && !m.king && m.id !== W.ctl); if (g2 && Math.random() < .5 && !realm(t.rid)?.army) g2.guard = c.id, g2.lock = 1; goTo(c, q.x, q.y + 1); return true;
}

/* ---------- Banditen ---------- */
const campsOf = () => [...W.blds.values()].filter(isCamp);
function makeCamp(x, y, n = 5) { const i = idx(x, y); if (!inb(x, y) || !buildable(i) || W.bAt[i]) return null; const t = W.towns.slice().sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0], b = placeBuilding('raeuber', x | 0, y | 0, null, 1); if (!b) return null; b.loot = 12; b.rT = rnd(60, 120); for (let k = 0; k < n; k++) addBandit(b, t?.race || 'Mensch'); return b; }
function addBandit(b, race) { const c = spawn(race, b.x + rnd(-1.5, 2.5), b.y + rnd(.8, 2.4), { band: b.id, role: b.kind === 'bucht' ? 'pirat' : 'bandit', lock: 1 }); if (!c) return null; c.age = c.S.sp.life * .3; const L = ITEMS.filter(i => i.slot === 'w' && i.ep.includes(W.ep)); if (L.length && Math.random() < .7) giveItem(c, pick(L).n); return c; }
function bandThink(c, arr) {
  if (c.zug && raubThink(c, arr)) return; const b = W.blds.get(c.band); if (!b) { c.band = 0; c.capt = 0; c.bounty = 0; c.role = 'worker'; c.lock = 0; c.sack = 0; return; } c.hun = Math.min(c.hun, 50); const S = c.S, home = Math.hypot(b.x + .5 - c.x, b.y + .5 - c.y);
  if (c.hp < S.hp * .3 && home > 4) { c.flee = 1; c.fx = b.x - c.x; c.fy = b.y - c.y; return; } if (home < 4) c.hp = Math.min(S.hp, c.hp + 2);
  const e = nearest(c.x, c.y, 9, o => hostile(c, o) && (o.role === 'trader' || o.esc || o.S.sp.job === 'handel' || (o.role === 'soldier' && Math.hypot(o.x - c.x, o.y - c.y) < 4.5))); if (e && home < 18) { c.tgt = e.id; return; }
  if (c.sack) { if (home < 2.6) { b.loot += c.sack; c.sack = 0; } else goTo(c, b.x + .5, b.y + 1.4); return; }
  if (b.raid) { const t = town(b.raid); if (!t || W.t > b.rEnd) b.raid = 0; else { const q = nearBld(c.x, c.y, 2); if (q && q.sid === t.id) { c.lunge = .18; if (isWall(q)) { if (c.atk <= 0) c.atk = 1, hitBld(q, S.dmg, c); return; } const f = Math.min(8, t.food), m = Math.min(4, t.gold); t.food -= f; t.gold -= m; t.happy -= 1.5; c.sack = f + m + 1; if (Math.random() < .12) ignite(idx(q.x, q.y)); addFx({ v: 'puff', x: c.x, y: c.y, r: .7, c: '#ffd24a' }); return; } if (arr || Math.random() < .2) goTo(c, clampX(t.x + rnd(-5, 5)), clampY(t.y + rnd(-4, 5))); return; } }
  if (b.kind === 'bucht') c.boat = 1;
  if (arr && Math.random() < .5) { const v = nearest(b.x, b.y, 14, o => o.role === 'trader' || o.esc && o.S.sp.veh); v && Math.random() < .7 ? goTo(c, clampX(v.x + rnd(-3, 3)), clampY(v.y + rnd(-3, 3))) : goTo(c, clampX(b.x + rnd(-4, 5)), clampY(b.y + rnd(-3, 4))); }
}
function onKill(c, by) { if (c.bounty) payBounty(c, by); if (!by) return; const b = by.band > 0 && W.blds.get(by.band); if (b && (c.role === 'trader' || c.S.sp.job === 'handel' || c.S.sp.job === 'eskorte')) { const n = c.S.sp.job === 'eskorte' ? 40 : 8 + (c.gut || 0) * 2; b.loot += n; W.stats.raids = (W.stats.raids || 0) + 1; if (by.S.sp.veh) by.beute = n; bounty(b, 15, town(c.sid)); logEv(`${b.kind === 'bucht' ? 'Piraten' : 'Banditen'} überfallen ${c.S.sp.veh ? `einen Transport aus ${town(c.sid)?.name || 'der Ferne'}` : `${c.name}, Händler aus ${town(c.sid)?.name || 'der Ferne'}`}.`, c.x, c.y, 1); } else if (c.S.sp.job === 'eskorte' && c.esc) { const o = town(c.esc), t = town(by.sid); if (t) t.food += 20; logEv(`Die Eskorte für ${o ? o.name : 'die Stadt'} wurde abgefangen.`, c.x, c.y, 1); } }
let bandT = 6, bandN = 0;
function updBandits() {
  const L = campsOf(); if (W.rules.bandits && W.ep >= 3 && W.t > 100 && W.t > (W.bandCd || 0) && L.filter(b => b.kind === 'raeuber').length < Math.max(1, W.towns.length / 4) && W.towns.length && W.cr.length < W.cap && Math.random() < .012 * modF().raid) { const t = pick(W.towns); for (let k = 0; k < 40; k++) { const a = rnd(6.28), R = rnd(13, 26), x = Math.round(t.x + Math.cos(a) * R), y = Math.round(t.y + Math.sin(a) * R); if (!inb(x, y) || W.towns.some(o => Math.hypot(o.x - x, o.y - y) < 12) || L.some(b => Math.hypot(b.x - x, b.y - y) < 14)) continue; if (makeCamp(x, y, 3 + ri(3))) { logEv(`Banditen schlagen in der Nähe von ${t.name} ihr Lager auf.`, x, y, 1); break; } } }
  if ((bandT -= 1) > 0) return; bandT = 6; const cnt = new Map(); for (const c of W.cr) if (c.band > 0 && !c.S.sp.veh) cnt.set(c.band, (cnt.get(c.band) || 0) + 1);
  for (const b of L) { const n = cnt.get(b.id) || 0; if (!n) { if ((b.void = (b.void || 0) + 1) > 4) razeBuilding(b); continue; } b.void = 0; if (b.loot > 40 && n < 7 && W.cr.length < W.cap) { b.loot -= 30; addBandit(b, W.cr.find(c => c.band === b.id && c.S.sp.civ)?.sp || 'Mensch'); }
    const near1 = W.towns.filter(t => t.id !== b.heim && Math.hypot(t.x - b.x, t.y - b.y) < 34).sort((p, q) => Math.hypot(p.x - b.x, p.y - b.y) - Math.hypot(q.x - b.x, q.y - b.y)); if (!near1.length) continue;
    if (!b.raid && (b.rT -= 6) <= 0 && n > 2) { const t = pick(near1.slice(0, 2)); b.raid = t.id; b.rEnd = W.t + 32; b.rT = rnd(140, 240); logEv(`${b.kind === 'bucht' ? 'Piraten' : 'Banditen'} überfallen ${t.name}!`, t.x, t.y, 1); }
    for (const t of near1) { if (t.happy < 30 && n < 7 && Math.random() < .1) { const c = (t.mem || []).find(c => c.role === 'worker' && c.age > 14 && c.id !== W.ctl); if (c) { c.sid = 0; c.band = b.id; c.role = 'bandit'; c.lock = 1; c.job = null; logEv(`${c.name} verlässt ${t.name} und schließt sich den Banditen an.`, t.x, t.y); } } if (!t.hunt && !t.siege && !realm(t.rid)?.army && (t.mem || []).filter(c => c.role === 'soldier').length >= 3 && Math.random() < .2) { t.hunt = b.id; logEv(`${t.name} schickt Soldaten gegen ${b.kind === 'bucht' ? 'die Piratenbucht' : 'das Banditenlager'}.`, t.x, t.y); } } }
}

/* ---------- Sekundentakt ---------- */
function updSiegeWorld() {
  for (const t of W.towns) { if (t.siege && W.t - t.siege.at > 3.5) endSiege(t, `Die Belagerung von ${t.name} ist vorbei.`); updWalls(t); if (t.pop > 11 && t.mem && Math.random() < .1) { const n = t.mem.filter(c => c.role === 'trader').length; if (n < 1 + Math.floor(t.pop / 35)) { const c = t.mem.find(c => (c.role === 'worker' || !c.role) && c.age > 16 && c.age < c.S.life * .7 && c.id !== W.ctl && !c.lock); if (c) { c.role = 'trader'; c.lock = 1; c.to = 0; c.cd = 2; c.job = null; } } } }
  updBandits(); const foes = bandCount() || W.realms.some(r => r.army); if (foes) for (const b of W.blds.values()) { let k = { turm: 11, burg: 17, festung: 14, tor: 13 }[b.kind]; if (!k || b.prog < 1 || !b.sid) continue; k *= 1 + .3 * ((b.lvl || 1) - 1); const e = nearest(b.x + .5, b.y + .5, b.kind === 'tor' ? 1.9 : 7.5, o => hostile(o, b)); if (!e) continue; if (b.kind === 'tor') { if (Math.random() < .3) { addFx({ v: 'boom', x: e.x, y: e.y, r: .8, c: '#3a2418', life: .5 }); hurt(e, k); e.burn = 2; } } else { addFx({ v: 'shot', x: b.x + .5, y: b.y - 1, x2: e.x, y2: e.y - .3, c: W.ep > 4 && W.ep < 8 ? '#ffe28a' : '#5a3b2a', life: .25 }); hurt(e, k); } }
  for (let k = W.cr.length - 1; k >= 0; k--) { const c = W.cr[k]; if (c.done && c.S.sp.job === 'eskorte') { const h = town(c.sid); if (!h || Math.hypot(h.x - c.x, h.y - c.y) < 4 || (c.dT = (c.dT || 0) + 1) > 60) { c.dead = 1; W.byId.delete(c.id); } } }
}
const bandCount = () => { for (const c of W.cr) if (c.band > 0) return 1; return 0; };

/* ---------- Kräfte ---------- */
POWERS.push(W_('Belagerung beginnen', 'Belagerung', 'sword', '#c4352f', 5, 'ring', { pol: 'siege' }), W_('Belagerung aufheben', 'Belagerung', 'undo', '#8ab84a', 8, 'ring', { pol: 'unsiege' }), W_('Eskorte schicken', 'Belagerung', 'food', '#e2bd5c', 6, 'glow', { pol: 'escort' }), W_('Belagerungsgerät', 'Belagerung', 'hammer', '#a87a4c', 3, 'smoke', { pol: 'engine' }), W_('Stadtmauer', 'Belagerung', 'shield', '#9b978f', 5, 'ring', { pol: 'wall' }), W_('Burg errichten', 'Belagerung', 'house', '#8f8b84', 3, 'ring', { pol: 'castle' }), W_('Bresche schlagen', 'Belagerung', 'quake', '#8a5f38', 2.5, 'boom', { build: 9999, dmg: 15, shake: 4 }), W_('Händlerkarawane', 'Belagerung', 'ring', '#ffd24a', 4, 'glow', { pol: 'caravan' }), W_('Banditenlager', 'Belagerung', 'skull', '#4a4038', 2, 'smoke', { bandits: 7 }), W_('Banditenüberfall', 'Belagerung', 'flame', '#c4603a', 6, 'smoke', { pol: 'raid' }));
PCATS.splice(PCATS.indexOf('Fantasy'), 0, 'Belagerung');
const byDist = (x, y) => (a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y);
Object.assign(POL, {
  siege: (r, t) => { const a = W.towns.filter(o => o.rid !== t.rid && soldiersOf(realm(o.rid)).length > 1).sort(byDist(t.x, t.y))[0]; if (!a) return 'Kein anderes Reich hat genug Soldaten für eine Belagerung.'; const q = realm(a.rid); if (!atWar(a, t)) { if (!W.rules.war) return 'Kriege sind in den Weltregeln ausgeschaltet.'; declareWar(q, r, 'dein göttlicher Wille'); } endArmy(q); sendArmy(q, { tgt: t.id }); return `${q.name} sammelt eine Armee gegen ${t.name}.`; },
  unsiege: (r, t) => { const q = besieger(t); if (!q) return `${t.name} wird nicht belagert.`; endSiege(t, `Die Belagerung von ${t.name} ist aufgehoben.`); endArmy(q); sendArmy(q, { ph: 'heim' }); return `Die Angreifer ziehen von ${t.name} ab.`; },
  escort: (r, t) => sendEscort(t, 1) ? `Eine Eskorte ist nach ${t.name} unterwegs.` : `Es gibt keinen befreundeten Ort, der ${t.name} helfen kann.`,
  engine: (r, t) => { const s = siegeFor(t.ep); if (!s.length) return 'In diesem Zeitalter gibt es kein Belagerungsgerät.'; const k = pick(s); spawn(k.name, t.x + rnd(-2, 3), t.y + rnd(2, 3), { sid: t.id, tr: [], age: 1 }); return `${t.name} bekommt: ${k.name}.`; },
  wall: (r, t) => { t.wr = 0; const n = placeWalls(t, 999, 1); t.wd = 1; return n ? `Eine Stadtmauer mit Toren schützt jetzt ${t.name}.` : 'Hier ist kein Platz für eine Mauer.'; }, castle: (r, t) => orderBuild(t, 'burg', true),
  caravan: (r, t) => { let n = 0; for (let k = 0; k < 3; k++) { const c = spawn(t.race, t.x + rnd(-1, 2), t.y + rnd(1, 2), { sid: t.id, role: 'trader', lock: 1, tr: [] }); if (c) { c.age = c.S.life * .3; c.cd = 0; c.to = 0; n++; } } return n ? `Eine Händlerkarawane bricht in ${t.name} auf.` : 'Die Welt ist voll.'; },
  raid: (r, t) => { let b = campsOf().sort(byDist(t.x, t.y))[0]; if (!b || Math.hypot(b.x - t.x, b.y - t.y) > 34) for (let k = 0; k < 60 && !(b && b.neu); k++) { const a = rnd(6.28), q = makeCamp(Math.round(t.x + Math.cos(a) * 15), Math.round(t.y + Math.sin(a) * 15), 6); if (q) b = q, b.neu = 1; } if (!b) return 'Kein Platz für ein Banditenlager.'; b.raid = t.id; b.rEnd = W.t + 60; return `Banditen überfallen ${t.name}!`; }
});
