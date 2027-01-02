// Nur in der Fassung mit eigener Internetadresse: Home-Bildschirm, Updates und Dateien.
// Wird von bauen.js direkt vor main.js eingebunden und nutzt die Funktionen des Spiels.
const APP = { fassung: '982d8fc53e2578c3', stand: '02.01.2027, 15:43', reg: null, laedt: false, frisch: performance.now(), frage: null };
const alsApp = () => navigator.standalone === true || ['standalone', 'fullscreen', 'minimal-ui'].some(m => matchMedia(`(display-mode: ${m})`).matches);
const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || /Mac/.test(navigator.platform || '') && navigator.maxTouchPoints > 1;
const merk = { get: k => { try { return localStorage.getItem(k); } catch (_) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (_) { /* gesperrt */ } } };

/* ---------- Dateien sichern (ersetzt den Download von claude.ai) ---------- */
window.claude ??= {
  use: async () => ({
    async save({ filename, data }) {
      const b = new Blob([data], { type: 'application/json' }), f = new File([b], filename, { type: b.type });
      if (IOS && navigator.canShare?.({ files: [f] })) return navigator.share({ files: [f] });
      const u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 6e4);
    }
  })
};

/* ---------- Updates ---------- */
const appStil = document.createElement('style');
appStil.textContent = '#apPille,#apHilfe>div{background:var(--sand);border:3px solid var(--ink);box-shadow:inset 0 3px 0 #fbe9bd,inset 0 -4px 0 var(--sand3)}#apPille{position:fixed;z-index:11;left:6px;right:6px;top:calc(6px + var(--st));max-width:560px;display:flex;align-items:center;gap:6px;padding:6px 8px 9px;font-weight:700;line-height:1.2}#apPille span{flex:1}#apHilfe{position:fixed;inset:0;z-index:12;background:rgba(18,24,48,.75);display:flex;align-items:center;justify-content:center;padding:calc(10px + var(--st)) 10px calc(10px + var(--sb))}#apHilfe>div{max-width:440px;max-height:100%;overflow:auto;padding:16px 16px 18px}#apHilfe img{width:72px;height:72px;display:block;margin:0 auto 8px;image-rendering:pixelated;border:3px solid var(--ink)}#apHilfe h2{font-size:22px;text-align:center}#apHilfe ol{padding-left:22px;margin:10px 0}#apHilfe li{margin:6px 0}#apHilfe .row{margin-top:12px}';
document.head.append(appStil);
async function neuLaden() {
  const w = APP.reg?.waiting; if (!w || APP.laedt) return; APP.laedt = true;
  if (W && !await saveTo('auto')) { APP.laedt = false; appPille(); toast('Die Welt ließ sich nicht speichern. Sichere sie erst im Menü, dann kommt das Update beim nächsten Start.'); return; }
  navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true }); w.postMessage('uebernehmen');
}
function appPille() {
  if ($('apPille')) return; const p = h('div', { id: 'apPille', role: 'status' }, h('span', {}, 'Ein Update ist da.'), btn('Jetzt laden', () => { p.remove(); neuLaden(); }, ''), btn('Später', () => p.remove())); document.body.append(p);
}
// Direkt nach dem Öffnen sofort übernehmen, mitten im Spiel nur anbieten.
function updateDa() {
  if (!APP.reg?.waiting || !navigator.serviceWorker.controller) return;
  if (!W) return void setTimeout(updateDa, 300);
  if (performance.now() - APP.frisch < 15e3 && $('modal').hidden && $('story').hidden && !D && !W.ctl) neuLaden(); else appPille();
}
const sucheUpdate = () => APP.reg?.update().catch(() => { });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => {
  APP.reg = r; const horch = n => n?.addEventListener('statechange', () => { if (n.state === 'installed') updateDa(); });
  horch(r.installing); r.addEventListener('updatefound', () => horch(r.installing)); updateDa();
  let weg = 0; document.addEventListener('visibilitychange', () => { if (document.hidden) { weg = Date.now(); return; } if (Date.now() - weg > 6e4) APP.frisch = performance.now(); if (r.waiting) updateDa(); else sucheUpdate(); });
  setInterval(() => { if (!document.hidden) sucheUpdate(); }, 18e5);
}).catch(() => { });
async function updateKnopf() {
  if (!APP.reg) return toast('Updates kommen beim nächsten Öffnen.');
  if (APP.reg.waiting) return neuLaden();
  try { await APP.reg.update(); } catch (_) { return toast('Gerade keine Verbindung. Versuche es später noch einmal.'); }
  toast(APP.reg.installing || APP.reg.waiting ? 'Ein Update wird geladen.' : 'Du hast schon die neueste Fassung.');
}

/* ---------- Auf den Home-Bildschirm ---------- */
addEventListener('beforeinstallprompt', e => { e.preventDefault(); APP.frage = e; if (!merk.get('appHinweis')) appHilfe(); });
addEventListener('appinstalled', () => { APP.frage = null; $('apHilfe')?.remove(); });
function appHilfe() {
  if ($('apHilfe')) return; const zu = () => { merk.set('appHinweis', '1'); d.remove(); };
  const inst = APP.frage ? btn('Installieren', async () => { const f = APP.frage; APP.frage = null; zu(); try { await f.prompt(); } catch (_) { /* abgelehnt */ } }, '') : null;
  const wie = inst ? h('p', {}, 'Dann startet das Spiel mit eigenem Symbol im Vollbild, auch ohne Internet. Updates kommen von selbst.')
    : IOS ? [h('ol', {}, h('li', {}, 'Tippe in Safari auf ', h('b', {}, 'Teilen'), ' (Kasten mit Pfeil nach oben). Siehst du ihn nicht, tippe zuerst auf die drei Punkte.'), h('li', {}, 'Wähle ', h('b', {}, 'Zum Home-Bildschirm'), '. Vielleicht musst du dafür nach unten scrollen oder auf „Mehr“ tippen.'), h('li', {}, 'Tippe auf ', h('b', {}, 'Hinzufügen'), ' und öffne das Spiel ab jetzt über das neue Symbol.')), h('p', {}, h('b', {}, 'Mach das am besten vor dem Spielen.'), ' Welten aus Safari erscheinen nicht von selbst in der App. Du nimmst sie über „Speichern und laden“ und „Welt sichern“ mit.')]
      : h('p', {}, 'Öffne das Menü deines Browsers und wähle „App installieren“ oder „Zum Startbildschirm hinzufügen“.');
  const d = h('div', { id: 'apHilfe', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Als App einrichten' }, h('div', {}, h('img', { src: 'symbole/symbol-192.png', alt: '' }), h('h2', {}, 'Hol dir das Spiel als App'), ...[wie].flat(), h('div', { class: 'row' }, ...[inst, btn(inst ? 'Später' : 'Im Browser weiterspielen', zu)].filter(Boolean)))); document.body.append(d);
}
if (IOS && !alsApp() && !merk.get('appHinweis')) appHilfe();

/* ---------- Demo-Video: liegt in demo/, braucht Internet und kommt nicht in den Offline-Speicher ---------- */
function openDemo() {
  const v = h('video', { controls: true, preload: 'none', style: 'display:block;margin:0 auto;max-width:100%;height:min(68vh,960px);aspect-ratio:9/16;background:#0b2836' }); v.setAttribute('playsinline', ''); v.poster = 'demo/bild.jpg'; v.src = 'demo/demo.mp4';
  const f = h('p', { class: 'mut', role: 'status' }); v.addEventListener('error', () => { f.textContent = 'Das Video lässt sich gerade nicht laden. Dafür brauchst du Internet.'; });
  // Spielmusik schweigt, solange das Video läuft
  v.addEventListener('play', () => { if (typeof MU === 'undefined' || !MU.an) return; MU.an = false; const u = setInterval(() => { if (v.isConnected && !v.paused && !v.ended && !v.closest('[hidden]')) return; clearInterval(u); v.pause(); MU.an = true; }, 200); });
  modal('Demo-Video', [v, f]);
}
{ const alt = modal; modal = function (titel, ...a) { const r = alt(titel, ...a); if (/^Willkommen/.test(titel)) $('sbody').querySelector('.row')?.append(btn('Demo-Video ansehen', openDemo)); return r; }; }

/* ---------- Menü ---------- */
{ const alt = openMenu; openMenu = function (...a) { const r = alt(...a); $('sbody').append(h('div', { class: 'sec', id: 'apMenue' }, h('h3', {}, 'App'), h('div', { class: 'row' }, ...[alsApp() ? null : btn('Als App einrichten', appHilfe), btn('Nach Update suchen', updateKnopf), btn('Demo-Video', openDemo)].filter(Boolean)), h('p', { class: 'mut' }, `Fassung vom ${APP.stand}`))); return r; }; }
