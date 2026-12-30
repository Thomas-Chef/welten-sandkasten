// Spielmodi (Anfänger, Fortgeschritten, Profi), Aufgaben, Göttermacht und Grundlage für Kampagnen
const MODI = {
  leicht: { n: 'Anfänger', d: 'Weniger Werkzeuge, Aufgaben erklären das Spiel. Die Welt bleibt friedlich, Nahrung reicht länger.' },
  mittel: { n: 'Fortgeschritten', d: 'Alle Werkzeuge ohne Grenzen. Kriege, Banditen und Aufstände gehören dazu.' },
  profi: { n: 'Profi', d: 'Jedes Werkzeug kostet Göttermacht. Dazu Naturkatastrophen, mehr Hunger und schwere Ziele.' },
};
const mode = () => MODI[W?.mode] ? W.mode : 'mittel';
UI.mode = null; UI.tasks = true;

/* ---------- Was Anfänger sehen ---------- */
const EASY = {
  tabs: ['land', 'bio', 'plant', 'sp', 'pow', 'boss', 'wea', 'bld'],
  chips: { pow: ['Magnet', 'Zerstörung', 'Wetter', 'Natur', 'Hilfe', 'Segen', 'Firmen', 'Eisenbahn', 'Eigene'], bld: ['Gebiete', 'Dienste', 'Freizeit', 'Firmen', 'Verkehr', 'Siedlung', 'Monumente'] },
  no: new Set(['l:Schützengraben', 'l:Stacheldraht', 'l:Panzersperre', 'l:Drahtzaun', 'l:Einebnen', 'l:Aufrauen', 'l:Krater', 'k:Zugüberfall', 'k:Gleise sprengen']),
};
const seeTabs = () => kampAn() ? TABS.filter(t => foTab(t[0])) : mode() === 'leicht' ? TABS.filter(t => EASY.tabs.includes(t[0])) : TABS;
const seeChips = tab => kampAn() ? CHIPS[tab]?.filter(c => foChip(tab, c)) : mode() === 'leicht' && EASY.chips[tab] ? CHIPS[tab]?.filter(c => EASY.chips[tab].includes(c)) : CHIPS[tab];
const seeTool = t => kampAn() ? foHat(t) : mode() !== 'leicht' || !EASY.no.has(t.id) && (!EASY.chips[UI.tab] || EASY.chips[UI.tab].includes(t.grp));

/* ---------- Göttermacht (nur Profi) ---------- */
const GOD = { chk: 0, last: 0, warn: 0 };
function toolCost(t, first = true) { // Preis einer Benutzung; first = Antippen, sonst Weiterziehen
  const id = t.id, k = id.slice(0, 2); if (id === 'k:Prophet senden' && kampAn() && !duN()) return 0;
  if (k === 's:') { const s = SP.get(id.slice(2)); if (s.boss) return 50; return Math.round((s.civ ? 6 : s.veh ? 14 : 2 + Math.min(12, s.size * .6)) * UI.count); }
  if (k === 'w:') return Math.round((5 + UI.size) * Math.sqrt(UI.wdur / 45)); if (k === 'i:') return 6; if (k === 't:') return first ? 8 : 1;
  if (k === 'h:') return id.startsWith('h:g_') ? 60 : id === 'h:acker' || id === 'h:mauer' ? 3 : MONU[id.slice(2)] ? 70 : 18;
  if (k === 'k:') { const p = POWERS.find(p => p.n === id.slice(2)); if (!p) return 10; const f = p.fx; if (f.kost) return f.kost; if (p.hold) return 5; if (f.sea) return 120; if (/^ww/.test(f.fn || '') || p.n === 'Weltkrieg') return 90; if (p.n === 'Neues Stadtviertel') return 60; return Math.round(clamp(8 + p.r + Math.min(30, (f.dmg || 0) / 10) + p.hits + p.dur * .4 + (f.pol || f.fn ? 8 : 0), 8, 100)); }
  return Math.max(1, Math.round(UI.size * (first ? 1 : .25)));
}
const paid = () => mode() === 'profi' || kampAn(), godN = () => kampAn() ? 'Glaubenspunkte' : 'Göttermacht';
const manaMax = () => Math.round(godMax());
function pay(n) { if (!paid()) return true; GOD.last = 0; if (W.mana < n) { if (performance.now() - GOD.warn > 2500) { GOD.warn = performance.now(); toast(`Zu wenig ${godN()}: ${Math.ceil(n)} nötig, ${Math.floor(W.mana)} vorhanden.`); } return false; } W.mana -= n; GOD.last = n; return true; }
function refund() { if (paid() && GOD.last) { W.mana = Math.min(manaMax(), W.mana + GOD.last); GOD.last = 0; } }
// Scheitert eine Kraft („Tippe auf eine Siedlung“), gibt es die Göttermacht zurück
const FX_OK = /steht jetzt|ziehen von|überfallen|nehmen Kurs|^Kopfgeld auf|versorgt jetzt|verlässt|kehrt heim/;
const guard = f => (...a) => { GOD.chk = 1; try { return f(...a); } finally { GOD.chk = 0; } };
doPol = guard(doPol); extraFx = guard(extraFx); for (const k in FXF) FXF[k] = guard(FXF[k]);
const WARLIKE = /^k:(Kriegsruf|Reich in den Krieg|Weltkrieg|Heiliger Krieg|Erster Weltkrieg|Zweiter Weltkrieg|Belagerung beginnen|Bürgerkrieg|Front eröffnen|Aufstand|Putsch|Zwietracht säen)$/;
const toolStart = (t, first, n) => { if (kampAn() && WARLIKE.test(t.id)) { toast('In der Kampagne beginnen Kriege nur durch die Geschichte.'); return null; } const ok = pay(first ? toolCost(t) : toolCost(t, false) * (n + 1)); return ok ? { nid: W.nid } : null; };
function toolEnd(t, first, s) {
  const k = t.id.slice(0, 2); if ((k === 's:' || k === 'h:' && t.id !== 'h:acker') && W.nid === s.nid) return refund();
  if (first) { const z = W.qz; for (const key of [k, t.id, k + (t.grp || '')]) z[key] = (z[key] || 0) + 1; }
}
// Knöpfe im Auswahlfenster kosten im Profi-Modus ebenfalls
const ACT = { Heilen: 10, Auslöschen: 15, Aufwerten: 12, Krieg: 25, Frieden: 25, Bündnis: 25, Verschwörung: 20, Aufdecken: 15, 'Lager auflösen': 25, Sabotieren: 12, 'Freiheit erklären': 25, 'Eskorte schicken': 15, 'Belagerung aufheben': 20, 'Soldaten schicken': 15, 'Überfall auslösen': 20, 'Ein Wagen mehr': 10 };
$('insp').addEventListener('click', e => { const b = e.target.closest?.('.btn'), c = b && ACT[b.textContent]; if (kampAn() && b?.textContent === 'Krieg') { e.stopPropagation(); return toast('In der Kampagne beginnen Kriege nur durch die Geschichte.'); } if (c && paid()) { if (!pay(c)) { e.stopPropagation(); e.preventDefault(); } else toast(`${b.textContent}: ${c} ${godN()}`); } }, true);

/* ---------- Ziele: Bausteine für Aufgaben und Missionen ----------
   Ein Ziel ist { art, n, txt, tipp, tab, chip, lohn, ... }. Jede Art liefert den aktuellen Stand, erfüllt ist sie ab n. */
const sumT = f => W.towns.reduce((a, t) => a + f(t), 0), maxT = f => W.towns.reduce((a, t) => Math.max(a, f(t)), 0);
const ZIEL = {
  bewohner: { f: () => civCount, t: z => `${z.n} Bewohner` },
  tiere: { f: () => W.cr.length - civCount - vehCount, t: z => `${z.n} Tiere` },
  orte: { f: () => W.towns.length, t: z => z.n === 1 ? 'Ein Ort' : `${z.n} Orte` },
  ortgroesse: { f: () => maxT(t => t.pop), t: z => `Ein Ort mit ${z.n} Bewohnern` },
  stufe: { f: () => maxT(t => t.stage), t: z => `Ein Ort wird: ${STAGES[z.n][1]}` },
  gebaeude: { f: z => { let n = 0; for (const b of W.blds.values()) if (b.kind === z.was && b.prog >= 1) n++; return n; }, t: z => `${z.n} × ${BUILD_N[z.was]}` },
  gold: { f: () => Math.floor(sumT(t => t.gold)), t: z => `${z.n} Gold in den Kassen` },
  glaeubige: { f: () => W.kamp ? duN() : W.faiths.reduce((a, f) => a + (f.n || 0), 0), t: z => `${z.n} Gläubige` },
  warten: { f: () => Math.floor((W.t - (W.kamp?.t0 || 0)) / YEAR), t: z => z.n === 1 ? 'Ein Jahr vergeht' : `${z.n} Jahre vergehen` },
  schatten: { f: z => { const n = W.cr.filter(c => c.st && !c.dead).length; return n ? Math.max(0, z.n - n) : z.n; }, t: z => `Besiege ${z.n} Angreifer` },
  zuege: { f: () => W.trains.length, t: () => 'Ein Zug fährt' },
  front: { f: () => { if (W.fronts.length) W.qz.front = 1; return W.qz.front || 0; }, t: () => 'Eine Front entsteht' },
  lager: { f: () => W.t - (W.kamp?.t0 || 0) > 4 && !campsOf().length ? 1 : 0, t: () => 'Kein Banditenlager mehr' },
  heimat: { f: () => { const t = heim(); if (t && !W.kamp.rid) W.kamp.rid = t.rid; return !t || t.rid !== W.kamp.rid ? 1 : 0; }, t: () => 'Dein Heimatort fällt' },
  reich: { f: () => W.realms.reduce((a, r) => Math.max(a, realmTowns(r).length), 0), t: z => `Ein Reich mit ${z.n} Orten` },
  epoche: { f: () => maxT(t => t.ep), t: z => `Ein Ort erreicht: ${EPOCHS[z.n].n}` },
  jahre: { f: () => Math.floor(W.t / YEAR), t: z => `Jahr ${z.n + 1} erreichen` },
  frieden: { f: () => W.realms.some(a => W.realms.some(b => a.id < b.id && atWar(a, b))) ? 0 : 1, t: () => 'Kein Krieg zwischen den Reichen' },
  werkzeug: { f: z => W.qz[z.was] || 0, t: z => `${z.n}-mal benutzen` },
  karte: { f: () => { const z = W.qz; z.cx ??= cam.x; z.cy ??= cam.y; if (Math.hypot(cam.x - z.cx, cam.y - z.cy) > 3) z.kar = 1; return z.kar || 0; }, t: () => 'Die Karte verschieben' },
  zoom: { f: () => { W.qz.cz ??= cam.z; if (Math.abs(Math.log(cam.z / W.qz.cz)) > .2) W.qz.zo = 1; return W.qz.zo || 0; }, t: () => 'Zoomen' },
  antippen: { f: () => { if (sel?.t) W.qz.tip = 1; return W.qz.tip || 0; }, t: () => 'Einen Ort antippen' },
  steuern: { f: () => { if (W.ctl) W.qz.ctl = 1; return W.qz.ctl || 0; }, t: () => 'Ein Wesen selbst steuern' },
  // Für Niederlagen
  ausgestorben: { f: () => { if (civCount) W.qz.leben = 1; return W.qz.leben && !civCount ? 1 : 0; }, t: () => 'Dein Volk stirbt aus' },
  zeit: { f: () => Math.floor(W.t / YEAR), t: z => z.n === 1 ? 'Mehr als ein Jahr vergeht' : `Mehr als ${z.n} Jahre vergehen` },
};
const stand = z => ZIEL[z.art].f(z), geschafft = z => stand(z) >= (z.n ?? 1), zielTxt = z => z.txt || ZIEL[z.art].t({ n: 1, ...z });
const TASKS = {
  leicht: [
    { art: 'karte', n: 1, txt: 'Verschiebe die Karte', tipp: 'Ziehe mit einem Finger über die Welt.', hand: 1 },
    { art: 'zoom', n: 1, txt: 'Zoome heran oder hinaus', tipp: 'Mit zwei Fingern oder rechts mit Plus und Minus.' },
    { art: 'bewohner', n: 6, txt: 'Setze 6 Bewohner ab', tipp: 'Wähle unten bei „Wesen“ ein Volk und tippe auf grünes Land.', tab: 'sp', chip: 'Völker' },
    { art: 'orte', n: 1, txt: 'Warte, bis sie einen Ort gründen', tipp: 'Oben rechts läuft die Zeit auf Wunsch schneller.' },
    { art: 'werkzeug', was: 'p:', n: 1, txt: 'Pflanze Bäume', tipp: 'Wähle einen Baum und ziehe den Finger über das Land.', tab: 'plant', chip: 'Bäume' },
    { art: 'werkzeug', was: 'w:Regen', n: 1, txt: 'Lass es regnen', tipp: 'Regen macht die Felder fruchtbar. Wähle „Regen“ und tippe auf die Karte.', tab: 'wea' },
    { art: 'antippen', n: 1, txt: 'Tippe deinen Ort an', tipp: 'Lege zuerst das Werkzeug ab: Tippe links unten auf die Hand.', hand: 1 },
    { art: 'ortgroesse', n: 15, txt: 'Lass den Ort auf 15 Bewohner wachsen', tipp: 'Mehr Bewohner, Regen und Nahrung helfen dabei.' },
    { art: 'werkzeug', was: 'h:', n: 1, txt: 'Baue etwas neben den Ort', tipp: 'Zum Beispiel einen Brunnen, eine Feuerwehr oder ein ganzes Gebiet.', tab: 'bld' },
    { art: 'steuern', n: 1, txt: 'Steuere selbst ein Wesen', tipp: 'Lege das Werkzeug ab, tippe ein Wesen an und wähle „Steuern“.', hand: 1 },
  ],
  profi: [
    { art: 'orte', n: 1, txt: 'Gründe den ersten Ort', lohn: 30 }, { art: 'bewohner', n: 40, lohn: 40 }, { art: 'orte', n: 3, lohn: 50 }, { art: 'glaeubige', n: 25, lohn: 50 },
    { art: 'stufe', n: 4, lohn: 60 }, { art: 'jahre', n: 50, txt: 'Halte 50 Jahre durch', lohn: 80 }, { art: 'reich', n: 4, lohn: 80 }, { art: 'bewohner', n: 200, lohn: 120 }, { art: 'stufe', n: 6, lohn: 150 },
  ],
};

/* ---------- Anzeige und Takt ---------- */
let qKey = '';
const curTask = () => kampAn() ? null : TASKS[mode()]?.[W.qi[mode()] || 0];
function goTask(z) { if (z.art === 'forsche' || z.art === 'forschauf') return openForschung(z.was); if (z.art === 'schatten') { const c = W.cr.find(c => c.st && !c.dead); return c && lookAt(c.x, c.y); } if (z.art === 'lager') { const b = campsOf()[0]; return b && lookAt(b.x, b.y); } if (z.hand) { setTool(null); return; } if (!z.tab) return; UI.tab = z.tab; UI.q = ''; if (CHIPS[z.tab]) UI.chip[z.tab] = z.chip || 'Alle'; UI.open = false; drawTabs(); drawTray(); }
function drawQuest() {
  const Q = $('quest'), m = mode(), S = stepOf(), z = UI.tasks ? curTask() : null, mz = S ? S.ziele.find(z => !geschafft(z)) : null, s = z || mz, p = paid() ? [Math.floor(W.mana), manaMax()] : null, st = s ? Math.min(stand(s), s.n ?? 1) : 0;
  const key = JSON.stringify([m, p, kampAn() && [duN(), foEk(), foSet().size], s && zielTxt(s), st]); if (key === qKey) return; qKey = key; Q.hidden = !p && !s; const row = [];
  if (p) row.push(h('div', { class: 'mana', role: 'img', 'aria-label': `${godN()} ${p[0]} von ${p[1]}` }, h('i', { style: `width:${p[0] / p[1] * 100}%` }), h('span', {}, `${godN()} ${p[0]} von ${p[1]}${kampAn() ? `, ${duN()} Gläubige` : ''}`)));
  if (s) row.push(h('div', { class: 'row nw' }, h('button', { class: 'grow qt', onclick: () => mz ? openMission() : openMode() }, h('b', {}, zielTxt(s) + ((s.n ?? 1) > 1 ? ` (${st} von ${s.n})` : '')), s.tipp ? h('span', {}, s.tipp) : null), m === 'leicht' && z ? null : s.tab || s.hand || ['schatten', 'lager', 'forsche', 'forschauf'].includes(s.art) ? btn('Zeigen', () => goTask(s), 's') : null));
  if (m === 'leicht' && z) row.push(h('div', { class: 'row nw' }, s.tab || s.hand ? btn('Zeigen', () => goTask(s), '') : null, btn('Weiter', () => { W.qi.leicht = (W.qi.leicht || 0) + 1; modTick(); }), btn('Einführung überspringen', skipTut)));
  if (kampAn()) row.push(foZeile(s));
  Q.replaceChildren(...row); document.body.style.setProperty('--q', Q.hidden ? '0px' : Q.offsetHeight + 4 + 'px');
}
function skipTut() { W.qi.leicht = TASKS.leicht.length; UI.tut = 1; prefs(); qKey = ''; drawQuest(); hint(); toast('Die Einführung findest du jederzeit im Menü unter „Spielmodus“.'); }
// Hebt hervor, was als Nächstes zu tippen ist: erst die Gruppe, dann das Werkzeug, dann die Karte
function hint() {
  for (const e of document.querySelectorAll('.hint')) e.classList.remove('hint'); const ring = $('hring'), z = UI.tasks && (kampAn() ? stepOf()?.ziele.find(z => !geschafft(z)) : mode() === 'leicht' ? curTask() : null); ring.hidden = true; if (!z || W.ctl || D || TALK || !$('modal').hidden) return;
  if (z.art === 'zoom') { for (const e of $('side').children) if (['+', '−'].includes(e.textContent)) e.classList.add('hint'); return; }
  if (z.art === 'forsche' || z.art === 'forschauf') { $('foBtn')?.classList.add('hint'); return; } if (z.el) { const e = document.querySelector(z.el); if (e) e.classList.add('hint'); return; } if (z.hand) { if (UI.tool) $('opts').firstChild?.classList.add('hint'); else if (z.art === 'antippen' && W.towns[0]) ringAt(W.towns[0]); return; } if (!z.tab) return;
  if (UI.tab !== z.tab) { const i = seeTabs().findIndex(t => t[0] === z.tab), e = $('tabs').children[i]; if (e) { e.classList.add('hint'); if (!e.dataset.sc) { e.dataset.sc = 1; e.scrollIntoView({ inline: 'center', block: 'nearest' }); } } return; }
  const want = z.was && z.was.length > 2 ? z.was : null, fit = UI.tool && (!want || UI.tool.id === want || UI.tool.id === 'h:' + want || want === UI.tool.id.slice(0, 2) + (UI.tool.grp || '')) && (z.tab === { s: 'sp', p: 'plant', k: 'pow', w: 'wea', h: 'bld' }[UI.tool.id[0]]);
  if (fit) { const t = kampAn() ? heim() : W.towns[0]; if (t) ringAt(z.tab === 'bld' ? { x: t.x, y: t.y + 4 } : t); return; }
  let e = want && [...$('slots').children].find(e => e.dataset.id === want || e.dataset.id === 'h:' + want); if (!e && z.chip && UI.chip[z.tab] !== z.chip) e = [...$('chips').children].find(e => e.textContent === z.chip); e ||= $('slots').firstChild; if (e?.classList) { e.classList.add('hint'); if (!e.dataset?.sc) { if (e.dataset) e.dataset.sc = 1; e.scrollIntoView?.({ inline: 'center', block: 'nearest' }); } }
}
function ringAt(t) { const [x, y] = w2s(t.x + .5, t.y + .5), r = $('hring'); if (x < 0 || y < 60 || x > VW || y > VH - 200) return; r.hidden = false; r.style.left = x + 'px'; r.style.top = y + 'px'; }
function modTick() {
  if (!W || D) return; if (kampAn()) foTick(); missionTick(); const m = mode(), z = curTask();
  if (z && geschafft(z)) {
    W.qi[m] = (W.qi[m] || 0) + 1; if (z.lohn) W.mana = Math.min(manaMax(), W.mana + z.lohn);
    if (!curTask() && m === 'leicht') { UI.tut = 1; prefs(); } if (UI.tasks) { sfx('glow'); const last = !curTask(); toast(`Geschafft: ${zielTxt(z)}${z.lohn ? `, +${z.lohn} Göttermacht` : ''}`); if (last && $('modal').hidden && !W.ctl) modal('Alle Aufgaben geschafft', [h('p', {}, m === 'leicht' ? 'Du kennst jetzt die Grundlagen. Im Modus Fortgeschritten warten alle Werkzeuge, dazu Kriege, Banditen und Verschwörungen.' : 'Du hast alle Profi-Ziele erreicht. Deine Welt läuft weiter, solange du möchtest.'), h('div', { class: 'row' }, m === 'leicht' ? btn('Zu Fortgeschritten wechseln', () => { setMode('mittel'); closeModal(); }, '') : null, btn('Weiterspielen', closeModal, m === 'leicht' ? 's' : ''))]); }
  }
  if (m === 'profi' && !kampAn()) { if (civCount) W.qz.leben = 1; else if (W.qz.leben) { W.qz.leben = 0; W.mana = Math.max(W.mana, 60); logEv('Dein letztes Volk ist ausgestorben.', undefined, undefined, 1); toast('Mit neuer Göttermacht kannst du von vorn beginnen.'); } }
  drawQuest(); hint();
}
function setMode(m) {
  if (kampAn()) return toast('In der Kampagne ist der Modus festgelegt.');
  W.mode = m; UI.mode = m; modeRules(); if (m === 'profi' && W.mana == null) W.mana = 120; modeUI(); prefs(); modTick();
}
function modeUI() { // Werkzeugleiste an den Modus anpassen
  if (!seeTabs().some(t => t[0] === UI.tab)) UI.tab = 'land'; for (const k in UI.chip) if (UI.chip[k] !== 'Alle' && !seeChips(k)?.includes(UI.chip[k])) UI.chip[k] = 'Alle'; UI.tool = null; qKey = ''; drawTabs(); drawTray();
}
const modeCards = (cur, f) => h('div', { class: 'grid', style: 'grid-template-columns:repeat(auto-fit,minmax(200px,1fr))' }, Object.entries(MODI).map(([k, M]) => { const c = card(M.n, M.d, () => f(k), cur === k); c.setAttribute('aria-pressed', cur === k); return c; }));
function openMode() {
  const m = mode(), L = TASKS[m], i = W.qi[m] || 0;
  modal('Spielmodus', [h('p', { class: 'mut' }, 'Du kannst jederzeit wechseln, deine Welt bleibt erhalten. Beim Wechsel werden Kriege, Banditen, Aufstände und Katastrophen in den Weltregeln passend eingestellt.'), modeCards(m, k => { setMode(k); openMode(); }),
    L && !kampAn() ? h('div', { class: 'sec' }, h('h3', {}, m === 'profi' ? 'Ziele' : 'Einführung'), m === 'leicht' ? h('div', { class: 'row', style: 'margin-bottom:8px' }, btn('Einführung neu starten', () => { W.qi.leicht = 0; W.qz = {}; UI.tasks = true; prefs(); closeModal(); modTick(); }), i < L.length ? btn('Einführung überspringen', () => { skipTut(); closeModal(); }) : null) : null, L.map((z, j) => h('div', { class: 'zrow' + (j < i ? ' ok' : '') }, h('b', {}, zielTxt(z)), h('span', {}, j < i ? 'geschafft' : j === i ? 'jetzt' : z.lohn ? `+${z.lohn}` : ''))), h('div', { class: 'row', style: 'margin-top:8px' }, tog('Am Rand anzeigen', UI.tasks, v => { UI.tasks = v; prefs(); drawQuest(); }), i < L.length ? btn('Diese überspringen', () => { W.qi[m] = i + 1; modTick(); openMode(); }) : null)) : null,
    m === 'profi' ? h('p', { class: 'mut', style: 'margin-top:10px' }, 'Göttermacht wächst mit der Zeit. Je mehr Bewohner und Gläubige du hast, desto schneller. Was ein Werkzeug kostet, steht unten neben seinem Namen.') : null]);
}
