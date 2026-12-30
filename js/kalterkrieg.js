// Kalter Krieg: zwei Blöcke, Wettrüsten, Krisen und Wettlauf ins All. Dazu Atomwaffen mit Pilz, Druckwelle und Strahlung
WW[3] = { n: 'Kalter Krieg', d: 'Zwei Blöcke rüsten auf: Raketen, Spione, Mauern und der Wettlauf ins All.', gap: 8, L: 8, pause: [14, 26], sturm: 13, art: 4, luft: [60, 90] };
ERAS.splice(ERAS.findIndex(e => e.ep === 6), 0, { ep: 6, ww: 3, n: WW[3].n, d: WW[3].d });
const KBL = { 1: 'Westblock', 2: 'Ostblock' };
LAGER.kalt = KBL;
const kaltOf = r => !r || !W.kk ? 0 : W.land ? LC(r.lnd)?.bl || 0 : W.kk.bl[r.id] || 0;
RULES.atomkrieg = ['Krisen können zum Atomkrieg führen', 0];

/* ---------- Fahrzeuge dieser Zeit ---------- */
for (const l of `Raketenkreuzer|dampfer|9|#7a8690|67|w|900|95|10|2.2|kampf
Atom-U-Boot|uboot|8|#2f3a44|67|w|620|110|9|2.1|kampf
Flugzeugträger|dampfer|10|#7a8690|67|w|1500|80|12|1.7|kampf
Raketenlaster|laster|7|#5f6f44|6|l|320|130|13|1.6|kampf
Düsenjäger|jet|7|#b8c0c4|6|a|280|60|7|5.4|kampf
Fernbomber|jet|10|#8a9298|6|a|520|120|2|3.4|kampf`.split('\n')) { const [name, body, size, c1, ep, at, hp, dmg, range, speed, job] = l.split('|'), o = makeSpecies({ name, plan: 'veh', body, size: +size, c1, c2: '#3a3440', feat: '', diet: 'x', hab: at === 'w' ? 'fo' : at === 'a' ? 'a' : 'wlndsutembvp', ep: [...ep].map(Number), hp: +hp, dmg: +dmg, speed: +speed, life: 999, fly: at === 'a', flags: ['immortal', 'immune', 'sterile'] }); Object.assign(o, { veh: 1, at, vr: +range, job, war: true }); if (at === 'w') o.land = false; SPECIES.push(o); SP.set(name, o); }

/* ---------- Die Welt von 1962 ---------- */
HIST.kalt = { L: `SU|Sowjetunion|Moskau|37.62|55.75|221|643 804 112 440 428 233 498 268 051 031 398 860 795 417 762
BRD|Bundesrepublik Deutschland|Bonn|7.1|50.73|57|276
DDR|DDR|Ost-Berlin|13.41|52.52|17|
CS|Tschechoslowakei|Prag|14.42|50.09|13.8|203 703
YU|Jugoslawien|Belgrad|20.46|44.8|18.8|705 191 070 688 499 807
NV|Nordvietnam|Hanoi|105.85|21.03|17|
SV|Südvietnam|Saigon|106.7|10.78|15|704
YN|Nordjemen|Sanaa|44.2|15.35|5|887
UK|Vereinigtes Königreich|London|-0.13|51.5|53|826 404 454 894 716 072 426 748 470 270 328 044 052 784 634 048 096 702 242 090 480 690 462 296 798 308 212 662 670 659 028 084 548
FR|Frankreich|Paris|2.35|48.85|47|250 262 174
PT|Portugal|Lissabon|-9.14|38.72|9|620 024 508 624 132 678 626
ES|Spanien|Madrid|-3.7|40.42|31|724 226 732
NL|Niederlande|Amsterdam|4.9|52.37|11.8|528 740
US|Vereinigte Staaten|Washington|-77.04|38.9|187|840 583 584 585
AU|Australien|Canberra|149.13|-35.28|10.7|036 598 520
ZA|Südafrika|Pretoria|28.19|-25.75|18|710 516
ET|Äthiopien|Addis Abeba|38.75|9.03|23|231 232
PK|Pakistan|Rawalpindi|73.05|33.6|96|586 050`,
  P: [['DDR', '276', 10.9, 54.7, 10.95, 53.95, 10.6, 53.4, 11.5, 53.05, 10.95, 52.85, 11, 52.1, 10.6, 51.7, 9.95, 51.4, 10.1, 50.55, 10.7, 50.3, 11.5, 50.45, 12.1, 50.3, 12.6, 50.1, 15.3, 50.6, 15.3, 54.9], ['NV', '704', 101.8, 17, 109.5, 17, 109.5, 23.8, 101.8, 23.8], ['UK', '887', 45.3, 17.4, 53.2, 19, 53.2, 14, 45, 12.5, 43.4, 12.6, 44.3, 13.4, 45.3, 14]] };
const KLAND = { 1: 'US UK FR BRD NL PT 380 056 442 208 352 578 300 792 124 392 410 SV AU 554 158 PK 364 764 608'.split(' '), 2: 'SU DDR CS 616 348 642 100 008 156 408 NV 192 496'.split(' ') };
Object.assign(FARB, { BRD: '#e8b632', DDR: '#8a5a9a', CS: '#6a8ad0' });
// Jahr, Text, Wirkung auf die Spannung, Land, Sonderfall
const KJAHR = [[1962.8, 'Kubakrise: Sowjetische Raketen auf Kuba, amerikanische Kriegsschiffe davor. Die Welt hält den Atem an', 60, '192', 'krise'], [1963.6, 'Washington, Moskau und London verbieten Atomtests in der Luft', -25, 'SU'], [1964.8, 'China zündet seine erste Atombombe', 12, '156'], [1968.65, 'Truppen des Warschauer Pakts beenden den Prager Frühling', 18, 'CS'], [1969.55, 'Zwei Amerikaner betreten als erste Menschen den Mond', 0, 'US', 'mond'], [1972.4, 'Das SALT-Abkommen begrenzt die Zahl der Raketen', -22, 'SU'], [1975.5, 'Sojus und Apollo koppeln im All aneinander', -10, 'US'], [1976.5, 'Vietnam wird wiedervereinigt', 0, 'NV', 'vn'], [1979.98, 'Sowjetische Truppen marschieren in Afghanistan ein', 25, '004'], [1983.73, 'Fehlalarm in Moskau: Der Offizier Stanislaw Petrow glaubt dem Computer nicht und verhindert einen Atomkrieg', 25, 'SU'], [1987.93, 'Der INF-Vertrag verbietet eine ganze Gruppe von Atomraketen', -35, 'US'], [1989.86, 'Die Berliner Mauer fällt', -30, 'DDR', 'mauer'], [1990.76, 'Deutschland ist wiedervereinigt', -15, 'BRD', 'de'], [1991.98, 'Die Sowjetunion löst sich auf', -30, 'SU', 'ende']];
// Im Kalten Krieg vergeht ein Jahr in 20 Sekunden
function kaltLand() { W.rules.war = 0; W.rules.tech = 1; for (const b of [1, 2]) for (const k of KLAND[b]) { const c = LC(ISO(k)); if (c) c.bl = b; } Object.assign(BLOC, KBL); W.kk = null; kaltStart(); }
function kaltStill(a, b) { const c = LC(ISO(a)), n = ISO(b); if (!c?.f || !n) return; c.fall = n; for (let i = 0; i < W.n; i++) if (W.lo[i] === c.i) W.lo[i] = n; for (const t of W.towns) if (t.lnd === c.i) landReich(n, t); terrDirtyLand(); }

/* ---------- Ablauf ---------- */
function kaltStart() { if (W.kk) return; if (W.wk) endWW(1); W.ww = 3; syncWW(); W.kk = { t0: W.t, bl: {}, sp: 35, eT: 18, raum: { 1: 0, 2: 0 }, krise: 0, hs: {}, j: 0, da: 0 }; logEv(`Der Kalte Krieg beginnt: ${KBL[1]} gegen ${KBL[2]}. Beide Seiten rüsten auf.`, undefined, undefined, 1); }
function kaltEnde(still) { if (!W.kk) return; W.kk = null; W.wkEnd = W.t; if (W.ww === 3) W.ww = 0; if (W.land) for (const c of W.land.c) c.bl = 0; for (const a of W.realms) for (const b of W.realms) if (a.id < b.id && (a.rel[b.id] ?? 0) > -50 && (a.rel[b.id] ?? 0) < 0) setRel(a, b, 10); if (!still) logEv('Der Kalte Krieg ist vorbei. Grenzen öffnen sich, Menschen feiern auf der Mauer.', undefined, undefined, 1); }
{ const sw0 = startWW, se0 = setEpoch, dw0 = declareWar, ke0 = kriegsende, uk0 = updKrieg;
  startWW = function (n, a) { return n === 3 ? kaltStart() : (W.kk && kaltEnde(1), sw0(n, a)); };
  setEpoch = function (ep, soft, ww = 0) { if (W.kk && ww !== 3) kaltEnde(1); return se0(ep, soft, ww); };
  declareWar = function (a, b, c) { const K = W.kk; if (K && !W.land && a && b && kaltOf(a) && kaltOf(b) && kaltOf(a) !== kaltOf(b) && !K.ok) { K.sp = Math.min(100, K.sp + 8); return; } if (K && a && b) K.hs[[a.id, b.id].sort((x, y) => x - y)] = 1; return dw0(a, b, c); };
  kriegsende = function (t) { const n = W.wk.n, l = W.land, tech = W.rules.tech; ke0(t); if (n === 2 && tech && !l && W.ep === 6 && W.realms.length > 1) startWW(3); };
  updKrieg = function () { uk0(); updKalt(); updStrahlung(); }; }
for (const k of ['warr', 'siege']) { const f = POL[k]; POL[k] = (r, t) => { if (W.kk) W.kk.ok = 1; try { return f(r, t); } finally { if (W.kk) W.kk.ok = 0; } }; }
function kaltBloecke() { // ohne echte Länder: Reiche teilen sich nach der Lage auf
  const K = W.kk, R = W.realms.filter(r => town(r.cap)); if (R.length < 2) return false; if (!K.da) { R.sort((a, b) => town(a.cap).x - town(b.cap).x); R.forEach((r, i) => { K.bl[r.id] = i < R.length / 2 ? 1 : 2; }); K.da = 1; const N = b => R.filter(r => K.bl[r.id] === b).map(r => r.name).slice(0, 3).join(', '); logEv(`Die Welt teilt sich: ${KBL[1]} (${N(1)}) und ${KBL[2]} (${N(2)}).`, undefined, undefined, 1); }
  for (const r of R) if (!K.bl[r.id]) { const c = town(r.cap), o = R.filter(o => K.bl[o.id]).sort((a, b) => byDist(c.x, c.y)(town(a.cap), town(b.cap)))[0]; K.bl[r.id] = o ? K.bl[o.id] : 1; }
  if (!R.some(r => K.bl[r.id] === 1) || !R.some(r => K.bl[r.id] === 2)) { kaltEnde(); return false; }
  for (const a of R) for (const b of R) if (a.id < b.id) { const v = a.rel[b.id] ?? 0; if (K.bl[a.id] === K.bl[b.id]) { if (v > -50 && v < 60) setRel(a, b, 65, 1); } else { if (a.ally.includes(b.id)) a.ally = a.ally.filter(x => x !== b.id), b.ally = b.ally.filter(x => x !== a.id); if (v <= -50 ? !K.hs[a.id + ',' + b.id] : v > -25) setRel(a, b, -38, 1); } } return true;
}
const blockOrt = b => { const L = W.towns.filter(t => kaltOf(realm(t.rid)) === b); return L.length ? L.sort((x, y) => y.pop - x.pop)[0] : null; };
const RAUMZIEL = ['ein Satellit umkreist die Welt', 'der erste Mensch fliegt ins All', 'die erste Mondlandung', 'eine Raumstation über den Wolken'];
function updKalt() {
  const K = W.kk; if (!K) return; if (W.ww !== 3) return kaltEnde(1);
  if (W.land) { const N = W.land; N.jt += JAHR / 20; const J = landJahr(); while (K.j < KJAHR.length && KJAHR[K.j][0] <= J) { const [j, txt, sp, iso, art] = KJAHR[K.j++], c = LC(ISO(iso)); K.sp = clamp(K.sp + sp, 0, 100); logEv(`${Math.floor(j)}: ${txt}.`, c?.x, c?.y, 1); if (art === 'krise') K.krise = 16; if (art === 'mond') K.raum[1] = 3; if (art === 'vn') kaltStill('SV', 'NV'); if (art === 'de') kaltStill('DDR', 'BRD'); if (art === 'ende') return kaltEnde(); } }
  else if (!kaltBloecke()) return;
  K.sp = clamp(K.sp + rnd(-.18, .26), 0, 100); if (K.krise > 0) { if ((K.krise -= 1) <= 0) { if (W.rules.atomkrieg && Math.random() < .5) { logEv('Jemand hat den roten Knopf gedrückt. Atomkrieg!', undefined, undefined, 1); atomkrieg(); K.sp = 40; } else { K.sp = Math.min(K.sp, 45); logEv('Das rote Telefon klingelt. Beide Seiten lenken ein, die Raketen bleiben am Boden.', undefined, undefined, 1); } } return; }
  if (K.sp > 92 && !W.land) { K.krise = 30; const t = pick(W.towns); logEv(`Krise um ${t?.name || 'eine kleine Insel'}! Beide Blöcke machen ihre Raketen startklar.`, t?.x, t?.y, 1); if (typeof sfx === 'function') sfx('ring'); return; }
  if ((K.eT -= 1) > 0) return; K.eT = rnd(24, 44); const b = Math.random() < .5 ? 1 : 2, t = blockOrt(b), o = blockOrt(3 - b); if (!t) return; const r = realm(t.rid);
  const e = pick(['ruest', 'ruest', 'test', 'spion', 'raum', 'raum', 'rebell', 'mauer', 'gipfel']);
  if (e === 'ruest') { const s = siloBau(r); if (s) { K.sp += 6; logEv(`Wettrüsten: ${r.name} (${KBL[b]}) baut ein Raketensilo.`, s.x, s.y); } }
  else if (e === 'test' && !W.land) { const p = testPlatz(); if (p) { K.sp += 8; logEv(`Atomtest: ${r.name} (${KBL[b]}) zündet weit draußen eine Bombe.`, p[0], p[1], 1); atomExplosion(p[0], p[1], 4, 1); } }
  else if (e === 'spion' && o) { K.sp += 5; if (Math.random() < .5) { t.tech += 60; logEv(`Ein Spion des ${KBL[b]}s stiehlt Baupläne in ${o.name}.`, o.x, o.y); } else logEv(`In ${o.name} fliegt ein Spion des ${KBL[b]}s auf. Er wird auf einer Brücke ausgetauscht.`, o.x, o.y); }
  else if (e === 'raum' && K.raum[b] < 4 && !W.land) { const n = K.raum[b]++; (W.rak ||= []).push({ x0: t.x + 1, y0: t.y, x: t.x + 1, y: t.y - 40, t: 0, T: 7, hoch: 1 }); if (K.raum[3 - b] <= n) logEv(`Wettlauf ins All: ${KBL[b]} liegt vorn, ${RAUMZIEL[n]}.`, t.x, t.y, 1); else logEv(`${KBL[b]} zieht nach: ${RAUMZIEL[n]}.`, t.x, t.y); t.happy = Math.min(100, t.happy + 10); }
  else if (e === 'rebell' && o && W.rules.bandits && !W.land) { for (let k = 0; k < 40; k++) { const a = rnd(6.283), c = makeCamp(Math.round(o.x + Math.cos(a) * 15), Math.round(o.y + Math.sin(a) * 15), 5); if (c) { c.raid = o.id; c.rEnd = W.t + 45; K.sp += 7; logEv(`Stellvertreterkrieg: Rebellen mit Waffen aus dem ${KBL[b]} greifen ${o.name} an.`, o.x, o.y, 1); break; } } }
  else if (e === 'mauer' && !K.mauer) grenzzaun();
  else if (e === 'gipfel') { K.sp = Math.max(0, K.sp - 18); logEv(`Gipfeltreffen: ${KBL[1]} und ${KBL[2]} reden über Abrüstung.`, t.x, t.y); }
  if (!W.land && W.rules.tech && W.t - K.t0 > YEAR * 16 && K.sp < 60) kaltEnde();
}
function grenzzaun() { // bewachte Grenze zwischen den beiden nächsten Orten der Blöcke
  let q = null, bd = 80; for (const a of W.towns) for (const b of W.towns) if (kaltOf(realm(a.rid)) === 1 && kaltOf(realm(b.rid)) === 2) { const d = Math.hypot(a.x - b.x, a.y - b.y); if (d < bd && d > 12) q = [a, b], bd = d; } if (!q) return; const [a, b] = q, ux = (b.x - a.x) / bd, uy = (b.y - a.y) / bd, cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2; let n = 0;
  for (const s of [-1, 1]) for (let v = -13; v <= 13; v += .5) { if (Math.abs(v) < 1) continue; const x = Math.floor(cx + ux * s - uy * v), y = Math.floor(cy + uy * s + ux * v); if (!inb(x, y)) continue; const i = idx(x, y); if (W.H[i] < SHORE || W.bAt[i] || W.ext[i] || W.over[i] === OV.road) continue; setExt(i, s < 0 ? 7 : 3); n++; }
  if (n > 8) { W.kk.mauer = [cx, cy]; for (const v of [-7, 7]) { const x = Math.round(cx - uy * v), y = Math.round(cy + ux * v); if (frei(x, y)) placeBuilding('turm', x, y, a, 1, 6); } logEv(`Zwischen ${a.name} und ${b.name} entsteht eine bewachte Grenze mit Zaun und Wachtürmen.`, cx, cy, 1); }
}

/* ---------- Atomwaffen ---------- */
let BLITZ = 0; const blitzLicht = dt => { if (BLITZ > 0) { BLITZ = Math.max(0, BLITZ - dt * (calm ? 3 : .9)); g.fillStyle = `rgba(255,252,236,${Math.min(calm ? .35 : .92, BLITZ)})`; g.fillRect(-20, -20, VW + 40, VH + 40); } };
const SCHUTZ = new Set(['bunker', 'schutzbunker']);
function schutzSuchen(x, y, r) { const B = []; for (const b of W.blds.values()) if (SCHUTZ.has(b.kind) && b.prog >= 1 && Math.hypot(b.x - x, b.y - y) < r + 8) B.push(b); if (!B.length) return; near(x, y, Math.min(r + 6, 26), c => { if (!c.S.sp.civ || c.id === W.ctl) return; const b = B.sort(byDist(c.x, c.y))[0]; if (Math.hypot(b.x - c.x, b.y - c.y) < 12) { c.job = null; c.cmd = [b.x + rnd(0, 1), b.y + rnd(.8, 1.4), 9]; c.run = 1; } }); }
function atomExplosion(x, y, r = 9, test) {
  x = clampX(x); y = clampY(y); BLITZ = Math.max(BLITZ, test ? .35 : 1); for (const b of W.blds.values()) if (SCHUTZ.has(b.kind) && b.prog >= 1 && Math.hypot(b.x - x, b.y - y) < r + 6 && Math.hypot(b.x - x, b.y - y) > r * .22) { b.hp = Math.max(b.hp, BUILD_HP[b.kind]) + 4000; near(b.x + .5, b.y + 1, 2.2, c => { c.shield = Math.max(c.shield || 0, 4); }); W.jobs.push({ t: 3, f: () => { b.hp = Math.min(b.hp, maxHp(b)); } }); }
  applyFx({ dmg: 900, build: 2400, fire: .55, clear: 1, dry: 1, shake: test ? 3 : 12 }, x, y, r, { n: 'Atombombe', vis: 'boom', c: '#ff8a3a' }); applyFx({ dmg: 60, build: 130, fire: .25, clear: .5, push: 4 }, x, y, r * 1.7, { n: 'Druckwelle', vis: 'ring', c: '#fff3c0' });
  disc(x, y, r * .8, (i, X, Y, d) => { if (W.H[i] < SHORE || W.bAt[i]) return; W.over[i] = OV.ash; W.ext[i] = d < .34 && hash(X, Y, 4) > .5 ? 4 : 0; W.H[i] = Math.max(SHORE + .004, W.H[i] - (1 - d) * .02); dirty(i); });
  W.fx.push({ v: 'pilz', x, y, r, c: '#e8a05a', life: 6.5, t0: 6.5 }); W.strahl ||= []; W.strahl.push({ x, y, r: r * 1.25, t: W.t, d: YEAR * (test ? 2 : 5) }); if (W.strahl.length > 24) W.strahl.shift(); W.stats.atom = (W.stats.atom || 0) + 1;
}
const strahlAt = (x, y) => (W.strahl || []).find(s => Math.hypot(s.x - x, s.y - y) < s.r);
function updStrahlung() { const L = W.strahl; if (!L?.length) return; for (let k = L.length - 1; k >= 0; k--) { const s = L[k], alt = (W.t - s.t) / s.d; if (alt > 1) { L.splice(k, 1); logEv('Die Strahlung ist abgeklungen. Erste Pflanzen kehren zurück.', s.x, s.y); disc(s.x, s.y, s.r, i => { W.veg[i] = 150; if (Math.random() < .08) autoPlant(i, 2); }); continue; }
  near(s.x, s.y, s.r, c => { if (c.S.sp.veh || c.S.f.has('immune') || c.shield > 0 || c.S.sp.boss) return; if (Math.random() < .35 * (1 - alt)) hurt(c, 2.5, null, 'Strahlung'); if (!c.S.sp.civ && Math.random() < .004) { giveTrait(c, pick(['Riesig', 'Winzig', 'Leuchtend', 'Blutrausch'])); } }); disc(s.x, s.y, s.r, i => { if (Math.random() < .04) W.veg[i] = Math.min(W.veg[i], 20); }); } }

function rakete(von, x, y, o = {}) { W.rak ||= []; const d = Math.hypot(von.x - x, von.y - y); W.rak.push({ x0: von.x + .5, y0: von.y, x, y, t: 0, T: clamp(2.6 + d / 16, 3, 8), r: o.r || 8, bl: o.bl || 0, nach: o.nach || 0 }); addFx({ v: 'smoke', x: von.x + .5, y: von.y + .4, r: 2, c: '#e8e4dc', life: 1.6 }); if (von.kind) von.lad = W.t + 90; schutzSuchen(x, y, 8); }
const silos = f => { const L = []; for (const b of W.blds.values()) if (b.kind === 'raksilo' && b.prog >= 1 && (!f || f(b))) L.push(b); return L; };
function rakTick(dt) { const L = W.rak ||= []; for (let k = L.length - 1; k >= 0; k--) { const f = L[k]; f.t += dt; const p = f.t / f.T; if (!f.hoch && !f.ab && p > .72) { f.ab = 1; for (const b of W.blds.values()) if (b.kind === 'abwehr' && b.prog >= 1 && Math.hypot(b.x - f.x, b.y - f.y) < 16) { addFx({ v: 'shot', x: b.x + .5, y: b.y - 1, x2: f.x, y2: f.y - 6, c: '#ffe28a', life: .5 }); if (Math.random() < .55) { f.weg = 1; break; } } } if (f.weg) { L.splice(k, 1); addFx({ v: 'boom', x: f.x, y: f.y - 6, r: 2.4, c: '#ffd24a' }); logEv('Die Raketenabwehr hat eine Atomrakete abgefangen!', f.x, f.y, 1); continue; }
  if (p >= 1) { L.splice(k, 1); if (f.hoch) continue; const t = nahOrt(f.x, f.y); atomExplosion(f.x, f.y, f.r); logEv(`Atomrakete eingeschlagen${t && Math.hypot(t.x - f.x, t.y - f.y) < 14 ? ` bei ${t.name}` : ''}.`, f.x, f.y, 1); if (!f.nach) gegenschlag(f, t); } } }
function gegenschlag(f, t) { const r = t && Math.hypot(t.x - f.x, t.y - f.y) < 16 && realm(t.rid), b = kaltOf(r), L = silos(s => (s.lad || 0) < W.t && Math.hypot(s.x - f.x, s.y - f.y) > 7 && (() => { const q = realm(town(s.sid)?.rid); return q && (q === r || b && kaltOf(q) === b); })()); if (!r || !L.length) return; const Z = W.towns.filter(o => o.rid !== r.id && (b ? kaltOf(realm(o.rid)) === 3 - b : f.von ? o.rid === f.von : atWar(o, t))).sort((x, y) => y.pop - x.pop); if (!Z.length) return; logEv(`${r.name} schlägt zurück!`, L[0].x, L[0].y, 1); L.slice(0, 2).forEach((s, i) => W.jobs.push({ t: 1.5 + i * 1.6, f: () => W.blds.has(s.id) && rakete(s, Z[i % Z.length].x + rnd(-2, 2), Z[i % Z.length].y + rnd(-2, 2), { nach: 1 }) })); }
function atomkrieg() { for (const b of [1, 2]) { const S = silos(s => kaltOf(realm(town(s.sid)?.rid)) === b), Z = W.towns.filter(t => kaltOf(realm(t.rid)) === 3 - b); S.slice(0, 4).forEach((s, i) => Z.length && W.jobs.push({ t: rnd(.5, 5), f: () => { const z = Z[i % Z.length]; rakete(s, z.x + rnd(-3, 3), z.y + rnd(-3, 3), { nach: 1 }); } })); } }
function testPlatz() { for (let k = 0; k < 200; k++) { const x = rnd(8, W.w - 8), y = rnd(8, W.h - 8); if (!W.towns.some(t => Math.hypot(t.x - x, t.y - y) < 26) && (k > 100 || BIOMES[W.bio[idx(x, y)]].k === 'u' || W.H[idx(x, y)] < SEA)) return [x, y]; } return null; }
function siloBau(r, sofort) { const a = milGel(r) || sofort && milBau(r, 1); if (!a) { milBau(r); return null; } const t = town(a.sid); let n = 0; for (const b of W.blds.values()) if (b.gid === a.id && b.kind === 'raksilo') n++; if (n > 3 && !sofort) return null; let q = null, bd = 1e9; for (let dy = -a.h - 5; dy <= a.h + 5; dy++) for (let dx = -a.w - 5; dx <= a.w + 5; dx++) { const x = a.x + dx, y = a.y + dy; if (!frei(x, y) || !frei(x + 1, y) || !frei(x - 1, y)) continue; let nah = 0; for (let j = -1; j <= 1; j++) for (let i = -2; i <= 2; i++) if (inb(x + i, y + j) && W.bAt[idx(x + i, y + j)]) nah = 1; if (nah) continue; const d = Math.hypot(dx, dy) + hash(x, y) * 3; if (d < bd) bd = d, q = [x, y]; } if (!q) return null; W.ext[idx(...q)] = 0; const b = placeBuilding('raksilo', q[0], q[1], t, 1); if (b?.id) { b.gid = a.id; bigDirty(q[0], q[1]); } return b; }
{ const ss0 = simStep; simStep = function (dt) { ss0(dt); if (W.rak?.length) rakTick(dt); }; }

/* ---------- Kräfte ---------- */
{ const p = POWERS.find(p => p.n === 'Atombombe'); Object.assign(p, { vis: 'none', r: 9, fx: { fn: 'atom', kost: 70 } }); }
POWERS.push(W_('Kalter Krieg', 'Kalter Krieg', 'shield', '#6f8aa0', 3, 'ring', { fn: 'ww3' }), W_('Wasserstoffbombe', 'Kalter Krieg', 'atom', '#ffd24a', 14, 'none', { fn: 'hbombe', kost: 100 }), W_('Atomrakete', 'Kalter Krieg', 'atom', '#e2362f', 8, 'none', { fn: 'rakete', kost: 80 }), W_('Raketensilo', 'Kalter Krieg', 'atom', '#8a96a0', 3, 'ring', { fn: 'silo' }), W_('Atomtest', 'Kalter Krieg', 'atom', '#a0f05a', 4, 'none', { fn: 'atest', kost: 30 }), W_('Krise auslösen', 'Kalter Krieg', 'flame', '#ff7a2a', 4, 'ring', { fn: 'krise' }), W_('Rotes Telefon', 'Kalter Krieg', 'heart', '#e2362f', 4, 'glow', { fn: 'telefon' }), W_('Abrüstung', 'Kalter Krieg', 'leaf', '#6ac04a', 8, 'glow', { fn: 'abruest' }), W_('Strahlung reinigen', 'Kalter Krieg', 'drop', '#5ac0f0', 10, 'glow', { fn: 'putzen' }));
PCATS.splice(PCATS.indexOf('Weltkrieg') + 1, 0, 'Kalter Krieg');
function bombeFaellt(x, y, r) { schutzSuchen(x, y, r); addFx({ v: 'bombe', x, y, r, c: '#3f4a3a', life: 1.7 }); W.jobs.push({ t: 1.65, f: () => { atomExplosion(x, y, r); logEv('Eine Atombombe ist explodiert.', x, y, 1); } }); }
Object.assign(FXF, {
  ww3: () => { if (W.kk) return toast('Der Kalte Krieg läuft schon.'); if (W.ep !== 6) setEpoch(6, false, 3); else startWW(3); if (typeof drawTray === 'function') drawTray(); },
  atom: (x, y) => bombeFaellt(x, y, 9), hbombe: (x, y) => bombeFaellt(x, y, 14), atest: (x, y) => { bombeFaellt(x, y, 4); if (W.kk) W.kk.sp = Math.min(100, W.kk.sp + 10); },
  rakete: (x, y) => { const t = nahOrt(x, y), z = t && Math.hypot(t.x - x, t.y - y) < 8 ? t : null, L = silos(s => (s.lad || 0) < W.t && Math.hypot(s.x - x, s.y - y) > 9).sort((a, b) => { const f = s => z && kaltOf(realm(town(s.sid)?.rid)) === 3 - kaltOf(realm(z.rid)) ? 0 : z && town(s.sid)?.rid === z.rid ? 90 : 20; return f(a) - f(b) || byDist(x, y)(a, b); }), s = L[0]; rakete(s || { x: x < W.w / 2 ? W.w - 2 : 1, y: 2 }, x, y); W.rak[W.rak.length - 1].von = s ? town(s.sid)?.rid : 0; logEv(s ? `Aus einem Silo bei ${town(s.sid)?.name || 'nirgendwo'} startet eine Atomrakete.` : 'Eine Atomrakete nähert sich über den Horizont.', x, y, 1); },
  silo: (x, y) => { const t = nahOrt(x, y); if (!t || Math.hypot(t.x - x, t.y - y) > 20) return toast('Tippe auf einen Ort.'); if (t.ep < 6 || t.ep > 7) return toast('Raketensilos gibt es nur in Moderne und Zukunft.'); const b = siloBau(realm(t.rid), 1); if (!b) return toast(`Rund um ${t.name} ist kein Platz.`); logEv(`Raketensilo fertig auf dem Militärgelände von ${town(b.sid)?.name || t.name}.`, b.x, b.y, 1); },
  krise: () => { if (!W.kk) return toast('Dafür muss zuerst der Kalte Krieg laufen.'); W.kk.sp = 95; W.kk.krise = 25; logEv('Krise! Beide Blöcke machen ihre Raketen startklar.', undefined, undefined, 1); },
  telefon: () => { if (!W.kk) return toast('Dafür muss zuerst der Kalte Krieg laufen.'); W.kk.krise = 0; W.kk.sp = Math.max(0, W.kk.sp - 45); logEv('Das rote Telefon klingelt. Die Mächtigen reden miteinander, die Lage beruhigt sich.', undefined, undefined, 1); },
  abruest: () => { const L = silos(); for (const b of L) razeBuilding(b); if (W.kk) W.kk.sp = Math.max(0, W.kk.sp - 30); logEv(L.length ? `Abrüstung: ${L.length} Raketensilos werden verschrottet.` : 'Es gibt keine Raketensilos zum Verschrotten.', undefined, undefined, 1); },
  putzen: (x, y, r) => { const n = (W.strahl || []).length; W.strahl = (W.strahl || []).filter(s => Math.hypot(s.x - x, s.y - y) > s.r + 4); toast(n > W.strahl.length ? 'Der Boden ist wieder sauber. Hier kann neues Leben wachsen.' : 'Hier gibt es keine Strahlung.'); },
});
function openKalt() { const K = W.kk; if (!K) return; const S = silos(), n = b => S.filter(s => kaltOf(realm(town(s.sid)?.rid)) === b).length; modal('Kalter Krieg', [bar('Spannung', K.sp, 100, K.sp > 75 ? '#e2362f' : K.sp > 45 ? '#f0b52e' : '#6ac04a', Math.round(K.sp) + ' %'), h('p', {}, K.krise ? 'Krise! Die Raketen sind startklar.' : K.sp > 75 ? 'Die Lage ist gefährlich.' : K.sp > 45 ? 'Beide Seiten misstrauen sich.' : 'Im Moment ist es ruhig.'), [1, 2].map(b => h('div', { class: 'card', style: 'margin-bottom:8px' }, h('b', {}, KBL[b]), h('span', {}, `${W.land ? W.land.c.filter(c => c.bl === b && c.f).map(c => c.n).join(', ') : W.realms.filter(r => K.bl[r.id] === b).map(r => r.name).join(', ')}. ${n(b)} ${n(b) === 1 ? 'Raketensilo' : 'Raketensilos'}. Im All: ${K.raum[b] ? RAUMZIEL.slice(0, K.raum[b]).pop() : 'noch nichts'}.`))), h('div', { class: 'row' }, btn('Rotes Telefon', () => { if (!pay(12)) return; FXF.telefon(); openKalt(); }, ''), btn('Krise auslösen', () => { if (!pay(12)) return; FXF.krise(); openKalt(); }), btn('Abrüsten', () => { if (!pay(20)) return; FXF.abruest(); openKalt(); })), h('p', { class: 'mut' }, 'Von selbst bricht kein Atomkrieg aus. In den Weltregeln kannst du das ändern.')]); }

/* ---------- Zeichnen ---------- */
{ const df0 = drawFlug; drawFlug = function (now) {
  df0(now); const z = cam.z * T;
  for (const s of W.strahl || []) { const [sx, sy] = w2s(s.x, s.y), r = s.r * z, a = 1 - (W.t - s.t) / s.d; if (sx + r < 0 || sx - r > VW || sy + r < 0 || sy - r > VH) continue; const u = Math.max(2, cam.z * 2); g.fillStyle = `rgba(150,230,60,${(.13 * a).toFixed(3)})`; for (let y = -r; y < r; y += u * 3) { const w = Math.sqrt(r * r - y * y); g.fillRect(sx - w, sy + y, w * 2, u * 3); } g.fillStyle = `rgba(190,255,90,${(.8 * a).toFixed(2)})`; for (let i = 0; i < 34; i++) { const q = hash(i, s.x | 0) * 6.283, d = Math.sqrt(hash(i, 7)) * r, p = (now * .25 + hash(i, 3)) % 1; g.fillRect(sx + Math.cos(q) * d, sy + Math.sin(q) * d - p * 14 * cam.z, u, u); } if (cam.z > .5) { const w = 12 * cam.z; g.drawImage(glyph('atom', '#ffe04a'), sx - w / 2, sy - w / 2, w, w); } }
  for (const f of W.rak || []) { const p = f.t / f.T, H = f.hoch ? 0 : Math.min(18, Math.hypot(f.x - f.x0, f.y - f.y0) * .55 + 5), at = q => [f.x0 + (f.x - f.x0) * (f.hoch ? 0 : q), f.y0 + (f.hoch ? -(q ** 2) * 60 : (f.y - f.y0) * q - Math.sin(q * 3.1416) * H)], k = cam.z; for (let i = 9; i > 0; i--) { const q = p - i * .022; if (q < 0) continue; const [X, Y] = w2s(...at(q)); g.globalAlpha = .6 - i * .055; g.fillStyle = i < 3 ? '#ff9a3c' : '#e8e4dc'; const w = (3 + i * .8) * k; g.fillRect(X - w / 2, Y - w / 2, w, w); } g.globalAlpha = 1; const [x, y] = w2s(...at(p)), [X, Y] = w2s(...at(Math.min(1, p + .02))), a = Math.atan2(Y - y, X - x); g.save(); g.translate(x, y); g.rotate(a); const s = Math.max(1, k); g.fillStyle = '#2a1a22'; g.fillRect(-10 * s, -3.5 * s, 21 * s, 7 * s); g.fillStyle = '#f0efe8'; g.fillRect(-9 * s, -2.5 * s, 15 * s, 5 * s); g.fillStyle = '#e2362f'; g.fillRect(6 * s, -2.5 * s, 4 * s, 5 * s); g.fillRect(-9 * s, -5 * s, 4 * s, 10 * s); g.restore(); if (!f.hoch) { const [zx, zy] = w2s(f.x, f.y), r = (1 - p) * 3 * z + 6; g.strokeStyle = '#e2362f'; g.lineWidth = 2; g.strokeRect(zx - r, zy - r, r * 2, r * 2); } }
}; }
const kaltFx = (f, z) => { // Bombe und Atompilz
  const p = 1 - f.life / f.t0, [sx, sy] = w2s(f.x, f.y), k = cam.z;
  if (f.v === 'bombe') { const y = sy - (1 - p) ** 1.2 * VH * .8, s = Math.max(1.2, k * 1.4); g.fillStyle = 'rgba(20,10,20,.3)'; g.fillRect(sx - 9 * k * p, sy, 18 * k * p, 3 * k); g.fillStyle = '#2a1a22'; g.fillRect(sx - 6 * s, y - 22 * s, 12 * s, 21 * s); g.fillRect(sx - 7 * s, y - 28 * s, 14 * s, 7 * s); g.fillStyle = '#6a7a4a'; g.fillRect(sx - 5 * s, y - 21 * s, 10 * s, 18 * s); g.fillStyle = '#ffd24a'; g.fillRect(sx - 5 * s, y - 14 * s, 10 * s, 3 * s); g.fillStyle = '#8a9a68'; g.fillRect(sx - 6 * s, y - 27 * s, 12 * s, 5 * s); return true; }
  if (f.v !== 'pilz') return false; const R = f.r * z * .55, u = Math.max(3, k * 3), up = Math.min(1, p * 2.2), fade = p > .65 ? 1 - (p - .65) / .35 : 1, H = R * 3.1 * (1 - (1 - up) ** 2), hot = p < .18; g.globalAlpha = .95 * fade;
  const block = (cx, cy, rx, ry, C, s) => { for (let y = -ry; y < ry; y += u) { const w = rx * Math.sqrt(1 - (y / ry) ** 2); for (let x = -w; x < w; x += u) { const n = hash((x / u | 0) + s, (y / u | 0) + (now2() * 4 | 0) % 3, s), q = (y / ry + 1) / 2 + n * .35 - .15; g.fillStyle = C[clamp(Math.floor(q * C.length), 0, C.length - 1)]; g.fillRect(cx + x, cy + y, u + .6, u + .6); } } };
  const C = hot ? ['#fffef0', '#ffe28a', '#ffb03a', '#ff7a2a'] : p < .45 ? ['#f6e6c8', '#e8a868', '#c86a3a', '#7a4438'] : ['#d8d0c8', '#b0a49c', '#8a7c78', '#5f5456'];
  block(sx, sy - R * .1, R * (1.1 + p * .9), R * .34, C, 3); for (let i = 0; i < H; i += u) { const w = R * (.3 + .1 * Math.sin(i * .05 + p * 9)) * (1 - .25 * i / H); g.fillStyle = C[(1 + ((i / u | 0) % 3)) % C.length]; g.fillRect(sx - w, sy - i - u, w * 2, u + 1); } if (up > .25) { const c = R * (.55 + up * .75 + p * .25); block(sx, sy - H - c * .15, c, c * .62, C, 7); block(sx, sy - H + c * .38, c * .62, c * .16, C.slice(1), 11); } g.globalAlpha = 1; return true; };
const now2 = () => performance.now() / 1000;
