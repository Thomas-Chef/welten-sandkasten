// Forschung in der Kampagne: Man beginnt mit zwei Kräften und schaltet alles Weitere mit Erkenntnis frei. Jede Kraft wird erklärt.
// id|Kosten|Voraussetzungen|ab Zeitalter|was sie tut|Tipp
const FO_START = ['k:Prophet senden', 'k:Göttliche Speise'], FO_AST = [
  ['Glaube', 'sun', '#ffd24a', 'Wer an dich glaubt, gibt dir Glaubenspunkte. Damit bezahlst du jede Kraft.', `
k:Prophet senden|0|||Schickt jemanden los, der von dir erzählt. Rund um den Ort beginnen Menschen an dich zu glauben.|Ohne Gläubige keine Punkte. Glaubt noch niemand an dich, ist der Prophet kostenlos.
k:Bekehren|2|k:Prophet senden||Überzeugt mehrere Bewohner auf einmal von dir.|Gut, wenn ein Ort schnell gewachsen ist und viele dich noch nicht kennen.
k:Tempel errichten|3|k:Bekehren||Stellt einen Tempel in den Ort. Priester werben dort von allein neue Gläubige.|Ein Tempel lohnt sich früh, denn er arbeitet das ganze Level für dich.
k:Heiliges Fest|3|k:Bekehren||Alle feiern dich. Die Stimmung steigt und der Glaube wird fester.|Hilft, wenn die Bewohner nach einem Krieg traurig sind.
k:Wunder|4|k:Tempel errichten||Ein großes Zeichen am Himmel. Viele Menschen glauben auf einen Schlag an dich.|Wirkt am besten über großen Orten.
k:Geistesblitz|3|k:Bekehren||Schenkt einem Ort eine neue Idee. Die Forschung der Menschen springt voran.|Orte mit mehr Wissen bauen bessere Häuser.
k:Krönen|3|k:Tempel errichten||Macht ein Lebewesen zum Herrscher. Tippe genau auf jemanden.|Wähle jemanden mit guten Eigenschaften.`],
  ['Leben', 'heart', '#ff6a8a', 'Nahrung, Gesundheit und gute Laune. So wachsen deine Orte.', `
k:Göttliche Speise|0|||Füllt die Vorräte des Ortes. Satte Menschen bekommen Kinder.|Sieh in die Vorräte: Tippe den Ort an und lies „Nahrung“.
k:Heilung|2|||Heilt alle im Kreis und löscht Vergiftungen.|Auch mitten im Kampf nützlich.
k:Feldsegen|2|k:Göttliche Speise||Alle Felder im Kreis sind sofort erntereif.|Tippe auf die Äcker, nicht auf die Häuser.
k:Baumaterial|2|k:Göttliche Speise||Bringt Holz und Steine in den Ort. Damit wird weitergebaut.|Bleibt ein Ort stehen, fehlt oft nur Holz.
k:Segen|2|k:Heilung||Gesegnete sind stärker und haben mehr Glück.|Segne Soldaten, bevor es ernst wird.
k:Erste Hilfe|2|k:Heilung||Heilt Verwundete in einem großen Kreis.|Setze sie auf die Front oder den Ort.
k:Impfung|3|k:Heilung||Stoppt Krankheiten und schützt davor.|Handle früh, denn die Pest springt von einem zum anderen.
k:Kindersegen|3|k:Göttliche Speise||Bald kommen viele Kinder zur Welt.|Vorher für genug Nahrung sorgen.
k:Fruchtbarkeit|2|k:Göttliche Speise||Menschen und Tiere bekommen öfter Nachwuchs.|Wirkt lange, aber langsam.
k:Volksfest|3|k:Göttliche Speise||Tanz und Musik auf dem Platz. Die Zufriedenheit steigt.|Zufriedene Orte zahlen mehr und machen keinen Aufstand.
k:Freudenfest|3|k:Volksfest||Ein ganzes Gebiet feiert mit.|Gut bei mehreren Orten nebeneinander.
k:Weisheit|3|k:Impfung||Macht Lebewesen klüger.|Kluge Bewohner forschen schneller.
k:Verjüngung|3|k:Segen||Macht alle im Kreis jünger.|Rettet beliebte Herrscher vor dem Alter.
k:Alles gut|5|k:Impfung;k:Volksfest||Heilt, entgiftet und beruhigt alles auf einmal.|Teuer, aber die beste Rettung nach einer Katastrophe.
k:Unsterblichkeit|6|k:Verjüngung||Wer davon berührt wird, altert nicht mehr.|Tippe genau auf eine Person.`],
  ['Himmel', 'cloud', '#8ad0f0', 'Das Wetter gehorcht dir. Es bringt Ernte oder Unheil.', `
k:Regentanz|1|||Lässt es regnen. Regen löscht Feuer und lässt Gras, Beeren und Felder wachsen.|Regne auf Felder, nicht auf das Dorf.
k:Sonnenschein|2|k:Regentanz||Vertreibt schlechtes Wetter. Alles wächst, alle freuen sich.|Das Gegenmittel zu Sturm und Gewitter.
k:Nebelbank|2|k:Regentanz||Im Nebel sehen Tiere und Gegner kaum etwas.|Versteckt einen Ort vor Angreifern.
k:Schneefall|2|k:Regentanz||Bedeckt das Land mit Schnee.|Felder wachsen im Schnee nicht. Mit Bedacht benutzen.
k:Gewitter|3|k:Regentanz;k:Blitz||Regen mit echten Blitzen.|Blitze können Brände legen.
k:Regenbogen|3|k:Sonnenschein||Bringt Glück und Nachwuchs.|Schön und nützlich über jungen Dörfern.
k:Polarlicht|4|k:Regenbogen;k:Schneefall||Heilt und verleiht manchmal Magie.|Am schönsten bei Nacht.
w:*|5|k:Gewitter;k:Sonnenschein||Öffnet den Bereich „Wetter“: Du malst jedes Wetter mit Größe und Dauer selbst auf die Karte.|Dort findest du auch Hagel, Hitze und Sandsturm.`],
  ['Schutz und Macht', 'bolt', '#ffb03a', 'Beschütze deine Leute vor allem, was der Vergesser schickt.', `
k:Magnet|1|||Halte den Finger auf die Karte: Lebewesen werden zu ihm gezogen.|Zieh Verirrte zurück zum Dorf.
k:Blitz|2|||Ein Blitz trifft genau, wo du tippst. Stark gegen einzelne Gegner.|Nicht zu nah am Dorf, sonst brennt es.
k:Schutzschild|2|||Eine Kuppel aus Licht: Alle darin nehmen eine Zeit lang keinen Schaden.|Erst den Schild setzen, dann den Blitz.
k:Feuerwehreinsatz|2|k:Regentanz||Löscht jeden Brand rund um einen Ort.|Feuer springt von Haus zu Haus. Schnell sein lohnt sich.
k:Wiederaufbau|3|k:Baumaterial||Repariert alle Gebäude im Kreis und stellt Baustellen fertig.|Nach einer Belagerung oder um einen Bau sofort zu beenden.
k:Greifhand|2|k:Magnet||Halte ein Lebewesen fest und setze es woanders wieder ab.|Trägt Wölfe weit weg, ganz ohne Kampf.
k:Schutzpanzer|3|k:Schutzschild||Gibt allen im Kreis einen starken Panzer.|Hält länger als ein Schild.
k:Sturmböe|2|k:Blitz||Weht alles im Kreis auseinander.|Verschafft Zeit, wenn Gegner am Tor stehen.
k:Angst|3|k:Sturmböe||Gegner laufen kopflos davon.|Trifft auch deine eigenen Leute.
k:Feuerball|3|k:Blitz||Explodiert und setzt den Boden in Brand.|Viel stärker als ein Blitz, aber gefährlich im Wald.
k:Kettenblitz|4|k:Blitz||Springt von Gegner zu Gegner.|Ideal gegen Rudel.
k:Tornado|5|k:Sturmböe||Ein Wirbel zieht über das Land und reißt alles mit.|Er wandert. Setze ihn weit weg vom Dorf.
k:Meteor|5|k:Feuerball||Ein Stein aus dem All hinterlässt einen Krater.|Einer reicht für ein ganzes Banditenlager.
k:Stadtmauer|4|k:Wiederaufbau||Baut eine Mauer mit Toren um den Ort.|Angreifer müssen sie erst durchbrechen oder untergraben.
k:Burg errichten|5|k:Stadtmauer||Ein Bergfried in der Stadtmitte. Mit der Zeit wächst eine Burg daraus.|Die Türme schießen auf Angreifer.
k:Militärgelände|4|k:Schutzpanzer||Nur von hier aus starten Armeen. In jeder Zeit sieht es anders aus.|Baue es, bevor der Krieg kommt.
k:Armee rufen|5|k:Militärgelände||Zehn Soldaten erscheinen und kämpfen für den nächsten Ort.|Setze sie neben deinen Ort.
s:Bosse|10|k:Meteor;k:Armee rufen||Öffnet den Bereich „Bosse“: fünfzehn Riesen, die du auch selbst steuern kannst.|Ein Boss greift jeden an, auch deine Leute. Steuere ihn lieber selbst.`],
  ['Erde und Natur', 'leaf', '#6ab04a', 'Forme die Welt selbst.', `
k:Quelle|2|||Lässt Wasser aus dem Boden sprudeln.|Neben Feldern wächst dann alles besser.
p:*|2|k:Quelle||Öffnet den Bereich „Pflanzen“: Bäume, Büsche und Felsen selbst setzen.|Beerenbüsche ernähren ein junges Dorf.
k:Wald wachsen lassen|2|k:Quelle||In Sekunden steht hier ein Wald.|Wald bedeutet Holz, und Holz bedeutet Häuser.
k:Wildtiere rufen|2|k:Wald wachsen lassen||Passende Tiere kommen in die Gegend.|Jäger leben davon.
l:*|3|k:Quelle||Öffnet den Bereich „Land“: Berge, Flüsse und Seen formen.|Ein Fluss vor dem Dorf hält Wölfe fern.
b:*|4|l:*||Öffnet den Bereich „Biome“: aus Wüste wird Wiese, aus Wiese Wald.|Auf Wiesen wachsen Felder am besten.
k:Bergwerk graben|3|l:*||Ein Bergwerk am Berg. Es wächst mit der Zeit in die Tiefe.|Du kannst später selbst hineingehen.
s:Tiere|4|k:Wildtiere rufen||Öffnet den Bereich „Wesen“: Völker und Tiere selbst aussetzen.|Achte darauf, wer wen frisst.
k:Erdbeben|5|l:*||Die Erde bebt, Häuser stürzen ein.|Nur weit weg von deinen Leuten.
k:Vulkanausbruch|6|k:Erdbeben||Ein Vulkan bricht aus und spuckt Lava.|Danach wird der Boden sehr fruchtbar.`],
  ['Bauen', 'hammer', '#c89a6a', 'Setze Gebäude selbst, statt zu warten.', `
h:Siedlung|2|||Öffnet unter „Bauten“ die einfachen Gebäude: Häuser, Schule, Schrein, Lager, Turm.|Setze sie direkt neben den Ort, dann gehören sie dazu.
h:Dienste|3|h:Siedlung||Krankenhaus, Feuerwehr, Bibliothek, Zeitungsstand und mehr.|Was es gibt, hängt von der Zeit ab.
h:Freizeit|3|h:Siedlung||Spielplatz, Kino, Theater und alles, was Spaß macht.|Hebt die Zufriedenheit dauerhaft.
h:Verkehr|3|h:Siedlung||Häfen, Bahnhöfe und Flugplätze.|Häfen brauchen Wasser in der Nähe.
h:Militär|4|h:Siedlung||Türme, Kasernen, Bunker und Mauern.|Kasernen bilden Truppen aus, Armeen starten nur vom Militärgelände.
h:Firmen|4|h:Dienste|4|Betriebe, Öl und Gas.|Firmen bringen Gold in die Kasse.
k:Häuser aufwerten|4|h:Siedlung||Alle Häuser des Ortes werden eine Stufe größer.|Größere Häuser, mehr Bewohner.
k:Eisenbahn bauen|3|h:Siedlung|5|Verlegt Gleise bis zum nächsten Ort und stellt Bahnhöfe auf.|Es braucht mindestens zwei Orte.
k:Zug losschicken|3|k:Eisenbahn bauen|5|Ein weiterer Zug fährt los.|Mehr Züge, mehr Handel.
h:Gebiete|5|h:Dienste;h:Freizeit||Ganze Gebiete auf einmal: Tempelbezirk, Handwerkerviertel, Freizeitpark.|Brauchen viel freien Platz.
h:Monumente|6|h:Gebiete||Pyramide, Kathedrale, Drachentempel: riesig und begehbar.|Drinnen warten Fallen und Schätze.`],
  ['Frieden', 'scroll', '#c8a0f0', 'Kriege beenden ist schwerer als sie zu gewinnen.', `
k:Friedenstaube|3|||Reiche in der Nähe vergessen ihren Streit.|Ziele auf einen der beiden Orte.
k:Bündnis stiften|3|k:Friedenstaube||Zwei Reiche werden Verbündete.|Verbündete helfen einander im Krieg.
k:Friedensvertrag|4|k:Friedenstaube||Beendet einen Krieg mit einem Vertrag. Beide Seiten halten sich daran.|Wirkt auch, wenn die Taube nicht reicht.
k:Weihnachtsfrieden|3|k:Friedenstaube|5|An der Front schweigen die Waffen, beide Seiten feiern zusammen.|Nur im Weltkrieg, auf die Front tippen.
k:Waffenstillstand|4|k:Friedenstaube|5|Beendet einen Weltkrieg.|Nur im Weltkrieg. Danach können alle nach Hause.
k:Kolonie gründen|4|k:Bündnis stiften||Siedler ziehen los und gründen einen neuen Ort für ihr Reich.|Tippe auf freies, grünes Land.`],
];
const FO = new Map(); for (const [ast, , c, , txt] of FO_AST) for (const l of txt.trim().split('\n')) { const [id, kost, vor, ab, d, tipp] = l.split('|'); FO.set(id, { id, kost: +kost, vor: vor ? vor.split(';') : [], ab: ab ? +ab : 0, d, tipp, ast, c }); }
const FO_GRP = { 'w:*': ['Wetter malen', 'cloud', '#8ad0f0', 'wea'], 'p:*': ['Pflanzen setzen', 'leaf', '#6ab04a', 'plant'], 'l:*': ['Land formen', 'shovel', '#c89a6a', 'land'], 'b:*': ['Biome malen', 'world', '#5aa04a', 'bio'], 's:Tiere': ['Wesen aussetzen', 'paw', '#a87a4c', 'sp'], 's:Bosse': ['Bosse', 'crown', '#c4352f', 'boss'], 'h:Siedlung': ['Bauen: Siedlung', 'house', '#c89a6a', 'bld'], 'h:Dienste': ['Bauen: Dienste', 'book', '#4a9a9a', 'bld'], 'h:Freizeit': ['Bauen: Freizeit', 'star', '#e2559a', 'bld'], 'h:Verkehr': ['Bauen: Verkehr', 'wheel', '#5a7ad0', 'bld'], 'h:Militär': ['Bauen: Militär', 'shield', '#6a7a4a', 'bld'], 'h:Firmen': ['Bauen: Firmen', 'gem', '#e8b632', 'bld'], 'h:Gebiete': ['Bauen: Gebiete', 'gear', '#8a9a5a', 'bld'], 'h:Monumente': ['Bauen: Monumente', 'crown', '#d8b060', 'bld'] }; FO_GRP['h:Verkehr'][1] = 'arrow';
const foP = id => id.startsWith('k:') ? POWERS.find(p => p.n === id.slice(2)) : null, foName = id => FO_GRP[id]?.[0] || id.slice(2), foGl = id => { const G = FO_GRP[id], p = foP(id); return G ? [G[1], G[2]] : [p?.g || 'star', p?.c || '#ffd24a']; };

/* ---------- Stand ---------- */
const foLokal = () => W?.kamp && kampOf()[0]?.schule; let foS = null, foK = '';
function foListe() { // Liste der erforschten Dinge; alte Spielstände bekommen, was sie schon kannten
  if (foLokal()) return W.kamp.fo ||= [...FO_START]; if (!KSTAND.fo) { const S = new Set(FO_START), k = KAMPAGNEN.find(k => k.id === 'licht'), n = KSTAND.licht || 0; for (const M of k.missionen.slice(0, n)) for (const s of M.schritte) for (const z of s.ziele) foBraucht(z).forEach(id => foKette(id, S).forEach(q => S.add(q))); KSTAND.fo = [...S]; KSTAND.ek = n * 4; } return KSTAND.fo; }
const foSet = () => { const L = foListe(), k = L.length + (foLokal() ? 's' : 'l') + W.seed; if (k !== foK) foK = k, foS = new Set(L); return foS; }, foEk = () => foLokal() ? W.kamp.ek || 0 : (foListe(), KSTAND.ek || 0);
function foGib(n) { if (foLokal()) W.kamp.ek = Math.max(0, (W.kamp.ek || 0) + n); else { foListe(); KSTAND.ek = Math.max(0, (KSTAND.ek || 0) + n); store('kampagnen', KSTAND); } qKey = ''; }
function foHat(t) { const S = foSet(), id = t.id, p = id.slice(0, 2); if (S.has(id)) return true; if (p === 'h:') return S.has('h:' + t.grp); if (p === 's:') { const s = SP.get(id.slice(2)); return s?.boss ? S.has('s:Bosse') : !s?.veh && S.has('s:Tiere'); } return S.has(p + '*'); }
const foTab = t => { const S = foSet(); if (t === 'pow') return true; if (t === 'bld') return [...S].some(i => i.startsWith('h:')); return Object.entries(FO_GRP).some(([id, G]) => G[3] === t && S.has(id)); };
const foChip = (tab, c) => { const S = foSet(); if (tab === 'pow') return POWERS.some(p => p.cat === c && S.has('k:' + p.n)); if (tab === 'bld') return S.has('h:' + c); return true; };
function foKette(id, S = foSet()) { const o = [], go = q => { if (S.has(q) || o.includes(q)) return; const N = FO.get(q); (N?.vor || []).forEach(go); o.push(q); }; go(id); return o; }
const foBraucht = z => z.braucht ? [].concat(z.braucht) : z.art === 'frieden' ? ['k:Friedenstaube'] : z.was?.startsWith('k:') && z.was.length > 2 ? [z.was] : z.was === 'tempel' ? ['k:Tempel errichten'] : z.tab === 'bld' ? ['h:' + (FO.has('h:' + z.chip) ? z.chip : 'Siedlung')] : z.art === 'schatten' || z.art === 'lager' ? ['k:Blitz'] : [];
const foZiel = id => ({ art: 'forsche', was: id, n: 1, txt: `Erforsche: ${foName(id)}`, tipp: 'Tippe auf „Forschung“ und wähle das blinkende Feld.' });
Object.assign(ZIEL, { forsche: { f: z => foSet().has(z.was) ? 1 : 0, t: z => `Erforsche: ${foName(z.was)}` }, forschauf: { f: () => W.qz.fo || 0, t: () => 'Öffne die Forschung' } });
function foSchritt(S) { // Fehlt für die Geschichte eine Kraft, wird sie zum ersten Ziel, und Lumi hilft mit Erkenntnis aus
  if (foLokal()) { W.kamp.fz = []; return; } const da = foSet(), F = [...new Set(S.ziele.flatMap(foBraucht))].filter(id => FO.has(id) && !da.has(id)), alle = [...new Set(F.flatMap(id => foKette(id)))], kost = alle.reduce((a, id) => a + FO.get(id).kost, 0); W.kamp.fz = F; if (kost > foEk()) { const n = kost - foEk(); foGib(n); W.jobs.push({ t: 1, f: () => toast(`Lumi schenkt dir ${n} Erkenntnis für die nächste Aufgabe.`) }); }
}
function foLohn(n) { foGib(n); } function foLevel(k, m) { if (k.schule) { if (m === k.missionen.length - 1 && !KSTAND.schulbonus) { KSTAND.schulbonus = 1; foListe2(); KSTAND.ek = (KSTAND.ek || 0) + 5; } } else if (m >= (KSTAND[k.id] || 0)) foGib(4); }
function foListe2() { if (KSTAND.fo) return; const a = W.kamp; W.kamp = null; try { foListe(); } finally { W.kamp = a; } }
function foTick() { if (foLokal() && W.mana < 40) W.mana += 1.5; if (W.kamp.fz === undefined || W.kamp.fz === null) { const S = kampOf()[1]?.schritte[W.kamp.s || 0]; if (S && !TALK && W.kamp.home) foSchritt(S); } const j = Math.floor(W.t / YEAR); if (j !== W.kamp.fj) { if (W.kamp.fj !== undefined && duN() >= 8 && !foLokal()) { foGib(1); toast('Ein Jahr voller Fragen und Antworten: +1 Erkenntnis'); } W.kamp.fj = j; } }

/* ---------- Anzeige ---------- */
const foFrei = N => !foSet().has(N.id) && N.vor.every(v => foSet().has(v)) && W.ep >= N.ab, foKann = () => { let n = 0; for (const N of FO.values()) if (foFrei(N) && N.kost <= foEk()) n++; return n; };
function foZeile(s) { const n = foKann(), sch = foLokal(), b = h('button', { class: 'btn s fobtn', id: 'foBtn', onclick: () => openForschung(s?.art === 'forsche' ? s.was : null) }, `Forschung (${foEk()})`); return h('div', { class: 'row' }, !sch || foEk() || s?.el === '#foBtn' || ['forsche', 'forschauf'].includes(s?.art) ? b : null, n && !sch ? h('span', { class: 'mut' }, n === 1 ? 'Eine Kraft ist bereit' : `${n} Kräfte sind bereit`) : null, sch ? btn('Schritt überspringen', () => { W.kamp.skip = 1; W.kamp.fz = []; modTick(); }) : null); }
function openForschung(ziel) {
  if (!kampAn()) return modal('Forschung', [h('p', {}, 'Die Forschung gehört zur Kampagne. In deinen eigenen Welten hast du immer alle Kräfte.'), btn('Zur Kampagne', openKamp, '')]); W.qz.fo = 1; if (typeof ziel !== 'string') ziel = stepOf()?.ziele.find(z => z.art === 'forsche' && !geschafft(z))?.was; const S = foSet(), weg = ziel ? foKette(ziel).find(id => foFrei(FO.get(id))) : null;
  modal('Forschung', [h('div', { class: 'foek' }, ic(glyph('book', '#7a5ac0'), 30), h('b', {}, `${foEk()} Erkenntnis`), h('span', {}, `${[...S].filter(i => FO.has(i)).length} von ${FO.size} erforscht`)), h('p', { class: 'mut' }, 'Für jeden geschafften Abschnitt bekommst du 2 Erkenntnis, für jedes neue Level 4 und jedes Jahr 1, sobald acht Menschen an dich glauben. Tippe ein Feld an, dann erkläre ich dir alles.'),
    FO_AST.map(([n, g2, c, d]) => h('div', { class: 'sec' }, h('h3', { class: 'row' }, gi(g2, c), n), h('p', { class: 'mut', style: 'margin:0 0 6px' }, d), h('div', { class: 'fogr' }, [...FO.values()].filter(N => N.ast === n).map(N => { const da = S.has(N.id), fr = foFrei(N), z = da ? 'da' : fr ? N.kost <= foEk() ? 'frei' : 'teuer' : 'zu'; return h('button', { class: `foz ${z}${N.id === weg ? ' hint' : ''}`, id: N.id === weg ? 'foZiel' : undefined, onclick: () => openKraft(N, ziel) }, ic(glyph(...foGl(N.id)), 30), h('b', {}, foName(N.id)), h('span', {}, da ? 'Erforscht' : W.ep < N.ab ? `Ab ${EPOCHS[N.ab].n}` : fr ? `Kostet ${N.kost}` : 'Noch gesperrt')); }))))]);
  if (weg) setTimeout(() => $('foZiel')?.scrollIntoView({ block: 'center' }), 60);
}
function openKraft(N, ziel, neu) { // Erklärung mit kleiner Vorführung
  const S = foSet(), da = S.has(N.id), p = foP(N.id), G = FO_GRP[N.id], tab = G ? G[3] : 'pow', TB = TABS.find(t => t[0] === tab), chip = p ? p.cat : tab === 'bld' ? N.id.slice(2) : null, kost = p ? toolCost({ id: N.id }) : 0, wohin = p ? p.hold ? 'Halte den Finger auf die Karte und bewege ihn' : p.fx.pol || /Ort|Stadt|Gelände/.test(N.d) ? 'Tippe auf deinen Ort' : 'Tippe auf die Stelle, an der es wirken soll' : tab === 'bld' ? 'Wähle ein Gebäude und tippe neben deinen Ort' : 'Wähle etwas aus und tippe oder ziehe auf der Karte', fehlt = N.vor.filter(v => !S.has(v));
  const cv = mk(280, 130), Q = cv.getContext('2d'), gl = glyph(...foGl(N.id)), hand = glyph('hand', '#f0bd94'), T0 = performance.now(); cv.className = 'foko'; const q = (x, y, w, hh, c) => { Q.fillStyle = c; Q.fillRect(Math.round(x), Math.round(y), w, hh); }, haus = drawBuilding('haus', Math.max(1, W.ep), '#d8403a', 1, 1, 'w'); Q.imageSmoothingEnabled = false;
  const mal = now => { if (!cv.isConnected && now - T0 > 500) return; const s = calm ? 3.2 : (now - T0) / 1000 % 5; q(0, 0, 280, 130, '#8cc456'); for (let i = 0; i < 40; i++) q(hash(i) * 276, hash(i, 2) * 90, 3, 1, '#74ad43'); Q.drawImage(haus, 150, 84 - haus.height); Q.drawImage(haus, 190, 74 - haus.height); for (let i = 0; i < 3; i++) { const x = 146 + i * 26 + Math.sin(s * 2 + i) * 3, y = 82 + i % 2 * 4; q(x, y - 7, 5, 6, '#d8403a'); q(x, y - 11, 5, 4, '#e8b890'); } q(0, 96, 280, 34, '#e2c17c'); q(0, 96, 280, 2, '#2a1a22'); for (let i = 0; i < 6; i++) { q(8 + i * 45, 101, 38, 25, s > 1.1 && i === 1 ? '#2a1a22' : '#fcf1d2'); if (i === 1) Q.drawImage(gl, 62, 103, 21, 21); }
    const a = s < 1 ? [90, 60 + s * 50] : s < 1.6 ? [74, 112] : s < 2.6 ? [74 + (s - 1.6) * 108, 112 - (s - 1.6) * 50] : [182, 62]; if (s > 2.8) { const e = (s - 2.8) / 2.2, r = 14 + e * 44; for (let i = 0; i < 18; i++) { const w = i * .349 + e; q(182 + Math.cos(w) * r, 60 + Math.sin(w) * r * .6, 3, 3, foGl(N.id)[1]); } Q.globalAlpha = Math.max(0, 1 - e * .6); const z = 33; Q.drawImage(gl, 182 - z / 2, 40 - e * 12 - z / 2, z, z); Q.globalAlpha = 1; } const dr = s > 1.1 && s < 1.5 || s > 2.6 && s < 3 ? 2 : 0; Q.drawImage(hand, a[0] - 8, a[1] + dr, 22, 22); if (!calm) requestAnimationFrame(mal); };
  modal(neu ? 'Neue Kraft!' : foName(N.id), [neu ? h('h3', { style: 'font-size:22px' }, foName(N.id)) : null, cv, h('p', {}, N.d), h('h3', { style: 'margin-top:8px' }, 'So geht es'), h('ol', { class: 'folist' }, h('li', {}, `Tippe unten auf „${TB[1]}“.`), chip ? h('li', {}, `Wähle die Gruppe „${chip}“${p ? ` und darin „${p.n}“` : ''}.`) : null, h('li', {}, `${wohin}.`), h('li', {}, p ? N.id === 'k:Prophet senden' && !duN() ? 'Der erste Prophet kostet nichts.' : `Jede Benutzung kostet ${kost} Glaubenspunkte.` : 'Jede Benutzung kostet Glaubenspunkte. Der Preis steht neben dem Namen.')), h('p', { class: 'foti' }, h('b', {}, 'Tipp: '), N.tipp),
    !da && fehlt.length ? h('p', {}, `Erforsche zuerst: ${fehlt.map(foName).join(', ')}.`) : null, !da && W.ep < N.ab ? h('p', {}, `Diese Kraft gibt es erst ab der Zeit „${EPOCHS[N.ab].n}“.`) : null, !da && !fehlt.length && N.kost > foEk() ? h('p', {}, `Dir fehlen noch ${N.kost - foEk()} Erkenntnis. Schließe den nächsten Abschnitt ab.`) : null,
    h('div', { class: 'row', style: 'margin-top:10px' }, da ? btn('Ausprobieren', () => { closeModal(); foWaehle(N, tab, chip); }, '') : foFrei(N) && N.kost <= foEk() ? btn(`Erforschen (${N.kost})`, () => { foGib(-N.kost); foListe().push(N.id); if (!foLokal()) store('kampagnen', KSTAND); sfx('glow'); drawTabs(); drawTray(); modTick(); openKraft(N, ziel, 1); }, '') : null, btn('Zurück zur Forschung', () => openForschung(ziel)))]); requestAnimationFrame(mal);
}
function foWaehle(N, tab, chip) { UI.tab = tab; UI.q = ''; if (chip) UI.chip[tab] = chip; UI.open = false; drawTabs(); drawTray(); if (N.id.startsWith('k:')) { const t = tabTools().find(t => t.id === N.id); if (t) setTool(t); } }
{ const c = document.createElement('style'); c.textContent = `.foek{display:flex;gap:10px;align-items:center;background:var(--paper);padding:8px 10px;border:2px solid var(--ink)}.foek b{font:600 20px "Pixelify Sans",ui-monospace,monospace}.foek span{margin-left:auto;font-size:13px;color:var(--soft)}.fogr{display:grid;grid-template-columns:repeat(auto-fill,minmax(102px,1fr));gap:6px}.foz{background:var(--paper);border:2px solid var(--ink);padding:7px 4px;display:grid;justify-items:center;gap:2px;text-align:center;min-height:98px;align-content:start}.foz b{font-size:13.5px;line-height:1.1;overflow-wrap:anywhere;hyphens:auto}.foz span{font-size:12px;color:var(--soft)}.foz.da{background:#cfe6a8}.foz.frei{background:#ffe9a8}.foz.zu{opacity:.55}.foko{width:100%;height:auto;display:block;border:2px solid var(--ink);image-rendering:pixelated}.folist{margin:4px 0;padding-left:22px}.folist li{margin:3px 0}.foti{background:var(--paper);padding:8px 10px;border-left:5px solid #ffd24a}body.schule:has(#ctl:not([hidden])):not(.drin) #quest{display:grid;top:calc(172px + var(--st));right:6px}body.schule:has(#ctl:not([hidden])):not(.drin) #toasts{display:none}`; document.head.append(c); }
