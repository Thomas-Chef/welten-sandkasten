// Simulation: Lebewesen, Siedlungen, Kräfte, Wetter
const traitOf = n => TRAITS.find(t => t.n === n), itemOf = n => ITEMS.find(t => t.n === n);
function logEv(txt, x, y, big) { W.log.unshift({ t: W.t, txt, x, y }); if (W.log.length > 120) W.log.pop(); if (typeof toast === 'function' && (typeof showMsg !== 'function' ? big : showMsg(txt, big))) toast(txt, x, y, 1); }
function addFx(o) { if (W.fx.length < 260) { o.t0 = o.life = o.life || .6; W.fx.push(o); } }

/* ---------- Lebewesen ---------- */
function restat(c) {
  const s = SP.get(c.sp), S = c.S = { hp: s.hp, dmg: s.dmg, spd: s.speed, arm: 0, fert: 1, life: s.life, hung: 1, work: 1, size: 1, range: 0, f: new Set(s.flags) };
  const app = m => { for (const k in m) { if (k === 'arm' || k === 'range') S[k] += m[k]; else if (k !== 'heal' && k !== 'food' && k in S) S[k] *= m[k]; } };
  const tr = new Set(c.tr); for (const k in c.it) { const it = itemOf(c.it[k]); if (!it) continue; const m = { ...it.mods }; if (it.slot === 'w' && m.dmg) { S.dmg += m.dmg; delete m.dmg; } app(m); if (it.trait) tr.add(it.trait); }
  for (const n of tr) { const t = traitOf(n); if (t) { app(t.mods); t.flags.forEach(f => S.f.add(f)); } }
  if (s.civ) S.dmg += W.ep * .4; S.fly = s.fly || S.f.has('fly'); S.swim = s.swim || S.f.has('swim'); S.land = s.land || S.f.has('fly'); S.carn = s.diet === 'c'; S.sp = s; if (s.veh) S.range = s.vr; c.hp = Math.min(c.hp ?? S.hp, S.hp); return S;
}
function spawn(name, x, y, o = {}) {
  const s = SP.get(name); if (!s || !inb(x, y) || W.cr.length >= W.cap * 1.35) return null;
  const c = { id: W.nid++, sp: name, x, y, hun: rnd(10, 35), age: s.life * .3, sex: ri(2), tr: [], it: {}, cd: rnd(5, 30), v: ri(30), dir: 1, think: rnd(.6), kills: 0, ...o };
  if (s.civ && !c.name) c.name = pick(NAME_A) + pick(NAME_B); if (Math.random() < .16 && !o.tr && !s.veh) c.tr.push(pick(GEBURT_TR));
  restat(c); c.hp = o.hp || c.S.hp; if (s.civ) { const k = BIOMES[W.bio[idx(x, y)]].k; c.bk = NEUBIO[k] || k; } W.cr.push(c); W.byId.set(c.id, c); return c;
}
const GS = 4; let grid = [], gw = 0;
function regrid() { gw = Math.ceil(W.w / GS); const n = gw * Math.ceil(W.h / GS); if (grid.length !== n) grid = Array.from({ length: n }, () => []); else for (const g of grid) g.length = 0; for (const c of W.cr) if (!c.dead) { const g = grid[((c.y / GS) | 0) * gw + ((c.x / GS) | 0)]; if (g) g.push(c); } }
function near(x, y, r, f) { const x0 = Math.max(0, ((x - r) / GS) | 0), x1 = Math.min(gw - 1, ((x + r) / GS) | 0), y0 = Math.max(0, ((y - r) / GS) | 0), y1 = Math.min(Math.ceil(W.h / GS) - 1, ((y + r) / GS) | 0); for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) for (const c of grid[j * gw + i]) { if (c.dead) continue; const d = Math.hypot(c.x - x, c.y - y); if (d <= r) f(c, d); } }
function nearest(x, y, r, ok) { let b = null, bd = 1e9; near(x, y, r, (c, d) => { if (d < bd && ok(c)) b = c, bd = d; }); return b; }
function passable(c, x, y) {
  if (!inb(x, y)) return false; const S = c.S, i = idx(x, y), h = W.H[i]; if (S.fly) return true; if (W.bAt[i] && wallBlocks(c, W.bAt[i])) return false; if (W.over[i] === OV.lava) return S.f.has('fireproof');
  if (h < SHORE) { if (W.over[i] === OV.ice || W.ext[i] === 6) return S.land || S.swim; return S.swim || aufWeg(i) || ufer(i); } if (h > PEAK) return S.sp.hab.includes('b') && S.sp.size < 6; return S.land;
}
function hurt(c, d, by, why) {
  if (c.dead || c.in || c.unter || c.shield > 0) return; if (by || why === 'Kampf') d = Math.max(.6, d - c.S.arm); c.hp -= d; c.hitT = .25;
  if (by && !c.dig && !c.tgt && c.id !== W.ctl && !c.S.f.has('peaceful') && (c.S.dmg > by.S.dmg * .55 || c.role === 'soldier')) c.tgt = by.id; else if (by && !c.dig && c.id !== W.ctl) c.flee = 3, c.fx = c.x - by.x, c.fy = c.y - by.y;
  if (c.hp <= 0) kill(c, why || (by ? `getötet von ${by.name || by.sp}` : 'gestorben'), by);
}
function kill(c, why, by) {
  if (c.dead) return; if (c.S.f.has('undead') && !c.raised) { c.raised = 1; c.hp = c.S.hp * .5; addFx({ v: 'glow', x: c.x, y: c.y, r: 1.2, c: '#a08ac0' }); return; }
  c.dead = 1; if (c.drv) { const d = W.byId.get(c.drv); if (d) { d.in = 0; if (W.ctl === c.id) W.ctl = d.id; } } W.stats.died++; W.byId.delete(c.id); if (W.ctl === c.id) { W.ctl = 0; typeof toast === 'function' && toast(`${c.name || c.sp} ist tot: ${why}. Du steuerst niemanden mehr.`); }
  onKill(c, by); addFx({ v: 'puff', x: c.x, y: c.y, r: .5 + c.S.sp.size * .06, c: c.S.sp.plan === 'bot' ? '#ffb03a' : '#e9e2d8', life: .5 }); if (by) { by.kills++; if (by.kills === 8 && by.S.sp.civ && !by.tr.includes('Veteran')) by.tr.push('Veteran'), restat(by); }
  if (c.S.f.has('explode')) W.jobs.push({ t: .1, f: () => applyFx({ dmg: 70, fire: .4, build: 60, shake: 2 }, c.x, c.y, 2.5, { vis: 'ring', c: '#ff8a3a' }) });
  for (const k in c.it) if (Math.random() < .35) dropItem(c.it[k], c.x, c.y); if (c.role === 'chief' || c.kills > 14) logEv(`${c.name || c.sp} ${why === 'Altersschwäche' ? 'starb an Altersschwäche' : 'ist tot (' + why + ')'}`, c.x, c.y, c.role === 'chief' && !by ? 0 : 0);
}
function dropItem(n, x, y) { if (W.items.length > 160) W.items.shift(); W.items.push({ id: W.nid++, n, x: clamp(x, 0, W.w - .1), y: clamp(y, 0, W.h - .1) }); }
function giveItem(c, n) { const it = itemOf(n); if (!it) return false; if (it.slot === 'f') { if (it.mods.heal) c.hp = Math.min(c.S.hp, c.hp + it.mods.heal); if (it.mods.food) c.hun = Math.max(0, c.hun - it.mods.food); if (it.trait) giveTrait(c, it.trait); return true; } const old = c.it[it.slot]; if (old && old !== n) { const o = itemOf(old), val = i => Object.values(i?.mods || {}).reduce((a, b) => a + b, 0); if (o && val(o) >= val(it) && !c.force) return false; dropItem(old, c.x, c.y); } c.it[it.slot] = n; restat(c); return true; }
function giveTrait(c, n) { if (c.tr.includes(n) || !traitOf(n)) return; if (n === 'Pest' && c.S.f.has('immune')) return; const op = { Riesig: 'Winzig', Winzig: 'Riesig', Stark: 'Schwach', Schwach: 'Stark', Blutrausch: 'Friedfertig', Friedfertig: 'Blutrausch', Gesegnet: 'Verflucht', Verflucht: 'Gesegnet' }[n]; if (op && c.tr.includes(op)) { c.tr = c.tr.filter(t => t !== op); restat(c); return; } const r = c.hp / c.S.hp; c.tr.push(n); if (c.tr.length > 7) c.tr.shift(); restat(c); c.hp = r * c.S.hp; }
const s0 = c => c.S.sp.veh && c.S.sp.vr;
const escHost = (a, b) => a.esc && b.sid && town(a.esc)?.siege?.by === town(b.sid)?.rid && town(b.sid)?.rid;
const heimLager = (a, b) => { const l = a.band > 0 && W.blds.get(a.band); return l && l.heim && l.heim === b.sid; }, hostile = (a, b) => { if ((a.band > 0 || b.band > 0) && (heimLager(a, b) || heimLager(b, a))) return false; if (a.band > 0 || b.band > 0) return (a.band || 0) !== (b.band || 0) && !!((a.band > 0 || a.sid) && (b.band > 0 || b.sid)); if ((a.esc || b.esc) && (escHost(a, b) || escHost(b, a))) return true; if (a.sid && b.sid && a.sid !== b.sid) { return atWar(town(a.sid), town(b.sid)); } return false; };
function attack(c, o) {
  c.atk = rnd(.7, .95); const S = c.S; c.dir = o.x >= c.x ? 1 : -1; if (S.range > 1 || s0(c)) geschoss(c, o, c.it?.w && itemOf(c.it.w)); else c.lunge = .18;
  hurt(o, S.dmg * rnd(.7, 1.3), c); if (o.dead) return; if (S.f.has('venom') && !o.S.f.has('immune')) o.poi = 6; if (S.f.has('ice') && !o.S.f.has('coldproof')) o.frz = 1.6; if (S.f.has('fire')) { if (!o.S.f.has('fireproof')) o.burn = 3; if (Math.random() < .15) ignite(idx(o.x, o.y)); } if (S.f.has('thief') && o.sid) { const t = town(o.sid); if (t && t.gold > 2) t.gold -= 2; }
}
function goTo(c, x, y) { c.tx = x; c.ty = y; }
function step1(c, dt) { // Bewegung zum Ziel mit einfachem Ausweichen
  if (c.tx === undefined) return true; const dx = c.tx - c.x, dy = c.ty - c.y, d = Math.hypot(dx, dy); if (d < .25) { c.tx = undefined; return true; }
  let v = c.S.spd * dt * (c.run ? 1.55 : .9) * (c.S.sp.civ && !c.S.fly ? (W.over[idx(c.x, c.y)] === OV.road ? 1.5 : W.over[idx(c.x, c.y)] === OV.path ? 1.25 : 1) : 1); if (W.H[idx(c.x, c.y)] < SHORE && !c.S.swim && !c.S.fly && !aufWeg(idx(c.x, c.y))) v *= .5; if (c.slow > 0) v *= .5; if (c.reit) v *= 1.7; if (W.ext[idx(c.x, c.y)] === 3 && !c.S.fly && !c.S.sp.veh) v *= .35; v = Math.min(v, d);
  const a = Math.atan2(dy, dx), stuck = !passable(c, c.x, c.y);
  for (const o of c.side ? [0, .7, 1.4, 2.1] : [0, -.7, -1.4, -2.1]) { const nx = c.x + Math.cos(a + o) * v, ny = c.y + Math.sin(a + o) * v, lx = c.x + Math.cos(a + o) * Math.max(v, .3), ly = c.y + Math.sin(a + o) * Math.max(v, .3); if (inb(nx, ny) && (stuck || (passable(c, lx, ly) && passable(c, nx, ny)))) { c.x = nx; c.y = ny; if (Math.abs(dx) > .1) c.dir = dx > 0 ? 1 : -1; c.mv = .2; if (Math.abs(o) > 1) { c.stk = (c.stk || 0) + dt; if (c.stk > 2.5) { c.stk = 0; c.side = !c.side; c.tx = undefined; c.ph = null; c.jt = null; return true; } } return false; } }
  c.tx = undefined; c.ph = null; c.jt = null; c.tgt = 0; c.side = !c.side; return true;
}
function wander(c, r = 6) { for (let k = 0; k < 7; k++) { const x = c.x + rnd(-r, r), y = c.y + rnd(-r, r); if (!passable(c, x, y)) continue; const i = idx(x, y); if (k < 5 && !c.S.sp.civ && !habFits(c.S.sp, i) && !(c.S.fly && !isWater(i))) continue; return goTo(c, x, y); } }
let spCount = new Map(), civCount = 0, vehCount = 0;
function recount() { spCount.clear(); civCount = vehCount = 0; for (const c of W.cr) { if (c.S.sp.veh) vehCount++; spCount.set(c.sp, (spCount.get(c.sp) || 0) + 1); if (c.S.sp.civ) civCount++; } }
const spCap = s => clamp(Math.round(W.cap * .026 * (s.size < 3 ? 1.1 : s.size < 7 ? .75 : .45) * (s.diet === 'c' ? .5 : 1)), 4, 40);

function updCreature(c, dt) {
  if (c.unter) { if (W.t < c.unter) return; auftauchen(c); }
  if (c.in) { const v = W.byId.get(c.in); if (v && !v.dead) { c.x = v.x; c.y = v.y; c.hun = Math.min(c.hun, 50); return; } c.in = 0; if (c.capt) c.boat = 1; else if (!W.ctl && v === undefined && !c.fmw) W.ctl = c.id; c.fmw = 0; }
  const S = c.S, s = S.sp, ctl = c.id === W.ctl; c.atk = (c.atk || 0) - dt; if (c.hitT > 0) c.hitT -= dt; if (c.mv > 0) c.mv -= dt; if (c.lunge > 0) c.lunge -= dt; if (c.shield > 0) c.shield -= dt; if (c.slow > 0) c.slow -= dt;
  if (W.rules.age && !S.f.has('immortal')) { c.age += dt / YEAR; if (c.age > S.life && !ctl) return kill(c, 'Altersschwäche'); } else if (c.age < s.life * .3) c.age += dt / YEAR;
  const i = idx(c.x, c.y), wa = isWater(i); if (wa && !S.fly && !S.swim && W.H[i] < SEA && !aufWeg(i)) { c.hp -= 3.5 * dt; if (c.hp <= 0) return kill(c, 'ertrunken'); } if (!wa && !S.land && W.over[i] !== OV.ice) { c.hp -= 5 * dt; if (c.hp <= 0) return kill(c, 'auf dem Trockenen'); }
  if (W.fire[i] && !S.fly && !S.f.has('fireproof')) c.burn = Math.max(c.burn || 0, 1.5); if (W.over[i] === OV.lava && !S.fly && !S.f.has('fireproof')) { c.hp -= 25 * dt; c.burn = 2; }
  if (c.burn > 0) { c.burn -= dt; c.hp -= 5 * dt; if (wa) c.burn = 0; if (c.hp <= 0) return kill(c, 'verbrannt'); } if (c.poi > 0) { c.poi -= dt; c.hp -= 3 * dt; if (c.hp <= 0) return kill(c, 'vergiftet'); }
  if (S.f.has('sick')) { c.hp -= .5 * dt; if (c.hp <= 0) return kill(c, 'Krankheit'); if (Math.random() < .12 * dt) { const o = nearest(c.x, c.y, 1.6, o => o !== c && !o.S.f.has('sick') && !o.S.f.has('immune')); if (o) giveTrait(o, 'Pest'); } if (Math.random() < .018 * dt) { c.tr = c.tr.filter(t => t !== 'Pest'); restat(c); } }
  if (c.hp < S.hp && c.hun < 70) c.hp = Math.min(S.hp, c.hp + dt * (S.f.has('regen') ? 6 : .35 + S.hp * .004));
  if (S.f.has('green') && Math.random() < .3 * dt) autoPlant(i, 3);
  if (c.frz > 0) { c.frz -= dt; return; }
  if (W.rules.hunger && s.diet !== 'x' && !ctl) { c.hun += dt * (s.diet === 'p' ? .15 : S.carn ? .33 : .42) * S.hung * (s.civ ? modF().hung : 1); if (c.hun > 100) { c.hun = 100; c.hp -= dt * (1 + S.hp * .012); if (c.hp <= 0) return kill(c, 'verhungert'); } }
  if (ctl) return controlled(c, dt);
  if (c.lead) { if (c.lead !== W.ctl) c.lead = 0; else { const L = W.byId.get(c.lead); if (L) { const d = Math.hypot(L.x - c.x, L.y - c.y); const o = L.tgtShared && W.byId.get(L.tgtShared); if (o && !o.dead && Math.hypot(o.x - c.x, o.y - c.y) < 9) { c.run = 1; if (Math.hypot(o.x - c.x, o.y - c.y) < 1.1 + S.range) { if (c.atk <= 0) attack(c, o); } else goTo(c, o.x, o.y); } else if (d > 2.4) { c.run = d > 4; if ((c.think -= dt) <= 0) goTo(c, L.x + rnd(-1.6, 1.6), L.y + rnd(-1.6, 1.6)), c.think = .5; } step1(c, dt); c.hun = Math.min(c.hun, 80); return; } } }
  if (c.cmd) { c.run = 1; if (c.tx === undefined) goTo(c, c.cmd[0], c.cmd[1]); if (step1(c, dt) || (c.cmd[2] -= dt) < 0) c.cmd = null; return; }
  if (c.flee > 0) { c.flee -= dt; c.run = 1; if (c.tx === undefined || Math.random() < dt) { const l = Math.hypot(c.fx, c.fy) || 1; goTo(c, clamp(c.x + c.fx / l * 5 + rnd(-2, 2), .5, W.w - .5), clamp(c.y + c.fy / l * 5 + rnd(-2, 2), .5, W.h - .5)); if (!passable(c, c.tx, c.ty)) wander(c, 5); } step1(c, dt); return; }
  if (c.tgt) { const o = W.byId.get(c.tgt); if (!o || o.dead) c.tgt = 0; else { const d = Math.hypot(o.x - c.x, o.y - c.y); if (d > 11 || (c.chase = (c.chase || 0) + dt) > 14 || (!S.fly && !passable(c, o.x, o.y) && !S.range)) { c.tgt = 0; c.chase = 0; c.tx = undefined; } else { c.run = 1; if (d < .75 + s.size * .05 + S.range) { if (c.atk <= 0) { attack(c, o); c.chase = 0; if (o.dead) { c.tgt = 0; if (s.diet === 'c' || s.diet === 'o') { c.hun = Math.max(0, c.hun - 25 - o.S.sp.size * 14); const t = s.civ && town(c.sid); if (t && !o.S.sp.civ) t.food += 3 + o.S.sp.size * 2; } } } } else goTo(c, o.x, o.y); step1(c, dt); return; } } }
  if (s.veh) return vehThink(c, dt);
  c.run = 0; const arr = step1(c, dt); c.think -= dt; if (c.think > 0) return; c.think = rnd(.5, 1); c.chase = 0;
  if (s.civ) return civThink(c, arr);
  // Tiere
  if (S.f.has('rage') && W.rules.hunt) { const o = nearest(c.x, c.y, 6, o => o !== c && o.sp !== c.sp); if (o) { c.tgt = o.id; return; } }
  if (s.size < 9 && !S.f.has('rage') && s.diet !== 'x') { const e = nearest(c.x, c.y, fogged ? 1.5 : 3.6, o => o !== c && o.sp !== c.sp && ((o.S.carn && o.S.sp.size >= s.size && o.S.sp.size > 2 && o.hun > 45) || (o.role === 'soldier' && S.carn) || o.S.f.has('rage'))); if (e && W.rules.hunt) { c.flee = 1.6; c.fx = c.x - e.x; c.fy = c.y - e.y; return; } }
  if (c.hun > 42) {
    if (s.diet === 'p') { if (wa || s.land) c.hun -= 45; } else if (s.diet === 'm') c.hun = 0;
    else { if (s.diet !== 'c' && forage(c, i)) return; if (s.diet !== 'h' && W.rules.hunt && !S.f.has('peaceful') && c.hun > (s.diet === 'o' ? 65 : 50)) { const o = nearest(c.x, c.y, 8, o => o.sp !== c.sp && o.S.sp.size <= s.size + (s.herd ? 2 : 0) && !(o.S.fly && !S.fly && o.S.sp.size < 3 && s.size > 4) && (S.fly || S.range || passable(c, o.x, o.y)) && !(o.S.sp.civ && s.size < 5) && o.S.sp.diet !== 'x' && (s.name === 'Skelettkrieger' || (spCount.get(o.sp) || 0) > 2)); if (o) { c.tgt = o.id; return; } if (Math.random() < .1) c.hun = Math.max(40, c.hun - 18); /* Aas und Kleingetier */ } }
  }
  if (s.plan === 'bot' && s.name.match(/Wach|Kampf/)) { const o = nearest(c.x, c.y, 5, o => (o.S.carn && o.S.sp.size > 3 && !o.S.sp.civ && o.sp !== c.sp) || o.sp === 'Skelettkrieger'); if (o) { c.tgt = o.id; return; } }
  if (c.sp === 'Skelettkrieger' || (s.plan === 'dragon' && Math.random() < .03)) { const o = nearest(c.x, c.y, 7, o => o.S.sp.civ); if (o) { c.tgt = o.id; return; } }
  c.cd -= .75; if (W.rules.birth && c.cd <= 0 && c.age > s.life * .16 && c.hun < 55 && !S.f.has('sterile') && c.sex && W.cr.length - civCount - vehCount < W.cap * .42 && W.cr.length < W.cap) {
    c.cd = rnd(18, 34) * (1 + s.size * .16) / S.fert; if ((spCount.get(c.sp) || 0) < spCap(s) * (s.custom ? 1.5 : 1)) { const m = nearest(c.x, c.y, 8, o => o !== c && o.sp === c.sp && !o.sex && o.age > s.life * .16); if (m || s.size < 2) { const n = s.size < 3 ? 1 + ri(3) : 1; for (let k = 0; k < n; k++) baby(c, m); } }
  }
  if (arr && Math.random() < .5) { if (s.herd && Math.random() < .6) { const m = nearest(c.x, c.y, 10, o => o.sp === c.sp && o !== c && Math.hypot(o.x - c.x, o.y - c.y) > 2); if (m) return goTo(c, m.x + rnd(-1.5, 1.5), m.y + rnd(-1.5, 1.5)); } wander(c); 
    if (s.nestOf === undefined) s.nestOf = PLANTS.findIndex(p => p && p.nest === s.name); if (s.nestOf > 0 && Math.random() < .012 && !W.pl[i] && !W.bAt[i] && !W.over[i] && (PLANTS[s.nestOf].water ? W.H[i] < SHORE + .03 : isLand(i))) { let k = 0; disc(c.x, c.y, 7, j => { if (W.pl[j] === s.nestOf) k++; }); if (!k) setPlant(i, s.nestOf), logEv(`${s.name}: Ein Bau ist entstanden.`, c.x, c.y); } }
}
function baby(c, m) { const o = spawn(c.sp, c.x + rnd(-.4, .4), c.y + rnd(-.3, .3), { age: 0, sid: c.sid, bk: c.bk, fa: c.fa || 0, tr: [...new Set([...c.tr, ...(m ? m.tr : [])])].filter(t => t !== 'Pest' && Math.random() < .5).slice(0, 4) }); if (o) W.stats.born++; return o; }
function forage(c, i) { // frisst Gras, Büsche und Ernte
  const eat = j => { const p = W.pl[j] && PLANTS[W.pl[j]]; if (p && p.val === 'food') { c.hun = Math.max(0, c.hun - 45); if (Math.random() < .3) setPlant(j, 0); return true; } const sea = W.H[j] < SHORE; if (sea ? c.S.swim : W.veg[j] > 50 && W.H[j] < ROCK && W.snow[j] < 200) { c.hun = Math.max(0, c.hun - 24); if (!sea) { W.veg[j] -= 45; if (W.over[j] === OV.farm) dirty(j); } return true; } return false; };
  if (eat(i)) { c.think = 1.6; return true; } for (let k = 0; k < 10; k++) { const x = c.x + rnd(-6, 6), y = c.y + rnd(-6, 6); if (!passable(c, x, y)) continue; const j = idx(x, y), p = W.pl[j] && PLANTS[W.pl[j]]; if ((p && p.val === 'food') || W.veg[j] > 70) { goTo(c, x, y); c.think = 2; return true; } } return false;
}

/* ---------- Selbst steuern ---------- */
const CTL = { x: 0, y: 0, hit: 0, act: 0, call: 0 };
function controlled(c, dt) {
  const l = Math.hypot(CTL.x, CTL.y), S = c.S; if (l > .15) { const v = S.spd * 1.9 * dt * Math.min(1, l), nx = c.x + CTL.x / l * v, ny = c.y + CTL.y / l * v, st = !passable(c, c.x, c.y); if (inb(nx, ny)) { if (st || passable(c, nx, ny)) c.x = nx, c.y = ny; else if (passable(c, nx, c.y)) c.x = nx; else if (passable(c, c.x, ny)) c.y = ny; } if (Math.abs(CTL.x) > .1) c.dir = CTL.x > 0 ? 1 : -1; c.mv = .2; }
  if (CTL.hit) { CTL.hit = 0; if (c.atk <= .1) { const o = nearest(c.x, c.y, 1.7 + S.range + S.sp.size * .08, o => o !== c && o.lead !== c.id && !(c.sid && o.sid === c.sid)); if (o) { c.tgtShared = o.id; attack(c, o); if (o.dead) { c.tgtShared = 0; c.hun = Math.max(0, c.hun - 40); c.hp = Math.min(S.hp, c.hp + S.hp * .15); } } else { c.lunge = .18; c.atk = .4; const b = nearBld(c.x, c.y, 1.8); if (b && b.sid !== c.sid) hitBld(b, S.dmg * 2, c); } } }
  if (CTL.act) { CTL.act = 0; ctlAction(c); } if (CTL.call) { CTL.call = 0; let n = 0; near(c.x, c.y, 8, o => { if (o !== c && (o.sp === c.sp || (c.sid && o.sid === c.sid)) && n < 25) { o.lead = c.id; o.tgt = 0; n++; } }); addFx({ v: 'ring', x: c.x, y: c.y, r: 8, c: '#fff3c0' }); toast(n ? `${n} folgen dir jetzt.` : 'Niemand deiner Art ist in der Nähe.'); }
}
function ctlAction(c) {
  if (c.S.sp.veh && c.drv) return leaveVehicle(c); if (!c.S.sp.veh && boardVehicle(c)) return;
  const lb = nearBld(c.x, c.y, 2.2); if (lb && LAIRS[lb.kind] && !c.S.sp.veh) return enterDungeon(c, lb);
  const it = W.items.find(t => Math.hypot(t.x - c.x, t.y - c.y) < 1.4); if (it) { c.force = 1; giveItem(c, it.n); c.force = 0; W.items.splice(W.items.indexOf(it), 1); return toast(`${it.n} aufgenommen.`); }
  let best = -1, bd = 9; disc(c.x, c.y, 1.7, (i, x, y) => { if (W.pl[i]) { const d = Math.hypot(x + .5 - c.x, y + .5 - c.y); if (d < bd) best = i, bd = d; } });
  if (best >= 0) { const p = PLANTS[W.pl[best]]; if (p.nest && !p.val) return toast(`${p.n}: Hier wohnen Tiere.`); setPlant(best, 0); const t = town(c.sid); if (p.val === 'food') { c.hun = 0; c.hp = Math.min(c.S.hp, c.hp + 12); if (t) t.food += 3; } else if (t) t[p.val] += 6; addFx({ v: 'puff', x: (best % W.w) + .5, y: (best / W.w | 0) + .5, r: .6, c: p.c1 }); return toast(p.val === 'food' ? `${p.n} gegessen.` : `${p.n} abgebaut.${t ? ' ' + t.name + ' bekommt Material.' : ''}`); }
  const i = idx(c.x, c.y); if (W.over[i] === OV.farm && W.veg[i] > 150) { W.veg[i] = 0; dirty(i); const t = town(c.sid); if (t) t.food += 6; return toast('Feld geerntet.'); }
  if (c.S.sp.veh) return toast('Zum Losfahren den Kreis links ziehen.');
  if (c.S.sp.civ && !c.sid && buildable(i)) { const t = foundTown(c.sp, c.x | 0, c.y | 0, [c]); return toast(`Du hast ${t.name} gegründet.`); }
  if (c.S.sp.civ && c.sid) { const t = town(c.sid); if (t && t.wood >= 10 && buildable(i) && !W.bAt[i] && Math.hypot(t.x - c.x, t.y - c.y) < 18) { t.wood -= 10; placeBuilding('haus', c.x | 0, c.y | 0, t, 0); return toast('Baustelle für ein Haus gelegt.'); } return toast('Hier gibt es nichts zu tun. Für ein Haus braucht dein Ort 10 Holz.'); }
  toast('Hier gibt es nichts zu tun.');
}

/* ---------- Siedlungen ---------- */
const town = id => id ? W.towns.find(t => t.id === id) : null;
const STAGES = [[0, 'Lager'], [9, 'Weiler'], [18, 'Dorf'], [32, 'Kleinstadt'], [52, 'Stadt'], [80, 'Großstadt'], [120, 'Metropole']];
// Orte fangen immer klein an, egal wie viele Leute kommen: jede Stufe braucht auch Zeit (Jahre)
const STAGE_J = [[0, 3, 7, 13, 21, 32, 45], [0, 1.5, 4, 8, 14, 22, 32]], stageY = n => STAGE_J[W.kamp ? 1 : 0][n], townAge = t => Math.max(0, W.t - (t.born || 0)) / YEAR, bldRoom = t => { const y = townAge(t); return Math.floor(W.kamp ? 2 + y * 1.5 + y * y * .06 : 1 + y * .9 + y * y * .05); };
// Grundrisse: wie gut passt eine Stelle zur Form des Ortes? 0 ist am besten
const FORM = { haufen: 'Haufendorf', strasse: 'Straßendorf', rund: 'Runddorf', kreuz: 'Kreuzdorf', raster: 'Rasterstadt', sichel: 'Sicheldorf', zwei: 'Doppeldorf', stern: 'Sterndorf', schlange: 'Schlängeldorf', ecke: 'Winkeldorf', ufer: 'Uferdorf', flicken: 'Streudorf' }, FORM_NEU = Object.keys(FORM).filter(k => k !== 'rund');
function formOff(t, x, y, n) {
  const dx = x - t.x, dy = y - t.y, c = Math.cos(t.fw || 0), s = Math.sin(t.fw || 0), u = dx * c + dy * s, v = dy * c - dx * s, d = Math.hypot(dx, dy), g = 2.4 + Math.sqrt(n) * .8;
  switch (t.fo) {
    case 'strasse': return Math.max(0, Math.abs(v) - 2) * 1.6 + Math.abs(u) * .22;
    case 'rund': return Math.abs(d - g) * 1.1 + (d < g - 1.6 ? 2 : 0);
    case 'kreuz': return Math.max(0, Math.min(Math.abs(u), Math.abs(v)) - 1.6) * 1.6 + d * .3;
    case 'raster': return (dx % 3 ? 2 : 0) + (dy % 3 ? 2 : 0) + Math.max(Math.abs(dx), Math.abs(dy)) * .5;
    case 'sichel': return Math.abs(d - g) * 1.2 + (u < -g * .2 ? 4 : 0);
    case 'zwei': return Math.min(d, Math.hypot(u - 7.5, v)) * .6;
    case 'stern': return Math.abs(Math.sin(Math.atan2(v, u) * 2.5)) * d * .8 + d * .25;
    case 'ecke': return (u > -1.5 && v > -1.5 ? Math.max(0, Math.min(u, v) - 1.8) * 1.7 : 3 + Math.max(-u, -v)) + d * .25;
    case 'ufer': { let w = 9; for (let r = 1; r < 8 && w > 8; r += 2) for (let a = 0; a < 8; a++) { const X = x + Math.round(Math.cos(a * .785) * r), Y = y + Math.round(Math.sin(a * .785) * r); if (inb(X, Y) && W.H[idx(X, Y)] < SHORE) { w = r; break; } } return w * .8 + d * .3; }
    case 'flicken': return d * .3 + (hash((x >> 2) + t.id, y >> 2) > .55 ? 3.5 : 0);
    case 'schlange': return Math.max(0, Math.abs(v - Math.sin(u * .45) * 3) - 1.5) * 1.6 + Math.abs(u) * .24;
  } return d * .6;
}
const stageOf = p => STAGES.reduce((a, s, i) => p >= s[0] ? i : a, 0);
const lawMod = (t, k) => { let m = k === 'happy' ? 0 : 1; for (const n of t.laws) { const l = LAWS.find(l => l.n === n); if (l && l.m[k] !== undefined) k === 'happy' ? m += l.m[k] : m *= l.m[k]; } return k === 'happy' ? m + tenetMod(t, k) + fkMod(t, k) : m * tenetMod(t, k) * fkMod(t, k); };
function townName(ep, bk) { for (let k = 0; k < 30; k++) { const [a, b] = kultur(ep, bk)?.t || TOWN[ep], n = (pick(a) + pick(b)).replace(/\s+/g, ' '); if (!W.towns.some(t => t.name === n)) return n; } return 'Neuort ' + W.nid; }
function foundTown(race, x, y, people, from) {
  const ep = from ? from.ep : W.ep, t = { id: W.nid++, race, name: townName(ep, bkAt(x, y)), x, y, col: COLORS.find(c => !W.towns.some(t => t.col === c)) || pick(COLORS), ep, food: 40, wood: 34, stone: 8, metal: 0, gold: 5, tech: 0, laws: [], gov: pick(EPOCHS[ep].gov), rid: 0, fa: 0, piety: 0, happy: 60, stage: 0, born: W.t, lawT: rnd(12, 30), bT: rnd(3, 8), upT: rnd(20, 30), kT: rnd(8, 14), pop: people.length, mem: people.slice() };
  townBk(t); t.name = townName(ep, t.bk); t.gov = govPick(t); t.fo = pick(FORM_NEU); t.fw = rnd(6.28); W.towns.push(t); if (from && realm(from.rid)) t.rid = from.rid, t.col = realm(from.rid).col; else newRealm(t); W.pl[idx(x, y)] = 0; placeBuilding('zentrum', x, y, t, 1); people.forEach(c => { c.sid = t.id; c.cmd = null; }); logEv(`${t.name} wurde gegründet (${race}).`, x, y, W.t > 20); return t;
}
function placeBuilding(kind, x, y, t, prog = 1, ep) {
  const i = idx(x, y); if (W.bAt[i]) return null; const e = ep ?? (t ? t.ep : W.ep); if (kind === 'acker') { if (W.pl[i]) W.pl[i] = 0; W.over[i] = OV.farm; W.veg[i] = 30; W.own[i] = t ? t.id % 65535 : 0; dirty(i); return { kind }; }
  if (W.pl[i]) W.pl[i] = 0; if (W.H[i] >= SHORE) W.over[i] = OV.path; const b = { id: W.nid++, kind, x, y, sid: t ? t.id : 0, fcol: t && faith(t.fa)?.col, prog, hp: BUILD_HP[kind] * (prog < 1 ? .4 : 1), lvl: 1, ep: e, col: t ? t.col : pick(COLORS), bk: t ? townBk(t) : bkAt(x, y) }; W.blds.set(b.id, b); W.bAt[i] = b.id; dirty(i); return b;
}
function razeBuilding(b, msg) { W.blds.delete(b.id); const i = idx(b.x, b.y); W.bAt[i] = 0; W.over[i] = W.H[i] >= SHORE ? OV.ash : 0; dirty(i); addFx({ v: 'puff', x: b.x + .5, y: b.y + .3, r: 1.2, c: '#a89a8c', life: .8 }); if (msg && b.kind === 'zentrum') { const t = town(b.sid); if (t) logEv(`Das Zentrum von ${t.name} ist zerstört.`, b.x, b.y, 1); } }
function hitBld(b, d, by) { b.hp -= d; b.hitT = W.t; if (b.hp <= 0) { onRaze(b, by); const w = by && town(by.sid); if (w && b.kind === 'zentrum' && town(b.sid) && atWar(w, town(b.sid))) { b.hp = BUILD_HP.zentrum * .7; captureTown(town(b.sid), realmOf(w)); return; } razeBuilding(b, 1); if (by && by.sid) { const t = town(by.sid), v = town(b.sid); if (t && v) { t.gold += 6; t.wood += 5; } } } }
function nearBld(x, y, r) { let q = null, bd = r + 1; disc(x, y, r, i => { const b = W.blds.get(W.bAt[i]); if (b) { const d = Math.hypot(b.x + .5 - x, b.y + .5 - y); if (d < bd) q = b, bd = d; } }); return q; }
function townBlds(t) { const o = []; for (const b of W.blds.values()) if (b.sid === t.id) o.push(b); return o; }
function layPath(t, x, y) { let px = x, py = y, g = 0; while ((px !== t.x || py !== t.y) && g++ < 60) { if (Math.abs(t.x - px) > Math.abs(t.y - py) || (Math.abs(t.x - px) === Math.abs(t.y - py) && g % 2)) px += Math.sign(t.x - px); else py += Math.sign(t.y - py); const i = idx(px, py); if (W.over[i] === OV.path || W.over[i] === OV.road) { if (g > 2) break; continue; } if (W.H[i] >= SHORE && !W.bAt[i] && W.over[i] === 0) { W.over[i] = t.ep >= 3 ? OV.road : OV.path; W.pl[i] = 0; dirty(i); } } }
function findSite(t, kind, blds) {
  const R = Math.max(kind === 'hafen' ? 18 : 0, 3.5 + Math.sqrt(blds.length) * 1.75 + (kind === 'acker' ? 3 : 0)); let best = null, bs = -1e9; const n = blds.length, lang = kind !== 'hafen' && ['strasse', 'schlange', 'kreuz', 'stern', 'zwei', 'ecke', 'ufer'].includes(t.fo), big = ['werkstatt', 'tempel', 'markt', 'schule', 'lager', 'festung', 'kaserne', 'halle', 'flugplatz', 'burg'].includes(kind) || STADT_BIG.has(kind) ? 2 : 1;
  for (let k = 0; k < (kind === 'hafen' ? 420 : 240); k++) {
    const Q = lang ? R * 1.45 : R, x = Math.round(t.x + rnd(-Q, Q)), y = Math.round(t.y + rnd(-Q, Q)); if (!inb(x, y) || !inb(x - 1, y - 1) || !inb(x + 1, y + 1)) continue; const i = idx(x, y); if (kind === 'hafen') { if (W.H[i] > SHORE || W.H[i] < SEA || W.bAt[i]) continue; } else if (!buildable(i) || W.bAt[i] || (W.over[i] === OV.farm && kind !== 'haus')) continue;
    let ok = 1, road = 0, farm = 0; for (let dy = -big; dy <= big && ok; dy++) for (let dx = -big; dx <= big; dx++) { const j = idx(x + dx, y + dy); if (!inb(x + dx, y + dy)) continue; if (W.bAt[j] && !(kind === 'acker')) { ok = 0; break; } if (W.over[j] === OV.path || W.over[j] === OV.road) road++; if (W.over[j] === OV.farm) farm++; } if (!ok || !platzOk(x, y)) continue; if (kind === 'acker' && (W.over[i] || BIOMES[W.bio[i]].fert < .2 && t.ep < 6)) continue;
    const d = Math.hypot(x - t.x, y - t.y), sc = kind === 'acker' ? farm * 2.5 - Math.abs(d - R * .7) * .8 - (W.pl[i] ? 1 : 0) + BIOMES[W.bio[i]].fert * 2 : (road ? 3 : 0) - farm * .6 - (t.fo ? formOff(t, x, y, n) + d * (big > 1 ? .2 : .08) : d * (big > 1 ? .9 : .6)) - (W.pl[i] ? .5 : 0) + rnd(2) - Math.abs(W.H[i] - W.H[idx(t.x, t.y)]) * 12; if (sc > bs) bs = sc, best = [x, y];
  } return best;
}
function updTown(t, dt) {
  const mem = t.mem || [], pop = mem.length; t.pop = pop; if (!pop) { if ((t.dead = (t.dead || 0) + dt) > 8) { logEv(`${t.name} ist verlassen.`, t.x, t.y, 1); for (const b of townBlds(t)) b.sid = 0; W.towns.splice(W.towns.indexOf(t), 1); } return; } t.dead = 0;
  const bl = townBlds(t), cnt = {}; let cap = 5, sites = 0, open = 0; for (const b of bl) { cnt[b.kind] = (cnt[b.kind] || 0) + 1; if (b.prog < 1) { open++; if (!isWall(b)) sites++; } else { if (b.kind === 'haus') cap += 2 + b.lvl + (b.ep >= 6 ? b.lvl : 0); if (b.kind === 'zentrum') cap += 3 * b.lvl; if (b.hp < maxHp(b) && !(W.t - (b.hitT || 0) < 12)) b.hp += dt * 2; } } t.cap = cap; t.cnt = cnt; t.sites = open;
  let farms = 0; disc(t.x, t.y, 6 + Math.sqrt(bl.length) * 1.6 + 4, i => { if (W.over[i] === OV.farm) farms++; }); t.farms = farms;
  // Stimmung
  const goal = clamp(52 + lawMod(t, 'happy') + (t.food > pop * 2 ? 10 : -18) + (pop > cap ? townAge(t) < 12 ? -3 : -10 : 4) + (cnt.tempel ? 6 : 0) + (cnt.schrein ? 3 : 0) + (cnt.markt ? 5 : 0) + stadtHappy(cnt), 0, 100); t.happy += (goal - t.happy) * Math.min(1, dt * .05); if (t.happy < 13 && Math.random() < .008 * dt) revolt(t);
  // Rollen verteilen
  if ((t.roleT = (t.roleT || 0) - dt) <= 0) { t.roleT = 7; const ad = mem.filter(c => c.age > c.S.sp.life * .2 && c.id !== W.ctl && !c.king && !c.lock && !c.in), war = W.towns.some(o => atWar(t, o)); const nS = Math.floor(ad.length * (war ? .4 : .13) * (cnt.kaserne ? 1.3 : 1) * lawMod(t, 'sold')), nF = Math.min(farms, Math.ceil(ad.length * (t.food < pop * 3 ? .5 : .28))), nP = t.fa && (t.cnt?.tempel || t.cnt?.schrein) ? Math.ceil(ad.length * .05) : 0, nM = Math.floor(ad.length * (t.ep >= 1 ? .14 : .06)); const keep = {}, want = { soldier: nS, farmer: nF, miner: nM, priest: nP }; for (const c of ad) if (c.role !== 'chief') { if (want[c.role] !== undefined && (keep[c.role] = (keep[c.role] || 0) + 1) <= want[c.role]) continue; c.role = 'worker'; } for (const r of ['farmer', 'priest', 'soldier', 'miner']) for (const c of ad) { if ((keep[r] || 0) >= want[r]) break; if (c.role === 'worker') { c.role = r; keep[r] = (keep[r] || 0) + 1; } } if (!mem.some(c => c.role === 'chief') && !mem.some(c => c.king) && ad.length > 2) { const c = t.id === realmOf(t)?.cap && ad.find(c => c.name === realmOf(t).ruler) || ad.find(c => c.S.f.has('leader')) || ad.reduce((a, b) => a.kills + a.age * .1 > b.kills + b.age * .1 ? a : b); c.role = 'chief'; t.chief = c.name; } }
  // Geburten
  if (W.rules.birth && (t.kT -= dt) <= 0) { t.kT = rnd(9, 15) / lawMod(t, 'birth') / modF().birth / (1 + pop * .02); const ms = mem.filter(c => c.sex && c.age > 14 && c.age < c.S.life * .7 && !c.S.f.has('sterile')); if (pop < cap && t.food > pop * 1.1 && ms.length && W.cr.length < W.cap && civCount < W.cap * .62) { const m = pick(ms), b = baby(m, null); if (b) { b.sid = t.id; b.bk = m.bk; b.x = t.x + .5; b.y = t.y + 1.2; t.food -= 4; } } }
  // Bauen: Städte wachsen nach Bedarf
  if ((t.bT -= dt * lawMod(t, 'build')) <= 0 && sites < 1 + (pop > 40 ? 2 : pop > 18 ? 1 : 0)) {
    t.bT = rnd(3.5, 8); const st = t.stage; let k = null; const N = [], cap1 = realmOf(t)?.cap === t.id, n = q => cnt[q] || 0;
    if (!n('lager') && pop > 8) N.push('lager'); if (t.ep > 0 && n('mine') < (pop > 13) + Math.floor(pop / 45)) N.push('mine'); if (t.fa && !n('schrein') && pop > 9) N.push('schrein'); if (n('werkstatt') < (pop > 12) + Math.floor(pop / 55)) N.push('werkstatt'); if (n('kaserne') < (pop > 15) + Math.floor(pop / 70)) N.push('kaserne'); if (cap1 && !n('festung') && pop > 18) N.push('festung', 'festung'); if (n('turm') < Math.floor(pop / 22)) N.push('turm'); if (n('tempel') < (t.fa && pop > 18 ? 1 + Math.floor(pop / 70) : 0)) N.push('tempel');
    if (t.ep > 1 && pop > 20 && !n('halle')) N.push('halle'); if (t.ep > 1 && n('markt') < (pop > 22) + Math.floor(pop / 75)) N.push('markt'); if (t.ep > 1 && !n('schule') && pop > 28) N.push('schule'); if (!n('hafen') && pop > 16) N.push('hafen'); if ((t.ep === 5 || t.ep === 6) && !n('flugplatz') && pop > 30) N.push('flugplatz'); if (st >= 2 && wallAge(t.ep) && istHaupt(t) && !n('burg')) N.push('burg', 'burg');
    if (pop > 11 && Math.random() < .6) N.push(...stadtWunsch(t, pop, n)); if (t.ep >= 5 && t.ep < 8 && W.rules.rail && !n('bahnhof') && pop > 14 && W.towns.length > 1) N.push('bahnhof', 'bahnhof'); if (!n('zentrum')) k = 'zentrum'; else if (t.want) k = t.want; else if (pop >= cap - 3 && (!N.length || Math.random() < .6)) k = 'haus'; else if (t.ep >= 1 && farms < Math.min(pop * .55, 60) && t.wood > 6 && Math.random() < .7) k = 'acker'; else if (N.length) k = pick(N); else if (pop > cap * .8) k = 'haus';
    if (k === 'acker' && !felderOk(t)) k = null; const nB = bl.reduce((a, b) => a + (!isWall(b) && !b.gid && !STADT[b.kind]), 0); if (k && k !== 'acker' && k !== 'zentrum' && nB >= bldRoom(t)) k = t.ep >= 1 && farms < Math.min(pop * .55, 60) && t.wood > 6 && Math.random() < .5 ? 'acker' : null; if (k === 'acker' && (farms > 10 + townAge(t) * 5 || !felderOk(t))) k = null;
    if (!k && t.wood > 30 && Object.keys(cnt).reduce((a, q) => a + (STADT[q] ? cnt[q] : 0), 0) < pop / 6) k = stadtWunsch(t, pop, n)[0] || null;
    t.want = k && t.wood < BUILD_COST[k] && BUILD_COST[k] > 12 && pop < cap ? k : null; // auf große Bauten sparen
    if (k && t.wood >= BUILD_COST[k]) { const p = k === 'zentrum' && !W.bAt[idx(t.x, t.y)] && buildable(idx(t.x, t.y)) ? [t.x, t.y] : k === 'mine' ? mineSite(t) : findSite(t, k, bl); if (p) { t.wood -= BUILD_COST[k]; placeBuilding(k, p[0], p[1], t, k === 'acker' ? 1 : 0); if (k === 'zentrum') t.x = p[0], t.y = p[1]; if (k !== 'acker' && k !== 'mauer' && k !== 'hafen') layPath(t, p[0], p[1]); } }
  }
  // Ausbau: Gebäude werden nach und nach größer und ziehen ins neue Zeitalter um
  if ((t.upT -= dt * lawMod(t, 'build')) <= 0) { t.upT = rnd(7, 12) / (1 + bl.length * .02); pruefePlatz(t); const old = bl.filter(b => b.prog >= 1 && b.ep < t.ep && b.alt !== t.ep); let b = old.length ? pick(old) : null; if (b && t.wood >= 8) { t.wood -= 8; neueZeit(b, t.ep); b.hp = maxHp(b); dirty(idx(b.x, b.y)); addFx({ v: 'puff', x: b.x + .5, y: b.y + .5, r: .9, c: '#d8c49a' }); } else if (!b) townUpgrade(t, bl); strPflege(t); }
  let st = stageOf(pop); while (st > 0 && townAge(t) < stageY(st)) st--; if (st > t.stage) { t.stage = st; logEv(`${t.name} ist jetzt ${['ein Lager', 'ein Weiler', 'ein Dorf', 'eine Kleinstadt', 'eine Stadt', 'eine Großstadt', 'eine Metropole'][st]}.`, t.x, t.y, st > 1); zentrumWaechst(t); }
  // Einnahmen, Forschung, Zeitalter
  t.gold += dt * (.02 * pop * (cnt.markt ? 2 : 1)) * lawMod(t, 'gold') * .5; t.tech += dt * pop * .02 * (1 + (cnt.schule || 0) * .5 + stadtTech(cnt)) * lawMod(t, 'tech');
  if (forscht(t)) { t.tech = 0; t.ep++; t.gov = govPick(t); t.laws = t.laws.filter(n => LAWS.find(l => l.n === n)?.e.includes(t.ep)); logEv(`${t.name} erreicht: ${EPOCHS[t.ep].n}${kultOf(t) ? `, Kultur: ${kultOf(t).n}` : ''}. Neue Regierung: ${t.gov}.`, t.x, t.y, 1); if (W.towns.filter(o => o.ep > W.ep).length > W.towns.length / 2) setEpoch(t.ep, true); }
  // Gesetze
  if (!realmOf(t)?.player && (t.lawT -= dt) <= 0) { t.lawT = rnd(45, 80); newLaw(t); }
  // Ausrüstung aus der Werkstatt
  if (cnt.werkstatt && Math.random() < .09 * dt && (t.metal > 3 || t.ep < 2)) { const L = ITEMS.filter(i => fkItem(t, i) && i.slot !== 'f' && !i.noCraft), it = L.length && pick(L), c = pick(mem); if (it && c && c.age > 12) { const o = it.slot !== 'w' ? c : mem.find(c => c.role === 'soldier' && !c.it.w) || c; if (giveItem(o, it.n)) t.metal = Math.max(0, t.metal - 3); } }
  // Ableger: neue Orte gehören zum selben Reich
  if (pop > 26 && t.food > pop * 2 && W.towns.length < clamp(W.n / 1700, 5, 18) && townAge(t) > 9 && W.t > (t.abT || 0) && !W.towns.some(o => o !== t && o.rid === t.rid && townAge(o) < 7) && Math.random() < .0035 * dt) { t.abT = W.t + YEAR * 5; const s = settleSpot(t); if (s) { const g = mem.filter(c => c.role === 'worker' && c.age > 14 && c.id !== W.ctl).slice(0, 6); if (g.length >= 4) { const n = foundTown(t.race, s[0], s[1], [], t); n.wood = 40; t.food -= 20; for (const c of g) { c.sid = n.id; c.role = 'worker'; c.boat = t.ep >= 2 ? 1 : 0; c.cmd = [n.x + rnd(-1, 2), n.y + rnd(1, 2), 90]; c.job = null; } logEv(`Siedler aus ${t.name} gründen ${n.name} ${lageText(n)}.`, n.x, n.y, 1); } } }
  t.food = clamp(t.food - (t.food > 60 + pop * 14 ? dt * 2 : 0), 0, 9999); t.wood = Math.min(t.wood, 400 + pop * 6); t.stone = Math.min(t.stone, 600);
}
function settleSpot(t) { const far = t.ep >= 2 ? 60 : 32; for (let k = 0; k < 60; k++) { const x = Math.round(t.x + rnd(-far, far)), y = Math.round(t.y + rnd(-far, far)); if (x < 5 || y < 5 || x > W.w - 6 || y > W.h - 6) continue; const i = idx(x, y); if (!buildable(i) || W.H[i] < BEACH || W.H[i] > .72 || BIOMES[W.bio[i]].fert < .25) continue; if (W.towns.some(o => Math.hypot(o.x - x, o.y - y) < 17)) continue; let ok = 0; disc(x, y, 3, j => { if (buildable(j)) ok++; }); if (ok < 20) continue; if (t.ep < 2) { let wet = 0; for (let q = 0; q < 20; q++) if (W.H[idx(t.x + (x - t.x) * q / 20, t.y + (y - t.y) * q / 20)] < SEA + .012) wet = 1; if (wet) continue; } return [x, y]; } return null; }
function newLaw(t, name) { const L = LAWS.filter(l => l.e.includes(t.ep) && !t.laws.includes(l.n)); const l = name ? LAWS.find(l => l.n === name) : L.length && pick(L); if (!l) return; if (t.laws.length >= 4) { const o = t.laws.shift(); logEv(`${t.name} hebt ein Gesetz auf: ${o}.`, t.x, t.y); } t.laws.push(l.n); logEv(`${t.gov} von ${t.name} beschließt: ${l.n}.`, t.x, t.y); }
function revolt(t) { logEv(`Aufstand in ${t.name}! ${t.gov} wird gestürzt.`, t.x, t.y, 1); t.gov = govPick(t); t.laws = []; t.happy = 45; for (const c of t.mem || []) { if (c.role === 'chief') { c.role = 'worker'; hurt(c, 40, null, 'Aufstand'); } if (Math.random() < .2) c.hp *= .6; } for (const b of townBlds(t)) if (Math.random() < .15) ignite(idx(b.x, b.y)); }
function setEpoch(ep, soft, ww = 0) {
  if (W.wk) endWW(1); W.ep = ep; W.ww = ww; syncWW(); const pool = SPECIES.filter(s => !s.civ && !s.veh && s.ep.includes(ep)); let n = 0;
  if (!soft) { for (const t of W.towns) { t.ep = ep; t.tech = 0; t.gov = govPick(t); t.laws = []; newLaw(t); newLaw(t); t.upT = 1; } for (const b of W.blds.values()) { b.ep = ep; dirty(idx(b.x, b.y)); } }
  for (const c of W.cr) { const s = c.S.sp; if (!s.civ && !s.veh && !s.custom && !s.boss && !s.ep.includes(ep)) { const L = pool.filter(p => p.land === s.land && p.swim === s.swim && Math.abs(p.size - s.size) < 3); if (L.length) { const r = c.age / s.life; c.sp = pick(L).name; restat(c); c.age = r * c.S.sp.life; c.hp = c.S.hp; n++; } } else if (s.civ && !soft) { for (const k in c.it) if (!itemOf(c.it[k])?.ep.includes(ep)) delete c.it[k]; restat(c); } }
  logEv(`Ein neues Zeitalter beginnt: ${eraName()}.${n ? ` ${n} Tiere haben sich angepasst.` : ''}`, undefined, undefined, 1); if (ww) startWW(ww);
}
function civThink(c, arr) {
  if (c.band) return bandThink(c, arr); const s = c.S.sp, i = idx(c.x, c.y), t = town(c.sid); if (c.boat && isLand(i) && !c.cmd && !c.guard && c.role !== 'trader') c.boat = 0;
  if (!t) { c.sid = 0; const n = W.towns.find(o => o.race === c.sp && Math.hypot(o.x - c.x, o.y - c.y) < 16); if (n) { c.sid = n.id; return; } if (c.hun > 60 && forage(c, i)) return; if (c.hun > 75) c.hun -= 20; c.lone = (c.lone || 0) + 1; if (c.lone > 5 && buildable(i) && W.H[i] > BEACH - .02 && !W.bAt[i] && !W.towns.some(o => Math.hypot(o.x - c.x, o.y - c.y) < 13)) { const g = [c]; near(c.x, c.y, 9, o => { if (o !== c && o.sp === c.sp && !o.sid) g.push(o); }); if (g.length > 1 || c.lone > 25) { foundTown(c.sp, c.x | 0, c.y | 0, g); return; } } if (arr) wander(c, 5); return; }
  const S = c.S, child = c.age < s.life * .2, dh = Math.hypot(t.x + .5 - c.x, t.y + .5 - c.y);
  if (c.zugT > 0) { c.zugT -= c.think; if (sheriffThink(c, arr)) return; } if (W.fronts.length && frontThink(c, t, arr)) return; if (siegeThink(c, t, arr)) return;
  // Gefahr
  if (!S.f.has('peaceful')) { const e = nearest(c.x, c.y, c.role === 'soldier' ? 8 : 4, o => o !== c && (hostile(c, o) || (!o.S.sp.civ && ((o.S.carn && o.S.sp.size > 4 && o.tgt) || o.S.f.has('rage') || o.sp === 'Skelettkrieger')) || (S.f.has('rage') && o.sid !== c.sid))); if (e) { if (c.role === 'soldier' || (!child && c.hp > S.hp * .6 && S.dmg > e.S.dmg * .8)) { c.tgt = e.id; return; } c.flee = 1.5; c.fx = t.x - c.x || 1; c.fy = t.y - c.y; return; } }
  if (c.hun > 55) { if (t.food >= 1) { if (dh < 3.2) { t.food -= 1; c.hun = Math.max(0, c.hun - 45); } else if (c.hun > 85) { t.food -= 1; c.hun -= 45; } else { goTo(c, t.x + rnd(-1, 2), t.y + rnd(1, 2)); return; } } else if (forage(c, i)) return; }
  if (child) { if (arr && Math.random() < .5) goTo(c, t.x + rnd(-4, 4), t.y + rnd(-3, 4)); return; }
  // laufende Arbeit
  const j = c.job; if (j) {
    if (j.back) { if (dh < 2.6 || (arr && dh < 5) || ++j.n > 26) { t[j.k] += j.v * S.work; c.job = null; } else if (arr) goTo(c, t.x + rnd(-1, 1.6), t.y + rnd(.8, 1.8)); return; }
    const d = Math.hypot(j.x + .5 - c.x, j.y + .5 - c.y); if (d > 1.5) { if (arr) { if (++j.n > 4) c.job = null; else goTo(c, j.x + .5, j.y + .8); } return; }
    c.think = .7; c.lunge = .14; j.w = (j.w || 0) + S.work; const q = idx(j.x, j.y);
    if (j.t === 'build') { const b = W.blds.get(j.b); if (!b || b.prog >= 1) { c.job = null; return; } b.prog = Math.min(1, b.prog + .045 * S.work * lawMod(t, 'build') * (isWall(b) ? 4 : BUILD_COST[b.kind] > 20 ? .7 : 1)); b.hp = Math.max(b.hp, BUILD_HP[b.kind] * b.prog); dirty(q); if (b.prog >= 1) { b.hp = BUILD_HP[b.kind]; c.job = null; } return; }
    if (j.w < 4) return;
    if (j.t === 'farm') { if (W.over[q] === OV.farm && W.veg[q] > 140) { W.veg[q] = 0; dirty(q); j.back = 1; j.k = 'food'; j.v = 6 * lawMod(t, 'food'); j.n = 0; } else c.job = null; return; }
    const p = PLANTS[W.pl[q]]; if (!p || !p.val) { if (j.rock) { j.back = 1; j.k = Math.random() < .7 ? 'stone' : 'metal'; j.v = 4 * lawMod(t, 'mine'); j.n = 0; } else c.job = null; return; }
    j.k = p.val; j.v = p.val === 'food' ? 6 * lawMod(t, 'food') : p.val === 'wood' ? 7 * lawMod(t, 'wood') : 5 * lawMod(t, 'mine'); j.back = 1; j.n = 0; const ore = ['stein', 'kristall'].includes(p.kind); if (!ore || Math.random() < .3) setPlant(q, 0); if (!ore && (lawMod(t, 'wood') < .8 || Math.random() < .35)) W.jobs.push({ t: rnd(20, 50), f: () => { if (!W.pl[q] && !W.bAt[q] && !W.over[q]) setPlant(q, PLANTS.indexOf(p)); } }); return;
  }
  if (c.role === 'priest' && t.fa) { if (c.fa !== t.fa) c.fa = t.fa; if (arr || Math.random() < .2) { const o = pick(W.towns.filter(o => Math.hypot(o.x - t.x, o.y - t.y) < 45 && o.fa !== t.fa).concat(t)); if (t.ep >= 2 && o !== t) c.boat = 1; goTo(c, clamp(o.x + rnd(-4, 4), 1, W.w - 2), clamp(o.y + rnd(-4, 4), 1, W.h - 2)); } return; }
  if (t.fa && c.fa === t.fa && (t.cnt?.tempel || t.cnt?.schrein) && Math.random() < .02) { const b = [...W.blds.values()].find(b => b.sid === t.id && (b.kind === 'tempel' || b.kind === 'schrein') && b.prog >= 1); if (b) { c.cmd = [b.x + rnd(-1, 2), b.y + rnd(1, 2), 9]; return; } }
  // Arbeit suchen
  if ((c.role === 'worker' || !c.role) && !c.king && ausgehen(c, t)) return;
  if (c.king) { if (arr && Math.random() < .4) { const b = [...W.blds.values()].find(b => b.sid === t.id && b.kind === 'festung' && b.prog >= 1) || t; goTo(c, b.x + rnd(-3, 4), b.y + rnd(1, 4)); } return; }
  if (c.role === 'soldier') { const A = realm(t.rid)?.army; if (A && A.ph !== 'marsch') { if (t.ep >= 2) c.boat = 1; if (arr || Math.random() < .1) goTo(c, clamp(A.x + rnd(-3, 3), 0, W.w - 1), clamp(A.y + rnd(-2, 3), 0, W.h - 1)); return; } const e = A ? town(A.tgt) : null; if (e) { if (t.ep >= 2) c.boat = 1; if (Math.hypot(e.x - c.x, e.y - c.y) < 9) { const b = nearBld(c.x, c.y, 2.2 + S.range * .5); if (b && b.sid === e.id) { if (c.atk <= 0) { c.atk = .8; c.lunge = .18; hitBld(b, S.dmg * 1.1, c); if (Math.random() < .03) ignite(idx(b.x, b.y)); } return; } } if (arr || Math.random() < .2) goTo(c, clamp(e.x + rnd(-6, 6), 0, W.w - 1), clamp(e.y + rnd(-6, 6), 0, W.h - 1)); return; } if (arr && Math.random() < .5) { const a = rnd(6.28), r = 4 + Math.sqrt(t.pop); goTo(c, t.x + Math.cos(a) * r, t.y + Math.sin(a) * r); } if (Math.random() < .03 || t.food < t.pop) { const o = nearest(c.x, c.y, 9, o => !o.S.sp.civ && o.S.sp.size > 2 && passable(c, o.x, o.y)); if (o) c.tgt = o.id; } return; }
  if (t.sites) { let b = null, bd = 99; for (const o of W.blds.values()) if (o.sid === t.id && o.prog < 1) { const d = Math.hypot(o.x - c.x, o.y - c.y); if (d < bd) b = o, bd = d; } if (b && (c.role !== 'farmer' || Math.random() < .3)) { c.job = { t: 'build', x: b.x, y: b.y, b: b.id, n: 0 }; goTo(c, b.x + rnd(0, 1), b.y + 1); return; } }
  if (c.role === 'farmer') { let b = -1, bd = 99; disc(t.x, t.y, 10 + Math.sqrt(t.pop) * 1.4, (q, x, y) => { if (W.over[q] === OV.farm && W.veg[q] > 140) { const d = Math.hypot(x - c.x, y - c.y) + rnd(3); if (d < bd) b = q, bd = d; } }); if (b >= 0) { c.job = { t: 'farm', x: b % W.w, y: b / W.w | 0, n: 0 }; goTo(c, (b % W.w) + .5, (b / W.w | 0) + .5); return; } }
  const need = c.role === 'miner' ? ['stone', 'metal', 'gold'] : t.food < t.pop * 2 ? ['food'] : t.wood < 80 + t.pop ? ['wood'] : [pick(['food', 'wood', 'stone'])]; let b = -1, bd = 99, rock = 0; const R = 9 + Math.sqrt(t.pop) * 1.1;
  disc(c.role === 'miner' ? t.x : c.x, c.role === 'miner' ? t.y : c.y, c.role === 'miner' ? R + 5 : R, (q, x, y) => { const p = W.pl[q]; let v = p && need.includes(PLANTS[p].val) && !(PLANTS[p].water && W.H[q] < SEA); let rk = 0; if (!v && c.role === 'miner' && W.H[q] > ROCK - .03 && W.H[q] < PEAK) v = rk = 1; if (v) { const d = Math.hypot(x - c.x, y - c.y) + rnd(3) + Math.max(0, Math.hypot(x - t.x, y - t.y) - R) * 2; if (d < bd) b = q, bd = d, rock = rk; } });
  if (b >= 0) { c.job = { t: 'get', x: b % W.w, y: b / W.w | 0, rock, n: 0 }; goTo(c, (b % W.w) + .5, (b / W.w | 0) + .8); return; }
  if (need[0] === 'food' && Math.random() < .5) { const o = nearest(c.x, c.y, 10, o => !o.S.sp.civ && o.S.sp.size > 1 && o.S.sp.size < 8 && passable(c, o.x, o.y)); if (o) { c.tgt = o.id; return; } } if (need[0] === 'wood' && Math.random() < .06) t.wood += 4; if (need[0] === 'stone' || c.role === 'miner') t.stone += .15; if (arr) goTo(c, t.x + rnd(-6, 6), t.y + rnd(-5, 6));
}

/* ---------- Feuer, Pflanzen, Zeit ---------- */
function ignite(i) { if (W.fire[i] || W.H[i] < SHORE || W.snow[i] > 160 || W.wet[i] > 40) return; const p = W.pl[i] && PLANTS[W.pl[i]]; if (!p?.burn && !W.bAt[i] && !(W.over[i] === OV.farm) && W.veg[i] < 90) return; W.fire[i] = p?.burn || W.bAt[i] ? 90 + ri(60) : 25 + ri(25); W.fires.add(i); }
function updFires(dt) {
  for (const i of W.fires) { if (!W.fire[i]) { W.fires.delete(i); continue; } W.fire[i] = Math.max(0, W.fire[i] - dt * 14); const b = W.blds.get(W.bAt[i]); if (b) hitBld(b, dt * 13);
    if (W.rules.spread && Math.random() < dt * .33) { const x = i % W.w + ri(3) - 1, y = (i / W.w | 0) + ri(3) - 1; if (inb(x, y)) { const j = idx(x, y), p = W.pl[j] && PLANTS[W.pl[j]]; if (p?.burn || W.bAt[j] || Math.random() < .22) ignite(j); } }
    if (!W.fire[i]) { W.fires.delete(i); if (W.pl[i] && PLANTS[W.pl[i]].burn) W.pl[i] = 0; W.veg[i] = 0; if (!W.bAt[i] && !W.over[i]) W.over[i] = OV.ash; dirty(i); } }
}
const season = () => Math.floor((((W.seaT || 0) / SEAS) % 1) * 4); // 0 Frühling
function tileTick(i) {
  if (W.wet[i]) W.wet[i] = Math.max(0, W.wet[i] - 12); const h = W.H[i], o = W.over[i], se = season(), B = BIOMES[W.bio[i]];
  if (o === OV.lava) { if (Math.random() < .1 && B.k !== 'v') { W.over[i] = OV.ash; W.bio[i] = BI.v; dirty(i); } else { const x = i % W.w + ri(3) - 1, y = (i / W.w | 0) + ri(3) - 1; if (inb(x, y)) { const j = idx(x, y); if (W.H[j] < SHORE) { if (Math.random() < .25) { W.over[i] = 0; W.bio[i] = BI.v; dirty(i); } } else ignite(j); } } return; }
  if (o === OV.ice) { if (B.k !== 'e' && se !== 3 && !W.snow[i] && Math.random() < .3) { W.over[i] = 0; dirty(i); } } if (o === OV.ash && Math.random() < .25) { W.over[i] = 0; dirty(i); }
  const s0 = W.snow[i] >> 6; if (se === 3 && B.t < .56 && h >= SHORE) W.snow[i] = Math.min(255, W.snow[i] + (B.t < .32 ? 70 : 52)); else if (W.snow[i] && B.k !== 'e') W.snow[i] = Math.max(0, W.snow[i] - (se === 3 ? 6 : B.t < .32 ? 40 : 100)); if (s0 !== W.snow[i] >> 6) dirty(i);
  if (h < SHORE) return; const v0 = W.veg[i] >> 6; W.veg[i] = Math.min(255, W.veg[i] + (o === OV.farm ? 46 * Math.max(.6, B.fert) : 22 * B.fert) * [1.2, 1.1, .8, .35][se] + (W.wet[i] ? 16 : 0)); if (o === OV.farm && v0 !== W.veg[i] >> 6) dirty(i);
  if (!o && !W.pl[i] && !W.bAt[i] && W.veg[i] > 170 && se < 2) { let n = 0; const x = i % W.w, y = i / W.w | 0; for (let k = 0; k < 3; k++) { const X = x + ri(5) - 2, Y = y + ri(5) - 2; if (inb(X, Y)) { const p = W.pl[idx(X, Y)]; if (p && PLANTS[p].burn && !PLANTS[p].nest) n = p; } } if (n && Math.random() < B.den * .3) setPlant(i, n); else if (Math.random() < B.den * .006) autoPlant(i, 2); }
  const p = W.pl[i] && PLANTS[W.pl[i]]; if (p && p.nest && Math.random() < .1 && W.rules.birth && (spCount.get(p.nest) || 0) < spCap(SP.get(p.nest)) && W.cr.length < W.cap) spawn(p.nest, i % W.w + .5, (i / W.w | 0) + .7);
}
let tAcc = 0, slowT = 0, migT = 10, fogged = false, histT = 0;
function simStep(dt) {
  W.t += dt; regrid(); if ((slowT -= dt) <= 0) { slowT = 1; recount(); const by = new Map(W.towns.map(t => [t.id, (t.veh = [], t.mem = [])])); for (const c of W.cr) if (c.sid) { const m = by.get(c.sid); if (m) { if (c.S.sp.veh) { const t = town(c.sid); (t.veh ||= []).push(c); } else m.push(c); } else c.sid = 0; } for (const t of W.towns.slice()) updTown(t, 1), updVehicles(t); updRealms(); updLairs(); updSiegeWorld(); updSociety(); updAnlagen(); updFirmen(); updNatur(); for (const t of W.towns) updViertel(t); updBahn(); updKrieg(); updLand(); worldEvents(); }
  for (let k = 0, n = W.cr.length; k < n; k++) { const c = W.cr[k]; if (!c.dead) updCreature(c, dt); } if (W.cr.some(c => c.dead)) W.cr = W.cr.filter(c => !c.dead);
  moveTrains(dt); tAcc += W.n * dt * .055; while (tAcc > 1) { tAcc--; tileTick(ri(W.n)); } updFires(dt); updCells(dt); for (let k = W.jobs.length - 1; k >= 0; k--) { const j = W.jobs[k]; if ((j.t -= dt) <= 0) { W.jobs.splice(k, 1); j.f(); } }
  for (let k = W.items.length - 1; k >= 0; k--) { if (Math.random() > dt * .6) continue; const it = W.items[k], c = nearest(it.x, it.y, 2.2, c => c.S.sp.civ && c.age > 12 && c.id !== W.ctl); if (c && giveItem(c, it.n)) W.items.splice(k, 1); }
}
function worldEvents() {
  if (kampAn()) W.mana = Math.min(godMax(), (W.mana || 0) + duN() * .025); else if (W.mode === 'profi') W.mana = Math.min(godMax(), (W.mana || 0) + .5 + civCount * .012 + W.faiths.reduce((a, f) => a + (f.n || 0), 0) * .008);
  if ((histT -= 1) <= 0) { histT = 6; W.hist.push([Math.round(W.t), civCount, W.cr.length - civCount - vehCount]); if (W.hist.length > 200) W.hist.splice(0, 60); }
  if (W.rules.migrate && (migT -= 1) <= 0) { migT = 7; const an = W.cr.length - civCount - vehCount; if (an < Math.max((W.cfg?.animals || 200) * 1.05, W.cap * .46) && (W.cfg?.animals ?? 1) > 0) { const L = SPECIES.filter(s => !s.civ && !s.veh && s.ep.includes(W.ep) && (spCount.get(s.name) || 0) < 2); for (let k = 0; k < 6; k++) { const s = L.length && Math.random() < .8 ? pick(L) : pick(SPECIES.filter(s => !s.civ && !s.veh && s.ep.includes(W.ep))); let i = -1; for (let q = 0; q < 50 && i < 0; q++) { const j = ri(W.n); if (habFits(s, j)) i = j; } if (i >= 0) { const n = s.diet === 'c' ? 2 : 2 + ri(3); for (let q = 0; q < n; q++) spawn(s.name, i % W.w + rnd(1), (i / W.w | 0) + rnd(1), { sex: q % 2 }); break; } } } }
  if (W.rules.weather && Math.random() < .035 && W.cells.filter(c => !c.pw).length < 4) { const x = rnd(W.w), y = rnd(W.h), k = BIOMES[W.bio[idx(x, y)]].k, se = season(); const n = k === 'u' ? pick(['Sandsturm', 'Hitzewelle', 'Sonnenschein']) : k === 'e' || (k === 't' || k === 'n') && se === 3 ? pick(['Schnee', 'Schnee', 'Blizzard', 'Polarlicht']) : k === 'v' ? pick(['Ascheregen', 'Gewitter']) : pick(['Regen', 'Regen', 'Regen', 'Nebel', 'Sonnenschein', 'Gewitter', 'Sturm', 'Hagel']); addWeather(n, x, y, rnd(9, 17), rnd(25, 50)); }
  if (W.rules.disaster && W.t > 60 && Math.random() < .006 * modF().dis) { const kn = pick(['Erdbeben', 'Meteor', 'Tornado', 'Heuschreckenplage', 'Dürre', 'Meteorschauer', 'Vulkanausbruch', 'Seuche']), p = POWERS.find(p => p.n === kn), x = rnd(4, W.w - 4), y = rnd(4, W.h - 4); logEv(`Naturkatastrophe: ${p.n}!`, x, y, 1); castPower(p, x, y); }
}

/* ---------- Wetterzonen ---------- */
function addWeather(n, x, y, r, t) { if (n === 'Klarer Himmel') { W.cells = W.cells.filter(c => c.pw || Math.hypot(c.x - x, c.y - y) > c.r + r * .5); return; } W.cells.push({ w: n, x, y, r, t, t0: t, vx: rnd(-.35, .35), vy: rnd(-.18, .18) }); if (W.cells.length > 24) W.cells.shift(); }
function updCells(dt) {
  fogged = false; for (let k = W.cells.length - 1; k >= 0; k--) {
    const c = W.cells[k]; c.t -= dt; c.age = (c.age || 0) + dt; if (c.t <= 0) { W.cells.splice(k, 1); continue; }
    if (c.pw) { if (c.mv) { c.vx = clamp(c.vx + rnd(-3, 3) * dt, -c.mv, c.mv); c.vy = clamp(c.vy + rnd(-3, 3) * dt, -c.mv, c.mv); c.x = clamp(c.x + c.vx * dt, 1, W.w - 1); c.y = clamp(c.y + c.vy * dt, 1, W.h - 1); } if ((c.nx = (c.nx || 0) - dt) <= 0) { c.nx = .4; const p = POWERS.find(p => p.n === c.pw); if (p) applyFx(p.fx, c.x, c.y, p.r, { ...p, vis: p.vis === 'smoke' ? 'none' : p.vis }, .4); } continue; }
    c.x += c.vx * dt; c.y += c.vy * dt; const n = c.r * c.r * 3.1 * dt * .12, w = c.w; let q = Math.floor(n) + (Math.random() < n % 1 ? 1 : 0);
    while (q-- > 0) { const a = rnd(6.283), r = Math.sqrt(Math.random()) * c.r, x = c.x + Math.cos(a) * r, y = c.y + Math.sin(a) * r; if (!inb(x, y)) continue; const i = idx(x, y);
      if (w === 'Regen' || w === 'Gewitter') { W.wet[i] = 200; W.veg[i] = Math.min(255, W.veg[i] + 26); W.fire[i] = 0; if (W.over[i] === OV.farm) dirty(i); } else if (w === 'Schnee' || w === 'Blizzard') { W.snow[i] = Math.min(255, W.snow[i] + 110); W.fire[i] = 0; if (w === 'Blizzard' && W.H[i] < SHORE && W.H[i] > SEA) W.over[i] = OV.ice; dirty(i); } else if (w === 'Hagel') { W.veg[i] = Math.max(0, W.veg[i] - 60); if (W.over[i] === OV.farm) dirty(i); } else if (w === 'Hitzewelle') { W.veg[i] = Math.max(0, W.veg[i] - 40); if (W.snow[i] || W.over[i] === OV.ice) { W.snow[i] = 0; if (W.over[i] === OV.ice) W.over[i] = 0; dirty(i); } if (Math.random() < .008) ignite(i); } else if (w === 'Sonnenschein') { W.veg[i] = Math.min(255, W.veg[i] + 30); if (W.over[i] === OV.farm) dirty(i); } else if (w === 'Sandsturm') { if (['w', 's'].includes(BIOMES[W.bio[i]].k) && isLand(i) && Math.random() < .12) setBio(i, BI.u); } else if (w === 'Sturm') { if (W.pl[i] && PLANTS[W.pl[i]].val === 'wood' && Math.random() < .05) setPlant(i, 0); } else if (w === 'Saurer Regen') { if (W.pl[i] && PLANTS[W.pl[i]].burn && Math.random() < .15) setPlant(i, Math.random() < .3 && PLANTS[W.pl[i]].val === 'wood' ? PI['Toter Baum'] : 0); W.veg[i] = 0; } else if (w === 'Ascheregen') { if (!W.over[i] && isLand(i) && Math.random() < .3) W.over[i] = OV.ash, dirty(i); W.veg[i] = Math.min(255, W.veg[i] + 10); } else if (w === 'Regenbogen') W.veg[i] = 255; }
    if (w === 'Gewitter' && Math.random() < .16 * dt * c.r / 8) { const a = rnd(6.283), r = rnd(c.r); applyFx({ dmg: 60, fire: .5, build: 25 }, c.x + Math.cos(a) * r, c.y + Math.sin(a) * r, 1, { vis: 'bolt', c: '#fff3a0' }); }
    if ((c.nx = (c.nx || 0) - dt) <= 0) { c.nx = 1; near(c.x, c.y, c.r, o => { const S = o.S; if (w === 'Hagel') hurt(o, rnd(3), null, 'Hagel'); else if (w === 'Saurer Regen') hurt(o, 1.4, null, 'Säure'); else if (w === 'Blizzard' && !S.f.has('coldproof') && !/[et]/.test(S.sp.hab)) { hurt(o, 1.2, null, 'erfroren'); o.slow = 1.5; if (Math.random() < .04) o.frz = 2.5; } else if (w === 'Hitzewelle' && S.sp.hab === 'e') hurt(o, 2, null, 'Hitze'); else if (w === 'Hitzewelle') o.hun = Math.min(100, o.hun + .4); else if (w === 'Sandsturm' || w === 'Nebel') o.slow = 1.2; else if (w === 'Sturm') { if (S.sp.size < 5) { const x = o.x + rnd(-.8, 1.2), y = o.y + rnd(-.5, .5); if (passable(o, x, y)) o.x = x, o.y = y; } } else if (w === 'Blutmond') { if (!S.sp.civ && S.sp.diet !== 'h' && Math.random() < .03) { o.hun = 90; const e = nearest(o.x, o.y, 6, e => e !== o && e.sp !== o.sp); if (e) o.tgt = e.id; } } else if (w === 'Polarlicht') { o.hp = Math.min(S.hp, o.hp + 2); if (Math.random() < .001) giveTrait(o, 'Magiebegabt'); } else if (w === 'Regenbogen') { o.cd -= 3; o.hp = Math.min(S.hp, o.hp + 1); } }); if (w === 'Nebel') fogged = true; }
  }
}

/* ---------- Kräfte ---------- */
function castPower(p, x, y) {
  const f = p.fx; if (f.sea) { for (let i = 0; i < W.n; i++) { const a = W.H[i]; W.H[i] = clamp(a - f.sea, 0, 1); if (a >= SHORE && W.H[i] < SHORE) { if (W.pl[i] && !PLANTS[W.pl[i]].water) W.pl[i] = 0; W.over[i] = 0; const b = W.blds.get(W.bAt[i]); if (b) razeBuilding(b); } if (a < SHORE && W.H[i] >= SHORE && W.over[i] === OV.ice) W.over[i] = 0; } if (typeof markAll === 'function') markAll(); return; }
  if (p.dur > 0) { W.cells.push({ pw: p.n, x, y, r: p.r, t: p.dur, t0: p.dur, mv: p.move || 0, vx: rnd(-1, 1), vy: rnd(-1, 1), c: p.c, vis: p.vis }); return; }
  const n = Math.max(1, p.hits | 0), a = rnd(6.283); for (let k = 0; k < n; k++) { let X = x, Y = y; if (n > 1) { if (p.line) { const q = (k / (n - 1) - .5) * p.spread * 2; X += q; Y += Math.sin(a) * q * .3; } else { const b = rnd(6.283), r = Math.sqrt(Math.random()) * p.spread; X += Math.cos(b) * r; Y += Math.sin(b) * r; } } const fall = p.vis === 'meteor' ? .55 : 0, dl = k * (p.line ? .07 : .13); W.jobs.push({ t: dl, f: () => { if (fall) addFx({ v: 'fall', x: X, y: Y, r: p.r, c: p.c, life: fall }); W.jobs.push({ t: fall, f: () => applyFx(f, X, Y, p.r, p) }); } }); }
}
function applyFx(f, x, y, r, p = {}, dt = 1) {
  if (p.vis && p.vis !== 'none') addFx({ v: p.vis === 'meteor' ? 'boom' : p.vis, x, y, r, c: p.c || '#ffd24a', life: p.vis === 'bolt' ? .3 : p.vis === 'beam' ? .3 : .7 }); if (f.shake && typeof shake === 'function') shake(f.shake); if (typeof sfx === 'function' && p.vis && dt === 1) sfx(p.vis);
  const need = f.h || f.fire || f.build || f.biome || f.plant || f.over || f.clear || f.grow || f.wet || f.dry || f.snow || f.douse || f.rough || f.repair || f.freeze || f.cone; const bio = f.biome ? BI[f.biome] ?? BIOMES.findIndex(b => b.n === f.biome) : -1;
  if (need) disc(x, y, Math.max(.7, r), (i, X, Y, d) => { const q = 1 - d * d;
    if (f.h) setH(i, W.H[i] + f.h * q); if (f.rough) setH(i, W.H[i] + rnd(-f.rough, f.rough) * .5); if (f.cone) { setH(i, d < .22 ? .84 : Math.max(W.H[i], .92 - d * .5)); W.pl[i] = 0; W.over[i] = d < .24 || hash(X, Y, W.t | 0) > .86 && d < .85 ? OV.lava : OV.ash; dirty(i); }
    if (bio >= 0 && Math.random() < 1.2 - d * .7) { if (isLand(i) || f.biome === 'e') setBio(i, bio); if (f.biome === 'e' && W.H[i] < SHORE) W.over[i] = OV.ice, dirty(i); if (f.biome === 'u' && W.pl[i] && Math.random() < .5) setPlant(i, 0); }
    if (f.clear && Math.random() < f.clear) setPlant(i, 0); if (f.fire && Math.random() < f.fire * dt) { W.wet[i] = 0; ignite(i); } if (f.douse) { if (W.fire[i]) W.fire[i] = 0; if (W.over[i] === OV.lava) W.over[i] = OV.ash, dirty(i); } if (f.wet) W.wet[i] = 220, W.veg[i] = Math.min(255, W.veg[i] + 60); if (f.dry) W.veg[i] = 0, W.wet[i] = 0; if (f.snow) { W.snow[i] = 255; if (W.H[i] < SHORE && W.H[i] > DEEP) W.over[i] = OV.ice; dirty(i); }
    if (f.over === 'lava' && isLand(i)) { W.over[i] = OV.lava; W.pl[i] = 0; const b = W.blds.get(W.bAt[i]); if (b) razeBuilding(b); dirty(i); } if (f.grow) { W.veg[i] = 255; if (W.over[i] === OV.ash) W.over[i] = 0; if (Math.random() < (f.plants || .12)) autoPlant(i, f.plants ? 5 : 2); dirty(i); } if (f.plant && Math.random() < .5) setPlant(i, PI[f.plant] || 0);
    const b = W.blds.get(W.bAt[i]); if (b) { if (f.build) hitBld(b, f.build * dt * (.5 + q * .5)); if (f.repair) { b.hp = BUILD_HP[b.kind]; b.prog = 1; dirty(i); } } });
  near(x, y, Math.max(.9, r), (c, d) => { const s = c.S.sp; if (f.only === 'tiere' && (s.civ || s.veh) || f.only === 'voelker' && !s.civ) return; const q = 1 - .5 * d / Math.max(.9, r);
    if (f.heal) c.hp = Math.min(c.S.hp, c.hp + f.heal), c.poi = 0, c.burn = 0; if (f.cure && c.tr.some(t => t === 'Pest' || t === 'Verflucht')) c.tr = c.tr.filter(t => t !== 'Pest' && t !== 'Verflucht'), restat(c); if (f.trait) giveTrait(c, f.trait); if (f.untrait) c.tr = [], restat(c); if (f.item) { c.force = 1; giveItem(c, f.item); c.force = 0; } if (f.freeze && !c.S.f.has('coldproof')) c.frz = Math.max(c.frz || 0, f.freeze); if (f.poison && !c.S.f.has('immune')) c.poi = f.poison;
    if (f.push) { const l = d || .1, k = f.push * dt * q * .5; const nx = clamp(c.x + (c.x - x) / l * k, .2, W.w - .2), ny = clamp(c.y + (c.y - y) / l * k, .2, W.h - .2); if (f.push > 0 || d > .6) c.x = nx, c.y = ny; c.tx = undefined; } if (f.baby) { if (c.age < c.S.life * .8 && Math.random() < .5) baby(c); } if (f.hunger) c.hun = Math.min(100, c.hun + f.hunger); if (f.older) c.age += f.older; if (f.scare) c.flee = 5, c.fx = c.x - x, c.fy = c.y - y, c.tgt = 0; if (f.disarm && Object.keys(c.it).length) { for (const k in c.it) dropItem(c.it[k], c.x + rnd(-.5, .5), c.y); c.it = {}; restat(c); } if (f.young) c.age = Math.min(c.age, s.life * .25); if (f.feed) c.hun = 0; if (f.shield) c.shield = f.shield; if (f.equip && s.civ) { const L = ITEMS.filter(i => i.ep.includes(W.ep)); for (const sl of ['w', 'a', 'x']) { const M = L.filter(i => i.slot === sl); if (M.length) { c.force = 1; giveItem(c, pick(M).n); c.force = 0; } } }
    if (f.morph && !s.civ && !s.veh) { const L = SPECIES.filter(o => !o.civ && !o.veh && !o.boss && o.land === s.land && o.name !== c.sp); c.sp = pick(L).name; restat(c); c.hp = c.S.hp; c.age = c.S.sp.life * .25; } if (f.teleport) { for (let k = 0; k < 200; k++) { const X = rnd(W.w), Y = rnd(W.h); if (passable(c, X, Y)) { c.x = X; c.y = Y; c.tx = undefined; c.job = null; break; } } }
    if (f.dmg) hurt(c, f.dmg * dt * q, null, p.n || 'eine Kraft'); });
  if (f.spawn) for (let k = 0; k < (f.n || 1); k++) { let n = f.spawn; if (n === '*') { const L = SPECIES.filter(s => !s.civ && !s.veh && s.ep.includes(W.ep) && habFits(s, idx(clamp(x, 0, W.w - 1), clamp(y, 0, W.h - 1)))); if (!L.length) break; n = pick(L).name; } spawn(n, clamp(x + rnd(-1, 1) * r * .6, 0, W.w - .1), clamp(y + rnd(-1, 1) * r * .6, 0, W.h - .1), { age: SP.get(n).life * .3 }); }
  if (f.fn && FXF[f.fn]) FXF[f.fn](x, y, r); if (f.pol) doPol(f.pol, x, y); if (f.squad || f.veh || f.monsters || f.lair || f.bandits || f.bay || f.colony) extraFx(f, x, y, r);
  if (f.weather) addWeather(f.weather, x, y, Math.max(3, r * 1.5), 30);
  if (f.pullItems) for (const it of W.items) { const d = Math.hypot(it.x - x, it.y - y); if (d < r && d > .3) it.x += (x - it.x) / d * 9 * dt, it.y += (y - it.y) / d * 9 * dt; }
  if (f.harvest) disc(x, y, r, i => { if (W.over[i] === OV.farm) W.veg[i] = 255, dirty(i); });
  if (f.loot) for (const t of W.towns) if (Math.hypot(t.x - x, t.y - y) < r + 6) t.food *= 1 - f.loot; if (f.joy) for (const t of W.towns) if (Math.hypot(t.x - x, t.y - y) < r + 6) t.happy = Math.min(100, t.happy + f.joy); if (f.rob) for (const t of W.towns) if (Math.hypot(t.x - x, t.y - y) < r + 6) t.gold = 0;
  const ts = f.wood || f.res || f.gold || f.revolt || f.war || f.peace || f.tech || f.law ? W.towns.filter(t => Math.hypot(t.x - x, t.y - y) < r + 6) : null; if (ts) { if (!ts.length) typeof toast === 'function' && toast('Keine Siedlung in der Nähe. Ziele auf einen Ort.'); for (const t of ts) { if (f.res) t.food += f.res; if (f.wood) t.wood += f.wood, t.stone += f.wood / 2; if (f.gold) t.gold += f.gold, t.happy += 8; if (f.revolt) revolt(t); if (f.tech) { t.tech += 260 + t.ep * 130; t.stage = Math.max(t.stage, 1); logEv(`Geistesblitz in ${t.name}!`, t.x, t.y, 1); } if (f.law) { newLaw(t); toast(`${t.name}: ${t.laws[t.laws.length - 1]}`); } if (f.war) doPol('warr', t.x, t.y); if (f.peace) doPol('peace', t.x, t.y); } }
}
