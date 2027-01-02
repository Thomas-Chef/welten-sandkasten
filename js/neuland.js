// Neue Biome, Pflanzen, Lebewesen, 150 Gegenstände und 100 Merkmale
const NEUBIO = { g: 'w', h: 'w', c: 'u', z: 'u', j: 'd', x: 'l', q: 'm', k: 't' }; // Verwandtes Biom: bestimmt Baustil und Kultur
PLANTS.push(P_('Zierkirsche', 'laub', '#f4a8c8', '#ffe4ef', 'wood', { s: 1.05 }), P_('Glyzinie', 'laub', '#b890e0', '#e4d0fa', 'wood', { s: .95 }), P_('Heidekraut', 'blume', '#b05aa8', '#e4a8dc', 'food'), P_('Ginster', 'busch', '#7a9a3a', '#ffd83a', 'food'), P_('Felsnadel', 'stein', '#c4663a', '#e89a5a', 'stone'), P_('Agave', 'kaktus', '#7aa89a', '#f0d04a', 'food', { s: .7 }), P_('Salzkristall', 'kristall', '#f4eef4', '#d8c8e4', 'stone', { s: .8 }), P_('Riesenbambus', 'halm', '#5aa83a', '#a8d85a', 'wood', { s: 1.9 }), P_('Rotahorn', 'laub', '#d8462a', '#f59a3c', 'wood'), P_('Goldbirke', 'laub', '#f0b82e', '#fbe08a', 'wood', { trunk: '#e9e4d6', s: .95 }), P_('Geisterbaum', 'tot', '#c8d0d8', null, 'wood', { s: 1.15 }), P_('Irrwurz', 'blume', '#7af0c8', '#e8fff4', 'food'), P_('Kristallbaum', 'kristall', '#7ad8f0', '#e0faff', 'gold', { s: 1.5 }), P_('Rosenquarz', 'kristall', '#f08ac0', '#ffe0f0', 'gold'));
PLANTS.push(...[['Verkohlter Baum', 'kohlbaum'], ['Verkohlte Tanne', 'kohltanne'], ['Verkohlte Palme', 'kohlpalme'], ['Baumstumpf', 'kohlstumpf'], ['Umgestürzter Stamm', 'kohlstamm']].map(([n, k]) => P_(n, k, '#3a3236', null, 'wood', { burn: false, kohle: 1 }))); // am Ende, damit alte Welten ihre Pflanzen behalten
PLANTS.forEach((p, i) => { if (p) PI[p.n] = i; });
BIOMES.push(
  { k: 'g', n: 'Kirschhain', c: ['#a8c86a', '#9abe5e', '#bcd67e'], t: .5, m: .53, fert: 1.2, pl: ['Zierkirsche', 'Zierkirsche', 'Glyzinie', 'Gänseblümchen', 'Hohes Gras', 'Beerenbusch'], den: .26 },
  { k: 'h', n: 'Heide', c: ['#a09a5a', '#948e50', '#b08aa0'], t: .36, m: .33, fert: .8, pl: ['Heidekraut', 'Heidekraut', 'Ginster', 'Birke', 'Findling', 'Hohes Gras'], den: .24 },
  { k: 'c', n: 'Canyon', c: ['#c8743f', '#b86636', '#dc8a50'], t: .78, m: .17, fert: .35, pl: ['Felsnadel', 'Felsnadel', 'Säulenkaktus', 'Agave', 'Dornbusch', 'Kupferader'], den: .08 },
  { k: 'z', n: 'Salzwüste', c: ['#ece4dc', '#dfd5cc', '#f8f3ee'], t: .97, m: .08, fert: .12, pl: ['Salzkristall', 'Salzkristall', 'Agave', 'Toter Baum'], den: .04 },
  { k: 'j', n: 'Bambuswald', c: ['#7cab4c', '#6f9e42', '#8eba5c'], t: .68, m: .7, fert: 1.3, pl: ['Riesenbambus', 'Riesenbambus', 'Bambus', 'Farn', 'Orchidee'], den: .5 },
  { k: 'x', n: 'Herbstwald', c: ['#b08a40', '#a47e38', '#c49a4c'], t: .4, m: .52, fert: 1, pl: ['Rotahorn', 'Goldbirke', 'Ahorn', 'Eiche', 'Fliegenpilz', 'Farn'], den: .42 },
  { k: 'q', n: 'Geistermoor', c: ['#5a7468', '#50695e', '#668074'], t: .42, m: .95, fert: .7, pl: ['Geisterbaum', 'Geisterbaum', 'Irrwurz', 'Schilf', 'Leuchtpilz', 'Trauerweide'], den: .27 },
  { k: 'k', n: 'Kristallfeld', c: ['#8aa8c0', '#7e9cb4', '#a0bcd2'], t: .12, m: .74, fert: .4, pl: ['Kristallbaum', 'Rosenquarz', 'Zauberkristall', 'Eiskristall', 'Wollgras'], den: .14 },
); BIOMES.forEach((b, i) => { BI[b.k] = i; });
for (const s of SPECIES) if (!/[fo]/.test(s.hab) || s.land) for (const k in NEUBIO) if (s.hab.includes(NEUBIO[k]) && !s.hab.includes(k)) s.hab += k;

/* ---------- Lebewesen ---------- */
const NEUTIER = `
Kirschhirsch|quad|5|#e0b8a0|#fff0f0|HGwP|h|gl|*|5.2
Shiba|quad|3|#e09a4a|#fff4e4|Bw|o|gw|2345678|2.6
Sikahirsch|quad|5|#b8743c|#fff0d8|HGPw|h|gl|*|4.8
Seidenspinner|bug|1|#f4ece0|#e8a8c0|FP|h|gj|*
Mandarinente|bird|2|#c8642a|#3a7ab0|L|h|gm|*|1.6
Blütenfee|bug|2|#ffd0e8|#ffffff|FwA|x|g|8
Heidschnucke|quad|4|#8a8a90|#3a3440|hWk|h|h|*|3.4
Birkhuhn|bird|3|#2a3048|#e2362f|qJT|h|ht|*|2.2
Kreuzkröte|frog|1|#8a9a4a|#f0e060|P|c|hm|*
Brachvogel|bird|3|#a08a68|#d8c8a8|GL|c|hf|*|2.4
Heidelerche|bird|1|#a88a5a|#f0e4cc||o|h|*|.7
Exmoor-Pony|quad|5|#6a4630|#2a2020|BM|h|hw|2345678|5.6
Dickhornschaf|quad|5|#a8845c|#f4ead8|hw|h|cb|*|4.8
Rennkuckuck|bird|3|#8a7458|#e8dcc8|qGJT|c|cu|*|2.2
Krustenechse|quad|3|#d8703a|#2a2028|kJP|c|cu|*|2
Kalifornischer Kondor|bird|5|#2a2630|#e8743a||c|c|*|3.6
Klapperechse|quad|2|#c89058|#8a4a30|kJS|c|cz|*|1.3
Maultierhirsch|quad|5|#a88058|#f0e4d0|HGEw|h|cs|*|5
Salzflamingo|bird|4|#ffc0d0|#ffffff|GN|p|zf|*|3.4
Salzkrebs|crab|1|#f8b8a8|#ffffff||p|z|*
Wüstenluchs|quad|4|#e0b878|#5a4030|Ew|c|zu|*|3.6
Wildesel|quad|5|#d0b898|#fbf4e8|EGw|h|zu|*|5.2
Addax|quad|6|#f4ece0|#a88a68|hGw|h|zu|*|5.4
Sandfuchs|quad|2|#f0d8a8|#ffffff|EBw|c|zu|*|1.5
Bambusratte|quad|2|#8a8078|#d8ccc0|k|h|j|*|1
Goldstumpfnase|ape|4|#e89a3a|#8ac0e0|J|h|j|*|3.2
Takin|quad|7|#c89a4a|#5a4430|hWk|h|jb|*|6.4
Goldfasan|bird|3|#e2362f|#ffd24a|qJ|h|j|*|2.2
Bambusviper|snake|2|#5ac04a|#ffe35a|f|c|j|*|1.8
Riesensalamander|quad|4|#6a5a50|#4a3c38|kJP|c|jm|*|3
Rothirsch|quad|7|#a05a34|#e8c8a0|HGw|h|xl|*|7
Baummarder|quad|2|#7a4a30|#f4d8a0|Jw|c|xn|*|1.5
Kürbiskäfer|bug|1|#f08a2a|#4a7a2a||h|x|*
Waldkauz|bird|3|#9a7650|#e8d8bc||c|xl|*|1.8
Siebenschläfer|quad|1|#a8a098|#f0e8e0|B|h|xl|*|.7
Haselmaus|quad|1|#e0a058|#fff0d8|J|h|xl|*|.5
Moorleiche|ape|4|#5a5a40|#8a9a6a|A|x|q|48|4
Moorhexe|ghost|5|#4a6a5a|#a8f0c8|A|x|q|8
Nebelkrähe|bird|2|#5a606a|#2a2a30||o|qt|*|1.3
Moorfrosch|frog|1|#5a8ac8|#d8e8f8||c|qm|*
Wasserdrache|dragon|6|#4a8a7a|#a8e0c8||c|q|8|8
Sumpfläufer|bird|3|#7a8a80|#e8ece8|GL|c|q|*|2.6
Kristallfuchs|quad|3|#a8d8f0|#ffffff|BwA|c|k|8|2.6
Kristallhirsch|quad|6|#b8c8f0|#f4faff|HGwA|h|k|8|6.4
Quarzkäfer|bug|3|#f0a8d0|#ffffff||x|k|8
Splittergolem|ape|7|#8ab8d8|#e0f8ff|A|x|k|8|8
Schneeziege|quad|5|#f8f8f4|#d8d8d0|hWw|h|kb|*|4.6
Eisfalter|bug|1|#c8ecff|#ffffff|FP|h|ke|*
Seelöwe|fish|6|#7a5a44|#a88464|L|c|of|*|6
Seekuh|fish|7|#8a929a|#b0b8c0|w|h|f|*|7.6
Buckelwal|fish|10|#3a4a5e|#e8eef2|wP|p|o|*|21
Fächerfisch|fish|5|#2a4a8a|#a8c8e8|ITw|c|o|*|5.6
Feuerfisch|fish|2|#e8542a|#ffe8d0|SY|c|f|*|1.4
Steinbutt|fish|3|#a89068|#d8c8a0|P|c|f|*|2
Zitteraal|snake|4|#4a4a3a|#e8b04a|w|c|f|*|3.4
Seestern|crab|1|#f0743a|#ffc87a||c|f|*
Vampirtintenfisch|squid|3|#8a1a2a|#ff6a5a|A|c|o|*|2.4
Riesenassel|crab|4|#b8a8a0|#8a7a74|C|c|o|*
Therizinosaurus|thero|9|#8a7a4a|#5a4a30|WT|h|jlg|0|14
Carnotaurus|thero|8|#a8483a|#5a2a24|P|c|cus|0|12
Kentrosaurus|quad|7|#9a7a4a|#d84a2a|QJYk|h|hx|0|8
Deinonychus|thero|5|#5a7a9a|#e8c86a|W|c|xw|0|4.6
Smilodon|quad|6|#c89a58|#f0dcb8|Kw|c|xt|1|6
Riesenbiber|quad|6|#6a4a34|#3a2a20|kJ|h|xm|1|5.4
Himmelswal|fish|10|#8ab0f0|#fff4c8|wA|x|o|8|22
Mondhase|quad|2|#e8e4ff|#ffffff|EBA|h|gk|8|1.5
Kirin|quad|8|#f0c85a|#4ac0a8|IMJPA|h|g|8|8
Donnerbüffel|quad|8|#4a4a6a|#ffe35a|hWMA|h|ch|8|8.4
Sandwurm|snake|10|#d8a860|#8a5a34|kA|c|zu|8|14
Pilzbär|quad|7|#a87aa8|#f0d8f0|kP|o|pq|8|7
Glutmolch|quad|3|#ff6a2a|#ffd24a|kJA|c|v|8|2.4
Wächterstatue|bot|7|#a8a090|#ffd24a||x|cz|8
Reinigungsdrohne|bot|2|#e8f0f4|#4ac0f0|F|m|w|7
Erntemaschine|bot|6|#4ab04a|#ffd24a|X|m|wg|7`;
for (const l of NEUTIER.trim().split('\n')) { const [name, plan, size, c1, c2, feat, diet, hab, ep, vis] = l.split('|'); if (SP.has(name)) continue; const s = makeSpecies({ name, plan, size: +size, c1, c2, feat, diet, hab, ep: ep === '*' ? [1, 2, 3, 4, 5, 6, 7, 8] : [...ep].map(Number) }); if (/[ghczjxqk]/.test(hab) && !['fish', 'squid'].includes(plan)) s.land = true; if (vis) s.vis = +vis; SPECIES.push(s); SP.set(name, s); }

/* ---------- 150 Gegenstände ---------- Name|Bild|Farbe|Art|Werte|Zeitalter|Merkmal */
const NEUITEM = `
Wurfstein|gem|#9b978f|w|dmg 2 range 2|01|
Mammutstoßzahn|spear|#f0e2c0|w|dmg 5|01|
Feuersteinmesser|sword|#6a6472|w|dmg 3 work 1.1|012|
Speerschleuder|bow|#a87a4c|w|dmg 5 range 4|01|
Feuerfackel|flame|#ff8a2a|w|dmg 3|0123|Leuchtend
Knochendolch|sword|#efe6d0|w|dmg 3 spd 1.05|01|
Bärenfell|armor|#5a3d2c|a|arm 2|01|Kältefest
Mammutpanzer|armor|#8a6a4c|a|arm 3 spd .92|01|Kältefest
Schildkrötenschild|shield|#6a8a4a|a|arm 2.5|012|
Höhlenlöwenkralle|ring|#f0e2c0|x|dmg 1.15|01|
Muschelkette|ring|#f4d8e0|x|hp 1.1|012|
Bernstein|gem|#f0a02a|x|life 1.2|0123|
Feuerbohrer|shovel|#a87a4c|x|work 1.25|01|
Grabstock|shovel|#8a5f38|x|work 1.2|01|
Lederschuhe|boots|#8a5f38|x|spd 1.12|0123|
Honigwabe|food|#f0b02a|f|food 50 heal 20|01234568|
Trockenfleisch|food|#a84a34|f|food 80|012345|
Heilkräuter|leaf|#5aa84a|f|heal 40|0123458|
Schamanentrommel|staff|#c47a4a|x|work 1.1 hp 1.1|01|
Bemalte Maske|eye|#e2553a|x|dmg 1.1|012|
Sichelschwert|sword|#d89a4a|w|dmg 7|2|
Bronzeaxt|axe|#d89a4a|w|dmg 7 work 1.1|2|
Bronzespeer|spear|#d89a4a|w|dmg 6 range .6|2|
Kompositbogen|bow|#c47a3a|w|dmg 7 range 5|23|
Streitkeule|hammer|#c9a06a|w|dmg 6|2|
Turmschild|shield|#c98a4a|a|arm 3.5 spd .94|23|
Leinenpanzer|armor|#efe6d0|a|arm 2.2|23|
Goldmaske|crown|#ffd24a|x|hp 1.2|23|Königsblut
Skarabäus|gem|#3a8ac0|x|life 1.3|23|
Tontafel|book|#c89a6a|x|work 1.25|2|
Töpferscheibe|gear|#c4704a|x|work 1.3|23|
Bronzesichel|spear|#e0a85a|x|work 1.35|2|
Ankh|plus|#ffd24a|x|hp 1.25|23|Langlebig
Dattelkuchen|food|#a8642a|f|food 70|23|
Wasserschlauch|wave|#a87a4c|f|food 30 heal 10|12345|
Räucherwerk|cloud|#c8b8d8|f|heal 50|234|
Spatha|sword|#c9d0d4|w|dmg 9|3|
Falcata|sword|#b8c0c8|w|dmg 9 spd 1.03|3|
Sarissa|spear|#b0b8bc|w|dmg 8 range 1.2|3|
Gastraphetes|bow|#8a5f38|w|dmg 9 range 5|3|
Wurfnetz|flat|#c8b890|w|dmg 4 range 3|38|
Muskelpanzer|armor|#d8a84a|a|arm 4|3|
Kettenhemd|armor|#a8b0b8|a|arm 4.5 spd .97|34|
Hopliten-Helm|helm|#d8a04a|a|arm 3|3|
Rundschild|shield|#d84a34|a|arm 3.2|34|
Siegelring|ring|#e8b632|x|work 1.2 hp 1.05|345|
Abakus|gear|#a87a4c|x|work 1.3|34|
Schriftrolle|scroll|#f0e2c0|x|work 1.25|345|
Sandalen|boots|#c89a6a|x|spd 1.18|23|
Amphore|potion|#c4704a|f|food 50 heal 10|23|
Olivenöl|potion|#c8c03a|f|food 40 heal 20|234|
Theatermaske|moon|#f0e0c0|x|hp 1.12|3|
Zweihänder|sword|#dfe6ea|w|dmg 13 spd .94|48|
Rapier|sword|#e8ecf0|w|dmg 11 spd 1.06|45|
Kriegshammer|hammer|#8a929a|w|dmg 12 spd .95|48|
Kriegsflegel|hammer|#6f7680|w|dmg 11|4|
Langbogen|bow|#7a5233|w|dmg 10 range 6|4|
Lanze|spear|#c4352f|w|dmg 12 range .8|4|
Wurfaxt|axe|#a9b4ba|w|dmg 9 range 3|48|
Plattenpanzer|armor|#c4ccd4|a|arm 7 spd .86|4|
Kettenhaube|helm|#9aa4ac|a|arm 3|4|
Drachenschild|shield|#4a8a4a|a|arm 5|48|
Gambeson|armor|#d8c8a0|a|arm 2.8|4|
Sporen|boots|#e8b632|x|spd 1.2|45|
Sanduhr|clock|#e8cd84|x|work 1.2|45|
Reliquie|sun|#ffe28a|x|hp 1.25|4|Gesegnet
Sense|spear|#a9b4ba|x|work 1.45|45|
Schlüsselbund|gear|#c8a04a|x|work 1.1|456|Dieb
Laute|staff|#c47a3a|x|hp 1.1 work 1.1|4|
Brotlaib|food|#d89a4a|f|food 70|23456|
Käserad|food|#ffd24a|f|food 90|3456|
Met|potion|#f0b02a|f|food 30 heal 25|48|
Theriak|potion|#6a3a7a|f|heal 90|4|Immun
Bajonettgewehr|gun|#6b4526|w|dmg 15 range 6|5|
Donnerbüchse|gun|#c89a4a|w|dmg 17 range 3|5|
Duellpistole|gun|#a87a4c|w|dmg 12 range 4|5|
Dynamit|bomb|#e2362f|w|dmg 21 range 3|5|
Harpune|spear|#8a929a|w|dmg 13 range 4|5|
Lasso|ring|#c89a5a|w|dmg 5 range 4 spd 1.1|5|
Tropenhelm|helm|#f0e8d0|a|arm 2|5|
Kürass|armor|#c8d0d8|a|arm 5|5|
Ledermantel|armor|#5a3d24|a|arm 3 spd 1.04|56|
Zylinder|helm|#2a2630|x|work 1.25|5|
Fernglas|eye|#8a6a4a|x|dmg 1.2|56|
Öllampe|flame|#ffd24a|x|work 1.15|345|Leuchtend
Kompass|clock|#d8a04a|x|spd 1.15|456|
Dampfbohrer|pick|#b87a3c|x|work 1.8 spd .95|5|
Mikroskop|eye|#c8a04a|x|work 1.4|567|Genial
Grubenlampe|sun|#ffd24a|x|work 1.3|56|
Fahrrad|gear|#4a7ac0|x|spd 1.4|567|
Konserve|food|#a8b0b8|f|food 85|567|
Schokolade|food|#6a3d24|f|food 45 heal 15|567|
Hustensaft|potion|#8a3a5a|f|heal 45|56|
Kaffee|potion|#5a3a24|f|food 20 heal 10|4567|
Scharfschützengewehr|gun|#4a5a3a|w|dmg 24 range 10|6|
Pumpgun|gun|#3a3440|w|dmg 23 range 3|6|
Pistole|gun|#5a5a62|w|dmg 14 range 5|6|
Bazooka|gun|#56653c|w|dmg 32 range 6 spd .85|6|
Flammenwerfer|flame|#e8602a|w|dmg 20 range 3|56|Feuerfest
Elektroschocker|bolt|#ffe35a|w|dmg 12 range 2|67|
Kettensäge|gear|#e8762a|w|dmg 19 work 1.4|6|
Motorradhelm|helm|#e2362f|a|arm 4|6|
Tarnanzug|armor|#6a7a4a|a|arm 5 spd 1.05|6|
Feuerwehranzug|armor|#e8b632|a|arm 4|6|Feuerfest
Taucheranzug|armor|#2a5a8a|a|arm 3|67|Kiemen
Daunenjacke|armor|#e2559a|a|arm 2|67|Kältefest
Smartphone|gem|#3a4a5a|x|work 1.4|67|
Laptop|book|#8a969e|x|work 1.55|67|
Akkuschrauber|hammer|#3aa04a|x|work 1.6|67|
Skateboard|boots|#e8762a|x|spd 1.35|6|
Rucksack|armor|#c4553a|x|work 1.25 hp 1.1|67|
Sonnenbrille|eye|#2a2630|x|dmg 1.1 spd 1.05|67|
Kopfhörer|moon|#e2362f|x|work 1.2|67|
Pizza|food|#f0a02a|f|food 95|67|
Eiswaffel|food|#ffc0d8|f|food 40|567|
Energiegetränk|potion|#4ae06a|f|food 25 heal 20|67|Flink
Impfspritze|spear|#8ad0f0|f|heal 60|67|Immun
Verbandsrolle|plus|#fff4f4|f|heal 45|567|
Railgun|gun|#4a8af0|w|dmg 34 range 11 spd .94|7|
Ionenblaster|gun|#b06af0|w|dmg 23 range 7|7|
Laserpeitsche|wave|#ff4a8a|w|dmg 26 range 2|7|
Gravitonhammer|hammer|#6a5af0|w|dmg 33 spd .9|7|
Quantenbogen|bow|#7af0f0|w|dmg 25 range 9|7|
Raumanzug|armor|#f0f4f8|a|arm 7|7|Kiemen
Nanorüstung|armor|#3a4a5a|a|arm 12|7|
Holoschild|shield|#8af0ff|a|arm 9 spd 1.05|7|
Tarnfeld|wind|#a8d8e0|a|arm 8 spd 1.15|7|
Neurochip|atom|#e04af0|x|work 1.8|7|Genial
Raketenrucksack|flame|#e8542a|x|spd 1.45|7|Beflügelt
Robohand|hand|#a8b4bc|x|dmg 1.3 work 1.5|7|Cyborg
Zeitmesser|clock|#7af0d8|x|spd 1.4 work 1.3|7|
Fusionszelle|sun|#ffe35a|x|hp 1.4 dmg 1.2|7|
Nährpaste|food|#a8d86a|f|food 100|7|
Regenerationsgel|potion|#4af0a0|f|heal 160|7|
Klonserum|potion|#f04a8a|f|heal 80|7|Fruchtbar
Runenschwert|sword|#7a9af0|w|dmg 24|8|
Donnerhammer|hammer|#ffe35a|w|dmg 29 range 2|8|
Schattendolch|sword|#4a3a6a|w|dmg 19 spd 1.2|8|
Phönixbogen|bow|#ff7a2a|w|dmg 22 range 7|8|Feuerfest
Sturmstab|staff|#7ac8f0|w|dmg 23 range 7|8|
Knochenstab|staff|#efe6d0|w|dmg 21 range 6|8|
Mondsichel|moon|#d8e0ff|w|dmg 21|8|Nachtauge
Zwergenpanzer|armor|#b87a4a|a|arm 9 spd .95|8|
Elfenmantel|armor|#6ac08a|a|arm 6 spd 1.2|8|
Einhornamulett|ring|#ffc8f0|x|hp 1.6|8|Heilkraft
Drachenherz|heart|#e2362f|x|dmg 1.5 hp 1.3|8|Feuerodem
Siebenmeilenstiefel|boots|#c43ad0|x|spd 1.7|8|
Feenstaubbeutel|star|#ffd8f8|x|spd 1.3|8|Beflügelt
Runenbuch|book|#6a4ac0|x|work 1.7|8|Magiebegabt
Zaubertrank|potion|#4a8af0|f|heal 120|8|Stark
Ambrosia|food|#ffe28a|f|food 120 heal 80|8|Langlebig`;
{ const alle = [0, 1, 2, 3, 4, 5, 6, 7, 8]; void alle; for (const l of NEUITEM.trim().split('\n')) { const [n, gl, c, slot, w, ep, tr] = l.split('|'); if (ITEMS.some(i => i.n === n)) continue; const m = {}, q = w.split(' '); for (let i = 0; i < q.length; i += 2) m[q[i]] = +q[i + 1]; ITEMS.push(I_(n, gl, c, slot, m, [...ep].map(Number), tr)); } }

/* ---------- 100 Merkmale ---------- Name|Bild|Farbe|Werte|Sonderregeln */
const NEUTRAIT = `
Muskelprotz|axe|#d8643a|dmg 1.4 hp 1.2|
Schmächtig|down|#c8b8a8|dmg .8 hp .85 spd 1.1|
Sprinter|wind|#4ac0f0|spd 1.6 hp .9|
Ausdauernd|heart|#e8743a|spd 1.15 hung .8|
Schlafmütze|moon|#8a8ac0|spd .8 work .75|
Frühaufsteher|sun|#ffd24a|work 1.3|
Nachteule|moon|#5a5ac0|work 1.15 dmg 1.1|glow
Kerngesund|plus|#5ac06a|hp 1.4|immune
Kränklich|skull|#a8b06a|hp .7 life .8|
Zähhaut|armor|#a88a68|arm 2|
Schuppenhaut|armor|#5a9a6a|arm 4 spd .95|
Steinhaut|armor|#9a948c|arm 7 spd .8|fireproof
Glasknochen|x|#d8e8f0|hp .5 spd 1.15|
Riesenwüchsig|up|#c47a3a|size 1.3 hp 1.5 dmg 1.2|
Zwergwüchsig|down|#e0a8c8|size .8 spd 1.1 hung .8|
Pummelig|food|#f0b08a|size 1.12 hp 1.25 spd .88|
Dürr|down|#d8c8a0|size .92 hp .85 hung .8|
Langbeinig|up|#a8c86a|spd 1.25|
Kurzbeinig|down|#b89a7a|spd .8 hp 1.1|
Adleraugen|eye|#f0b02a|dmg 1.25|
Kurzsichtig|eye|#a8a8b0|dmg .85|
Feine Nase|eye|#d88a6a|hung .85 work 1.1|
Scharfe Krallen|hand|#e8e0d0|dmg 1.35|
Giftstachel|spear|#8ad04a|dmg 1.1|venom
Säurespucker|drop|#a8e03a|dmg 1.25|venom
Eisatem|snow|#a8e0ff|dmg 1.15|ice,coldproof
Glutherz|flame|#ff5a2a|hp 1.2|fireproof
Funkenschläger|bolt|#ffe35a|dmg 1.2|fire
Winterfell|snow|#e8f0f4|hp 1.1|coldproof
Wüstenkind|sun|#e8b85a|hung .7|fireproof
Wasserratte|wave|#4a9ad0|spd 1.1|swim
Segler|wind|#c8e8f0||fly
Federleicht|wind|#f0f4f8|spd 1.3 hp .8|
Selbstheiler|plus|#4ad08a|hp 1.1|regen
Phönixseele|flame|#ff9a3a|hp 1.1|undead
Unverwüstlich|shield|#6a8ab0|hp 1.7 arm 1|
Steinalt|clock|#c8c0b0|life 1.6 spd .9|
Kurzlebig|clock|#e08a8a|life .6 fert 1.5|
Zeitlos|clock|#a88af0|life 3|
Kinderreich|heart|#ff8ab0|fert 1.7|
Einzelkind|heart|#c0a0a8|fert .6 work 1.15|
Zwillingsblut|heart|#f0a0d0|fert 2.4 hp .9|
Vielfraß|food|#c8743a|hung 1.9 dmg 1.2|
Asket|leaf|#a8b88a|hung .4 hp .95|
Vegetarier|leaf|#6ac04a|hung .9|peaceful
Feinschmecker|food|#e85a5a|hung 1.2 work 1.1|
Arbeitstier|hammer|#e8a03a|work 1.8 life .9|
Tüftler|gear|#8aa0b0|work 1.5|
Tollpatsch|x|#d89a8a|work .7|
Tagträumer|cloud|#c0d0f0|work .8 hp 1.05|
Perfektionist|star|#7ac0f0|work 1.3 spd .95|
Handwerker|hammer|#b87a4a|work 1.45|
Kräuterkundig|leaf|#5a9a5a|hp 1.15|green,regen
Waldläufer|bow|#4a8a4a|spd 1.2 dmg 1.1|green
Bergsteiger|up|#8a8a8a|spd 1.1 hp 1.15|coldproof
Seebär|wave|#2a6a9a|hp 1.2|swim
Nomade|boots|#d8a86a|spd 1.2 hung .85|
Sesshaft|house|#b88a5a|work 1.2 spd .92|
Mutig|sword|#e2553a|dmg 1.25|
Feige|down|#e8e09a|dmg .7 spd 1.25|
Tapfer|shield|#4a7ad0|hp 1.2 arm 1|
Jähzornig|flame|#d83a2a|dmg 1.4 life .9|
Berserker|axe|#b82a2a|dmg 1.8 arm -1|rage
Sanftmütig|heart|#f8d0d8|dmg .7 hp 1.1|peaceful
Stur|hammer|#8a6a5a|hp 1.2 spd .92|
Listig|eye|#6a9a6a|dmg 1.15 work 1.15|
Taschendieb|hand|#5a4a6a|spd 1.2|thief
Ehrlich|sun|#fff0b0|work 1.1|
Charismatisch|star|#ffb0d8|hp 1.1|leader
Anführer|crown|#f0c03a|dmg 1.15 hp 1.15|leader
Einzelgänger|moon|#7a7a9a|dmg 1.2 fert .7|
Herdentier|paw|#c8a87a|hp 1.1 fert 1.2|
Glückskind|star|#7ae07a|hp 1.2 dmg 1.1|
Pechvogel|cloud|#6a6a7a|hp .85 dmg .9|
Schutzengel|sun|#fff8d8|hp 1.5|immune
Seher|eye|#b08af0|work 1.2 life 1.2|
Schlafwandler|moon|#9ab0d8|spd .9|glow
Mondsüchtig|moon|#d8d8ff|dmg 1.2|glow
Sonnenkind|sun|#ffc83a|hp 1.15 work 1.1|glow
Schattenläufer|cloud|#3a3450|spd 1.35 dmg 1.15|
Runenträger|staff|#7a8af0|dmg 1.3 arm 2|
Drachenblut|flame|#c4352f|dmg 1.5 hp 1.4|fireproof
Trollblut|up|#5a7a4a|size 1.2 hp 1.5 work .85|regen
Elfenblut|leaf|#8ae0a8|spd 1.2 life 1.8|
Wolfsblut|paw|#7a8088|dmg 1.35 spd 1.15 hung 1.2|
Bärenkräfte|paw|#7a5238|dmg 1.5 hp 1.35 hung 1.3|
Fuchsschlau|paw|#e8762a|work 1.3 spd 1.1|
Katzenpfoten|paw|#e0b080|spd 1.3|
Elefantengedächtnis|book|#9a9aa8|work 1.35 life 1.2|
Bienenfleiß|leaf|#f0c02a|work 1.6 size .95|
Zauberlehrling|staff|#c06ae8|dmg 1.25|
Verhext|skull|#8a4a9a|hp .8 work .8|
Untot|skull|#8aa08a|hp 1.2 hung .3|undead,sterile
Vergesslich|cloud|#c8c8d0|work .85|
Buchwurm|book|#a86a4a|work 1.35 dmg .9|
Kampferprobt|sword|#a8b0b8|dmg 1.35 arm 1|
Narbengesicht|sword|#c8847a|dmg 1.2 hp 1.1|
Pulverfass|bomb|#e0702a|dmg 1.2|explode
Nanoblut|gear|#4ad0c0|hp 1.3|regen,immune
Magnetisch|gear|#6a7a9a|arm 3 spd .95|`;
for (const l of NEUTRAIT.trim().split('\n')) { const [n, gl, c, w, f] = l.split('|'); if (TRAITS.some(t => t.n === n)) continue; const m = {}, q = w ? w.split(' ') : []; for (let i = 0; i < q.length; i += 2) m[q[i]] = +q[i + 1]; TRAITS.push(T_(n, c, gl === 'drop' ? 'rain' : gl, m, f ? f.split(',') : [])); }
// Damit kommen Lebewesen von allein auf die Welt
const GEBURT_TR = 'Stark,Flink,Zäh,Träge,Genügsam,Langlebig,Fruchtbar,Fleißig,Faul,Friedfertig,Schwach,Dickhäutig,Gefräßig,Genial,Muskelprotz,Schmächtig,Sprinter,Ausdauernd,Schlafmütze,Frühaufsteher,Nachteule,Kerngesund,Zähhaut,Pummelig,Dürr,Langbeinig,Kurzbeinig,Adleraugen,Kurzsichtig,Feine Nase,Kinderreich,Vielfraß,Asket,Arbeitstier,Tüftler,Tollpatsch,Tagträumer,Handwerker,Waldläufer,Bergsteiger,Nomade,Mutig,Feige,Tapfer,Stur,Listig,Ehrlich,Charismatisch,Einzelgänger,Glückskind,Pechvogel,Schlafwandler,Buchwurm,Vergesslich'.split(',');
