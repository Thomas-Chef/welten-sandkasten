// Pixel-Baukasten: alle Grafiken des Spiels werden hier aus einzelnen Pixeln gezeichnet.
const T = 16; // Pixel pro Feld

function hex(c) {
  if (Array.isArray(c)) return c;
  if (c.length === 4) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3];
  return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
}
const mixCache = new Map();
function mix(a, b, t) {
  const k = a + b + t; let r = mixCache.get(k);
  if (!r) {
    const A = hex(a), B = hex(b);
    r = '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
    if (mixCache.size > 5000) mixCache.clear();
    mixCache.set(k, r);
  }
  return r;
}
const lite = (c, t = .25) => mix(c, '#fff6d8', t);
const dark = (c, t = .3) => mix(c, '#1b1030', t);

// Kleines Zahlen-Rauschen, immer gleich fuer gleiche Eingaben
function hash(x, y = 0, s = 0) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(s | 0, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

class Pix {
  constructor(w, h) { this.w = w; this.h = h; this.d = new Array(w * h).fill(null); }
  set(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; return this; }
  get(x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : null; }
  rect(x, y, w, h, c) { x = Math.round(x); y = Math.round(y); for (let j = 0; j < Math.round(h); j++) for (let i = 0; i < Math.round(w); i++) this.set(x + i, y + j, c); return this; }
  // Ellipse im Rechteck x,y,w,h
  ell(x, y, w, h, c) {
    const cx = x + w / 2 - .5, cy = y + h / 2 - .5, rx = w / 2, ry = h / 2;
    for (let j = Math.floor(y); j < y + h; j++) for (let i = Math.floor(x); i < x + w; i++)
      if (((i - cx) / rx) ** 2 + ((j - cy) / ry) ** 2 <= 1.02) this.set(i, j, c);
    return this;
  }
  line(x0, y0, x1, y1, c, t = 1) {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= n; i++) this.rect(x0 + (x1 - x0) * i / n - (t - 1) / 2, y0 + (y1 - y0) * i / n - (t - 1) / 2, t, t, c);
    return this;
  }
  tri(x, y, w, h, c) { for (let j = 0; j < h; j++) { const r = Math.round((j + 1) / h * w / 2); this.rect(x + w / 2 - r, y + j, r * 2, 1, c); } return this; }
  // Licht von oben links, Schatten unten
  shade(l = .2, s = .22) {
    const o = this.d.slice(), at = (x, y) => x >= 0 && y >= 0 && x < this.w && y < this.h ? o[y * this.w + x] : null;
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) {
      const c = o[y * this.w + x]; if (!c) continue;
      if (!at(x, y - 1)) this.d[y * this.w + x] = lite(c, l);
      else if (!at(x, y + 1)) this.d[y * this.w + x] = dark(c, s);
      else if (!at(x + 1, y) && at(x - 1, y)) this.d[y * this.w + x] = dark(c, s * .6);
      else if (!at(x - 1, y) && at(x + 1, y)) this.d[y * this.w + x] = lite(c, l * .5);
    }
    return this;
  }
  outline(c) {
    const o = this.d.slice(), at = (x, y) => x >= 0 && y >= 0 && x < this.w && y < this.h ? o[y * this.w + x] : null;
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) {
      if (at(x, y)) continue;
      const n = at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1);
      if (n) this.d[y * this.w + x] = c || dark(n, .68);
    }
    return this;
  }
  // Auf sichtbaren Inhalt zuschneiden
  trim() {
    let a = this.w, b = this.h, c = -1, d = -1;
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) if (this.d[y * this.w + x]) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); }
    if (c < 0) return this;
    const p = new Pix(c - a + 1, d - b + 1);
    for (let y = b; y <= d; y++) for (let x = a; x <= c; x++) p.d[(y - b) * p.w + x - a] = this.d[y * this.w + x];
    return p;
  }
  canvas() {
    const cv = document.createElement('canvas'); cv.width = this.w; cv.height = this.h;
    const g = cv.getContext('2d'), im = g.createImageData(this.w, this.h);
    for (let i = 0; i < this.d.length; i++) if (this.d[i]) { const c = hex(this.d[i]); im.data[i * 4] = c[0]; im.data[i * 4 + 1] = c[1]; im.data[i * 4 + 2] = c[2]; im.data[i * 4 + 3] = 255; }
    g.putImageData(im, 0, 0); return cv;
  }
}
function flipCanvas(cv) {
  const o = document.createElement('canvas'); o.width = cv.width; o.height = cv.height;
  const g = o.getContext('2d'); g.translate(cv.width, 0); g.scale(-1, 1); g.drawImage(cv, 0, 0); return o;
}

/* ---------- Symbole: # Hauptfarbe, + hell, - dunkel ---------- */
const GLYPH = {
  hand: ['...##....', '...##.#..', '.#.##.##.', '.##.#.##.', '.########', '#.#######', '#########', '.#######.', '..-----..'],
  bolt: ['....++##.', '...++##..', '..++##...', '.++#####.', '...++##..', '..++##...', '..+##....', '.+#......', '.#.......'],
  flame: ['....#....', '...##..#.', '..###.##.', '.####.##.', '.##+####.', '###++###.', '##+++-##.', '.#++++#..', '..#++#...'],
  meteor: ['+......+.', '.+..+....', '..+..##..', '+..#####.', '..##--###', '.###--###', '.####-###', '..######.', '...####..'],
  drop: ['....#....', '....#....', '...###...', '..##+##..', '..#+###..', '.##+####.', '.#######.', '..####-..', '...---...'],
  snow: ['....#....', '.#..#..#.', '..#.#.#..', '...###...', '####+####', '...###...', '..#.#.#..', '.#..#..#.', '....#....'],
  heart: ['.........', '.##...##.', '#++#.####', '#+#######', '#########', '.#######.', '..#####..', '...###...', '....-....'],
  skull: ['..#####..', '.#######.', '##--#--##', '##--#--##', '####-####', '.#######.', '..#####..', '..#-#-#..', '..#.#.#..'],
  star: ['....#....', '....#....', '...#+#...', '####++###', '.##+++##.', '..#+++#..', '..##.##..', '.##...##.', '.#.....#.'],
  spiral: ['..#####..', '.#.....#.', '#..###..#', '#.#...#.#', '#.#.+.#.#', '#.#..#..#', '#..#....#', '.#..###..', '..#......'],
  wave: ['.........', '..###....', '.#+++#...', '#+..++#..', '#...+++##', '###..+++#', '#+##++++#', '#++++++##', '---------'],
  bomb: ['......+..', '.....+.+.', '....#....', '..#####..', '.##+####.', '.#+#####.', '.#######.', '.######-.', '..####-..'],
  sun: ['....#....', '.#.....#.', '...###...', '..#+++#..', '#.#+++#.#', '..#+++#..', '...###...', '.#.....#.', '....#....'],
  moon: ['..####...', '.###.....', '###......', '###......', '###......', '####...#.', '.#######.', '..#####..', '...---...'],
  leaf: ['.......##', '...####+#', '..##+#+##', '.##+#+##.', '.#+#+###.', '.##+###..', '.-###....', '-........', '.........'],
  egg: ['...##....', '..#++#...', '.#++##...', '.#+#-##..', '##-####..', '######-..', '.#-####..', '..####...', '.........'],
  up: ['....#....', '...###...', '..##+##..', '.##+++##.', '####+####', '...#+#...', '...#+#...', '...#+#...', '...---...'],
  down: ['...---...', '...#+#...', '...#+#...', '...#+#...', '####+####', '.##+++##.', '..##+##..', '...###...', '....#....'],
  cloud: ['.........', '...###...', '..#+++##.', '.#+++++##', '#++++++++', '#########', '.-------.', '.........', '.........'],
  rain: ['...###...', '.##++###.', '#+++++++#', '.-------.', '.........', '.#..#..#.', '#..#..#..', '.........', '..#..#..#'],
  storm: ['...###...', '.##++###.', '#+++++++#', '.-------.', '....++...', '...++....', '..++++...', '....+....', '...+.....'],
  tornado: ['#########', '.+++++++.', '..#####..', '...++++..', '...###...', '....++...', '...##....', '...+.....', '....#....'],
  fog: ['.........', '..#####..', '.........', '#######..', '.........', '..#######', '.........', '.#####...', '.........'],
  quake: ['####-####', '###--####', '####--###', '###--####', '##--#####', '###---###', '####--###', '###--####', '##--#####'],
  portal: ['..#####..', '.#++++##.', '#+--+-+##', '#+-..-++#', '#+....-+#', '#+-..-++#', '#+--+-+##', '.#++++##.', '..#####..'],
  clock: ['..#####..', '.#++-++#.', '#+++-+++#', '#+++-+++#', '#+++---+#', '#+++++++#', '#+++++++#', '.#+++++#.', '..#####..'],
  crown: ['.........', '#...#...#', '##.###.##', '#########', '##+###+##', '#########', '#########', '---------', '.........'],
  sword: ['.......++', '......+#+', '.....+#+.', '....+#+..', '.-.+#+...', '.--#+....', '..---....', '.--.--...', '--.......'],
  axe: ['..##.....', '.####+...', '#####-+..', '.###.-...', '..+..-...', '.....-...', '.....-...', '.....-...', '.....-...'],
  bow: ['.##......', '..-##....', '..-..#...', '..-...#..', '++++++++#', '..-...#..', '..-..#...', '..-##....', '.##......'],
  spear: ['.......##', '......###', '......##.', '.....-...', '....-....', '...-.....', '..-......', '.-.......', '-........'],
  hammer: ['.######..', '.#+++##..', '.######..', '...--....', '...--....', '...--....', '...--....', '...--....', '...--....'],
  pick: ['..#####..', '.#++-+##.', '#...-...#', '....-....', '....-....', '....-....', '....-....', '....-....', '....-....'],
  shield: ['#########', '#+++#+++#', '#+++#+++#', '#########', '#+++#+++#', '.#++#++#.', '.#++#++#.', '..#+#+#..', '...###...'],
  armor: ['.##...##.', '####.####', '##+###+##', '#.#+#+#.#', '..#####..', '..##+##..', '..#####..', '..##.##..', '..#...#..'],
  helm: ['...###...', '..##+##..', '.##+####.', '.#######.', '.##---##.', '.##-.-##.', '.##...##.', '.##...##.', '.........'],
  ring: ['...+++...', '...+#+...', '..#####..', '.##...##.', '.#.....#.', '.#.....#.', '.##...##.', '..#####..', '...---...'],
  potion: ['...--....', '...##....', '...++....', '..+..+...', '.+....+..', '.+####+..', '.+#+##+..', '.+####+..', '..++++...'],
  food: ['......-..', '.....-...', '..##-##..', '.#+#####.', '#+#######', '#########', '.#######.', '.######-.', '..##.##..'],
  book: ['.........', '.###.###.', '#++##+++#', '#+-#+--+#', '#++#++++#', '#+-#+--+#', '#++#++++#', '####-####', '.........'],
  gun: ['.........', '.........', '########+', '#+######.', '-########', '--#.#....', '-.##.....', '-........', '.........'],
  staff: ['..+++....', '.+#+#+...', '.+###+...', '..+++....', '...-.....', '...-.....', '...-.....', '...-.....', '...-.....'],
  gem: ['.........', '..#####..', '.#++###-.', '#+++###--', '.#++##--.', '..#+#--..', '...#-....', '....-....', '.........'],
  boots: ['..##.....', '..##.....', '..##.....', '..+#.....', '..##.....', '..####...', '..######.', '..-------', '.........'],
  shovel: ['...---...', '....-....', '....-....', '....-....', '....-....', '..##-##..', '..#+###..', '..#####..', '...###...'],
  brush: ['.......--', '......--.', '.....--..', '...##-...', '..#+#....', '.#+##....', '.###.....', '##.......', '.........'],
  house: ['....#....', '...###...', '..#####..', '.#######.', '#########', '.+++++++.', '.+--++-+.', '.+--++++.', '.+--++++.'],
  eye: ['.........', '..#####..', '.#+++++#.', '#++---++#', '#++-+-++#', '#++---++#', '.#+++++#.', '..#####..', '.........'],
  gear: ['...#.#...', '.#.###.#.', '..#####..', '.##+.+##.', '###...###', '.##+.+##.', '..#####..', '.#.###.#.', '...#.#...'],
  plus: ['.........', '...###...', '...#+#...', '.###+###.', '.#+++++#.', '.###+###.', '...#+#...', '...###...', '.........'],
  x: ['.........', '.##...##.', '.###.###.', '..#####..', '...###...', '..#####..', '.###.###.', '.##...##.', '.........'],
  play: ['.##......', '.####....', '.######..', '.#######.', '.########', '.#######.', '.######..', '.####....', '.##......'],
  pause: ['.........', '.###.###.', '.###.###.', '.###.###.', '.###.###.', '.###.###.', '.###.###.', '.###.###.', '.........'],
  fast: ['.........', '#...#....', '##..##...', '###.###..', '####.####', '###.###..', '##..##...', '#...#....', '.........'],
  undo: ['.........', '..#......', '.##......', '######...', '.##...#..', '..#....#.', '.......#.', '......#..', '..####...'],
  menu: ['.........', '#########', '#########', '.........', '#########', '.........', '#########', '#########', '.........'],
  scroll: ['.#######.', '#+++++++#', '.#+---+#.', '.#+++++#.', '.#+---+#.', '.#+++++#.', '.#+---+##', '#+++++++#', '.#######.'],
  world: ['..#####..', '.#++###..', '#+++##+##', '#++##+++#', '###+#++##', '####+++##', '#+###+###', '.#++####.', '..#####..'],
  paw: ['..##.##..', '..##.##..', '#..#.#..#', '##.....##', '...###...', '..#####..', '.#######.', '.#######.', '..##.##..'],
  arrow: ['.........', '.....#...', '.....##..', '#######+.', '########+', '#######+.', '.....##..', '.....#...', '.........'],
  dice: ['#########', '#+++++++#', '#+-+++-+#', '#+++++++#', '#+++-+++#', '#+++++++#', '#+-+++-+#', '#+++++++#', '#########'],
  flat: ['.........', '.........', '..#...#..', '.###.###.', '#########', '+++++++++', '#########', '---------', '.........'],
  rainbow: ['.........', '..#####..', '.#+++++#.', '#++---++#', '#+-...-+#', '#+-...-+#', '#+-...-+#', '.........', '.........'],
  wind: ['.....##..', '.......#.', '#######..', '.........', '########.', '........#', '#####..#.', '.....#...', '...##....'],
  ufo: ['...###...', '..#+++#..', '.#+++++#.', '#########', '-+--+--+-', '.-------.', '...+.+...', '..+...+..', '.+.....+.'],
  atom: ['..##.##..', '.#..#..#.', '.#.#.#.#.', '..#...#..', '.#.#+#.#.', '..#...#..', '.#.#.#.#.', '.#..#..#.', '..##.##..'],
};
const glyphCache = new Map();
function glyph(name, color = '#e4572e', scale = 1) {
  const k = name + color; if (glyphCache.has(k)) return glyphCache.get(k);
  const g = GLYPH[name] || GLYPH.star, p = new Pix(11, 11), l = mix(color, '#ffffff', .6), d = dark(color, .45);
  g.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') p.set(x + 1, y + 1, ch === '#' ? color : ch === '+' ? l : d); }));
  const cv = p.outline('#2a1a22').canvas(); glyphCache.set(k, cv); return cv;
}

/* ---------- Tiere und Wesen ---------- */
// Merkmale (Buchstaben): h Hoerner  H Geweih  M Maehne  K Stosszaehne  R Ruessel  N langer Hals  G lange Beine
// k kurze Beine  S Streifen  P Flecken  B buschiger Schwanz  U Hoecker  E grosse Ohren  W zottelig  Y Stacheln
// Z Rueckensegel  O Nasenhorn  I Stirnhorn  F Fluegel  Q Rueckenplatten  C Panzer  L lange Schnauze  X Schere/Klaue
// V Kragen  D Keule am Schwanz  J langer Schwanz  A leuchtende Augen  T Kamm  w heller Bauch  3 drei Koepfe
// Große Tiere werden auch wirklich groß gezeichnet
const visSize = sp => { const s = sp.size, k = sp.plan === 'fish' || sp.plan === 'squid' || sp.plan === 'dragon' ? 1.55 : sp.plan === 'bug' || sp.plan === 'bot' ? 1.15 : 1.42; return s < 4 ? s : Math.min(17, Math.round(s < 6 ? s * (1 + (k - 1) * (s - 3) / 4) : s * (k + (s - 6) * .05))); };
function drawCreature(sp, fr, col) {
  if (sp.plan === 'veh') return drawVehicle(sp, fr, col);
  const s = visSize(sp), f = sp.feat, has = c => f.includes(c), a = sp.c1, b = sp.c2, P = new Pix(130, 100);
  const eye = has('A') ? '#ff4b3a' : '#1b1020', gy = 88, x0 = 44, leg = fr ? 1 : 0;
  const pat = (x, y, w, h) => {
    for (let j = Math.round(y); j < y + h; j++) for (let i = Math.round(x); i < x + w; i++) {
      if (P.get(i, j) !== a) continue;
      if (has('S') && i % 3 === 0 && j < y + h * .75) P.set(i, j, b);
      if (has('P') && hash(i >> 1, j >> 1, s) > .66) P.set(i, j, b);
      if (has('W') && hash(i, j, 3) > .72) P.set(i, j, lite(a, .16));
      if (has('w') && j >= y + h * .66) P.set(i, j, b);
    }
  };
  const wings = (x, y, n) => { // Schlag nach oben / unten
    const up = fr ? -1 : 1, c = has('F') && !['bird', 'bug'].includes(sp.plan) ? b : b;
    for (let i = 0; i < n; i++) P.line(x - i, y, x - i - n * .4, y - up * (n - i * .55), i % 3 ? c : dark(c, .2));
  };
  const plan = sp.plan;
  if (plan === 'quad') {
    const bl = Math.round(5 + s * 1.45), bh = Math.round(3 + s * .72), lh = Math.max(1, Math.round((1 + s * .42) * (has('G') ? 1.9 : has('k') ? .45 : 1)));
    const by = gy - lh - bh, hs = Math.max(3, Math.round(2.4 + s * .38)), lw = s > 6 ? 3 : s > 3 ? 2 : 1, lc = dark(a, .22);
    // Schwanz
    if (has('B')) P.ell(x0 - 4, by - 2, 5, 4, a), P.set(x0 - 4, by - 1, b);
    else if (has('J')) P.line(x0, by + 2, x0 - bl * .7, by + (s > 5 ? 3 : 1), a, s > 5 ? 2 : 1);
    else P.line(x0, by + 1, x0 - 2, by + 3, dark(a, .1));
    if (has('D')) P.line(x0, by + 2, x0 - 6, by + 2, a, 2), P.rect(x0 - 9, by, 4, 4, b);
    // Beine (hinten dunkler)
    P.rect(x0 + 1 + leg, gy - lh - 1, lw, lh + 1, dark(a, .4)); P.rect(x0 + bl - lw - 2 - leg, gy - lh - 1, lw, lh + 1, dark(a, .4));
    P.ell(x0, by, bl, bh, a); P.rect(x0 + 1, by + 1, bl - 2, bh - 1, a);
    if (has('U')) { P.ell(x0 + bl * .2, by - 3, 4, 5, a); if (has('2')) P.ell(x0 + bl * .58, by - 3, 4, 5, a); }
    if (has('C')) { P.ell(x0 - 1, by - 2, bl + 1, bh + 2, b); for (let i = 1; i < bl; i += 3) P.rect(x0 + i, by - 1, 1, bh, dark(b, .25)); }
    pat(x0, by - 2, bl, bh + 2);
    P.rect(x0 + 1 - leg + (leg ? 0 : 1), gy - lh, lw, lh, lc); P.rect(x0 + bl - lw - 1 + leg, gy - lh, lw, lh, lc);
    // Hals und Kopf
    let hx = x0 + bl - 1, hy = by - Math.round(hs * .35);
    if (has('N')) { const n = Math.round(4 + s * .9); P.line(hx - 2, by + 1, hx + 2, by - n, a, Math.max(2, Math.round(s * .3))); pat(hx - 4, by - n, 9, n + 2); hy = by - n - 1; hx += 1; }
    else if (has('G')) { P.line(hx - 1, by + 1, hx + 1, by - 2, a, 2); hy -= 2; }
    const heads = has('3') ? [[-2, -5], [1, -2], [1, 3]] : [[0, 0]];
    for (const [ox, oy] of heads) {
      const X = hx + ox, Y = hy + oy;
      if (has('M')) P.ell(X - 3, Y - 2, hs + 4, hs + 5, b);
      if (has('V')) P.ell(X - 3, Y - 3, 5, hs + 5, b);
      P.ell(X, Y, hs + 1, hs, a);
      if (has('L')) P.rect(X + hs - 1, Y + hs - 3, 3 + (s >> 2), 2, a); else P.rect(X + hs, Y + hs - 2, 1 + (s >> 2), 2, lite(a, .15));
      if (has('R')) { P.line(X + hs, Y + hs - 2, X + hs + 2, Y + hs + bh * .8, a, Math.max(1, s >> 2)); }
      if (has('K')) P.line(X + hs - 1, Y + hs - 1, X + hs + 3, Y + hs - 1, '#fff3d6'), P.set(X + hs + 3, Y + hs - 2, '#fff3d6');
      if (has('E')) s > 6 ? P.ell(X - 2, Y, 4, hs, dark(a, .15)) : (P.rect(X, Y - 3, 1, 4, a), P.rect(X + 2, Y - 3, 1, 4, a));
      else if (!has('h') && !has('V')) P.set(X + 1, Y - 1, a), s > 3 && P.set(X + 2, Y - 1, dark(a, .2));
      if (has('h')) P.line(X + 1, Y, X - 1, Y - 3, '#efe1bd'), P.line(X + 3, Y, X + 4, Y - 3, '#efe1bd');
      if (has('H')) { const c = '#a87d4a'; P.line(X + 1, Y, X - 1, Y - 5, c); P.line(X + 3, Y, X + 5, Y - 5, c); P.line(X, Y - 3, X - 3, Y - 4, c); P.line(X + 4, Y - 3, X + 7, Y - 4, c); }
      if (has('O')) P.line(X + hs + 1, Y + 1, X + hs + 2, Y - 2, '#efe1bd');
      if (has('I')) P.line(X + 2, Y - 1, X + 4, Y - 6, '#ffe08a');
      P.set(X + Math.round(hs * .55), Y + 1, eye);
    }
    if (has('Y')) for (let i = 0; i < bl; i += 2) P.line(x0 + i, by, x0 + i - 1, by - 2 - (s >> 2), b);
    if (has('Q')) for (let i = 1; i < bl; i += 3) P.tri(x0 + i - 1, by - 3, 3, 4, b);
    if (has('Z')) for (let i = 1; i < bl - 1; i++) P.line(x0 + i, by, x0 + i, by - Math.round(Math.sin(i / bl * 3.14) * (s * .9)), i % 2 ? b : dark(b, .2));
    if (has('F')) wings(x0 + bl * .65, by + 1, Math.round(4 + s * .8));
  } else if (plan === 'bird') {
    const bl = Math.round(3 + s * 1.05), bh = Math.round(2.5 + s * .7), lh = has('G') ? Math.round(2 + s) : 1 + (s >> 2), by = gy - lh - bh;
    P.rect(x0 + bl * .4, gy - lh - 1, 1, lh + 1, '#d98a2b'); P.rect(x0 + bl * .65 + leg, gy - lh - 1, 1, lh + 1, '#d98a2b');
    if (has('J')) P.line(x0, by + 1, x0 - s - 2, by + (has('T') ? -3 : 2), b, 2); else P.line(x0 + 1, by + 1, x0 - 2, by, dark(a, .2), 1);
    P.ell(x0, by, bl, bh, a); pat(x0, by, bl, bh);
    const n = has('N') ? Math.round(3 + s * .7) : 1, hs = Math.max(2, Math.round(1.6 + s * .28)), hx = x0 + bl - 2 + (has('N') ? 1 : 0), hy = by - n - (has('N') ? 1 : 0);
    if (n > 1) P.line(hx, by + 1, hx + 1, hy + 1, a, s > 5 ? 2 : 1);
    P.ell(hx, hy, hs + 1, hs + 1, has('w') ? a : b);
    P.rect(hx + hs + 1, hy + 1, has('L') ? 3 : 1, 1, '#f0a324'); if (has('L')) P.rect(hx + hs + 1, hy + 2, 2, 1, '#d98a2b');
    if (has('T')) P.rect(hx, hy - 1, 2, 1, '#e2362f'), P.set(hx + 1, hy - 2, '#e2362f');
    P.set(hx + hs - 1, hy + 1, eye);
    if (!has('q')) { const wl = Math.round(2 + s * .75); if (fr) for (let i = 0; i < wl; i++) P.line(x0 + 1 + i, by + 1, x0 - 1 + i * .5, by - wl + i, i % 2 ? b : dark(a, .18)); else P.ell(x0, by + 1, bl * .7, bh * .6, dark(a, .2)); }
    else P.ell(x0 + 1, by + 1, bl * .6, bh * .6, dark(a, .2));
  } else if (plan === 'fish') {
    const bl = Math.round(4 + s * 1.7), bh = Math.round(2 + s * (has('J') ? .4 : .75)), y = 60 - bh / 2;
    P.tri(x0 - 3, y - (leg ? 1 : 0), 3, bh, b); P.line(x0 + 1, y + bh / 2, x0 - 3, y - 1 + leg, b); P.line(x0 + 1, y + bh / 2, x0 - 3, y + bh - leg, b);
    P.ell(x0, y, bl, bh, a); pat(x0, y, bl, bh);
    if (has('T') || s > 6) P.tri(x0 + bl * .4, y - 2 - (s >> 2), 3 + (s >> 2), 3 + (s >> 2), dark(a, .15)); else P.rect(x0 + bl * .35, y - 1, 3, 1, b);
    P.line(x0 + bl * .55, y + bh - 1, x0 + bl * .4, y + bh + (s >> 2), b);
    if (has('I')) P.line(x0 + bl, y + bh / 2, x0 + bl + 5, y + bh / 2 - 1, '#efe1bd');
    if (has('N')) P.line(x0 + bl - 2, y + 2, x0 + bl + 5, y - s, a, 2), P.ell(x0 + bl + 3, y - s - 2, 5, 3, a), P.set(x0 + bl + 6, y - s - 1, eye);
    else P.set(x0 + bl - 2 - (s >> 2), y + Math.max(1, bh * .3), eye);
    if (has('A') && !has('N')) P.line(x0 + bl - 1, y, x0 + bl + 2, y - 3, b), P.set(x0 + bl + 3, y - 3, '#fff59a');
    if (has('L')) P.rect(x0 + bl, y + bh * .5, 3, 1, a);
  } else if (plan === 'snake') {
    const n = Math.round(6 + s * 2.4), t = Math.max(1, Math.round(s * .4));
    for (let i = 0; i <= n; i++) { const y = gy - t - 1 + Math.round(Math.sin(i * .8 + (fr ? 1.6 : 0)) * 1.4); P.rect(x0 + i, y - t + 1, 1, t + 1, has('S') && i % 4 < 2 || has('P') && i % 5 === 0 ? b : a); }
    const y = gy - t - 1 + Math.round(Math.sin(n * .8 + (fr ? 1.6 : 0)) * 1.4); P.ell(x0 + n, y - t, 3 + t, 2 + t, a); P.set(x0 + n + 1 + (t >> 1), y - t + 1, eye); if (has('V')) P.ell(x0 + n - 2, y - t - 2, 4, 6, b);
    if (has('f')) P.set(x0 + n + 4 + t, y, '#e2362f');
  } else if (plan === 'bug') {
    const bl = Math.round(3 + s * 1.3), bh = Math.round(2 + s * .55), y = gy - bh - 2 - (has('F') ? 3 : 0);
    for (let i = 0; i < 3; i++) P.line(x0 + 1 + i * bl / 3, y + bh - 1, x0 + i * bl / 3 + (leg ? 0 : 1), y + bh + 1, dark(a, .5));
    P.ell(x0, y, bl, bh, a); pat(x0, y, bl, bh); P.ell(x0 + bl - 1, y, Math.max(2, bh - 1), Math.max(2, bh - 1), b);
    P.set(x0 + bl + 1, y - 1, dark(a, .5)); P.set(x0 + bl, y, eye);
    if (has('F')) { const n = 2 + Math.round(s * .9), w = has('P') || has('w') ? b : '#d9f2f5'; fr ? P.ell(x0 + 1, y - n, n + 1, n + 1, w) : P.ell(x0 - 1, y - 1, n + 2, Math.max(2, n >> 1), w); }
    if (has('X')) P.line(x0 + bl + 1, y + 1, x0 + bl + 4, y - 1, b);
    if (has('J')) P.line(x0, y + 1, x0 - 2, y - 3, a), P.line(x0 - 2, y - 3, x0 + 1, y - 5, b);
  } else if (plan === 'spider') {
    const n = Math.round(3 + s), y = gy - n - 1;
    for (let i = 0; i < 4; i++) { const k = i * 1.6 - 2.4; P.line(x0 + n / 2 + 2, y + n / 2, x0 + n / 2 + 2 + k * (1 + s * .4), y - 1 + ((i + leg) & 1), dark(a, .2)); P.line(x0 + n / 2 + 2 + k * (1 + s * .4), y - 1, x0 + n / 2 + 2 + k * (1.4 + s * .5), gy, dark(a, .2)); }
    P.ell(x0, y, n + 1, n, a); pat(x0, y, n + 1, n); P.ell(x0 + n, y + 1, n * .7 + 1, n * .7 + 1, b); P.set(x0 + n + 2, y + 2, '#ff5b4a');
    if (has('J')) P.line(x0, y + 1, x0 - 3, y - 4, a, 1), P.line(x0 - 3, y - 4, x0 + 1, y - 6, b);
  } else if (plan === 'crab') {
    const n = Math.round(4 + s * 1.3), h = Math.round(2 + s * .6), y = gy - h - 1;
    for (let i = 0; i < 4; i++) P.line(x0 + 1 + i * n / 4, y + h - 1, x0 + i * n / 3 - 1 + leg, gy, dark(a, .3));
    P.line(x0, y + 1, x0 - 2, y - 2, a); P.rect(x0 - 4, y - 4, 3, 3, b); P.line(x0 + n, y + 1, x0 + n + 1, y - 2, a); P.rect(x0 + n, y - 4 - leg, 3, 3, b);
    P.ell(x0, y, n + 1, h + 1, a); if (has('C')) P.ell(x0 + 1, y - n * .6, n * .8, n * .8, b);
    P.set(x0 + n * .4, y - 1, eye); P.set(x0 + n * .4 + 2, y - 1, eye);
  } else if (plan === 'squid') {
    const n = Math.round(3 + s), y = 46 - n / 2;
    P.ell(x0, y - 1, n + 1, n + 1, a); pat(x0, y - 1, n + 1, n + 1);
    for (let i = 0; i <= n; i += s > 4 ? 2 : 1) P.line(x0 + i, y + n - 1, x0 + i + ((i + leg) % 2 ? 1 : -1), y + n + 2 + s * .6, i % 2 ? b : dark(a, .15), s > 7 ? 2 : 1);
    if (!has('g')) P.set(x0 + n * .35, y + n * .5, eye), P.set(x0 + n * .75, y + n * .5, eye);
  } else if (plan === 'frog') {
    const n = Math.round(3 + s * 1.2), y = gy - Math.round(n * .7) - leg * 2;
    P.ell(x0, y, n + 1, n * .75, a); pat(x0, y, n + 1, n * .75); P.rect(x0 + n - 2, y - 1, 2, 2, b); P.set(x0 + n - 1, y - 1, eye);
    P.line(x0, y + n * .6, x0 - 1 - leg, y + n * .75 + leg, dark(a, .2)); P.rect(x0 + n - 1, y + n * .6, 1, 2, dark(a, .2));
  } else if (plan === 'turtle') {
    const n = Math.round(5 + s * 1.4), h = Math.round(3 + s * .7), y = gy - h - 1;
    P.rect(x0 + 1 + leg, gy - 2, 2, 2, a); P.rect(x0 + n - 3 - leg, gy - 2, 2, 2, a); P.ell(x0 + n - 1, y + h - 4, 4 + (s >> 2), 3 + (s >> 2), a); P.set(x0 + n + 1 + (s >> 2), y + h - 3, eye);
    P.ell(x0, y, n, h, b); for (let i = 1; i < n; i += 3) P.rect(x0 + i, y + 1, 1, h - 2, dark(b, .25)); if (has('Y')) for (let i = 1; i < n; i += 3) P.tri(x0 + i - 1, y - 2, 3, 3, lite(b, .4));
  } else if (plan === 'thero') { // zweibeinige Saurier
    const bl = Math.round(4 + s * 1.05), bh = Math.round(3 + s * .55), lh = Math.round(2 + s * .55), by = gy - lh - bh, hs = Math.round(3 + s * .5);
    P.line(x0 + 1, by + 2, x0 - s - 1, by + (s >> 2), a, Math.max(1, s >> 2)); P.rect(x0 + bl * .3 + leg, gy - lh - 1, 1 + (s >> 2), lh + 1, dark(a, .35));
    P.ell(x0, by, bl, bh, a); P.line(x0 + bl - 2, by + 1, x0 + bl + 1, by - 2, a, 1 + (s >> 2)); const X = x0 + bl, Y = by - hs + 1;
    P.ell(X, Y, hs + 1, hs * .75 + 1, a); P.rect(X + 2, Y + 1, hs + 1, hs * .4 + 1, a); if (s > 4) P.rect(X + 3, Y + hs * .5 + 1, hs, 1, '#fff3d6');
    pat(x0, by, bl, bh); if (has('T')) P.line(X + 1, Y, X - 3, Y - 3, b, 2); if (has('Z')) for (let i = 0; i < bl; i++) P.line(x0 + i, by, x0 + i, by - Math.sin(i / bl * 3.1) * s * .8, b);
    if (has('W')) P.line(x0 + 1, by, x0 + bl - 1, by - 1, b), P.line(x0 - s, by, x0 - s - 2, by - 2, b, 2);
    P.set(X + hs * .5, Y + 1, eye); P.line(x0 + bl - 1, by + bh * .6, x0 + bl + 1, by + bh * .8, dark(a, .2)); P.rect(x0 + bl * .55 - leg, gy - lh - 1, 1 + (s >> 2), lh + 1, dark(a, .15)); P.rect(x0 + bl * .55 - leg, gy - 1, 3 + (s >> 3), 1, dark(a, .15));
  } else if (plan === 'ptero') {
    const n = Math.round(4 + s * 1.1), y = 46;
    fr ? (P.tri(x0 - 1, y - n, n + 2, n + 1, b)) : (P.ell(x0 - 2, y, n + 4, n * .5, b)); P.ell(x0, y, n + 2, 3 + (s >> 2), a); P.ell(x0 + n + 1, y - 1, 4, 3, a); P.rect(x0 + n + 4, y, 3 + (s >> 1), 1, '#e8b04a'); P.line(x0 + n + 1, y - 1, x0 + n - 3, y - 3, has('T') ? '#e2362f' : a); P.set(x0 + n + 3, y, eye);
  } else if (plan === 'ape') {
    const bh = Math.round(4 + s * .8), bw = Math.round(3 + s * .65), lh = 1 + Math.round(s * .3), y = gy - lh - bh, hs = Math.round(3 + s * .3);
    if (has('J')) P.line(x0, y + bh - 1, x0 - 3, y + bh - 3, a), P.line(x0 - 3, y + bh - 3, x0 - 3, y, a);
    P.rect(x0 + 1 + leg, gy - lh, 1 + (s >> 2), lh, dark(a, .3)); P.rect(x0 + bw - 2, gy - lh, 1 + (s >> 2), lh, dark(a, .3));
    P.ell(x0, y, bw + 1, bh + 1, a); pat(x0, y, bw + 1, bh); P.ell(x0 + bw * .4, y - hs + 1, hs + 1, hs, a); P.rect(x0 + bw * .4 + hs * .5, y - hs + 2, hs * .6 + 1, hs * .55, b); P.set(x0 + bw * .4 + hs * .7, y - hs + 2, eye);
    P.line(x0 + bw - 1, y + 2, x0 + bw + 1 + leg, y + bh + (s > 5 ? 1 : 0), dark(a, .12), 1 + (s >> 2)); if (has('h')) P.line(x0 + 2, y - hs + 1, x0, y - hs - 2, '#efe1bd'), P.line(x0 + bw, y - hs + 1, x0 + bw + 2, y - hs - 2, '#efe1bd');
  } else if (plan === 'ghost') {
    const n = Math.round(4 + s * 1.1), y = 64 - n - leg;
    P.ell(x0, y, n + 1, n, a); P.rect(x0, y + n / 2, n + 1, n / 2 + 1, a); for (let i = leg; i <= n; i += 2) P.rect(x0 + i, y + n, 1, 2, b);
    P.rect(x0 + n * .35, y + n * .35, 1, 2, eye); P.rect(x0 + n * .75, y + n * .35, 1, 2, eye); if (has('Y')) for (let i = 0; i < 5; i++) P.line(x0 + n / 2, y, x0 + i * n / 4, y - 3, b);
  } else if (plan === 'slime') {
    const n = Math.round(5 + s * 1.2) + leg * 2, h = Math.round(4 + s * .7) - leg; P.ell(x0, gy - h, n, h, a); P.rect(x0, gy - h / 2, n, h / 2, a); P.rect(x0 + 2, gy - h + 1, 2, 1, lite(a, .7)); pat(x0, gy - h, n, h); P.set(x0 + n * .5, gy - h * .55, eye); P.set(x0 + n * .75, gy - h * .55, eye);
  } else if (plan === 'dragon') {
    const n = Math.round(6 + s), y = gy - 5 - Math.round(s * .6);
    P.line(x0, y + 2, x0 - n * .6, y + 4, a, 2); P.line(x0 - n * .6, y + 4, x0 - n * .6 - 3, y + 1, b, 2);
    P.rect(x0 + 2 + leg, y + 3, 2, gy - y - 3, dark(a, .3)); P.rect(x0 + n - 3 - leg, y + 3, 2, gy - y - 3, dark(a, .3)); P.ell(x0, y, n, 3 + s * .5, a);
    P.line(x0 + n - 2, y + 1, x0 + n + 2, y - s * .7, a, 2 + (s >> 3)); P.ell(x0 + n + 1, y - s * .7 - 2, 5 + (s >> 2), 4, a); P.rect(x0 + n + 5, y - s * .7, 3, 2, a); P.line(x0 + n + 2, y - s * .7 - 2, x0 + n, y - s * .7 - 4, '#efe1bd'); P.set(x0 + n + 4, y - s * .7 - 1, '#ffe35a');
    wings(x0 + n * .7, y + 1, Math.round(5 + s * .8)); for (let i = 1; i < n; i += 2) P.set(x0 + i, y - 1, b); pat(x0, y, n, 3 + s * .5);
  } else if (plan === 'bot') {
    const n = Math.round(4 + s * .9), y = gy - n - 2;
    if (has('F')) { P.rect(x0 - 1, y - 2, n + 3, 1, leg ? '#cfe9ee' : '#7f98a3'); P.ell(x0, y, n + 1, n * .7, a); P.rect(x0 + n * .5, y + 1, 2, 2, b); }
    else { has('X') ? P.rect(x0 - 1, gy - 2, n + 3, 2, '#3a3440') : (P.rect(x0 + 1 + leg, gy - 2, 2, 2, '#3a3440'), P.rect(x0 + n - 2 - leg, gy - 2, 2, 2, '#3a3440')); P.rect(x0, y, n + 1, n, a); P.rect(x0 + n * .45, y + 1, n * .5, 2, b); P.rect(x0 + n / 2, y - 2, 1, 2, '#3a3440'); P.set(x0 + n / 2, y - 3, '#ff5b4a'); P.rect(x0 + 1, y + n - 2, n - 1, 1, dark(a, .25)); if (has('h')) P.rect(x0 + n, y + n * .5, 4, 1, '#3a3440'); }
  }
  return P.shade().outline().trim().canvas();
}

// Menschen und andere Voelker. Die Kleidung richtet sich nach dem Zeitalter.
function drawPerson(sp, epoch, color, role, variant, fr, bk = 'w') {
  const B = BS(bk, epoch), KU = kultur(epoch, bk), F = ep => KU?.w ? .8 : ep < 6 ? .55 : .3;
  const P = new Pix(24, 26), sk = variant % 3 === 0 ? sp.c1 : variant % 3 === 1 ? mix(sp.c1, sp.c2, .3) : mix(sp.c1, '#ffffff', .1), f = sp.feat;
  const hair = f.includes('0') ? sk : ['#4a2f22', '#8a5a2c', '#2b2126', '#d9b25a', '#a83f24'][variant % 5], big = sp.size, tall = big > 6 ? 3 : big > 4 ? 1 : big < 4 ? -2 : 0, w = big > 6 ? 7 : 5;
  const x = 8, gy = 24, lh = 3 + (tall > 1 ? 1 : 0), bh = 4 + tall + (tall < 0 ? 1 : 0), by = gy - lh - bh, hy = by - 4;
  const cloth = [['#8a5f38', '#6b4526'], ['#9a6e42', '#6b4526'], [color, sk], [color, '#e8dcc0'], [color, '#5a4636'], [dark(color, .25), '#3f3a40'], [color, '#34507a'], ['#dfe8ea', color], [color, '#4a3a5a']][epoch].map((c, i) => i ? mix(c, dark(B.cl, .3), .35) : epoch === 7 ? c : mix(c, B.cl, F(epoch) * (role === 'soldier' ? .4 : 1)));
  const l = fr ? 1 : 0; P.rect(x + l, gy - lh, 2, lh, cloth[1]); P.rect(x + w - 2 - l, gy - lh, 2, lh, dark(cloth[1], .2)); P.rect(x + l, gy - 1, 2, 1, '#33242a'); P.rect(x + w - 2 - l, gy - 1, 2, 1, '#33242a');
  P.rect(x, by, w, bh, cloth[0]); if (epoch < 2) P.rect(x, by, 2, 1, sk), P.set(x + 3, by + 2, dark(cloth[0], .3)); if (epoch === 3) P.line(x, by, x + w - 1, by + bh - 1, '#f6eeda'); if (epoch === 7) P.rect(x + 1, by + 1, 2, 1, color); if (epoch === 5) P.rect(x + 2, by, 1, bh, '#f0e6d2');
  P.rect(x + w, by + 1, 1, bh - 1, sk); P.rect(x - 1, by + 1, 1, bh - 1, dark(sk, .15));
  P.rect(x, hy, w, 4, sk); P.rect(x, hy - 1, w, 2, hair); P.rect(x, hy, 1, variant % 2 ? 4 : 2, hair); P.set(x + w - 2, hy + 2, '#1b1020'); P.set(x + w - 4, hy + 2, '#1b1020');
  if (f.includes('e')) P.set(x - 1, hy + 1, sk), P.set(x - 2, hy, sk), P.set(x + w, hy + 1, sk);          // spitze Ohren
  if (f.includes('b')) P.rect(x + 1, hy + 3, w - 1, 3, hair);                                          // Bart
  if (f.includes('t')) P.set(x + w - 1, hy + 4, '#fff3d6'), P.set(x + w - 4, hy + 4, '#fff3d6');         // Hauer
  if (f.includes('c')) P.rect(x, hy - 2, 1, 2, sk), P.rect(x + w - 1, hy - 2, 1, 2, sk), P.line(x - 1, gy - lh, x - 4, by, sk); // Katze
  if (f.includes('r')) P.line(x - 1, gy - lh - 1, x - 4, gy - 1, sk, 2), P.rect(x + w, hy + 2, 2, 2, sk);    // Echse
  if (f.includes('a')) P.rect(x - 1, hy - 1, w + 2, 3, sk), P.rect(x + w - 2, hy + 1, 2, 2, '#1b1020'), P.rect(x + w - 5, hy + 1, 2, 2, '#1b1020'); // Marsianer
  if (f.includes('m')) P.rect(x, hy, w, 4, '#b9c7cc'), P.rect(x + 1, hy + 1, w - 1, 1, '#4fe0d2'), P.set(x + 2, hy - 2, '#ff5b4a'); // Maschine
  if (f.includes('p')) P.ell(x - 2, hy - 3, w + 4, 5, sp.c2), P.set(x, hy - 2, '#fff'), P.set(x + 4, hy - 1, '#fff');            // Pilz
  if (f.includes('g')) for (let i = 0; i < 4; i++) P.rect(x - 1 - (i >> 1), hy + i, 1, 1, sp.c2), P.rect(x + w, hy + i, 1, 1, sp.c2); // Meerwesen
  if ((!role || role === 'worker') && !KU?.w || KU === KULT.vik) { // Kopfbedeckung je nach Biom
    if (B.hat === 'pelz') P.rect(x - 1, hy - 2, w + 2, 2, '#7a5a42'), P.rect(x - 1, hy, 1, 4, '#c9b090'), P.rect(x + w, hy, 1, 3, '#c9b090'), P.rect(x, by, w, 1, '#c9b090');
    if (B.hat === 'turban') P.rect(x - 1, hy - 2, w + 2, 3, '#f7f0dc'), P.set(x + 2, hy - 1, color), P.rect(x - 1, hy + 1, 1, 4, '#f7f0dc');
    if (B.hat === 'kapuze') P.rect(x, hy - 2, w, 2, dark(B.cl, .15)), P.rect(x - 1, hy - 1, 1, 5, dark(B.cl, .15));
    if (B.hat === 'blatt') P.rect(x - 2, hy - 1, w + 4, 1, '#d8bc62'), P.rect(x + 1, hy - 2, w - 2, 1, '#d8bc62'), P.rect(x, by, w - 2, 1, sk);
    if (B.hat === 'band') P.rect(x, hy, w, 1, color), P.set(x - 1, hy + 1, color);
    if (B.hat === 'pilz' && !f.includes('p')) P.rect(x - 1, hy - 2, w + 2, 2, '#b0487a'), P.rect(x + 1, hy - 3, w - 2, 1, '#b0487a'), P.set(x + 1, hy - 2, '#fff');
  }
  if (role === 'soldier') { const m = ['#8a5f38', '#8a5f38', '#c9893d', '#d8a13c', '#a9b4ba', '#4a4f5a', '#56653c', '#4fe0d2', '#c9a13a'][epoch]; P.rect(x - (epoch === 3 ? 0 : 0), hy - 2, w, 2, m); if (epoch === 3) P.rect(x + 1, hy - 4, 3, 2, '#d63a2f'); P.rect(x + 1, by, w - 2, 2, m); }
  if (role === 'farmer' && epoch > 1 && epoch < 7) P.rect(x - 1, hy - 1, w + 2, 1, '#e2bd5c'), P.rect(x + 1, hy - 2, w - 2, 1, '#e2bd5c');
  if (role === 'miner' && epoch > 4) P.rect(x, hy - 2, w, 2, '#e8b632');
  if (role === 'trader') P.rect(x - 3, by - 2, 4, bh + 2, '#8a5f38'), P.rect(x - 3, by, 4, 1, '#d8b87a'), P.rect(x - 1, hy - 2, w + 2, 1, '#7a4a9a'), P.rect(x + 1, hy - 3, w - 2, 1, '#7a4a9a'), P.rect(x + 1, by + bh - 1, 2, 1, '#ffd24a');
  if (role === 'pirat' || role === 'kapitaen') { P.rect(x, by + 1, w, 1, '#f5ecd6'); P.rect(x, by + 3, w, 1, '#f5ecd6'); if (role === 'pirat') P.rect(x - 1, hy - 2, w + 2, 2, '#c4352f'); else P.rect(x - 2, hy - 2, w + 4, 2, '#221a26'), P.rect(x, hy - 4, w, 2, '#221a26'), P.rect(x + 2, hy - 3, 2, 1, '#fff'), P.rect(x - 1, by, 1, bh + 2, '#8a2a3a'), P.rect(x + w, by, 1, bh + 2, '#8a2a3a'); }
  if (role === 'bandit') P.rect(x - 1, hy - 2, w + 2, 2, '#2f2a30'), P.rect(x, hy + 3, w, 2, '#b8242f'), P.rect(x, by, w, 2, '#3a3440');
  if (role === 'priest') P.rect(x, by, w, bh + 2, '#f3ead6'), P.rect(x + 2, by + 1, 1, bh + 1, color), P.rect(x, hy - 2, w, 1, '#f3ead6');
  if (role === 'chief') P.rect(x, hy - 2, w, 1, color), P.rect(x + w - 1, hy - 4, 1, 2, '#f6eeda');
  if (role === 'king' && KU?.kh) P.rect(x - 2, by, 2, bh + 2, color), P.rect(x - 1, by, w + 1, 1, '#ffd24a'); else if (role === 'king') P.rect(x - 2, by, 2, bh + 2, '#b8242f'), P.rect(x - 1, by, w + 1, 1, '#fff6e8'), P.rect(x, hy - 2, w, 1, epoch < 2 ? '#e2362f' : '#ffd24a'), P.set(x, hy - 3, epoch < 2 ? '#fff' : '#ffd24a'), P.set(x + 2, hy - 3, epoch < 2 ? '#e2362f' : '#ffd24a'), P.set(x + 4, hy - 3, epoch < 2 ? '#fff' : '#ffd24a');
  if (KU) kultTracht(P, KU, { x, hy, by, w, bh, gy, role, color, sk });
  if (role === 'soldier' && epoch === 5 && typeof W !== 'undefined' && W?.ww) wwUniform(P, { x, hy, by, w, bh, color }, bk.endsWith('#2') ? 2 : 1); if (role === 'soldier' && typeof SPEZ !== 'undefined' && SPEZ) truppUniform(P, { x, hy, by, w, bh, gy, epoch, color, bk }, SPEZ);
  return P.shade(.1, .12).outline('#2a1a22').trim().canvas();
}

/* ---------- Pflanzen und Bodenschaetze ---------- */
function drawPlant(p, v = 0) {
  const P = new Pix(28, 34), a = p.c1, b = p.c2, gy = 31, cx = 13, tr = p.trunk || '#7a5233', s = p.s || 1, j = v % 3 - 1, k = p.kind;
  const blob = (x, y, w, h, c) => { P.ell(x, y, w, h, c); for (let i = 0; i < w * h / 7; i++) { const X = Math.floor(x + hash(i, v, 5) * w), Y = Math.floor(y + hash(i, v, 9) * h); if (P.get(X, Y) === c) P.set(X, Y, hash(i, 2) > .5 ? lite(c, .18) : dark(c, .16)); } };
  if (k === 'laub') { const w = 13 * s, h = 11 * s; P.rect(cx - 1, gy - 7, 3, 7, tr); blob(cx - w / 2 + 1, gy - 6 - h, w, h, a); blob(cx - w / 2, gy - 5 - h * .7, w * .55, h * .6, dark(a, .1)); blob(cx + 1, gy - 5 - h * .75, w * .5, h * .6, a); if (b) for (let i = 0; i < 6; i++) { const X = Math.floor(cx - w / 2 + hash(i, v) * w), Y = Math.floor(gy - 6 - h + hash(i, v, 1) * h); if (P.get(X, Y)) P.set(X, Y, b); } }
  else if (k === 'nadel') { const n = Math.round(4 * s); P.rect(cx, gy - 4, 2, 4, tr); for (let i = 0; i < n; i++) P.tri(cx - 2 - i * 1.4, gy - 8 - (n - 1 - i) * 4, 6 + i * 2.8, 6, i % 2 ? a : dark(a, .1)); if (b) for (let i = 0; i < n; i++) P.rect(cx - 1 - i, gy - 7 - (n - 1 - i) * 4, 3, 1, b); }
  else if (k === 'palme') { const h = 13 * s; P.line(cx + j, gy - 1, cx + 2, gy - h, tr, 2); for (const [dx, dy] of [[-7, 2], [-6, -3], [0, -5], [6, -3], [8, 2]]) P.line(cx + 2, gy - h, cx + 2 + dx, gy - h + dy, dx % 2 ? a : lite(a, .12), 2); if (b) P.rect(cx + 1, gy - h + 2, 2, 2, b); }
  else if (k === 'schirm') { P.line(cx, gy - 1, cx + 1, gy - 10 * s, tr, 2); P.line(cx + 1, gy - 6, cx - 4, gy - 11 * s, tr); P.line(cx + 1, gy - 6, cx + 6, gy - 11 * s, tr); blob(cx - 8, gy - 14 * s, 18, 6, a); }
  else if (k === 'baobab') { P.rect(cx - 3, gy - 12, 8, 12, tr); P.line(cx - 2, gy - 12, cx - 6, gy - 16, tr, 2); P.line(cx + 3, gy - 12, cx + 7, gy - 16, tr, 2); blob(cx - 9, gy - 20, 7, 5, a); blob(cx - 2, gy - 21, 7, 5, a); blob(cx + 5, gy - 20, 6, 5, a); }
  else if (k === 'weide') { P.rect(cx - 1, gy - 8, 3, 8, tr); blob(cx - 7, gy - 18, 16, 10, a); for (let i = -7; i < 9; i += 2) P.line(cx + i, gy - 11, cx + i, gy - 3 - hash(i, v) * 4, dark(a, .12)); }
  else if (k === 'wurzel') { for (const d of [-4, -1, 2, 5]) P.line(cx + d, gy, cx + 1, gy - 7, tr); blob(cx - 6, gy - 15, 14, 9, a); }
  else if (k === 'bambus') { for (const d of [-4, 0, 4]) { P.rect(cx + d, gy - 14 + Math.abs(d) - v, 2, 14 - Math.abs(d) + v, a); for (let y = 3; y < 13; y += 4) P.rect(cx + d, gy - y, 2, 1, dark(a, .3)); P.line(cx + d, gy - 13 + v, cx + d + 3, gy - 15 + v, b); } }
  else if (k === 'kaktus') { const h = Math.round(11 * s); P.rect(cx - 1, gy - h, 4, h, a); P.line(cx - 4, gy - h * .5, cx - 1, gy - h * .4, a, 2); P.rect(cx - 5, gy - h * .8, 2, h * .4, a); P.rect(cx + 5, gy - h * .65, 2, h * .4, a); P.rect(cx + 3, gy - h * .35, 3, 2, a); P.rect(cx, gy - h + 1, 1, h - 1, lite(a, .3)); if (b) P.rect(cx, gy - h - 1, 2, 2, b); }
  else if (k === 'pilz') { const h = Math.round(7 * s), w = Math.round(9 * s); P.rect(cx - 1, gy - h, 3, h, '#eee0c4'); P.ell(cx - w / 2 + .5, gy - h - w * .45, w, w * .75, a); P.rect(cx - w / 2 + 1, gy - h - w * .05, w - 1, 1, dark(a, .3)); for (let i = 0; i < 5; i++) { const X = Math.floor(cx - w / 2 + hash(i, v) * w), Y = Math.floor(gy - h - w * .4 + hash(i, v, 4) * w * .4); if (P.get(X, Y) === a) P.set(X, Y, b); } }
  else if (k === 'busch') { blob(cx - 5 * s, gy - 7 * s, 11 * s, 7 * s, a); if (b) for (let i = 0; i < 6; i++) { const X = Math.floor(cx - 5 + hash(i, v) * 10), Y = Math.floor(gy - 6 + hash(i, v, 2) * 5); if (P.get(X, Y)) P.set(X, Y, b); } }
  else if (k === 'farn') { for (const [dx, dy] of [[-6, -3], [-4, -7], [0, -9], [4, -7], [6, -3]]) P.line(cx, gy, cx + dx * s, gy + dy * s, dx % 4 ? a : dark(a, .15), 1 + (s > 1)); if (s > 1) P.rect(cx, gy - 4, 2, 4, tr); }
  else if (k === 'blume') { for (const [dx, h] of [[-4, 4], [0, 6], [4, 3]]) { const X = cx + dx + j; P.line(X, gy, X, gy - h, '#4c8a3a'); P.rect(X - 1, gy - h - 1, 3, 1, a); P.rect(X, gy - h - 2, 1, 3, a); P.set(X, gy - h - 1, b); } }
  else if (k === 'halm') { for (let i = -5; i <= 5; i += 2) { const h = 6 * s + hash(i, v) * 4; P.line(cx + i, gy, cx + i + j, gy - h, a); P.rect(cx + i + j, gy - h - 1, 1, 3, b); } }
  else if (k === 'riff') { P.line(cx, gy, cx, gy - 7, a, 2); P.line(cx, gy - 3, cx - 5, gy - 7, a, 2); P.line(cx, gy - 4, cx + 5, gy - 8, b, 2); P.line(cx + 4, gy, cx + 6, gy - 4, b); }
  else if (k === 'stein') { P.ell(cx - 6 * s, gy - 7 * s, 9 * s, 7 * s, a); P.ell(cx - 1, gy - 5 * s, 8 * s, 5 * s, dark(a, .12)); if (b) for (let i = 0; i < 9; i++) { const X = Math.floor(cx - 6 + hash(i, v) * 13), Y = Math.floor(gy - 7 + hash(i, v, 3) * 7); if (P.get(X, Y)) P.set(X, Y, b); } }
  else if (k === 'kristall') { P.line(cx, gy, cx, gy - 10, a, 3); P.line(cx - 2, gy, cx - 6, gy - 6, b, 2); P.line(cx + 2, gy, cx + 6, gy - 7, b, 2); P.line(cx, gy - 2, cx, gy - 9, lite(a, .6)); }
  else if (k === 'tot') { P.line(cx, gy, cx + j, gy - 12, a, 2); P.line(cx, gy - 6, cx - 5, gy - 11, a); P.line(cx, gy - 8, cx + 5, gy - 13, a); }
  else if (k === 'huegel') { P.ell(cx - 6 * s, gy - 8 * s, 13 * s, 14 * s, a); P.rect(0, gy, 28, 3, null); P.rect(cx - 1, gy - 3, 3, 3, dark(a, .55)); if (b) P.rect(cx - 2, gy - 6 * s, 1, 1, b), P.rect(cx + 3, gy - 4, 1, 1, b); }
  else if (k === 'nest') { P.ell(cx - 6, gy - 6, 13, 6, a); for (let i = 0; i < 8; i++) P.line(cx - 6 + i * 1.5, gy - 4, cx - 5 + i * 1.6, gy - 1, b); P.ell(cx - 3, gy - 7, 3, 3, '#f5ecd6'); P.ell(cx + 1, gy - 7, 3, 3, '#cfe4e6'); }
  else if (k === 'stock') { for (let i = 0; i < 5; i++) P.rect(cx - 1 - [1, 3, 4, 3, 2][i], gy - 12 + i * 2, [1, 3, 4, 3, 2][i] * 2 + 3, 2, i % 2 ? a : b); P.rect(cx, gy - 7, 2, 2, '#3a2418'); P.rect(cx, gy - 2, 1, 2, tr); }
  return P.shade(.22, .25).outline().trim().canvas();
}

/* ---------- Gebaeude ---------- */
// Baustile nach Zeitalter: Wand, Dach, Form
const STYLE = [
  { w: '#b08a5a', r: '#7d6a45', f: 'zelt' }, { w: '#a87a4c', r: '#caa968', f: 'zelt' }, { w: '#c99d6a', r: '#a8814d', f: 'flach' }, { w: '#efe6d2', r: '#c4553a', f: 'saeule' },
  { w: '#e6d5b0', r: '#a24632', f: 'fachwerk' }, { w: '#a8523f', r: '#4b4a55', f: 'fabrik' }, { w: '#cfd6d2', r: '#6f7f8a', f: 'block' }, { w: '#e4f0f0', r: '#39c0b4', f: 'kuppel' }, { w: '#d8c9e0', r: '#5b4a9a', f: 'spitz' },
];
// Baustoffe und Tracht je Biom: Wand, Dach, Besonderheit, Kleidung, Kopfbedeckung
const BSTYLE = {
  w: { w: '#e2cfa4', r: '#b5673c', x: '', cl: '#8a9a4a', hat: '' }, l: { w: '#c8a070', r: '#6f7f3c', x: 'balken', cl: '#4f7a3a', hat: 'kapuze' }, n: { w: '#8f6038', r: '#4a5f44', x: 'balken', cl: '#6a4a34', hat: 'pelz' },
  d: { w: '#b98f55', r: '#8fae4a', x: 'pfahl', cl: '#c9a03c', hat: 'blatt' }, s: { w: '#c98f58', r: '#dcbc62', x: 'lehm', cl: '#d8702c', hat: 'band' }, u: { w: '#ecd49a', r: '#d9b06a', x: 'flach', cl: '#f5ead0', hat: 'turban' },
  t: { w: '#a08c72', r: '#7f8a58', x: 'gras', cl: '#8a6a4c', hat: 'pelz' }, e: { w: '#dcebf2', r: '#a9d0e2', x: 'iglu', cl: '#a8c8d8', hat: 'pelz' }, m: { w: '#7f7048', r: '#5f7a44', x: 'pfahl', cl: '#5f6f44', hat: 'kapuze' },
  b: { w: '#a7a39a', r: '#5f6672', x: 'stein', cl: '#6a7280', hat: 'band' }, v: { w: '#5d4c52', r: '#a8402c', x: 'glut', cl: '#8a3428', hat: 'band' }, p: { w: '#ead9c4', r: '#b0487a', x: 'pilz', cl: '#8a5a9a', hat: 'pilz' },
};
// kind: haus, zentrum, lager, werkstatt, turm, tempel, markt, mauer, schule, hafen
function drawBase(kind, ep, color, lvl = 1, prog = 1, bk = 'w') {
  if (STADT[kind] || LAIRS[kind] || ['festung', 'kaserne', 'feldlager', 'halle', 'flugplatz', 'tor', 'burg', 'raeuber', 'mine', 'bucht', 'phuette'].includes(kind)) { const c = STADT[kind] ? drawStadt(kind, ep, color, bk) : drawExtra(kind, ep, color, bk); if (prog >= 1) return c; const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; const cut = Math.round(c.height * (1 - prog) * .8); o.getContext('2d').drawImage(c, 0, cut, c.width, c.height - cut, 0, cut, c.width, c.height - cut); return o; }
  const kc = drawKult(kind, kultur(ep, bk), ep, color, lvl, bk); if (kc) { if (prog >= 1) return kc; const o = document.createElement('canvas'); o.width = kc.width; o.height = kc.height; const cut = Math.round(kc.height * (1 - prog) * .8); o.getContext('2d').drawImage(kc, 0, cut, kc.width, kc.height - cut, 0, cut, kc.width, kc.height - cut); return o; }
  const B = BS(bk, ep), S0 = STYLE[ep], S = { f: S0.f, w: mix(S0.w, B.w, ep > 5 ? .35 : .7), r: mix(S0.r, B.r, ep > 5 ? .4 : .75) }, big = ['zentrum', 'tempel', 'werkstatt'].includes(kind), W = kind === 'turm' || kind === 'mauer' || kind === 'schrein' ? 14 : big ? 30 : kind === 'markt' || kind === 'schule' || kind === 'lager' ? 24 : 16 + (lvl > 1 ? 4 : 0) + (lvl > 3 ? 4 : 0);
  const P = new Pix(48, 56), gy = 52, x = 24 - (W >> 1), wall = S.w, roof = kind === 'zentrum' || kind === 'tempel' ? color : mix(S.r, color, .25), drk = '#3b2630', win = ep >= 5 ? '#ffe28a' : '#5a3b34';
  const door = (X, h = 5) => P.rect(X, gy - h, 3, h, drk), H = (big ? 11 : 8) + (kind === 'haus' ? Math.min(lvl - 1, 4) * 3 : lvl > 1 ? 3 : 0) + (ep === 6 && kind === 'haus' ? Math.min(lvl, 3) * 6 : 0);
  const flag = (X, Y) => { P.rect(X, Y - 8, 1, 8, '#5a4636'); P.rect(X + 1, Y - 8, 5, 3, color); P.set(X + 5, Y - 7, null); };
  const wins = (X, Y, w, h, st = 4) => { for (let j = Y; j < Y + h - 2; j += st) for (let i = X + 2; i < X + w - 2; i += st) P.rect(i, j, 2, 2, win); };
  if (kind === 'mauer') { P.rect(x - 1, gy - 15, 16, 15, ep < 2 ? '#8a5f38' : ep > 6 ? '#8fd8d2' : '#9b978f'); for (let i = 0; i < 16; i += 4) P.rect(x - 1 + i, gy - 17, 2, 2, ep < 2 ? '#a87a4c' : '#b3afa6'); for (let i = 0; i < 6; i++) P.rect(x + hash(i) * 12, gy - 14 + hash(i, 1) * 12, 3, 1, ep < 2 ? '#6b4526' : '#77736c'); }
  else if (kind === 'turm') {
    if (ep < 2) { P.line(x + 1, gy, x + 3, gy - 16, '#7a5233'); P.line(x + 12, gy, x + 10, gy - 16, '#7a5233'); P.line(x + 2, gy - 4, x + 11, gy - 10, '#7a5233'); P.rect(x + 1, gy - 18, 12, 3, '#a87a4c'); P.tri(x, gy - 26, 14, 6, S.r); }
    else if (ep === 7) { P.rect(x + 5, gy - 22, 4, 22, wall); P.ell(x + 1, gy - 28, 12, 9, '#39c0b4'); P.rect(x + 3, gy - 26, 3, 1, '#fff'); }
    else { P.rect(x + 1, gy - 20, 12, 20, ep > 3 && ep < 6 ? '#a9a59c' : wall); P.rect(x, gy - 24, 14, 4, ep > 3 ? '#8f8b84' : S.r); for (let i = 0; i < 14; i += 4) P.rect(x + i, gy - 26, 2, 2, ep > 3 ? '#8f8b84' : S.r); P.rect(x + 6, gy - 15, 2, 4, drk); door(x + 5); }
    flag(x + 6, ep < 2 || ep > 6 ? gy - 25 : gy - 25);
  } else if (kind === 'markt') { P.rect(x + 1, gy - 8, 1, 8, '#6b4526'); P.rect(x + W - 2, gy - 8, 1, 8, '#6b4526'); P.rect(x + 2, gy - 4, W - 4, 4, '#a87a4c'); for (let i = 0; i < W; i++) P.rect(x + i, gy - 12, 1, 5, (i >> 2) & 1 ? '#f6eeda' : color); for (let i = 3; i < W - 3; i += 3) P.rect(x + i, gy - 6, 2, 2, ['#e2362f', '#f0a324', '#6aa84a'][i % 3]); }
  else if (kind === 'schrein') { P.rect(x + 2, gy - 3, 12, 3, '#a9a59c'); P.rect(x + 4, gy - 5, 8, 2, '#bdb8ac'); P.rect(x + 6, gy - 12, 4, 7, ep > 6 ? '#8fd8d2' : '#cbbfa4'); P.ell(x + 4, gy - 17, 8, 7, color); P.rect(x + 7, gy - 15, 2, 2, '#fff6d8'); P.rect(x + 2, gy - 6, 1, 3, '#ff9a3c'); P.rect(x + 13, gy - 6, 1, 3, '#ff9a3c'); }
  else if (kind === 'hafen') { P.rect(x - 2, gy - 4, 20, 3, '#a87a4c'); for (let i = 0; i < 20; i += 5) P.rect(x - 2 + i, gy - 5, 2, 6, '#6b4526'); P.rect(x + 2, gy - 12, 9, 8, wall); P.tri(x, gy - 17, 13, 6, roof); }
  else if (S.f === 'zelt') {
    if (kind === 'tempel') { for (const d of [2, 10, 18]) P.rect(x + d, gy - 13, 5, 13, '#9b978f'); P.rect(x + 1, gy - 17, 15, 4, '#b3afa6'); P.rect(x + 13, gy - 17, 12, 4, '#a8a49b'); }
    else { P.tri(x, gy - H - 5, W, H + 5, kind === 'zentrum' ? S.r : wall); P.tri(x + W * .32, gy - H * .6, W * .36, H * .6, drk); P.line(x + W / 2 - 3, gy - H - 8, x + W / 2, gy - H - 4, '#6b4526'); P.line(x + W / 2 + 2, gy - H - 8, x + W / 2 - 1, gy - H - 4, '#6b4526'); for (let i = 0; i < 3; i++) P.rect(x + W * .3 + i * 3, gy - H * .5 - 4 + (i & 1), 2, 1, color); if (kind === 'werkstatt') P.rect(x + W, gy - 4, 5, 4, '#9b978f'), P.rect(x + W + 1, gy - 6, 2, 2, '#ff9a3c'); if (kind === 'lager') P.rect(x - 4, gy - 5, 5, 5, '#a87a4c'); }
    if (kind === 'zentrum') flag(x + W / 2, gy - H - 6);
  } else {
    P.rect(x, gy - H, W, H, wall);
    if (S.f === 'flach') { P.rect(x - 1, gy - H - 2, W + 2, 3, S.r); for (let i = 2; i < W; i += 4) P.rect(x + i, gy - H + 1, 1, 1, '#6b4526'); if (big) P.rect(x + 5, gy - H - 9, W - 10, 8, wall), P.rect(x + 4, gy - H - 10, W - 8, 2, color); if (kind === 'tempel') P.rect(x + 9, gy - H - 15, W - 18, 6, wall), P.rect(x + 8, gy - H - 16, W - 16, 2, '#e8b632'); }
    if (S.f === 'saeule') { P.tri(x - 2, gy - H - 6, W + 4, 6, roof); if (big || kind === 'schule') { P.rect(x, gy - H, W, H, '#cbbfa4'); for (let i = 0; i < W; i += 4) P.rect(x + i, gy - H, 2, H, '#fbf5e6'); P.rect(x - 1, gy - 1, W + 2, 2, '#d8ccb2'); } }
    if (S.f === 'fachwerk') { const h = big ? 12 : 9; P.tri(x - 2, gy - H - h, W + 4, h, roof); for (let i = 0; i < W; i += 5) P.rect(x + i, gy - H, 1, H, '#6b4526'); P.rect(x, gy - H, W, 1, '#6b4526'); if (kind === 'tempel') P.rect(x + W / 2 - 4, gy - H - 16, 8, 16, '#bdb8ac'), P.tri(x + W / 2 - 5, gy - H - 25, 10, 9, '#6a4a7a'), P.rect(x + W / 2, gy - H - 28, 1, 4, '#ffd24a'); if (kind === 'zentrum') P.rect(x - 2, gy - H - 8, 7, H + 8, '#a9a59c'), P.rect(x + W - 5, gy - H - 8, 7, H + 8, '#a9a59c'); }
    if (S.f === 'fabrik') { P.tri(x - 1, gy - H - 6, W + 2, 6, S.r); for (let j = 2; j < H; j += 3) for (let i = (j % 2) * 2; i < W; i += 5) P.rect(x + i, gy - H + j, 2, 1, dark(wall, .15)); if (kind === 'werkstatt') P.rect(x + 2, gy - H - 16, 4, 14, '#7a3f33'), P.rect(x + 9, gy - H - 12, 4, 10, '#7a3f33'), P.ell(x - 1, gy - H - 22, 7, 5, '#b9b5b5'); if (kind === 'zentrum') P.rect(x + W / 2 - 4, gy - H - 14, 8, 12, wall), P.rect(x + W / 2 - 2, gy - H - 12, 4, 4, '#fbf5e6'), P.tri(x + W / 2 - 5, gy - H - 20, 10, 6, color); if (kind === 'tempel') P.tri(x + W / 2 - 5, gy - H - 18, 10, 13, S.r); }
    if (S.f === 'block') { P.rect(x - 1, gy - H - 1, W + 2, 2, S.r); if (kind === 'zentrum') P.rect(x + 7, gy - H - 16, W - 14, 16, '#9fc4d0'), P.rect(x + 7, gy - H - 17, W - 14, 2, color), wins(x + 6, gy - H - 13, W - 12, 13); if (kind === 'werkstatt') P.rect(x + 20, gy - H - 9, 5, 9, '#e8e4da'), P.rect(x + 20, gy - H - 7, 5, 2, '#d63a2f'); if (kind === 'tempel') P.ell(x + 6, gy - H - 9, W - 12, 15, '#9fc4d0'); }
    if (S.f === 'kuppel') { P.ell(x - 1, gy - H - W * .3, W + 2, W * .65, '#9fe3dc'); P.rect(x, gy - H + 2, W, H - 2, wall); P.rect(x + 3, gy - H - W * .15, 3, 2, '#fff'); if (big) P.rect(x + W / 2, gy - H - 18, 2, 12, wall), P.rect(x + W / 2 - 2, gy - H - 19, 6, 2, color); P.rect(x, gy - 2, W, 1, '#39c0b4'); }
    if (S.f === 'spitz') { P.tri(x - 1, gy - H - 13, W + 2, 13, roof); if (big) P.rect(x - 1, gy - H - 8, 6, H + 8, wall), P.tri(x - 3, gy - H - 18, 10, 11, S.r), P.rect(x + W - 5, gy - H - 8, 6, H + 8, wall), P.tri(x + W - 7, gy - H - 18, 10, 11, S.r); P.rect(x + W / 2, gy - H - 4, 2, 3, '#ffe28a'); }
    door(x + (W >> 1) - 1); if (ep === 6 && kind === 'haus') wins(x, gy - H + 2, W, H - 5); else if (S.f !== 'saeule' || !big) P.rect(x + 2, gy - H + 3, 2, 2, win), P.rect(x + W - 4, gy - H + 3, 2, 2, win);
    if (kind === 'werkstatt' && ep < 5) P.rect(x + W, gy - 5, 5, 5, '#6f6b68'), P.rect(x + W + 1, gy - 7, 3, 2, '#ff9a3c');
    if (kind === 'lager') P.rect(x + W, gy - 5, 5, 5, '#a87a4c'), P.rect(x + W, gy - 3, 5, 1, '#6b4526');
    if (kind === 'schule') P.rect(x + W / 2 - 4, gy - H + 1, 7, 2, color);
    if (kind === 'zentrum') flag(x + W / 2 + 1, gy - H - (ep === 6 ? 16 : ep === 7 ? 17 : S.f === 'flach' ? 8 : 10));
  }
  // Besonderheiten des Bioms
  const old = ep < 6, home = kind === 'haus' || kind === 'lager' || kind === 'schule';
  if (home && old && B.x === 'iglu') { P.d.fill(null); const w = W + 4; P.ell(x - 2, gy - w * .62, w, w * 1.2, wall); P.rect(0, gy, 48, 4, null); for (let j = 3; j < w * .6; j += 3) for (let i = (j % 2) * 2; i < w; i += 5) if (P.get(x - 2 + i, gy - j)) P.set(x - 2 + i, gy - j, dark(wall, .16)); P.ell(x + W - 6, gy - 7, 8, 13, dark(wall, .1)); P.rect(0, gy, 48, 4, null); P.rect(x + W - 4, gy - 4, 4, 4, drk); P.rect(x + 3, gy - H - 4, 3, 2, color); }
  if (home && old && B.x === 'pilz') { P.d.fill(null); P.rect(x + 3, gy - H, W - 6, H, wall); P.ell(x - 2, gy - H - 8, W + 4, 13, roof); P.rect(x, gy - H + 2, W, 3, null); P.rect(x + 3, gy - H + 1, W - 6, 4, wall); for (let i = 0; i < 5; i++) P.rect(x + 1 + i * W / 5, gy - H - 5 + (i % 2) * 3, 2, 2, '#fbeedd'); door(x + (W >> 1) - 1); P.rect(x + 5, gy - H + 4, 2, 2, '#ffe28a'); }
  if (old && kind !== 'mauer' && kind !== 'markt' && kind !== 'hafen') {
    if (B.x === 'balken') for (let j = gy - 2; j > gy - H; j -= 3) for (let i = 0; i < 48; i++) if (P.get(i, j) === wall) P.set(i, j, dark(wall, .22));
    if (B.x === 'stein') for (let j = 0; j < 52; j++) for (let i = 0; i < 48; i++) if (P.get(i, j) === wall && hash(i >> 1, j >> 1, 7) > .72) P.set(i, j, dark(wall, .15));
    if (B.x === 'glut') for (let j = 0; j < 52; j++) for (let i = 0; i < 48; i++) if (P.get(i, j) === wall && hash(i, j, 8) > .93) P.set(i, j, '#ff8a3a');
    if (B.x === 'lehm') for (let i = x + 1; i < x + W; i += 3) for (let j = gy - 4; j < gy - 2; j++) if (P.get(i, j) === wall) P.set(i, j, '#8a3f2a');
    if (B.x === 'gras' || B.x === 'pfahl') for (let j = 0; j < 52; j++) for (let i = 0; i < 48; i++) if (P.get(i, j) === roof && hash(i, j, 6) > .7) P.set(i, j, lite(roof, .28));
  }
  if (B.x === 'pfahl' && home && old) { P.d = P.d.slice(48 * 4).concat(new Array(48 * 4).fill(null)); for (const i of [1, W >> 1, W - 3]) P.rect(x + i, gy - 4, 2, 4, '#6b4a30'); }
  if (bk[0] === 'e' || bk[0] === 't' && kind !== 'haus') for (let i = 0; i < 48; i++) for (let j = 0; j < 52; j++) if (P.get(i, j)) { P.set(i, j, '#f7fbfb'); if (P.get(i, j + 1) && bk[0] === 'e') P.set(i, j + 1, '#eaf3f6'); break; }
  let Q = P.shade(.18, .2).outline();
  if (prog < 1) { const cut = 52 - Math.max(3, Math.round(40 * prog)); for (let y = 0; y < cut; y++) for (let i = 0; i < 48; i++) Q.d[y * 48 + i] = null; for (let i = x - 2; i < x + W + 2; i += 6) Q.line(i, gy, i, gy - H - 3, '#b98a52'); Q.line(x - 2, gy - H + 2, x + W + 2, gy - H + 2, '#b98a52'); }
  return Q.trim().canvas();
}

// Höhere Stufen: Anbau, Gärten, Goldschmuck und Fahne
function drawBuilding(kind, ep, color, lvl = 1, prog = 1, bk = 'w') {
  const c = drawBase(kind, ep, color, lvl, prog, bk), home = kind === 'haus', a = home ? lvl > 2 : lvl > 1, b = home ? lvl > 3 : lvl > 2, top = home ? lvl > 4 : lvl > 2; if (prog < 1 || !a || STADT[kind] || kind === 'mauer' || kind === 'tor') return c;
  const o = document.createElement('canvas'), pad = 9, up = top ? 9 : 0; o.width = c.width + pad * 2; o.height = c.height + up; const G = o.getContext('2d'), B = BS(bk, ep), gy = o.height, wall = ep === 7 ? '#dfeeee' : ep > 4 ? mix('#b0a89a', B.w, .4) : mix('#a87a4c', B.w, .6), roof = ep === 7 ? '#39c0b4' : mix(B.r, color, .3), R = (x, y, w, h, q) => { G.fillStyle = q; G.fillRect(x, y, w, h); };
  const annex = x => { R(x, gy - 9, 10, 9, '#2a1a22'); R(x + 1, gy - 7, 8, 6, wall); R(x + 1, gy - 7, 1, 6, dark(wall, .15)); R(x - 0, gy - 11, 10, 4, '#2a1a22'); R(x + 1, gy - 10, 8, 2, roof); R(x + 4, gy - 5, 2, 2, ep > 4 ? '#ffe28a' : '#5a3b34'); };
  annex(o.width - 11); if (b) { if (home) { for (let i = 0; i < 9; i += 2) R(i, gy - 4, 1, 4, '#8a6a48'); R(0, gy - 3, 9, 1, '#a87a4c'); R(2, gy - 6, 2, 2, '#e2362f'); R(5, gy - 7, 2, 2, '#ffd24a'); R(3, gy - 4, 1, 2, '#5a9a3a'); R(6, gy - 5, 1, 3, '#5a9a3a'); } else annex(1); }
  G.drawImage(c, pad, up); if (top) { const x = o.width >> 1, px = G.getImageData(x, 0, 1, o.height).data; let y = 0; while (y < o.height - 1 && px[y * 4 + 3] < 9) y++; y = Math.max(0, y - 9); R(x, y, 1, 12, '#2a1a22'); R(x + 1, y, 7, 5, '#2a1a22'); R(x + 1, y + 1, 6, 3, '#ffd24a'); R(x - 1, y, 3, 1, '#ffd24a'); R(pad + 3, gy - 1, c.width - 6, 1, '#ffd24a'); } return o;
}
