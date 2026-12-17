// Thumbnail for video 02 -> out/thumbnail.png ("Claude Runs YouTube"), from the owner's sketch:
// the Claude Code mascot (pixel style) peeking out from behind the Earth, with the YouTube play button on the globe.
const path = require('path');
const K = require('../../engine/kit');
const { render } = require('../../engine/thumb');

const CLAY = '#d97757';

function glow(x, y, r, rgb, a) { const c = K.ctx(); const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }

// the Claude Code mascot, in pixels: a blocky body, two tall dark eyes, stubby arms out to the sides, four legs
const MASCOT = [
  '..XXXXXXX..',
  '..XEXXXEX..',
  '..XEXXXEX..',
  'XXXXXXXXXXX',
  'XXXXXXXXXXX',
  '..XXXXXXX..',
  '..X.X.X.X..',
  '..X.X.X.X..',
];
function mascot(x, y, cell) {
  const c = K.ctx(); const w = MASCOT[0].length * cell; const x0 = x - w / 2;
  const each = (fn) => MASCOT.forEach((row, r) => [...row].forEach((ch, k) => fn(ch, x0 + k * cell, y + r * cell)));
  c.save(); c.shadowColor = 'rgba(217,119,87,0.85)'; c.shadowBlur = 110; c.fillStyle = CLAY; each((ch, px, py) => { if (ch !== '.') c.fillRect(px, py, cell + 1, cell + 1); }); c.restore();
  c.fillStyle = CLAY; each((ch, px, py) => { if (ch !== '.') c.fillRect(px, py, cell + 1, cell + 1); });
  c.fillStyle = '#1c1412'; each((ch, px, py) => { if (ch === 'E') c.fillRect(px, py, cell + 1, cell + 1); });
}

// the Earth: ocean, continents, a soft terminator and an atmosphere rim
function earth(x, y, r) {
  const c = K.ctx();
  glow(x, y, r * 1.18, '120,190,255', 0.45);
  c.save(); c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.clip();
  const sea = c.createRadialGradient(x - r * 0.25, y - r * 0.8, r * 0.05, x, y - r * 0.3, r * 1.1); sea.addColorStop(0, '#4aa3ff'); sea.addColorStop(0.7, '#1c5fc4'); sea.addColorStop(1, '#0b2a63');
  c.fillStyle = sea; c.fillRect(x - r, y - r, 2 * r, 2 * r);
  const land = (pts, col) => { c.fillStyle = col; const P = pts.map(([px, py]) => [x + px * r, y + py * r]); const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); const m0 = mid(P[P.length - 1], P[0]); c.moveTo(...m0); P.forEach((p, i) => { const m = mid(p, P[(i + 1) % P.length]); c.quadraticCurveTo(p[0], p[1], m[0], m[1]); }); c.closePath(); c.fill(); };
  const G = '#4caf50', G2 = '#3d8f41';
  land([[-0.78, -0.42], [-0.6, -0.62], [-0.38, -0.6], [-0.3, -0.44], [-0.42, -0.3], [-0.38, -0.12], [-0.5, 0.0], [-0.62, -0.1], [-0.74, -0.24]], G);
  land([[-0.46, 0.06], [-0.34, 0.08], [-0.3, 0.3], [-0.4, 0.5], [-0.5, 0.36]], G2);
  land([[0.12, -0.7], [0.34, -0.74], [0.6, -0.62], [0.78, -0.44], [0.66, -0.3], [0.44, -0.34], [0.3, -0.48], [0.16, -0.5]], G);
  land([[0.5, -0.12], [0.7, -0.16], [0.8, 0.04], [0.7, 0.24], [0.54, 0.16]], G2);
  land([[-0.08, -0.36], [0.06, -0.4], [0.1, -0.28], [0.0, -0.22]], G2);
  c.fillStyle = 'rgba(255,255,255,0.55)'; [[-0.2, -0.55, 0.16], [0.5, -0.05, 0.12], [-0.65, 0.2, 0.1]].forEach(([px, py, s]) => { c.beginPath(); c.ellipse(x + px * r, y + py * r, s * r, s * r * 0.28, -0.2, 0, Math.PI * 2); c.fill(); });
  const sh = c.createRadialGradient(x - r * 0.25, y - r * 0.75, r * 0.3, x, y - r * 0.2, r * 1.1); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,20,0.6)'); c.fillStyle = sh; c.fillRect(x - r, y - r, 2 * r, 2 * r);
  c.restore();
  c.strokeStyle = 'rgba(170,220,255,0.8)'; c.lineWidth = 8; c.beginPath(); c.arc(x, y, r - 4, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
}

// the YouTube play button
function playButton(x, y, w) {
  const c = K.ctx(); const h = w * 0.7;
  c.save(); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 60; c.shadowOffsetY = 20; K.card(x - w / 2, y - h / 2, w, h, '#ff0033', h * 0.3); c.restore();
  c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x - w * 0.12, y - h * 0.24); c.lineTo(x - w * 0.12, y + h * 0.24); c.lineTo(x + w * 0.17, y); c.closePath(); c.fill();
}

render(path.join(__dirname, 'out', 'thumbnail.png'), () => {
  K.bg('#14100e', '#030304', 960, 400, 1300);
  mascot(960, 80, 84);
  earth(960, 1130, 640);
  playButton(960, 790, 440);
});
