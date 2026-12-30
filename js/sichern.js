// Welten außerhalb des Browsers sichern: Download, Bild mit eingebauter Welt oder Text.
// Safari hebt Daten eingebetteter Seiten nur im Arbeitsspeicher auf. Beim Beenden sind sie weg, das lässt sich hier nicht abschalten.
const SAFARI = /iP(hone|ad|od)/.test(navigator.userAgent) || /Mac/.test(navigator.platform || '') && navigator.maxTouchPoints > 1 || /Safari\//.test(navigator.userAgent) && !/Chrom|Android|Edg/.test(navigator.userAgent);
const imRahmen = (() => { try { return self !== top; } catch (_) { return true; } })();
const fluechtig = () => !DB || SAFARI && imRahmen;
let gesichert = 0, spielzeit = 0, erinnert = 0;
const FL_TXT = 'Dieser Browser vergisst gespeicherte Welten, sobald er geschlossen wird. Sichere deine Welt deshalb als Bild oder Datei, bevor du aufhörst.';

/* ---------- Bytes ---------- */
const strom = async (b, s) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(s)).arrayBuffer());
const hatZip = typeof CompressionStream === 'function';
async function packen(o) { const b = new TextEncoder().encode(JSON.stringify(o)); return hatZip ? strom(b, new CompressionStream('gzip')) : b; }
async function auspacken(b) { return JSON.parse(new TextDecoder().decode(b[0] === 0x1f && b[1] === 0x8b ? await strom(b, new DecompressionStream('gzip')) : b)); }
const wB64 = b => { let s = ''; for (let i = 0; i < b.length; i += 24576) s += btoa(String.fromCharCode(...b.subarray(i, i + 24576))); return s; };
const wUnb64 = t => { const s = atob(t), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b; };
const u32 = (b, i) => (b[i] << 24 | b[i + 1] << 16 | b[i + 2] << 8 | b[i + 3]) >>> 0, setU = (b, i, v) => { b[i] = v >>> 24; b[i + 1] = v >>> 16; b[i + 2] = v >>> 8; b[i + 3] = v; };
const CRC_T = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ n >>> 1 : n >>> 1; return n >>> 0; });
const crc = b => { let c = ~0; for (let i = 0; i < b.length; i++) c = CRC_T[(c ^ b[i]) & 255] ^ c >>> 8; return ~c >>> 0; };
const fuege = L => { const o = new Uint8Array(L.reduce((a, b) => a + b.length, 0)); let p = 0; for (const b of L) { o.set(b, p); p += b.length; } return o; };
async function zlib(b) { // ohne CompressionStream: unkomprimierte Blöcke
  if (hatZip) return strom(b, new CompressionStream('deflate'));
  const L = [Uint8Array.of(0x78, 1)]; for (let i = 0; i < b.length; i += 65535) { const n = Math.min(65535, b.length - i); L.push(Uint8Array.of(i + n >= b.length ? 1 : 0, n, n >> 8, ~n, ~n >> 8), b.subarray(i, i + n)); }
  let x = 1, y = 0; for (let i = 0; i < b.length; i++) { x = (x + b[i]) % 65521; y = (y + x) % 65521; } const a = new Uint8Array(4); setU(a, 0, (y << 16 | x) >>> 0); return fuege([...L, a]);
}

/* ---------- Bild mit eingebauter Welt ---------- */
// Die Welt steckt doppelt im PNG: als eigener Abschnitt „weLt“ und als bunte Pixel unter der Karte, falls ein Programm den Abschnitt entfernt.
const BW = 512, MARKE = [87, 69, 76, 84];
async function bildAus(bytes, titel) {
  const k = document.createElement('canvas'), c = document.createElement('canvas'); paintMap(k, W.H, W.bio, W.w, W.h, W.towns.map(t => [t.x, t.y, t.col, 2]));
  const mh = Math.round(BW * W.h / W.w), kh = mh + 44; c.width = BW; c.height = kh; const G = c.getContext('2d'); G.imageSmoothingEnabled = false; G.fillStyle = '#3a2030'; G.fillRect(0, 0, BW, kh); G.drawImage(k, 0, 0, BW, mh); G.fillStyle = '#fbe9bd'; G.font = '700 20px system-ui,sans-serif'; G.textBaseline = 'middle'; G.fillText(titel, 12, mh + 22, BW - 24);
  const P = G.getImageData(0, 0, BW, kh).data, zeilen = Math.ceil(bytes.length / (BW * 3)), pix = kh + zeilen + 1 <= 8000, H = pix ? kh + zeilen + 1 : kh, R = BW * 3 + 1, raw = new Uint8Array(R * H);
  for (let y = 0; y < kh; y++) for (let x = 0; x < BW; x++) for (let q = 0; q < 3; q++) raw[y * R + 1 + x * 3 + q] = P[(y * BW + x) * 4 + q];
  if (pix) { for (let z = 0; z < zeilen; z++) raw.set(bytes.subarray(z * BW * 3, (z + 1) * BW * 3), (kh + z) * R + 1); const e = (H - 1) * R + 1; raw.set(MARKE, e); setU(raw, e + 4, kh); setU(raw, e + 8, bytes.length); }
  const teil = (n, d) => { const b = new Uint8Array(d.length + 12); setU(b, 0, d.length); for (let i = 0; i < 4; i++) b[4 + i] = n.charCodeAt(i); b.set(d, 8); setU(b, d.length + 8, crc(b.subarray(4, d.length + 8))); return b; };
  const ih = new Uint8Array(13); setU(ih, 0, BW); setU(ih, 4, H); ih[8] = 8; ih[9] = 2;
  return fuege([Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10), teil('IHDR', ih), teil('weLt', bytes), teil('IDAT', await zlib(raw)), teil('IEND', new Uint8Array(0))]);
}
async function ausBild(b) {
  for (let i = 8; i + 12 <= b.length;) { const n = u32(b, i); if (b[i + 4] === 119 && b[i + 5] === 101 && b[i + 6] === 76 && b[i + 7] === 116) try { return await auspacken(b.subarray(i + 8, i + 8 + n)); } catch (_) { break; } i += n + 12; }
  const u = URL.createObjectURL(new Blob([b], { type: 'image/png' })); try {
    const im = new Image(); im.src = u; await im.decode(); if (im.naturalWidth !== BW) throw 0; const c = document.createElement('canvas'); c.width = BW; c.height = im.naturalHeight; const G = c.getContext('2d', { willReadFrequently: true }); G.drawImage(im, 0, 0); const P = G.getImageData(0, 0, BW, c.height).data, at = i => P[(i / 3 | 0) * 4 + i % 3], e = (c.height - 1) * BW * 3, k = Uint8Array.from({ length: 12 }, (_, i) => at(e + i));
    if (MARKE.some((m, i) => k[i] !== m)) throw 0; const s = u32(k, 4) * BW * 3, n = u32(k, 8); if (s + n > e) throw 0; const o = new Uint8Array(n); for (let i = 0; i < n; i++) o[i] = at(s + i); return await auspacken(o);
  } finally { URL.revokeObjectURL(u); }
}

/* ---------- Sichern und Zurückholen ---------- */
async function allesPacken() { const d = {}; for (const k of [...slotKeys.flatMap(k => ['w_' + k, 'm_' + k]), 'kampagnen', 'custom']) { const v = await fetchS(k); if (v) d[k] = v; } return { sicherung: 1, saved: Date.now(), jetzt: pack(), d }; }
const istWelt = s => !!s && typeof s === 'object' && s.w > 0 && s.h > 0 && Array.isArray(s.cr);
const vereine = (a, b) => { for (const [k, v] of Object.entries(b || {})) { if (k === '__proto__') continue; const o = a[k]; a[k] = typeof v === 'number' && typeof o === 'number' ? Math.max(o, v) : Array.isArray(v) && Array.isArray(o) ? [...new Set([...o, ...v])] : o ?? v; } return a; };
async function zurueckholen(s) { // gibt eine Meldung zurück; vorhandene Plätze werden nie überschrieben
  if (!s?.sicherung) { if (!istWelt(s)) throw 0; openWorld(s); saveTo('auto'); return `${W.name} ist geladen.`; }
  const M = await metas(), d = s.d || {}; let neu = 0, voll = 0; if (!istWelt(s.jetzt)) throw 0;
  if (d.custom) { addCustom(d.custom); saveCustomStore(); } if (d.kampagnen) { vereine(KSTAND, d.kampagnen); store('kampagnen', KSTAND); }
  for (const k of slotKeys) { const w = d['w_' + k]; if (!istWelt(w) || M.some((m, i) => i < SLOTS && m && m.saved === w.saved && m.name === w.name)) continue; let i = +k - 1; if (M[i]) i = slotKeys.findIndex((_, j) => !M[j]); if (i < 0) { voll++; continue; } const m = d['m_' + k] || metaOf(w); if (typeof m.th !== 'string' || !m.th.startsWith('data:image/')) delete m.th; await store('w_' + (i + 1), w); await store('m_' + (i + 1), m); M[i] = m; neu++; }
  openWorld(s.jetzt); saveTo('auto'); return `${W.name} ist geladen.${neu ? ` ${neu === 1 ? 'Ein Speicherplatz ist' : neu + ' Speicherplätze sind'} zurück.` : ''}${voll ? ` ${voll} passten nicht mehr auf die Plätze.` : ''}`;
}
async function liesDatei(f) { const b = new Uint8Array(await f.arrayBuffer()); if (b[0] === 0x89 && b[1] === 80) return ausBild(b); if (b[0] === 0xff && b[1] === 0xd8 || /^image\/(jpe?g|hei[cf])/.test(f.type)) throw 'Dieses Bild wurde umgewandelt, dabei ging die Welt verloren. Nimm das Original, am besten aus „Dateien“.'; if (b[0] === 0x1f) return auspacken(b); return liesText(new TextDecoder().decode(b)); }
async function liesText(t) { t = t.trim(); const m = t.match(/WELT1:([\sA-Za-z0-9+/=]+?)(?::ENDE|$)/); if (m) { if (!t.includes(':ENDE')) throw 'Der Text ist nicht vollständig. Kopiere ihn bis zum Wort ENDE.'; return auspacken(wUnb64(m[1].replace(/\s+/g, ''))); } return JSON.parse(t); }
async function holen(f) { const keep = pack(); try { const s = await f(), m = await zurueckholen(s); gesichert = performance.now(); closeModal(); toast(m); } catch (e) { if (!W || W.name !== keep.name || W.t !== keep.t) openWorld(keep); toast(typeof e === 'string' ? e : 'Darin steckt keine lesbare Welt.'); } }
const dateiKnopf = (id = 'wFile') => h('label', { class: 'btn s', style: 'display:inline-grid;place-items:center;cursor:pointer' }, 'Aus Bild oder Datei laden', h('input', { type: 'file', id, accept: '.json,.png,.txt,application/json,image/png,text/plain', style: 'position:absolute;opacity:0;width:1px;height:1px', onchange: e => { const f = e.target.files[0]; e.target.value = ''; if (f) holen(() => liesDatei(f)); } }));

function openText() { const a = h('textarea', { id: 'wText', rows: 6, spellcheck: false, placeholder: 'WELT1:…', style: 'width:100%;font-size:16px;user-select:text;-webkit-user-select:text' }); modal('Welt aus Text laden', [h('p', {}, 'Füge hier den Text ein, den du beim Sichern kopiert hast.'), a, h('div', { class: 'row', style: 'margin-top:10px' }, btn('Laden', () => holen(() => liesText(a.value)), ''), btn('Zurück', openSaves))]); }
let sichNr = 0;
async function openSichern(alles) {
  const nr = ++sichNr, name = W.name, fn = `${name.replace(/[^\wäöüÄÖÜß-]+/g, '_')}${alles ? '_alles' : ''}`; const kopf = h('div', { class: 'seg', role: 'group', 'aria-label': 'Umfang' }, [[0, 'Nur diese Welt'], [1, 'Alle Welten']].map(([v, t]) => h('button', { class: !!alles === !!v ? 'on' : '', 'aria-pressed': !!alles === !!v, onclick: () => openSichern(v) }, t)));
  modal('Welt sichern', [kopf, h('p', { class: 'mut', id: 'siWart' }, 'Die Welt wird verpackt …')], () => { sichNr++; });
  await new Promise(r => setTimeout(r, 40)); let o, b, png; try { o = alles ? await allesPacken() : pack(); b = await packen(o); png = await bildAus(b, alles ? 'Alle Welten, ' + new Date().toLocaleDateString('de-DE') : `${name}, ${when(W.t)}`); } catch (_) { if (nr === sichNr) $('siWart').textContent = 'Das Sichern hat nicht geklappt. Schließe andere Tabs und versuche es noch einmal.'; return; }
  if (nr !== sichNr) return; const url = URL.createObjectURL(new Blob([png], { type: 'image/png' })), code = b.length < 1.5e6 ? 'WELT1:' + wB64(b) + ':ENDE' : '', fertig = () => { gesichert = performance.now(); pille(0); };
  const im = h('img', { src: url, id: 'siBild', alt: 'Karte von ' + name + ' mit eingebauter Welt', style: 'display:block;width:min(100%,260px);max-height:46vh;object-fit:contain;object-position:top;margin:8px auto;border:3px solid var(--ink);-webkit-touch-callout:default;-webkit-user-select:auto;user-select:auto;touch-action:auto;image-rendering:pixelated' });
  for (const e of ['contextmenu', 'touchstart']) im.addEventListener(e, () => { if (e === 'contextmenu') fertig(); else im._t = setTimeout(fertig, 600); }, { passive: true }); for (const e of ['touchend', 'touchmove']) im.addEventListener(e, () => clearTimeout(im._t), { passive: true });
  const kopier = async () => { let ok = false; try { await navigator.clipboard.writeText(code); ok = true; } catch (_) { const a = h('textarea', { readonly: true, style: 'position:fixed;left:0;top:0;opacity:0;font-size:16px;user-select:text;-webkit-user-select:text' }); a.value = code; document.body.append(a); a.focus(); a.setSelectionRange(0, code.length); try { ok = document.execCommand('copy'); } catch (_) { /* nicht erlaubt */ } a.remove(); } if (ok) fertig(); toast(ok ? 'Kopiert. Füge den Text jetzt in eine Notiz ein und speichere sie.' : 'Dieser Browser erlaubt das Kopieren nicht. Nimm das Bild.'); };
  const dlZeile = h('div'); const zeigDl = d => { if (d && nr === sichNr) dlZeile.replaceChildren(h('div', { class: 'sec' }, h('h3', {}, 'Als Datei'), btn('Herunterladen', async () => { try { await d.save({ filename: fn + '.json', data: JSON.stringify(o) }); fertig(); toast('Die Datei ist gespeichert.'); } catch (_) { toast('Die Datei wurde nicht gespeichert.'); } }, ''))); }; downloadsCap.then(zeigDl);
  modal('Welt sichern', [kopf, dlZeile, h('div', { class: 'sec' }, h('h3', {}, 'Als Bild'), h('p', { style: 'margin:0' }, 'In diesem Bild steckt ', alles ? 'alles: deine Welten, die Kampagne und eigene Wesen.' : 'die ganze Welt.', ' Halte den Finger darauf. Auf dem iPhone: ', h('b', {}, 'Teilen'), ', dann ', h('b', {}, 'In Dateien sichern'), '. Auf Android: Bild herunterladen.'), im, h('p', { class: 'mut' }, 'Schicke das Bild nicht als Foto über einen Messenger, sonst wird es verkleinert und die Welt geht verloren. Als Datei verschickt bleibt sie erhalten.')),
    code ? h('div', { class: 'sec' }, h('h3', {}, 'Als Text'), h('p', { style: 'margin:0 0 6px' }, `Falls das Bild nicht klappt: Kopiere den Text in eine Notiz (${Math.round(code.length / 1000).toLocaleString('de-DE')} Tausend Zeichen).`), btn('Text kopieren', kopier)) : null, h('p', { class: 'mut' }, 'Zurückholen: Menü, Speichern und laden, „Aus Bild oder Datei laden“.')], () => { sichNr++; URL.revokeObjectURL(url); });
}

/* ---------- Hinweis und Erinnerung ---------- */
const warnung = () => fluechtig() ? h('div', { class: 'card', id: 'flWarn', style: 'display:block;margin-bottom:10px;border-color:#b3402c' }, h('b', {}, 'Hier bleibt nichts dauerhaft gespeichert'), h('span', { style: 'display:block;margin:2px 0 8px' }, FL_TXT), btn('Welt jetzt sichern', () => openSichern(1), '')) : null;
function pille(an) { let p = $('siPille'); if (!an) return p?.remove(); if (p) return; p = h('div', { id: 'siPille', role: 'status' }, h('span', {}, 'Welt noch nicht gesichert'), btn('Sichern', () => { pille(0); openSichern(1); }, ''), btn('Später', () => pille(0))); document.body.append(p); }
{ const c = document.createElement('style'); c.textContent = '#siPille{position:fixed;z-index:5;left:6px;right:62px;top:calc(68px + var(--st) + var(--q,0px));max-width:430px;display:flex;align-items:center;gap:6px;padding:6px 8px 9px;background:var(--sand);border:3px solid var(--ink);font-size:14px;font-weight:700;line-height:1.2}#siPille span{flex:1}#siPille .btn{flex:none}.drin #siPille{display:none}'; document.head.append(c); }
// nach 4 Minuten Spiel, danach alle 15 Minuten, solange nicht neu gesichert wurde
setInterval(() => { if (!W || document.hidden || !fluechtig() || !$('modal').hidden) return; spielzeit += 10; if (spielzeit - erinnert >= (erinnert ? 900 : 240) && performance.now() - gesichert > (gesichert ? 9e5 : 0)) { erinnert = spielzeit; pille(1); } }, 1e4);
