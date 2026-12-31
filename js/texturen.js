// Neue Texturen: Boden mit Struktur, weicher Schnee, detaillierte Symbole und Gegenstände in doppelter Auflösung
{ const alt = tex; tex = function (k, v) {
  const key = k * 8 + v; let c = texC.get(key); if (c) return c; const p = new Pix(T, T), [a, b, l] = cols(k), h = (i, s) => hash(i, v * 31 + s, k + 3), dk = dark(a, .16), hl = lite(l, .12); p.rect(0, 0, T, T, a); const P1 = (x, y, w, hh, f) => p.rect(x | 0, y | 0, w, hh, f);
  // Grundkorn: zwei Töne, weich gestreut
  const korn = (n, q = 2) => { for (let i = 0; i < n; i++) P1(h(i, 40) * 15, h(i, 41) * 15, 1 + (h(i, 42) * q | 0), 1, h(i, 43) > .5 ? b : l); };
  const halm = (x, y, f, g) => { x |= 0; y |= 0; p.set(x, y, f); p.set(x, y + 1, f); p.set(x + 2, y, f); p.set(x + 1, y + 1, g); p.set(x + 1, y + 2, dk); };
  const kiesel = (x, y, w, f) => { P1(x, y, w, 2, f); P1(x, y, w - 1, 1, lite(f, .22)); P1(x, y + 2, w, 1, dark(a, .2)); };
  if (k >= 12 && k <= 14) { const t = k === 12 ? .05 : k === 13 ? .09 : .16; for (let i = 0; i < 4; i++) { const y = (i * 4 + h(i, 1) * 3) | 0, x = h(i, 2) * 12 - 2, w = 4 + (h(i, 3) * 5 | 0); P1(x, y, w, 1, i % 2 ? lite(a, t) : b); P1(x + 1, y + 1, w - 2, 1, dark(a, .06)); } if (v === 1) { P1(5, 6, 3, 1, lite(a, .34)); P1(8, 5, 2, 1, lite(a, .34)); } if (k === 14 && v > 1) { P1(h(1, 7) * 11, h(1, 8) * 12, 3, 1, '#c8eef0'); P1(h(2, 7) * 11, 13, 2, 1, '#e8d8a0'); } }
  else if (k === 15 || k === BI.u) { const ph = v * 1.7; for (let y = 2; y < 16; y += 5) for (let x = 0; x < 16; x++) { const Y = y + Math.round(Math.sin((x + ph * 3) * .4) * 1.2); p.set(x, Y, b); p.set(x, Y + 1, l); } korn(5, 1); if (k === 15 && v === 2) { P1(9, 9, 3, 2, '#f7ece0'); P1(9, 11, 3, 1, '#c8a878'); p.set(10, 9, '#e0a890'); } if (k === BI.u && v === 3) kiesel(4, 9, 3, '#b89468'); }
  else if (k === 16 || k === BI.b || k === BI.c + 20) { korn(12, 3); for (let i = 0; i < 3; i++) { const x = h(i, 1) * 11 | 0, y = h(i, 2) * 11 | 0, w = 3 + (h(i, 3) * 3 | 0), f = h(i, 4) > .5 ? l : mix(a, l, .5); P1(x + 1, y, w - 1, 1, lite(f, .1)); P1(x, y + 1, w + 1, 2, f); P1(x + 1, y + 3, w, 1, dk); p.set(x + w, y + 1, dk); } if (v < 2) { const x = h(5, 1) * 9 | 0, y = h(5, 2) * 6 | 0; p.line(x, y, x + 3, y + 3, dk); p.line(x + 3, y + 3, x + 2 + v * 3, y + 8, dk); p.set(x + 4, y + 3, l); } }
  else if (k === 17 || k === BI.e) { for (let i = 0; i < 2; i++) { const y = 3 + i * 8 + (h(i, 1) * 3 | 0); for (let x = 0; x < 16; x++) { const Y = y + Math.round(Math.sin((x + v * 5) * .38 + i) * 1.6); p.set(x, Y, b); if (x % 3) p.set(x, Y + 1, mix(a, b, .5)); } } for (let i = 0; i < 2; i++) p.set(h(i, 5) * 15, h(i, 6) * 15, '#ffffff'); if (k === BI.e && v === 3) { p.set(7, 7, '#a9cfe0'); p.set(9, 8, '#a9cfe0'); } }
  else if (k === 18) { for (const [x, y, w, hh] of [[0, 0, 6, 5], [8, 1, 6, 6], [2, 8, 7, 5], [11, 10, 5, 5]]) { P1(x + h(x, 1) * 2, y, w, hh, '#5a2018'); P1(x + h(x, 1) * 2 + 1, y + 1, w - 2, 1, '#8a3020'); } for (let i = 0; i < 4; i++) P1(h(i, 3) * 14, h(i, 4) * 15, 2, 1, i % 2 ? '#ffc94a' : '#ff8a2a'); }
  else if (k === 19) { p.line(h(1, 1) * 8, 0, h(1, 2) * 8 + 5, 9, l); p.line(h(1, 2) * 8 + 5, 9, h(1, 3) * 15, 15, l); p.line(h(1, 2) * 8 + 5, 9, 15, h(1, 4) * 12, b); P1(2, 3, 4, 1, '#fff'); P1(4, 4, 3, 1, '#fff'); P1(10, 12, 3, 1, '#e8f8fc'); }
  else if (k === 22) { for (let y = 0; y < T; y += 4) { P1(0, y, T, 1, l); P1(0, y + 2, T, 1, b); P1(0, y + 3, T, 1, dk); } korn(4, 1); }
  else if (k === 23) { korn(14, 3); for (let i = 0; i < 3; i++) P1(h(i, 1) * 13, h(i, 2) * 14, 3, 1, '#3a3236'); if (v < 2) p.set(h(1, 9) * 14, h(1, 8) * 14, '#d8562a'); }
  else if (k === BI.z + 20) { const X = h(1, 1) * 6 + 3; p.line(X, 0, X + 3, 8, b); p.line(X + 3, 8, h(1, 3) * 15, 15, b); p.line(X + 3, 8, 15, h(1, 4) * 12, b); p.line(0, 5 + v, X + 1, 5, b); p.line(X + 1, 0, X + 4, 8, l); korn(5, 2); P1(h(3, 5) * 11, h(3, 6) * 13, 3, 2, hl); }
  else if (k === BI.v) { korn(8, 3); for (const [x, y] of [[2, 2], [9, 8], [3, 11]]) { P1(x + h(x, 1) * 2, y, 4, 3, b); P1(x + h(x, 1) * 2, y, 3, 1, l); } if (v < 2) { const X = h(2, 1) * 8 + 1; p.line(X, 13, X + 3, 8, '#c8482a'); p.line(X + 3, 8, X + 6, 9, '#ff8a2a'); } }
  else if (k === 20 || k === 21) { texC.set(key, c = alt(k, v)); return c; }
  else { // Wiesen, Wälder und alles Grüne: Büschel, Moos und kleine Blüten
    korn(9); for (let i = 0; i < 3; i++) halm(h(i, 1) * 12 + 1, h(i, 2) * 12 + 1, i % 2 ? l : b, i % 2 ? hl : l); if (v === 0) { P1(9, 10, 4, 2, b); P1(10, 9, 3, 1, b); P1(10, 10, 2, 1, dk); } if (v === 3) kiesel(3 + h(1, 1) * 7, 9, 3, mix('#9b968c', a, .25));
    const bl = k === BI.p ? ['#f0b8e0', '#c88ae8'] : k === BI.g + 20 ? ['#f8c0d8', '#fff0f6'] : k === BI.x + 20 ? ['#d8562a', '#f0b03a'] : k === BI.k + 20 ? ['#d8f4ff', '#a8e0ff'] : k === BI.w ? ['#fff6d8', '#ffd24a'] : null; if (bl && v < 3) for (let i = 0; i < (k === BI.w ? v === 1 ? 2 : 0 : 3); i++) { const x = h(i, 11) * 13 | 0, y = h(i, 12) * 13 | 0; p.set(x, y, bl[i % 2]); p.set(x + 1, y, bl[i % 2]); p.set(x, y + 1, dk); } if (k === BI.m || k === BI.q + 20) { const x = 2 + h(1, 5) * 7 | 0, y = 2 + h(1, 6) * 9 | 0; P1(x, y, 6, 3, '#4f7a74'); P1(x + 1, y, 3, 1, '#7aa8a0'); P1(x - 1, y + 1, 8, 1, '#4f7a74'); } }
  c = p.canvas(); texC.set(key, c); return c; }; }

/* ---------- Schnee: weiche Verwehungen statt Kacheln ---------- */
function schneeBild(G, x, y, i, px, py) {
  const S = (X, Y) => { let s = 0, n = 0; for (const [a, b] of [[0, 0], [-1, 0], [0, -1], [-1, -1]]) if (inb(X + a, Y + b)) { const j = idx(X + a, Y + b); if (W.H[j] < SHORE || W.ext[j] === 1) { n++; continue; } s += W.snow[j]; n++; } return s / (n || 1); };
  const A = S(x, y), B = S(x + 1, y), C = S(x, y + 1), D = S(x + 1, y + 1); if (Math.max(A, B, C, D) < 70) return; const f = (u, v) => (A * (1 - u) + B * u) * (1 - v) + (C * (1 - u) + D * u) * v, wf = (u, v) => f(u, v) + (hash(x * 4 + (u * 4 | 0), y * 4 + (v * 4 | 0), 9) - .5) * 46 + (hash(x * 8 + (u * 8 | 0), y * 8 + (v * 8 | 0), 10) - .5) * 26;
  for (let q = 0; q < 8; q++) for (let r = 0; r < 8; r++) { const w = wf(r / 8, q / 8); if (w < 112) { if (w > 96) { G.fillStyle = 'rgba(200,222,232,.55)'; G.fillRect(px + r * 2, py + q * 2, 2, 2); } continue; } G.fillStyle = w > 175 && hash(x * 8 + r, y * 8 + q, 12) > .8 ? '#ffffff' : hash(x * 3 + (r >> 2), y * 3 + (q >> 1), 13) > .72 ? '#dfebf0' : '#f1f7f8'; G.fillRect(px + r * 2, py + q * 2, 2, 2); }
}

/* ---------- Symbole in doppelter Auflösung mit Licht, Schatten und Holz ---------- */
Object.assign(GLYPH, {
  torch: ['....+....', '...+#+...', '..+###+..', '..#+##...', '...##....', '...--....', '...--....', '...--....', '...--....'], dagger: ['.......+.', '......+#.', '.....+#..', '....+#...', '..-+#....', '...-.....', '..-.-....', '.-.......', '.........'], club: ['.....###.', '....#+###', '....#+##-', '....####.', '...###-..', '...--....', '..--.....', '.--......', '--.......'],
  crossbow: ['..#####..', '.#..-..#.', '#...-...#', '+++++++++', '....-....', '....-....', '...---...', '....-....', '....-....'], pistol: ['.........', '.#######+', '.#++####.', '.########', '.--#.#...', '.--.#....', '.---.....', '.--......', '.........'], laser: ['.........', '..++.....', '.#######.', '##+++###+', '.#######.', '.--..#...', '.--......', '.--......', '.........'],
  fish: ['.........', '.........', '#..####..', '########.', '.####+-##', '.#######.', '##.####..', '#........', '.........'], bread: ['.........', '..#####..', '.#+#+#+#.', '##+#+#+##', '#########', '#########', '-#######-', '.-------.', '.........'], cheese: ['.........', '.....###.', '...###+##', '.#####+##', '#########', '#+-##+###', '#++###-##', '#########', '.........'], meat: ['..####...', '.##++##..', '##+##+#..', '##+###+#.', '.#####+#.', '..#####..', '....##+..', '.....-++.', '......++.'],
  coin: ['..#####..', '.#+++++#.', '#++###++#', '#++#++++#', '#++#++++#', '#++###++#', '#+++++++#', '.#+++++#.', '..#####..'], key: ['..###....', '.#+.+#...', '.#...#...', '.#+.+#...', '..###....', '...#.....', '...#.....', '...###...', '...##....'], lantern: ['...--....', '..-..-...', '..####...', '.#+++#...', '.#+++#...', '.#+++#...', '.#+++#...', '..####...', '.------..'], map: ['##..##..#', '#+##++##+', '#++#+-+#+', '#-+#+++#+', '#+-#+++#+', '#++-+-+#+', '#++#-++#+', '##.#+##.#', '.........'],
  mask: ['.........', '.#######.', '#########', '#--###--#', '#--###--#', '####+####', '.#+++++#.', '.##---##.', '..#####..'], horn: ['.......##', '......#+#', '.....#++#', '....##+#.', '...###+..', '..###....', '.###.....', '-##......', '.........'], drum: ['.--...--.', '..#####..', '.#+++++#.', '.#######.', '.#-#-#-#.', '.##-#-##.', '.#-#-#-#.', '..#####..', '.........'], lute: ['......--.', '.....--..', '.....-...', '....-....', '..##-....', '.####+...', '##--##...', '.####+...', '..##.....'],
  cloak: ['...###...', '..#+#+#..', '.##+#+##.', '.#+###+#.', '.#+###+#.', '##+###+##', '#++###++#', '#+##.##+#', '##.....##'], glasses: ['.........', '.........', '###...###', '#++#.#++#', '#+-###+-#', '#--#.#--#', '.##...##.', '.........', '.........'], hat: ['.........', '...###...', '..#+###..', '..#+###..', '..#####..', '..-----..', '#########', '.#######.', '.........'], bag: ['...##....', '..#..#...', '.######..', '##+++###.', '#+######.', '##--#--#.', '#######-.', '.#####-..', '.........'],
  phone: ['..#####..', '..#+++#..', '..#+++#..', '..#+++#..', '..#+++#..', '..#+++#..', '..#####..', '..##-##..', '..#####..'], camera: ['.........', '..###....', '#########', '##+--+###', '#+-++-+#+', '#+-+--+##', '##+--+###', '#########', '.........'], lamp: ['..####...', '.#++++#..', '#++++++#.', '#++++++#.', '.#++++#..', '..#++#...', '...--....', '...--....', '...-.....'], bottle: ['...--....', '...++....', '...##....', '..####...', '.#+###...', '.#+###...', '.#++##...', '.#####...', '..###....'],
  plant: ['...#.#...', '..#+#+#..', '...#+#...', '.#.-.#...', '#+#-#+#..', '.#+-+#...', '...-.....', '.-----...', '..---....'], rope: ['..####...', '.#+--+#..', '#+#..#+#.', '#-#..#-#.', '#+#..#+#.', '.#+--+#..', '..####+..', '.....#-..', '......#+.'], bell: ['....-....', '...###...', '..#+###..', '..#+###..', '..#+###..', '.#+#####.', '#########', '....--...', '.........'], flag: ['-........', '-####....', '-#+++##..', '-#+####..', '-#####...', '-........', '-........', '-........', '-........'],
  tent: ['....-....', '...###...', '...#+#...', '..##+##..', '..#+-+#..', '.##---##.', '.#+---+#.', '##-----##', '.........'], anchor: ['...###...', '...#.#...', '....#....', '..#####..', '....#....', '#...#...#', '##..#..##', '.##.#.##.', '..#####..'], wheel: ['..#####..', '.#..-..#.', '#.-.-.-.#', '#..---..#', '#---+---#', '#..---..#', '#.-.-.-.#', '.#..-..#.', '..#####..'], crystal: ['....#....', '...#+#...', '..#++##..', '.##+###..', '.#++##-#.', '.#+###-##', '.##+##-#-', '..#+#-#..', '...--....'], fan: ['.........', '.#.###.#.', '#+#+#+#+#', '#+#+#+#+#', '.#+#+#+#.', '..#+#+#..', '...###...', '....-....', '....-....'],
});
const HOLZGRIFF = new Set(['axe', 'hammer', 'pick', 'spear', 'shovel', 'brush', 'torch', 'club', 'crossbow', 'gun', 'pistol', 'staff', 'lute', 'flag', 'drum', 'dagger', 'sword', 'wheel']);
glyph = function (name, color = '#e4572e') {
  const k = name + color; let cv = glyphCache.get(k); if (cv) return cv; const g = GLYPH[name] || GLYPH.star, at = (x, y) => (g[y] || '')[x] && g[y][x] !== '.' ? g[y][x] : '', N = 18, F = []; // Kanten glatt verdoppeln
  for (let y = 0; y < 9; y++) for (let x = 0; x < 9; x++) { const p = at(x, y), a = at(x, y - 1), b = at(x + 1, y), c = at(x - 1, y), d = at(x, y + 1); let e = [p, p, p, p]; if (c === a && c !== d && a !== b) e[0] = a; if (a === b && a !== c && b !== d) e[1] = b; if (d === c && d !== b && c !== a) e[2] = c; if (b === d && b !== a && d !== c) e[3] = d; for (let q = 0; q < 4; q++) F[(y * 2 + (q >> 1)) * N + x * 2 + (q & 1)] = e[q]; }
  const p = new Pix(22, 22), griff = HOLZGRIFF.has(name) ? '#8a5a34' : dark(color, .45), hell = mix(color, '#ffffff', .58), f = (x, y) => x < 0 || y < 0 || x >= N || y >= N ? '' : F[y * N + x];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const c = f(x, y); if (!c) continue; let m = c === '#' ? color : c === '+' ? hell : griff; const o = !f(x, y - 1) || !f(x - 1, y), u = !f(x, y + 1) || !f(x + 1, y); if (o && !u) m = lite(m, c === '+' ? .3 : .26); else if (u && !o) m = dark(m, .24); else m = y + x > 24 ? dark(m, .08) : m; if (c === '#' && !o && !u && hash(x, y, 7) > .86) m = dark(m, .1); p.set(x + 2, y + 2, m); }
  cv = p.outline('#2a1a22').canvas(); glyphCache.set(k, cv); return cv;
};

/* ---------- Gegenstände: passendes Bild statt Einheitssymbol ---------- */
const ITEM_BILD = [[/keule|Flegel|flegel/i, 'club'], [/dolch|Feuersteinmesser|Klappmesser/i, 'dagger'], [/fackel/i, 'torch'], [/Armbrust|Gastraphetes/i, 'crossbow'], [/pistole|Revolver/i, 'pistol'], [/blaster|Railgun|Laser(gewehr|pistole)|Plasma/i, 'laser'], [/Brot|kuchen/i, 'bread'], [/Käse/i, 'cheese'], [/fleisch|Braten|Schinken/i, 'meat'], [/Schlüssel/i, 'key'], [/lampe|Laterne/i, 'lantern'], [/maske/i, 'mask'], [/trommel/i, 'drum'], [/Laute|Gitarre/i, 'lute'], [/mantel|umhang|fell$|Poncho/i, 'cloak'], [/brille|Fernglas/i, 'glasses'], [/Zylinder|helm$(?<=Tropenhelm)|Hut/i, 'hat'], [/Rucksack|beutel|schlauch/i, 'bag'], [/Smartphone|Funkgerät|Telefon/i, 'phone'], [/Kamera/i, 'camera'], [/Heilkräuter/i, 'plant'], [/Lasso|Seil|netz/i, 'rope'], [/Met$|Olivenöl|saft|Amphore/i, 'bottle'], [/Fahrrad|Töpferscheibe/i, 'wheel'], [/kristall|Bernstein/i, 'crystal']];
for (const it of ITEMS) { const q = ITEM_BILD.find(([r]) => r.test(it.n)); if (q) it.g = q[1]; }
const NEUITEM2 = `
Wurfholz|club|#a8703f|w|dmg 3 range 3|01|
Hornruf|horn|#e8dcc0|x|spd 1.08|0123|
Lederbeutel|bag|#8a5f38|x|work 1.15|0123|
Pelzstiefel|boots|#7a5a40|x|spd 1.1|012|Kältefest
Angelrute|spear|#a87a4c|x|work 1.25|12345678|
Fischernetz|rope|#c8b890|x|work 1.3|1234567|
Obstkorb|food|#d8502e|x|hp 1.12|1234567|
Räucherfisch|fish|#c88a4a|x|hp 1.12|0123458|
Stadtplan|map|#e8d8a8|x|spd 1.12|34567|
Goldmünze|coin|#ffd24a|x|work 1.1|2345678|
Bronzeglocke|bell|#d89a4a|x|work 1.15|2345|
Fächer|fan|#e2559a|x|hp 1.08|2345678|
Seidenmantel|cloak|#c43a6a|a|arm 1 spd 1.06|234567|
Wanderstab|staff|#a87a4c|w|dmg 3 spd 1.08|12348|
Standarte|flag|#c4352f|x|hp 1.15 dmg 1|2345|
Reiterbogen|bow|#8a4a34|w|dmg 7 range 5|234|
Wurfmesser|dagger|#c9d0d4|w|dmg 6 range 3|345|
Morgenstern|club|#8a929a|w|dmg 11 spd .96|48|
Hellebarde|spear|#b9c4ca|w|dmg 12 spd .95|48|
Enterhaken|anchor|#6a767e|w|dmg 9 range 2|345|
Fackelstab|torch|#ff9a3c|w|dmg 6|2348|Leuchtend
Zelt|tent|#c8a86a|x|hp 1.15|01234567|Kältefest
Schatzkarte|map|#d8b878|x|spd 1.1 work 1.1|3458|
Wagenrad|wheel|#8a5f38|x|work 1.2|2345|
Käseglocke|cheese|#ffd86a|x|hp 1.12|34567|
Schinken|meat|#e0786a|x|hp 1.15|234567|
Barometer|clock|#c8903a|x|work 1.3|5|
Reisekoffer|bag|#7a4a2a|x|spd 1.1|56|
Sofortbildkamera|camera|#5a6470|x|work 1.15|6|
Funkgerät|phone|#5f6f44|x|work 1.3|6|
Revolver|pistol|#8a929a|w|dmg 15 range 5|56|
Karabiner|gun|#7a4a2a|w|dmg 18 range 7|56|
Schutzweste|armor|#4a5a6a|a|arm 7|6|
Warnweste|armor|#ffd24a|a|arm 1 work 1.2|67|
Taschenlampe|lamp|#ffe28a|x|work 1.15|67|Leuchtend
Sonnenhut|hat|#e8d08a|x|hp 1.08|34567|
Zimmerpflanze|plant|#4f9a4a|x|hp 1.1|567|
Holokarte|map|#4ff0d8|x|spd 1.2 work 1.15|7|
Plasmadolch|dagger|#4ff0d8|w|dmg 22|7|Leuchtend
Impulspistole|laser|#a04af0|w|dmg 24 range 6|7|
Energieschild|shield|#5ac0f0|a|arm 10|7|
Schwebestiefel|boots|#c8dcdc|x|spd 1.35|7|
Kristallkugel|crystal|#b07af0|x|work 1.3 hp 1.1|8|
Elfenlaute|lute|#a8d06a|x|hp 1.25|8|
Zauberhut|hat|#6a3aa0|x|work 1.35|8|
Feuerkristall|crystal|#ff6a3a|w|dmg 17 range 5|8|Leuchtend`;
for (const l of NEUITEM2.trim().split('\n')) { const [n, gl, c, slot, w, ep, tr] = l.split('|'); if (ITEMS.some(i => i.n === n)) continue; const m = {}, q = w.split(' '); for (let i = 0; i < q.length; i += 2) m[q[i]] = +q[i + 1]; ITEMS.push(I_(n, gl, c, slot, m, [...ep].map(Number), tr || '')); }
