// Alle Spieldaten: Zeitalter, Biome, Pflanzen, Lebewesen, Eigenschaften, Gegenstände, Kräfte, Wetter, Gesetze.

const EPOCHS = [
  { n: 'Urzeit', y: 'Zeit der Saurier', col: '#8c9a3c', gov: ['Horde', 'Sippenrat'], sol: 'Keulenträger', cen: 'Feuerplatz', d: 'Saurier beherrschen das Land. Urmenschen leben in kleinen Horden.' },
  { n: 'Steinzeit', y: 'Eiszeitjäger', col: '#a8835a', gov: ['Stammesrat', 'Ältestenrat', 'Schamanin'], sol: 'Speerjäger', cen: 'Stammeszelt', d: 'Mammuts, Fellzelte und Jagd mit dem Speer.' },
  { n: 'Bronzezeit', y: 'Erste Städte', col: '#c9893d', gov: ['Priesterkönigtum', 'Palastherrschaft'], sol: 'Bronzekrieger', cen: 'Palast', d: 'Lehmhäuser, Äcker und die ersten Könige.' },
  { n: 'Antike', y: 'Säulen und Senat', col: '#c4553a', gov: ['Senat', 'Kaiserreich', 'Volksversammlung'], sol: 'Legionär', cen: 'Forum', d: 'Tempel, Straßen, Senate und Legionen.' },
  { n: 'Mittelalter', y: 'Burgen und Zünfte', col: '#8a5a9a', gov: ['Königtum', 'Lehnsherrschaft', 'Freie Stadt'], sol: 'Ritter', cen: 'Burg', d: 'Fachwerk, Ritter, Zünfte und der Zehnt.' },
  { n: 'Industriezeit', y: 'Dampf und Kohle', col: '#6f6b76', gov: ['Konstitutionelle Monarchie', 'Republik', 'Fabrikherren'], sol: 'Musketier', cen: 'Rathaus', d: 'Fabriken, Backstein, Kohle und Arbeitsrecht.' },
  { n: 'Moderne', y: 'Städte von heute', col: '#3f7fa8', gov: ['Demokratie', 'Bundesrepublik', 'Militärregierung'], sol: 'Soldat', cen: 'Stadtverwaltung', d: 'Hochhäuser, Naturschutz und Grundrechte.' },
  { n: 'Zukunft', y: 'Kuppeln und Maschinen', col: '#39a99e', gov: ['Planetenrat', 'KI-Verwaltung', 'Konzernrat'], sol: 'Laserwache', cen: 'Kernkuppel', d: 'Roboter, Kuppelstädte und Besuch aus dem All.' },
  { n: 'Sagenzeit', y: 'Drachen und Magie', col: '#5b4a9a', gov: ['Hochkönigtum', 'Magierzirkel', 'Drachenrat'], sol: 'Klingenwächter', cen: 'Zauberburg', d: 'Elfen, Zwerge, Orks, Drachen und Zauber.' },
];

// t Temperatur, m Feuchte (Mittelpunkt im Klimaraum). fert: wie schnell Futter nachwächst
const BIOMES = [
  { k: 'w', n: 'Wiese', c: ['#7fb84a', '#74ad43', '#8cc456'], t: .52, m: .42, fert: 1.2, pl: ['Gänseblümchen', 'Mohn', 'Hohes Gras', 'Beerenbusch', 'Eiche', 'Apfelbaum'], den: .09 },
  { k: 'l', n: 'Laubwald', c: ['#5d9e41', '#54933a', '#69aa4b'], t: .5, m: .62, fert: 1.1, pl: ['Eiche', 'Buche', 'Birke', 'Ahorn', 'Kirschbaum', 'Farn', 'Beerenbusch'], den: .42 },
  { k: 'n', n: 'Nadelwald', c: ['#4b8052', '#437649', '#568c5c'], t: .28, m: .58, fert: .8, pl: ['Fichte', 'Tanne', 'Kiefer', 'Farn', 'Fliegenpilz', 'Mammutbaum'], den: .44 },
  { k: 'd', n: 'Dschungel', c: ['#3a8f3e', '#328437', '#469c47'], t: .84, m: .82, fert: 1.5, pl: ['Urwaldriese', 'Bananenpalme', 'Baumfarn', 'Bambus', 'Orchidee', 'Farn'], den: .52 },
  { k: 's', n: 'Savanne', c: ['#c9b04e', '#bfa546', '#d3bb5b'], t: .78, m: .36, fert: .9, pl: ['Akazie', 'Baobab', 'Savannengras', 'Dornbusch'], den: .12 },
  { k: 'u', n: 'Wüste', c: ['#e8cd84', '#e0c378', '#efd894'], t: .86, m: .1, fert: .28, pl: ['Säulenkaktus', 'Kugelkaktus', 'Dattelpalme', 'Dornbusch', 'Toter Baum'], den: .045 },
  { k: 't', n: 'Tundra', c: ['#a3a878', '#989e6e', '#aeb385'], t: .14, m: .4, fert: .55, pl: ['Zwergweide', 'Moosbeere', 'Wollgras', 'Findling'], den: .08 },
  { k: 'e', n: 'Eiswüste', c: ['#e9f3f5', '#dcebef', '#f4fafa'], t: .02, m: .5, fert: .12, pl: ['Eiskristall', 'Verschneite Fichte'], den: .03 },
  { k: 'm', n: 'Sumpf', c: ['#66804a', '#5b7542', '#6f8a50'], t: .62, m: .92, fert: 1.0, pl: ['Trauerweide', 'Mangrove', 'Schilf', 'Sumpfdotter', 'Toter Baum'], den: .28 },
  { k: 'b', n: 'Bergland', c: ['#9a9284', '#8e8678', '#a69e90'], t: .35, m: .3, fert: .45, pl: ['Kiefer', 'Findling', 'Edelweiß', 'Kohleader', 'Eisenader', 'Kupferader'], den: .1 },
  { k: 'v', n: 'Vulkanland', c: ['#574a4e', '#4c4045', '#64555a'], t: .95, m: .15, fert: .2, pl: ['Toter Baum', 'Obsidian', 'Feuerlilie', 'Goldader'], den: .07 },
  { k: 'p', n: 'Pilzwald', c: ['#8a6a96', '#7e5f8a', '#9777a3'], t: .4, m: .85, fert: 1.0, pl: ['Riesenpilz', 'Blaukappe', 'Leuchtpilz', 'Fliegenpilz', 'Zauberkristall'], den: .3 },
];
const BI = {}; BIOMES.forEach((b, i) => BI[b.k] = i);

// val: Rohstoff beim Ernten. wood/food/stone/metal/gold. burn: brennt
const P_ = (n, kind, c1, c2, val, o = {}) => ({ n, kind, c1, c2, val, burn: !['stein', 'kristall', 'riff', 'huegel'].includes(kind), ...o });
const PLANTS = [null,
  P_('Eiche', 'laub', '#4f9438', null, 'wood'), P_('Buche', 'laub', '#6aa83f', null, 'wood', { s: 1.1 }), P_('Birke', 'laub', '#93bd4e', null, 'wood', { trunk: '#e9e4d6', s: .9 }), P_('Ahorn', 'laub', '#d9762f', '#e8a23c', 'wood', { trunk: '#5f4433' }),
  P_('Kirschbaum', 'laub', '#f0a3bd', '#fbd9e4', 'wood', { s: .95 }), P_('Apfelbaum', 'laub', '#5fa03c', '#d9362f', 'food', { s: .95 }), P_('Olivenbaum', 'laub', '#8b9c5f', '#4c5a34', 'food', { s: .8 }), P_('Orangenbaum', 'laub', '#4c9440', '#f39a2c', 'food', { s: .85 }), P_('Urwaldriese', 'laub', '#2f7d35', '#4aa04a', 'wood', { s: 1.4, trunk: '#5f4433' }),
  P_('Fichte', 'nadel', '#35714a', null, 'wood'), P_('Tanne', 'nadel', '#2d6341', null, 'wood', { s: 1.2 }), P_('Kiefer', 'nadel', '#4c8250', null, 'wood', { s: .8, trunk: '#9a5a3a' }), P_('Mammutbaum', 'nadel', '#3d7a48', null, 'wood', { s: 1.45, trunk: '#94472f' }), P_('Verschneite Fichte', 'nadel', '#3f7664', '#f4fafa', 'wood'),
  P_('Kokospalme', 'palme', '#4fa344', '#7a4a2a', 'food'), P_('Dattelpalme', 'palme', '#6a9c42', '#a8542a', 'food', { s: .85 }), P_('Bananenpalme', 'palme', '#45a53c', '#f2cf3d', 'food', { s: .8, trunk: '#6d8a3f' }),
  P_('Akazie', 'schirm', '#7fa03e', null, 'wood'), P_('Baobab', 'baobab', '#7f9c44', null, 'wood', { trunk: '#a5795a' }), P_('Trauerweide', 'weide', '#7fa651', null, 'wood'), P_('Mangrove', 'wurzel', '#4b8a4a', null, 'wood', { water: 1 }), P_('Bambus', 'bambus', '#8fbf4b', '#5d9e41', 'wood'),
  P_('Toter Baum', 'tot', '#8a7768', null, 'wood'), P_('Baumfarn', 'farn', '#48a047', null, 'wood', { s: 1.6 }), P_('Farn', 'farn', '#58a545', null, 'food'), P_('Beerenbusch', 'busch', '#4f9438', '#d8344a', 'food'), P_('Moosbeere', 'busch', '#7c8a4a', '#c23a5a', 'food', { s: .75 }), P_('Dornbusch', 'busch', '#a39a52', '#6f6a35', 'food', { s: .8 }), P_('Zwergweide', 'busch', '#8a9a55', null, 'food', { s: .9 }),
  P_('Säulenkaktus', 'kaktus', '#5c9a4c', null, 'food'), P_('Kugelkaktus', 'kaktus', '#6fa552', '#ee5f8a', 'food', { s: .65 }), P_('Hohes Gras', 'halm', '#6faa3f', '#b7c95a', 'food'), P_('Savannengras', 'halm', '#c4a345', '#e6cc74', 'food'), P_('Schilf', 'halm', '#7f9c4e', '#7a4a2a', 'food', { s: 1.2, water: 1 }), P_('Wollgras', 'halm', '#99a068', '#f7f5ea', 'food', { s: .7 }), P_('Weizen', 'halm', '#d6ad3f', '#f2d56b', 'food', { s: 1.1 }), P_('Mais', 'halm', '#64a040', '#f2cb3d', 'food', { s: 1.4 }),
  P_('Gänseblümchen', 'blume', '#ffffff', '#f5c832', 'food'), P_('Mohn', 'blume', '#e2362f', '#33242a', 'food'), P_('Sonnenblume', 'blume', '#f6c22f', '#6b4526', 'food'), P_('Tulpe', 'blume', '#ee5f8a', '#ffd9e6', 'food'), P_('Lavendel', 'blume', '#9a7ad0', '#d9c8f2', 'food'), P_('Orchidee', 'blume', '#d95ac0', '#ffe28a', 'food'), P_('Edelweiß', 'blume', '#f4f6ee', '#e0c95a', 'food'), P_('Sumpfdotter', 'blume', '#f2c12e', '#fff0a8', 'food'), P_('Feuerlilie', 'blume', '#ff6a2a', '#ffd24a', 'food', { burn: false }),
  P_('Riesenpilz', 'pilz', '#c9504a', '#f7ead2', 'food', { s: 1.7 }), P_('Fliegenpilz', 'pilz', '#d8342f', '#ffffff', 'food', { s: .8 }), P_('Blaukappe', 'pilz', '#4a78c0', '#bfe0f5', 'food', { s: 1.35 }), P_('Leuchtpilz', 'pilz', '#5fd0a0', '#eafff0', 'food', { s: 1, glow: 1 }),
  P_('Koralle', 'riff', '#f06a6a', '#f5a34a', 'food', { water: 1 }), P_('Seetang', 'halm', '#3f8a55', '#6ab06a', 'food', { water: 1, burn: false }),
  P_('Findling', 'stein', '#9b978f', null, 'stone'), P_('Obsidian', 'stein', '#3d3346', '#7a6a96', 'stone'), P_('Kohleader', 'stein', '#7d7a78', '#25222a', 'metal'), P_('Eisenader', 'stein', '#94908a', '#c9724a', 'metal'), P_('Kupferader', 'stein', '#94908a', '#4fb08e', 'metal'), P_('Goldader', 'stein', '#8f8b84', '#ffd24a', 'gold'), P_('Eiskristall', 'kristall', '#a9dcee', '#d8f2f8', 'stone'), P_('Zauberkristall', 'kristall', '#b06ae0', '#7ad0f0', 'gold', { glow: 1 }),
  P_('Ameisenhügel', 'huegel', '#a8703f', '#2b1d1a', null, { nest: 'Ameise', s: .8 }), P_('Termitenhügel', 'huegel', '#c08a52', '#5a3a22', null, { nest: 'Termite', s: 1.1 }), P_('Bienenstock', 'stock', '#e8b23a', '#c98a2a', 'food', { nest: 'Honigbiene' }), P_('Vogelnest', 'nest', '#9a6e42', '#6b4526', null, { nest: 'Spatz' }), P_('Biberburg', 'huegel', '#8a5f38', '#5a3a22', null, { nest: 'Biber', s: 1, water: 1 }),
];
const PI = {}; PLANTS.forEach((p, i) => { if (p) PI[p.n] = i; });

/* ---------- Lebewesen ----------
 Name|Bauplan|Größe 1-10|Farbe1|Farbe2|Merkmale|Kost|Lebensraum|Zeitalter
 Kost: h Pflanzen, c Fleisch, o alles, p Plankton/Licht, m Strom (Maschinen), x braucht nichts
 Lebensraum: Biom-Buchstaben, f Flachwasser, o Ozean, a überall an Land. Zeitalter: Ziffern, * = 1-8 */
const RAW = `
Hirsch|quad|5|#a8693a|#e8cfa0|HGw|h|lnw|*
Reh|quad|3|#b87a45|#f0dcb4|Gw|h|lw|*
Elch|quad|8|#6f4c35|#9a7352|HG|h|nt|*
Rentier|quad|5|#8f7a64|#e8e0d0|HGw|h|te|*
Wildschwein|quad|4|#5a4538|#8a7060|KkWL|o|lm|*
Hausschwein|quad|4|#f0a8a0|#d98880|kL|o|w|2345678
Kuh|quad|6|#f4eee2|#4a3a34|Ph|h|w|2345678
Schaf|quad|4|#f2ede0|#3a3034|WkQ0|h|wb|2345678
Ziege|quad|3|#d8cbb8|#8a7a68|h|h|bw|*
Pferd|quad|6|#8a5430|#33231c|GMB|h|wst|*
Esel|quad|5|#8d8a88|#e8e2d8|Ew|h|wu|2345678
Zebra|quad|6|#f5f2ea|#2b2730|SG|h|s|*
Giraffe|quad|8|#e8b552|#a86a34|NGP|h|s|*
Elefant|quad|10|#8f8f98|#c9c9d0|REK|h|sd|*
Nashorn|quad|8|#8a8782|#b5b1aa|Ok|h|s|*
Nilpferd|quad|8|#8a6f7c|#c99aa0|kL|h|mf|*
Büffel|quad|7|#4b3a34|#2b2126|hW|h|sw|*
Bison|quad|8|#6b4630|#3a261c|hMW|h|wt|*
Gazelle|quad|3|#d9a05a|#ffffff|Ghw|h|s|*
Antilope|quad|4|#c08a50|#f5e8d0|Ghw|h|su|*
Gnu|quad|6|#6a6068|#33292e|hMG|h|s|*
Kamel|quad|7|#c9985a|#a87a42|UNG2|h|u|*
Dromedar|quad|7|#d6ab6c|#b88a4e|UNG|h|u|*
Lama|quad|5|#efe0c4|#a87a5a|NWE|h|bs|*
Steinbock|quad|4|#9c8268|#5a4636|h|h|b|*
Löwe|quad|6|#d9a349|#8a4f26|MJ|c|s|*
Tiger|quad|6|#ea8a30|#2b2024|SJw|c|dl|*
Leopard|quad|5|#e3b055|#4a3224|PJ|c|sd|*
Gepard|quad|4|#e8bd62|#3a2a22|PJG|c|s|*
Jaguar|quad|5|#d99a3c|#3a2620|PJ|c|dm|*
Schwarzer Panther|quad|5|#2f2a38|#4a4458|JA|c|d|*
Puma|quad|5|#c08c5c|#ecd9ba|Jw|c|bn|*
Luchs|quad|4|#b88f62|#6b4e36|PE|c|nl|*
Schneeleopard|quad|5|#dcdfe0|#6a6c78|PB|c|be|*
Wolf|quad|4|#7f8288|#c9ccd0|Bw|c|nltw|*
Polarwolf|quad|4|#edf1f2|#b9c4ca|B|c|te|*
Fuchs|quad|3|#e0702c|#fff3e0|Bw|c|lwn|*
Polarfuchs|quad|3|#f3f6f6|#c4d0d6|BE|c|et|*
Wüstenfuchs|quad|2|#ecc987|#fff3e0|BE|c|u|*
Schakal|quad|3|#b8925c|#6a5442|BE|c|su|*
Hyäne|quad|4|#a8906c|#4f4034|P|c|s|*
Hund|quad|3|#b57b48|#f0dcc0|Jw|o|w|12345678
Katze|quad|2|#8a8a90|#4a4a52|SJ|c|wl|2345678
Braunbär|quad|7|#7a4d30|#a87850|k|o|lnb|*
Eisbär|quad|8|#f6f5ec|#d6dcd8|kL|c|e|*
Schwarzbär|quad|6|#33303a|#a88a6a|k|o|nl|*
Panda|quad|6|#f5f3ec|#2b2830|kP|h|db|*
Dachs|quad|3|#6a6a70|#f0f0ec|kS|o|l|*
Waschbär|quad|3|#7c7a7e|#35323a|SBk|o|l|*
Hase|quad|1|#b09070|#f5ecdc|Ew|h|wl|*
Schneehase|quad|1|#f2f5f5|#b9c4ca|E|h|et|*
Eichhörnchen|quad|1|#c4602c|#fff0dc|Bw|h|ln|*
Maus|quad|1|#9a8a80|#e0c0b8|J|h|wl|*
Ratte|quad|1|#6a625e|#d8a8a0|J|o|wm|*
Igel|quad|2|#8a6a4c|#e8d0ac|Yk|o|lw|*
Stachelschwein|quad|3|#5a4a44|#f0e6d0|Yk|h|s|*
Biber|quad|3|#7a4e32|#3f2a20|kD|h|mlf|*
Otter|quad|2|#7d5a42|#d8bc98|kJw|c|fm|*
Maulwurf|quad|1|#3f3a44|#e8a8a0|kL|o|w|*
Erdmännchen|quad|1|#d0a868|#6a5038|J|o|us|*
Ameisenbär|quad|4|#6f6058|#2f282c|LBk|c|sd|*
Gürteltier|quad|3|#c9a184|#a87a62|CkL|o|su|*
Faultier|ape|3|#9a8a68|#e0d0a8||h|d|*
Schimpanse|ape|4|#3a3034|#d8a888||o|d|*
Gorilla|ape|7|#35333c|#6a6670||h|d|*
Orang-Utan|ape|6|#c4602c|#8a6a60||h|d|*
Kapuzineraffe|ape|2|#6b4a34|#f0dcc0|J|o|d|*
Pavian|ape|4|#9a8a60|#d87a7a|J|o|s|*
Känguru|thero|5|#b8875a|#ecd6b0|w|h|su|*
Koala|ape|2|#9a9ca4|#f0f0f0||h|ls|*
Tapir|quad|5|#3f3a42|#eeeeee|Lk|h|d|*
Fledermaus|ptero|1|#4a3f4c|#6a5a6c||c|lbp|*
Spatz|bird|1|#a87a50|#6a4a34|w|h|wl|*
Taube|bird|2|#a9b0ba|#6f7a8a||h|wl|2345678
Krähe|bird|2|#2f2d38|#2f2d38||o|wln|*
Eule|bird|3|#9a7a56|#e8d6b0|P|c|ln|*
Schneeeule|bird|3|#f5f6f4|#d0d6d8|P|c|et|*
Adler|bird|4|#6a462c|#f7f3e8||c|bn|*
Falke|bird|3|#6f7688|#d9c9a8|S|c|bw|*
Geier|bird|4|#4a3c38|#e0a8a0|N|c|us|*
Papagei|bird|2|#e2362f|#2f7fd0|J|h|d|*
Tukan|bird|2|#2b2830|#fff3d0|L|h|d|*
Kolibri|bird|1|#35b07a|#d8349a|L|h|d|*
Flamingo|bird|4|#f58aa8|#f7b0c4|NG|h|mf|*
Storch|bird|4|#f7f5ee|#2b2830|NGL|c|mw|*
Kranich|bird|4|#b9c0c6|#d8342f|NG|o|mt|*
Pelikan|bird|4|#f7f3e6|#e8c06a|L|c|f|*
Möwe|bird|2|#f5f7f7|#a9b4bc|w|c|fo|*
Pfau|bird|4|#2f6fb8|#35a878|JT|h|dl|*
Schwan|bird|4|#ffffff|#ffffff|N|h|fm|*
Ente|bird|2|#8a7a64|#2f7a4c||o|fm|*
Gans|bird|3|#e9e6dc|#8a8478|N|h|wm|2345678
Huhn|bird|2|#f2e2c4|#f2e2c4|Tq|h|w|2345678
Truthahn|bird|4|#5a3f34|#c9504a|JTq|h|l|*
Strauß|bird|6|#33303a|#e8b8a8|NGq|h|s|*
Emu|bird|5|#6f5c4c|#4a6a8a|NGq|h|su|*
Pinguin|bird|3|#2b2f3e|#f5f5f0|qk|c|ef|*
Specht|bird|2|#2f2d34|#e2362f|T|c|ln|*
Kiwi|bird|2|#7d6248|#a88a66|Lq|o|d|*
Frosch|frog|1|#5fa83f|#c4dc6a||c|mf|*
Pfeilgiftfrosch|frog|1|#2f7fe0|#1b1b28|P|c|d|*
Ochsenfrosch|frog|3|#6a8a3a|#d8d08a|P|c|m|*
Kröte|frog|2|#8a7450|#5a4a34|P|c|ml|*
Salamander|snake|1|#2b2830|#f2b632|S|c|ml|*
Schildkröte|turtle|3|#8aa050|#6b6a38||h|wm|*
Riesenschildkröte|turtle|6|#8a8a62|#5f5a44||h|sd|*
Meeresschildkröte|turtle|4|#7fae80|#4a7a62||h|fo|*
Krokodil|quad|7|#5c7a42|#43592f|kLJY|c|mf|*
Alligator|quad|7|#46583c|#33422c|kLJ|c|m|*
Komodowaran|quad|5|#6f6a54|#8f8a70|kLJ|c|ds|*
Leguan|quad|2|#6fa84a|#4a7a34|kJY|h|d|*
Chamäleon|quad|2|#55b85a|#e8c83a|kJS|c|d|*
Gecko|quad|1|#e8a052|#c4602c|kJP|c|ud|*
Kobra|snake|3|#b08a4c|#6a4c2a|V|c|us|*
Klapperschlange|snake|3|#c4a070|#7a5a3c|P|c|u|*
Python|snake|6|#a88a4a|#5a4228|P|c|d|*
Kreuzotter|snake|2|#8a8478|#33303a|S|c|lm|*
Anakonda|snake|8|#5f7040|#2f3a22|P|c|dm|*
Ameise|bug|1|#4a2a24|#6a3a2e||o|wlds|*
Termite|bug|1|#d8b078|#a8703f||h|s|*
Honigbiene|bug|1|#f0b52e|#3a2a22|FS|h|wl|*
Hornisse|bug|1|#e88a24|#6a2a1c|FS|c|l|*
Schmetterling|bug|1|#33303a|#f08a2c|FP|h|wld|*
Morphofalter|bug|1|#2b2830|#3f8af0|FP|h|d|*
Libelle|bug|1|#35a0a8|#2f6a7a|F|c|mf|*
Marienkäfer|bug|1|#e2362f|#1b1b22|P|c|w|*
Hirschkäfer|bug|2|#5a2f24|#33201c|X|h|l|*
Mistkäfer|bug|1|#33303f|#4a4860||h|su|*
Heuschrecke|bug|1|#8ab83f|#6a9430||h|ws|*
Skorpion|bug|2|#a8703a|#6a4226|XJ|c|u|*
Tausendfüßler|snake|1|#7a3a28|#e88a3c|S|h|dl|*
Vogelspinne|spider|2|#5a3c34|#33242a||c|du|*
Kreuzspinne|spider|1|#b08048|#6a4a30|P|c|l|*
Schnecke|turtle|1|#d8bc8c|#a86a44||h|wm|*
Krabbe|crab|1|#e2552f|#f08a4a||o|f|*
Hummer|crab|3|#b8302c|#d84a3a||o|fo|*
Einsiedlerkrebs|crab|1|#e89060|#e8dcc0|C|o|f|*
Hering|fish|1|#a9c4d0|#6f8fa4||p|fo|*
Karpfen|fish|2|#b8924a|#d8b870||h|f|*
Lachs|fish|2|#e08a78|#a8b0b4||c|fo|*
Hecht|fish|3|#7a9050|#c4c88a|PL|c|f|*
Clownfisch|fish|1|#f5802a|#ffffff|S|p|f|*
Doktorfisch|fish|1|#2f6fe0|#f2d03a||h|f|*
Kugelfisch|fish|2|#e8d06a|#8a6a3c|P|o|f|*
Thunfisch|fish|4|#3f5f8a|#c9d6dc|w|c|o|*
Schwertfisch|fish|5|#35507a|#b9c8d4|Iw|c|o|*
Rochen|fish|4|#8a7a64|#c4b496|k|c|fo|*
Piranha|fish|1|#6a7a84|#d8403a|w|c|f|*
Weißer Hai|fish|7|#7f8f9a|#eef2f2|wT|c|o|*
Hammerhai|fish|6|#8f9a94|#dfe6e2|wT|c|o|*
Walhai|fish|9|#4a6a88|#dfeaf0|PT|p|o|*
Delfin|fish|5|#7a9ab0|#e6eef2|wTL|c|fo|*
Orca|fish|7|#22222c|#f7f7f4|wTP|c|oe|*
Blauwal|fish|10|#4a6f94|#a9c0d0|w|p|o|*
Pottwal|fish|9|#6a6a74|#9a9aa2||c|o|*
Narwal|fish|5|#a9b4bc|#6a7480|IP|c|oe|*
Seehund|fish|4|#8f9298|#5a5c64|P|c|fe|*
Walross|quad|7|#a8745a|#c99478|Kk|c|ef|*
Seepferdchen|snake|1|#f2b83a|#d8842a|S|p|f|*
Krake|squid|4|#c9503f|#e88a6a|P|c|fo|*
Riesenkalmar|squid|9|#b04a5a|#e09a9a||c|o|*
Qualle|squid|2|#e6b8ea|#b88ad8|g|p|fo|*
Anglerfisch|fish|3|#4a3a44|#7a5a5a|A|c|o|*
Aal|snake|3|#5a6248|#8a8a62||c|f|*
Mammut|quad|10|#7a4c30|#4f3020|RKWE|h|te|18
Säbelzahnkatze|quad|6|#c99455|#6a4a30|KP|c|tw|1
Wollnashorn|quad|8|#8a6244|#5f4230|OWk|h|te|1
Höhlenbär|quad|8|#6b4a34|#94704e|kW|o|bn|1
Riesenfaultier|ape|8|#9a7a50|#c4a878||h|wl|1
Riesenhirsch|quad|8|#84583a|#c9a888|HGw|h|wl|1
Höhlenlöwe|quad|7|#d0ac74|#a88454|J|c|tb|1
Dodo|bird|3|#8f949a|#d8c8a0|q|h|dl|12345
Auerochse|quad|8|#4a332a|#2f201c|h|h|wl|1234
Riesengürteltier|quad|7|#a89070|#7f6a50|CkD|h|s|1
Terrorvogel|bird|7|#5a6a8a|#c9503f|NGTq|c|s|1
Moa|bird|7|#7a5c40|#5a4430|NGq|h|l|1234
Tyrannosaurus|thero|10|#7a6a3a|#4f4426|S|c|dwl|0
Velociraptor|thero|4|#b8703a|#5a3a3a|SW|c|us|0
Spinosaurus|thero|9|#7a8a5a|#c4603a|Z|c|mf|0
Allosaurus|thero|8|#8f6a44|#5f4430|P|c|sw|0
Dilophosaurus|thero|5|#5f9a5a|#e2552f|T|c|dl|0
Compsognathus|thero|1|#8fb04a|#5a7a34|S|c|dl|0
Iguanodon|thero|7|#6f9a54|#c9d08a|w|h|lw|0
Parasaurolophus|thero|7|#c98a4a|#8a4a3a|T|h|lm|0
Pachycephalosaurus|thero|5|#a87a5a|#d8b88a|T|h|bw|0
Gallimimus|thero|4|#c4a86a|#8a6a44|w|o|su|0
Triceratops|quad|8|#8a8a5a|#c4704a|hOVk|h|wl|0
Styracosaurus|quad|7|#a87a50|#d85a3f|OVYk|h|w|0
Stegosaurus|quad|8|#7a8a4a|#d8703a|QkD|h|lw|0
Ankylosaurus|quad|7|#a08a5a|#6f5a3a|CkD|h|su|0
Brachiosaurus|quad|10|#7a94a0|#a9c0c4|NJ|h|dl|0
Diplodocus|quad|10|#8fa068|#c4cc9a|NJw|h|wm|0
Dimetrodon|quad|6|#a8603f|#e8a44a|ZkJ|c|mu|0
Oviraptor|thero|3|#5a9aa0|#e8c04a|WT|o|u|0
Pteranodon|ptero|6|#b08a62|#8a5a44|T|c|bf|0
Quetzalcoatlus|ptero|9|#c9a87a|#a8543f||c|bs|0
Archaeopteryx|bird|2|#4a6a7a|#c9703a|J|c|l|0
Mosasaurus|fish|9|#4a6a7a|#b9ccd0|wL|c|o|0
Plesiosaurus|fish|8|#5f8a94|#a9c4c4|N|c|o|0
Ichthyosaurus|fish|5|#5a6f94|#c4d0dc|wLT|c|fo|0
Megalodon|fish|10|#6f7a84|#e6e9e6|wT|c|o|01
Trilobit|bug|2|#8a6a4c|#5a4230|S|p|f|0
Ammonit|squid|2|#e8b88a|#c4704a|S|p|fo|0
Riesenlibelle|bug|4|#4a9a6a|#2f6a7a|F|c|md|0
Riesentausendfüßler|snake|6|#7a4a2c|#c9803f|S|h|dl|0
Quastenflosser|fish|4|#4f6a94|#a9b8d0|P|c|o|012345678
Drache|dragon|9|#c4352f|#f0a324|A|c|vb|8
Eisdrache|dragon|9|#8ccbe6|#e8f8ff||c|e|8
Walddrache|dragon|7|#3f9a54|#c4d05a|P|c|dl|8
Einhorn|quad|6|#fdf6fb|#e08ad0|IGM|h|wlp|8
Pegasus|quad|6|#f7f7fa|#c4d4f0|FGM|h|wb|8
Greif|quad|7|#c98f45|#f5ead2|FJ|c|b|8
Zerberus|quad|7|#3a2a34|#c4352f|3AJ|c|v|8
Hydra|quad|9|#3f7a6a|#a8c85a|3NkJ|c|m|8
Phönix|bird|5|#f0642a|#ffd24a|JT|p|v|8
Basilisk|snake|7|#5a8a3a|#d8c84a|VS|c|mu|8
Yeti|ape|8|#eef4f6|#a9c4d4||o|e|8
Troll|ape|8|#6f8a5a|#a8b48a|h|o|bm|8
Minotaurus|ape|7|#6b4430|#c4946a|h|o|b|8
Zentaur|quad|6|#94603a|#e8b890|NG|h|w|8
Waldgeist|ghost|3|#a8e0a0|#5fb87a||x|lp|8
Gespenst|ghost|4|#e6ecf5|#b0bcd8||x|mp|8
Irrlicht|ghost|1|#7af0e0|#e0fffa||p|mp|8
Feuergeist|ghost|3|#ff7a2a|#ffd24a|Y|x|v|8
Schleim|slime|3|#6ad06a|#3f9a4a||o|mp|8
Lavaschleim|slime|4|#f0602a|#ffd24a|P|x|v|8
Pilzschleim|slime|2|#d86a8a|#fff0e0|P|h|p|8
Golem|bot|7|#8f8b84|#5fd0a0||x|b|8
Riesenspinne|spider|7|#3a3040|#8a4a9a|P|c|pl|8
Seeschlange|snake|10|#2f7a8a|#a8e0c4|SV|c|o|8
Kraken|squid|10|#6a3a7a|#c48ad0||c|o|8
Wolpertinger|quad|2|#a88050|#f0dcb8|HEF|h|ln|8
Skelettkrieger|ape|4|#efe8d8|#33242a||c|mv|8
Haushaltsroboter|bot|3|#e4ecee|#39c0b4||m|w|7
Wachroboter|bot|6|#5a6470|#ff5b4a|Xh|m|a|7
Lieferdrohne|bot|2|#f0f3f3|#f5a32a|F|m|a|7
Kampfdrohne|bot|4|#3a4450|#ff3a3a|F|m|a|7
Robohund|quad|3|#c4ccd0|#39c0b4|AJ|m|w|7
Roboterbiene|bug|1|#d0d8dc|#39c0b4|F|m|wl|7
Kampfläufer|thero|9|#7a858f|#ff5b4a|SA|m|a|7
Neonqualle|squid|4|#5af0e0|#f06ad8|g|p|fo|7
Mutantenratte|quad|4|#8a9a4a|#e07ab0|JAY|o|m|7
Marsschleim|slime|3|#b05ae0|#7af0c0|P|x|uv|7
Alienkäfer|bug|5|#6a3ab0|#a0f05a|XS|c|up|7
Klon-Mammut|quad|9|#94603e|#d8ecf0|RKWE|h|te|7
Mensch|human|5|#f0bd94|#8a5638||o|wlsn|012345678
Neandertaler|human|5|#dba27a|#a86f4c|b|o|tnb|1
Elf|human|5|#f7dcc0|#c9e0b0|e|o|lp|8
Zwerg|human|3|#e8a880|#b87650|b|o|b|8
Ork|human|7|#7a9a4a|#5a7a3a|t|o|sv|8
Goblin|human|3|#8fb84a|#6a943a|e|o|mp|8
Echsenvolk|human|5|#5fa06a|#3f7a54|r0|o|mu|08
Katzenvolk|human|4|#e0a860|#a86a3c|c|o|sd|8
Pilzvolk|human|3|#f2e2c8|#d0483f|p|o|p|8
Androide|human|5|#cfd8dc|#9aa8b0|m0|m|wu|7
Marsianer|human|4|#8fdc7a|#5fb060|a0|o|uv|7`;
const FLY = new Set('Fledermaus,Phönix,Pegasus,Greif,Drache,Eisdrache,Walddrache,Lieferdrohne,Kampfdrohne,Roboterbiene,Wolpertinger,Irrlicht'.split(','));
const VENOM = new Set('Pfeilgiftfrosch,Kobra,Klapperschlange,Kreuzotter,Skorpion,Vogelspinne,Hornisse,Riesenspinne,Basilisk,Komodowaran,Kugelfisch,Alienkäfer'.split(','));
const FIREP = new Set('Drache,Phönix,Feuergeist,Lavaschleim,Zerberus'.split(','));
const ICEP = new Set('Eisdrache,Yeti'.split(','));
const HERD = new Set('Hirsch,Rentier,Kuh,Schaf,Pferd,Zebra,Gazelle,Antilope,Gnu,Bison,Büffel,Elefant,Wolf,Polarwolf,Hyäne,Löwe,Mammut,Velociraptor,Hering,Piranha,Pinguin,Gans,Ente,Flamingo,Gallimimus,Compsognathus,Parasaurolophus,Triceratops,Delfin,Ameise,Kampfdrohne'.split(','));
function makeSpecies(o) {
  const s = o.size, meat = o.diet === 'c';
  o.civ = o.plan === 'human';
  o.fly = o.fly ?? (FLY.has(o.name) || o.plan === 'ptero' || (o.plan === 'bird' && !o.feat.includes('q')) || (o.plan === 'bug' && o.feat.includes('F')) || (o.plan === 'bot' && o.feat.includes('F')) || o.plan === 'ghost');
  o.swim = /[fo]/.test(o.hab); o.land = o.hab.includes('a') || /[wlndsutembvp]/.test(o.hab.replace('e', o.plan === 'fish' || o.plan === 'squid' ? '' : 'e'));
  if (o.plan === 'fish' || o.plan === 'squid') o.land = false;
  o.hp = o.hp || Math.round(6 + s * s * 2.1 + s * 3); o.dmg = o.dmg || +(1 + s * (meat ? 1.7 : o.diet === 'o' ? 1 : .7)).toFixed(1);
  o.speed = o.speed || +(1 + (o.fly ? .9 : 0) + (o.feat.includes('G') ? .5 : 0) + (meat ? .3 : 0) - (o.feat.includes('k') ? .3 : 0) - (['turtle', 'slime', 'crab'].includes(o.plan) ? .55 : 0)).toFixed(2);
  o.life = o.life || Math.round(12 + s * 5 + (o.civ ? 30 : 0) + (['ghost', 'bot', 'dragon'].includes(o.plan) ? 150 : 0));
  o.flags = o.flags || [VENOM.has(o.name) && 'venom', FIREP.has(o.name) && 'fire', ICEP.has(o.name) && 'ice'].filter(Boolean);
  o.herd = HERD.has(o.name); return o;
}
const SPECIES = RAW.trim().split('\n').map(l => {
  const [name, plan, size, c1, c2, feat, diet, hab, ep] = l.split('|');
  return makeSpecies({ name, plan, size: +size, c1, c2, feat, diet, hab, ep: ep === '*' ? [1, 2, 3, 4, 5, 6, 7, 8] : [...ep].map(Number) });
});
const SP = new Map(SPECIES.map(s => [s.name, s]));
const PLAN_N = { quad: 'Vierbeiner', bird: 'Vogel', fish: 'Fisch / Wal', snake: 'Schlange', bug: 'Insekt', spider: 'Spinne', crab: 'Krebs', squid: 'Krake', frog: 'Frosch', turtle: 'Schildkröte', thero: 'Zweibeiner-Saurier', ptero: 'Flugsaurier', ape: 'Affe / Riese', ghost: 'Geist', slime: 'Schleim', dragon: 'Drache', bot: 'Maschine', human: 'Volk (baut Siedlungen)' };
const FEAT_N = { h: 'Hörner', H: 'Geweih', M: 'Mähne', K: 'Stoßzähne', R: 'Rüssel', N: 'Langer Hals', G: 'Lange Beine', k: 'Kurze Beine', S: 'Streifen', P: 'Flecken', B: 'Buschiger Schwanz', J: 'Langer Schwanz', U: 'Höcker', E: 'Große Ohren', W: 'Zottelfell', Y: 'Stacheln', Z: 'Rückensegel', Q: 'Rückenplatten', C: 'Panzer', O: 'Nasenhorn', I: 'Stirnhorn', F: 'Flügel', V: 'Kragen', D: 'Schwanzkeule', T: 'Kamm', 3: 'Drei Köpfe', A: 'Glutaugen', w: 'Heller Bauch', X: 'Scheren' };

/* ---------- Eigenschaften ---------- mods: Faktoren, flags: Sonderregeln */
const MOD_N = { hp: 'Leben', dmg: 'Angriff', spd: 'Tempo', arm: 'Rüstung', fert: 'Fruchtbarkeit', life: 'Lebensdauer', hung: 'Hunger', work: 'Arbeitstempo', size: 'Größe' };
const FLAG_N = { fireproof: 'Feuerfest', coldproof: 'Kältefest', immune: 'Krankheitsfest', immortal: 'Altert nicht', venom: 'Vergiftet Gegner', fire: 'Setzt Gegner in Brand', ice: 'Friert Gegner ein', regen: 'Heilt schnell', peaceful: 'Greift nie an', rage: 'Greift alles an', sterile: 'Bekommt keinen Nachwuchs', sick: 'Krank und ansteckend', glow: 'Leuchtet', explode: 'Explodiert beim Tod', fly: 'Kann fliegen', swim: 'Kann schwimmen', green: 'Lässt Pflanzen wachsen', undead: 'Steht einmal wieder auf', thief: 'Stiehlt Gold', leader: 'Führt an' };
const T_ = (n, c, g, mods = {}, flags = [], d = '') => ({ n, c, g, mods, flags, d });
const TRAITS = [
  T_('Stark', '#c4553a', 'axe', { dmg: 1.6 }), T_('Schwach', '#9a9a9a', 'down', { dmg: .6 }), T_('Flink', '#3fa0d0', 'wind', { spd: 1.45 }), T_('Träge', '#8a7a68', 'down', { spd: .65 }), T_('Zäh', '#7a8a4a', 'shield', { hp: 1.6 }), T_('Zerbrechlich', '#d8b8b0', 'x', { hp: .6 }),
  T_('Riesig', '#a86a34', 'up', { size: 1.5, hp: 1.8, dmg: 1.4, spd: .9 }), T_('Winzig', '#d8a0c0', 'down', { size: .65, hp: .6, spd: 1.2 }), T_('Dickhäutig', '#8f8b84', 'armor', { arm: 3 }), T_('Eisenhaut', '#9ab0ba', 'armor', { arm: 6, spd: .85 }), T_('Fruchtbar', '#f08aa8', 'heart', { fert: 2 }), T_('Unfruchtbar', '#8a8a90', 'x', {}, ['sterile']),
  T_('Langlebig', '#5fb06a', 'clock', { life: 2 }), T_('Unsterblich', '#ffd24a', 'star', { hp: 1.3 }, ['immortal']), T_('Genügsam', '#a8c05a', 'leaf', { hung: .5 }), T_('Gefräßig', '#e08a3c', 'food', { hung: 1.7, hp: 1.1 }), T_('Fleißig', '#d8a13c', 'hammer', { work: 1.6 }), T_('Faul', '#b0a090', 'moon', { work: .55 }), T_('Genial', '#7ad0f0', 'book', { work: 1.4 }, ['leader']),
  T_('Giftig', '#7ac04a', 'skull', {}, ['venom']), T_('Feuerodem', '#ff7a2a', 'flame', { dmg: 1.2 }, ['fire', 'fireproof']), T_('Frostklaue', '#8ccbe6', 'snow', {}, ['ice', 'coldproof']), T_('Feuerfest', '#e8603a', 'flame', {}, ['fireproof']), T_('Kältefest', '#a9dcee', 'snow', {}, ['coldproof']), T_('Immun', '#5fd0a0', 'plus', {}, ['immune']), T_('Heilkraft', '#6ad06a', 'plus', {}, ['regen']),
  T_('Friedfertig', '#f5e0a0', 'leaf', {}, ['peaceful']), T_('Blutrausch', '#c4242f', 'skull', { dmg: 1.5, spd: 1.2 }, ['rage']), T_('Pest', '#8a9a3a', 'skull', { hp: .8 }, ['sick']), T_('Leuchtend', '#fff08a', 'sun', {}, ['glow']), T_('Explosiv', '#e2552f', 'bomb', {}, ['explode']), T_('Beflügelt', '#d9f2f5', 'wind', { spd: 1.2 }, ['fly']), T_('Kiemen', '#3f9ac0', 'wave', {}, ['swim']), T_('Grüner Daumen', '#4fa344', 'leaf', {}, ['green']),
  T_('Wiedergänger', '#a08ac0', 'skull', {}, ['undead']), T_('Dieb', '#4a4458', 'hand', { spd: 1.15 }, ['thief']), T_('Königsblut', '#e8b632', 'crown', { hp: 1.3, dmg: 1.2 }, ['leader']), T_('Veteran', '#a9b4ba', 'sword', { dmg: 1.3, arm: 2, hp: 1.2 }), T_('Gesegnet', '#fff3c0', 'sun', { hp: 1.4, dmg: 1.2, life: 1.5 }, ['immune']), T_('Verflucht', '#6a3a7a', 'moon', { hp: .7, spd: .8, life: .6 }), T_('Nachtauge', '#5a5ab0', 'eye', { dmg: 1.1 }, ['glow']), T_('Bärenhunger', '#a0663a', 'food', { hung: 2.2, size: 1.2, hp: 1.3 }), T_('Cyborg', '#39c0b4', 'gear', { hp: 1.4, dmg: 1.3, work: 1.3 }, ['immune']), T_('Magiebegabt', '#b06ae0', 'staff', { dmg: 1.5, hp: 1.1 }, ['regen']),
];

/* ---------- Gegenstände ---------- slot: w Waffe, a Rüstung, x Schmuck/Werkzeug, f Verbrauch */
const SLOT_N = { w: 'Waffe', a: 'Rüstung', x: 'Werkzeug oder Schmuck', f: 'Zum Verbrauchen' };
const I_ = (n, g, c, slot, mods = {}, ep = [1, 2, 3, 4, 5, 6, 7, 8], trait = '') => ({ n, g, c, slot, mods, ep, trait });
const ITEMS = [
  I_('Knochenkeule', 'hammer', '#e8dcc0', 'w', { dmg: 2 }, [0, 1]), I_('Faustkeil', 'gem', '#9b978f', 'x', { work: 1.2 }, [0, 1]), I_('Steinspeer', 'spear', '#a8a49b', 'w', { dmg: 4 }, [0, 1]), I_('Steinaxt', 'axe', '#9b978f', 'w', { dmg: 3, work: 1.2 }, [1]), I_('Fellmantel', 'armor', '#8a5f38', 'a', { arm: 1 }, [0, 1], 'Kältefest'), I_('Jagdbogen', 'bow', '#a87a4c', 'w', { dmg: 5, range: 4 }, [1, 2, 3, 4, 8]),
  I_('Bronzeschwert', 'sword', '#d89a4a', 'w', { dmg: 6 }, [2]), I_('Bronzehelm', 'helm', '#d89a4a', 'a', { arm: 2 }, [2, 3]), I_('Pflug', 'shovel', '#a87a4c', 'x', { work: 1.4 }, [2, 3, 4]), I_('Gladius', 'sword', '#c9d0d4', 'w', { dmg: 8 }, [3]), I_('Legionärsschild', 'shield', '#c4352f', 'a', { arm: 3 }, [3]), I_('Pilum', 'spear', '#c9d0d4', 'w', { dmg: 7, range: 3 }, [3]), I_('Lorbeerkranz', 'crown', '#6aa84a', 'x', { hp: 1.2 }, [3]),
  I_('Langschwert', 'sword', '#dfe6ea', 'w', { dmg: 10 }, [4, 8]), I_('Streitaxt', 'axe', '#a9b4ba', 'w', { dmg: 11, spd: .95 }, [4, 8]), I_('Ritterrüstung', 'armor', '#b9c4ca', 'a', { arm: 6, spd: .9 }, [4, 8]), I_('Armbrust', 'bow', '#6b4526', 'w', { dmg: 9, range: 5 }, [4]), I_('Wappenschild', 'shield', '#3f7fc0', 'a', { arm: 4 }, [4, 8]), I_('Königskrone', 'crown', '#ffd24a', 'x', { hp: 1.3 }, [2, 3, 4, 5, 8], 'Königsblut'),
  I_('Muskete', 'gun', '#8a5f38', 'w', { dmg: 14, range: 6 }, [5]), I_('Spitzhacke', 'pick', '#8f8b84', 'x', { work: 1.6 }, [2, 3, 4, 5, 8]), I_('Schmiedehammer', 'hammer', '#6f6b68', 'x', { work: 1.5, dmg: 1 }, [2, 3, 4, 5, 8]), I_('Taschenuhr', 'clock', '#e8b632', 'x', { work: 1.3 }, [5]), I_('Arbeiterstiefel', 'boots', '#6b4526', 'x', { spd: 1.15 }, [5, 6]),
  I_('Sturmgewehr', 'gun', '#4a5a44', 'w', { dmg: 18, range: 7 }, [6]), I_('Schutzweste', 'armor', '#56653c', 'a', { arm: 7 }, [6]), I_('Turnschuhe', 'boots', '#e2552f', 'x', { spd: 1.3 }, [6]), I_('Erste-Hilfe-Kasten', 'plus', '#e2362f', 'f', { heal: 60 }, [5, 6, 7]), I_('Granate', 'bomb', '#5a6a44', 'w', { dmg: 22, range: 5 }, [6]),
  I_('Lasergewehr', 'gun', '#39c0b4', 'w', { dmg: 25, range: 8 }, [7]), I_('Plasmaschwert', 'sword', '#4ff0d8', 'w', { dmg: 28 }, [7]), I_('Energieschild', 'shield', '#7af0e0', 'a', { arm: 10 }, [7]), I_('Schwebestiefel', 'boots', '#c4ccd0', 'x', { spd: 1.4 }, [7], 'Beflügelt'), I_('Nanokit', 'gear', '#39c0b4', 'f', { heal: 200 }, [7], 'Heilkraft'), I_('Atomkern', 'atom', '#a0f05a', 'x', { dmg: 1.3, work: 1.6 }, [7]),
  I_('Drachentöter', 'sword', '#f0602a', 'w', { dmg: 30 }, [8], 'Feuerfest'), I_('Zauberstab', 'staff', '#b06ae0', 'w', { dmg: 20, range: 6 }, [8], 'Magiebegabt'), I_('Eisklinge', 'sword', '#8ccbe6', 'w', { dmg: 18 }, [8], 'Frostklaue'), I_('Elfenbogen', 'bow', '#6fc06a', 'w', { dmg: 16, range: 7 }, [8]), I_('Mithrilhemd', 'armor', '#d0e8f5', 'a', { arm: 9 }, [8]), I_('Ring der Eile', 'ring', '#ffd24a', 'x', { spd: 1.5 }, [8]), I_('Ring des Lebens', 'ring', '#6ad06a', 'x', { hp: 1.8 }, [8], 'Langlebig'),
  I_('Holzschild', 'shield', '#a87a4c', 'a', { arm: 1.5 }, [0, 1, 2]), I_('Schleuder', 'bow', '#8a5f38', 'w', { dmg: 3, range: 3 }, [0, 1, 2]), I_('Schuppenpanzer', 'armor', '#d89a4a', 'a', { arm: 3 }, [2, 3]), I_('Dreizack', 'spear', '#4fb08e', 'w', { dmg: 9 }, [3, 8]), I_('Morgenstern', 'hammer', '#6f7680', 'w', { dmg: 12 }, [4, 8]), I_('Hellebarde', 'spear', '#a9b4ba', 'w', { dmg: 11, range: .8 }, [4]), I_('Topfhelm', 'helm', '#a9b4ba', 'a', { arm: 3.5 }, [4]), I_('Säbel', 'sword', '#e8d8a0', 'w', { dmg: 12 }, [5]), I_('Dampfpanzer', 'armor', '#b87a3c', 'a', { arm: 6 }, [5]), I_('Revolver', 'gun', '#7a7680', 'w', { dmg: 13, range: 5 }, [5, 6]), I_('Kampfhelm', 'helm', '#56653c', 'a', { arm: 5 }, [6]), I_('Exoskelett', 'armor', '#5a6470', 'a', { arm: 9, spd: 1.1 }, [7]), I_('Drachenschuppenpanzer', 'armor', '#c4352f', 'a', { arm: 12 }, [8], 'Feuerfest'),
  I_('Apfel', 'food', '#d9362f', 'f', { food: 60 }, [0, 1, 2, 3, 4, 5, 6, 7, 8]), I_('Heiltrank', 'potion', '#e2362f', 'f', { heal: 120 }, [2, 3, 4, 8]), I_('Wachstumstrank', 'potion', '#6ad06a', 'f', {}, [8], 'Riesig'), I_('Schrumpftrank', 'potion', '#d86ac0', 'f', {}, [8], 'Winzig'), I_('Unsterblichkeitstrank', 'potion', '#ffd24a', 'f', {}, [8], 'Unsterblich'), I_('Buch des Wissens', 'book', '#3f7fc0', 'x', { work: 1.5 }, [3, 4, 5, 6, 8], 'Genial'), I_('Glücksedelstein', 'gem', '#e06ad0', 'x', { hp: 1.2, dmg: 1.2 }, [2, 3, 4, 5, 6, 7, 8]),
];

/* ---------- Kräfte ----------
 Jede Kraft ist eine Liste von Wirkungen (fx). Der Kräfte-Editor benutzt genau dieselben Felder. */
const FXN = { dmg: ['Schaden', 0, 500, 5], heal: ['Heilung', 0, 300, 5], fire: ['Feuer', 0, 1, .05], freeze: ['Einfrieren (Sek.)', 0, 30, 1], push: ['Stoß (minus = Sog)', -8, 8, .5], h: ['Gelände heben/senken', -.3, .3, .01], build: ['Schaden an Gebäuden', 0, 500, 10] };
const VIS_N = { none: 'Ohne', bolt: 'Blitz', meteor: 'Einschlag von oben', beam: 'Strahl', ring: 'Welle', glow: 'Leuchten', smoke: 'Rauch' };
const W_ = (n, cat, g, c, r, vis, fx, o = {}) => ({ n, cat, g, c, r, vis, fx, hits: 1, spread: 0, dur: 0, ...o });
const POWERS = [
  W_('Blitz', 'Zerstörung', 'bolt', '#ffd24a', 1.5, 'bolt', { dmg: 60, fire: .5, build: 40 }), W_('Kettenblitz', 'Zerstörung', 'bolt', '#7ad0f0', 1.5, 'bolt', { dmg: 50, fire: .3, build: 30 }, { hits: 7, spread: 5 }), W_('Meteor', 'Zerstörung', 'meteor', '#e2552f', 4, 'meteor', { dmg: 200, fire: .6, h: -.13, build: 300, shake: 6 }), W_('Meteorschauer', 'Zerstörung', 'meteor', '#c4352f', 2.5, 'meteor', { dmg: 100, fire: .5, h: -.05, build: 150, shake: 3 }, { hits: 14, spread: 12 }), W_('Riesenasteroid', 'Zerstörung', 'meteor', '#7a3a4a', 13, 'meteor', { dmg: 500, fire: .55, h: -.24, build: 500, shake: 16, push: 6 }),
  W_('Feuerball', 'Zerstörung', 'flame', '#ff7a2a', 2, 'meteor', { dmg: 50, fire: .9, build: 40 }), W_('Feuerregen', 'Zerstörung', 'flame', '#e2362f', 1.5, 'meteor', { dmg: 25, fire: .9, build: 20 }, { hits: 24, spread: 9 }), W_('Bombe', 'Zerstörung', 'bomb', '#4a4458', 3, 'meteor', { dmg: 120, fire: .25, h: -.04, build: 200, shake: 4, push: 3 }), W_('Atombombe', 'Zerstörung', 'atom', '#a0f05a', 11, 'glow', { dmg: 450, fire: .5, h: -.09, build: 500, shake: 14, push: 5, trait: 'Pest', biome: 'v' }), W_('Laser aus dem All', 'Zerstörung', 'arrow', '#4ff0d8', 1.6, 'beam', { dmg: 80, fire: .5, build: 80, h: -.03 }, { hits: 10, line: 1, spread: 8 }),
  W_('Säureregen', 'Zerstörung', 'drop', '#9ac03a', 5, 'smoke', { dmg: 12, build: 10, clear: 1 }, { dur: 6 }), W_('Schwarzes Loch', 'Zerstörung', 'spiral', '#5b3a8a', 6, 'ring', { dmg: 14, push: -4, build: 30 }, { dur: 7 }), W_('Tornado', 'Zerstörung', 'tornado', '#9aa4ae', 2.5, 'smoke', { dmg: 9, push: 5, build: 25, clear: .15 }, { dur: 16, move: 1.6 }), W_('Ufo-Angriff', 'Zerstörung', 'ufo', '#7af0c0', 2.5, 'beam', { dmg: 30, build: 45, fire: .25 }, { dur: 12, move: 1.2 }), W_('Napalm', 'Zerstörung', 'flame', '#d8842a', 3, 'smoke', { dmg: 15, fire: 1, build: 25 }, { hits: 7, line: 1, spread: 9 }), W_('Auslöschen', 'Zerstörung', 'x', '#c4242f', 2, 'glow', { dmg: 9999, build: 9999, clear: 1 }),
  W_('Erdbeben', 'Natur', 'quake', '#a8703f', 9, 'ring', { dmg: 15, build: 110, rough: .05, shake: 12 }, { dur: 3 }), W_('Vulkanausbruch', 'Natur', 'flame', '#c4352f', 5, 'meteor', { cone: 1, dmg: 80, build: 200, biome: 'v', shake: 8 }), W_('Tsunami', 'Natur', 'wave', '#2f8ac0', 9, 'ring', { dmg: 45, build: 100, push: 5, clear: .4, douse: 1, wet: 1 }), W_('Sintflut', 'Natur', 'wave', '#1f6a94', 0, 'none', { sea: .02 }), W_('Meer senken', 'Natur', 'down', '#d8b87a', 0, 'none', { sea: -.02 }), W_('Lavaquelle', 'Natur', 'flame', '#ff5a1f', 1.5, 'glow', { over: 'lava', fire: .4, dmg: 40 }), W_('Quelle', 'Natur', 'drop', '#3fa0d0', 1.6, 'glow', { h: -.2, douse: 1 }), W_('Frostnova', 'Natur', 'snow', '#a9dcee', 6, 'ring', { dmg: 12, freeze: 8, snow: 1, douse: 1 }), W_('Eiszeit', 'Natur', 'snow', '#7ab8d8', 14, 'ring', { freeze: 4, snow: 1, biome: 'e' }), W_('Sturmböe', 'Natur', 'wind', '#d9e6ea', 6, 'ring', { push: 7 }),
  W_('Löschwasser', 'Natur', 'drop', '#5ac0f0', 5, 'glow', { douse: 1, wet: 1 }), W_('Dürre', 'Natur', 'sun', '#e8a03c', 8, 'glow', { dry: 1, biome: 'u' }), W_('Heuschreckenplage', 'Natur', 'paw', '#8ab83f', 3, 'smoke', { spawn: 'Heuschrecke', n: 14, dry: 1 }), W_('Krater', 'Natur', 'down', '#8a7a68', 4, 'ring', { h: -.18 }),
  W_('Heilung', 'Segen', 'heart', '#f06a8a', 4, 'glow', { heal: 200, cure: 1 }), W_('Segen', 'Segen', 'sun', '#ffe28a', 3, 'glow', { heal: 60, trait: 'Gesegnet' }), W_('Fruchtbarkeit', 'Segen', 'leaf', '#6ab84a', 6, 'glow', { grow: 1, wet: 1 }), W_('Wald wachsen lassen', 'Segen', 'leaf', '#3f8a3e', 5, 'glow', { grow: 1, plants: .4 }), W_('Kindersegen', 'Segen', 'egg', '#f5c0a0', 4, 'glow', { baby: 1 }), W_('Verjüngung', 'Segen', 'clock', '#8ad0c0', 3, 'glow', { young: 1, heal: 40 }), W_('Göttliche Speise', 'Segen', 'food', '#e8a03c', 5, 'glow', { feed: 1, res: 40 }), W_('Goldregen', 'Segen', 'gem', '#ffd24a', 5, 'glow', { gold: 60 }), W_('Schutzschild', 'Segen', 'shield', '#7ac0f0', 4, 'ring', { shield: 25 }), W_('Wiederaufbau', 'Segen', 'hammer', '#c98a4a', 6, 'glow', { repair: 1 }), W_('Unsterblichkeit', 'Segen', 'star', '#ffd24a', 1, 'glow', { trait: 'Unsterblich' }), W_('Kraftschub', 'Segen', 'up', '#e2552f', 3, 'glow', { trait: 'Stark' }),
  W_('Seuche', 'Fluch', 'skull', '#8a9a3a', 3, 'smoke', { trait: 'Pest' }), W_('Fluch', 'Fluch', 'moon', '#6a3a7a', 3, 'smoke', { trait: 'Verflucht', dmg: 10 }), W_('Wahnsinn', 'Fluch', 'spiral', '#c4242f', 3, 'smoke', { trait: 'Blutrausch' }), W_('Schrumpfen', 'Fluch', 'down', '#d86ac0', 2, 'glow', { trait: 'Winzig' }), W_('Riesenwuchs', 'Fluch', 'up', '#a86a34', 1.5, 'glow', { trait: 'Riesig' }), W_('Verwandeln', 'Fluch', 'dice', '#b06ae0', 2, 'glow', { morph: 1 }), W_('Zeit anhalten', 'Fluch', 'clock', '#7a8ad0', 7, 'ring', { freeze: 20 }), W_('Vergiften', 'Fluch', 'potion', '#7ac04a', 3, 'smoke', { poison: 12 }), W_('Tote erwecken', 'Fluch', 'skull', '#d8d0c0', 4, 'smoke', { spawn: 'Skelettkrieger', n: 5 }),
  W_('Aufstand', 'Politik', 'flame', '#d85a3a', 8, 'ring', { revolt: 1 }), W_('Kriegsruf', 'Politik', 'sword', '#c4352f', 8, 'ring', { war: 1 }), W_('Friedenstaube', 'Politik', 'leaf', '#f5f3ec', 8, 'glow', { peace: 1 }), W_('Geistesblitz', 'Völker', 'book', '#5ab0e0', 8, 'glow', { tech: 1 }), W_('Neues Gesetz', 'Politik', 'scroll', '#d8b87a', 8, 'glow', { law: 1 }), W_('Krönen', 'Völker', 'crown', '#ffd24a', .8, 'glow', { trait: 'Königsblut' }), W_('Teleport', 'Völker', 'portal', '#a06ae0', 3, 'ring', { teleport: 1 }), W_('Volk rufen', 'Völker', 'house', '#c98a4a', 2, 'glow', { spawn: 'Mensch', n: 6 }), W_('Ausrüsten', 'Völker', 'shield', '#a9b4ba', 5, 'glow', { equip: 1 }), W_('Wildtiere rufen', 'Völker', 'paw', '#a87a4c', 5, 'glow', { spawn: '*', n: 8 }),
];

/* Weitere Kräfte. hold: wirkt, solange der Finger auf der Karte liegt */
POWERS.push(
  W_('Magnet', 'Magnet', 'up', '#d8403a', 7, 'ring', { push: -9 }, { hold: 1 }), W_('Greifhand', 'Magnet', 'hand', '#f0bd94', 1.6, 'none', { grab: 1 }, { hold: 1 }), W_('Tiermagnet', 'Magnet', 'paw', '#a87a4c', 9, 'ring', { push: -9, only: 'tiere' }, { hold: 1 }), W_('Menschenmagnet', 'Magnet', 'house', '#3f7fd0', 9, 'ring', { push: -9, only: 'voelker' }, { hold: 1 }), W_('Abstoßer', 'Magnet', 'down', '#8a8ad0', 6, 'ring', { push: 9 }, { hold: 1 }), W_('Gegenstandsmagnet', 'Magnet', 'gem', '#e8b632', 10, 'ring', { pullItems: 1 }, { hold: 1 }), W_('Riesenmagnet', 'Magnet', 'spiral', '#c4242f', 18, 'ring', { push: -12 }, { hold: 1 }), W_('Schwebefeld', 'Magnet', 'wind', '#b0a0f0', 5, 'ring', { freeze: 6, push: -1 }),
  W_('Feuerwalze', 'Zerstörung', 'flame', '#ff5a1f', 2.2, 'meteor', { dmg: 40, fire: 1, build: 60 }, { hits: 12, line: 1, spread: 12 }), W_('Eismeteor', 'Zerstörung', 'snow', '#7ac0e8', 4, 'meteor', { dmg: 120, freeze: 10, snow: 1, build: 150, shake: 5 }), W_('Blitzgewitter', 'Zerstörung', 'storm', '#fff08a', 1.6, 'bolt', { dmg: 60, fire: .4, build: 40 }, { hits: 30, spread: 13 }), W_('Raketenhagel', 'Zerstörung', 'arrow', '#8a9a4a', 1.8, 'meteor', { dmg: 70, build: 120, fire: .3, shake: 1 }, { hits: 18, spread: 7 }), W_('Erdspalte', 'Zerstörung', 'quake', '#5a3a2a', 1.7, 'ring', { h: -.3, dmg: 80, build: 300 }, { hits: 14, line: 1, spread: 11 }), W_('Sonnenstrahl', 'Zerstörung', 'sun', '#ffb03a', 3, 'beam', { dmg: 25, fire: 1, build: 30 }, { dur: 8, move: .8 }), W_('Giftwolke', 'Zerstörung', 'fog', '#8ab83f', 4, 'smoke', { poison: 5 }, { dur: 12, move: .6 }), W_('Kernschmelze', 'Zerstörung', 'atom', '#ff8a3a', 7, 'glow', { dmg: 250, fire: .8, build: 400, over: '', biome: 'v', trait: 'Pest', shake: 10 }), W_('Feuertornado', 'Zerstörung', 'tornado', '#ff6a2a', 2.5, 'smoke', { dmg: 12, push: 4, build: 30, fire: .7 }, { dur: 14, move: 1.6 }), W_('Abrissbirne', 'Zerstörung', 'hammer', '#6f6b76', 2, 'meteor', { build: 9999, shake: 4 }),
  W_('Feldsegen', 'Hilfe', 'leaf', '#d6ad3f', 6, 'glow', { harvest: 1 }), W_('Baumaterial', 'Hilfe', 'axe', '#a87a4c', 6, 'glow', { wood: 80 }), W_('Erste Hilfe', 'Hilfe', 'plus', '#e2362f', 5, 'glow', { heal: 100, cure: 1, only: 'voelker' }), W_('Freudenfest', 'Hilfe', 'star', '#f08ac0', 7, 'glow', { joy: 35, feed: 1 }), W_('Fleiß', 'Hilfe', 'gear', '#d8a13c', 4, 'glow', { trait: 'Fleißig', only: 'voelker' }), W_('Flinke Füße', 'Hilfe', 'boots', '#3fa0d0', 4, 'glow', { trait: 'Flink' }), W_('Impfung', 'Hilfe', 'potion', '#5fd0a0', 5, 'glow', { cure: 1, trait: 'Immun' }), W_('Weisheit', 'Hilfe', 'book', '#7ad0f0', 2, 'glow', { trait: 'Genial', only: 'voelker' }), W_('Haustiere schenken', 'Hilfe', 'paw', '#b57b48', 2, 'glow', { spawn: 'Hund', n: 3 }), W_('Schutzpanzer', 'Hilfe', 'armor', '#8f8b84', 4, 'glow', { trait: 'Dickhäutig' }), W_('Alles gut', 'Hilfe', 'x', '#6ad06a', 4, 'glow', { untrait: 1, heal: 50 }),
  W_('Hungersnot', 'Schaden', 'food', '#8a6a4c', 7, 'smoke', { hunger: 60, loot: 1 }), W_('Diebesbande', 'Schaden', 'hand', '#4a4458', 5, 'smoke', { trait: 'Dieb', rob: 1 }), W_('Trägheit', 'Schaden', 'moon', '#b0a090', 4, 'smoke', { trait: 'Träge' }), W_('Faulheit', 'Schaden', 'moon', '#7a7a90', 4, 'smoke', { trait: 'Faul', only: 'voelker' }), W_('Schwäche', 'Schaden', 'down', '#9a9a9a', 4, 'smoke', { trait: 'Schwach' }), W_('Unfruchtbarkeit', 'Schaden', 'x', '#8a8a90', 4, 'smoke', { trait: 'Unfruchtbar' }), W_('Schnelles Altern', 'Schaden', 'clock', '#a08a70', 3, 'smoke', { older: 15 }), W_('Rattenplage', 'Schaden', 'paw', '#6a625e', 3, 'smoke', { spawn: 'Ratte', n: 12, loot: .5 }), W_('Wolfsrudel', 'Schaden', 'paw', '#7f8288', 3, 'smoke', { spawn: 'Wolf', n: 6 }), W_('Angst', 'Schaden', 'eye', '#5a3a7a', 6, 'ring', { scare: 1 }), W_('Tickende Bomben', 'Schaden', 'bomb', '#e2552f', 3, 'smoke', { trait: 'Explosiv' }), W_('Entwaffnen', 'Schaden', 'shield', '#8a8a90', 5, 'ring', { disarm: 1 }),
  ...[['Schwerter verteilen', 'sword', '#dfe6ea', 'Langschwert'], ['Bögen verteilen', 'bow', '#a87a4c', 'Jagdbogen'], ['Streitäxte verteilen', 'axe', '#a9b4ba', 'Streitaxt'], ['Gewehre verteilen', 'gun', '#4a5a44', 'Sturmgewehr'], ['Laserwaffen verteilen', 'gun', '#39c0b4', 'Lasergewehr'], ['Zauberstäbe verteilen', 'staff', '#b06ae0', 'Zauberstab'], ['Granaten verteilen', 'bomb', '#5a6a44', 'Granate'], ['Drachentöter schmieden', 'sword', '#f0602a', 'Drachentöter']].map(([n, g, c, item]) => W_(n, 'Waffen', g, c, 3, 'glow', { item, only: 'voelker' })),
  ...[['Lederschutz', 'armor', '#8a5f38', 'Fellmantel'], ['Ritterrüstungen', 'armor', '#b9c4ca', 'Ritterrüstung'], ['Schilde verteilen', 'shield', '#c4352f', 'Wappenschild'], ['Schutzwesten', 'armor', '#56653c', 'Schutzweste'], ['Energieschilde', 'shield', '#7af0e0', 'Energieschild'], ['Mithrilhemden', 'armor', '#d0e8f5', 'Mithrilhemd'], ['Drachenschuppen', 'armor', '#c4352f', 'Drachenschuppenpanzer']].map(([n, g, c, item]) => W_(n, 'Rüstungen', g, c, 3, 'glow', { item })),
);

/* ---------- Wetter ---------- als Zonen auf der Karte */
const WEATHER = [
  { n: 'Regen', g: 'rain', c: '#5a9ad0', cloud: '#7f93a4', p: 'rain', d: 'Löscht Feuer, lässt Pflanzen wachsen' }, { n: 'Gewitter', g: 'storm', c: '#ffd24a', cloud: '#4f5a70', p: 'rain', bolt: .22, d: 'Regen mit echten Blitzen' }, { n: 'Schnee', g: 'snow', c: '#dcecf2', cloud: '#c4d0d8', p: 'snow', d: 'Bedeckt das Land mit Schnee' }, { n: 'Blizzard', g: 'snow', c: '#8cc0dc', cloud: '#9ab0c0', p: 'blizz', d: 'Eisiger Sturm, friert Tiere ein' },
  { n: 'Hagel', g: 'cloud', c: '#b8d0dc', cloud: '#7a8a9a', p: 'hail', d: 'Verletzt Lebewesen und Ernte' }, { n: 'Nebel', g: 'fog', c: '#c9d2d4', cloud: '#dfe6e6', p: 'none', fog: 1, d: 'Tiere sehen kaum etwas' }, { n: 'Hitzewelle', g: 'sun', c: '#f08a2c', cloud: null, p: 'heat', d: 'Schmilzt Schnee, trocknet aus, Brandgefahr' }, { n: 'Sonnenschein', g: 'sun', c: '#ffd84a', cloud: null, p: 'shine', d: 'Alles wächst, alle sind zufrieden' },
  { n: 'Sandsturm', g: 'wind', c: '#d8ac5a', cloud: '#d8b878', p: 'sand', fog: 1, d: 'Verwandelt Wiesen langsam in Wüste' }, { n: 'Sturm', g: 'wind', c: '#8aa0a8', cloud: '#8a98a0', p: 'wind', d: 'Weht Tiere fort und knickt Bäume' }, { n: 'Saurer Regen', g: 'drop', c: '#a0c03a', cloud: '#8a9a5a', p: 'acid', d: 'Tötet Pflanzen, schwächt Tiere' }, { n: 'Ascheregen', g: 'cloud', c: '#6a6068', cloud: '#4a4248', p: 'ash', d: 'Verdunkelt das Land, düngt Vulkanboden' },
  { n: 'Blutmond', g: 'moon', c: '#d0323a', cloud: null, p: 'blood', d: 'Tiere geraten in Raserei' }, { n: 'Polarlicht', g: 'rainbow', c: '#5af0b0', cloud: null, p: 'aurora', d: 'Heilt und verleiht manchmal Magie' }, { n: 'Regenbogen', g: 'rainbow', c: '#f08ac0', cloud: null, p: 'bow', d: 'Bringt Glück und Nachwuchs' }, { n: 'Klarer Himmel', g: 'x', c: '#7ac0e8', cloud: null, p: 'clear', d: 'Entfernt Wetter an dieser Stelle' },
];
WEATHER.slice(0, 15).forEach(w => POWERS.push(W_({ Regen: 'Regentanz', Schnee: 'Schneefall', Sturm: 'Sturmtief', Nebel: 'Nebelbank' }[w.n] || w.n, 'Wetter', w.g, w.c, 7, 'none', { weather: w.n })));
const PCATS = ['Magnet', 'Zerstörung', 'Wetter', 'Natur', 'Hilfe', 'Segen', 'Schaden', 'Fluch', 'Völker', 'Waffen', 'Rüstungen', 'Eigene'];
const WI = {}; WEATHER.forEach((w, i) => WI[w.n] = i);

/* ---------- Gesetze ---------- e: Zeitalter, m: Wirkung auf die Siedlung
 birth Geburten, food Nahrung, wood Holz, mine Bergbau, gold Steuern, tech Forschung, war Kriegslust, happy Zufriedenheit, sold Anteil Wachen, build Bautempo */
const LEFF = { birth: 'Geburten', food: 'Nahrung', wood: 'Holz', mine: 'Bergbau', gold: 'Einnahmen', tech: 'Forschung', war: 'Kriegslust', happy: 'Zufriedenheit', sold: 'Wachen', build: 'Bautempo' };
const L_ = (n, e, m, d) => ({ n, e, m, d });
const LAWS = [
  L_('Feuer wird bewacht', [0, 1], { happy: 8, food: 1.1 }, 'Das Lagerfeuer darf nie ausgehen.'), L_('Beute wird geteilt', [0, 1], { happy: 12, food: 1.1 }, 'Wer jagt, teilt mit allen.'), L_('Der Stärkste führt', [0, 1], { war: 1.4, sold: 1.4 }, 'Streit entscheidet ein Zweikampf.'), L_('Heilige Tiere', [1, 2, 3], { food: .85, happy: 14 }, 'Manche Tiere dürfen nicht gejagt werden.'), L_('Gastrecht', [0, 1, 2, 3], { war: .6, happy: 5 }, 'Fremde dürfen am Feuer sitzen.'), L_('Ahnenkult', [1, 2], { tech: 1.15, happy: 6 }, 'Der Rat der Ahnen wird befragt.'),
  L_('Auge um Auge', [2, 3], { happy: -4, war: 1.1, gold: 1.2 }, 'Strenge Vergeltung für jedes Unrecht.'), L_('Kornspeicherpflicht', [2, 3, 4], { food: 1.25 }, 'Ein Teil jeder Ernte kommt ins Lager.'), L_('Tempelabgabe', [2, 3], { gold: 1.4, happy: -5 }, 'Die Tempel erhalten Gaben.'), L_('Schriftpflicht', [2, 3], { tech: 1.35 }, 'Verträge werden aufgeschrieben.'), L_('Bewässerungsdienst', [2, 3], { food: 1.3, happy: -4 }, 'Alle helfen beim Graben der Kanäle.'),
  L_('Bürgerrecht', [3], { happy: 12, tech: 1.1 }, 'Bürger dürfen abstimmen.'), L_('Brot und Spiele', [3], { happy: 18, gold: .8 }, 'Kostenloses Getreide und Wettkämpfe.'), L_('Legionspflicht', [3], { sold: 1.8, war: 1.3, birth: .9 }, 'Junge Bürger dienen in der Legion.'), L_('Straßenbau', [3, 4], { build: 1.4, gold: 1.1 }, 'Alle Wege führen zum Forum.'),
  L_('Zehnt', [4], { gold: 1.5, happy: -10 }, 'Ein Zehntel der Ernte gehört dem Herrn.'), L_('Zunftordnung', [4], { build: 1.2, tech: 1.15, gold: 1.1 }, 'Nur Meister dürfen ein Handwerk führen.'), L_('Landfrieden', [4], { war: .45, happy: 6 }, 'Fehden sind verboten.'), L_('Marktrecht', [4], { gold: 1.5 }, 'Die Siedlung darf Markt halten.'), L_('Nachtwache', [4, 5], { sold: 1.4, happy: 4 }, 'Wächter melden Feuer und Diebe.'), L_('Jagdverbot im Bannwald', [4], { wood: .75, food: .9, happy: -3 }, 'Der Wald gehört der Krone.'),
  L_('Schulpflicht', [5, 6], { tech: 1.6 }, 'Jedes Kind lernt lesen und schreiben.'), L_('Gewerbefreiheit', [5], { gold: 1.5, build: 1.2 }, 'Jeder darf ein Geschäft eröffnen.'), L_('Verbot der Kinderarbeit', [5], { happy: 15, mine: .9 }, 'Kinder gehören nicht in die Fabrik.'), L_('Zwölfstundentag', [5], { mine: 1.5, wood: 1.3, happy: -18 }, 'Lange Schichten in den Fabriken.'), L_('Krankenversicherung', [5, 6], { happy: 12, birth: 1.15, gold: .9 }, 'Kranke werden versorgt.'), L_('Wehrpflicht', [5, 6], { sold: 1.7, war: 1.2, happy: -6 }, 'Alle Jahrgänge werden eingezogen.'),
  L_('Grundrechte', [6, 7], { happy: 18, war: .7 }, 'Die Würde aller ist unantastbar.'), L_('Naturschutz', [6, 7], { wood: .55, happy: 10, green: 1 }, 'Für jeden gefällten Baum wird einer gepflanzt.'), L_('Mindestlohn', [6], { happy: 10, gold: .9 }, 'Arbeit muss zum Leben reichen.'), L_('Elterngeld', [6, 7], { birth: 1.5, gold: .85 }, 'Familien werden unterstützt.'), L_('Bauvorschriften', [6], { build: .8, happy: 6 }, 'Kein Haus ohne Genehmigung.'), L_('Freihandel', [5, 6, 7], { gold: 1.6, war: .7 }, 'Keine Zölle zwischen Nachbarn.'),
  L_('Robotergesetze', [7], { happy: 10, war: .4 }, 'Maschinen dürfen niemandem schaden.'), L_('Grundeinkommen', [7], { happy: 22, gold: .75 }, 'Alle erhalten genug zum Leben.'), L_('Gen-Ordnung', [7], { birth: 1.3, happy: -5 }, 'Nachwuchs wird geplant.'), L_('Datenschutz', [7], { happy: 8, tech: .9 }, 'Die KI darf nicht alles wissen.'), L_('Terraforming-Erlass', [7], { food: 1.4, build: 1.2, green: 1 }, 'Ödland wird begrünt.'),
  L_('Drachentribut', [8], { gold: .7, happy: 6, war: .7 }, 'Ein Schatz besänftigt die Drachen.'), L_('Magierprüfung', [8], { tech: 1.6, happy: -3 }, 'Zaubern nur mit Siegel.'), L_('Bund der Völker', [8], { war: .4, gold: 1.2 }, 'Elfen, Zwerge und Menschen helfen einander.'), L_('Heiliger Hain', [8], { wood: .5, happy: 14, green: 1 }, 'Alte Bäume sind unantastbar.'), L_('Ruhm der Klinge', [8], { war: 1.7, sold: 1.6 }, 'Ehre wird im Kampf verdient.'),
];

const BUILD_N = { zentrum: 'Zentrum', haus: 'Wohnhaus', acker: 'Acker', lager: 'Lager', werkstatt: 'Werkstatt', turm: 'Wachturm', tempel: 'Tempel', schrein: 'Schrein', markt: 'Markt', schule: 'Schule', hafen: 'Hafen', mauer: 'Mauer' };
const BUILD_COST = { zentrum: 0, haus: 10, acker: 4, lager: 16, werkstatt: 26, turm: 20, tempel: 40, schrein: 12, markt: 24, schule: 30, hafen: 18, mauer: 3 };
const BUILD_HP = { zentrum: 420, haus: 110, lager: 140, werkstatt: 180, turm: 260, tempel: 260, schrein: 80, markt: 100, schule: 150, hafen: 120, mauer: 220 };
const COLORS = ['#d8403a', '#3f7fd0', '#e8b02e', '#8a4fb8', '#2fa08a', '#e87a2c', '#d85a9a', '#5a6ad8', '#7a9a2c', '#a85a34', '#34a8c8', '#7a4a5a', '#c8c0b0', '#4a4a5a'];
const NAME_A = ['Bri', 'Ka', 'Lo', 'Mar', 'Ten', 'Os', 'Ul', 'Ve', 'Hal', 'Nor', 'Ri', 'Sa', 'Tor', 'El', 'Gun', 'Ar', 'Fen', 'Wil', 'Jo', 'Da', 'Is', 'Mi', 'Ra', 'Be'], NAME_B = ['na', 'rik', 'la', 'mund', 'ra', 'wen', 'do', 'lin', 'ke', 'sa', 'bert', 'gar', 'mo', 'ria', 'n', 'dis', 'to', 'vin', 'le', 'ko'];
const TOWN = [
  [['Rauch', 'Knochen', 'Farn', 'Fels', 'Zahn'], ['höhle', 'lager', 'grube', 'feuer']], [['Mammut', 'Wolfs', 'Feuer', 'Bären', 'Fluss'], ['lager', 'stein', 'grund', 'feuer']], [['Uru', 'Lag', 'Kisch', 'Mari', 'Ninu', 'Ebla'], ['k', 'asch', 'dur', 'tum', 'ra']], [['Aure', 'Vale', 'Nova', 'Port', 'Clau', 'Mira'], ['lia', 'ntium', 'polis', 'num', 'dia']],
  [['Falken', 'Greifen', 'Linden', 'Königs', 'Erlen', 'Raben', 'Wald', 'Stein'], ['burg', 'stein', 'hausen', 'furt', 'feld', 'brück']], [['Kohlen', 'Eisen', 'Neu', 'Ober', 'Wilhelms', 'Hütten'], ['stadt', 'hafen', 'werk', 'hütte', 'au']], [['Neu', 'Sonnen', 'Park', 'See', 'Berg', 'Süd'], ['stadt', 'heim', 'blick', 'hafen', 'tal']], [['Nova', 'Orbit', 'Helix', 'Astra', 'Kepler', 'Quanta'], [' Prime', ' Neun', ' Kuppel', ' Eins', 'polis']], [['Silber', 'Mond', 'Drachen', 'Nebel', 'Sturm', 'Runen'], ['tor', 'hain', 'fels', 'wacht', 'hall']],
];
