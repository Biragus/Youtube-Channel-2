// Thumbnail for video 02 -> out/thumbnail.png ("Claude Runs YouTube"), from the owner's sketch:
// the Claude Code mascot's big orange head peeking out from behind the Earth, with the YouTube play button on the globe.
const path = require('path');
const K = require('../../engine/kit');
const { render } = require('../../engine/thumb');

const CLAY = '#d97757';

function glow(x, y, r, rgb, a) { const c = K.ctx(); const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }

// the mascot's head: a blocky orange slab with two tall dark eyes
function head(x, y, w, h) {
  const c = K.ctx();
  c.save(); c.shadowColor = 'rgba(217,119,87,0.8)'; c.shadowBlur = 120; K.card(x - w / 2, y, w, h, CLAY, 26); c.restore();
  const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(0,0,0,0.15)'); K.card(x - w / 2, y, w, h, g, 26);
  for (const ex of [-0.25, 0.25]) K.card(x + ex * w - 48, y + h * 0.28, 96, 190, '#1c1412', 18);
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
  head(960, 110, 860, 620);
  earth(960, 1130, 640);
  playButton(960, 790, 440);
});
