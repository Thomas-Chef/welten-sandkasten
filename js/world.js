// Weltzustand, Gelände und Weltgenerator
const DEEP = .30, SEA = .38, SHORE = .42, BEACH = .45, ROCK = .80, PEAK = .90, YEAR = 24, DAY = 48;
const OV = { none: 0, path: 1, road: 2, farm: 3, lava: 4, ice: 5, ash: 6 };
const CH = 16; // Felder pro Kartenkachel
let W = null;
const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
const ri = n => Math.floor(Math.random() * n), pick = a => a[ri(a.length)], clamp = (v, a, b) => v < a ? a : v > b ? b : v;

const RULES = { hunger: ['Hunger', 1], age: ['Altern', 1], birth: ['Nachwuchs', 1], war: ['Kriege', 1], tech: ['Fortschritt durch die Zeitalter', 1], day: ['Tag und Nacht', 1], weather: ['Zufälliges Wetter', 1], disaster: ['Naturkatastrophen', 0], migrate: ['Neue Tiere wandern zu', 1], spread: ['Feuer breitet sich aus', 1], hunt: ['Raubtiere jagen', 1], wk: ['Weltkriege brechen von selbst aus', 1], rail: ['Orte bauen Eisenbahnen', 1] };

// Härte je Spielmodus; die Oberfläche dazu steht in modus.js
const MODF = { leicht: { hung: .6, birth: 1.3, dis: 1, raid: 1 }, mittel: { hung: 1, birth: 1, dis: 1, raid: 1 }, profi: { hung: 1.3, birth: .9, dis: 1.6, raid: 1.8 } }, modF = () => MODF[W.mode] || MODF.mittel;
const MODR = { leicht: { war: 0, disaster: 0, bandits: 0, revolt: 0, wk: 0 }, mittel: { war: 1, disaster: 0, bandits: 1, revolt: 1, wk: 1 }, profi: { war: 1, disaster: 1, bandits: 1, revolt: 1, wk: 1, hunger: 1, age: 1 } };
const kampAn = () => !!(W.kamp && !W.kamp.end), duN = () => W.faiths.find(f => f.du)?.n || 0, godMax = () => kampAn() ? Math.min(300, 100 + duN() * 4) : Math.min(400, 120 + civCount * 1.5);
const modeRules = () => { Object.assign(W.rules, MODR[W.mode]); if (W.ww) W.rules.war = 1; };
function newWorld(w, h, o = {}) {
  const n = w * h;
  W = { w, h, n, name: 'Neue Welt', seed: 1, ep: 1, t: 8, H: new Float32Array(n).fill(.2), bio: new Uint8Array(n), pl: new Uint8Array(n), over: new Uint8Array(n), veg: new Uint8Array(n).fill(150), snow: new Uint8Array(n), fire: new Uint8Array(n), own: new Uint16Array(n), bAt: new Int32Array(n), wet: new Uint8Array(n), ext: new Uint8Array(n), areas: [], lines: [], trains: [], fronts: [], ww: 0, wk: null,
    cr: [], byId: new Map(), blds: new Map(), towns: [], realms: [], faiths: [], items: [], cells: [], nid: 1, log: [], rules: Object.fromEntries(Object.entries(RULES).map(([k, v]) => [k, v[1]])), cap: 800, stats: { born: 0, died: 0, wars: 0 }, hist: [], fires: new Set(), fx: [], jobs: [], ctl: 0, mode: 'mittel', mana: null, qi: {}, qz: {}, kamp: null, ...o };
  return W;
}
const idx = (x, y) => (y | 0) * W.w + (x | 0), inb = (x, y) => x >= 0 && y >= 0 && x < W.w && y < W.h;
let tideLv = 0; const setTide = v => { tideLv = v; }, SEAS = 120, TIDE = 96; // Sekunden für vier Jahreszeiten, Ebbe und Flut
const isWater = i => W.H[i] < SHORE + Math.min(0, tideLv) && W.over[i] !== OV.ice;
const isLand = i => W.H[i] >= SHORE, buildable = i => W.H[i] >= SHORE + .005 && W.H[i] < ROCK + .04 && W.over[i] !== OV.lava && !W.fire[i] && !W.ext[i];
// Oberfläche eines Feldes: 0-11 Biome, dann Sonderflächen
const K = { deep: 12, sea: 13, shallow: 14, beach: 15, rock: 16, peak: 17, lava: 18, ice: 19, path: 20, road: 21, farm: 22, ash: 23, watt: 24 };
function kindAt(i) {
  const o = W.over[i], h = W.H[i];
  if (o === OV.lava) return K.lava; if (o === OV.ice) return K.ice;
  if (h < DEEP) return K.deep; if (h < SEA) return K.sea; if (h < SHORE + tideLv && (tideLv <= 0 || h < SHORE || !o && !W.bAt[i] && !W.ext[i] && W.bio[i] !== BI.e)) return K.shallow; if (h < SHORE) return K.watt;
  if (o === OV.path) return K.path; if (o === OV.road) return K.road; if (o === OV.farm) return K.farm; if (o === OV.ash) return K.ash;
  if (h > PEAK) return K.peak; if (h > ROCK) return K.rock;
  if (h < BEACH && W.bio[i] !== BI.e && W.bio[i] !== BI.m && W.bio[i] !== BI.v) return K.beach;
  return W.bio[i] < 12 ? W.bio[i] : W.bio[i] + 20; // neue Biome liegen hinter den Sonderflächen
}
function dirty(i) { if (typeof markChunk !== 'function') return; const x = i % W.w, y = (i / W.w) | 0; markChunk(x, y); const b = W.bAt[i] && W.blds.get(W.bAt[i]); if (b && STADT[b.kind]) for (const [a, c] of [[-5, 0], [5, 0], [-5, -7], [0, -7], [5, -7]]) if (inb(x + a, y + c)) markChunk(x + a, y + c); }
function disc(cx, cy, r, f) {
  const x0 = Math.max(0, Math.floor(cx - r)), x1 = Math.min(W.w - 1, Math.ceil(cx + r)), y0 = Math.max(0, Math.floor(cy - r)), y1 = Math.min(W.h - 1, Math.ceil(cy + r));
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const d = Math.hypot(x + .5 - cx, y + .5 - cy); if (d <= r) f(y * W.w + x, x, y, d / (r || 1)); }
}
function setH(i, v) { W.H[i] = clamp(v, 0, 1); if (W.H[i] < SHORE) { if (W.over[i] !== OV.lava) W.over[i] = 0; else if (W.H[i] < SEA) W.over[i] = 0; if (W.pl[i] && !PLANTS[W.pl[i]].water) W.pl[i] = 0; if (W.bAt[i]) { const b = W.blds.get(W.bAt[i]); if (b && b.kind !== 'hafen') razeBuilding(b); } } dirty(i); }
function setPlant(i, p) { if (p && (W.bAt[i] || W.ext[i])) return; if (p) { const P = PLANTS[p], wa = isWater(i); if (wa && !P.water) return; if (!wa && (P.kind === 'riff' || P.n === 'Seetang')) return; if (W.over[i] === OV.lava) return; if (W.over[i]) W.over[i] = 0; } if (W.pl[i] !== p) { W.pl[i] = p; dirty(i); } }
function setBio(i, b) { if (W.bio[i] === b) return; W.bio[i] = b; W.snow[i] = 0; if (W.over[i] === OV.ash) W.over[i] = 0; dirty(i); }

/* ---------- Generator ---------- */
function noiseFn(seed) {
  const sm = t => t * t * (3 - 2 * t);
  const v = (x, y, s) => { const a = Math.floor(x), b = Math.floor(y), u = sm(x - a), w = sm(y - b); return (hash(a, b, s) * (1 - u) + hash(a + 1, b, s) * u) * (1 - w) + (hash(a, b + 1, s) * (1 - u) + hash(a + 1, b + 1, s) * u) * w; };
  return (x, y, f, k = 0, oct = 4) => { let r = 0, a = .5, t = 0; for (let i = 0; i < oct; i++) { r += v(x * f + 37.7 * i, y * f + 11.3 * i, seed + k * 101 + i) * a; t += a; a *= .5; f *= 2; } return r / t; };
}
const SHAPES = { kontinent: 'Kontinent', zufall: 'Zufallskontinente', zwei: 'Zwei Kontinente', inseln: 'Inselwelt', riese: 'Ein Riesenland', binnen: 'Binnenmeer', ring: 'Ringinsel', fluesse: 'Flussland', atlantis: 'Atlantis', herz: 'Herzinsel', leer: 'Leeres Meer' };
const ERDE = { pangaea: 'Pangäa', gondwana: 'Laurasia und Gondwana', ...GEO_N };
// o: w,h,seed,shape,sea 0..1,temp -.5...5,hum -.5...5,biomes [bool x12]
function genTerrain(o) {
  if (isMask(o.shape)) return genMask(o); const { w, h, seed } = o, n = w * h, N = noiseFn(seed * 7919 | 0), H = new Float32Array(n), bio = new Uint8Array(n), al = BIOMES.map((b, i) => i).filter(i => o.biomes[i]);
  const normal = al.filter(i => i !== BI.b && i !== BI.v && i !== BI.p), f = 5 / Math.min(w, h);
  if (o.shape === 'leer') { H.fill(.24); const b = al.length ? al[0] : 0; bio.fill(b); return { H, bio }; }
  // Zufallskontinente: jedes Mal andere Anzahl, Lage und Form
  const R = i => hash(i, 17, seed), bl = []; if (o.shape === 'zufall') { const k = 2 + Math.floor(R(1) * 5); for (let i = 0; i < k; i++) { const m = 2 + Math.floor(R(i * 9 + 2) * 3), X = -.75 + R(i * 9 + 3) * 1.5, Y = -.7 + R(i * 9 + 4) * 1.4; for (let j = 0; j < m; j++) bl.push([X + (R(i * 40 + j * 5 + 90) - .5) * .7, Y + (R(i * 40 + j * 5 + 91) - .5) * .7, .16 + R(i * 40 + j * 5 + 92) * .3, .16 + R(i * 40 + j * 5 + 93) * .3]); } }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const u = (x / w - .5) * 2, v = (y / h - .5) * 2, wob = (N(x, y, f * .8, 5) - .5) * .7, d = Math.sqrt(u * u * .95 + v * v * .95) + wob; let e = N(x, y, f, 0, 5);
    if (o.shape === 'kontinent') e = e * .95 + .22 - d * d * .42; else if (o.shape === 'inseln') e = N(x, y, f * 1.9, 0, 5) * 1.35 - .17 - Math.max(0, d - .8) * .5; else if (o.shape === 'zufall') { let m = 0; for (const [a, b, c, q] of bl) m = Math.max(m, 1 - Math.hypot((u + wob * .35 - a) / c, (v + wob * .35 - b) / q) * .62); e = e * .5 + m * .5 - Math.max(0, Math.max(Math.abs(u), Math.abs(v)) - .88) * 3; } else if (o.shape === 'zwei') { const m = Math.min(Math.hypot((u + .54) / .4, v / .85), Math.hypot((u - .54) / .4, v / .85)) + wob * .7; e = e * .45 + .6 - m * .55; } else if (o.shape === 'riese') e = e * .6 + .36 - Math.max(0, d - .72) * 1.1;
    else if (o.shape === 'binnen') e = e * .7 + .02 + Math.min(d, 1) * .42; else if (o.shape === 'ring') e = e * .55 + .4 - Math.abs(d - .6) * .95; else if (o.shape === 'fluesse') { const r = Math.abs(N(x, y, f * .8, 9, 3) - .5); e = Math.min(e * .55 + .32, .3 + r * 4.2) - Math.max(0, d - .95) * .8; }
    H[y * w + x] = clamp(e, 0, 1);
  }
  const grob = al.length > 12 ? .5 : 1; // mehr Biome, dafür größere Flächen
  // Meeresanteil über Quantil einstellen, dann Höhen spreizen
  const so = Float32Array.from(H).sort(), q = so[Math.min(n - 1, Math.floor(n * clamp(o.sea, .02, .95)))], top = so[n - 1];
  for (let i = 0; i < n; i++) { const e = H[i]; H[i] = e < q ? SHORE * Math.pow(Math.max(0, e / q), 1.8) * .98 + .005 : SHORE + .002 + Math.pow((e - q) / (top - q + 1e-6), 1.35) * .56; }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, lat = Math.abs(y / h - .5) * 2, hh = H[i];
    const te = clamp(1.02 - lat * .95 + (N(x, y, f * 1.3 * grob, 2, 3) - .5) * .75 - Math.max(0, hh - .6) * .7 + o.temp, 0, 1), mo = clamp((N(x, y, f * 1.5 * grob, 3, 3) - .5) * 2.4 + .5 + o.hum, 0, 1);
    let b = -1, best = 9; for (const k of (normal.length ? normal : al)) { const B = BIOMES[k], d = (te - B.t) ** 2 * 1.5 + (mo - B.m) ** 2; if (d < best) best = d, b = k; }
    if (o.biomes[BI.p] && N(x, y, f * 1.7, 6, 3) > .73 && hh < .7) b = BI.p;
    if (o.biomes[BI.b] && hh > .7 + (N(x, y, f * 4, 8, 2) - .5) * .12) b = BI.b;
    if (o.biomes[BI.v] && N(x, y, f * 1.2, 7, 3) > .74 && hh > .44) { b = BI.v; }
    bio[i] = Math.max(0, b);
  }
  return { H, bio };
}
function autoPlant(i, mult = 1) {
  const x = i % W.w, y = (i / W.w) | 0; if (W.pl[i] || W.bAt[i] || W.over[i] || W.ext[i]) return;
  if (isWater(i)) { if (W.H[i] > SEA && Math.random() < .05 * mult) { const b = BIOMES[W.bio[i]].k; setPlant(i, b === 'm' ? PI[pick(['Schilf', 'Mangrove'])] : b === 'd' || b === 's' || b === 'u' ? PI[pick(['Koralle', 'Koralle', 'Seetang'])] : PI.Seetang); } return; }
  const h = W.H[i]; if (h > PEAK) return; const B = BIOMES[W.bio[i]], gl = hash(x >> 2, y >> 2, W.seed) * .9 + .55;
  if (h > ROCK) { if (Math.random() < .12 * mult) setPlant(i, PI[pick(['Findling', 'Kohleader', 'Eisenader', 'Kupferader', 'Goldader'])]); return; }
  if (h < BEACH) { if (Math.random() < .035 * mult && B.t > .5) setPlant(i, PI.Kokospalme); return; }
  if (Math.random() < B.den * gl * mult) setPlant(i, PI[pick(B.pl)]);
}
const EPOCH_BAN = { 0: ['Apfelbaum', 'Kirschbaum', 'Tulpe', 'Weizen', 'Mais'] };
function createWorld(o) {
  const g = genTerrain(o);
  newWorld(o.w, o.h, { name: o.name, seed: o.seed, ep: o.ep, ww: o.ww || 0, cfg: o, mode: MODR[o.mode] ? o.mode : 'mittel' }); if (o.mode) modeRules(); if (W.mode === 'profi') W.mana = 120; syncWW(); W.H = g.H; W.bio = g.bio;
  for (let i = 0; i < W.n; i++) { autoPlant(i); const k = BIOMES[W.bio[i]].k; if (k === 'e' && isWater(i) && W.H[i] > SEA + .01) W.over[i] = OV.ice; if (k === 'v' && W.H[i] > .72 && hash(i, 3) > .8) W.over[i] = OV.lava, W.pl[i] = 0; W.veg[i] = 90 + ri(130); }
  if (o.ep === 0) for (let i = 0; i < W.n; i++) if (W.pl[i] && EPOCH_BAN[0].includes(PLANTS[W.pl[i]].n)) W.pl[i] = PI[pick(['Baumfarn', 'Farn'])];
  // Tiere: passende Arten je Lebensraum
  const want = Math.round(o.animals), land = [], sea = []; for (let i = 0; i < W.n; i++) (isWater(i) ? sea : land).push(i);
  const pool = SPECIES.filter(s => !s.civ && !s.veh && s.ep.includes(o.ep)); let made = 0, guard = 0;
  // erst jede passende Art mindestens einmal versuchen, dann auffüllen
  const order = pool.slice().sort(() => Math.random() - .5);
  while (made < want && guard++ < want * 8) { const s = guard <= order.length ? order[guard - 1] : pick(pool); const i = findHabitat(s, land, sea); if (i < 0) continue; const m = s.diet === 'c' && s.size > 3 ? 1 : 1 + ri(s.herd ? 5 : s.size < 4 ? 3 : 2); for (let k = 0; k < m && made < want; k++) { const c = spawn(s.name, i % W.w + rnd(-1.5, 2), (i / W.w | 0) + rnd(-1.5, 2)); if (c) c.age = rnd(.2, .7) * s.life, made++; } }
  // Völker
  const spots = [], civs = o.civs.length ? o.civs : []; let tries = 0;
  while (spots.length < o.towns && civs.length && tries++ < 4000 && land.length) {
    const i = pick(land), x = i % W.w, y = (i / W.w) | 0; if (!buildable(i) || W.H[i] < BEACH || W.H[i] > .72 || x < 6 || y < 6 || x > W.w - 7 || y > W.h - 7) continue;
    const s = SP.get(civs[spots.length % civs.length]); if (tries < 2500 && !s.hab.includes(BIOMES[W.bio[i]].k) && s.name !== 'Mensch') continue; if (['e', 'v'].includes(BIOMES[W.bio[i]].k) && tries < 2500 && Math.random() < .8) continue;
    let ok = 0; disc(x, y, 5, j => { if (buildable(j)) ok++; }); if (ok < 50 || spots.some(p => Math.hypot(p[0] - x, p[1] - y) < Math.min(26, W.w / (1.4 * Math.sqrt(o.towns))) * (tries > 2000 ? .5 : 1))) continue;
    spots.push([x, y]); const t = foundTown(s.name, x, y, []); for (let k = 0; k < 7; k++) { const c = spawn(s.name, x + rnd(-2, 3), y + rnd(-1, 3)); if (c) { c.age = rnd(16, 30); c.sid = t.id; } }
  }
  if (spots.length) W.focus = spots[0]; else { let bd = 1e9; W.focus = [W.w / 2, W.h / 2]; for (const i of land) { const x = i % W.w, y = (i / W.w) | 0, d = Math.hypot(x - W.w / 2, y - W.h / 2); if (d < bd && buildable(i)) bd = d, W.focus = [x, y]; } }
  placeLairs(o.lairs ?? 5);
  logEv(`${o.name} ist entstanden. Zeitalter: ${eraName()}.`); if (W.ww) startWW(W.ww); return W;
}
function habFits(s, i) {
  if (isWater(i)) return s.swim && (s.hab.includes('o') ? true : W.H[i] > DEEP) && !(s.hab.includes('o') && !s.hab.includes('f') && W.H[i] > SEA);
  if (!s.land || W.H[i] > PEAK || W.over[i] === OV.lava) return false; return s.hab.includes('a') || s.hab.includes(BIOMES[W.bio[i]].k);
}
function findHabitat(s, land, sea) { const L = s.land && (!s.swim || Math.random() < .6) ? land : sea; if (!L.length) return -1; for (let k = 0; k < 60; k++) { const i = pick(L); if (habFits(s, i)) return i; } return -1; }

/* ---------- Speichern und Laden ---------- */
const b64 = a => { const u = new Uint8Array(a.buffer, a.byteOffset, a.byteLength), out = []; // Lauflängen: Wert, Anzahl
  for (let i = 0; i < u.length;) { let n = 1; while (n < 255 && i + n < u.length && u[i + n] === u[i]) n++; out.push(u[i], n); i += n; }
  const src = out.length < u.length ? out : u; let s = src === out ? 'r' : 'p', b = ''; for (let i = 0; i < src.length; i += 8190) b += String.fromCharCode.apply(null, src.slice(i, i + 8190)); return s + btoa(b); };
const unb64 = (s, T, n) => { const b = atob(s.slice(1)), u = new Uint8Array(n * T.BYTES_PER_ELEMENT); if (s[0] === 'p') for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); else for (let i = 0, p = 0; i < b.length; i += 2) { const v = b.charCodeAt(i), c = b.charCodeAt(i + 1); u.fill(v, p, p += c); } return new T(u.buffer); };
function saveWorld() {
  const h8 = new Uint8Array(W.n); for (let i = 0; i < W.n; i++) h8[i] = Math.round(W.H[i] * 255);
  return { v: 1, w: W.w, h: W.h, name: W.name, seed: W.seed, ep: W.ep, t: W.t, nid: W.nid, rules: W.rules, cap: W.cap, stats: W.stats, hist: W.hist.slice(-120), log: W.log.slice(0, 80), cfg: W.cfg, A: { H: b64(h8), bio: b64(W.bio), pl: b64(W.pl), over: b64(W.over), veg: b64(W.veg), snow: b64(W.snow), own: b64(W.own), ext: b64(W.ext) }, areas: W.areas, lines: W.lines, trains: W.trains, fronts: W.fronts, ww: W.ww, wk: W.wk, mode: W.mode, mana: W.mana, qi: W.qi, qz: W.qz, kamp: W.kamp, firms: W.firms, fund: W.fund, kk: W.kk, strahl: W.strahl, seaT: W.seaT, dayO: W.dayO,
    cr: W.cr.filter(c => !c.dead).map(c => { const o = { ...c, x: +c.x.toFixed(2), y: +c.y.toFixed(2), hp: Math.round(c.hp), hun: Math.round(c.hun), age: +c.age.toFixed(1) }; for (const k of ['S', 'tx', 'ty', 'tgt', 'job', 'ph', 'dead', 'carry', 'jt', 'atk', 'sy', 'wgg', 'leer']) delete o[k]; return o; }),
    blds: [...W.blds.values()], towns: W.towns.map(({ mem, veh, ...t }) => t), realms: W.realms, faiths: W.faiths, items: W.items, cells: W.cells, custom: CUSTOM };
}
function loadWorld(s) {
  addCustom(s.custom); const n = s.w * s.h; newWorld(s.w, s.h, { name: s.name, seed: s.seed, ep: s.ep, t: s.t, nid: s.nid, cap: s.cap, stats: s.stats, hist: s.hist || [], log: s.log || [], cfg: s.cfg }); Object.assign(W.rules, s.rules);
  const h8 = unb64(s.A.H, Uint8Array, n); for (let i = 0; i < n; i++) W.H[i] = h8[i] / 255;
  for (const k of ['bio', 'pl', 'over', 'veg', 'snow']) W[k] = unb64(s.A[k], Uint8Array, n); W.own = unb64(s.A.own, Uint16Array, n); if (s.A.ext) W.ext = unb64(s.A.ext, Uint8Array, n); W.areas = s.areas || []; W.lines = s.lines || []; W.trains = s.trains || []; W.fronts = s.fronts || []; W.ww = s.ww || 0; W.wk = s.wk || null; W.mode = MODR[s.mode] ? s.mode : 'mittel'; W.mana = s.mana ?? (W.mode === 'profi' ? 120 : null); W.qi = s.qi || {}; W.qz = s.qz || {}; W.kamp = s.kamp || null; W.firms = s.firms || []; W.fund = s.fund || []; W.kk = s.kk || null; W.strahl = s.strahl || []; W.seaT = s.seaT || 0; W.dayO = s.dayO || 0; tideLv = 0; syncWW();
  for (const b of s.blds) { W.blds.set(b.id, b); W.bAt[idx(b.x, b.y)] = b.id; } W.towns = s.towns; for (const t of W.towns) t.veh = []; W.items = s.items; W.realms = s.realms || []; W.faiths = s.faiths || []; W.cells = s.cells || [];
  for (const c of s.cr) if (SP.has(c.sp)) { W.cr.push(c); W.byId.set(c.id, c); restat(c); }
  for (const t of W.towns) t.mem = W.cr.filter(c => c.sid === t.id); slowT = 0; recount(); regrid(); return W;
}
// Eigene Inhalte aus den Editoren
const CUSTOM = { species: [], traits: [], items: [], powers: [] };
function upsert(list, o, key) { const i = list.findIndex(x => x[key] === o[key]); if (i < 0) list.push(o); else list[i] = o; }
function addCustom(c) {
  if (!c) return;
  for (const s of c.species || []) { const o = makeSpecies({ ...s, fly: s.fly, flags: s.flags || [] }); o.custom = 1; upsert(CUSTOM.species, o, 'name'); upsert(SPECIES, o, 'name'); SP.set(o.name, o); }
  for (const [k, L] of [['traits', TRAITS], ['items', ITEMS], ['powers', POWERS]]) for (const s of c[k] || []) { s.custom = 1; upsert(CUSTOM[k], s, 'n'); upsert(L, s, 'n'); }
}
function dropCustom(k, name) { const key = k === 'species' ? 'name' : 'n', L = { species: SPECIES, traits: TRAITS, items: ITEMS, powers: POWERS }[k]; for (const A of [CUSTOM[k], L]) { const i = A.findIndex(x => x[key] === name && x.custom); if (i >= 0) A.splice(i, 1); } }
