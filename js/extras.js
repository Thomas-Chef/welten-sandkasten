// Fahrzeuge, Fantasy-Kreaturen, Festungen, Armeen und die Herrschaft als König
/* ---------- 35 weitere Fantasy-Kreaturen ---------- */
const FANTASY = `
Zyklop|ape|9|#c99a6a|#e8c49a|A|o|bv|8
Oger|ape|8|#8a9a5a|#b8c48a|h|o|ml|8
Werwolf|ape|6|#5a4a44|#8a7a70|AJ|c|ln|8
Waldschrat|ape|5|#5f7a3a|#8a6a44||o|ld|8
Steinriese|ape|10|#8f8b84|#c4bfb4||x|b|8
Eisriese|ape|10|#8cc0dc|#e0f4fa||c|et|8
Feuerriese|ape|10|#b8402a|#ffb03a|h|c|v|8
Harpyie|bird|5|#8a5a7a|#e8b890|J|c|bs|8
Donnervogel|bird|8|#3f5a9a|#ffe35a|JT|c|bw|8
Mondeule|bird|3|#c4c8f0|#f7f7ff|P|c|lp|8
Riesenadler|bird|8|#8a5a34|#f7f3e8||c|bn|8
Mantikor|quad|7|#c4603a|#7a2f2a|MFD|c|su|8
Chimäre|quad|8|#c98f45|#5f9a4a|3hJF|c|vb|8
Sphinx|quad|8|#e0bd72|#3f7fd0|FJV|o|u|8
Nachtmahr|quad|6|#2b2438|#8a4fd8|GMA|c|mv|8
Hippogreif|quad|7|#a87a50|#f0e2c8|FGw|o|bw|8
Mondhirsch|quad|6|#c8d4f0|#ffffff|HGA|h|lp|8
Feuerfuchs|quad|3|#ff6a2a|#ffd24a|BA|c|vl|8
Kristallbär|quad|8|#a07ad8|#d8c4f5|kY|o|bp|8
Moosbüffel|quad|8|#5f8a44|#8a6a44|hWP|h|wm|8
Schattenwolf|quad|6|#332c48|#5a4a7a|BA|c|nlm|8
Blitzluchs|quad|4|#f0d040|#3f4a8a|PE|c|bn|8
Riesenwurm|snake|9|#d8a878|#a8703f|S|c|u|8
Lindwurm|snake|8|#4a8a5a|#c4d05a|Vf|c|lm|8
Regenbogenschlange|snake|5|#e04a8a|#4ac0e0|S|h|d|8
Riesenkröte|frog|7|#7a8a4a|#c49a5a|P|c|m|8
Skarabäuskönig|bug|6|#2f8a9a|#ffd24a|X|o|u|8
Mottenkönigin|bug|6|#c4a8d8|#f0d8a0|FP|h|p|8
Todesritter|ape|6|#4a4a5a|#b0f0d0|A|x|mv|8
Banshee|ghost|5|#b8e8e0|#6aa8a0|Y|x|m|8
Schattengeist|ghost|5|#4a3a6a|#2b2040|A|x|pm|8
Eisgeist|ghost|3|#c4ecf8|#8cc8e8|Y|x|e|8
Königsschleim|slime|8|#5ab0e8|#ffd24a|P|o|pm|8
Schattendrache|dragon|10|#3a2f54|#8a4fd8|A|c|vm|8
Golddrache|dragon|9|#e0a82a|#fff0a8||c|bs|8`;
/* ---------- Fahrzeuge ---------- Name|Form|Größe|Farbe|Zeitalter|Ort l/w/a|Leben|Angriff|Reichweite|Tempo|Aufgabe */
const VEHICLES = `
Streitwagen|streitwagen|5|#a87a4c|23|l|120|12|1|2.4|kampf
Planwagen|planwagen|5|#a87a4c|2348|l|100|0|0|1.5|handel
Rammbock|ramme|6|#7a5233|012348|l|260|40|0|1|kampf
Katapult|katapult|6|#8a5f38|2348|l|140|45|7|.9|kampf
Belagerungsturm|bturm|8|#8a5f38|2348|l|320|0|0|.9|kampf
Balliste|balliste|5|#7a5233|234|l|110|35|8|1|kampf
Tribok|tribok|8|#8a5f38|48|l|160|85|10|.8|kampf
Mörser|katapult|5|#4a4a54|5|l|150|70|9|1|kampf
Artillerie|katapult|7|#5f6f44|6|l|220|95|11|1.2|kampf
Plasmageschütz|katapult|7|#8fd8d2|7|l|300|120|11|1.6|kampf
Versorgungswagen|planwagen|5|#8a6a44|0123458|l|170|0|0|1.6|eskorte
Versorgungslaster|laster|6|#5f6f44|67|l|240|0|0|2|eskorte
Langschiff|segler|6|#8a5f38|4|w|220|14|3|1.9|kampf
Handelsschiff|segler|7|#a8703f|58|w|240|0|0|1.7|handel
Piratenschiff|segler|7|#4a3426|5|w|300|24|5|2|pirat
Piratenkutter|dampfer|6|#3a3440|6|w|340|40|6|2.4|pirat
Kriegsgaleone|segler|8|#6b4526|58|w|420|40|6|1.7|kampf
Heißluftballon|ballon|6|#e2552f|45|a|90|0|0|1.3|zivil
Zeppelin|zeppelin|9|#c4b89a|56|a|380|45|3|1.5|kampf
Dampfwagen|auto|4|#6f6b76|5|l|130|0|0|1.8|handel
Kanonenwagen|katapult|6|#5a5a62|5|l|190|60|8|1.2|kampf
Doppeldecker|doppel|6|#c4352f|5|a|150|22|5|3.4|kampf
Dampfschiff|dampfer|8|#4a4458|5|w|420|45|6|1.9|kampf
Auto|auto|4|#3f7fd0|6|l|110|0|0|2.9|zivil
Rennwagen|auto|4|#e2362f|67|l|90|0|0|4.2|zivil
Lastwagen|laster|6|#d8a13c|6|l|200|0|0|2|handel
Feuerwehrwagen|laster|6|#e2362f|6|l|220|0|0|2.6|loesch
Krankenwagen|laster|5|#f4f4f0|67|l|160|0|0|2.8|hilfe
Panzer|panzer|7|#5f6f44|6|l|600|75|7|1.6|kampf
Hubschrauber|hub|6|#56653c|6|a|240|32|6|3|kampf
Kampfjet|jet|7|#8a96a0|6|a|260|55|7|5|kampf
Bomber|jet|9|#5a6450|6|a|380|95|2|3.2|kampf
Frachtschiff|dampfer|8|#4f6f8a|6|w|480|0|0|2|handel
Kriegsschiff|dampfer|9|#7a8690|6|w|800|80|9|2|kampf
U-Boot|uboot|7|#3f4a54|67|w|420|75|6|2|kampf
Schwebepanzer|schwebe|7|#5a7a84|7|l|800|105|8|2.4|kampf
Raumgleiter|jet|8|#e4f0f0|7|a|460|90|8|5.5|kampf
Schwebetaxi|schwebe|4|#ffd24a|7|l|140|0|0|3.6|zivil
Raumfrachter|zeppelin|9|#a9bcc4|7|a|600|0|0|2|handel
Himmelsschiff|flugschiff|9|#8a5f38|8|a|460|55|6|2|kampf
Zauberteppich|teppich|4|#a04ad0|8|a|90|0|0|3|zivil
Golemwagen|panzer|7|#8f8b84|8|l|700|60|3|1.2|kampf
Einbaum|segler|4|#8a5f38|01|w|70|0|0|1.3|handel
Kriegskanu|segler|5|#7a4a2c|01|w|110|9|2|1.6|kampf
Räuberfloß|segler|5|#6b4a30|012|w|130|11|2|1.5|pirat
Papyrusbarke|segler|6|#d8b860|2|w|160|0|0|1.5|handel
Rudergaleere|segler|6|#a8703f|2|w|220|18|3|1.8|kampf
Corbita|segler|7|#b07a44|3|w|240|0|0|1.6|handel
Trireme|segler|8|#a86a3a|3|w|330|28|3|2.1|kampf
Liburne|segler|7|#5a3a2a|3|w|260|22|3|2.2|pirat
Handelskogge|segler|7|#a8703f|4|w|270|0|0|1.6|handel
Kriegskogge|segler|7|#8a5a34|4|w|340|30|5|1.7|kampf
Freibeuterkogge|segler|7|#4a3426|4|w|290|24|4|1.9|pirat
Dampffrachter|dampfer|8|#5a4a48|5|w|380|0|0|1.8|handel
Frachtgleiter|dampfer|8|#c8dcdc|7|w|600|0|0|2.8|handel
Schwebekreuzer|dampfer|9|#8fb0b8|7|w|950|95|9|2.6|kampf
Piratengleiter|dampfer|7|#3a3440|7|w|420|50|7|3|pirat
Geisterschiff|segler|8|#4a5a5a|8|w|380|32|5|2.1|pirat`;
for (const l of FANTASY.trim().split('\n')) { const [name, plan, size, c1, c2, feat, diet, hab, ep] = l.split('|'); if (/Riesenadler|Harpyie|Donner|Mond/.test(name)) FLY.add(name); if (/Mantikor|Chimäre|Sphinx|Hippogreif|drache/.test(name)) FLY.add(name); if (/Feuerriese|Feuerfuchs|Chimäre|Golddrache/.test(name)) FIREP.add(name); if (/Eisriese|Eisgeist/.test(name)) ICEP.add(name); if (/Mantikor|Lindwurm|kröte|Schattendrache/.test(name)) VENOM.add(name); const o = makeSpecies({ name, plan, size: +size, c1, c2, feat, diet, hab, ep: [8] }); SPECIES.push(o); SP.set(name, o); }
for (const l of VEHICLES.trim().split('\n')) { const [name, body, size, c1, ep, at, hp, dmg, range, speed, job] = l.split('|'); const o = makeSpecies({ name, plan: 'veh', body, size: +size, c1, c2: '#3a3440', feat: '', diet: 'x', hab: at === 'w' ? 'fo' : at === 'a' ? 'a' : 'wlndsutembvp', ep: [...ep].map(Number), hp: +hp, dmg: +dmg || .1, speed: +speed, life: 999, fly: at === 'a', flags: ['immortal', 'immune', 'sterile'] }); o.veh = 1; o.at = at; o.job = job; o.vr = +range; o.war = job === 'kampf'; if (at === 'w') o.land = false; SPECIES.push(o); SP.set(name, o); }
// Schiffe: groß, mit Segeln, Rahen, Geschützen und Kielwasser
function drawShip(sp, fr, col) {
  const pir = /Pirat/.test(sp.name), P = new Pix(120, 96), a = sp.c1, b = sp.body, s = sp.size, gy = 86, L = Math.round(s * 5.6), x = 60 - (L >> 1), D = '#33262e', wood = '#7a5233', drk = dark(a, .28);
  const flag = (X, Y, c = col) => { P.rect(X, Y - 6, 1, 7, D); P.rect(X + 1, Y - 6, 7 - fr, 4, c); if (pir) P.rect(X + 3, Y - 5, 2, 2, '#fff'); };
  const rumpf = (h, up) => { for (let j = 0; j < h; j++) { const q = Math.round(j * j / h * .55), v = Math.max(0, Math.round((h * .5 - j) * .9)); P.rect(x + q - v * .3, gy - h + j, L - q * 1.6 + v, 1, j < 2 ? lite(a, .18) : j % 3 === 2 ? drk : a); } if (up) { P.rect(x - 2, gy - h - 5, L * .22, 6, a); P.rect(x - 2, gy - h - 6, L * .22 + 1, 1, lite(a, .25)); P.rect(x + L * .86, gy - h - 3, L * .16, 4, a); } };
  const segel = (X, Y, w, h, c) => { P.rect(X - w / 2 - 1, Y - 1, w + 2, 1, wood); for (let j = 0; j < h; j++) { const q = Math.round(Math.sin(j / h * 3.1) * 2); P.rect(X - w / 2 + q * .5, Y + j, w, 1, j > h * .4 && j < h * .62 ? lite(c, .5) : c); } P.rect(X + w / 2 + 1, Y + 2, 1, h - 4, lite(c, .35)); };
  if (b === 'segler') {
    const lang = s < 7 || /Lang/.test(sp.name), n = lang ? 1 : s > 7 ? 3 : 2, h = lang ? 8 : 12; rumpf(h, !lang); if (lang) { P.line(x + L + 2, gy - h, x + L + 6, gy - h - 11, a, 2); P.rect(x + L + 6, gy - h - 13, 4, 3, a); P.set(x + L + 8, gy - h - 12, '#ffd24a'); P.line(x - 2, gy - h, x - 6, gy - h - 9, a, 2); for (let i = 5; i < L - 4; i += 6) P.ell(x + i, gy - h - 1, 5, 5, (i / 6 | 0) % 2 ? col : '#f0e2c0'), P.line(x + i + 2, gy - 3, x + i - 2 + fr * 4, gy + 2, wood); } else { P.line(x + L, gy - h - 1, x + L + 11, gy - h - 7, wood, 2); for (let i = 6; i < L - 6; i += 6) if (sp.job !== 'handel') P.rect(x + i, gy - h + 4, 3, 2, D), P.rect(x + i + 1, gy - h + 4, 1, 1, '#c9983a'); P.rect(x, gy - h - 4, 3, 2, '#ffe28a'); }
    for (let i = 0; i < n; i++) { const X = Math.round(x + (i + .55) * L / n), H = lang ? 30 : 38 + (i === 1 ? 7 : 0), w = L / n * (lang ? .62 : .78), c = pir ? i % 2 ? '#3a3040' : '#2b2430' : sp.job === 'kampf' ? lite(col, .12) : i % 2 ? '#e8dcc0' : '#f7efdc'; P.rect(X, gy - h - H, 2, H + 1, wood); P.line(X, gy - h - H, x + (i + .05) * L / n, gy - h, '#8a7a60'); segel(X + 1, gy - h - H + 5, lang ? w : w * .72, lang ? 17 : 11, c); if (!lang) segel(X + 1, gy - h - H + 18, w, 14, c); if (lang) for (let q = -w / 2; q < w / 2; q += 5) P.rect(X + 1 + q, gy - h - H + 6, 2, 15, '#f7efdc'); if (pir && i === 0) P.rect(X - 1, gy - h - H + 22, 5, 4, '#f5f0e6'), P.rect(X, gy - h - H + 23, 1, 1, D), P.rect(X + 2, gy - h - H + 23, 1, 1, D), P.rect(X, gy - h - H + 27, 3, 1, '#f5f0e6'); flag(X, gy - h - H, pir ? '#1b1622' : col); }
  } else if (b === 'dampfer') {
    const fracht = sp.job === 'handel', h = 11; for (let j = 0; j < h; j++) { const q = Math.round(j * j / h * .35); P.rect(x + q, gy - h + j, L - q * 1.4 + (h - j) * .8, 1, j > h - 4 ? '#a8352c' : j === 0 ? lite(a, .3) : a); } for (let i = 5; i < L - 6; i += 5) P.rect(x + i, gy - h + 3, 2, 2, '#cfe6f0');
    const rauch = X => { P.ell(X - 4 - fr * 2, gy - h - 34, 9, 7, '#b9b5b5'); P.ell(X - 10 - fr * 2, gy - h - 40, 11, 8, '#cfcbc8'); };
    if (fracht) { P.rect(x + 2, gy - h - 16, 11, 16, '#efeae0'); P.rect(x + 3, gy - h - 14, 9, 3, '#7ab8cc'); P.rect(x + 4, gy - h - 24, 5, 8, col); rauch(x + 6); const C = ['#d8403a', '#3f7fd0', '#e8b02e', '#2fa08a', '#e87a2c']; for (let r = 0; r < 2; r++) for (let i = 0; i < 4 - r; i++) { const X = x + 15 + i * 7 + r * 3; if (X < x + L - 5) P.rect(X, gy - h - 5 - r * 5, 6, 5, C[(i + r * 2) % 5]), P.rect(X, gy - h - 5 - r * 5, 1, 5, dark(C[(i + r * 2) % 5], .25)); } }
    else { P.rect(x + L * .28, gy - h - 7, L * .42, 7, lite(a, .22)); P.rect(x + L * .38, gy - h - 14, L * .2, 8, lite(a, .32)); P.rect(x + L * .39, gy - h - 12, L * .18, 2, '#bfe3ef'); P.rect(x + L * .46, gy - h - 30, 1, 17, D); P.rect(x + L * .42, gy - h - 25, L * .1, 1, D); const k = L * .3; P.rect(x + k - 2, gy - h - 21, 5, 14, dark(a, .1)); P.rect(x + k - 2, gy - h - 21, 5, 2, D); P.rect(x + k + L * .28, gy - h - 18, 5, 11, dark(a, .1)); rauch(x + k); for (const [X, d] of [[x + L * .78, 1], [x + L * .08, -1]]) P.ell(X, gy - h - 5, 8, 7, lite(a, .1)), P.rect(d > 0 ? X + 7 : X - 9, gy - h - 4 + fr * .6, 10, 2, D); flag(x + L * .46, gy - h - 29, pir ? '#1b1622' : col); }
  } else { P.ell(x, gy - 13, L, 13, a); P.rect(x + L * .42, gy - 21, 10, 10, a); P.rect(x + L * .42 + 6, gy - 28, 1, 8, D); P.rect(x + L * .42 + 6, gy - 28, 4, 1, D); P.rect(x + 6, gy - 8, L - 12, 1, col); P.rect(x + L * .42 + 2, gy - 18, 5, 3, col); for (let i = 8; i < L - 8; i += 6) P.rect(x + i, gy - 5, 2, 1, dark(a, .35)); P.rect(x - 3, gy - 10 + fr, 3, 5, '#c9983a'); P.rect(x + L * .75, gy - 12, 5, 2, drk); }
  const Q = P.shade(.2, .22).outline('#2a1a22'); for (let i = -6; i < L + 5; i += 3) if (hash(i, fr, 5) > .3) Q.rect(x + i, gy - 1 + (hash(i, fr) * 3 | 0), 4, 1, '#e4f6f6'); return Q.trim().canvas();
}
function drawVehicle(sp, fr, col = '#d8403a') {
  if (sp.at === 'w') return drawShip(sp, fr, col);

  if (/Pirat/.test(sp.name)) col = '#2f2838'; const P = new Pix(60, 48), a = sp.c1, b = sp.body, s = sp.size, gy = 42, x = 12, L = Math.round(8 + s * 2.3), D = '#33262e', wood = '#7a5233';
  const wheel = (X, r = 5, c = D) => { P.ell(X, gy - r, r, r, c); P.set(X + (r >> 1), gy - (r >> 1) - 1, '#c9b090'); if (fr) P.set(X + (r >> 1) + 1, gy - (r >> 1) - 1, '#c9b090'); }, flag = (X, Y) => { P.rect(X, Y - 7, 1, 7, D); P.rect(X + 1, Y - 7, 4, 3, col); };
  if (b === 'streitwagen') { P.ell(x + 11, gy - 9, 10, 5, '#8a5430'); P.rect(x + 12, gy - 5, 1, 5, '#6a3f24'); P.rect(x + 18 + fr, gy - 5, 1, 5, '#6a3f24'); P.ell(x + 19, gy - 13, 4, 5, '#8a5430'); P.rect(x, gy - 9, 8, 6, a); P.rect(x, gy - 9, 8, 1, col); P.rect(x + 3, gy - 14, 3, 5, '#e8b890'); P.line(x + 7, gy - 5, x + 12, gy - 6, wood); wheel(x + 1, 6, wood); }
  else if (b === 'planwagen') { P.rect(x, gy - 7, L, 4, a); P.ell(x, gy - 15, L, 12, '#f2ead6'); P.rect(x, gy - 7, L, 4, a); P.rect(x + 3, gy - 14, 1, 7, '#d8ccb0'); P.rect(x + L - 5, gy - 14, 1, 7, '#d8ccb0'); P.rect(x, gy - 8, L, 1, col); wheel(x + 1); wheel(x + L - 6); }
  else if (b === 'ramme') { P.tri(x, gy - 16, L, 8, wood); P.rect(x + 2, gy - 9, 1, 6, D); P.rect(x + L - 3, gy - 9, 1, 6, D); P.rect(x - 1 + fr, gy - 8, L + 5, 3, a); P.rect(x + L + 3 + fr, gy - 9, 3, 5, '#8f8b84'); wheel(x + 1, 4); wheel(x + L - 5, 4); flag(x + 4, gy - 11); }
  else if (b === 'katapult') { P.rect(x, gy - 6, L, 3, a); if (/Kanone|Mörser|Artillerie|geschütz/.test(sp.name)) { P.line(x + 6, gy - 8, x + L + 4, gy - 12, '#4a4a54', 4); } else { P.line(x + L - 6, gy - 6, x + 2 + fr * 3, gy - 18, wood, 2); P.ell(x + fr * 3, gy - 21, 5, 4, '#8f8b84'); P.line(x + L - 4, gy - 6, x + L - 9, gy - 13, wood); } wheel(x + 1); wheel(x + L - 6); flag(x + 1, gy - 6); }
  else if (b === 'bturm') { P.rect(x + 2, gy - 34, 17, 31, a); for (let i = 0; i < 4; i++) P.rect(x + 2, gy - 33 + i * 8, 17, 1, dark(a, .25)); P.line(x + 3, gy - 5, x + 17, gy - 31, dark(a, .2)); for (let i = 0; i < 17; i += 4) P.rect(x + 2 + i, gy - 36, 2, 2, a); P.rect(x + 19, gy - 27 + fr, 8, 2, wood); P.rect(x + 13, gy - 26, 5, 6, D); P.rect(x + 5, gy - 18, 7, 6, col); wheel(x + 1, 5, wood); wheel(x + 14, 5, wood); flag(x + 9, gy - 35); }
  else if (b === 'balliste') { P.rect(x, gy - 6, L, 3, a); P.line(x + 4, gy - 9, x + L + 2, gy - 12, wood, 2); P.line(x + L - 7, gy - 18, x + L - 2, gy - 12, dark(a, .2), 2); P.line(x + L - 2, gy - 12, x + L - 6, gy - 5, dark(a, .2), 2); P.line(x + L - 7, gy - 18, x + 6, gy - 9, '#e8dcc0'); P.rect(x + L + 2, gy - 13, 3, 2, '#a9b4ba'); wheel(x + 1, 4); wheel(x + L - 6, 4); flag(x + 1, gy - 7); }
  else if (b === 'tribok') { P.rect(x, gy - 5, L, 3, a); P.line(x + 4, gy - 5, x + 12, gy - 22, wood, 2); P.line(x + 20, gy - 5, x + 12, gy - 22, wood, 2); P.line(x - 4 + fr * 5, gy - 34, x + 20, gy - 15, a, 2); P.rect(x + 17, gy - 15, 7, 7, '#6a665f'); P.line(x - 4 + fr * 5, gy - 34, x - 6 + fr * 5, gy - 26, '#e8dcc0'); P.ell(x - 8 + fr * 5, gy - 27, 4, 4, '#8f8b84'); wheel(x, 4); wheel(x + L - 6, 4); flag(x + 12, gy - 22); }
  else if (b === 'auto') { P.rect(x, gy - 7, L, 5, a); P.ell(x + 3, gy - 12, L - 7, 9, a); P.rect(x + 5, gy - 10, 4, 3, '#bfe3ef'); P.rect(x + 10, gy - 10, 3, 3, '#bfe3ef'); P.rect(x + L - 1, gy - 6, 1, 2, '#ffe28a'); if (/Dampf/.test(sp.name)) P.rect(x + L - 4, gy - 14, 2, 7, D), P.ell(x + L - 6 - fr, gy - 18, 5, 4, '#b9b5b5'); if (/Renn/.test(sp.name)) P.rect(x - 2, gy - 11, 2, 5, D), P.rect(x + 2, gy - 7, L - 4, 1, '#fff'); wheel(x + 2, 4); wheel(x + L - 6, 4); }
  else if (b === 'laster') { P.rect(x, gy - 13, L - 7, 10, a); P.rect(x + L - 7, gy - 10, 7, 7, /Last/.test(sp.name) ? col : a); P.rect(x + L - 4, gy - 9, 3, 3, '#bfe3ef'); P.rect(x + L - 1, gy - 5, 1, 1, '#ffe28a'); if (/Kranken|Sanität/.test(sp.name)) P.rect(x + 5, gy - 11, 2, 6, '#e2362f'), P.rect(x + 3, gy - 9, 6, 2, '#e2362f'); if (/Feuer/.test(sp.name)) P.line(x, gy - 15, x + L - 6, gy - 16, '#d8d8d8', 2); if (!/Last/.test(sp.name)) P.rect(x + L - 6, gy - 12, 3, 2, fr ? '#4a8af0' : '#a9d0ff'); wheel(x + 2, 4); wheel(x + L - 6, 4); }
  else if (b === 'tank1') { for (let j = 0; j < 13; j++) { const q = j < 6 ? (6 - j) * 1.1 : (j - 6) * .7; P.rect(x + q, gy - 14 + j, L + 3 - q * (j < 6 ? 1.5 : 2), 1, j === 0 || j === 12 ? D : a); } for (let i = 2; i < L; i += 3) { P.set(x + i + fr, gy - 14, '#8a8490'); P.set(x + i - fr, gy - 2, '#8a8490'); } P.rect(x + 8, gy - 10, 9, 6, dark(a, .25)); P.rect(x + 15, gy - 8, 7, 2, D); P.rect(x + 9, gy - 17, 7, 3, a); P.rect(x + 10, gy - 12, 3, 2, col); }
  else if (b === 'prop') { const gross = s > 7; P.ell(x, gy - 11, L + 2, 7, a); P.tri(x - 1, gy - 16, 6, 7, dark(a, .1)); P.rect(x - 2, gy - 9, 7, 2, a); P.line(x + 9, gy - 7, x + (gross ? 5 : 7), gy - 1, dark(a, .18), gross ? 5 : 4); P.ell(x + L - (gross ? 9 : 12), gy - 13, 7, 4, '#bfe3ef'); P.rect(x + 6, gy - 9, 3, 3, col); P.rect(x + 7, gy - 8, 1, 1, '#fff'); P.rect(x + L + 2, gy - 12 + fr * 3, 1, 9 - fr * 6, '#e4eaec'); P.rect(x + 1, gy - 5, L - 3, 1, lite(a, .3)); if (gross) { P.rect(x + 9, gy - 3, 6, 3, D); P.rect(x + 15, gy - 4 + fr, 1, 5 - fr * 2, '#e4eaec'); } }
  else if (b === 'panzer' || b === 'schwebe') { const f = b === 'schwebe', y = gy - (f ? 3 : 0); P.rect(x, y - 9, L, 6, a); if (s > 4) { P.ell(x + 5, y - 15, L - 12, 9, a); P.rect(x + L - 9, y - 12, 13, 2, dark(a, .3)); P.rect(x + 7, y - 13, 4, 2, col); } else P.ell(x + 3, y - 13, L - 6, 7, '#bfe3ef'), P.rect(x, y - 7, L, 1, D); if (f) { P.rect(x + 2, y - 3, L - 4, 2, fr ? '#4ff0d8' : '#9ffaf0'); } else { P.ell(x - 1, gy - 5, L + 2, 6, D); for (let i = 1; i < L - 1; i += 4) P.rect(x + i + fr, gy - 3, 2, 2, '#7a7680'); } }
  else if (b === 'hub') { P.ell(x + 8, gy - 13, 15, 10, a); P.rect(x - 2, gy - 10, 12, 2, a); P.rect(x - 4, gy - 13, 2, 5, a); P.ell(x + 16, gy - 11, 6, 5, '#bfe3ef'); P.rect(x + 14, gy - 16, 1, 3, D); fr ? P.rect(x + 1, gy - 17, 27, 1, '#8a96a0') : P.rect(x + 8, gy - 17, 13, 1, '#8a96a0'); P.rect(x + 8, gy - 2, 14, 1, D); P.rect(x + 9, gy - 8, 4, 2, col); }
  else if (b === 'doppel') { P.rect(x + 2, gy - 9, L - 3, 5, a); P.tri(x, gy - 13, 5, 6, col); P.rect(x + 7, gy - 15, 9, 2, lite(a, .2)); P.rect(x + 7, gy - 5, 9, 2, lite(a, .2)); P.rect(x + 9, gy - 14, 1, 10, wood); P.rect(x + 14, gy - 14, 1, 10, wood); P.rect(x + 10, gy - 12, 2, 3, '#e8b890'); P.rect(x + L, gy - 11 + fr * 2, 1, fr ? 5 : 9, D); wheel(x + 11, 3); }
  else if (b === 'jet') { P.ell(x, gy - 9, L + 4, 6, a); P.line(x + 10, gy - 6, x + 4, gy - 1, dark(a, .15), 3); P.line(x + 3, gy - 7, x, gy - 14, a, 2); P.ell(x + L - 6, gy - 10, 6, 4, sp.ep.includes(7) ? '#4ff0d8' : '#bfe3ef'); P.rect(x + 7, gy - 7, 4, 2, col); P.rect(x - 3 - fr, gy - 7, 3 + fr, 2, sp.ep.includes(7) ? '#4ff0d8' : '#ff9a3c'); }
  else if (b === 'zeppelin') { P.ell(x, gy - 24, L + 3, 14, a); P.rect(x + 2, gy - 18, L - 2, 1, dark(a, .2)); P.rect(x + 5, gy - 21, L - 8, 1, lite(a, .4)); P.tri(x - 3, gy - 25, 7, 6, col); P.tri(x - 3, gy - 15, 6, 4, col); P.rect(x + L * .4, gy - 10, 10, 4, '#5a4636'); P.rect(x + L * .4 + 2, gy - 9, 2, 1, '#ffe28a'); P.rect(x + L * .4 + 6, gy - 9, 2, 1, '#ffe28a'); P.rect(x + L * .4 - 3, gy - 10 + fr, 1, 4 - fr, D); P.rect(x + L * .5, gy - 20, 5, 4, col); }
  else if (b === 'ballon') { P.ell(x + 3, gy - 27, 17, 18, a); for (const i of [6, 13]) P.rect(x + i, gy - 26, 3, 15, '#fbeecb'); P.line(x + 7, gy - 11, x + 9, gy - 6, wood); P.line(x + 15, gy - 11, x + 13, gy - 6, wood); P.rect(x + 8, gy - 6, 7, 5, '#a87a4c'); P.rect(x + 11, gy - 10, 1, 3, fr ? '#ff9a3c' : '#ffd24a'); }
  else if (b === 'flugschiff') { P.ell(x + 1, gy - 27, L, 12, '#f0e2c0'); P.rect(x + 2, gy - 22, L - 2, 2, col); P.line(x + 5, gy - 16, x + 6, gy - 9, wood); P.line(x + L - 5, gy - 16, x + L - 6, gy - 9, wood); P.rect(x + 2, gy - 9, L - 4, 3, a); P.rect(x + 5, gy - 6, L - 10, 2, dark(a, .2)); P.rect(x + L - 3, gy - 10, 4, 2, '#e8b632'); P.line(x + 3, gy - 7, x - 3, gy - 10 + fr * 4, '#e8dcc0', 2); }
  else if (b === 'teppich') { P.line(x, gy - 4 - fr, x + 8, gy - 5 + fr, a, 2); P.line(x + 8, gy - 5 + fr, x + 17, gy - 4 - fr, a, 2); P.rect(x + 4, gy - 5, 2, 1, '#ffd24a'); P.rect(x + 11, gy - 5, 2, 1, '#ffd24a'); P.rect(x + 7, gy - 10, 4, 5, col); P.rect(x + 7, gy - 13, 4, 3, '#e8b890'); P.rect(x + 7, gy - 14, 4, 1, '#f7f0dc'); }
  return P.shade(.2, .22).outline('#2a1a22').trim().canvas();
}

/* ---------- Festung, Kaserne, Feldlager, Halle, Flugplatz, Höhlen und Dungeons ---------- */
Object.assign(BUILD_N, { festung: 'Festung', kaserne: 'Kaserne', feldlager: 'Feldlager', halle: 'Fahrzeughalle', flugplatz: 'Flugplatz' });
Object.assign(BUILD_COST, { festung: 60, kaserne: 26, feldlager: 10, halle: 30, flugplatz: 40 }); Object.assign(BUILD_HP, { festung: 900, kaserne: 260, feldlager: 90, halle: 200, flugplatz: 240 });
const LAIRS = { hoehle: { n: 'Höhle', c: '#6a5a50', mon: ['Fledermaus', 'Höhlenbär', 'Vogelspinne', 'Ratte'], boss: 'Höhlenlöwe' }, kristall: { n: 'Kristallhöhle', c: '#7a5ab0', mon: ['Schleim', 'Kristallbär', 'Eisgeist'], boss: 'Golem' }, verlies: { n: 'Verlies', c: '#7a7680', mon: ['Skelettkrieger', 'Ratte', 'Riesenspinne', 'Gespenst'], boss: 'Minotaurus' }, gruft: { n: 'Gruft', c: '#5a6a5a', mon: ['Skelettkrieger', 'Banshee', 'Schattengeist'], boss: 'Todesritter' }, hort: { n: 'Drachenhort', c: '#8a4a34', mon: ['Lavaschleim', 'Feuergeist', 'Goblin'], boss: 'Drache' }, labor: { n: 'Verlassenes Labor', c: '#5a7a84', mon: ['Kampfdrohne', 'Mutantenratte', 'Alienkäfer'], boss: 'Kampfläufer' } };
for (const k in LAIRS) { BUILD_N[k] = LAIRS[k].n; BUILD_COST[k] = 0; BUILD_HP[k] = 5000; }
function drawExtra(kind, ep, color, bk) {
  if (['tor', 'burg', 'raeuber'].includes(kind)) return drawSiege(kind, ep, color, bk); if (['mine', 'bucht', 'phuette'].includes(kind)) return drawSociety(kind, ep, color, bk); const P = new Pix(52, 60), B = BS(bk, ep), st = ep < 2 ? '#a87a4c' : ep < 5 ? mix('#aaa59b', B.w, .25) : ep === 5 ? '#a8695a' : ep === 6 ? '#a4aba4' : ep === 7 ? '#dfeeee' : '#b0a4c8', x = 6, gy = 55, D = '#3b2630', cren = (X, Y, w) => { for (let i = 0; i < w; i += 4) P.rect(X + i, Y - 2, 2, 2, lite(st, .1)); }, flag = (X, Y) => { P.rect(X, Y - 9, 1, 9, D); P.rect(X + 1, Y - 9, 6, 4, color); };
  if (LAIRS[kind]) { const c = LAIRS[kind].c; if (kind === 'verlies' || kind === 'gruft' || kind === 'labor') { P.rect(x + 6, gy - 14, 26, 14, c); P.rect(x + 4, gy - 17, 30, 4, lite(c, .15)); if (kind === 'gruft') P.tri(x + 4, gy - 25, 30, 8, dark(c, .1)); if (kind === 'verlies') cren(x + 4, gy - 17, 30), P.rect(x + 2, gy - 20, 6, 20, c), P.rect(x + 30, gy - 13, 6, 13, c); if (kind === 'labor') P.rect(x + 9, gy - 23, 2, 6, '#c4ccd0'), P.rect(x + 8, gy - 24, 4, 2, '#ff5b4a'); P.rect(x + 14, gy - 11, 10, 11, '#140c1a'); P.rect(x + 12, gy - 12, 14, 2, dark(c, .3)); for (let i = 15; i < 24 && kind === 'verlies'; i += 3) P.rect(x + i, gy - 11, 1, 6, '#8a8a92'); P.rect(x + 11, gy - 9, 1, 3, '#ff9a3c'); P.rect(x + 26, gy - 9, 1, 3, '#ff9a3c'); } else { P.ell(x, gy - 22, 38, 40, c); P.ell(x + 16, gy - 27, 18, 24, dark(c, .1)); P.rect(0, gy, 52, 5, null); P.ell(x + 10, gy - 14, 17, 28, '#140c1a'); P.rect(0, gy, 52, 5, null); for (let i = 0; i < 14; i++) { const X = Math.floor(x + hash(i, 3) * 38), Y = Math.floor(gy - hash(i, 4) * 24); if (P.get(X, Y) === c) P.rect(X, Y, 2, 1, i % 2 ? lite(c, .2) : dark(c, .25)); } if (kind === 'kristall') for (const [a, b] of [[3, 0], [30, 0], [22, 20]]) P.line(x + a, gy - b, x + a + 2, gy - b - 8, '#b08af0', 3), P.line(x + a + 3, gy - b, x + a + 6, gy - b - 5, '#7ad0f0', 2); if (kind === 'hort') for (let i = 0; i < 9; i++) P.rect(x + 11 + i * 1.6, gy - 1 - (i % 3), 2, 1, '#ffd24a'); P.set(x + 16, gy - 8, kind === 'hort' ? '#ff5b2a' : '#e8d8a0'); P.set(x + 20, gy - 8, kind === 'hort' ? '#ff5b2a' : '#e8d8a0'); } }
  else if (kind === 'festung') { P.rect(x + 2, gy - 15, 36, 15, st); cren(x + 2, gy - 15, 36); P.rect(x + 11, gy - 28, 18, 18, dark(st, .06)); cren(x + 11, gy - 28, 18); for (const X of [x - 1, x + 33]) { P.rect(X, gy - 24, 8, 24, st); if (ep > 1 && ep !== 6) ep === 7 ? P.ell(X - 1, gy - 30, 10, 10, '#39c0b4') : P.tri(X - 1, gy - 33, 10, 9, color); else cren(X, gy - 24, 8); P.rect(X + 3, gy - 18, 2, 4, D); } if (ep === 8 || ep === 4) P.tri(x + 10, gy - 40, 20, 12, color); P.rect(x + 16, gy - 9, 8, 9, D); P.rect(x + 17, gy - 10, 6, 1, D); for (let i = 17; i < 24; i += 2) P.rect(x + i, gy - 9, 1, 7, '#8a7a68'); P.rect(x + 14, gy - 22, 3, 4, '#ffe28a'); P.rect(x + 23, gy - 22, 3, 4, '#ffe28a'); P.rect(x + 18, gy - 24, 4, 8, color); for (let i = 0; i < 16; i++) { const X = Math.floor(x + hash(i, 1) * 40), Y = Math.floor(gy - hash(i, 2) * 26); if (P.get(X, Y) === st) P.rect(X, Y, 3, 1, dark(st, .14)); } flag(x + 20, gy - (ep === 8 || ep === 4 ? 39 : 29)); }
  else if (kind === 'kaserne') { P.rect(x + 4, gy - 11, 32, 11, st); if (ep < 6) P.tri(x + 2, gy - 20, 36, 9, ep === 7 ? '#39c0b4' : mix('#6a5a4a', color, .4)); else P.rect(x + 3, gy - 13, 34, 3, '#56653c'); P.rect(x + 17, gy - 8, 5, 8, D); for (const X of [8, 27]) P.rect(x + X, gy - 8, 3, 3, '#ffe28a'); P.ell(x + 16, gy - 17, 7, 7, color); P.line(x + 17, gy - 16, x + 21, gy - 12, '#f0f0f0'); P.line(x + 21, gy - 16, x + 17, gy - 12, '#f0f0f0'); flag(x + 35, gy - 12); }
  else if (kind === 'feldlager') { for (const [X, s] of [[2, 14], [22, 16]]) { P.tri(x + X, gy - s * .75, s, s * .75, X > 9 ? color : lite(color, .35)); P.tri(x + X + s * .35, gy - s * .4, s * .3, s * .4, D); } P.rect(x + 17, gy - 3, 4, 2, wood2); P.rect(x + 18, gy - 6, 2, 3, '#ff9a3c'); flag(x + 19, gy - 9); }
  else if (kind === 'halle') { P.rect(x + 4, gy - 12, 32, 12, st); P.ell(x + 3, gy - 19, 34, 16, ep < 5 ? '#8a5f38' : '#7a868e'); P.rect(x + 4, gy - 11, 32, 11, st); P.rect(x + 9, gy - 9, 20, 9, D); for (let i = 0; i < 3; i++) P.rect(x + 9, gy - 9 + i * 2, 20, 1, '#5a4a54'); P.ell(x + 17, gy - 17, 5, 5, color); }
  else if (kind === 'flugplatz') { P.rect(x - 2, gy - 6, 44, 6, '#6a666c'); for (let i = 0; i < 42; i += 6) P.rect(x + i, gy - 3, 3, 1, '#f5f0e0'); P.rect(x + 30, gy - 22, 5, 16, st); P.rect(x + 27, gy - 26, 11, 5, '#bfe3ef'); P.rect(x + 27, gy - 27, 11, 1, color); P.rect(x + 2, gy - 14, 18, 8, st); P.ell(x + 1, gy - 18, 20, 9, '#7a868e'); P.rect(x + 5, gy - 12, 11, 6, D); }
  if (bk[0] === 'e' && !LAIRS[kind]) for (let i = 0; i < 52; i++) for (let j = 0; j < 60; j++) if (P.get(i, j)) { P.set(i, j, '#f7fbfb'); break; }
  return P.shade(.18, .2).outline().trim().canvas();
}
const wood2 = '#6b4526';

/* ---------- Könige ---------- */
function crown(r, c) { const o = W.byId.get(r.king); if (o && o !== c) { o.king = 0; o.role = 'worker'; } for (const m of town(c.sid)?.mem || []) if (m.role === 'chief' && m !== c) m.role = 'worker'; c.king = r.id; c.role = 'chief'; r.king = c.id; r.ruler = c.name; r.sex = c.sex ? 1 : 0; if (!c.tr.includes('Königsblut')) giveTrait(c, 'Königsblut'); }
function ensureKing(r) { const k = W.byId.get(r.king), t = town(r.cap); if (k && !k.dead && realm(town(k.sid)?.rid) === r) return; const had = r.king, old = rulerName(r), wasPlayer = r.player; const L = (t?.mem || []).filter(c => c.age > c.S.sp.life * .2); if (!L.length) return; const c = L.find(c => c.role === 'chief') || pick(L); r.king = 0; crown(r, c); if (had) { r.stab = clamp(r.stab + rnd(-12, 8), 10, 95); note(r, `${old} ist tot. ${rulerName(r)} regiert jetzt ${r.name}.`, null, null, 1); if (wasPlayer && !W.ctl && typeof startControl === 'function') { startControl(c); toast(`Du regierst jetzt weiter als ${rulerName(r)}.`); } } }

/* ---------- Armeen ---------- */
const soldiersOf = r => realmTowns(r).flatMap(t => [...(t.mem || []).filter(c => c.role === 'soldier'), ...(t.veh || []).filter(v => v.S.sp.war)]);
function sendArmy(r, o) { const c = town(r.cap); if (!c) return; const b = [...W.blds.values()].find(b => b.sid === c.id && b.kind === 'kaserne'); r.army = { ph: o.ph || 'sammeln', tgt: o.tgt || 0, x: o.x ?? (b ? b.x : c.x) + 2, y: o.y ?? (b ? b.y : c.y) + 3, t: W.t, camp: 0 }; }
function endArmy(r) { const b = r.army && W.blds.get(r.army.camp); if (b) razeBuilding(b); r.army = null; }
function updArmy(r) {
  const foes = W.realms.filter(o => o !== r && (r.rel[o.id] ?? 0) <= -50), A = r.army, S = soldiersOf(r), c = town(r.cap); if (!c) return;
  if (!A) { if (foes.length && W.rules.war && !r.player && !(W.wk && (frontIn(r) || W.t - W.wk.t0 < 60)) && S.length >= 3) { const L = foes.flatMap(realmTowns).sort((a, b) => Math.hypot(a.x - c.x, a.y - c.y) - Math.hypot(b.x - c.x, b.y - c.y)); if (L[0]) { sendArmy(r, { tgt: L[0].id }); note(r, `${r.name} sammelt eine Armee: ${S.length} Einheiten gegen ${L[0].name}.`); } } return; }
  for (const s of S) if (!s.guard) s.hun = Math.min(s.hun, 48); // Truppen nehmen Vorräte mit
  if (A.ph === 'halten' || A.ph === 'heim') { if (A.ph === 'heim' && W.t - A.t > 30) r.army = null; return; } const t = town(A.tgt); if (!t || t.rid === r.id || !atWar(c, t)) return endArmy(r);
  if (A.ph === 'sammeln') { const n = S.filter(s => Math.hypot(s.x - A.x, s.y - A.y) < 7).length; if (n >= S.length * .6 || W.t - A.t > 22) { A.ph = 'marsch'; note(r, `Die Armee von ${r.name} marschiert auf ${t.name}.`, null, null, 1); for (let k = 0; k < 60; k++) { const a = Math.atan2(c.y - t.y, c.x - t.x) + rnd(-.9, .9), R = 9 + rnd(4), x = Math.round(t.x + Math.cos(a) * R), y = Math.round(t.y + Math.sin(a) * R); if (inb(x, y) && buildable(idx(x, y)) && !W.bAt[idx(x, y)]) { const b = placeBuilding('feldlager', x, y, c, 1); A.camp = b ? b.id : 0; break; } } } return; }
  if (A.ph === 'marsch') { const n = S.filter(s => Math.hypot(s.x - t.x, s.y - t.y) < (t.wr || 7) + 9).length; if (n >= Math.max(2, S.length * .5) || (n > 2 && W.t - A.t > 90)) startSiege(r, t); else if (W.t - A.t > 260) return endArmy(r); } if (A.ph === 'belagerung') return updSiege(r, A, S, t, c);
  const b = W.blds.get(A.camp); if (b) for (const s of S) if (Math.hypot(s.x - b.x, s.y - b.y) < 5) s.hp = Math.min(s.S.hp, s.hp + 5), s.hun = Math.min(s.hun, 40); if (S.length < 2) endArmy(r);
}
function updKingdom(r) { ensureKing(r); updArmy(r); }

/* ---------- Fahrzeuge ---------- */
const vehFor = (t, any) => SPECIES.filter(s => s.veh && s.job !== 'eskorte' && s.job !== 'pirat' && s.ep.includes(t.ep) && (any || (s.at === 'l' ? t.cnt?.halle : s.at === 'w' ? t.cnt?.hafen : t.ep >= 7 || t.ep === 8 ? t.cnt?.halle : t.cnt?.flugplatz)));
function buildVehicle(t, s) { let x = t.x + 2, y = t.y + 2; const k = s.at === 'w' ? 'hafen' : s.at === 'a' ? 'flugplatz' : 'halle', b = [...W.blds.values()].find(b => b.sid === t.id && b.kind === k) || [...W.blds.values()].find(b => b.sid === t.id && b.kind === 'halle'); if (b) x = b.x + .5, y = b.y + 1.2; if (s.at === 'w' && !isWater(idx(x, clamp(y, 0, W.h - 1)))) y = b ? b.y + .5 : y; const v = spawn(s.name, clamp(x, 0, W.w - 1), clamp(y, 0, W.h - 1), { sid: t.id, tr: [], age: 1 }); if (v) (t.veh ||= []).push(v); return v; }
function updVehicles(t) { const n = (t.veh || []).length; if (t.ep < 2 || n >= Math.min(8, 1 + t.pop / 16) || Math.random() > .028 || t.metal < 4 && t.wood < 60) return; const L = vehFor(t); if (!L.length) return; const war = W.towns.some(o => atWar(t, o)), M = war ? L.filter(s => s.war).concat(L) : kriegszeit(t) ? L : L.filter(s => !s.war), s = M.length && pick(M); if (s && buildVehicle(t, s)) { t.metal = Math.max(0, t.metal - 4); t.wood = Math.max(0, t.wood - 15); logEv(`${t.name} baut: ${s.name}.`, t.x, t.y); } }
function vehThink(c, dt) {
  const s = c.S.sp, t = town(c.sid); c.S.range = s.vr; c.run = 1; if (c.tgt) { const o = W.byId.get(c.tgt); if (!o || o.dead) c.tgt = 0; else { const d = Math.hypot(o.x - c.x, o.y - c.y); if (d > 14) c.tgt = 0; else if (d < 1 + s.vr) { if (c.atk <= 0) { attack(c, o); c.atk = 1.3; } } else goTo(c, o.x, o.y); step1(c, dt); return; } }
  const arr = step1(c, dt); if ((c.think -= dt) > 0) return; c.think = rnd(.6, 1.1); if (c.band) return pirateThink(c); if (c.esc) return escThink(c, arr); if (t && s.at === 'w' && !c.tgt) { const e = s.war && nearest(c.x, c.y, 4 + s.vr, o => hostile(c, o)); if (e) { c.S.range = s.vr; c.tgt = e.id; return; } if (s.job === 'handel' && tradeShip(c, t) || s.war && warShip(c, t)) return; } if (c.done && t) { if (arr) goTo(c, t.x + rnd(-2, 2), t.y + 2); return; } if (!t) { if (!c.sid && Math.random() < .05) { const n = W.towns.find(n => Math.hypot(n.x - c.x, n.y - c.y) < 12); if (n) c.sid = n.id; } if (arr && s.job === 'zivil') wander(c, 8); return; }
  if (s.war && !c.tgt && vehFront(c, t, arr)) return;
  if (s.war) { const A0 = realm(t.rid)?.army; if (A0?.ph === 'belagerung' && s.at === 'l' && siegeFor(t.ep).includes(s)) return siegeVeh(c, t, A0, arr); const e = nearest(c.x, c.y, 4 + s.vr, o => o !== c && (hostile(c, o) || (!o.S.sp.civ && !o.S.sp.veh && o.S.carn && o.S.sp.size > 5 && o.tgt))); if (e) { c.tgt = e.id; return; } const A = realm(t.rid)?.army; if (A) { if (A.ph === 'marsch' || A.ph === 'belagerung') { const e = town(A.tgt); if (e) { const b = nearBld(c.x, c.y, 2.5 + s.vr); if (b && b.sid === e.id) { if (c.atk <= 0) { c.atk = 1.4; addFx({ v: 'shot', x: c.x, y: c.y - .5, x2: b.x + .5, y2: b.y, c: '#5a3b2a', life: .2 }); addFx({ v: 'boom', x: b.x + .5, y: b.y + .3, r: .8, c: '#ff8a3a', life: .4 }); hitBld(b, c.S.dmg * 1.5, c); } return; } if (arr || Math.random() < .3) goTo(c, e.x + rnd(-4, 4), e.y + rnd(-4, 4)); } } else if (arr) goTo(c, A.x + rnd(-4, 4), A.y + rnd(-3, 3)); return; } if (arr && Math.random() < .25) { const a = rnd(6.28), r = 5 + Math.sqrt(t.pop) * 1.3; goTo(c, t.x + Math.cos(a) * r, t.y + Math.sin(a) * r); } return; }
  if (s.job === 'handel') { if (c.load) { const o = town(c.load); if (!o) c.load = 0; else if (Math.hypot(o.x - c.x, o.y - c.y) < 4 || (c.tries = (c.tries || 0) + 1) > 80) { if (c.tries <= 80) { o.gold += 3; t.gold += 4; if (o.food < o.pop * 2) o.food += 10; addFx({ v: 'glow', x: c.x, y: c.y, r: 1, c: '#ffd24a' }); if (o.rid !== t.rid) setRel(realm(t.rid), realm(o.rid), relOf(t, o) + 2); } c.load = 0; c.tries = 0; goTo(c, t.x + rnd(-2, 3), t.y + 2); } else if (arr) goTo(c, o.x + rnd(-2, 2), o.y + rnd(1, 3)); } else if (arr && Math.random() < .2) { const o = pick(W.towns.filter(o => o !== t && !atWar(t, o) && Math.hypot(o.x - t.x, o.y - t.y) < 90).concat(t)); if (o !== t) c.load = o.id, goTo(c, o.x, o.y + 2); else wander(c, 5); } return; }
  if (s.job === 'loesch') { let b = -1, bd = 22; for (const i of W.fires) { const d = Math.hypot(i % W.w - c.x, (i / W.w | 0) - c.y); if (d < bd) b = i, bd = d; } if (b >= 0) { if (bd < 3) applyFx({ douse: 1, wet: 1 }, b % W.w + .5, (b / W.w | 0) + .5, 2.2, { vis: 'glow', c: '#5ac0f0' }, .5); else goTo(c, b % W.w + rnd(-1, 2), (b / W.w | 0) + rnd(-1, 2)); return; } }
  if (s.job === 'hilfe') { const o = nearest(c.x, c.y, 16, o => o.S.sp.civ && o.hp < o.S.hp * .75); if (o) { if (Math.hypot(o.x - c.x, o.y - c.y) < 2) { o.hp = o.S.hp; o.poi = 0; o.burn = 0; o.tr = o.tr.filter(t => t !== 'Pest'); restat(o); addFx({ v: 'glow', x: o.x, y: o.y, r: .9, c: '#6ad06a' }); } else goTo(c, o.x, o.y); return; } }
  if (arr && Math.random() < .4) { const roads = []; for (let k = 0; k < 14; k++) { const x = t.x + rnd(-9, 9), y = t.y + rnd(-7, 8); if (inb(x, y) && passable(c, x, y) && (s.fly || W.over[idx(x, y)] === OV.road || W.over[idx(x, y)] === OV.path)) roads.push([x, y]); } const p = roads.length ? pick(roads) : null; p ? goTo(c, p[0], p[1]) : wander(c, 6); }
}
// Einsteigen und Aussteigen beim Selbststeuern
function boardVehicle(c) { const v = nearest(c.x, c.y, 2, o => o.S.sp.veh && !o.drv && !hostile(c, o)); if (!v) return false; v.drv = c.id; c.in = v.id; W.ctl = v.id; v.tgt = 0; v.job = null; toast(`${v.sp}: eingestiegen. „Benutzen“ zum Aussteigen.`); return true; }
function leaveVehicle(v) { const c = W.byId.get(v.drv); v.drv = 0; if (!c) return; c.in = 0; let ok = false; for (let k = 0; k < 40 && !ok; k++) { const x = v.x + rnd(-2, 2), y = v.y + rnd(-2, 2); if (passable(c, x, y)) c.x = x, c.y = y, ok = true; } if (!ok) { c.in = v.id; v.drv = c.id; return toast('Hier kannst du nicht aussteigen.'); } W.ctl = c.id; }

/* ---------- Höhlen und Dungeons auf der Karte ---------- */
function placeLairs(n) { n = Math.round(n * 1.8); const L = Object.keys(LAIRS).filter(k => LAIRS[k].lp ? 0 : LAIRS[k].ab ? W.ep >= LAIRS[k].ab && W.ep < 8 : k === 'labor' ? W.ep >= 6 && W.ep < 8 : k === 'hort' ? W.ep === 8 : true); for (let k = 0, g = 0; k < n && g < 900; g++) { const i = ri(W.n), x = i % W.w, y = (i / W.w) | 0, b = BIOMES[W.bio[i]].k; if (x < 3 || y < 4 || x > W.w - 4 || y > W.h - 4 || !buildable(i) || W.bAt[i] || W.H[i] < BEACH) continue; if (W.towns.some(t => Math.hypot(t.x - x, t.y - y) < 13) || [...W.blds.values()].some(b => LAIRS[b.kind] && Math.hypot(b.x - x, b.y - y) < 12)) continue; let kind = pick(L); if (['hoehle', 'kristall', 'hort'].includes(kind) && !(b === 'b' || b === 'v' || W.H[i] > .62) && g < 600) continue; const l = placeBuilding(kind, x, y, null, 1); if (l) { W.over[idx(l.x, l.y)] = 0; l.lv = 1 + ri(4); k++; } } }
let lairT = 9; function updLairs() { if ((lairT -= 1) > 0) return; lairT = 9; for (const b of W.blds.values()) { const L = LAIRS[b.kind]; if (!L || b.done || L.lp) continue; let n = 0; near(b.x, b.y, 9, o => { if (o.lair === b.id) n++; }); if (n < 2 && Math.random() < .35) { const m = pick(L.mon); if (SP.get(m)?.civ) continue; const c = spawn(m, b.x + .5, b.y + 1.3, { lair: b.id }); if (c) c.age = c.S.life * .3; }
  if (Math.random() < .05) { const h = nearest(b.x, b.y, 16, o => o.role === 'soldier' && o.S.sp.civ); if (h) { const t = town(h.sid); if (Math.random() < .5) { h.kills += 3; const it = pick(ITEMS.filter(i => i.ep.includes(W.ep) && i.slot !== 'f')); if (it) giveItem(h, it.n); if (t) t.gold += 25 * b.lv; logEv(`${h.name} plündert: ${L.n}. ${t ? t.name + ' feiert.' : ''}`, b.x, b.y, 1); } else { kill(h, 'verschollen'); logEv(`${h.name} kehrt nicht zurück: ${L.n}.`, b.x, b.y); } } } } }

/* ---------- Zusätzliche Kräfte ---------- */
POWERS.push(
  W_('Armee rufen', 'Armee', 'sword', '#c4352f', 4, 'ring', { squad: 12 }), W_('Fahrzeug schenken', 'Armee', 'gear', '#8a96a0', 2, 'glow', { veh: 1 }), W_('Zeppelin-Angriff', 'Armee', 'cloud', '#c4b89a', 3, 'meteor', { dmg: 60, build: 90, fire: .4, shake: 1 }, { hits: 10, line: 1, spread: 9 }), W_('Luftschlag', 'Armee', 'arrow', '#8a96a0', 2.4, 'meteor', { dmg: 110, build: 160, fire: .4, shake: 3 }, { hits: 14, line: 1, spread: 13 }), W_('Verstärkung', 'Armee', 'shield', '#3f7fd0', 6, 'glow', { trait: 'Veteran', heal: 80, only: 'voelker' }), W_('Rückzug', 'Armee', 'undo', '#d8b87a', 6, 'ring', { pol: 'retreat' }), W_('Festung errichten', 'Armee', 'house', '#8f8b84', 2, 'ring', { pol: 'fort' }), W_('Kaserne errichten', 'Armee', 'house', '#c4553a', 2, 'ring', { pol: 'barracks' }),
  W_('Drachenangriff', 'Fantasy', 'flame', '#c4352f', 3, 'smoke', { spawn: 'Drache', n: 1 }), W_('Monsterflut', 'Fantasy', 'skull', '#5a3a7a', 6, 'smoke', { monsters: 12 }), W_('Feenstaub', 'Fantasy', 'star', '#f0a8e0', 4, 'glow', { trait: 'Magiebegabt', heal: 60 }), W_('Riese erwacht', 'Fantasy', 'up', '#8f8b84', 2, 'ring', { spawn: 'Steinriese', n: 1, shake: 6 }), W_('Höhle öffnen', 'Fantasy', 'quake', '#6a5a50', 1.5, 'ring', { lair: 'hoehle', shake: 4 }), W_('Dungeon erscheinen lassen', 'Fantasy', 'portal', '#7a4a9a', 1.5, 'ring', { lair: 'verlies', shake: 4 }));
PCATS.splice(PCATS.indexOf('Waffen'), 0, 'Armee', 'Fantasy');
Object.assign(POL, { retreat: r => { if (!r.army) return `${r.name} hat gerade keine Armee im Feld.`; endArmy(r); sendArmy(r, { ph: 'heim' }); return `Die Armee von ${r.name} kehrt heim.`; }, fort: (r, t) => orderBuild(t, 'festung', true), barracks: (r, t) => orderBuild(t, 'kaserne', true) });
function orderBuild(t, kind, now) { const s = kind === 'mine' ? mineSite(t) : findSite(t, kind, townBlds(t)); if (!s) return 'Kein Bauplatz frei.'; if (!now) { if (t.wood < BUILD_COST[kind]) return `${t.name} braucht ${BUILD_COST[kind]} Holz, hat aber nur ${Math.floor(t.wood)}.`; t.wood -= BUILD_COST[kind]; } placeBuilding(kind, s[0], s[1], t, now || kind === 'acker' ? 1 : 0); if (kind !== 'acker') layPath(t, s[0], s[1]); return `${BUILD_N[kind]} in ${t.name} ${now ? 'steht' : 'wird gebaut'}.`; }
function extraFx(f, x, y, r) {
  if (f.squad) { const t = W.towns.slice().sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0]; if (!t) toast('Eine Armee braucht zuerst eine Siedlung.'); else for (let k = 0; k < f.squad; k++) { const c = spawn(t.race, x + rnd(-2, 2), y + rnd(-1.5, 1.5), { sid: t.id }); if (c) { c.age = 20; c.role = 'soldier'; c.lock = 1; c.bk = townBk(t); const L = ITEMS.filter(i => i.ep.includes(t.ep)); for (const s of ['w', 'a']) { const M = L.filter(i => i.slot === s); if (M.length) giveItem(c, pick(M).n); } } } }
  if (f.veh) { const t = W.towns.slice().sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0], wa = isWater(idx(x, y)), L = SPECIES.filter(s => s.veh && s.ep.includes(t ? t.ep : W.ep) && (wa ? s.at !== 'l' : s.at !== 'w')); if (!L.length) toast('In diesem Zeitalter gibt es noch keine Fahrzeuge.'); else { const s = pick(L); spawn(s.name, x, y, { sid: t && Math.hypot(t.x - x, t.y - y) < 20 ? t.id : 0, tr: [], age: 1 }); toast(`${s.name} geliefert.`); } }
  if (f.monsters) { const L = SPECIES.filter(s => !s.civ && !s.veh && s.land && s.ep.length === 1 && s.ep[0] === 8 && s.diet !== 'h' && s.size < 9); for (let k = 0; k < f.monsters; k++) spawn(pick(L).name, clamp(x + rnd(-1, 1) * r, 0, W.w - 1), clamp(y + rnd(-1, 1) * r, 0, W.h - 1)); }
  if (f.bandits && !makeCamp(x | 0, y | 0, f.bandits)) toast('Hier ist kein Platz für ein Lager.');
  if (f.bay) { const b = makeBay(x | 0, y | 0); toast(b ? `Piratenbucht unter ${W.byId.get(b.capt)?.name || 'neuer Führung'}.` : 'Eine Piratenbucht braucht eine Küste in der Nähe.'); }
  if (f.colony) { const t = W.towns.slice().sort(byDist(x, y))[0], r = t && realmOf(t); if (!r) toast('Eine Kolonie braucht zuerst ein Reich.'); else if (Math.hypot(t.x - x, t.y - y) < 10) toast('Wähle einen Platz weiter weg von anderen Orten.'); else if (!foundColony(r, x, y)) toast('Hier kann keine Kolonie stehen.'); }
  if (f.lair) { const i = idx(x, y); if (!buildable(i) || W.bAt[i]) toast('Hier ist kein Platz.'); else { const b = placeBuilding(f.lair, x | 0, y | 0, null, 1); if (b) { W.over[idx(b.x, b.y)] = 0; b.lv = 2; } else toast('Hier ist zu wenig Platz.'); } }
}
