// Einzelne Forschungen je Zeitalter: erst wenn ein Ort alle beherrscht, beginnt für ihn die nächste Zeit
// Name|Bild|Farbe|was es verbessert|Beschreibung. waffen und schutz schalten Ausrüstung der Zeit frei
const FORSCH = `
Feuer|flame|#ff8a2a|birth 1.1|Wärme, Licht und gekochtes Essen
Faustkeil|hand|#9b978f|wood 1.08|Das erste Werkzeug aus Stein
Speere|spear|#a87a4c|waffen|Endlich sicher jagen
Fellkleidung|armor|#8a5f38|schutz|Hält warm und schützt ein wenig
Sprache|scroll|#d8b87a|happy 4|Geschichten am Lagerfeuer
Höhlenmalerei|brush|#c4553a|happy 4|Bilder von Tieren und Händen
Hütten|house|#a87a4c|build 1.1|Ein Dach aus Ästen und Fellen
Kräuterkunde|leaf|#5aa84a|birth 1.08|Welche Pflanzen helfen und welche nicht
#
Ackerbau|leaf|#8ac04a|food 1.08|Jetzt entstehen die ersten Felder
Viehzucht|paw|#b88a5a|food 1.06|Ziegen, Schafe und Rinder am Haus
Steinschliff|axe|#9b978f|wood 1.1|Scharfe Äxte für dicke Bäume
Pfeil und Bogen|bow|#a87a4c|waffen|Treffen aus der Ferne
Töpfern|potion|#c4704a|gold 1.08|Krüge für Vorräte und Handel
Weben|armor|#d8c8a0|schutz|Stoffe aus Wolle und Flachs
Steinkreise|sun|#ffd24a|happy 5|Der Lauf der Sonne in Stein
Kupfer schmelzen|flame|#d87a4a|mine 1.1|Der erste Schritt zum Metall
#
Bronzeguss|flame|#d89a4a|mine 1.1|Kupfer und Zinn ergeben Bronze
Rad und Wagen|gear|#a87a4c|gold 1.08|Lasten rollen statt tragen
Schrift|scroll|#d8b87a|tech 1.08|Wissen bleibt erhalten
Bewässerung|wave|#5ab0e0|food 1.1|Kanäle bringen Wasser aufs Feld
Bronzewaffen|sword|#d89a4a|waffen|Schwerter, Beile und Speerspitzen
Schilde und Helme|shield|#c98a4a|schutz|Schutz für jeden Krieger
Segel|wind|#e8dcc0|gold 1.08|Der Wind treibt die Schiffe
Sternkunde|star|#ffe28a|tech 1.06|Kalender für Aussaat und Ernte
#
Eisen schmieden|hammer|#8a929a|mine 1.1|Härter und häufiger als Bronze
Geometrie|book|#5a8ac0|build 1.1|Gerade Straßen und hohe Säulen
Straßenbau|boots|#b8a88a|gold 1.08|Schneller von Ort zu Ort
Eisenwaffen|sword|#c0c8cc|waffen|Kurzschwert und Wurfspeer
Rüstungen|armor|#d8a84a|schutz|Panzer, Helm und großer Schild
Philosophie|scroll|#f0e2c0|tech 1.08|Fragen über die Welt
Wasserleitungen|wave|#5ab0e0|birth 1.1|Sauberes Wasser für alle
Münzen|sun|#ffd24a|gold 1.1|Handel wird einfacher
#
Dreifelderwirtschaft|leaf|#8ac04a|food 1.1|Der Boden darf sich erholen
Windmühlen|wind|#e8dcc0|food 1.06|Der Wind mahlt das Korn
Stahl|hammer|#a9b4ba|mine 1.1|Hart und biegsam zugleich
Armbrust und Schwert|bow|#7a5233|waffen|Waffen für Ritter und Schützen
Plattenrüstung|shield|#c4ccd4|schutz|Von Kopf bis Fuß in Stahl
Zünfte|gear|#c8a04a|build 1.1|Handwerker lernen voneinander
Buchdruck|book|#a86a4a|tech 1.1|Bücher für viele statt für wenige
Kompass|clock|#d8a04a|gold 1.08|Schiffe finden sicher heim
#
Dampfmaschine|cloud|#b8b0a8|build 1.12|Kraft aus Kohle und Wasser
Eisenbahn|gear|#6f7680|gold 1.1|Städte rücken zusammen
Gewehre|gun|#6b4526|waffen|Pulver statt Klinge
Uniformen und Helme|helm|#4a5a7a|schutz|Einheitliche Ausrüstung
Impfung|plus|#e2559a|birth 1.1|Schutz vor schlimmen Seuchen
Telegraf|bolt|#ffe35a|tech 1.08|Nachrichten in Sekunden
Kunstdünger|leaf|#6ac04a|food 1.12|Größere Ernten
Elektrizität|bolt|#ffd24a|tech 1.08|Licht auf Knopfdruck
#
Verbrennungsmotor|gear|#8a929a|build 1.1|Autos, Traktoren und Flugzeuge
Antibiotika|potion|#5ac0a0|birth 1.1|Viele Krankheiten verlieren ihren Schrecken
Automatische Waffen|gun|#4a5a3a|waffen|Schneller als je zuvor
Schutzwesten|armor|#4a5a6a|schutz|Leicht und fest
Computer|atom|#4ac0f0|tech 1.12|Rechnen ohne Papier
Raumfahrt|star|#ffffff|happy 5|Der erste Schritt ins All
Internet|world|#5a8af0|gold 1.1|Alles ist miteinander verbunden
Sonnenkraft|sun|#ffd24a|mine 1.08|Strom ohne Rauch
#
Künstliche Intelligenz|atom|#b06af0|tech 1.12|Maschinen, die mitdenken
Kernfusion|sun|#ffe35a|mine 1.12|Die Kraft der Sterne
Laserwaffen|gun|#ff4a8a|waffen|Licht als Waffe
Energieschilde|shield|#8af0ff|schutz|Unsichtbarer Schutz
Schwebetechnik|up|#4af0d0|build 1.12|Nichts muss mehr rollen
Nanomedizin|heart|#4ad0a0|birth 1.1|Heilung von innen
Nahrungsdrucker|food|#a8d86a|food 1.12|Essen auf Knopfdruck
Raumkolonien|ufo|#8a9af0|happy 6|Leben zwischen den Sternen
#
Runenkunde|scroll|#7a8af0|tech 1.1|Zeichen voller Kraft
Alchemie|potion|#4a8af0|birth 1.08|Tränke gegen fast alles
Verzauberte Klingen|sword|#7a9af0|waffen|Waffen, die leuchten
Drachenschuppen|shield|#4a8a4a|schutz|Rüstung aus alten Schuppen
Elfenbogenbau|leaf|#6ac08a|wood 1.1|Holz, das von selbst wächst
Zwergenschmiede|hammer|#b87a4a|mine 1.12|Tief unter dem Berg
Wettermagie|storm|#7ac8f0|food 1.1|Regen, wann er gebraucht wird
Portale|portal|#b06af0|gold 1.1|Ein Schritt, tausend Meilen
`.trim().split('\n#\n').map(b => b.split('\n').map(l => { const [n, g, c, w, d] = l.split('|'), [k, v] = w.split(' '); return { n, g, c, k, v: +v || 0, d }; }));
const FK_T = { food: 'mehr Nahrung', wood: 'mehr Holz', mine: 'mehr Stein und Metall', build: 'schnelleres Bauen', tech: 'schnellere Forschung', gold: 'mehr Gold', birth: 'mehr Kinder', happy: 'bessere Stimmung', waffen: 'Waffen dieser Zeit', schutz: 'Rüstungen dieser Zeit' };
const fkL = t => FORSCH[t.ep] || [];
function fkOf(t) { // Stand eines Ortes; ältere Spielstände werden umgerechnet
  if (!t.fk || t.fk.ep !== t.ep) { const n = t.fk ? 0 : Math.min(7, Math.floor((t.tech || 0) / (260 + t.ep * 130) * 8)); t.fk = { ep: t.ep, da: fkL(t).slice(0, n).map(f => f.n), jetzt: null }; if (n) t.tech = 0; } return t.fk;
}
const kennt = (t, n) => fkOf(t).da.includes(n), fkJetzt = t => { const F = fkOf(t), L = fkL(t).filter(f => !F.da.includes(f.n)); return L.find(f => f.n === F.jetzt) || L[0] || null; };
function fkKosten(t) { const n = fkOf(t).da.length, g = .45 + .15 * n; return W.kamp ? (260 + t.ep * 130) / 7.8 * g : (90 + t.ep * 35) * g; }
const fkMod = (t, k) => { let m = k === 'happy' ? 0 : 1; if (!t.fk || t.fk.ep !== t.ep) return m; for (const f of fkL(t)) if (f.k === k && t.fk.da.includes(f.n)) k === 'happy' ? m += f.v : m *= f.v; return m; };
// Ausrüstung: ohne die passende Forschung nur Stücke aus der Zeit davor
const fkItem = (t, i) => { const k = i.slot === 'w' ? 'waffen' : i.slot === 'a' ? 'schutz' : 0, f = k && fkL(t).find(f => f.k === k); return f && !kennt(t, f.n) ? i.ep.includes(t.ep - 1) && t.ep !== 8 : i.ep.includes(t.ep); };
const felderOk = t => t.ep !== 1 || !!W.kamp || !!t.lnd || kennt(t, 'Ackerbau');
function forscht(t) { // liefert true, wenn die nächste Zeit beginnen darf
  if (!W.rules.tech || W.ww && W.ww !== 3) return false; let g = 0, f; while ((f = fkJetzt(t)) && t.tech >= fkKosten(t) && g++ < 8) { t.tech -= fkKosten(t); t.fk.da.push(f.n); t.fk.jetzt = null; logEv(`${t.name} erforscht: ${f.n}. ${f.d}.`, t.x, t.y); addFx({ v: 'glow', x: t.x + .5, y: t.y + .3, r: 1.4, c: f.c, life: 1 }); if (f.n === 'Feuer') bigDirty(t.x, t.y); }
  if (f) return false; t.tech = Math.min(t.tech, 60); return t.ep < 7 && t.stage >= Math.min(3, 1 + (t.ep >> 1));
}
const FK_ST = ['Lager', 'Weiler', 'Dorf', 'Kleinstadt'];
function fkPanel(t) { // Abschnitt im Fenster eines Ortes
  const F = fkOf(t), L = fkL(t), f = fkJetzt(t), n = F.da.length; if (!L.length) return null; const st = Math.min(3, 1 + (t.ep >> 1));
  return h('div', { class: 'sec' }, h('h3', {}, `Forschung: ${EPOCHS[t.ep].n}, ${n} von ${L.length}`), f ? bar(f.n, t.tech, fkKosten(t), f.c) : null, h('div', { class: 'mut' }, f ? `${f.d}. Bringt ${FK_T[f.k]}.` : t.ep >= 7 ? 'Hier ist alles erforscht.' : t.stage < st ? `Alles erforscht. Für das nächste Zeitalter muss der Ort noch wachsen: ${FK_ST[st]}.` : 'Alles erforscht. Das nächste Zeitalter beginnt gleich.'),
    h('div', { class: 'tags', style: 'margin-top:6px' }, L.map(q => { const da = F.da.includes(q.n); return h('button', { class: 'tag', style: da ? '' : q === f ? 'outline:2px solid var(--ink)' : 'opacity:.55', title: `${q.d}. Bringt ${FK_T[q.k]}.`, 'aria-label': `${q.n}, ${da ? 'erforscht' : q === f ? 'wird erforscht' : 'offen'}`, onclick: () => { if (da) return toast(`${q.n}: ${q.d}. Bringt ${FK_T[q.k]}.`); F.jetzt = q.n; toast(`${t.name} erforscht jetzt: ${q.n}.`); drawInsp(); } }, gi(da ? q.g : q === f ? 'clock' : q.g, da ? q.c : '#9b978f'), q.n); })), f ? h('div', { class: 'mut' }, `Tippe auf eine offene Forschung, um sie vorzuziehen. ${t.ep < 7 ? 'Erst wenn alle fertig sind, beginnt das nächste Zeitalter.' : ''}`) : null);
}
