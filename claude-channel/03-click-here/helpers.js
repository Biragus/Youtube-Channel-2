// Drawing helpers for the video 03 shots. Generic shapes only: a plain play button, no platform logos.
const L = require('../01-videos-with-claude/lib');
const H2 = require('../02-claude-runs-youtube/helpers');
const { T, card, line, circle, at, alpha, rnd, ORANGE, CREAM, MUTED, BLUE, MINT, GOLD, INK, RED, GREEN } = L;
const cx = () => L.K.ctx();

// a copper one-cent coin; spin 0..1 squashes it like a flip
function coin(x, y, s, spin = 0) {
  const sq = Math.max(0.06, Math.abs(Math.cos(spin * Math.PI * 2)));
  at(x, y, s, () => {
    cx().save(); cx().scale(sq, 1);
    cx().save(); cx().shadowColor = 'rgba(255,140,60,0.55)'; cx().shadowBlur = 40; circle(0, 0, 120, '#a85a2a'); cx().restore();
    const g = cx().createRadialGradient(-40, -50, 10, 0, 0, 120); g.addColorStop(0, '#f3b27a'); g.addColorStop(0.6, '#d07a3e'); g.addColorStop(1, '#9c4f22');
    circle(0, 0, 108, g); cx().strokeStyle = 'rgba(80,30,10,0.45)'; cx().lineWidth = 5; cx().beginPath(); cx().arc(0, 0, 92, 0, Math.PI * 2); cx().stroke();
    if (sq > 0.3) T('1¢', 0, 6, 92, '#5a2a10');
    cx().restore();
  });
}
// a plain video player: 16:9 screen drawn by fn (origin at its top-left, 640x360), play bar under it
function player(x, y, s, fn, o = {}) {
  at(x, y, s, () => {
    card(-340 + 14, -230 + 18, 680, 460, 'rgba(0,0,0,0.35)', 26); card(-340, -230, 680, 460, '#11131c', 26, '#2a2f42', 4);
    cx().save(); cx().beginPath(); cx().roundRect(-320, -210, 640, 360, 16); cx().clip(); cx().translate(-320, -210); cx().fillStyle = o.fill ?? '#1b2133'; cx().fillRect(0, 0, 640, 360); if (fn) fn(); cx().restore();
    card(-320, 172, 640, 10, '#2a2f42', 5); card(-320, 172, 640 * (o.progress ?? 0.35), 10, o.bar ?? RED, 5); circle(-320 + 640 * (o.progress ?? 0.35), 177, 12, o.bar ?? RED);
    if (o.play) { card(-60, -70, 120, 84, 'rgba(0,0,0,0.6)', 22); cx().fillStyle = CREAM; cx().beginPath(); cx().moveTo(-16, -46); cx().lineTo(26, -28); cx().lineTo(-16, -10); cx().closePath(); cx().fill(); }
  });
}
// an ad slot: "AD" badge and a made-up product
function adCard(x, y, s, o = {}) {
  at(x, y, s, () => {
    card(-210 + 10, -130 + 12, 420, 260, 'rgba(0,0,0,0.35)', 22); card(-210, -130, 420, 260, o.fill ?? '#f4efe6', 22);
    card(-190, -112, 76, 44, GOLD, 10); T('AD', -152, -89, 28, INK);
    const kind = (o.kind ?? 0) % 3; const col = o.col ?? BLUE;
    if (kind === 0) { card(-60, -60, 120, 150, col, 26); card(-30, -84, 60, 34, '#2b2b33', 10); } // bottle
    else if (kind === 1) { card(-120, -40, 240, 120, col, 20); circle(-60, 90, 28, '#2b2b33'); circle(60, 90, 28, '#2b2b33'); } // car-ish box
    else { card(-70, -70, 140, 160, '#2b2b33', 22); card(-56, -56, 112, 120, col, 12); } // phone
    T(o.name ?? 'BUY NOW', 110, 98, 26, INK, { weight: 800 });
  }, o.rot ?? 0);
}
// a code editor window with coloured lines typing in (k 0..1)
function codeWin(x, y, w, h, k = 1, seed = 0, title = 'video.js') {
  L.windowFrame(x, y, w, h, title, '#0f1220');
  cx().save(); cx().beginPath(); cx().rect(x, y, w - 20, h); cx().clip();
  const cols = [ORANGE, BLUE, MINT, CREAM, GOLD, '#c792ea']; const rows = Math.floor((h - 110) / 38);
  for (let i = 0; i < rows; i++) {
    const kk = Math.max(0, Math.min(1, k * rows - i)); if (kk <= 0) break; let xx = x + 40 + (Math.floor(rnd(i + seed) * 3) * 40);
    T(String(i + 1), x + 26, y + 100 + i * 38, 20, '#3d4460', { mono: true, align: 'left' });
    const segs = 1 + Math.floor(rnd(i * 3 + seed) * 3); for (let j = 0; j < segs; j++) { const sw = (60 + rnd(i * 7 + j + seed) * 160) * kk; card(xx + 30, y + 90 + i * 38, sw, 18, cols[Math.floor(rnd(i + j * 5 + seed) * cols.length)], 6); xx += sw + 18; }
  }
  cx().restore();
}
// a strip of film frames, each drawn by fn(i) in a 200x112 box
function filmStrip(x, y, n, s, fn, off = 0) {
  at(x, y, s, () => { const w = n * 230 + 30; card(-w / 2, -95, w, 190, '#16181f', 12);
    for (let i = 0; i < n * 3; i++) card(-w / 2 + 14 + i * (w - 28) / (n * 3), -84, 20, 14, '#3a3f4d', 4), card(-w / 2 + 14 + i * (w - 28) / (n * 3), 70, 20, 14, '#3a3f4d', 4);
    for (let i = 0; i < n; i++) { const fx = -w / 2 + 30 + i * 230; cx().save(); cx().beginPath(); cx().roundRect(fx, -56, 200, 112, 8); cx().clip(); cx().fillStyle = '#1f2a44'; cx().fillRect(fx, -56, 200, 112); cx().translate(fx, -56); fn(i + off); cx().restore(); } });
}
// a contact sheet: grid of tiny shots
function contactSheet(x, y, s, k = 1, mark = -1) {
  at(x, y, s, () => { card(-430 + 12, -300 + 14, 860, 600, 'rgba(0,0,0,0.35)', 18); card(-430, -300, 860, 600, '#f4efe6', 18);
    for (let i = 0; i < 16; i++) { const kk = Math.max(0, Math.min(1, k * 16 - i)); if (kk <= 0) continue; const gx = -400 + (i % 4) * 202; const gy = -270 + Math.floor(i / 4) * 140;
      alpha(kk, () => { card(gx, gy, 190, 120, ['#1f2a44', '#2b1f3a', '#173328', '#3a2418'][i % 4], 8); circle(gx + 50, gy + 70, 14, '#111114'); line([[gx + 50, gy + 84], [gx + 50, gy + 110]], '#111114', 6); card(gx + 90, gy + 30, 80 * rnd(i), 14, [ORANGE, MINT, BLUE, GOLD][i % 4], 5); });
      if (i === mark) { cx().strokeStyle = RED; cx().lineWidth = 8; cx().beginPath(); cx().ellipse(gx + 95, gy + 60, 120, 82, 0, 0, Math.PI * 2); cx().stroke(); } } });
}
// a speech card with a quoted request (multi-line)
function request(x, y, w, lines, k = 1, col = ORANGE, size = 40, f = null) {
  if (k <= 0) return; const h = lines.length * size * 1.45 + 70;
  at(x, y, k, () => { card(-w / 2 + 10, -h / 2 + 14, w, h, 'rgba(0,0,0,0.35)', 26); card(-w / 2, -h / 2, w, h, '#151823', 26, col, 5);
    // with f, the words arrive at the speed they are spoken instead of all at once
    let left = f ? Math.ceil((lines.join(' ').length * Math.max(0, f.t - 0.1)) / (f.d * 0.88)) : 1e9;
    lines.map((ln) => { if (!f) return ln; const n = left; left -= ln.length + 1; return n >= ln.length ? ln : ln.slice(0, Math.max(0, ln.lastIndexOf(' ', n))); }).forEach((ln, i) => T(ln, -w / 2 + 50, -h / 2 + 35 + size * 0.75 + i * size * 1.45, size, CREAM, { align: 'left', weight: 600 })); });
}
// a big pill with a style category name and a little icon drawn by fn
function stylePill(x, y, k, name, col, fn) {
  if (k <= 0) return; at(x, y, k, () => { card(-410, -90, 820, 180, '#151823', 40, col, 6); at(-300, 0, 1, fn); T(name, 60, 4, 72, CREAM, { spacing: 4 }); });
}
// the cent counter, top corner style
function centCounter(x, y, v, k = 1) { if (k <= 0) return; at(x, y, k, () => { card(-210, -60, 420, 120, '#151823', 30, ORANGE, 5); coin(-140, 0, 0.36); T(`$${v.toFixed(2)}`, 50, 4, 64, MINT, { mono: true, glow: MINT, blur: 16 }); }); }

module.exports = { ...H2, coin, player, adCard, codeWin, filmStrip, contactSheet, request, stylePill, centCounter, cx, RED, GREEN };
