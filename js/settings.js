// Einstellungen: welche Meldungen am Rand erscheinen, und 50 Speicherplätze
const MSG = {
  orte: ['Orte', 'Gründungen, Wachstum, verlassene Orte'], bau: ['Bauten und Fahrzeuge', 'Aufwertungen, Mauern, Stapelläufe'], krieg: ['Kriege und Belagerungen', 'Armeen, Schlachten, Eroberungen, Frieden'],
  raub: ['Banditen und Piraten', 'Überfälle, Lager, Kopfgelder'], reich: ['Reiche und Verschwörungen', 'Herrscher, Bündnisse, Kolonien, Aufstände'], gesetz: ['Gesetze', 'Neue und aufgehobene Gesetze'], glaube: ['Religionen und Kulte', 'Neue Lehren, Wunder, Rituale'],
  zeit: ['Zeitalter und Fortschritt', 'Neue Zeitalter und Kulturen'], natur: ['Katastrophen und Natur', 'Unwetter, Seuchen, Unglücke, Tiere'], leute: ['Einzelne Bewohner', 'Helden, Todesfälle, Abenteuer'],
};
// Reihenfolge zählt: die erste passende Regel gewinnt
const MSG_R = [
  ['natur', /^Es wird |^Naturkatastrophe|Grubenunglück|Ein Bau ist entstanden|Seuche/], ['raub', /Bandit|Pirat|Kopfgeld|Räuber|überfallen|Zugüberfall/], ['gesetz', /beschließt:|hebt ein Gesetz|wurde aufgehoben/],
  ['zeit', /Zeitalter|erreicht: .*Regierung/], ['glaube', /Lehre|Religion|Kult|Glaube|Gläubige|Wunder in|Ritual|bekennt sich|trifft sich heimlich|Tempel|Prophet/],
  ['krieg', /Krieg|Atom|Rakete|Tunnel|Kanalisation|Eindring|Fallschirm|Schächten|Militärgelände|Krise um|rote Telefon|Armee|Belager|Eskorte|Front|Graben|Mauer von .* (stürzt|fällt)|Mineure|wird gebaut|Schlacht|erobert|Friede|Waffenstillstand|zerstört|Soldaten|Kapitulation/],
  ['bau', /Die Burg von|Bauwerk|Bergwerk von|Firma|pleite|versiegt|entdeckt!|Streik|baut:|baut eine größere|Stapellauf|aufgewertet|wertet auf|Stadtmauer|eröffnet|Bahnstrecke|fertig/], ['orte', /wurde gegründet|ist jetzt|ist verlassen|gründen|gründet eine Kolonie|ist entstanden/],
  ['leute', /ist erschienen!|ist besiegt!|plündert|kehrt nicht zurück|starb|ist tot \(|Altersschwäche/], ['reich', /./],
];
const msgKind = txt => MSG_R.find(r => r[1].test(txt))[0];
// 0 aus, 1 wichtige, 2 alle
const MSGS = { lv: Object.fromEntries(Object.keys(MSG).map(k => [k, 1])), max: 3, sec: 4 };
const showMsg = (txt, big) => { const l = MSGS.lv[msgKind(txt)]; return l === 2 || l === 1 && !!big; };
function openMsgs() {
  const N = ['Aus', 'Wichtige', 'Alle'], set = (k, v) => { MSGS.lv[k] = v; prefs(); redraw(); }, all = v => { for (const k in MSG) MSGS.lv[k] = v; prefs(); redraw(); }, redraw = () => { const s = $('sbody').scrollTop; openMsgs(); $('sbody').scrollTop = s; };
  modal('Meldungen am Rand', [h('p', { class: 'mut' }, 'Wähle für jede Art, welche Meldungen beim Spielen eingeblendet werden. In der Chronik steht weiterhin alles.'), h('div', { class: 'row', style: 'margin-bottom:10px' }, btn('Alle aus', () => all(0)), btn('Nur wichtige', () => all(1)), btn('Alles zeigen', () => all(2))),
    Object.entries(MSG).map(([k, [n, d]]) => h('div', { class: 'msgr' }, h('div', { class: 'grow' }, h('b', {}, n), h('span', {}, d)), h('div', { class: 'seg', role: 'group', 'aria-label': n }, N.map((t, i) => h('button', { class: MSGS.lv[k] === i ? 'on' : '', 'aria-pressed': MSGS.lv[k] === i, onclick: () => set(k, i) }, t))))),
    h('div', { class: 'two', style: 'margin-top:12px' }, slider('mMax', 'Höchstens gleichzeitig', MSGS.max, 1, 6, 1, v => { MSGS.max = v; prefs(); }), slider('mSec', 'Sichtbar für', MSGS.sec, 2, 12, 1, v => { MSGS.sec = v; prefs(); }, v => v + ' s'))]);
}

/* ---------- 50 Speicherplätze ---------- */
const SLOTS = 50, slotKeys = Array.from({ length: SLOTS }, (_, i) => String(i + 1));
function thumb() { const c = document.createElement('canvas'); paintMap(c, W.H, W.bio, W.w, W.h, W.towns.map(t => [t.x, t.y, t.col, 2])); const o = document.createElement('canvas'); o.width = 96; o.height = Math.round(96 * W.h / W.w); const G = o.getContext('2d'); G.imageSmoothingEnabled = false; G.drawImage(c, 0, 0, o.width, o.height); return o.toDataURL(); }
const metaOf = s => ({ name: s.name, t: s.t, ep: s.ep, ww: s.ww || 0, saved: s.saved || 0, w: s.w, h: s.h, pop: s.cr ? s.cr.filter(c => SP.get(c.sp)?.civ).length : 0, towns: s.towns?.length || 0 });
async function saveSlot(k) { const s = pack(), ok = await store('w_' + k, s); let th = ''; try { th = thumb(); } catch (_) { /* ohne Bild */ } await store('m_' + k, { ...metaOf(s), th }); return ok; }
async function metas() { // ältere Speicherstände haben noch keine Kurzinfo
  return Promise.all([...slotKeys, 'auto'].map(async k => { let m = await fetchS('m_' + k); if (!m && (k === 'auto' || +k <= 3)) { const s = await fetchS('w_' + k); if (s) { m = metaOf(s); store('m_' + k, m); } } return m || null; }));
}
let slotAsk = '';
async function openSaves() {
  const M = await metas(), used = slotKeys.filter((k, i) => M[i]), free = slotKeys.filter((k, i) => !M[i]);
  const save = async k => { slotAsk = ''; const ok = await saveSlot(k); toast(ok ? `${W.name} ist auf Platz ${k} gespeichert${fluechtig() ? ', aber nur bis der Browser geschlossen wird' : ''}.` : 'Dieser Browser konnte nicht dauerhaft speichern. Vielleicht ist der Speicher voll.'); openSaves(); };
  const ask = (key, t, f) => btn(slotAsk === key ? 'Wirklich?' : t, () => { if (slotAsk === key) { slotAsk = ''; f(); } else { slotAsk = key; openSaves(); } }, slotAsk === key ? '' : 's');
  const row = (k, m) => h('div', { class: 'card sv' }, m.th ? h('img', { src: m.th, alt: '', width: 96 }) : h('div', { class: 'nopic' }), h('div', { class: 'grow' }, h('b', {}, `${k === 'auto' ? 'Automatisch' : 'Platz ' + k}: ${m.name}`), h('span', {}, `${when(m.t)}, ${eraOf(m.ep, m.ww)}, ${m.pop} Bewohner. ${m.saved ? new Date(m.saved).toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' }) : ''}`), h('div', { class: 'row', style: 'margin-top:6px' }, btn('Laden', async () => { const s = await fetchS('w_' + k); if (!s) return toast('Dieser Stand ist nicht mehr da.'); slotAsk = ''; openWorld(s); closeModal(); }, ''), k !== 'auto' && ask('u' + k, 'Überschreiben', () => save(k)), k !== 'auto' && ask('d' + k, 'Löschen', async () => { await store('w_' + k, null); await store('m_' + k, null); delete mem['w_' + k]; delete mem['m_' + k]; openSaves(); }))));
  const top = $('modal').hidden ? 0 : $('sbody').scrollTop, was = $('sTitle')?.textContent;
  modal('Speichern und laden', [warnung(), h('div', { class: 'row', style: 'margin-bottom:10px' }, free.length ? btn(`Auf Platz ${free[0]} speichern`, () => save(free[0]), '') : h('b', {}, 'Alle 50 Plätze sind belegt.'), h('span', { class: 'mut' }, `${used.length} von ${SLOTS} Plätzen belegt`)),
    M[SLOTS] && row('auto', M[SLOTS]), used.map(k => row(k, M[k - 1])),
    free.length ? h('div', { class: 'sec' }, h('h3', {}, 'Auf einem bestimmten Platz speichern'), h('div', { class: 'tags' }, free.map(k => h('button', { class: 'chip', 'aria-label': 'Auf Platz ' + k + ' speichern', onclick: () => save(k) }, k)))) : null,
    h('div', { class: 'sec', id: 'svDatei' }, h('h3', {}, 'Außerhalb des Browsers'), h('p', { class: 'mut', style: 'margin:0 0 6px' }, 'So bleibt eine Welt auch erhalten, wenn der Browser seine Daten löscht, und du kannst sie auf ein anderes Gerät mitnehmen.'), h('div', { class: 'row' }, btn('Welt sichern', () => openSichern(0), ''), dateiKnopf(), btn('Aus Text laden', openText)))]);
  modalClose = () => { slotAsk = ''; }; if (top) $('sbody').scrollTop = top;
}
