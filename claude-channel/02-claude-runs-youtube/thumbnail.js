// Thumbnail for video 02 -> out/thumbnail.png ("Claude Runs YouTube"), from the owner's sketch:
// the Claude Code mascot (pixel style) peeking out from behind the Earth, with the YouTube play button on the globe.
const path = require('path');
const K = require('../../engine/kit');
const { render } = require('../../engine/thumb');

const CLAY = '#d97757';

function glow(x, y, r, rgb, a) { const c = K.ctx(); const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }

// the Claude starburst: rays of slightly different lengths with rounded tips
function claudeMark(x, y, r) {
  const c = K.ctx(); const lens = [1, 0.82, 0.95, 0.78, 1, 0.86, 0.93, 0.8, 0.98, 0.84, 0.9, 0.79];
  c.save(); c.translate(x, y); c.rotate(-0.12); c.shadowColor = 'rgba(255,60,30,0.9)'; c.shadowBlur = 90; c.fillStyle = CLAY;
  lens.forEach((k, i) => { const L = r * k; const w0 = r * 0.07; const w1 = r * 0.1; c.save(); c.rotate((i / 12) * Math.PI * 2); c.beginPath(); c.moveTo(-w0, 0); c.lineTo(-w1, -L + w1); c.arc(0, -L + w1, w1, Math.PI, 0); c.lineTo(w0, 0); c.closePath(); c.fill(); c.restore(); });
  c.beginPath(); c.arc(0, 0, r * 0.14, 0, Math.PI * 2); c.fill(); c.restore();
}
const SUIT = '#0e0f14', RIM = 'rgba(255,50,25,0.75)';
// shoulders and chest in a dark suit, white collar and a red tie, behind the Earth
function body(x, y) {
  const c = K.ctx();
  const torso = () => { c.beginPath(); c.moveTo(x - 520, y + 760); c.lineTo(x - 500, y + 160); c.quadraticCurveTo(x - 480, y + 30, x - 330, y + 5); c.quadraticCurveTo(x - 200, y - 20, x - 110, y - 20); c.lineTo(x + 110, y - 20); c.quadraticCurveTo(x + 200, y - 20, x + 330, y + 5); c.quadraticCurveTo(x + 480, y + 30, x + 500, y + 160); c.lineTo(x + 520, y + 760); c.closePath(); };
  c.save(); c.shadowColor = RIM; c.shadowBlur = 70; torso(); c.fillStyle = SUIT; c.fill(); c.restore();
  torso(); c.strokeStyle = RIM; c.lineWidth = 5; c.stroke();
  // collar, tie, lapels
  c.fillStyle = '#e9e4da'; c.beginPath(); c.moveTo(x - 110, y - 20); c.lineTo(x, y + 120); c.lineTo(x + 110, y - 20); c.closePath(); c.fill();
  c.fillStyle = '#b3121a'; c.beginPath(); c.moveTo(x - 30, y + 30); c.lineTo(x + 30, y + 30); c.lineTo(x + 45, y + 260); c.lineTo(x, y + 320); c.lineTo(x - 45, y + 260); c.closePath(); c.fill();
  c.fillStyle = '#1a1c24'; c.beginPath(); c.moveTo(x - 110, y - 20); c.lineTo(x - 30, y + 160); c.lineTo(x - 190, y + 120); c.closePath(); c.fill(); c.beginPath(); c.moveTo(x + 110, y - 20); c.lineTo(x + 30, y + 160); c.lineTo(x + 190, y + 120); c.closePath(); c.fill();
}
// an arm reaching from the shoulder, ending in a hand whose fingers curl over the globe
// a big gloved hand resting on the globe, fingers together and curled over the edge.
// local frame: +y points into the globe, the wrist is up at -y; dir mirrors it.
function hand(x, y, rot, dir, sc = 1) {
  const c = K.ctx(); const GL = '#1c1d24', GL2 = '#121318';
  K.at(x, y, sc, () => {
    c.save(); c.scale(dir, 1);
    c.shadowColor = 'rgba(0,0,0,0.7)'; c.shadowBlur = 50; c.shadowOffsetY = 20;
    // cuff
    K.card(-120, -330, 240, 80, '#ece6da', 26);
    c.fillStyle = '#c9c1b2'; c.fillRect(-120, -262, 240, 12);
    // thumb, tucked along the inner side
    c.fillStyle = GL; c.beginPath(); c.ellipse(165, -40, 50, 125, -0.35, 0, Math.PI * 2); c.fill();
    // back of the hand
    c.beginPath(); c.moveTo(-130, -255); c.lineTo(120, -255); c.quadraticCurveTo(175, -150, 165, -10);
    c.lineTo(-165, -10); c.quadraticCurveTo(-170, -150, -130, -255); c.closePath(); c.fill();
    // four fingers side by side: first joint lies flat, tips curl down out of sight
    const W = 80, G = 3, X0 = -2 * W - 1.5 * G;
    for (let i = 0; i < 4; i++) {
      const fx = X0 + i * (W + G); const len = [190, 225, 215, 175][i];
      c.fillStyle = GL; K.card(fx, -60, W, len, GL, 38);
    }
    c.shadowColor = 'transparent';
    for (let i = 0; i < 4; i++) { const fx = X0 + i * (W + G); const len = [190, 225, 215, 175][i];
      c.strokeStyle = GL2; c.lineWidth = 5; c.beginPath(); c.moveTo(fx + 16, len * 0.45); c.quadraticCurveTo(fx + W / 2, len * 0.45 + 8, fx + W - 16, len * 0.45); c.stroke(); }
    c.restore();
    // rim light along the knuckles and the outer edge
    c.save(); c.scale(dir, 1); c.strokeStyle = RIM; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-160, -30); c.quadraticCurveTo(-172, -150, -128, -250); c.stroke();
    c.strokeStyle = 'rgba(255,90,60,0.35)'; c.lineWidth = 4;
    for (let i = 0; i < 4; i++) { const fx = X0 + i * (W + G); c.beginPath(); c.moveTo(fx + 14, -20); c.quadraticCurveTo(fx + W / 2, -34, fx + W - 14, -20); c.stroke(); }
    c.restore();
  }, rot);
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
  const c = K.ctx();
  K.bg('#3d0806', '#030202', 960, 300, 1250);
  glow(960, 260, 700, '255,30,10', 0.45);
  body(960, 430);
  claudeMark(960, 230, 210);
  const EX = 960, EY = 1580, ER = 920;
  earth(EX, EY, ER);
  c.save(); c.beginPath(); c.arc(EX, EY, ER, 0, Math.PI * 2); c.clip(); const rg = c.createLinearGradient(0, EY - ER, 0, EY - ER + 380); rg.addColorStop(0, 'rgba(255,40,20,0.5)'); rg.addColorStop(1, 'rgba(255,40,20,0)'); c.fillStyle = rg; c.fillRect(EX - ER, EY - ER, 2 * ER, 400); c.restore();
  playButton(960, 920, 360);
  hand(560, 900, -0.45, 1, 0.75); hand(1360, 900, 0.45, -1, 0.75);
  const v = c.createRadialGradient(960, 540, 520, 960, 540, 1150); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.7)'); c.fillStyle = v; c.fillRect(0, 0, 1920, 1080);
});
