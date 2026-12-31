// Gebiete entstehen öfter und bunt gemischt. Burgen gehören nur in Hauptstädte
const istHaupt = t => { const r = realm(t?.rid); return !r || r.cap === t.id; };
{ const u0 = updAnlagen, M = 'militaer'; updAnlagen = function () { u0(); if (W.areas.length > 60) return;
  for (const t of W.towns) { if (t.stage < 2 || t.pop < 10 || t.siege || t.wood < 14 || Math.random() > .05) continue;
    const mine = W.areas.filter(a => a.sid === t.id && a.k !== M); if (mine.length >= Math.min(7, 1 + Math.floor(t.pop / 16))) continue;
    const L = Object.keys(GEBIET).filter(k => k !== M && areaOk(k, t.ep) && t.pop >= GEBIET[k].pop * .5 && t.wood >= GEBIET[k].c * .35 && !mine.some(a => a.k === k)); if (!L.length) continue;
    // Seltene Gebiete zuerst, damit nicht jeder Ort gleich aussieht
    const n = {}; for (const a of W.areas) n[a.k] = (n[a.k] || 0) + 1; L.sort((a, b) => (n[a] || 0) - (n[b] || 0) + rnd(-.9, .9)); for (const k of L.slice(0, 3)) if (buildArea(k, t)) { t.wood -= GEBIET[k].c * .35; break; } } }; }
{ const u0 = updBurg; updBurg = function (t) { if (istHaupt(t)) { t.burgW = 0; return u0(t); }
  const B = townBlds(t).filter(b => b.burg || b.kind === 'burg'); if (!B.length) { t.bg = null; t.burgW = 0; return; } if (!t.burgW) { t.burgW = W.t; return; } if (W.t - t.burgW < YEAR * 1.5 || t.siege || Math.random() > .35) return; // alte Burgen werden Stein für Stein abgetragen
  if (W.t - t.burgW < YEAR * 900 && !t.burgA) { t.burgA = 1; logEv(`${t.name} ist keine Hauptstadt mehr und trägt die alte Burg ab.`, t.x, t.y); }
  const T = B.filter(b => b.kind !== 'burg'), L = T.length ? T : B; for (const b of L.slice(0, isWall(L[0]) ? 4 : 1)) { addFx({ v: 'puff', x: b.x + .5, y: b.y + .5, r: 1, c: '#c8bca8' }); weg(b); bigDirty(b.x, b.y); t.stone += 4; } if (!T.length) { t.bg = null; t.burgW = t.burgA = 0; } }; }
{ const nein = (r, t) => `Burgen stehen nur in Hauptstädten. Die Hauptstadt von ${r?.name || t.name} ist ${town(r?.cap)?.name || t.name}.`;
  for (const k of ['castle', 'burgauf']) { const f = POL[k]; POL[k] = (r, t) => istHaupt(t) ? f(r, t) : (r && town(r.cap) && Math.hypot(town(r.cap).x - t.x, town(r.cap).y - t.y) < 30 ? f(r, town(r.cap)) : nein(r, t)); }
  const o0 = orderBuild; orderBuild = function (t, kind, now) { return kind === 'burg' && !istHaupt(t) ? nein(realm(t.rid), t) : o0(t, kind, now); }; }
