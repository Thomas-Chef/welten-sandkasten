// Echte Länder: heutige Staaten und die Staaten von 1914 und 1939. Nur Länder im Blickfeld haben lebende Bewohner,
// alle anderen werden als Zahlen weitergerechnet. Grenzen gerastert und an vielen Stellen vereinfacht.
const LSET = {
  heute: { n: 'Heutige Länder', j: 0, d: '197 Staaten und die Westsahara' },
  ww1: { n: 'Länder von 1914', j: 1914.6, ende: 1918.9, d: 'Kaiserreiche und Kolonien am Beginn des Ersten Weltkriegs' },
  ww2: { n: 'Länder von 1939', j: 1939.7, ende: 1945.6, d: 'Staaten und Kolonien am Beginn des Zweiten Weltkriegs' },
  kalt: { n: 'Länder von 1962', j: 1962.75, d: 'Zwei Blöcke, viele blockfreie Staaten und die Welt kurz vor der Kubakrise' },
};
const JAHR = 50; // Sekunden für ein Kriegsjahr
const LAND_H = LAND_ROH.split('\n').map(l => { const [iso, n, hs, lo, la, mio] = l.split('|'); return { iso, n, hs, lo: +lo, la: +la, mio: +mio }; });
/* ---------- Geschichte ---------- */
// Kürzel|Name|Hauptstadt|Länge|Breite|Millionen; dahinter ganze heutige Länder, die dazugehörten
const HIST = {
  ww1: { L: `DE|Deutsches Reich|Berlin|13.4|52.5|67|276 516 834 646 108 768 120 882 583 585 584 520
OU|Österreich-Ungarn|Wien|16.4|48.2|52|040 348 203 703 705 191 070
RU|Russisches Reich|Sankt Petersburg|30.3|59.93|167|643 246 233 428 440 112 804 616 498 268 051 031 398 860 795 417 762
OS|Osmanisches Reich|Konstantinopel|28.97|41.01|21|792 760 422 376 275 400 368
UK|Britisches Weltreich|London|-0.13|51.5|46|826 372 356 586 050 104 144 458 702 096 462 818 729 728 800 404 566 288 694 270 894 716 454 072 426 748 328 084 388 044 780 052 028 212 308 659 662 670 690 480 196 470 242 090 634 048 784 414 776 548 296 798 887
FR|Frankreich|Paris|2.35|48.85|40|250 012 788 504 686 466 478 562 854 384 324 204 266 178 140 148 450 174 262 704 418 116
IT|Italien|Rom|12.5|41.9|36|380 434 232 706
BE|Belgien|Brüssel|4.35|50.85|7.6|056 180
NL|Niederlande|Amsterdam|4.9|52.37|6.3|528 360 740
PT|Portugal|Lissabon|-9.14|38.72|6|620 024 508 624 132 678 626
ES|Spanien|Madrid|-3.7|40.42|20|724 226 732
DK|Dänemark|Kopenhagen|12.57|55.68|2.9|208 352
RS|Serbien|Belgrad|20.46|44.8|4.5|688 999 807
JP|Japan|Tokio|139.7|35.68|53|392 408 410 158
US|Vereinigte Staaten|Washington|-77.04|38.9|99|840 608
AU|Australien|Melbourne|144.96|-37.81|5|036 598
CN|China|Peking|116.4|39.9|430|156
ZA|Südafrikanische Union|Pretoria|28.19|-25.75|6|710
IR|Persien|Teheran|51.39|35.69|10|364
TH|Siam|Bangkok|100.5|13.75|8.5|764
ET|Abessinien|Addis Abeba|38.75|9.03|9|231
ND|Emirat Nadschd|Riad|46.72|24.69|2|682`,
    P: [['DE', '250', 5.9, 49.6, 6.1, 49, 6.8, 48.6, 7.1, 48.3, 6.9, 47.8, 7, 47.45, 7.7, 47.4, 8.6, 49, 6.4, 49.8], ['DE', '616', 14, 55, 23, 55, 22.9, 54.3, 22.6, 53.8, 21.6, 53.5, 20.8, 53.35, 19.8, 53.15, 19.2, 52.95, 18.7, 52.9, 18.2, 52.4, 17.85, 52.1, 18.05, 51.7, 18.4, 51.2, 18.9, 50.8, 19.15, 50.25, 18.9, 49.95, 18, 49.9, 14, 49.9], ['DE', '643', 19, 54.2, 23, 54.2, 23, 55.4, 19, 55.4], ['DE', '440', 20.8, 55.8, 21.4, 55.75, 22.6, 55.1, 22.7, 54.9, 20.8, 55.1],
      ['OU', '616', 18.4, 50, 19.2, 50.2, 19.9, 50.15, 20.6, 50.3, 21.3, 50.55, 21.9, 50.65, 22.6, 50.55, 24.4, 50.5, 24.4, 48, 18.4, 49], ['OU', '804', 22, 50.6, 24.4, 50.6, 25.2, 50.1, 26.1, 49.9, 26.25, 49, 26.3, 48.5, 26.6, 48.25, 25.5, 47.6, 22, 47.6], ['OU', '642', 20, 46.3, 22, 48.4, 25, 48.3, 26.4, 48.2, 26, 47.4, 25.9, 47, 26.3, 46.2, 26.2, 45.7, 25.6, 45.4, 24.6, 45.5, 23.4, 45.35, 22.7, 45.2, 22.5, 44.65, 21.3, 44.7, 20, 46], ['OU', '688', 18.6, 46.4, 20.4, 46.4, 21.7, 45.3, 21.4, 44.85, 20.5, 44.84, 19.7, 44.8, 18.6, 44.9], ['OU', '380', 10.4, 46.9, 12.5, 47.2, 12.4, 46.65, 11.9, 46.4, 11.7, 46, 11, 45.75, 10.5, 45.85], ['OU', '380', 13.4, 46.1, 13.8, 46.7, 14.1, 45.4, 13.4, 45.6],
      ['RU', '792', 42, 41.7, 43.8, 41.3, 45, 39.7, 43, 39.9, 42.2, 40.5], ['100', '300', 24.6, 41.8, 26.6, 41.8, 26.2, 40.7, 24.6, 40.8], ['642', '100', 27, 44.3, 28.8, 43.9, 28.7, 43.4, 27, 43.8], ['OS', '682', 34, 29.6, 37, 31.6, 39, 28, 41.5, 23, 43, 19, 44, 17, 42.4, 16, 38, 20], ['OS', '887', 42, 18, 45.2, 17.4, 45.3, 14, 44.3, 13.3, 43.2, 12.6, 42, 14], ['ES', '504', -6.3, 36, -2.5, 36, -2.5, 34.9, -6.3, 34.95], ['DE', '598', 140.9, -2, 140.9, -5.3, 144, -5.8, 147.8, -8, 156, -7, 157, -1], ['UK', '706', 42, 12, 49, 12, 49, 8, 44, 8, 42.7, 10]] },
  ww2: { L: `DE|Deutsches Reich|Berlin|13.4|52.5|80|276 040 203
PL|Polen|Warschau|21|52.23|35|616
SU|Sowjetunion|Moskau|37.62|55.75|170|643 112 804 268 051 031 398 860 795 417 762
YU|Jugoslawien|Belgrad|20.46|44.8|15.7|705 191 070 688 999 499 807
UK|Britisches Weltreich|London|-0.13|51.5|47.5|826 356 586 050 104 144 458 702 096 462 729 728 800 404 834 566 288 694 270 894 716 454 072 426 748 328 084 388 044 780 052 028 212 308 659 662 670 690 480 196 470 242 090 634 048 784 414 776 548 296 798 376 275 400
FR|Frankreich|Paris|2.35|48.85|41.5|250 012 788 504 686 466 478 562 854 384 324 204 266 178 140 148 450 174 262 704 418 116 760 422 768 120
IT|Italien|Rom|12.5|41.9|44|380 008 434 231 232 706
BE|Belgien|Brüssel|4.35|50.85|8.4|056 180 646 108
NL|Niederlande|Amsterdam|4.9|52.37|8.8|528 360 740
PT|Portugal|Lissabon|-9.14|38.72|7.7|620 024 508 624 132 678 626
ES|Spanien|Madrid|-3.7|40.42|26|724 226 732
DK|Dänemark|Kopenhagen|12.57|55.68|3.8|208 352
JP|Japan|Tokio|139.7|35.68|72|392 408 410 158 583 585 584
MK|Mandschukuo|Hsinking|125.32|43.9|39|
CN|China|Chongqing|106.55|29.56|517|156
US|Vereinigte Staaten|Washington|-77.04|38.9|131|840 608
AU|Australien|Canberra|149.13|-35.28|7|036 598 520
NZ|Neuseeland|Wellington|174.78|-41.29|1.6|554 882
ZA|Südafrikanische Union|Pretoria|28.19|-25.75|10|710 516`,
    P: [['DE', '616', 14, 55, 17.9, 55, 17.6, 54, 17, 53.5, 16.6, 53.2, 15.9, 52.8, 15.7, 52.2, 16.2, 51.8, 17, 51.6, 17.9, 51.3, 18.6, 50.9, 18.8, 50.3, 18.5, 49.9, 14, 49.9], ['DE', '616', 19.3, 54.4, 19.6, 53.7, 20.2, 53.4, 21.5, 53.5, 22.5, 53.9, 22.9, 54.4, 19.5, 54.6], ['DE', '643', 19, 54.2, 23, 54.2, 23, 55.4, 19, 55.4], ['DE', '440', 20.8, 55.8, 21.4, 55.75, 22.6, 55.1, 22.7, 54.9, 20.8, 55.1],
      ['PL', '112', 23, 56, 27.5, 55.9, 27.3, 54.6, 26.7, 53.7, 27.2, 52.6, 27.6, 51.4, 23, 51.4], ['PL', '804', 23, 52, 27.3, 51.8, 26.6, 50.6, 26.2, 49.8, 26.2, 48.6, 25, 48.3, 24.3, 48.3, 22.4, 49.1], ['PL', '440', 24.2, 53.9, 24.9, 54.9, 25.7, 55.3, 26.9, 55.4, 26, 53.9], ['348', '804', 21.9, 48.6, 22.7, 49.1, 24.6, 48.3, 24.6, 47.8, 21.9, 48], ['642', '804', 24.7, 47.6, 26.7, 47.7, 26.6, 48.5, 25, 48.25], ['642', '804', 28.1, 45.2, 30.3, 45.7, 30.3, 46.5, 28.9, 46.4], ['642', '498', 26, 45, 31, 45, 31, 49, 26, 49], ['642', '100', 27, 44.3, 28.8, 43.9, 28.7, 43.4, 27, 43.8],
      ['348', '703', 17.6, 47.7, 22.3, 48.5, 22.2, 48.7, 20.5, 48.5, 18.7, 48.2, 17.8, 48.1], ['IT', '705', 13.3, 46, 14.2, 46, 14.4, 45.4, 13.3, 45.4], ['IT', '191', 13.4, 45.6, 14.4, 45.6, 14.4, 44.7, 13.4, 44.7], ['MK', '156', 116, 50, 119.5, 53.6, 126, 53.6, 135.4, 48.5, 131, 42.4, 128, 41.4, 124, 39.8, 119.8, 39.9, 118, 41.5, 116, 43.5, 115.5, 47.8], ['246', '643', 28, 60.4, 30, 60.1, 30.3, 61, 31.5, 61.8, 31.5, 62.7, 29, 61.6], ['UK', '887', 45.3, 17.4, 53.2, 19, 53.2, 14, 45, 12.5, 43.4, 12.6, 44.3, 13.4, 45.3, 14]] },
};
// Kriegseintritte: Jahr, Lager, Land, Art (1 wird angegriffen, 2 scheidet aus)
const EINTRITT = {
  ww1: [[1914, 1, 'FR'], [1914, 1, 'UK'], [1914, 1, 'RU'], [1914, 1, 'RS'], [1914, 1, 'BE'], [1914, 1, '499'], [1914, 1, '124'], [1914, 1, 'AU'], [1914, 1, '554'], [1914, 1, 'ZA'], [1914, 1, 'JP'], [1914, 2, 'DE'], [1914, 2, 'OU'], [1914.9, 2, 'OS'], [1915.4, 1, 'IT'], [1915.8, 2, '100'], [1916.2, 1, 'PT'], [1916.7, 1, '642'], [1917.3, 1, 'US'], [1917.5, 1, '300'], [1917.6, 1, 'TH'], [1917.65, 1, 'CN'], [1917.85, 1, '076'], [1918.2, 1, 'RU', 2]],
  ww2: [[1939, 1, 'PL'], [1939, 1, 'UK'], [1939, 1, 'FR'], [1939, 1, 'AU'], [1939, 1, 'NZ'], [1939, 1, '124'], [1939, 1, 'ZA'], [1939, 2, 'DE'], [1939, 2, '703'], [1940.3, 1, 'DK', 1], [1940.3, 1, '578', 1], [1940.4, 1, 'BE', 1], [1940.4, 1, 'NL', 1], [1940.4, 1, '442', 1], [1940.45, 2, 'IT'], [1940.85, 1, '300', 1], [1940.9, 2, '348'], [1940.9, 2, '642'], [1941.2, 2, '100'], [1941.3, 1, 'YU', 1], [1941.5, 1, 'SU', 1], [1941.5, 2, '246'], [1941.95, 2, 'JP'], [1941.95, 2, 'MK'], [1941.95, 1, 'US', 1], [1941.95, 1, 'CN'], [1942.4, 1, '484'], [1942.65, 1, '076'], [1943.7, 2, 'IT', 2], [1944.7, 2, '246', 2], [1944.65, 2, '642', 2], [1944.7, 2, '100', 2]],
};
const STARK = { DE: 13, FR: 8, UK: 9, RU: 9, SU: 12, OU: 6, OS: 4, IT: 4.5, US: 14, JP: 8, PL: 3, CN: 4 }, LAGER = { ww1: { 1: 'Entente', 2: 'Mittelmächte' }, ww2: { 1: 'Alliierte', 2: 'Achsenmächte' } };

/* ---------- Karte ---------- */
let landBits = null; const landBild = () => { if (landBits) return landBits; const L = LAND_BILD, b = atob(L.d), o = new Uint8Array(L.w * L.h); for (let i = 0, p = 0; i < b.length;) { const v = b.charCodeAt(i++); let n = 0, s = 0, c; do { c = b.charCodeAt(i++); n |= (c & 127) << s; s += 7; } while (c & 128); if (v) o.fill(v, p, p + n); p += n; } return landBits = o; };
const landC = {}; function landSatz(set) { // Länderliste und Zuordnung heutiger Länder zu denen von damals
  if (landC[set]) return landC[set]; if (set === 'heute') return landC[set] = { L: LAND_H, map: LAND_H.map((_, i) => [i + 1, null]) };
  const H = HIST[set], L = [], zu = {}, at = {}; for (const l of H.L.split('\n')) { const [k, n, hs, lo, la, mio, src] = l.split('|'); L.push({ iso: k, n, hs, lo: +lo, la: +la, mio: +mio }); at[k] = L.length; for (const s of src.split(' ')) if (s) zu[s] = L.length; }
  for (const c of LAND_H) if (!zu[c.iso] && set === 'ww1' && c.iso === '512' || !zu[c.iso]) { L.push({ ...c, mio: Math.max(.01, +(c.mio * (set === 'kalt' ? .42 : .28)).toFixed(2)) }); zu[c.iso] = at[c.iso] = L.length; }
  const pol = {}; for (const [z, src, ...p] of H.P) (pol[src] ||= []).push([at[z] || zu[z], p]); return landC[set] = { L, map: LAND_H.map(c => [zu[c.iso], pol[c.iso] || null]) };
}
function landAm(set, lo, la) { const B = LAND_BILD, x = Math.floor((((lo - B.lo) % 360 + 360) % 360) / B.r), y = Math.floor((B.la - la) / B.r); if (y < 0 || y >= B.h) return 0; const v = landBild()[y * B.w + x]; if (!v) return 0; const [z, P] = landSatz(set).map[v - 1]; if (P) { const l = lo > 180 ? lo - 360 : lo; for (const [q, p] of P) if (inPoly(p, l, la)) return q; } return z; }
const geoXY = (k, lo, la, w, h) => { const b = GEO[k].b; if (lo < b[0]) lo += 360; if (lo > b[1]) lo -= 360; const u = (lo - b[0]) / (b[1] - b[0]), v = GEO[k].p === 'merc' ? (merc(clamp(la, -84, 84)) - merc(b[2])) / (merc(b[3]) - merc(b[2])) : (la - b[2]) / (b[3] - b[2]); return [u * w, v * h]; };
const landGeht = k => GEO[k] && GEO[k].p !== 'pol';
function landGitter(o) { // Welchem Land gehört welches Feld? Mehrheit aus neun Proben, kleine Staaten bekommen immer ein Feld
  const { w, h } = o, G = new Uint8Array(w * h), L = landSatz(o.land).L, cnt = new Uint16Array(256); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const z = []; let n = 0; for (let k = 0; k < 9; k++) { const [lo, la] = geoLL(o.shape, (x + (k % 3 + .5) / 3) / w, (y + ((k / 3 | 0) + .5) / 3) / h), v = landAm(o.land, lo, la); if (v) { n++; cnt[v]++; z.push(v); } } if (n > 3) { let b = 0; for (const v of z) if (cnt[v] > (cnt[b] || 0) || !b) b = v; G[y * w + x] = b; } for (const v of z) cnt[v] = 0; }
  const hat = new Uint32Array(256); for (const v of G) hat[v]++; const fest = new Set(); L.forEach((c, i) => { const [x, y] = geoXY(o.shape, c.lo, c.la, w, h).map(Math.floor); if (x < 1 || y < 1 || x >= w - 1 || y >= h - 1 || hat[i + 1] > 2) return; const mini = hat[i + 1] === 0; for (const [dx, dy] of mini ? [[0, 0], [1, 0], [0, 1], [1, 1]] : [[0, 0]]) { const j = (y + dy) * w + x + dx; if (fest.has(j) || dx + dy && G[j] && hat[G[j]] < 12) continue; if (dx + dy && G[j]) continue; G[j] = i + 1; fest.add(j); } }); return G;
}
const LC = i => W.land?.c[i - 1], ISO = k => W.land.c.findIndex(c => c.iso === k) + 1, chef = i => { const c = LC(i); return c?.fall || i; };
function landStart(o) { // nach dem Erschaffen: Länder anlegen
  const S = landSatz(o.land), G = W.lg, hat = new Map(); for (let i = 0; i < W.n; i++) if (G[i]) { const e = hat.get(G[i]) || [0, 0, 0]; e[0]++; e[1] += i % W.w; e[2] += i / W.w | 0; hat.set(G[i], e); } W.lo = G.slice();
  W.land = { v: 2, set: o.land, jt: 0, kr: [], ein: 0, c: S.L.map((c, i) => { const e = hat.get(i + 1), [X, Y] = geoXY(o.shape, c.lo, c.la, W.w, W.h); let b = null, bd = 1e9; if (e) for (let q = 0; q < W.n; q++) if (G[q] === i + 1) { const x = q % W.w, y = q / W.w | 0, d = Math.hypot(x + .5 - X, y + .5 - Y) + (buildable(q) ? 0 : 3) + (x < 2 || y < 2 || x > W.w - 3 || y > W.h - 3 ? 20 : 0); if (d < bd) bd = d, b = [x, y]; } const h1 = hash(i, 7), da = b && bd < 14; return { i: i + 1, iso: c.iso, n: c.n, hs: c.hs, mio: c.mio, x: b ? b[0] : -1, y: b ? b[1] : -1, mx: e ? e[1] / e[0] : 0, my: e ? e[2] / e[0] : 0, f: e ? e[0] : 0, da: da ? 1 : 0, col: landFarbe(i, h1), bl: 0, fall: 0, sl: null, wach: 0 }; }) };
  // Hauptstädte dürfen nicht auf demselben Feld liegen
  const used = new Set(); for (const c of W.land.c) if (c.da) { if (used.has(c.y * W.w + c.x)) for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [-1, -1], [2, 0], [0, 2]]) { const j = (c.y + dy) * W.w + c.x + dx; if (W.H[j] >= SHORE && !used.has(j)) { c.x += dx; c.y += dy; break; } } used.add(c.y * W.w + c.x); }
  const berlin = ['DE', '276', 'FR', '250', '840', 'US', '156', '566'].map(k => W.land.c.find(c => c.iso === k)).find(c => c?.da) || W.land.c.filter(c => c.da).sort((a, b) => b.f - a.f)[0]; if (berlin) W.focus = [berlin.x + .5, berlin.y + .5];
  if (o.land === 'kalt') kaltLand(); else if (o.land !== 'heute') landKriegStart(); else W.rules.war = 0; W.rules.revolt = 0; W.rules.wk = 0;
}
const LFARB = ['#d8583a', '#3f7fd0', '#5aa84a', '#e8b632', '#9a5ac0', '#39b0a8', '#e07ab0', '#a87a4c', '#7a8ae0', '#8fb83a', '#d08a2a', '#5a9ac8', '#c4557a', '#4a8a6a', '#b89ad8', '#c8a860'];
const FARB = { DE: '#6f6a62', 276: '#e8b632', FR: '#4a78d8', 250: '#4a78d8', UK: '#d8584a', 826: '#d8584a', RU: '#5aa84a', SU: '#b8342c', 643: '#5aa84a', US: '#39a0b8', 840: '#39a0b8', OU: '#e8d08a', '040': '#d8584a', IT: '#7ac05a', 380: '#7ac05a', JP: '#e88aa0', 392: '#e88aa0', CN: '#e0a030', 156: '#d8483a', PL: '#e8a0b8', 616: '#e8a0b8', OS: '#b87a4a', 756: '#e05a4a', 124: '#e07a5a', 36: '#e8a840' };
const landFarbe = (i, r) => { const c = W.cfg.land && landSatz(W.cfg.land).L[i]; return FARB[c.iso] || LFARB[(i * 7 + (r * 5 | 0)) % LFARB.length]; };

/* ---------- Aufwachen und Einschlafen ---------- */
const SICHT = { x: 0, y: 0, r: 20, z: 1 }; // Blickfeld, vom Zeichnen gesetzt
function landRealm(i) { const c = LC(i); return W.realms.find(r => r.lnd === i) || null; }
function landReich(i, t) { let r = landRealm(i); if (!r) { const c = LC(i); r = newRealm(t, c.n); r.lnd = i; r.col = c.col; } t.lnd ||= i; joinRealm(t, r); return r; }
function landWach(c) { // Ort mit Bewohnern erzeugen oder zurückholen
  c.wach = 1; c.weg = 0; const L = []; if (c.sl) { for (const s of c.sl) { const t = s.t; t.mem = []; t.veh = []; t.dead = 0; W.towns.push(t); for (const b of s.b) if (!W.bAt[idx(b.x, b.y)]) { W.blds.set(b.id, b); W.bAt[idx(b.x, b.y)] = b.id; W.pl[idx(b.x, b.y)] = 0; dirty(idx(b.x, b.y)); } W.areas.push(...s.a); W.firms.push(...s.f); L.push([t, s.n]); } c.sl = null; }
  else { const n = clamp(Math.round(5 + Math.log2(1 + c.mio) * 1.5), 5, 15), t = foundTown('Mensch', c.x, c.y, []); t.name = c.hs; t.lnd = c.i; t.food = 120; t.wood = 70; t.gold = 20 + Math.min(150, c.mio); t.stone = 30; const H = Math.ceil(n / 3) + 1; for (let k = 0; k < H; k++) { const s = findSite(t, 'haus', townBlds(t)); if (s) { const b = placeBuilding('haus', s[0], s[1], t, 1); if (b) b.lvl = 1 + ri(c.mio > 30 ? 3 : 2); layPath(t, s[0], s[1]); } }
    for (const k of ['markt', 'schule', c.mio > 20 ? 'fabrik' : 'lager', c.bl ? 'kaserne' : 'park', c.mio > 60 ? 'bahnhof' : 'taverne'].slice(0, n > 11 ? 5 : n > 7 ? 3 : 1)) if (!STADT[k] || t.ep >= STADT[k].e[0] && t.ep <= STADT[k].e[1]) { const s = findSite(t, k, townBlds(t)); if (s) { placeBuilding(k, s[0], s[1], t, 1); layPath(t, s[0], s[1]); } } for (const b of townBlds(t)) dirty(idx(b.x, b.y)); L.push([t, n]); }
  for (const [t, n] of L) { landReich(chef(c.i), t); for (let k = 0; k < n; k++) { const p = spawn(t.race, t.x + rnd(-2, 3), t.y + rnd(-1, 3), { sid: t.id }); if (p) p.age = rnd(12, 34); } t.mem = W.cr.filter(q => q.sid === t.id); t.pop = t.mem.length; } const r = landRealm(chef(c.i)), own = L.find(([t]) => t.name === c.hs)?.[0]; if (r && own && chef(c.i) === c.i) r.cap = own.id; W.terrT = 0; landRel();
}
function landSchlaf(c) { // Ort einpacken: Bewohner und Häuser verschwinden aus der Rechnung
  const T = W.towns.filter(t => t.lnd === c.i); if (T.some(t => t.mem?.some(p => p.id === W.ctl || p.king && realm(p.king)?.player))) return; c.wach = 0; c.sl = T.map(t => { const b = townBlds(t), s = { n: Math.max(3, Math.min(40, W.cr.reduce((a, p) => a + (p.sid === t.id && !p.S.sp.veh && !p.dead), 0))), b, a: W.areas.filter(a => a.sid === t.id), f: (W.firms || []).filter(f => f.tid === t.id) }; for (const q of b) { W.blds.delete(q.id); W.bAt[idx(q.x, q.y)] = 0; dirty(idx(q.x, q.y)); } const { mem, veh, ...rest } = t; s.t = rest; rest.siege = null; return s; });
  const ids = new Set(T.map(t => t.id)); W.areas = W.areas.filter(a => !ids.has(a.sid)); W.firms = (W.firms || []).filter(f => !ids.has(f.tid)); for (const p of W.cr) if (ids.has(p.sid)) W.byId.delete(p.id); W.cr = W.cr.filter(p => !ids.has(p.sid)); W.towns = W.towns.filter(t => !ids.has(t.id)); W.fronts = W.fronts.filter(f => !ids.has(f.a) && !ids.has(f.b)); W.lines = W.lines.filter(l => !ids.has(l.a) && !ids.has(l.b)); W.trains = W.trains.filter(z => W.lines.some(l => l.id === z.line || l.id === z.l || l.id === z.lid));
  for (const r of W.realms.slice()) if (r.lnd && !W.towns.some(t => t.rid === r.id)) { r.since = W.t; endRealm(r); } W.terrT = 0;
}
function landRel() { const N = W.land; if (W.wk) { W.wk.bl = {}; for (const r of W.realms) if (r.lnd && LC(r.lnd).bl) W.wk.bl[r.id] = LC(r.lnd).bl; } for (const a of W.realms) for (const b of W.realms) if (b.id > a.id && a.lnd && b.lnd) { const f = feinde(a.lnd, b.lnd), v = a.rel[b.id]; if (f && !(v <= -50)) { setRel(a, b, -90, 1); a.warT = b.warT = W.t; a.ally = a.ally.filter(i => i !== b.id); b.ally = b.ally.filter(i => i !== a.id); } else if (!f && (v === undefined || v < -20)) setRel(a, b, LC(a.lnd).bl && LC(a.lnd).bl === LC(b.lnd).bl ? 75 : 15, 1); } }
const feinde = (a, b) => { if (a === b || !a || !b) return 0; const N = W.land, p = LC(a), q = LC(b); if (N.krieg && p.bl && q.bl) return p.bl !== q.bl ? 1 : 0; return N.kr.some(([u, v]) => u === a && v === b || u === b && v === a) ? 1 : 0; };
let landT = 0; function updLand() {
  const N = W.land; if (!N) return; if ((landT = (landT + 1) % 2) === 0) { // Länder nahe der Bildmitte wecken
    const nah = SICHT.z > .4 && N.c.filter(c => c.da).map(c => [Math.hypot(c.x - SICHT.x, c.y - SICHT.y) + (N.krieg && !c.bl ? 9 : 0) + (c.mio < .2 ? 4 : 0), c]).sort((a, b) => a[0] - b[0]), an = N.c.filter(c => c.wach); if (nah) { const w = nah.find(([d, c]) => d < SICHT.r + 5 && !c.wach); if (w && an.length < 7) landWach(w[1]); else if (w) { const f = an.map(c => [Math.hypot(c.x - SICHT.x, c.y - SICHT.y), c]).sort((a, b) => b[0] - a[0])[0]; if (f && f[0] > w[0] + 6) landSchlaf(f[1]); } }
    for (const c of an) { const d = Math.hypot(c.x - SICHT.x, c.y - SICHT.y); c.weg = d > SICHT.r + 14 ? (c.weg || 0) + 2 : 0; if (c.weg > 16) landSchlaf(c); } }
  for (const r of W.realms) if (!r.lnd) { const c = town(r.cap), i = c && (c.lnd || W.lo[idx(c.x, c.y)]); if (i && !landRealm(i)) { r.lnd = i; r.name = LC(i).n; } }
  for (const t of W.towns) { const r = realm(t.rid); if (!t.lnd) t.lnd = r?.lnd || W.lo[idx(t.x, t.y)] || undefined; if (!t.lnd || !r?.lnd) continue; const e = chef(t.lnd); if (r.lnd !== e) { if (feinde(e, r.lnd)) landFall(LC(t.lnd), r.lnd); else landReich(e, t); } }
  landRel(); for (const c of N.c) c.mio *= 1 + (c.fall ? -.00002 : .00002); landTiere(); if (N.krieg || N.kr.length) landKrieg();
}
function landTiere() { // Wilde Tiere, die niemand sieht, tauchen in der Nähe der Kamera wieder auf
  if (SICHT.z < .5 || Math.random() < .5) return; const far = []; let nah = 0; for (const c of W.cr) if (!c.sid && !c.S.sp.civ && !c.S.sp.veh && !c.S.sp.boss && c.id !== W.ctl) { const d = Math.hypot(c.x - SICHT.x, c.y - SICHT.y); if (d > SICHT.r + 26) far.push(c); else nah++; } if (nah > 80) return; for (let k = 0; k < 4 && far.length; k++) { const a = rnd(6.283), d = SICHT.r + rnd(2, 12), x = SICHT.x + Math.cos(a) * d, y = SICHT.y + Math.sin(a) * d; if (!inb(x, y)) continue; const i = idx(x, y), L = SPECIES.filter(s => !s.civ && !s.veh && s.ep.includes(W.ep) && habFits(s, i)); if (!L.length) continue; const s = pick(L), alt = far.splice(ri(far.length), 1)[0]; alt.dead = 1; W.byId.delete(alt.id); for (let q = 0; q < (s.herd ? 3 : 1); q++) { const c = spawn(s.name, clampX(x + rnd(-1, 1)), clampY(y + rnd(-1, 1))); if (c) c.age = rnd(.2, .7) * s.life; } }
}

/* ---------- Krieg zwischen Ländern ---------- */
const landJahr = () => { const N = W.land, S = LSET[N.set]; return S.j ? S.j + N.jt / JAHR : 0; };
function landKriegStart() { const N = W.land; N.krieg = 1; W.rules.war = 1; W.rules.tech = 1; Object.assign(BLOC, LAGER[N.set]); W.wk = { n: W.ww || (N.set === 'ww1' ? 1 : 2), auto: 0, t0: W.t, bl: {}, lT: 25, vT: 8 }; W.ww = W.wk.n; syncWW(); W.stats.wars++; const J = LSET[N.set].j; for (const [j, b, k] of EINTRITT[N.set]) if (j <= J) { const c = LC(ISO(k)); if (c) c.bl = b; } N.ein = EINTRITT[N.set].filter(e => e[0] <= J).length; logEv(`${WW[W.ww].n}: ${LAGER[N.set][1]} gegen ${LAGER[N.set][2]}.`, undefined, undefined, 1); }
let landGrenz = [], landGT = 0;
function landKrieg() {
  const N = W.land, g3 = W.lo; if (N.krieg) { N.jt++; const J = landJahr(), E = EINTRITT[N.set]; while (N.ein < E.length && E[N.ein][0] <= J) { const [, b, k, art] = E[N.ein++], c = LC(ISO(k)); if (!c?.f || c.fall) continue; const y = Math.floor(J); if (art === 2) { c.bl = 0; for (let i = 0; i < W.n; i++) if (W.lg[i] === c.i && g3[i] !== c.i) g3[i] = c.i; logEv(`${y}, Kriegsaustritt: ${c.n}.`, c.x, c.y, 1); } else { c.bl = b; logEv(`${y}, ${art ? 'Angriff auf' : 'Kriegseintritt'}: ${c.n} (${BLOC[b]}).`, c.x, c.y, 1); } landGT = 0; } if (J >= LSET[N.set].ende) return landEnde(); }
  if ((landGT -= 1) <= 0) { landGT = 4; landGrenz = []; for (let y = 0; y < W.h; y++) for (let x = 0; x < W.w; x++) { const i = y * W.w + x, a = g3[i]; if (!a) continue; if (x < W.w - 1 && g3[i + 1] && g3[i + 1] !== a && feinde(a, g3[i + 1])) landGrenz.push([i, i + 1]); if (y < W.h - 1 && g3[i + W.w] && g3[i + W.w] !== a && feinde(a, g3[i + W.w])) landGrenz.push([i, i + W.w]); } terrDirtyLand(); }
  if (!landGrenz.length) return; const rate = N.set === 'ww1' && N.krieg ? .035 : .2, n = landGrenz.length * rate, m = Math.floor(n) + (Math.random() < n % 1 ? 1 : 0); for (let k = 0; k < m; k++) { let [i, j] = pick(landGrenz); if (Math.random() < .5) [i, j] = [j, i]; const a = g3[i], b = g3[j]; if (a === b || !feinde(a, b)) continue; const A = LC(a), B = LC(b), p = landKraft(A) * landSchub(a, b), q = landKraft(B) * landSchub(b, a) * (W.lg[j] === b ? 1.3 : 1) * (N.kr.some(k => k[0] === b && k[1] === a) ? 1 : N.krieg ? 1 : .6) * (W.H[j] > .66 ? 1.5 : 1); if (Math.random() < p / (p + q)) { // Feld wechselt den Besitzer, befreites Land geht an seinen alten Staat zurück
      const o = LC(W.lg[j]), frei = o && o.i !== b && (o.i === a || o.bl && o.bl === A.bl), neu = frei ? o.i : a; g3[j] = neu; if (o && o.x === j % W.w && o.y === (j / W.w | 0)) { if (frei && o.fall) landFrei(o); else if (!frei && o.i === b) landFall(o, a); } } }
  if (N.krieg) for (const b of [1, 2]) if (!N.c.some(c => c.bl === b && !c.fall && (STARK[c.iso] || 0) >= 6)) return landEnde(3 - b);
}
const landKraft = c => (STARK[c.iso] || Math.sqrt(c.mio) * .45 + .4) * (c.fall ? .3 : 1) * landPhase(c), landSchub = (a, b) => .55 + hash(a * 251 + b, Math.floor(W.t / 22), 3) * 1.3; // wechselnde Offensiven
function landPhase(c) { const N = W.land; if (!N.krieg || !c.bl) return 1; const J = landJahr(); if (N.set === 'ww2') return c.bl === 2 ? J < 1942 ? 2.8 : J < 1943 ? 1.2 : J < 1944 ? .6 : .35 : J < 1942 ? .8 : 1.4; return c.iso === 'RU' && J > 1917 ? .5 : c.bl === 1 && J > 1918.3 ? 1.6 : 1; }
function landFall(c, durch) { if (!c || c.fall || c.i === durch) return; c.fall = durch; const S = LC(durch); let n = 0; for (let i = 0; i < W.n; i++) if (W.lo[i] === c.i) { const d = Math.hypot(i % W.w - c.x, (i / W.w | 0) - c.y); if (d < 8 + Math.sqrt(c.f) * .7) W.lo[i] = durch; else n++; } logEv(`${c.hs} ist gefallen (${c.n}). Neue Macht dort: ${S.n}.${n > c.f * .2 ? ' Der Rest des Landes kämpft weiter.' : ''}`, c.x, c.y, 1); for (const t of W.towns) if (t.lnd === c.i) landReich(durch, t); landGT = 0; terrDirtyLand(); }
function landFrei(c) { c.fall = 0; for (let i = 0; i < W.n; i++) if (W.lg[i] === c.i) { const o = LC(W.lo[i]); if (o && o.bl === c.bl && o !== c) W.lo[i] = c.i; } for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const j = idx(clamp(c.x + dx, 0, W.w - 1), clamp(c.y + dy, 0, W.h - 1)); if (W.lg[j] === c.i) W.lo[j] = c.i; } logEv(`${c.hs} ist befreit (${c.n}).`, c.x, c.y, 1); for (const t of W.towns) if (t.lnd === c.i) landReich(c.i, t); landGT = 0; terrDirtyLand(); }
function landEnde(sieg) { const N = W.land; N.krieg = 0; for (const c of N.c) { const g = sieg && c.bl === 3 - sieg; c.bl0 = c.bl; if (!g) c.fall = 0; } // Verlierer bleiben besetzt, alle anderen bekommen ihr Land zurück
  for (let i = 0; i < W.n; i++) if (W.lg[i]) { const o = LC(W.lg[i]); W.lo[i] = o.fall ? W.lo[i] : o.i; } for (const c of N.c) { c.bl = 0; if (c.fall && LC(c.fall).fall) c.fall = 0; } for (const t of W.towns) if (t.lnd) landReich(chef(t.lnd), t); kriegsende(sieg ? `Kapitulation! Die ${BLOC[sieg]} haben gesiegt.` : 'Waffenstillstand!'); W.rules.war = N.kr.length ? 1 : 0; landRel(); landGT = 0; terrDirtyLand(); }
function landAngriff(a, b) { const N = W.land; if (feinde(a, b) || a === b) return false; if (N.krieg && LC(a).bl && LC(a).bl === LC(b).bl) return false; W.rules.war = 1; N.kr.push([a, b]); W.stats.wars++; logEv(`Krieg zwischen ${LC(a).n} und ${LC(b).n}!`, LC(b).x, LC(b).y, 1); landGT = 0; landRel(); return true; }
function landFrieden(i) { const N = W.land; N.kr = N.kr.filter(([a, b]) => a !== i && b !== i); for (const r of W.realms) for (const o of W.realms) if (r.lnd && o.lnd && r !== o && !feinde(r.lnd, o.lnd) && r.rel[o.id] < 0) setRel(r, o, 10); if (!N.kr.length && !N.krieg) W.rules.war = 0; logEv(`Friedensschluss: ${LC(i).n}.`, LC(i).x, LC(i).y, 1); landGT = 0; }
function landZurueck() { for (const c of W.land.c) c.fall = 0; W.lo = W.lg.slice(); for (const t of W.towns) if (t.lnd) landReich(t.lnd, t); W.land.kr = []; terrDirtyLand(); }
const terrDirtyLand = () => { if (typeof markTerr === 'function') markTerr(); };
{ const bl0 = bloecke, dw0 = declareWar, ct0 = captureTown, se0 = secede, bi0 = bilden, cw0 = createWorld, lw0 = loadWorld, sw0 = saveWorld, ut0 = updTerritory;
  bloecke = function () { return W.land ? landRel() : bl0(); }; bilden = function () { return W.land ? false : bi0(); }; secede = function (t, w) { return W.land ? false : se0(t, w); }; updTerritory = function () { return W.land ? terrDirtyLand() : ut0(); };
  declareWar = function (a, b, c) { if (W.land && a?.lnd && b?.lnd) return landAngriff(a.lnd, b.lnd); return dw0(a, b, c); };
  captureTown = function (t, w) { if (W.land && t.lnd && w?.lnd) { const c = LC(t.lnd); return c.i === w.lnd || c.bl && c.bl === LC(w.lnd).bl ? landFrei(c) : (c.fall = 0, landFall(c, w.lnd)); } return ct0(t, w); };
  createWorld = function (o) { landGitterNeu = null; if (o.land && !landGeht(o.shape)) o.land = ''; if (o.land) { o.towns = 0; const ww = o.ww; o.ww = 0; cw0(o); o.ww = W.cfg.ww = ww; W.ww = ww || 0; W.lg = landGitterNeu; landStart(o); syncWW(); } else { Object.assign(BLOC, { 1: 'Westmächte', 2: 'Ostmächte' }); cw0(o); } return W; };
  saveWorld = function () { const s = sw0(); if (W.land) { s.land = W.land; s.lo = b64(W.lo); } return s; };
  loadWorld = function (s) { lw0(s); if (s.land) { W.lg = landGitter({ ...s.cfg, w: s.w, h: s.h }); W.lo = unb64(s.lo, Uint8Array, W.n); W.land = s.land; if (!W.land.v) karteRichten(); Object.assign(BLOC, LAGER[s.land.set] || {}); landGT = 0; } else Object.assign(BLOC, { 1: 'Westmächte', 2: 'Ostmächte' }); return W; };
}

/* ---------- Anzeige ---------- */
const mioTxt = m => m >= 1000 ? (m / 1000).toFixed(2).replace('.', ',') + ' Milliarden' : m >= 10 ? Math.round(m) + ' Millionen' : m >= 1 ? m.toFixed(1).replace('.', ',') + ' Millionen' : Math.max(1, Math.round(m * 1000)).toLocaleString('de-DE') + (m < .0015 ? '.000' : '.000');
function landInfo(c) { const f = c.fall && LC(c.fall), e = W.land.c.filter(o => o !== c && feinde(c.i, o.i)); return `${c.bl ? BLOC[c.bl] + '. ' : ''}${f ? `Besetzt von ${f.n}. ` : ''}${e.length ? `Im Krieg mit ${e.length > 3 ? e.length + ' Ländern' : e.map(o => o.n).join(', ')}.` : 'Im Frieden.'}`; }
function openLand(c) {
  const bord = [...new Set((() => { const s = []; for (let i = 0; i < W.n; i++) if (W.lg[i] === c.i) for (const j of [i - 1, i + 1, i - W.w, i + W.w]) if (W.lg[j] && W.lg[j] !== c.i) s.push(W.lg[j]); return s; })())].map(LC), t = W.towns.find(t => t.lnd === c.i);
  modal(c.n, [h('div', { class: 'row nw' }, h('span', { style: `width:34px;height:34px;flex:none;border:3px solid #2a1a22;background:${c.col}` }), h('p', { class: 'grow', style: 'margin:0' }, `Hauptstadt ${c.hs}, etwa ${mioTxt(c.mio)} Einwohner. ${landInfo(c)}`)),
    h('div', { class: 'row', style: 'margin:10px 0' }, c.da ? btn('Hinreisen', () => { closeModal(); lookAt(c.x + .5, c.y + .5, 1.6); toast(`${c.hs}, ${c.n}. Die Bewohner erscheinen gleich.`); }, '') : null, t ? btn('Hauptstadt ansehen', () => { closeModal(); lookAt(t.x, t.y, 1.6); sel = { t }; drawInsp(); }) : null, W.land.kr.some(k => k.includes(c.i)) ? btn('Frieden schließen', () => { landFrieden(c.i); openLand(c); }) : null),
    !c.da ? h('p', { class: 'mut' }, 'Die Hauptstadt liegt außerhalb dieser Karte.') : null, bord.length ? h('div', { class: 'sec' }, h('h3', {}, 'Nachbarländer'), h('div', { class: 'tags' }, bord.map(o => h('button', { class: 'tag', onclick: () => openLand(o) }, h('span', { style: `display:inline-block;width:12px;height:12px;margin-right:6px;background:${o.col}` }), o.n)))) : null,
    !kampAn() && bord.length && c.da && !W.land.krieg ? h('div', { class: 'sec' }, h('h3', {}, 'Was wäre, wenn?'), h('p', { class: 'mut' }, 'Alles nur im Spiel: Schicke dieses Land gegen einen Nachbarn. Die Grenzen verschieben sich auf der Karte.'), h('div', { class: 'tags' }, bord.filter(o => o.da && !feinde(c.i, o.i)).map(o => h('button', { class: 'tag', onclick: () => { if (!pay(25)) return; landAngriff(c.i, o.i); closeModal(); lookAt((c.x + o.x) / 2, (c.y + o.y) / 2, .7); } }, `Gegen ${o.n}`)))) : null, h('div', { class: 'row' }, btn('Alle Länder', openLaender))]);
}
let landSuche = ''; function openLaender() {
  if (!W.land) return modal('Länder der Erde', [h('p', {}, 'Diese Welt hat keine echten Länder. Erschaffe eine neue Welt mit der Landform „Die ganze Erde“ und wähle dort, welche Länder du sehen möchtest.'), h('div', { class: 'row' }, ...Object.entries(LSET).map(([k, s]) => btn(s.n, () => erdeNeu(k), '')))]);
  const box = h('div', { class: 'tags', style: 'margin-top:10px' }), N = W.land, L = N.c.filter(c => c.f), fill = () => box.replaceChildren(...L.filter(c => (c.n + ' ' + c.hs).toLowerCase().includes(landSuche.toLowerCase())).sort((a, b) => a.n.localeCompare(b.n, 'de')).map(c => h('button', { class: 'tag', onclick: () => openLand(c) }, h('span', { style: `display:inline-block;width:12px;height:12px;margin-right:6px;background:${c.col}` }), c.n))); fill();
  modal(LSET[N.set].n, [h('p', {}, `${L.length} Länder auf dieser Karte${landJahr() ? `, es ist das Jahr ${Math.floor(landJahr())}` : ''}. Lebendig sind immer die Länder, die du gerade ansiehst. Alle anderen rechnet das Spiel im Hintergrund weiter.`), h('p', { class: 'mut' }, 'Küsten und Grenzen stammen aus echten Kartendaten, sind aber auf Kacheln gerundet. Winzige Staaten sind vergrößert, frühere Grenzen vereinfacht nachgezeichnet.'), field('Land suchen', h('input', { type: 'text', value: landSuche, oninput: e => { landSuche = e.target.value; fill(); } })), N.c.some(c => c.fall) && !N.krieg ? btn('Ursprüngliche Grenzen herstellen', () => { landZurueck(); openLaender(); }) : null, box]);
}
function erdeNeu(k) { const c = randCfg(); Object.assign(c, { shape: 'erde', land: k, sz: 4, name: k === 'heute' ? 'Erde' : 'Erde ' + Math.floor(LSET[k].j), ep: k === 'heute' ? 6 : 5, ww: k === 'heute' ? 0 : k === 'ww1' ? 1 : 2, civs: ['Mensch'], animals: 260, temp: 0, hum: 0, biomes: BIOMES.map((b, i) => i !== BI.v && i !== BI.p) }); const [w, hh] = sizeOf(c); toast('Die Erde wird gezeichnet …'); closeModal(); setTimeout(() => { startWorld({ ...c, w, h: hh }); saveTo('auto'); }, 60); }
let landUeb = null, landUebT = 0, landUebN = 0; // grobe Übersicht statt vieler Kacheln
function drawUebersicht() { const now = performance.now(); if (!landUeb || landUeb.W !== W || landUebN && now - landUebT > 3000) { landUebT = now; landUebN = 0; const c = landUeb?.W === W ? landUeb.c : mk(W.w, W.h); paintMap(c, W.H, W.bio, W.w, W.h); landUeb = { W, c }; } const [x, y] = w2s(0, 0); g.imageSmoothingEnabled = false; g.drawImage(landUeb.c, x, y, W.w * cam.z * T, W.h * cam.z * T); }
// Welten von vor dem 29.12. abends: Streifen quer über den hohen Norden entfernen (Fehler an der Datumsgrenze)
function karteRichten() {
  const N = genTerrain({ ...W.cfg, w: W.w, h: W.h }), L = W.lg, O = W.lo, ru = new Set(['643', 'RU', 'SU'].map(ISO).filter(Boolean)); let n = 0;
  for (let i = 0; i < W.n; i++) { const la = geoLL(W.cfg.shape, .5, ((i / W.w | 0) + .5) / W.h)[1], nord = la > 60 && la < 75; if (L[i] === O[i]) { if (nord && !W.bAt[i] && W.H[i] < SHORE === !L[i]) W.H[i] = N.H[i]; continue; } if (!L[i] || !O[i]) { if (W.bAt[i]) continue; W.H[i] = N.H[i]; W.bio[i] = N.bio[i]; W.pl[i] = 0; W.over[i] = 0; W.ext[i] = 0; W.snow[i] = 0; O[i] = L[i]; autoPlant(i); n++; } else if (nord && ru.has(O[i])) O[i] = L[i]; }
  if (n) for (const c of W.land.c) { let f = 0, x = 0, y = 0; for (let i = 0; i < W.n; i++) if (L[i] === c.i) f++, x += i % W.w, y += i / W.w | 0; if (f) c.f = f, c.mx = x / f, c.my = y / f; } W.land.v = 2;
}
function paintLand() { // Länderfarben und Grenzen
  const G = terrCv.getContext('2d'), L = W.lo; for (let y = 0; y < W.h; y++) for (let x = 0; x < W.w; x++) { const i = y * W.w + x, a = L[i]; if (!a) continue; const c = LC(a); if (!c) continue; const X = x * 4, Y = y * 4; G.fillStyle = c.col; G.globalAlpha = .34; G.fillRect(X, Y, 4, 4); if (W.lg[i] !== a) { G.globalAlpha = .5; G.fillStyle = '#2a1a22'; G.fillRect(X, Y + 3, 1, 1); G.fillRect(X + 2, Y + 1, 1, 1); G.fillStyle = c.col; } G.globalAlpha = .95; const o = j => L[j] && L[j] !== a, s = j => { G.fillStyle = feinde(a, L[j]) ? '#ff3a2a' : dark(c.col, .35); }; if (x && o(i - 1)) s(i - 1), G.fillRect(X, Y, 1, 4); if (x < W.w - 1 && o(i + 1)) s(i + 1), G.fillRect(X + 3, Y, 1, 4); if (y && o(i - W.w)) s(i - W.w), G.fillRect(X, Y, 4, 1); if (y < W.h - 1 && o(i + W.w)) s(i + W.w), G.fillRect(X, Y + 3, 4, 1); } G.globalAlpha = 1;
}
function drawLandNamen() {
  if (cam.z > 1.4) return; const z = cam.z * T, used = []; g.textAlign = 'center'; g.textBaseline = 'middle'; const L = W.land.c.filter(c => c.f).sort((a, b) => b.f - a.f); for (const c of L) { const nah = clamp((cam.z - .3) / .4, 0, 1), px = c.da ? c.x + .5 : c.mx, py = c.da ? c.y - .6 * (1 - nah) : c.my, mit = c.f > 60 && (!c.da || Math.hypot(c.mx - px, c.my - py) < Math.sqrt(c.f) * .7) ? .5 * (1 - nah) : 0, [sx, sy0] = w2s(px + (c.mx - px) * mit, py + (c.my - py) * mit), sy = sy0 + 34 * cam.z * nah; if (sx < -40 || sx > VW + 40 || sy < 60 || sy > VH) continue; const fs = clamp(9 + Math.sqrt(c.f) * z * .055, 10, 17); g.font = `600 ${fs}px "Pixelify Sans", ui-monospace, monospace`; const w = g.measureText(c.n).width + 8, hh = fs * 1.25; if (used.some(u => sx - w / 2 < u[0] + u[2] && sx + w / 2 > u[0] && sy - hh / 2 < u[1] + u[3] && sy + hh / 2 > u[1])) continue; used.push([sx - w / 2, sy - hh / 2, w, hh]); g.lineWidth = 3; g.strokeStyle = 'rgba(42,26,34,.85)'; g.strokeText(c.n, sx, sy); g.fillStyle = c.fall ? '#ffb0a0' : '#fff6d8'; g.fillText(c.n, sx, sy); }
  if (cam.z < .45) for (const c of L) { if (!c.da) continue; const [sx, sy] = w2s(c.x + .5, c.y + .5); if (sx < 0 || sx > VW || sy < 0 || sy > VH || c.f * z * z < 160) continue; g.fillStyle = '#2a1a22'; g.fillRect(sx - 2.5, sy - 2.5, 5, 5); g.fillStyle = c.fall ? '#ff5a4a' : '#ffe28a'; g.fillRect(sx - 1.5, sy - 1.5, 3, 3); }
}
