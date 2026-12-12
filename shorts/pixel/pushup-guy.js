// Pixel-art push-up guy, drawn in code: smooth shaded shapes at high resolution, shrunk to a small sprite,
// snapped to a fixed palette, outlined, then blown up with hard edges.
// node shorts/pixel/pushup-guy.js [down 0..1] [out.png]
const { createCanvas } = require('@napi-rs/canvas');
const fs = require('fs'); const path = require('path');

const SW = 880; const SH = 520; const PX = 4; // source size, source pixels per sprite pixel
const W = SW / PX; const H = SH / PX;

// palette: ramps from light to dark
const RAMPS = {
  skin: ['#f6d2b0', '#e8ad84', '#cf8a60', '#a9633f', '#7a4128'],
  shirt: ['#b4b2aa', '#97958d', '#7a7871', '#5c5a55', '#403f3b'],
  shorts: ['#4a4a52', '#34343b', '#25252b', '#18181c'],
  hair: ['#3a302b', '#241d1a', '#141110'],
  shoe: ['#ffffff', '#dfe3e8', '#b5bcc6', '#8a929e'],
  mat: ['#3d3633', '#2e2826', '#221d1b'],
  eye: ['#1a1310'],
};
const OUTLINE = '#1c1210';
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const PAL = Object.values(RAMPS).flat().map(hex);

const lerp = (a, b, k) => a + (b - a) * k;
const P = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

// the pose; down = 0 (arms straight) .. 1 (chest near the floor)
function pose(down) {
  const G = 452; // floor line
  const hand = [200, G]; const toe = [770, G - 6];
  const sh = [lerp(214, 236, down), lerp(250, 372, down)];
  const hip = [lerp(500, 506, down), lerp(300, 388, down)];
  const knee = P(hip, toe, 0.5); knee[1] -= 6;
  const ankle = [toe[0] - 28, toe[1] - 22];
  // elbow: the arm bends backwards along the body
  const L1 = 104; const L2 = 112; const dx = hand[0] - sh[0]; const dy = hand[1] - sh[1]; const d = Math.min(L1 + L2 - 1, Math.hypot(dx, dy));
  const a = Math.atan2(dy, dx); const b = Math.acos((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)); const elbow = [sh[0] + Math.cos(a - b) * L1, sh[1] + Math.sin(a - b) * L1];
  const neck = P(sh, hip, -0.12); neck[1] -= 6;
  const head = [neck[0] - 44, neck[1] + 6 + down * 10];
  return { G, hand, toe, sh, hip, knee, ankle, elbow, neck, head };
}

// a tapered limb with light from the top-left: the gradient runs across it
function limb(c, a, b, wa, wb, ramp, o = {}) {
  const dx = b[0] - a[0]; const dy = b[1] - a[1]; const len = Math.hypot(dx, dy); const nx = -dy / len; const ny = dx / len;
  const up = ny < 0 ? 1 : -1; const mx = (a[0] + b[0]) / 2; const my = (a[1] + b[1]) / 2; const w = Math.max(wa, wb) / 2;
  const g = c.createLinearGradient(mx + nx * w * up, my + ny * w * up, mx - nx * w * up, my - ny * w * up);
  ramp.forEach((col, i) => g.addColorStop(i / (ramp.length - 1), col));
  c.fillStyle = g; c.beginPath();
  c.moveTo(a[0] + nx * wa / 2, a[1] + ny * wa / 2); c.lineTo(b[0] + nx * wb / 2, b[1] + ny * wb / 2);
  c.arc(b[0], b[1], wb / 2, Math.atan2(ny, nx), Math.atan2(ny, nx) + Math.PI, true);
  c.lineTo(a[0] - nx * wa / 2, a[1] - ny * wa / 2); c.arc(a[0], a[1], wa / 2, Math.atan2(-ny, -nx), Math.atan2(-ny, -nx) + Math.PI, true);
  c.fill();
  if (o.bulge) { const [k, r, s] = o.bulge; const q = P(a, b, k); const gg = c.createRadialGradient(q[0] - 4, q[1] - 8, 2, q[0], q[1], r); gg.addColorStop(0, ramp[0]); gg.addColorStop(1, 'rgba(0,0,0,0)'); c.globalAlpha = s; c.fillStyle = gg; c.beginPath(); c.arc(q[0], q[1], r, 0, Math.PI * 2); c.fill(); c.globalAlpha = 1; }
}
const blob = (c, x, y, rx, ry, rot, col) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); c.fill(); };

function drawSource(c, down) {
  const p = pose(down); const S = RAMPS.skin; const T = RAMPS.shirt;
  // mat
  c.fillStyle = RAMPS.mat[1]; c.beginPath(); c.moveTo(120, p.G + 2); c.lineTo(830, p.G + 2); c.lineTo(860, p.G + 30); c.lineTo(90, p.G + 30); c.fill(); c.fillStyle = RAMPS.mat[0]; c.fillRect(120, p.G, 710, 4);
  // far arm and leg (darker, slightly offset)
  const off = [-14, -6]; const sh2 = [p.sh[0] + off[0] + 22, p.sh[1] + off[1]]; const el2 = [p.elbow[0] + off[0] + 22, p.elbow[1] + off[1]]; const ha2 = [p.hand[0] + 30, p.hand[1]];
  limb(c, el2, ha2, 40, 28, S.slice(2)); limb(c, sh2, el2, 54, 40, S.slice(2));
  const k2 = [p.knee[0] - 10, p.knee[1] - 4]; const an2 = [p.ankle[0] - 18, p.ankle[1] - 2];
  limb(c, k2, an2, 40, 26, S.slice(2)); limb(c, an2, [p.toe[0] - 22, p.toe[1]], 26, 22, RAMPS.shoe.slice(1));
  // near leg: thigh in shorts, calf, shoe
  limb(c, p.knee, p.ankle, 44, 28, S, { bulge: [0.3, 22, 0.7] });
  limb(c, p.hip, p.knee, 72, 48, RAMPS.shorts);
  limb(c, p.ankle, p.toe, 30, 26, RAMPS.shoe); blob(c, p.toe[0] - 12, p.toe[1] + 2, 24, 6, 0, RAMPS.shoe[2]);
  // torso: chest to hip, a tapered shirt
  limb(c, p.sh, p.hip, 108, 80, T);
  // chest hanging under the shoulders, and the hem of the shirt over the shorts
  { const q = P(p.sh, p.hip, 0.22); blob(c, q[0] + 6, q[1] + 34, 58, 30, Math.atan2(p.hip[1] - p.sh[1], p.hip[0] - p.sh[0]), T[3]); blob(c, q[0] + 2, q[1] + 26, 50, 22, Math.atan2(p.hip[1] - p.sh[1], p.hip[0] - p.sh[0]), T[2]); }
  { const q = P(p.sh, p.hip, 0.97); limb(c, [q[0] - 8, q[1] - 40], [q[0] + 8, q[1] + 38], 16, 16, [T[2], T[3], T[4]]); }
  // a light line along the back
  { const a2 = P(p.sh, p.hip, 0.1); const b2 = P(p.sh, p.hip, 0.85); c.strokeStyle = T[0]; c.lineWidth = 6; c.beginPath(); c.moveTo(a2[0], a2[1] - 44); c.lineTo(b2[0], b2[1] - 34); c.stroke(); }
  // shirt folds
  c.strokeStyle = T[3]; c.lineWidth = 5; for (const k of [0.45, 0.62, 0.78]) { const q = P(p.sh, p.hip, k); c.beginPath(); c.moveTo(q[0] - 6, q[1] + 18); c.quadraticCurveTo(q[0] + 6, q[1] + 30, q[0] + 22, q[1] + 26); c.stroke(); }
  // neck
  limb(c, p.neck, [p.head[0] + 22, p.head[1] + 8], 40, 34, S);
  // near arm: forearm, upper arm with sleeve
  limb(c, p.elbow, p.hand, 46, 32, S, { bulge: [0.25, 22, 0.9] });
  blob(c, p.hand[0] - 14, p.hand[1] - 6, 26, 10, 0, S[2]); blob(c, p.hand[0] - 16, p.hand[1] - 10, 20, 6, 0, S[1]);
  limb(c, p.sh, p.elbow, 62, 46, S, { bulge: [0.6, 26, 0.9] });
  limb(c, p.sh, P(p.sh, p.elbow, 0.45), 74, 66, T); blob(c, p.sh[0] - 4, p.sh[1] - 4, 38, 34, 0, T[1]);
  // head
  const [hx, hy] = p.head; const hg = c.createRadialGradient(hx - 12, hy - 16, 6, hx, hy, 52); S.forEach((col, i) => hg.addColorStop(i / (S.length - 1), col));
  c.fillStyle = hg; c.beginPath(); c.ellipse(hx, hy, 46, 50, -0.25, 0, Math.PI * 2); c.fill();
  // jaw and chin, pointing down-left
  c.beginPath(); c.moveTo(hx - 30, hy + 10); c.quadraticCurveTo(hx - 46, hy + 48, hx - 20, hy + 56); c.quadraticCurveTo(hx + 10, hy + 58, hx + 30, hy + 36); c.fillStyle = S[2]; c.fill();
  // nose
  c.beginPath(); c.moveTo(hx - 40, hy + 2); c.lineTo(hx - 56, hy + 20); c.lineTo(hx - 40, hy + 24); c.fillStyle = S[1]; c.fill();
  // ear
  blob(c, hx + 16, hy + 4, 9, 13, 0.2, S[2]); blob(c, hx + 16, hy + 4, 4, 7, 0.2, S[3]);
  // eye and brow (looking down)
  blob(c, hx - 28, hy - 2, 8, 4, 0.3, RAMPS.eye[0]); c.fillStyle = RAMPS.hair[0]; c.beginPath(); c.moveTo(hx - 42, hy - 14); c.lineTo(hx - 14, hy - 16); c.lineTo(hx - 16, hy - 10); c.lineTo(hx - 40, hy - 8); c.fill();
  // mouth
  c.strokeStyle = S[4]; c.lineWidth = 4; c.beginPath(); c.moveTo(hx - 40, hy + 36); c.lineTo(hx - 28, hy + 38); c.stroke();
  // hair: a swept mass with a few spikes falling forward
  const hr = c.createLinearGradient(hx - 40, hy - 60, hx + 30, hy); RAMPS.hair.forEach((col, i) => hr.addColorStop(i / (RAMPS.hair.length - 1), col));
  c.fillStyle = hr; c.beginPath(); c.moveTo(hx + 44, hy + 6); c.quadraticCurveTo(hx + 56, hy - 56, hx - 6, hy - 60); c.quadraticCurveTo(hx - 50, hy - 58, hx - 54, hy - 18);
  c.lineTo(hx - 40, hy - 28); c.lineTo(hx - 46, hy - 4); c.lineTo(hx - 26, hy - 24); c.lineTo(hx - 18, hy - 12); c.lineTo(hx - 4, hy - 28); c.lineTo(hx + 10, hy - 6); c.lineTo(hx + 22, hy - 20); c.lineTo(hx + 30, hy + 12); c.closePath(); c.fill();
  c.strokeStyle = RAMPS.hair[0]; c.lineWidth = 4; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(hx + 30 - i * 16, hy - 50 + i * 4); c.quadraticCurveTo(hx - i * 14, hy - 44, hx - 20 - i * 8, hy - 26 + i * 3); c.stroke(); }
  // sweat drop
  blob(c, hx + 2, hy - 10, 4, 7, 0, '#e8f4ff');
}

// shrink, snap to the palette, outline: returns a W x H sprite canvas
function sprite(down) {
  const src = createCanvas(SW, SH); drawSource(src.getContext('2d'), down);
  const small = createCanvas(W, H); const s = small.getContext('2d'); s.imageSmoothingEnabled = true; s.imageSmoothingQuality = 'high'; s.drawImage(src, 0, 0, W, H);
  const img = s.getImageData(0, 0, W, H); const d = img.data; const solid = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) { const a = d[i * 4 + 3]; if (a < 110) { d[i * 4 + 3] = 0; continue; } solid[i] = 1; const r = d[i * 4] * 255 / a; const g = d[i * 4 + 1] * 255 / a; const b = d[i * 4 + 2] * 255 / a;
    let best = 0; let bd = 1e9; PAL.forEach((q, j) => { const e = (q[0] - r) ** 2 * 0.3 + (q[1] - g) ** 2 * 0.59 + (q[2] - b) ** 2 * 0.11; if (e < bd) { bd = e; best = j; } });
    d[i * 4] = PAL[best][0]; d[i * 4 + 1] = PAL[best][1]; d[i * 4 + 2] = PAL[best][2]; d[i * 4 + 3] = 255; }
  const ol = hex(OUTLINE); const out = new Uint8ClampedArray(d);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (solid[i]) continue; const n = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([u, v]) => { const xx = x + u; const yy = y + v; return xx >= 0 && yy >= 0 && xx < W && yy < H && solid[yy * W + xx]; });
    if (n) { out[i * 4] = ol[0]; out[i * 4 + 1] = ol[1]; out[i * 4 + 2] = ol[2]; out[i * 4 + 3] = 255; } }
  img.data.set(out); s.putImageData(img, 0, 0); return small;
}

module.exports = { sprite, W, H };

if (require.main === module) {
  const down = Number(process.argv[2] ?? 0.35); const file = process.argv[3] || path.join(__dirname, '..', 'out', 'pixel-pushup-test.png');
  const F = createCanvas(1080, 1920); const c = F.getContext('2d');
  // a pixel room: brown wall with a dark band, floor
  const bg = createCanvas(216, 384); const b = bg.getContext('2d'); const wall = b.createLinearGradient(0, 0, 0, 384); wall.addColorStop(0, '#2a1f1b'); wall.addColorStop(1, '#3b2c26'); b.fillStyle = wall; b.fillRect(0, 0, 216, 384);
  b.fillStyle = '#231a17'; b.fillRect(0, 232, 216, 6); b.fillStyle = '#2b211d'; b.fillRect(0, 262, 216, 122); for (let i = 0; i < 40; i++) { b.fillStyle = 'rgba(255,240,220,0.06)'; b.fillRect((i * 53) % 216, (i * 97) % 220, 1, 1); }
  c.imageSmoothingEnabled = false; c.drawImage(bg, 0, 0, 1080, 1920);
  const spr = sprite(down); const scale = 5; c.drawImage(spr, (1080 - W * scale) / 2 + 20, 1300 - H * scale, W * scale, H * scale);
  c.fillStyle = '#f1f3f5'; c.font = 'bold 34px monospace'; c.fillText('DAY 1: TEST FRAME', 70, 300); c.fillStyle = '#ffa94d'; c.fillText('PIXEL GUY, DRAWN IN CODE', 70, 346);
  fs.writeFileSync(file, F.toBuffer('image/png')); console.log('wrote', file);
}
