// Waffen: eigene Bilder in der Hand, richtige Blickrichtung, neue Waffen je Zeit und feste Geschütze zum Selbstbedienen
/* ---------- Neue Waffen ---------- Name|Bild|Farbe|Werte|Zeiten|Merkmal|Weltkriege */
const NEUWAFFEN = `
Blasrohr|gun|#a87a4c|dmg 4 range 4|01||
Bola|rope|#8a6a4a|dmg 3 range 3|012||
Steinhammer|hammer|#9b978f|dmg 5|01||
Obsidianschwert|sword|#4a3f5a|dmg 6|12||
Griechisches Feuer|flame|#d89a4a|dmg 7 range 2.6|34||
Repetierarmbrust|crossbow|#8a4a2a|dmg 7 range 4.5|34||
Wurfspeer|spear|#c8b48a|dmg 6 range 3.5|23||
Handkanone|gun|#6a665f|dmg 13 range 3.5|4||
Feuertopf|bomb|#c8703f|dmg 9 range 3.5|34||
Steinschlosspistole|pistol|#8a5a34|dmg 11 range 4|5||
Schwarzpulverbombe|bomb|#2f2a34|dmg 15 range 4|5||
Handgranate|bomb|#6a7050|dmg 19 range 4.5|5||12
Grabenkeule|club|#7a6a58|dmg 11|5||1
Maschinenpistole|gun|#4a4a50|dmg 13 range 5|5||2
Zielfernrohrgewehr|gun|#6b4a30|dmg 24 range 9 spd .95|5||12
Panzerfaust|gun|#9a8a5a|dmg 34 range 4.5 spd .9|5||2
Tragbarer Flammenwerfer|flame|#5f6a50|dmg 12 range 3.4 spd .85|5|Feuerfest|12
Leichtes Maschinengewehr|gun|#3f4a40|dmg 19 range 7 spd .85|6||
Granatwerfer|gun|#5a6a50|dmg 27 range 6 spd .9|6||
Kampfmesser|dagger|#a9b4ba|dmg 13|6||
Plasmawerfer|flame|#4ff0d8|dmg 24 range 3.8|7|Feuerfest|
Kältestrahler|laser|#a9e8ff|dmg 17 range 6|7|Frostklaue|
Schallkanone|laser|#d8a0ff|dmg 22 range 5|7||
Gaussgewehr|laser|#7ab0ff|dmg 34 range 10 spd .9|7||
Drachenatemstab|flame|#e8482a|dmg 21 range 3.6|8|Feuerfest|
Donnerspeer|spear|#ffe04a|dmg 21 range 5|8||
Frostbogen|bow|#a9e0f8|dmg 18 range 7|8|Frostklaue|
Sternenklinge|sword|#d8c8ff|dmg 26|8||`;
for (const l of NEUWAFFEN.trim().split('\n')) { const [n, gl, c, w, ep, tr, ww] = l.split('|'); if (ITEMS.some(i => i.n === n)) continue; const m = {}, q = w.split(' '); for (let i = 0; i < q.length; i += 2) m[q[i]] = +q[i + 1]; const it = I_(n, gl, c, 'w', m, ww ? [] : [...ep].map(Number), tr || ''); if (ww) it.wwo = [...ww].map(Number); ITEMS.push(it); }
{ const f = ITEMS.find(i => i.n === 'Flammenwerfer'); if (f) { f.ep = [6]; f.c = '#5f6a50'; f.mods = { dmg: 18, range: 3.6, spd: .88 }; } const p = ITEMS.find(i => i.n === 'Plasmaschwert'); if (p) p.g = 'sword'; }
if (typeof W !== 'undefined' && W) syncWW();

/* ---------- Welche Art Waffe ist es? ---------- */
const WART = [[/Feuer$|lammenwerfer|Plasmawerfer|Drachenatem/, 'feuer'], [/Panzerfaust|Bazooka|Granatwerfer/, 'rohr'], [/Maschinengewehr/, 'mg'], [/Sturmgewehr|Maschinenpistole|Karabiner/, 'sturm'], [/fernrohr|Scharfsch/, 'ziel'], [/Donnerb|Pumpgun|Schrot|Handkanone/, 'schrot'], [/Blasrohr/, 'blas'], [/Kältestrahler/, 'kalt'], [/Schallkanone/, 'schall'], [/Kettensäge/, 'saege'], [/peitsche/, 'peitsche'], [/Elektroscho/, 'schock'], [/netz|Lasso|Bola/, 'seil'], [/Schleuder/, 'schleuder'], [/Gravitonhammer|Donnerhammer|Kriegshammer/, 'gross']];
const wArt = d => { if (d.art) return d.art; for (const [r, a] of WART) if (r.test(d.n)) return d.art = a; const G = { gun: 'gewehr', pistol: 'pistole', laser: 'laser', sword: 'klinge', dagger: 'dolch', spear: 'speer', axe: 'axt', hammer: 'hammer', club: 'keule', torch: 'fackel', staff: 'stab', bow: 'bogen', crossbow: 'armbrust', bomb: 'bombe', gem: 'stein', crystal: 'stein', rope: 'seil', flame: 'feuer', bolt: 'schock', anchor: 'axt', gear: 'saege', wave: 'peitsche' }; return d.art = G[d.g] || (d.mods.range ? 'stab' : 'keule'); };
const W_WAAGE = new Set(['gewehr', 'pistole', 'laser', 'mg', 'sturm', 'ziel', 'schrot', 'rohr', 'feuer', 'blas', 'kalt', 'schall', 'schock', 'saege', 'armbrust']);
/* Bilder zeigen immer nach rechts. Rückgabe: [Bild, Griff x, Griff y] */
const waffC = new Map();
function waffenBild(d) {
  const key = d.n + d.c + d.g; let r = waffC.get(key); if (r) return r; const a = wArt(d), P = new Pix(40, 22), c = d.c, l = lite(c, .3), k = dark(c, .3), H = '#7a4e2e', D = '#33303a', M = '#8f98a2', R = (x, y, w, h, f) => P.rect(x, y, w, h, f), L = (x, y, X, Y, f, w = 1) => P.line(x, y, X, Y, f, w); let gx = 8, gy = 12;
  if (a === 'klinge' || a === 'dolch') { const n = a === 'dolch' ? 9 : /Zwei|Drachen|Stern/.test(d.n) ? 25 : 19, w = /Zwei|Drachen/.test(d.n) ? 5 : /Rapier/.test(d.n) ? 2 : 4; R(3, 11, 7, 2, H); R(2, 10, 2, 4, '#e8b632'); R(10, 8, 2, 8, '#e8b632'); if (/Säbel|Sichel|Falcata/.test(d.n)) for (let i = 0; i < n; i++) R(12 + i, 10 - Math.round((i / n) ** 2 * 5), 1, 3, i % 5 ? c : l); else { R(12, 12 - w / 2, n, w, c); R(12, 12 - w / 2, n, 1, l); R(12 + n, 12 - w / 2 + 1, 2, w - 2, c); if (/Plasma/.test(d.n)) { R(12, 11, n, 2, '#ffffff'); } if (/Runen|Stern|Eis/.test(d.n)) for (let i = 2; i < n; i += 5) R(12 + i, 11, 2, 2, '#fff'); } gx = 6; }
  else if (a === 'speer') { R(1, 11, 28, 2, H); if (/Dreizack/.test(d.n)) { R(28, 6, 2, 11, c); for (const y of [6, 11, 15]) R(29, y, 8, 2, c); } else if (/Hellebarde/.test(d.n)) { R(25, 5, 5, 8, c); R(27, 3, 3, 3, l); R(30, 11, 7, 2, l); } else { for (let i = 0; i < 5; i++) R(28 + i * 2, 9 + Math.floor(i / 2), 2, 6 - Math.floor(i / 2) * 2, i ? c : k); if (/Donner/.test(d.n)) { L(6, 8, 12, 5, '#fff6a8'); L(12, 5, 14, 8, '#fff6a8'); L(18, 16, 24, 18, '#fff6a8'); } } gx = 14; }
  else if (a === 'axt') { if (d.g === 'anchor') { R(2, 11, 20, 2, c); L(20, 4, 24, 12, c, 2); L(24, 12, 20, 19, c, 2); } else { R(2, 11, 21, 2, H); for (let i = 0; i < 7; i++) R(16 + i, 9 - i * .8, 1, 5 + i, i > 4 ? l : c); R(15, 9, 3, 6, k); } gx = 6; }
  else if (a === 'hammer' || a === 'gross') { const g2 = a === 'gross' ? 3 : 0; R(2, 11, 20, 2, H); R(19 - g2, 5 - g2 / 2, 8 + g2, 14 + g2, c); R(19 - g2, 5 - g2 / 2, 8 + g2, 2, l); if (/Morgen/.test(d.n)) for (const [x, y] of [[17, 11], [22, 3], [22, 19], [28, 11]]) R(x, y, 2, 2, l); if (/Donner|Gravi/.test(d.n)) R(20, 10, 5, 3, '#fff'); gx = 6; }
  else if (a === 'keule') { R(2, 11, 10, 3, H); for (let i = 0; i < 14; i++) R(11 + i, 11 - i * .28, 1, 3 + i * .5, i % 5 ? c : k); if (/Streit|Graben|Flegel/.test(d.n)) for (const [x, y] of [[17, 7], [21, 6], [24, 9], [20, 17]]) R(x, y, 2, 2, M); gx = 6; }
  else if (a === 'fackel') { R(2, 11, 15, 3, H); P.ell(15, 6, 13, 12, '#ff7a2a'); P.ell(18, 8, 9, 8, '#ffd24a'); P.ell(21, 10, 5, 4, '#fff6c8'); gx = 6; }
  else if (a === 'stab') { R(1, 11, 24, 2, H); R(23, 8, 3, 8, '#e8b632'); P.ell(25, 6, 11, 11, c); P.ell(28, 8, 4, 4, '#fff'); gx = 10; }
  else if (a === 'bogen') { for (let i = -9; i <= 9; i++) R(17 - Math.round(i * i * .1), 11 + i, 2, 1, i % 4 ? c : l); L(9, 2, 9, 20, '#f0ead8'); R(5, 11, 18, 1, '#c8a878'); R(23, 10, 3, 3, M); R(4, 10, 3, 3, '#e8e0d0'); R(16, 9, 3, 5, H); gx = 16; }
  else if (a === 'armbrust') { R(4, 11, 22, 3, H); R(6, 14, 3, 4, H); for (let i = -8; i <= 8; i++) R(25 - Math.round(i * i * .07), 12 + i, 2, 1, c); L(21, 4, 13, 12, '#f0ead8'); L(21, 20, 13, 12, '#f0ead8'); R(13, 10, 15, 1, '#d8c8a0'); if (/Repetier/.test(d.n)) R(11, 6, 10, 5, k); gx = 10; }
  else if (a === 'schleuder') { R(5, 11, 8, 3, H); L(13, 11, 24, 5, '#c8a070'); L(13, 13, 24, 9, '#c8a070'); P.ell(23, 3, 7, 7, '#9b978f'); }
  else if (a === 'pistole') { R(9, 8, 14, 4, c); R(9, 8, 14, 1, l); R(21, 9, 2, 2, D); R(8, 11, 5, 7, H); R(13, 12, 4, 3, k); if (/Revolver/.test(d.n)) R(12, 8, 5, 5, M); if (/schloss|Duell/.test(d.n)) { R(6, 10, 14, 3, H); R(9, 5, 3, 3, M); } gx = 10; gy = 14; }
  else if (a === 'gewehr') { R(12, 9, 24, 2, M); R(12, 9, 24, 1, lite(M, .3)); R(9, 10, 18, 3, c); for (let i = 0; i < 8; i++) R(2 + i, 11 + (8 - i) * .35, 1, 5, c); R(11, 13, 4, 2, D); if (/Bajonett/.test(d.n)) R(35, 10, 5, 1, '#fff'); else R(33, 7, 1, 2, D); gx = 14; gy = 13; }
  else if (a === 'ziel') { R(12, 10, 27, 2, D); R(9, 11, 18, 3, c); for (let i = 0; i < 8; i++) R(1 + i, 12 + (8 - i) * .3, 1, 5, c); R(13, 5, 13, 3, D); R(25, 5, 2, 3, '#8ad0f0'); R(17, 8, 2, 2, D); R(11, 14, 4, 2, D); gx = 14; gy = 14; }
  else if (a === 'sturm') { R(9, 9, 16, 5, c); R(9, 9, 16, 1, l); R(25, 10, 9, 2, D); R(32, 8, 2, 2, D); R(2, 10, 8, 2, D); R(2, 10, 2, 6, D); R(11, 13, 3, 6, D); if (/pistole/.test(d.n)) R(18, 13, 3, 8, M); else for (let i = 0; i < 6; i++) R(18 + i * .4, 14 + i, 4, 1, D); gx = 12; gy = 14; }
  else if (a === 'mg') { R(8, 8, 17, 6, c); R(8, 8, 17, 1, l); R(24, 9, 13, 3, D); for (let i = 26; i < 35; i += 3) R(i, 9, 1, 3, M); L(31, 12, 28, 19, M); L(31, 12, 34, 19, M); for (let i = 0; i < 7; i++) R(2 + i, 9, 1, 7 - i * .5, D); R(13, 13, 8, 6, '#7a8a50'); for (let i = 0; i < 4; i++) R(14 + i * 2, 12, 1, 3, '#ffd24a'); R(10, 13, 3, 5, D); gx = 12; gy = 14; }
  else if (a === 'schrot') { R(11, 8, 22, 2, M); R(11, 11, 22, 2, k); R(18, 11, 7, 3, H); if (/Donner|Hand/.test(d.n)) { R(29, 7, 3, 7, '#d8a13c'); R(32, 6, 3, 9, '#d8a13c'); } for (let i = 0; i < 9; i++) R(2 + i, 10 + (9 - i) * .35, 1, 5, H); gx = 13; gy = 13; }
  else if (a === 'rohr') { R(3, 6, 31, 6, c); R(3, 6, 31, 1, l); R(1, 5, 3, 8, k); if (/faust/.test(d.n)) { P.ell(29, 3, 11, 11, k); R(36, 8, 4, 2, l); } else R(32, 5, 4, 8, k); R(13, 12, 3, 6, D); R(21, 12, 3, 5, D); R(16, 3, 4, 3, D); gx = 14; gy = 14; }
  else if (a === 'feuer') { const plas = /Plasma/.test(d.n), alt = /Griech/.test(d.n), stab = /Drachen/.test(d.n); if (stab) { R(1, 11, 22, 2, H); for (let i = 0; i < 9; i++) R(22 + i, 7 + i * .4, 1, 9 - i * .6, c); R(26, 8, 2, 2, '#ffe35a'); R(28, 12, 6, 1, '#fff'); } else { P.ell(2, 5, 10, 14, alt ? '#c8703f' : c); R(4, 7, 2, 7, lite(c, .4)); R(10, 10, 18, 3, alt ? '#d8a13c' : D); R(10, 10, 18, 1, M); R(26, 8, 5, 7, plas ? '#4ff0d8' : alt ? '#e8b632' : k); R(15, 13, 3, 6, D); } P.ell(stab ? 32 : 31, 8, 6, 6, plas ? '#8affee' : '#ff8a2a'); R(stab ? 34 : 33, 10, 2, 2, '#fff6c8'); gx = 15; gy = 13; }
  else if (a === 'blas') { R(3, 11, 31, 2, c); for (const x of [9, 18, 27]) R(x, 11, 2, 2, k); R(2, 10, 2, 4, H); gx = 8; }
  else if (a === 'laser' || a === 'kalt' || a === 'schall') { R(8, 8, 19, 6, '#dfe6ea'); R(8, 12, 19, 2, '#8a96a2'); R(11, 9, 12, 2, c); R(27, 9, 8, 3, D); if (a === 'schall') { R(33, 5, 2, 11, c); R(35, 3, 2, 15, l); } else R(34, 8, 3, 5, c); R(3, 9, 6, 4, D); R(12, 14, 3, 5, D); R(20, 14, 3, 3, c); if (/Gauss|Rail/.test(d.n)) for (let i = 27; i < 35; i += 3) R(i, 7, 1, 7, l); gx = 13; gy = 14; }
  else if (a === 'schock') { R(8, 9, 12, 4, D); R(8, 12, 4, 6, D); R(20, 8, 2, 2, '#ffe04a'); R(20, 12, 2, 2, '#ffe04a'); L(23, 9, 27, 12, '#8af0ff'); gx = 10; gy = 14; }
  else if (a === 'saege') { R(4, 7, 11, 9, '#e8702a'); R(6, 9, 5, 4, D); R(15, 9, 21, 5, M); for (let i = 15; i < 37; i += 3) { R(i, 8, 1, 1, D); R(i + 1, 14, 1, 1, D); } gx = 8; }
  else if (a === 'peitsche') { R(3, 11, 8, 3, D); let y = 12; for (let i = 0; i < 26; i++) { y = 12 + Math.sin(i * .45) * 4 * (i / 26); R(11 + i, y, 2, 2, i % 4 ? c : '#fff'); } gx = 6; }
  else if (a === 'bombe') { if (/Handgranate/.test(d.n)) { R(6, 11, 9, 2, H); R(15, 8, 8, 8, c); } else { P.ell(7, 5, 14, 14, c); P.ell(9, 7, 4, 4, l); L(17, 6, 22, 2, H); R(21, 1, 3, 3, '#ffd24a'); } gx = 12; }
  else if (a === 'stein') { P.ell(6, 6, 13, 11, c); P.ell(8, 7, 5, 4, l); gx = 11; }
  else if (a === 'seil') { for (let i = 0; i < 26; i++) P.set(13 + Math.cos(i * .24) * 8, 11 + Math.sin(i * .24) * 7, i % 3 ? c : l); if (/netz/.test(d.n)) for (let i = 6; i < 21; i += 3) { L(i, 5, i, 17, c); L(6, i - 1, 20, i - 1, c); } if (/Bola/.test(d.n)) for (const [x, y] of [[4, 4], [20, 3], [19, 16]]) P.ell(x, y, 5, 5, '#9b978f'); gx = 12; }
  r = [P.shade(.18, .2).outline('#241824').canvas(), gx, gy]; waffC.set(key, r); return r;
}
/* Waffe mit der Figur gespiegelt zeichnen: Der Griff bleibt in der Hand, die Spitze zeigt immer nach vorn */
function maleWaffe(d, X, Y, dir, k, seit, schwung) {
  const a = wArt(d), [im, gx, gy] = waffenBild(d), z = k * (a === 'speer' ? .62 : .54); let w = W_WAAGE.has(a) ? 0 : a === 'bogen' || a === 'schleuder' ? 0 : a === 'speer' ? -.95 : -1.05, rx = 0; if (schwung > 0) { if (W_WAAGE.has(a) || a === 'bogen') rx = -schwung * 3; else if (a === 'speer') { w = -.1; rx = schwung * 5; } else w = -1.7 + (1 - schwung) * 2.4; }
  g.save(); g.translate(P2(X), P2(Y)); if (dir < 0) g.scale(-1, 1); g.rotate(w); g.drawImage(im, (-gx + rx) * z, -gy * z, im.width * z, im.height * z); g.restore();
}
const P2 = v => Math.round(v);
function zeichneAusruestung(c, sx, sy, w, h, lift, lu, k) { // aus render.js, je Figur
  const dir = c.dir < 0 ? -1 : 1, t = W.t - (c.at ?? -9), s = t >= 0 && t < .24 ? 1 - t / .24 : 0; if (c.it.a && cam.z > 1.3) { const d = itemOf(c.it.a); if (d?.g === 'shield') { const q = 5.4 * k; g.save(); g.translate(sx - dir * w * .3 + lu, sy - h * .52 - lift); if (dir < 0) g.scale(-1, 1); g.drawImage(glyph(d.g, d.c), -q / 2, 0, q, q); g.restore(); } }
  if (c.it.w && cam.z > .85) { const d = itemOf(c.it.w); if (d) maleWaffe(d, sx + dir * w * .2 + lu, sy - h * .36 - lift, dir, k, 0, s); }
}

/* ---------- Schießen: jede Waffe hat ihr eigenes Geschoss ---------- */
function feuerKegel(c, x, y, tx, ty, R, dmg, f = '#ff8a2a', kalt) { // Flammen, Plasma oder Frost
  const a = Math.atan2(ty - y, tx - x); addFx({ v: 'kegel', x, y, a, r: R, c: f, life: .45, sd: ri(99) }); const X = x + Math.cos(a) * R * .55, Y = y + Math.sin(a) * R * .55;
  near(X, Y, R * .6, o => { if (o === c || o.id === c.id || c.id !== W.ctl && (c.sid && o.sid === c.sid || c.band > 0 && o.band === c.band || c.lead && o.lead === c.lead ) || o.lead === c.id) return; const d = Math.abs(Math.atan2(Math.sin(Math.atan2(o.y - y, o.x - x) - a), Math.cos(Math.atan2(o.y - y, o.x - x) - a))); if (d > .6 || o.S.f.has(kalt ? 'coldproof' : 'fireproof')) return; if (kalt) o.frz = Math.max(o.frz || 0, 1.4); else o.burn = Math.max(o.burn || 0, 3); hurt(o, dmg * .4, c.S ? c : null, kalt ? 'erfroren' : 'verbrannt'); });
  if (!kalt) for (let q = 1; q <= R; q++) { const i = idx(clampX(x + Math.cos(a) * q), clampY(y + Math.sin(a) * q)); if (Math.random() < .22) ignite(i); if (W.snow[i]) { W.snow[i] = 0; dirty(i); } }
}
function sprengung(c, x, y, r, dmg) { addFx({ v: 'boom', x, y, r, c: '#ff9a3c', life: .5 }); near(x, y, r, o => { if (o.id !== c.id && !(c.sid && o.sid === c.sid && c.id !== W.ctl) && !(c.band > 0 && o.band === c.band)) hurt(o, dmg * .55, c.S ? c : null, 'Explosion'); }); const b = nearBld(x, y, r); if (b && b.sid !== c.sid) hitBld(b, dmg * 1.6, c.S ? c : null); }
function geschoss(c, o, d) { // c trifft o mit Waffe d, reines Bild plus Flächenwirkung
  const a = d ? wArt(d) : '', dir = o.x >= c.x ? 1 : -1, x = c.x + dir * .45, y = c.y - .42, x2 = o.x, y2 = o.y - .3, S = c.S, dm = S.dmg, F = (v, col, life, m = {}) => addFx({ v, x, y, x2, y2, c: col, life, ...m }), blitz = (r = .35) => addFx({ v: 'muendung', x: x + dir * .35, y, r, a: Math.atan2(y2 - y, x2 - x), c: '#ffe28a', life: .1 }); c.at = W.t;
  if (a === 'feuer') { feuerKegel(c, x, y, o.x, o.y, Math.max(3, S.range + 1), dm, /Plasma/.test(d.n) ? '#4ff0d8' : '#ff8a2a'); sfx('smoke'); }
  else if (a === 'kalt') feuerKegel(c, x, y, o.x, o.y, 4.5, dm, '#bfeaff', 1);
  else if (a === 'rohr' || a === 'bombe') { const fl = .16 + Math.hypot(x2 - x, y2 - y) * .035; F(a === 'rohr' ? 'raketchen' : 'wurf', d.c, fl); if (a === 'rohr') { blitz(.6); addFx({ v: 'smoke', x: x - dir * .6, y, r: .6, c: '#d8d0c8', life: .5 }); } W.jobs.push({ t: fl, f: () => sprengung(c, x2, o.y, a === 'rohr' ? 1.9 : 1.5, dm) }); }
  else if (a === 'mg' || a === 'sturm') { const n = a === 'mg' ? 5 : 3; for (let i = 0; i < n; i++) W.jobs.push({ t: i * .05, f: () => { addFx({ v: 'kugel', x, y, x2: x2 + rnd(-.3, .3), y2: y2 + rnd(-.25, .25), c: '#ffe28a', life: .11 }); blitz(.3); } }); c.atk *= a === 'mg' ? .62 : .8; }
  else if (a === 'schrot') { for (let i = 0; i < 6; i++) addFx({ v: 'kugel', x, y, x2: x2 + rnd(-.8, .8), y2: y2 + rnd(-.6, .6), c: '#ffd89a', life: .12 }); blitz(.6); addFx({ v: 'smoke', x: x + dir * .5, y, r: .5, c: '#c8c0b8', life: .4 }); near(o.x, o.y, 1.1, q => { if (q !== o && q !== c && !(c.sid && q.sid === c.sid && c.id !== W.ctl)) hurt(q, dm * .4, c); }); }
  else if (a === 'gewehr' || a === 'pistole' || a === 'ziel') { F('kugel', '#ffe28a', .12); blitz(); if (W.ep < 6) addFx({ v: 'smoke', x: x + dir * .5, y, r: .4, c: '#e0dcd4', life: .5 }); if (a === 'ziel') c.atk *= 1.7; }
  else if (a === 'laser') { F('strahl', d.c, .16); addFx({ v: 'funken', x: x2, y: y2, r: .5, c: d.c, life: .25 }); }
  else if (a === 'schall') { for (let i = 1; i < 5; i++) W.jobs.push({ t: i * .04, f: () => addFx({ v: 'ring', x: x + (x2 - x) * i / 4, y: y + (y2 - y) * i / 4, r: .25 + i * .2, c: d.c, life: .25 }) }); o.slow = 3; }
  else if (a === 'schock') { F('zucken', '#8af0ff', .2); o.slow = 2; } else if (a === 'stab') { F('kugelzauber', d.c, .22); addFx({ v: 'funken', x: x2, y: y2, r: .7, c: d.c, life: .4 }); }
  else if (a === 'seil') { F('wurf', d.c, .22); o.slow = 5; } else if (['stein', 'schleuder'].includes(a)) F('wurf', a === 'stein' ? d.c : '#9b978f', .22);
  else if (a === 'speer') F('pfeil', d.c, .2, { gr: 1.6 }); else if (['bogen', 'armbrust', 'blas'].includes(a)) F('pfeil', d.c, .16, { gr: a === 'blas' ? .5 : 1 });
  else if (S.sp.veh) { const gr = S.dmg > 25 || S.sp.size > 5; if (W.ep >= 7) F('strahl', '#4ff0d8', .16); else if (W.ep > 4) { F('kugel', '#ffe28a', .14, { dick: gr ? 2 : 1 }); blitz(gr ? .9 : .4); if (gr) addFx({ v: 'boom', x: x2, y: y2, r: .7, c: '#ff9a3c', life: .3 }); } else F(gr ? 'wurf' : 'pfeil', '#8a8a84', .25); }
  else F(S.f.has('fire') ? 'kugelzauber' : 'wurf', S.f.has('fire') ? '#ff7a2a' : '#8a6a4a', .18);
}
{ const a0 = attack; attack = function (c, o) { c.at = W.t; const d = c.it?.w && itemOf(c.it.w); a0(c, o); if (d && c.id === W.ctl && c.S.range) c.atk *= .8; }; }

/* ---------- Feste Geschütze ---------- */
// k: [Name, Zeiten, Reichweite, Schaden, Sekunden je Schuss, Art, Text, Preis]
const GESCH = {
  g_stein: ['Steinschleuder', [1, 2], 7, 14, 2.6, 'stein', 'Zwei Mann schleudern dicke Steine'], g_skorpion: ['Skorpion', [3, 4], 9, 20, 2, 'bolzen', 'Verschießt lange Bolzen auf einem Dreibein'],
  g_siphon: ['Feuersiphon', [3, 4], 4.2, 13, 1, 'feuer', 'Griechisches Feuer aus einem Bronzerohr'], g_orgel: ['Orgelgeschütz', [4, 5], 8, 18, 3, 'orgel', 'Neun Rohre feuern fast gleichzeitig'],
  g_gatling: ['Kurbelgeschütz', [5, 5], 9, 9, .5, 'mg', 'Drehende Läufe, angetrieben mit einer Kurbel'], g_mg: ['Maschinengewehrstellung', [5, 6], 10, 11, .4, 'mg', 'Festes Maschinengewehr hinter Sandsäcken'],
  g_flammen: ['Flammenstellung', [5, 6], 5, 17, .7, 'feuer', 'Fester Flammenwerfer mit großem Tank'], g_haubitze: ['Haubitze', [5, 6], 14, 40, 4.5, 'granate', 'Schießt in hohem Bogen sehr weit'],
  g_laser: ['Lasergeschütz', [7, 7], 12, 24, .8, 'laser', 'Dreht sich von selbst zum Ziel'], g_tesla: ['Teslaturm', [7, 7], 7, 26, 1.5, 'tesla', 'Der Blitz springt auf mehrere Gegner über'],
  g_drache: ['Drachenballiste', [8, 8], 12, 38, 2.4, 'bolzen', 'Holt sogar Drachen vom Himmel'], g_rune: ['Runenspeier', [8, 8], 6, 22, 1, 'feuer', 'Ein steinerner Drachenkopf speit Feuer'],
};
for (const k in GESCH) { const [n, e, , , , , d] = GESCH[k]; STADT[k] = S_(n, 'Militär', e, 22, 0, d, { ani: 1 }); BUILD_N[k] = n; BUILD_COST[k] = 22; BUILD_HP[k] = 260; SP_RAND.add(k); }
{ const sack = (R, E, D) => { for (const [x, y] of [[-13, 0], [-7, 0], [-1, 0], [5, 0], [-10, 4], [-4, 4], [2, 4]]) { E(x, y, 8, 5, '#a08a5a'); R(x + 2, y + 3, 4, 1, '#c8b480'); } };
  Object.assign(STADT_X, {
    g_stein: ({ R, L, E }) => { L(-10, 0, 0, 12, '#7a4e2e', 2); L(10, 0, 0, 12, '#7a4e2e', 2); R(-12, 0, 24, 3, '#8a5f38'); for (let i = 0; i < 4; i++) E(9 + i * 3, i % 2 * 3, 5, 5, '#9b978f'); },
    g_skorpion: ({ L, R }) => { L(-8, 0, 0, 10, '#7a4e2e', 2); L(8, 0, 0, 10, '#7a4e2e', 2); L(0, 0, 0, 10, '#5a3a24', 2); R(-3, 9, 6, 3, '#8a96a0'); R(10, 0, 9, 4, '#8a5f38'); R(11, 4, 7, 1, '#c8d0d4'); },
    g_siphon: ({ R, E }) => { E(-13, 0, 14, 15, '#c8703f'); E(-10, 6, 5, 6, '#e8a070'); R(-7, 14, 3, 4, '#8a4a2a'); R(-1, 0, 4, 11, '#8a5f38'); R(5, 0, 8, 6, '#7a4e2e'); }, g_orgel: ({ R, E }) => { E(-11, 0, 11, 11, '#7a4e2e'); E(-8, 3, 5, 5, '#c8b48a'); E(2, 0, 11, 11, '#7a4e2e'); E(5, 3, 5, 5, '#c8b48a'); R(-9, 8, 19, 3, '#5a3a24'); },
    g_gatling: ({ R, E }) => { E(-9, 0, 13, 13, '#7a4e2e'); E(-5, 4, 5, 5, '#c8b48a'); R(-14, 2, 9, 3, '#5a3a24'); R(-3, 11, 6, 3, '#d8a13c'); R(9, 0, 9, 5, '#5f6f44'); }, g_mg: ({ R, E, D, L }) => { L(-5, 6, 0, 12, '#5a6068', 2); L(5, 6, 0, 12, '#5a6068', 2); sack(R, E, D); R(12, 0, 8, 6, '#5f6f44'); R(13, 4, 6, 1, '#ffd24a'); },
    g_flammen: ({ R, E, D }) => { E(-16, 2, 9, 17, '#c4453a'); E(-9, 2, 9, 17, '#c4453a'); R(-14, 8, 3, 7, '#e88a7a'); R(-11, 18, 7, 2, '#8a969e'); R(-2, 4, 5, 8, '#5a6068'); sack(R, E, D); }, g_haubitze: ({ R, E, L }) => { L(-20, 1, -3, 7, '#4a5a3a', 3); E(-9, 0, 14, 14, '#3a3a40'); E(-6, 3, 8, 8, '#8a969e'); R(-4, 6, 11, 12, '#5f6f44'); for (let i = 0; i < 3; i++) R(12 + i * 4, 0, 3, 8, '#d8a13c'); },
    g_laser: ({ R, E }) => { R(-11, 0, 22, 4, '#5a6470'); R(-8, 4, 16, 6, '#dfe6ea'); R(-6, 6, 12, 1, '#4ff0d8'); R(-3, 10, 6, 5, '#8a969e'); }, g_tesla: ({ R, E }) => { R(-9, 0, 18, 5, '#5a6470'); R(-3, 5, 6, 24, '#8a969e'); for (let i = 0; i < 5; i++) R(-6 + i * .5, 8 + i * 4, 12 - i, 2, '#d8803a'); E(-7, 28, 14, 11, '#dfe6ea'); E(-4, 32, 5, 4, '#8af0ff'); },
    g_drache: ({ L, R, E }) => { R(-11, 0, 22, 4, '#6a5a78'); L(-8, 3, 0, 14, '#8a7a9a', 3); L(8, 3, 0, 14, '#8a7a9a', 3); E(-3, 12, 6, 6, '#ffd24a'); }, g_rune: ({ R, E, Tr }) => { R(-9, 0, 18, 9, '#6f6880'); R(-6, 9, 12, 7, '#8a829c'); R(-5, 3, 3, 4, '#ff7a2a'); R(2, 3, 3, 4, '#ff7a2a'); Tr(-9, 15, 6, 7, '#8a829c'); Tr(3, 15, 6, 7, '#8a829c'); },
  }); }
const GH = { g_stein: 12, g_skorpion: 12, g_siphon: 12, g_orgel: 13, g_gatling: 14, g_mg: 13, g_flammen: 12, g_haubitze: 15, g_laser: 17, g_tesla: 33, g_drache: 16, g_rune: 13 };
function maleGeschuetz(b, now) { // drehbares Rohr
  const z = cam.z, [cx, cy] = w2s(b.x + .5, b.y + 1), G = GESCH[b.kind], a = b.wd ?? (b.id % 2 ? .1 : 3.04), t = W.t - (b.at ?? -9), rk = t >= 0 && t < .3 ? (1 - t / .3) * 3 : 0, q = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect((x - rk) * z, y * z, w * z, h * z); }; if (b.kind === 'g_tesla') { if (t < .5 || Math.sin(now * 7 + b.id) > .8) { g.fillStyle = '#bff8ff'; for (let i = 0; i < 5; i++) { const w = i * 1.26 + now * 9; g.fillRect(cx + Math.cos(w) * 9 * z, cy - 33 * z + Math.sin(w) * 8 * z, 2 * z, 2 * z); } } return; }
  g.save(); g.translate(cx, cy - GH[b.kind] * z); if (Math.cos(a) < 0) { g.scale(-1, 1); g.rotate(Math.atan2(Math.sin(a), -Math.cos(a)) * .8); } else g.rotate(a * .8);
  const k = b.kind, O = '#241824'; if (k === 'g_mg') { q(-9, -3, 27, 6, O); q(-8, -2, 13, 4, '#4a5058'); q(5, -1, 12, 2, '#8a96a0'); q(5, -2, 8, 1, '#5a6068'); q(-3, 2, 4, 5, '#d8a13c'); q(-2, -8, 6, 6, '#5f6f44'); }
  else if (k === 'g_gatling') { q(-8, -4, 28, 8, O); q(-7, -3, 9, 6, '#d8a13c'); const s = t < .5 ? Math.floor(now * 24) % 2 : 0; for (let i = 0; i < 3; i++) q(2, -3 + i * 2 + s * .5, 17, 1.2, i % 2 ? '#8a96a0' : '#5a6068'); q(8, -3, 1.5, 6, '#d8a13c'); q(-5, -8, 3, 5, '#5a6068'); }
  else if (k === 'g_flammen' || k === 'g_siphon') { const c = k === 'g_siphon' ? '#d8a13c' : '#5a6068'; q(-6, -3, 23, 6, O); q(-5, -2, 16, 4, c); q(11, -3, 5, 6, dark(c, .3)); q(16, -1, 3, 3, Math.sin(now * 14) > 0 ? '#ff8a2a' : '#ffd24a'); }
  else if (k === 'g_haubitze') { q(-7, -4, 34, 8, O); q(-6, -3, 12, 6, '#5f6f44'); q(6, -2, 20, 4, '#4a5a3a'); q(23, -3, 3, 6, '#3a3a40'); } else if (k === 'g_laser') { q(-8, -5, 27, 10, O); q(-7, -4, 12, 8, '#dfe6ea'); q(5, -3, 13, 2, '#8a969e'); q(5, 1, 13, 2, '#8a969e'); q(-4, -1, 22, 2, '#4ff0d8'); }
  else if (k === 'g_orgel') { q(-6, -5, 24, 10, O); for (let i = 0; i < 4; i++) q(-5, -4 + i * 2.2, 22, 1.5, i % 2 ? '#8a7a5a' : '#c89a4a'); } else if (k === 'g_rune') { q(-6, -6, 21, 12, O); q(-5, -5, 13, 10, '#8a829c'); q(8, -4, 6, 3, '#6f6880'); q(8, 2, 6, 2, '#6f6880'); q(3, -3, 3, 2, '#ffe35a'); q(10, -1, 4, 2, '#ff7a2a'); }
  else if (k === 'g_stein') { q(-3, -16, 5, 21, O); q(-2, -15, 3, 19, '#a87a4c'); q(-5, -18, 9, 5, '#5a3a24'); q(-4, -19, 7, 5, '#9b978f'); } else { const c = k === 'g_drache' ? '#c8b0e8' : '#a87a4c'; q(-10, -2, 28, 4, O); q(-9, -1, 20, 2, c); for (let i = -9; i <= 9; i++) q(6 - i * i * .08, i, 2.4, 1.3, k === 'g_drache' ? '#ffd24a' : '#7a4e2e'); if (t > .8) { q(-4, -1, 22, 1.4, '#e8e0d0'); q(18, -1.8, 4, 3.4, '#b9c4ca'); } } g.restore(); }
{ const d0 = drawAnlagenAni; drawAnlagenAni = function (now, x0, y0, x1, y1) { d0(now, x0, y0, x1, y1); if (cam.z > .5) for (const b of geschL) if (b.prog >= 1 && b.x > x0 - 3 && b.x < x1 + 3 && b.y > y0 - 2 && b.y < y1 + 4 && W.blds.has(b.id)) maleGeschuetz(b, now); }; }
let geschL = [], geschT = 0, geschW = null;
const feindVon = (o, b) => !o.in && !o.unter && (hostile(o, b) || o.band > 0 && !(b.sid && W.blds.get(o.band)?.heim === b.sid) || o.st || o.S.sp.boss || o.S.f.has('rage') && !o.sid);
function geschFeuer(b, o, mann) { // ein Schuss; o ist ein Lebewesen oder nur ein Punkt
  const [, , R, dmg, , art] = GESCH[b.kind], x = b.x + .5, y = b.y + 1 - GH[b.kind] / T, a = Math.atan2(o.y - .3 - y, o.x - x); b.wd = a; b.at = W.t; const mx = x + Math.cos(a) * .95, my = y + Math.sin(a) * .8, q = { x, y, id: b.id, sid: b.sid, S: null }, D = dmg * (mann ? 1.5 : 1), hau = (e, d) => e.S && hurt(e, d, mann || null, `getötet von: ${GESCH[b.kind][0]}`), blitz = r => addFx({ v: 'muendung', x: mx, y: my, a, r, c: '#ffe28a', life: .1 });
  if (art === 'mg') { for (let i = 0; i < 4; i++) W.jobs.push({ t: i * .06, f: () => { addFx({ v: 'kugel', x: mx, y: my, x2: o.x + rnd(-.4, .4), y2: o.y - .3 + rnd(-.3, .3), c: '#ffe28a', life: .11 }); addFx({ v: 'muendung', x: mx, y: my, a, r: .45, c: '#ffe28a', life: .06 }); addFx({ v: 'huelse', x, y, r: .5, c: '#d8a13c', life: .4, sd: ri(99) }); } }); hau(o, D); near(o.x, o.y, .9, e => { if (e !== o && feindVon(e, b)) hau(e, D * .5); }); }
  else if (art === 'feuer') { feuerKegel({ id: mann?.id, sid: b.sid }, mx, my, o.x, o.y, R + .6, D * 1.4); hau(o, D * .6); } else if (art === 'laser') { addFx({ v: 'strahl', x: mx, y: my, x2: o.x, y2: o.y - .3, c: '#4ff0d8', life: .2 }); addFx({ v: 'funken', x: o.x, y: o.y - .3, r: .6, c: '#4ff0d8', life: .3 }); hau(o, D); }
  else if (art === 'tesla') { let v = { x, y: b.y - 1 }, n = 0; const da = new Set(); let e = o; while (e && n++ < 4) { addFx({ v: 'zucken', x: v.x, y: v.y, x2: e.x, y2: e.y - .3, c: '#8af0ff', life: .28 }); hau(e, D / n); if (e.S) e.slow = 2; da.add(e); v = { x: e.x, y: e.y - .3 }; e = nearest(e.x, e.y, 3.5, k => !da.has(k) && feindVon(k, b)); } }
  else if (art === 'granate' || art === 'stein') { const fl = .5 + Math.hypot(o.x - x, o.y - y) * .05; blitz(art === 'stein' ? .01 : 1); addFx({ v: 'wurf', x: mx, y: my, x2: o.x, y2: o.y, c: art === 'stein' ? '#9b978f' : '#4a4a40', life: fl, hoch: 3, gr: 1.6 }); W.jobs.push({ t: fl, f: () => art === 'stein' ? (addFx({ v: 'smoke', x: o.x, y: o.y, r: .9, c: '#b8a890', life: .5 }), near(o.x, o.y, 1, e => { if (feindVon(e, b)) hau(e, D); })) : sprengung(mann || q, o.x, o.y, 2.3, D * 1.6) }); }
  else if (art === 'orgel') { for (let i = 0; i < 7; i++) W.jobs.push({ t: i * .05, f: () => { addFx({ v: 'kugel', x: mx, y: my, x2: o.x + rnd(-1.2, 1.2), y2: o.y - .2 + rnd(-.8, .8), c: '#ffd89a', life: .14 }); } }); blitz(.9); addFx({ v: 'smoke', x: mx, y: my, r: 1.2, c: '#d8d4cc', life: 1 }); near(o.x, o.y, 1.5, e => { if (feindVon(e, b)) hau(e, D); }); }
  else { addFx({ v: 'pfeil', x: mx, y: my, x2: o.x, y2: o.y - .3, c: b.kind === 'g_drache' ? '#d8b0ff' : '#c8d0d4', life: .22, gr: 2.4 }); hau(o, D * (o.S?.fly ? 1.8 : 1)); }
}
function updGeschuetze(dt) {
  if ((geschT -= dt) <= 0 || geschW !== W) { geschT = 2; geschW = W; geschL = []; for (const b of W.blds.values()) if (GESCH[b.kind]) geschL.push(b); }
  for (const b of geschL) { if (b.prog < 1 || b.bes === 0 || !W.blds.has(b.id) || (b.gt = (b.gt || rnd(1)) - dt) > 0) continue; const G = GESCH[b.kind], e = nearest(b.x + .5, b.y + .5, G[2], o => feindVon(o, b) && (o.S.sp.size > 1 || o.S.sp.civ)); if (!e) { b.gt = .6; continue; } b.gt = G[4] * rnd(.9, 1.2); geschFeuer(b, e); }
}
{ const s0x = simStep; simStep = function (dt) { s0x(dt); updGeschuetze(dt); }; }
/* Selbst bedienen: neben das Geschütz stellen und angreifen */
let geschHin = 0;
{ const c0 = controlled; controlled = function (c, dt) { if (!c.S.sp.veh && c.S.sp.civ) { let b = null; for (const k of geschL) if (k.prog >= 1 && k.kind[1] === '_' && Math.hypot(k.x + .5 - c.x, k.y + .8 - c.y) < 1.7 && W.blds.has(k.id)) { b = k; break; } if (b) { const G = GESCH[b.kind]; if (geschHin !== b.id) { geschHin = b.id; toast(`${G[0]}: Mit „Geschütz“ besetzt du es.`); } b.gt = Math.max(b.gt || 0, .5); if (CTL.hit) { CTL.hit = 0; if ((b.mt || 0) <= W.t) { b.mt = W.t + G[4] * .55; const L = Math.hypot(CTL.x, CTL.y), wx = L > .2 ? CTL.x / L : c.dir, wy = L > .2 ? CTL.y / L : 0; const e = nearest(b.x + .5, b.y + .5, G[2] + 1.5, o => o !== c && !(c.sid && o.sid === c.sid) && o.lead !== c.id && feindVon(o, b)) || nearest(b.x + .5 + wx * 4, b.y + .5 + wy * 4, 3.5, o => o !== c && !(c.sid && o.sid === c.sid) && o.lead !== c.id); c.at = W.t; geschFeuer(b, e || { x: b.x + .5 + wx * G[2] * .8, y: b.y + .5 + wy * G[2] * .8 }, c); } } } else geschHin = 0; } return c0(c, dt); }; }
/* Orte stellen Geschütze am Rand auf, an Fronten entstehen Stellungen */
const geschArten = (ep, ww) => Object.keys(GESCH).filter(k => k[1] === '_' && ep >= GESCH[k][1][0] && ep <= GESCH[k][1][1] && !(k === 'g_gatling' && ww) && !(k === 'g_mg' && ep === 5 && !ww && W.ww === 0 && Math.random() < .5));
function geschBauen(t) { const war = W.towns.some(o => atWar(t, o)), da = townBlds(t).filter(b => GESCH[b.kind] && b.kind[1] === '_').length, max = Math.floor(t.pop / 28) + (war ? 2 : 0) + (realm(t.rid)?.cap === t.id ? 1 : 0); if (da >= Math.min(6, max)) return; const F = W.towns.filter(o => o.rid !== t.rid).sort(byDist(t.x, t.y))[0], a0 = F ? Math.atan2(F.y - t.y, F.x - t.x) : rnd(6.283), R = townRadius(t, townBlds(t)) + 1; for (let k = 0; k < 24; k++) { const a = a0 + rnd(-1, 1) * (.5 + k * .1), d = R * rnd(.75, 1.15), x = Math.round(t.x + Math.cos(a) * d), y = Math.round(t.y + Math.sin(a) * d * .85); if (!inb(x - 2, y - 2) || !inb(x + 2, y + 2)) continue; const i = idx(x, y); if (!buildable(i) || W.bAt[i] || W.ext[i] || W.over[i] === OV.road || W.over[i] === OV.path || W.over[i] === OV.farm) continue; const b = placeBuilding(pick(geschArten(t.ep, W.ww)), x, y, t, .1); if (b?.id) { t.wood -= 14; b.wd = a; geschT = 0; return b; } } }
{ const u0 = updAnlagen; updAnlagen = function () { u0(); for (const t of W.towns) { if (t.ep < 1 || t.pop < 18 || t.wood < 30 || t.siege || W.land) continue; if (Math.random() < .02) geschBauen(t); }
  for (const f of W.fronts || []) { if (W.ww > 2 || Math.random() > .12) continue; const s = Math.random() < .5 ? -1 : 1, t = town(s < 0 ? f.a : f.b), L = s < 0 ? f.A : f.B; if (!t || !L?.length) continue; const nah = geschL.filter(b => b.front === f.id && b.sid === t.id && W.blds.has(b.id)); if (nah.length >= 3) continue; const i = pick(L), x = Math.round(i % W.w + f.ux * s * 1.8), y = Math.round((i / W.w | 0) + f.uy * s * 1.8); if (!inb(x - 1, y - 1) || !inb(x + 1, y + 1) || !buildable(idx(x, y)) || W.bAt[idx(x, y)] || W.ext[idx(x, y)] || nah.some(b => Math.hypot(b.x - x, b.y - y) < 4)) continue; const b = placeBuilding(Math.random() < .75 ? 'g_mg' : 'g_flammen', x, y, t, 1, 5); if (b?.id) { b.front = f.id; b.wd = Math.atan2(-f.uy * s, -f.ux * s); geschT = 0; } }
  if (Math.random() < .08) for (const b of geschL) if (b.kind[1] === '_' && W.blds.has(b.id)) { const t = town(b.sid), ep = t ? t.ep : W.ep, e = GESCH[b.kind][1]; if (b.front && !(W.fronts || []).some(f => f.id === b.front) && Math.random() < .3 || t && !b.gid && (ep < e[0] || ep > e[1]) && Math.random() < .3) { razeStill(b); geschT = 0; } } }; }
function razeStill(b) { addFx({ v: 'puff', x: b.x + .5, y: b.y + .5, r: 1, c: '#b8a890' }); weg(b); bigDirty(b.x, b.y); }

/* ---------- Geschosse und Mündungsfeuer zeichnen ---------- */
{ const f0 = drawFx; drawFx = function (f, z) {
  const V = FXW[f.v]; if (!V) return f0(f, z); const p = 1 - f.life / f.t0, [sx, sy] = w2s(f.x, f.y); if (f.x2 !== undefined) { const [X, Y] = w2s(f.x2, f.y2); V(f, p, sx, sy, X, Y, cam.z, z); } else V(f, p, sx, sy, 0, 0, cam.z, z); g.globalAlpha = 1; }; }
const FXW = {
  kugel(f, p, x, y, X, Y, k) { const q = Math.max(0, p - .28), A = x + (X - x) * q, B = y + (Y - y) * q, C = x + (X - x) * p, D = y + (Y - y) * p, w = Math.max(1, k * (f.dick || 1)); g.strokeStyle = f.c; g.lineWidth = w; g.beginPath(); g.moveTo(A, B); g.lineTo(C, D); g.stroke(); g.fillStyle = '#fff'; g.fillRect(C - w, D - w, w * 2, w * 2); },
  pfeil(f, p, x, y, X, Y, k) { const s = (f.gr || 1) * k, a = Math.atan2(Y - y - Math.cos(p * 3.14) * 10 * k, X - x), C = x + (X - x) * p, D = y + (Y - y) * p - Math.sin(p * 3.14) * 5 * k; g.save(); g.translate(C, D); g.rotate(a); g.fillStyle = '#5a3a24'; const u = k * Math.min(s / k, 1.2); g.fillRect(-7 * s, -.6 * u, 9 * s, 1.4 * u); g.fillStyle = f.c; g.fillRect(2 * s, -1.4 * u, 3 * u, 3 * u); g.fillStyle = '#f4ecd8'; g.fillRect(-8 * s, -1.4 * u, 2 * u, 3 * u); g.restore(); },
  wurf(f, p, x, y, X, Y, k) { const s = Math.max(2, 3.2 * k * (f.gr || 1)), C = x + (X - x) * p, D = y + (Y - y) * p, h = Math.sin(p * 3.14) * (f.hoch || .9) * T * k; g.fillStyle = 'rgba(20,10,20,.25)'; g.fillRect(C - s / 2, D + s * .4, s, s * .4); g.fillStyle = '#241824'; g.fillRect(C - s / 2 - 1, D - h - s / 2 - 1, s + 2, s + 2); g.fillStyle = f.c; g.fillRect(C - s / 2, D - h - s / 2, s, s); g.fillStyle = lite(f.c, .35); g.fillRect(C - s / 2, D - h - s / 2, s / 2, s / 2); },
  raketchen(f, p, x, y, X, Y, k) { const a = Math.atan2(Y - y, X - x); for (let i = 6; i > 0; i--) { const q = p - i * .05; if (q < 0) continue; g.globalAlpha = .7 - i * .1; g.fillStyle = i < 3 ? '#ffb03a' : '#d8d0c8'; const w = (1.5 + i * .6) * k; g.fillRect(x + (X - x) * q - w / 2, y + (Y - y) * q - w / 2, w, w); } g.globalAlpha = 1; g.save(); g.translate(x + (X - x) * p, y + (Y - y) * p); g.rotate(a); g.fillStyle = '#241824'; g.fillRect(-4 * k, -2 * k, 9 * k, 4 * k); g.fillStyle = f.c; g.fillRect(-3 * k, -1 * k, 7 * k, 2 * k); g.restore(); },
  strahl(f, p, x, y, X, Y, k) { g.lineCap = 'round'; g.globalAlpha = (1 - p) * .5; g.strokeStyle = f.c; g.lineWidth = 5 * k; g.beginPath(); g.moveTo(x, y); g.lineTo(X, Y); g.stroke(); g.globalAlpha = 1 - p * .6; g.strokeStyle = '#fff'; g.lineWidth = Math.max(1, 1.6 * k); g.stroke(); g.lineCap = 'butt'; },
  zucken(f, p, x, y, X, Y, k) { for (const [c, w] of [[f.c, 3.4], ['#fff', 1.3]]) { g.globalAlpha = 1 - p; g.strokeStyle = c; g.lineWidth = Math.max(1, w * k); g.beginPath(); g.moveTo(x, y); for (let i = 1; i < 8; i++) { const q = i / 8; g.lineTo(x + (X - x) * q + (hash(i, frameN >> 2) - .5) * 14 * k, y + (Y - y) * q + (hash(i, (frameN >> 2) + 50) - .5) * 14 * k); } g.lineTo(X, Y); g.stroke(); } },
  kugelzauber(f, p, x, y, X, Y, k) { for (let i = 7; i >= 0; i--) { const q = Math.max(0, p - i * .045), w = (6 - i * .6) * k; g.globalAlpha = 1 - i * .12; g.fillStyle = i ? f.c : '#fff'; g.fillRect(x + (X - x) * q - w / 2 + Math.sin(q * 20 + i) * 2 * k, y + (Y - y) * q - w / 2, w, w); } },
  funken(f, p, x, y, X, Y, k, z) { const r = f.r * z * (.3 + p); g.globalAlpha = 1 - p; for (let i = 0; i < 10; i++) { const a = i * .628 + f.x; g.fillStyle = i % 2 ? f.c : '#fff'; const s = 2.2 * k * (1 - p * .5); g.fillRect(x + Math.cos(a) * r * (.6 + hash(i, 3) * .6), y + Math.sin(a) * r * (.6 + hash(i, 4) * .6), s, s); } },
  muendung(f, p, x, y, X, Y, k, z) { const r = f.r * z; g.save(); g.translate(x, y); g.rotate(f.a || 0); g.fillStyle = '#ff9a3c'; g.fillRect(0, -r * .3, r * 1.1, r * .6); g.fillStyle = '#ffe28a'; g.fillRect(0, -r * .5, r * .5, r); g.fillStyle = '#fff'; g.fillRect(0, -r * .16, r * .8, r * .32); g.restore(); },
  huelse(f, p, x, y, X, Y, k) { g.fillStyle = f.c; const q = hash(f.sd, 1) - .5; g.fillRect(x + q * 26 * k * p, y - Math.sin(p * 3.6) * 12 * k + p * 9 * k, 2.4 * k, 1.4 * k); },
  kegel(f, p, x, y, X, Y, k, z) { const R = f.r * z, a = f.a, blau = f.c !== '#ff8a2a'; for (let i = 0; i < 44; i++) { const q = (hash(i, f.sd) + p * 1.5) % 1, d = q * R * Math.min(1, p * 3.2), w = a + (hash(i, f.sd + 1) - .5) * (.35 + q * .75), s = (2 + q * 7) * k * (1 - p * .4); g.globalAlpha = Math.max(0, (1 - q * .75) * (1 - p * .7)); g.fillStyle = q < .25 ? '#fffbe0' : blau ? q < .6 ? f.c : lite(f.c, .35) : q < .5 ? '#ffd24a' : q < .78 ? '#ff8a2a' : q < .93 ? '#c4401f' : '#5a4a4a'; g.fillRect(x + Math.cos(w) * d - s / 2, y + Math.sin(w) * d - s / 2 - q * q * 6 * k, s, s); } },
};
