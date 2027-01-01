// Noch mehr Waffen und Gegenstände: für jedes Zeitalter ein eigener Satz, neue Waffen mit eigenem Bild
// Name|Bild|Farbe|Platz|Werte|Zeiten|Merkmal|Waffenart (leer = nach Bild)
const NEUITEM3 = `
Mammutstoßzahn|spear|#efe6cc|w|dmg 5|0||speer
Kieferknochen|club|#e8dfc4|w|dmg 4|0||keule
Dornenkeule|club|#7a5a34|w|dmg 5|01||keule
Steinbeil|axe|#a09a90|w|dmg 5|0||axt
Krallenhandschuh|dagger|#8a6a4a|w|dmg 4 spd 1.06|0||dolch
Lavastein|crystal|#ff6a2a|w|dmg 5 range 3|0|Feuerfest|stein
Borkenschild|shield|#8a6238|a|arm 2|0||
Bärenpelz|cloak|#6a4a30|a|arm 2|0|Kältefest|
Knochenhelm|helm|#efe6cc|a|arm 2|01||
Zahnkette|ring|#f4ecd4|x|hp 1.1 dmg 1|0|Tapfer|
Feuerstein|gem|#6a6660|x|work 1.15|0|Leuchtend|
Muschelhorn|horn|#f0c8b0|x|spd 1.08|01||
Wurzelgemüse|food|#c8803a|f|hp 1.05|01||
Vogelei|egg|#f0e8d0|f|hp 1.06|0||
Geweihspeer|spear|#d8c8a0|w|dmg 6|1||speer
Speerschleuder|spear|#a8703f|w|dmg 6 range 4|1||speer
Steinaxt mit Schaft|axe|#8a8a84|w|dmg 6|1||axt
Feuersteinsäge|dagger|#5a5660|w|dmg 5|1||saegeblatt
Kurzbogen|bow|#9a6a3a|w|dmg 5 range 4|12||bogen
Harpune|spear|#e0d8c0|w|dmg 6 range 3|12|Wasserratte|speer
Rindenpanzer|armor|#9a7448|a|arm 2|1||
Flechtschild|shield|#c8a468|a|arm 2|12||
Mahlstein|wheel|#9a958a|x|work 1.25|12||
Bernsteinkette|ring|#f0a830|x|hp 1.1|12|Glückskind|
Schamanenstab|staff|#7ab84a|w|dmg 5 range 3|1|Heilkraft|stab
Tragekorb|bag|#b8905a|x|work 1.2|1||
Fladenbrot|bread|#d8a860|f|hp 1.06|12||
Honigwabe|food|#f0b030|f|hp 1.08|12||
Streitkolben|club|#c88a3a|w|dmg 7|2||keule
Krummschwert|sword|#d8964a|w|dmg 8|2||sichel
Bronzespeer|spear|#d09040|w|dmg 8|2||speer
Kompositbogen|bow|#8a4a2a|w|dmg 7 range 5|23||bogen
Doppelaxt|axe|#d89a4a|w|dmg 9 spd .97|2||doppelaxt
Wurfbeil|axe|#b87a3a|w|dmg 7 range 3|2||axt
Lederhelm|helm|#8a5a38|a|arm 2|2||
Turmschild|shield|#c8883a|a|arm 5 spd .95|2||
Beinschienen|boots|#d09a4a|a|arm 2|23||
Streitwagenrad|wheel|#a86a30|x|spd 1.12|2||
Siegelring|ring|#e8b03a|x|work 1.15|234|Anführer|
Tonkrug|bottle|#c87848|x|hp 1.1|2||
Feigen|food|#7a4a7a|f|hp 1.07|23||
Gerstenbier|bottle|#d8a040|f|hp 1.06|2||
Spatha|sword|#c8d0d6|w|dmg 10|3||klinge
Pilum|spear|#a8b0b8|w|dmg 9 range 4|3||speer
Sarissa|spear|#b8c0c4|w|dmg 11 spd .94|3||lanze
Kriegssense|axe|#aab4ba|w|dmg 10|34||sense
Bleischleuder|rope|#7a7e88|w|dmg 7 range 4.5|3||schleuder
Brandpfeilbogen|bow|#a84a2a|w|dmg 9 range 5|34||feuerbogen
Legionärshelm|helm|#d8a13c|a|arm 3|3||
Kettenhemd aus Eisen|armor|#8a949c|a|arm 5|3||
Löwenfell|cloak|#d8a050|a|arm 3|3|Tapfer|
Lorbeerkranz|crown|#5a9a3a|x|hp 1.15|3|Anführer|
Abakus|gear|#a87a4c|x|work 1.25|34||
Sandalen|boots|#b8804a|x|spd 1.14|3||
Weintrauben|food|#7a3a8a|f|hp 1.08|34||
Schafskäse|cheese|#f4ecd0|f|hp 1.08|34||
Bastardschwert|sword|#ccd4da|w|dmg 13|4||klinge
Glefe|spear|#b8c4cc|w|dmg 12 range 1.6|4||glefe
Rabenschnabel|hammer|#9aa4ac|w|dmg 13|4||schnabel
Kettenmorgenstern|club|#8a929a|w|dmg 12|4||kette
Ritterlanze|spear|#c84a3a|w|dmg 14 spd .95|4||lanze
Hakenbüchse|gun|#7a5a3a|w|dmg 15 range 4 spd .92|4||schrot
Topfhelm|helm|#a8b0b6|a|arm 4|4||
Drachenschild|shield|#b83a3a|a|arm 6|4||
Gambeson|armor|#c8b088|a|arm 3 spd 1.02|4||
Jagdfalke|eye|#8a6040|x|work 1.2|4|Adleraugen|
Rosenkranz|ring|#8a5a3a|x|hp 1.15|45|Heilkraft|
Schreibfeder|brush|#f0f0f4|x|work 1.25|45||
Honigkuchen|bread|#b8702a|f|hp 1.1|4||
Kräutersuppe|potion|#6a9a3a|f|hp 1.12|4|Heilkraft|
Perkussionsgewehr|gun|#7a4a2a|w|dmg 17 range 6.5|5||gewehr
Kavalleriesäbel|sword|#d4dce2|w|dmg 15|5||saebel
Pfefferbüchse|pistol|#8a7a5a|w|dmg 14 range 4|5||pistole
Dampfhammer|hammer|#a86a3a|w|dmg 18 spd .92|5||dampf
Dynamitbündel|bomb|#d83a2a|w|dmg 22 range 4|5||dynamit
Gatling mit Gurt|gun|#c8963a|w|dmg 16 range 6 spd .82|5||gatling
Teslaspule|bolt|#8ac8ff|w|dmg 17 range 4|5||spule
Pickelhaube|helm|#3a3a44|a|arm 3|5||
Brustpanzer|armor|#8a9098|a|arm 6|5||
Taschenuhr|clock|#e8b83a|x|work 1.25|5||
Grubenlampe|lamp|#ffd86a|x|work 1.2|5|Leuchtend|
Schmierölkanne|bottle|#5a5a50|x|work 1.3|5||
Dosenfleisch|meat|#c86a5a|f|hp 1.1|56||
Schokolade|food|#6a3a24|f|hp 1.1 spd 1.03|56||
Bullpupgewehr|gun|#4a5446|w|dmg 23 range 7|6||bullpup
Antimaterialgewehr|gun|#3a3e44|w|dmg 34 range 10 spd .82|6||anti
Taktische Armbrust|crossbow|#3a3a40|w|dmg 20 range 7|6||armbrust
Compoundbogen|bow|#3a4a3a|w|dmg 19 range 7|6||bogen
Rauchgranate|bomb|#7a8a90|w|dmg 10 range 5|6||bombe
Schulterrakete|gun|#5a6a4a|w|dmg 38 range 7 spd .8|6||werfer
Machete|sword|#a8b2b8|w|dmg 16|56||machete
Einsatzschild|shield|#3a4a5a|a|arm 9 spd .95|6||
Nachtsichtgerät|glasses|#5ae07a|x|dmg 2|6|Nachtauge|
Erste-Hilfe-Tasche|bag|#e83a3a|x|hp 1.3|6|Heilkraft|
Drohne|ufo|#5a6068|x|work 1.3|6|Adleraugen|
Tablet|phone|#3a3a48|x|work 1.35|6||
Energieriegel|food|#c89a3a|f|hp 1.08 spd 1.06|67||
Pizza|food|#e8902a|f|hp 1.14|6||
Photonenklinge|sword|#5ae0ff|w|dmg 27|7|Leuchtend|photon
Ionengewehr|laser|#7a8aff|w|dmg 27 range 8|7||ionen
Teilchenkanone|laser|#ff5ad0|w|dmg 34 range 7 spd .85|7||teilchen
Magnetaxt|axe|#8ab0c8|w|dmg 25|7||axt
Nanodolch|dagger|#c8f0e8|w|dmg 23 spd 1.1|7||dolch
Antigravgranate|bomb|#8a5af0|w|dmg 30 range 5|7||orb
Blitzhandschuh|bolt|#ffe86a|w|dmg 22 range 4|7||handschuh
Exoskelett|armor|#b8ccd4|a|arm 11 dmg 4|7|Stark|
Tarnumhang|cloak|#6ac8b8|a|arm 4 spd 1.15|7||
Nanohelm|helm|#d8f0f4|a|arm 7|7||
Hologrammuhr|clock|#4ff0d8|x|work 1.4|7||
Heilspray|potion|#8affc8|x|hp 1.35|7|Heilkraft|
Algenriegel|food|#4ac07a|f|hp 1.15|7||
Nährwürfel|food|#d8e0f0|f|hp 1.18|7||
Mondsichel|axe|#d8e0ff|w|dmg 23|8||sense
Sonnenspeer|spear|#ffd24a|w|dmg 25 range 4|8|Leuchtend|glefe
Phönixbogen|bow|#ff7a2a|w|dmg 22 range 7|8|Feuerfest|feuerbogen
Donnerkeil|hammer|#8ad0ff|w|dmg 26|8||schnabel
Schattendolch|dagger|#5a3a7a|w|dmg 21 spd 1.15|8|Nachtauge|dolch
Kristallschwert|sword|#8af0e8|w|dmg 24|8||photon
Wurzelstab|staff|#6ac04a|w|dmg 18 range 6|8|Heilkraft|stab
Drachenschuppenpanzer|armor|#b83a4a|a|arm 11|8|Feuerfest|
Greifenfederumhang|cloak|#e8c87a|a|arm 4 spd 1.2|8||
Runenschild|shield|#6a8af0|a|arm 9|8||
Feenstaub|potion|#f8b0e8|x|spd 1.2 hp 1.1|8|Glückskind|
Orakelauge|eye|#a07af0|x|work 1.4|8|Adleraugen|
Ambrosia|food|#ffe08a|f|hp 1.25|8||
Elfenbrot|bread|#e8f0b8|f|hp 1.18|8||`;
const SONDER = { lanze: 'speer', sense: 'axt', feuerbogen: 'bogen', glefe: 'speer', schnabel: 'hammer', kette: 'keule', sichel: 'klinge', doppelaxt: 'axt', saegeblatt: 'dolch', saebel: 'klinge', dampf: 'gross', dynamit: 'bombe', gatling: 'mg', spule: 'schock', bullpup: 'sturm', anti: 'ziel', werfer: 'rohr', machete: 'klinge', photon: 'klinge', ionen: 'laser', teilchen: 'laser', orb: 'bombe', handschuh: 'schock' };
const NEU3 = []; for (const l of NEUITEM3.trim().split('\n')) { const [n, gl, c, slot, w, ep, tr, art] = l.split('|'); const alt = ITEMS.find(i => i.n === n); if (alt) { if (SONDER[art] && alt.slot === 'w') alt.bild = art, alt.art = SONDER[art]; continue; } NEU3.push(n); const m = {}, q = w.split(' '); for (let i = 0; i < q.length; i += 2) m[q[i]] = +q[i + 1]; const it = I_(n, gl, c, slot, m, [...ep].map(Number), tr || ''); if (art) { it.art = SONDER[art] || art; if (SONDER[art]) it.bild = art; } ITEMS.push(it); }
{ const w0 = waffenBild; waffenBild = function (d) { const a = d.bild || { Mammutstoßzahn: 'zahn', Kieferknochen: 'kiefer', Dornenkeule: 'dornen', Krallenhandschuh: 'kralle', Geweihspeer: 'geweih', Harpune: 'harpune', Compoundbogen: 'compound' }[d.n]; if (!a) return w0(d); const key = d.n + d.c + d.g; let r = waffC.get(key); if (r) return r; const P = new Pix(40, 22), c = d.c, l = lite(c, .3), k = dark(c, .3), H = '#7a4e2e', D = '#33303a', M = '#8f98a2', R = (x, y, w, h, f) => P.rect(x, y, w, h, f), L = (x, y, X, Y, f, w = 1) => P.line(x, y, X, Y, f, w); let gx = 7, gy = 12;
  ({ zahn() { for (let i = 0; i < 30; i++) { const y = 15 - Math.sin(i / 30 * 2.6) * 8, h = Math.max(1, 5 - i * .14); R(4 + i, y, 1, h, c); R(4 + i, y, 1, 1, '#fff'); } R(5, 12, 5, 6, H); gy = 15; },
    kiefer() { R(3, 11, 9, 4, c); for (let i = 0; i < 20; i++) R(11 + i, 12 - Math.sin(i / 20 * 3) * 4, 1, 4, c); for (let i = 0; i < 6; i++) R(13 + i * 3, 13 - Math.sin(i / 6 * 3) * 4, 2, 4, '#fff'); R(28, 5, 4, 8, c); },
    dornen() { R(2, 11, 12, 3, c); P.ell(13, 6, 17, 12, c); P.ell(15, 7, 10, 4, l); for (const [x, y] of [[14, 4], [20, 3], [26, 5], [30, 11], [26, 17], [20, 18], [14, 17]]) R(x, y, 2, 2, '#f0e8d0'); },
    kralle() { R(3, 8, 11, 9, c); R(3, 8, 11, 2, l); for (const y of [8, 11, 14]) { L(13, y + 1, 24, y, '#f4ecd4', 2); R(24, y, 3, 1, '#fff'); } },
    geweih() { R(1, 11, 25, 2, H); L(25, 12, 37, 12, c, 2); L(27, 12, 33, 5, c, 2); L(27, 12, 33, 19, c, 2); R(22, 10, 4, 4, '#a84a2a'); gx = 13; },
    harpune() { R(1, 11, 26, 2, H); R(26, 11, 11, 2, c); for (const x of [28, 31, 34]) { R(x, 9, 2, 2, c); R(x, 13, 2, 2, c); } L(4, 13, 20, 18, '#d8c8a0'); gx = 13; },
    lanze() { R(0, 11, 34, 2, d.n === 'Ritterlanze' ? '#f0e8dc' : H); if (d.n === 'Ritterlanze') { for (let i = 0; i < 26; i++) R(8 + i, 9 + i * .1, 1, 6 - i * .18, (i >> 2) % 2 ? c : '#f4ecdc'); P.ell(5, 6, 5, 12, '#e8b632'); gx = 5; } else gx = 9; R(34, 10, 3, 4, M); R(37, 11, 3, 2, '#fff'); },
    sense() { const s = d.n === 'Mondsichel'; R(1, 12, 27, 2, s ? '#8a90c8' : H); for (let i = 0; i < 19; i++) { const q = i / 19 * 2.3; R(27 + Math.sin(q) * 8 - i * .25, 12 - i * .58, 3, 2 + Math.sin(q) * 2, i % 4 ? c : l); } if (s) for (const [x, y] of [[16, 5], [20, 2], [35, 15]]) R(x, y, 2, 2, '#fff8c0'); gx = 9; },
    feuerbogen() { for (let i = -9; i <= 9; i++) R(17 - Math.round(i * i * .1), 11 + i, 2, 1, i % 4 ? c : l); L(9, 2, 9, 20, '#f0ead8'); R(5, 11, 20, 1, '#c8a878'); P.ell(22, 7, 10, 9, '#ff7a2a'); P.ell(24, 9, 6, 5, '#ffe28a'); if (d.n === 'Phönixbogen') { for (const s of [-1, 1]) { R(5, 11 + s * 9, 7, 2, '#ffd24a'); R(3, 11 + s * 7, 5, 2, '#ff5a2a'); } } gx = 16; },
    glefe() { R(1, 11, 24, 2, d.n === 'Sonnenspeer' ? '#e8a030' : H); if (d.n === 'Sonnenspeer') { P.ell(21, 6, 11, 11, c); P.ell(24, 9, 5, 5, '#fff8d0'); for (const [x, y] of [[25, 2], [25, 18], [18, 4], [18, 17]]) R(x, y, 2, 3, c); R(31, 10, 6, 3, '#fff0a0'); } else { for (let i = 0; i < 14; i++) R(24 + i, 9 + i * .12 - Math.sin(i / 14 * 3) * 2, 1, 5 - i * .2, i % 5 ? c : l); R(22, 8, 2, 8, M); } gx = 11; },
    schnabel() { const s = d.n === 'Donnerkeil'; R(2, 11, 23, 2, s ? '#5a6ab0' : H); R(20, 6, 7, 8, c); R(20, 6, 7, 2, l); for (let i = 0; i < 9; i++) R(20 - i, 7 + i * .5, 1, 5 - i * .5, c); R(27, 7, 3, 6, k); if (s) { L(28, 2, 31, 5, '#fff6a8', 1); L(31, 5, 29, 8, '#fff6a8'); L(29, 8, 35, 12, '#fff6a8'); L(14, 3, 18, 6, '#fff6a8'); } },
    kette() { R(2, 11, 14, 3, H); R(14, 10, 3, 5, M); for (let i = 0; i < 4; i++) R(18 + i * 2, 11 - i, 1, 2, M); P.ell(25, 3, 10, 10, c); P.ell(27, 4, 4, 3, l); for (const [x, y] of [[29, 0], [29, 13], [23, 7], [35, 7], [34, 2], [34, 12]]) R(x, y, 2, 2, l); },
    sichel() { R(3, 11, 7, 2, H); R(9, 9, 2, 6, '#e8b632'); for (let i = 0; i < 22; i++) R(11 + i, 11 - Math.sin(Math.max(0, i - 6) / 16 * 3) * 6, 1, 4, i % 6 ? c : l); gx = 6; },
    doppelaxt() { R(2, 11, 24, 2, H); for (let i = 0; i < 8; i++) { R(18 + i * .2 - i * .6, 10 - i, 5 + i * 1.1, 1, i > 5 ? l : c); R(18 + i * .2 - i * .6, 13 + i, 5 + i * 1.1, 1, i > 5 ? l : c); } R(19, 9, 5, 6, k); },
    saegeblatt() { R(2, 10, 9, 4, H); R(11, 9, 18, 4, c); R(11, 9, 18, 1, l); for (let i = 11; i < 28; i += 3) R(i, 13, 2, 2, c); },
    saebel() { R(3, 11, 7, 2, D); P.ell(1, 9, 11, 8, null); L(3, 15, 10, 15, '#e8b632', 2); R(10, 8, 2, 9, '#e8b632'); for (let i = 0; i < 25; i++) R(12 + i, 11 - Math.sin(i / 25 * 1.8) * 3 + (i > 18 ? (i - 18) * .2 : 0), 1, 3, i % 6 ? c : '#fff'); gx = 6; },
    dampf() { R(2, 11, 20, 3, H); R(18, 3, 13, 17, c); R(18, 3, 13, 2, l); R(31, 4, 3, 15, M); for (const y of [6, 15]) R(20, y, 2, 2, '#ffd24a'); R(8, 7, 9, 4, M); R(10, 3, 2, 4, D); P.ell(8, 0, 5, 4, '#e8e4dc'); },
    dynamit() { for (const y of [6, 10, 14]) { R(8, y, 17, 3, c); R(8, y, 17, 1, l); R(25, y, 1, 3, '#f0e0c0'); } R(13, 5, 3, 13, D); L(25, 10, 31, 4, '#d8c8a0'); P.ell(30, 1, 5, 5, '#ffd24a'); gx = 14; },
    gatling() { R(8, 8, 9, 8, c); R(8, 8, 9, 2, l); for (const y of [7, 10, 13]) { R(17, y, 19, 2, M); R(17, y, 19, 1, '#c8d0d8'); } R(22, 6, 2, 11, D); R(33, 6, 2, 11, D); R(3, 10, 6, 3, H); L(12, 16, 9, 21, D, 2); L(14, 16, 18, 21, D, 2); for (let i = 0; i < 5; i++) R(11 + i, 15 + i, 2, 2, '#ffd24a'); R(6, 4, 2, 6, D); R(4, 3, 5, 2, H); gx = 12; gy = 13; },
    spule() { R(5, 11, 11, 4, H); R(8, 14, 4, 6, H); for (let i = 0; i < 6; i++) R(16 + i * 2, 8, 1, 9, i % 2 ? '#d8863a' : '#a85a24'); R(28, 9, 3, 7, M); P.ell(30, 8, 8, 8, '#dff4ff'); L(35, 7, 38, 2, c); L(36, 15, 39, 19, c); gx = 10; gy = 14; },
    bullpup() { R(3, 8, 23, 6, c); R(3, 8, 23, 1, l); R(26, 10, 11, 2, D); R(10, 4, 12, 3, D); R(20, 5, 2, 1, '#8ad0f0'); R(6, 14, 4, 6, D); R(15, 14, 3, 5, D); R(3, 9, 2, 7, D); gx = 16; gy = 14; },
    anti() { R(14, 9, 20, 3, c); R(34, 8, 5, 5, D); R(3, 9, 12, 5, c); R(1, 8, 3, 8, D); R(11, 3, 12, 4, D); R(22, 4, 2, 2, '#8ad0f0'); R(13, 7, 2, 2, D); R(19, 7, 2, 2, D); R(14, 13, 4, 4, D); L(27, 12, 24, 20, M); L(27, 12, 31, 20, M); R(8, 13, 3, 6, D); gx = 10; gy = 14; },
    werfer() { R(3, 5, 29, 8, c); R(3, 5, 29, 2, l); R(1, 4, 3, 10, D); R(31, 4, 3, 10, D); P.ell(32, 6, 7, 6, '#d83a2a'); R(12, 1, 8, 4, D); R(19, 2, 2, 2, '#ff5a3a'); R(13, 13, 3, 7, D); R(22, 13, 3, 5, D); R(8, 7, 3, 4, '#ffd24a'); gx = 14; gy = 15; },
    machete() { R(2, 11, 9, 4, D); for (let i = 0; i < 24; i++) R(11 + i, 11 - i * .1, 1, Math.min(6, 4 + i * .12), i % 7 ? c : l); R(33, 8, 2, 3, null); gx = 6; },
    photon() { const kr = d.n === 'Kristallschwert'; R(2, 10, 9, 4, kr ? '#6a5aa0' : '#5a6068'); R(4, 11, 2, 2, '#ffd24a'); R(10, kr ? 7 : 9, 2, kr ? 10 : 6, kr ? '#b07af0' : M); R(12, 9, 24, 6, c); R(12, 11, 24, 2, '#ffffff'); if (kr) { R(18, 7, 4, 2, c); R(27, 15, 4, 2, c); R(36, 11, 2, 2, c); } gx = 6; },
    ionen() { R(4, 9, 20, 6, '#dfe6ea'); R(4, 13, 20, 2, M); for (let i = 0; i < 3; i++) { P.ell(22 + i * 5, 7, 5, 9, D); P.ell(23 + i * 5, 9, 3, 5, c); } R(8, 10, 11, 2, c); R(9, 15, 3, 5, D); R(10, 5, 9, 3, D); gx = 11; gy = 15; },
    teilchen() { P.ell(3, 3, 16, 16, '#dfe6ea'); P.ell(6, 6, 10, 10, D); P.ell(8, 8, 6, 6, c); R(18, 8, 13, 6, M); R(18, 8, 13, 1, '#fff'); R(30, 5, 4, 12, c); R(34, 7, 3, 8, '#fff'); R(20, 14, 3, 6, D); gx = 21; gy = 16; },
    orb() { P.ell(8, 4, 15, 15, D); P.ell(10, 6, 11, 11, c); P.ell(13, 8, 4, 4, '#fff'); R(6, 11, 19, 1, M); R(14, 1, 3, 3, M); gx = 15; },
    handschuh() { R(3, 8, 9, 8, D); R(12, 7, 8, 10, M); for (const y of [7, 10, 13]) R(20, y, 5, 2, M); P.ell(13, 9, 5, 5, c); L(25, 8, 30, 5, c); L(30, 5, 32, 10, c); L(32, 10, 38, 7, c); L(25, 14, 31, 17, '#fff'); gx = 9; },
    compound() { for (let i = -8; i <= 8; i++) R(19 - Math.round(i * i * .12), 11 + i, 3, 1, c); for (const y of [1, 18]) { P.ell(9, y, 5, 4, M); } L(11, 3, 7, 19, '#f0ead8'); L(11, 19, 8, 3, '#c8c8c8'); R(5, 11, 20, 1, '#d8d8d0'); R(25, 10, 3, 3, M); R(18, 8, 3, 7, D); R(22, 7, 2, 2, '#ff5a3a'); gx = 18; } })[a]();
  r = [P.shade(.18, .2).outline('#241824').canvas(), gx, gy]; waffC.set(key, r); return r; }; }
if (typeof W !== 'undefined' && W) syncWW();
