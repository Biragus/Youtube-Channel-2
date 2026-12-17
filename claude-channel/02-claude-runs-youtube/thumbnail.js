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
// a black leather glove resting on the globe, fingers spread.
// local frame: +y points into the globe, wrist up at -y, +x faces the light (toward the head); dir mirrors it.
function hand(x, y, rot, dir, sc = 1) {
  const c = K.ctx();
  // a finger as a chain of phalanges: base point, angle, lengths, widths
  const finger = (bx, by, ang, lens, w0) => {
    const pts = [[bx, by]]; let a = ang, px = bx, py = by;
    lens.forEach((L, i) => { px += Math.sin(a) * L; py += Math.cos(a) * L; pts.push([px, py]); });
    return { pts, w0 };
  };
  const F = [
    finger(98, -14, 0.30, [78, 56, 40], 78),   // index
    finger(34, -2, 0.10, [86, 62, 44], 80),    // middle
    finger(-32, -6, -0.10, [80, 58, 42], 76),  // ring
    finger(-94, -26, -0.32, [64, 46, 34], 66), // pinky
  ];
  // one continuous stroke along the finger (no overlapping caps at the joints), tapering by drawing it twice
  const strokeChain = (f, wMul, col, off = 0) => {
    c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round';
    const P = f.pts.map((p, i) => { const q = f.pts[Math.min(i + 1, f.pts.length - 1)], r = f.pts[Math.max(i - 1, 0)]; const nx = q[1] - r[1], ny = -(q[0] - r[0]); const nl = Math.hypot(nx, ny) || 1; return [p[0] + nx / nl * off, p[1] + ny / nl * off]; });
    c.lineWidth = f.w0 * 0.9 * wMul; c.beginPath(); c.moveTo(...P[0]); for (let i = 1; i < P.length - 1; i++) { const m = [(P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2]; c.quadraticCurveTo(P[i][0], P[i][1], m[0], m[1]); } c.lineTo(...P[P.length - 1]); c.stroke();
  };
  K.at(x, y, sc, () => {
    c.save(); c.scale(dir, 1);
    // contact shadow on the globe
    c.save(); c.filter = 'blur(18px)'; c.globalAlpha = 0.55; c.translate(-10, 28);
    c.fillStyle = '#000'; c.beginPath(); c.ellipse(0, -110, 175, 150, 0, 0, Math.PI * 2); c.fill();
    F.forEach(f => strokeChain(f, 1.05, '#000')); c.restore();
    // cuff with a fold line
    const cg = c.createLinearGradient(-130, 0, 130, 0); cg.addColorStop(0, '#9e978a'); cg.addColorStop(0.6, '#f2ede3'); cg.addColorStop(1, '#d8d1c4');
    K.card(-125, -340, 250, 90, cg, 22); c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(-125, -268, 250, 8);
    // thumb, angled in toward the centre
    const T = { pts: [[120, -150], [185, -70], [222, 0]], w0: 74 };
    strokeChain(T, 1, '#202128'); strokeChain(T, 0.35, 'rgba(255,255,255,0.10)', 16);
    // back of the hand, shaded leather
    const hg = c.createLinearGradient(-170, -260, 160, 0); hg.addColorStop(0, '#111217'); hg.addColorStop(0.55, '#22232a'); hg.addColorStop(1, '#30313a');
    c.fillStyle = hg; c.beginPath(); c.moveTo(-130, -262); c.lineTo(125, -262);
    c.bezierCurveTo(170, -190, 175, -90, 135, -10); c.bezierCurveTo(60, 20, -60, 10, -128, -20);
    c.bezierCurveTo(-178, -100, -170, -200, -130, -262); c.closePath(); c.fill();
    // fingers: base, a shadow side and a specular streak toward the light
    F.forEach(f => strokeChain(f, 1, '#24252c'));
    F.forEach(f => strokeChain(f, 0.45, 'rgba(0,0,0,0.35)', -f.w0 * 0.26));
    F.forEach(f => strokeChain(f, 0.16, 'rgba(255,235,225,0.22)', f.w0 * 0.24));
    // knuckle bumps and joint creases
    F.forEach(f => { const [kx, ky] = f.pts[0]; const g = c.createRadialGradient(kx + 8, ky - 8, 2, kx, ky, f.w0 * 0.6); g.addColorStop(0, 'rgba(255,255,255,0.16)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(kx, ky, f.w0 * 0.6, 0, Math.PI * 2); c.fill();
      c.strokeStyle = 'rgba(0,0,0,0.6)'; c.lineWidth = 3; [1, 2].forEach(j => { const [jx, jy] = f.pts[j]; const w = f.w0 * 0.32; c.beginPath(); c.moveTo(jx - w, jy - 4); c.quadraticCurveTo(jx, jy + 6, jx + w, jy - 4); c.stroke(); }); });
    // tendons and a stitched seam on the back of the glove
    c.strokeStyle = 'rgba(255,255,255,0.02)'; c.lineWidth = 12; F.forEach(f => { c.beginPath(); c.moveTo(f.pts[0][0] * 0.5, -220); c.quadraticCurveTo(f.pts[0][0] * 0.8, -110, f.pts[0][0], f.pts[0][1] - 20); c.stroke(); });
    c.setLineDash([10, 9]); c.strokeStyle = 'rgba(255,255,255,0.12)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-100, -240); c.bezierCurveTo(-140, -160, -140, -80, -110, -30); c.stroke(); c.setLineDash([]);
    // red rim light from the glow behind, on the outer edge
    c.strokeStyle = RIM; c.lineWidth = 5; c.beginPath(); c.moveTo(-128, -30); c.bezierCurveTo(-176, -110, -168, -200, -128, -258); c.stroke();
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
