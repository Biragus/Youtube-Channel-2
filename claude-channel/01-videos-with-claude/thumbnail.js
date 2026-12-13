// Thumbnails for video 01 -> out/thumbnail-a.png ("THE LAZY WAY") and out/thumbnail-b.png ("IT'S POSSIBLE?").
// A generic revenue dashboard (no platform logo) with a big number, the owner's shocked photo, one line of text.
const path = require('path');
const K = require('../../engine/kit');
const { big, render } = require('../../engine/thumb');
const { loadImage } = require('@napi-rs/canvas');
let FACE = null; // the owner's own photo (transparent PNG), assets/face-shock.png

function dashboard(x, y, s) {
  K.at(x, y, s, () => {
    const c = K.ctx();
    K.card(-470 + 16, -300 + 22, 940, 600, 'rgba(0,0,0,0.45)', 34);
    K.card(-470, -300, 940, 600, '#ffffff', 34);
    K.T('Estimated revenue', -420, -230, 40, '#5f6368', { weight: 700, align: 'left' });
    K.T('Last 28 days', 420, -230, 32, '#9aa0a6', { weight: 600, align: 'right' });
    K.T('$27,480', -425, -130, 150, '#0d0f16', { weight: 900, align: 'left' });
    K.card(240, -170, 170, 70, '#e6f4ea', 35); K.T('▲ 312%', 325, -134, 38, '#188038', { weight: 900 });
    // rising chart with filled area
    const pts = [0.05, 0.08, 0.07, 0.12, 0.11, 0.18, 0.2, 0.28, 0.33, 0.45, 0.52, 0.66, 0.78, 0.95];
    const X = (i) => -420 + (i / (pts.length - 1)) * 840; const Y = (v) => 250 - v * 260;
    c.strokeStyle = '#e8eaed'; c.lineWidth = 3; for (let g = 0; g < 4; g++) { c.beginPath(); c.moveTo(-420, 250 - g * 87); c.lineTo(420, 250 - g * 87); c.stroke(); }
    const grad = c.createLinearGradient(0, -20, 0, 250); grad.addColorStop(0, 'rgba(52,168,83,0.45)'); grad.addColorStop(1, 'rgba(52,168,83,0.02)');
    c.beginPath(); c.moveTo(X(0), 250); pts.forEach((v, i) => c.lineTo(X(i), Y(v))); c.lineTo(X(pts.length - 1), 250); c.closePath(); c.fillStyle = grad; c.fill();
    c.beginPath(); pts.forEach((v, i) => (i ? c.lineTo(X(i), Y(v)) : c.moveTo(X(i), Y(v)))); c.strokeStyle = '#34a853'; c.lineWidth = 12; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke();
    K.circle(X(pts.length - 1), Y(pts[pts.length - 1]), 18, '#34a853'); K.circle(X(pts.length - 1), Y(pts[pts.length - 1]), 8, '#ffffff');
  });
}

function scene(line1, line2, col2) {
  return () => {
    K.bg('#14301f', '#05080a', 700, 560, 1400);
    dashboard(540, 650, 0.88);
    const c = K.ctx(), h = 1350, w = FACE.width * h / FACE.height, x = 2330 - w;
    const g = c.createRadialGradient(1640, 470, 0, 1640, 470, 720); g.addColorStop(0, 'rgba(255,138,61,0.95)'); g.addColorStop(1, 'rgba(255,138,61,0)');
    c.fillStyle = g; c.fillRect(900, -200, 1300, 1400);
    c.save(); c.shadowColor = 'rgba(255,255,255,0.9)'; c.shadowBlur = 28; c.drawImage(FACE, x, 1080 - h + 170, w, h); c.restore();
    big(line1, 70, 130, 150, '#ffffff'); big(line2, 70 + K.textWidth(line1, 150, false, 2) + 40, 130, 150, col2, { glow: col2 });
  };
}
loadImage(path.join(__dirname, 'assets', 'face-shock.png')).then((img) => {
  FACE = img;
  render(path.join(__dirname, 'out', 'thumbnail-a.png'), scene('THE', 'LAZY WAY', '#ff8a3d'));
render(path.join(__dirname, 'out', 'thumbnail-b.png'), scene("IT'S", 'POSSIBLE?', '#3ddc97'));
});
