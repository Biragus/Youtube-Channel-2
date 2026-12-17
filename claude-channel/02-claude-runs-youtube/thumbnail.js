// Thumbnail for video 02 -> out/thumbnail.png ("Claude Runs YouTube").
// The Claude mark, big and glowing, behind a wireframe globe with the YouTube play button on its face.
const path = require('path');
const K = require('../../engine/kit');
const { render } = require('../../engine/thumb');

const CLAY = '#d97757';

function glow(x, y, r, rgb, a) { const c = K.ctx(); const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }

// the Claude starburst: tapered rays of slightly different lengths around a centre
function claudeMark(x, y, r) {
  const c = K.ctx(); const n = 12; const lens = [1, 0.82, 0.95, 0.78, 1, 0.86, 0.93, 0.8, 0.98, 0.84, 0.9, 0.79];
  c.save(); c.translate(x, y); c.rotate(-0.12); c.shadowColor = 'rgba(217,119,87,0.85)'; c.shadowBlur = 90; c.fillStyle = CLAY;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2; const L = r * lens[i]; const w0 = r * 0.06; const w1 = r * 0.085;
    c.save(); c.rotate(a); c.beginPath(); c.moveTo(-w0, 0); c.lineTo(-w1, -L + w1); c.arc(0, -L + w1, w1, Math.PI, 0); c.lineTo(w0, 0); c.closePath(); c.fill(); c.restore();
  }
  c.beginPath(); c.arc(0, 0, r * 0.13, 0, Math.PI * 2); c.fill();
  c.restore();
}

// a wireframe globe, lit from the top left
function globe(x, y, r) {
  const c = K.ctx();
  c.save(); c.shadowColor = 'rgba(0,0,0,0.7)'; c.shadowBlur = 80; c.shadowOffsetY = 30;
  const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); g.addColorStop(0, '#3b7bd8'); g.addColorStop(0.6, '#1a3f86'); g.addColorStop(1, '#0b1a3d');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); c.restore();
  c.save(); c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.clip();
  c.strokeStyle = 'rgba(150,200,255,0.45)'; c.lineWidth = 4;
  for (let i = -3; i <= 3; i++) { const yy = y + (i / 4) * r; const rx = Math.sqrt(Math.max(0, r * r - (yy - y) ** 2)); c.beginPath(); c.ellipse(x, yy, rx, rx * 0.12, 0, 0, Math.PI * 2); c.stroke(); }
  for (let i = 0; i < 6; i++) { const k = Math.cos((i / 6) * Math.PI); c.beginPath(); c.ellipse(x, y, Math.abs(k) * r + 1, r, 0, 0, Math.PI * 2); c.stroke(); }
  // rim light
  c.restore();
  c.strokeStyle = 'rgba(170,215,255,0.6)'; c.lineWidth = 6; c.beginPath(); c.arc(x, y, r - 3, Math.PI * 0.9, Math.PI * 1.6); c.stroke();
}

// the YouTube play button
function playButton(x, y, w) {
  const c = K.ctx(); const h = w * 0.7;
  c.save(); c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 50; c.shadowOffsetY = 18; K.card(x - w / 2, y - h / 2, w, h, '#ff0033', h * 0.3); c.restore();
  c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x - w * 0.12, y - h * 0.24); c.lineTo(x - w * 0.12, y + h * 0.24); c.lineTo(x + w * 0.17, y); c.closePath(); c.fill();
}

render(path.join(__dirname, 'out', 'thumbnail.png'), () => {
  K.bg('#2a1710', '#050507', 960, 540, 1300);
  glow(960, 540, 900, '217,119,87', 0.35);
  claudeMark(960, 540, 600);
  globe(960, 560, 300);
  playButton(960, 560, 350);
});
