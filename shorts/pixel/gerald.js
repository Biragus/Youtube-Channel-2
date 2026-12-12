// "What happens if your bicep becomes sentient?" — Gerald. Pixel-art brain-rot short, no voice yet.
// Captions are NOT burned in: shorts/daily/srt.js writes them as an .srt overlay from `lines`.
// node shorts/build.js shorts/pixel/gerald.js
const { createCanvas } = require('@napi-rs/canvas');
const K = require('../../engine/kit');
const GUY = require('./pushup-guy');

// ---- script: one shot per line (timing estimated until a voice exists) ----
const SCRIPT = [
  'What happens if your bicep becomes sentient?',
  "Day one. You're doing push-ups, minding your business.",
  'Deep inside the muscle, something wakes up.',
  'Your bicep opens its eyes.',
  'His name is Gerald.',
  'Gerald does not speak.',
  'Gerald only communicates through airhorn.',
  'Day seven. Gerald wants rent.',
  'Four hundred euros a month, for living on your arm.',
  'You say no. Gerald flexes. You lose.',
  'Day fourteen. Gerald files taxes.',
  'And he claims you as a dependent.',
  'Day thirty. Gerald is now your landlord.',
  "You're three months behind on rent. In your own body.",
  'Gerald has one final message.',
  'Bwaaaamp.',
];
let t0 = 0; const lines = SCRIPT.map((text) => { const d = Math.max(2.1, text.split(/\s+/).length / 2.7 + 0.6); const l = { text, start: t0, end: t0 + d }; t0 += d; return l; });
const DUR = t0 + 0.4;

// ---- helpers ----
const c = () => K.ctx(); const PX = GUY.PX; const FLOOR = 500 / PX; // floor line in sprite pixels
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)); const prog = (t, a, b) => clamp((t - a) / (b - a)); const sm = (k) => k * k * (3 - 2 * k); const lerp = (a, b, k) => a + (b - a) * k;
const pop = (t, a, d = 0.22) => { const k = prog(t, a, a + d); return k <= 0 ? 0 : k >= 1 ? 1 : sm(k) * (1 + 0.3 * Math.sin(k * Math.PI)); };
const cache = new Map(); let NOW = 0;
function spriteOf(down, bicep) { const d = Math.round(clamp(down) * 20) / 20; const b = Math.round(bicep * 10) / 10; const key = d + '|' + b; if (!cache.has(key)) { GUY.OPT.bicep = b; cache.set(key, GUY.sprite(d)); GUY.OPT.bicep = 1; } return cache.get(key); }
const pointsOf = (down, bicep) => { GUY.OPT.bicep = Math.round(bicep * 10) / 10; const p = GUY.points(Math.round(clamp(down) * 20) / 20); GUY.OPT.bicep = 1; return p; };
const pushDown = (t, rate = 1.1) => (1 - Math.cos(t * Math.PI * 2 * rate)) / 2;

// the room and the guy, seen by a camera: f = focus in sprite pixels, z = screen pixels per sprite pixel
function room(f, z, shake = 0) { const g = c(); const sx = Math.sin(NOW * 90) * shake; const fy = 960 + (FLOOR - f[1]) * z;
  const wall = g.createLinearGradient(0, 0, 0, fy); wall.addColorStop(0, '#22190f'); wall.addColorStop(0.5, '#2c211b'); wall.addColorStop(1, '#3a2b24'); g.fillStyle = wall; g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = '#1e1612'; g.fillRect(0, fy - 70 * z / 2.2, 1080, 12); g.fillStyle = '#2b201b'; g.fillRect(0, fy, 1080, 1920 - fy);
  for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(255,240,220,0.06)'; const px = ((i * 211) % 1080) + sx; const py = (i * 389) % Math.max(1, fy - 100); g.fillRect(px, py, 4, 4); } return sx; }
function guy(down, f, z, o = {}) { const spr = spriteOf(down, o.bicep ?? 1); const g = c(); g.imageSmoothingEnabled = false; const sx = o.sx ?? 0;
  g.drawImage(spr, 540 - f[0] * z + sx, 960 - f[1] * z, spr.width * z, spr.height * z); }
const toScreen = (p, f, z, sx = 0) => [540 + (p[0] / PX - f[0]) * z + sx, 960 + (p[1] / PX - f[1]) * z];

// blocky pixel drawing at the camera's pixel size
const block = (x, y, w, h, col, ps) => { c().fillStyle = col; c().fillRect(Math.round(x), Math.round(y), Math.ceil(w * ps), Math.ceil(h * ps)); };
// Gerald's face on the bicep: eyes (open 0..1), brows, mouth ('flat' | 'O' | 'smirk')
function geraldFace(p, ps0, o = {}) { const ps = ps0 * 2.1 * (o.big ?? 1); const open = o.open ?? 1; const g = c(); const [x, y] = p; const look = o.look ?? 0;
  for (const s of [-1, 1]) { const cx = x + s * 3.4 * ps; const ey = y - 2.5 * ps; const wink = o.wink && s > 0;
    if (wink) { block(cx - 2 * ps, ey + ps, 1, 1, '#170f0c', ps); block(cx - ps, ey, 2, 1, '#170f0c', ps); block(cx + ps, ey + ps, 1, 1, '#170f0c', ps); }
    else if (open > 0.15) { const h = Math.max(1, Math.round(3 * open)); block(cx - 2 * ps, ey - ps, 4, h + 2, '#170f0c', ps); block(cx - ps * 1.5, ey - ps * 0.5, 3, h + 1, '#ffffff', ps); block(cx - ps * 0.5 + look * ps * 0.8, ey + ps * (h > 2 ? 0.5 : 0), 1.5, Math.min(h, 2), '#170f0c', ps); }
    else block(cx - 2 * ps, ey + ps, 4, 1, '#170f0c', ps);
    const br = o.brow ?? 0; block(cx - 2 * ps, ey - (2.2 + br * s * 0.7) * ps, 4, 1, '#3a1d12', ps); }
  const m = o.mouth ?? 'flat'; const my = y + 3 * ps;
  if (m === 'O') { block(x - 1.5 * ps, my - ps, 3, 3, '#170f0c', ps); block(x - 0.5 * ps, my, 1, 1, '#7a2416', ps); }
  else if (m === 'smirk') { block(x - 2 * ps, my, 3, 1, '#170f0c', ps); block(x + ps, my - ps, 1, 1, '#170f0c', ps); }
  else block(x - 1.5 * ps, my, 3, 1, '#170f0c', ps);
  if (o.hat) { const hx = x - 4 * ps; const hy = y - 14 * ps; block(hx, hy + 6 * ps, 8, 1, '#0d0b0b', ps); block(hx + ps, hy, 6, 6, '#141112', ps); block(hx + ps, hy + 4 * ps, 6, 1, '#7a1f1f', ps); block(hx - ps, hy + 7 * ps, 10, 1, '#0d0b0b', ps); }
  if (o.monocle) { g.strokeStyle = '#ffd43b'; g.lineWidth = ps * 0.6; g.strokeRect(x + 1.2 * ps, y - 3 * ps, 4 * ps, 4 * ps); block(x + 5.2 * ps, y + ps, 0.6, 5, '#ffd43b', ps); } }

// HUD in the top-left corner (screen space, below the platform UI)
function hud(a, b, col = '#ffa94d', t = 1) { const g = c(); g.font = 'bold 34px monospace'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; const n = Math.floor(clamp(t * 2.2) * a.length);
  g.fillStyle = '#000000'; g.fillText(a.slice(0, n), 64, 304); g.fillStyle = '#f1f3f5'; g.fillText(a.slice(0, n), 62, 300);
  if (b) { const m = Math.floor(clamp(t * 2.2 - 0.4) * b.length); g.fillStyle = '#000000'; g.fillText(b.slice(0, m), 64, 348); g.fillStyle = col; g.fillText(b.slice(0, m), 62, 344); } }
// a callout: thin line from a point to a label
function callout(p, q, label, k = 1) { if (k <= 0) return; const g = c(); g.save(); g.globalAlpha = k; g.strokeStyle = '#ffffff'; g.lineWidth = 3; g.beginPath(); g.moveTo(...p); g.lineTo(...q); g.stroke(); g.fillStyle = '#ffffff'; g.fillRect(p[0] - 5, p[1] - 5, 10, 10);
  g.font = 'bold 30px monospace'; g.textAlign = 'center'; g.fillStyle = '#000000'; g.fillText(label, q[0] + 2, q[1] - 12); g.fillStyle = '#ffffff'; g.fillText(label, q[0], q[1] - 14); g.restore(); }
// pixel props drawn on a small grid and blown up
function pixelProp(w, h, scale, x, y, k, draw) { if (k <= 0) return; const cv = createCanvas(w, h); const p = cv.getContext('2d'); draw(p); const g = c(); g.save(); g.imageSmoothingEnabled = false; g.translate(x, y); g.scale(k, k); g.drawImage(cv, -w * scale / 2, -h * scale / 2, w * scale, h * scale); g.restore(); }
const ptxt = (p, s, x, y, col, size = 8) => { p.font = `bold ${size}px monospace`; p.textAlign = 'center'; p.textBaseline = 'middle'; p.fillStyle = col; p.fillText(s, x, y); };
function airhorn(x, y, scale, k, blast) { pixelProp(40, 30, scale, x, y, k, (p) => { p.fillStyle = '#c92a2a'; p.fillRect(4, 10, 12, 16); p.fillStyle = '#ff6b6b'; p.fillRect(6, 11, 3, 14); p.fillStyle = '#212529'; p.fillRect(6, 6, 8, 5); p.fillStyle = '#868e96'; p.fillRect(16, 14, 6, 6);
  p.fillStyle = '#dee2e6'; p.beginPath(); p.moveTo(22, 15); p.lineTo(36, 6); p.lineTo(36, 28); p.lineTo(22, 19); p.fill(); p.fillStyle = '#adb5bd'; p.fillRect(34, 6, 2, 22); p.fillStyle = '#ffffff'; p.fillRect(26, 13, 6, 2); });
  if (blast > 0) { const g = c(); g.save(); for (let i = 0; i < 3; i++) { const r = ((blast * 1.6 + i * 0.33) % 1); g.globalAlpha = (1 - r) * 0.8; g.strokeStyle = '#ffffff'; g.lineWidth = 10; g.beginPath(); g.arc(x + 18 * scale * k, y, 60 + r * 420, -0.7, 0.7); g.stroke(); } g.restore(); } }
function paper(x, y, scale, k, rows, rot = 0, stamp = null, st = 0) { pixelProp(64, 80, scale, x, y, k, (p) => { p.fillStyle = '#2b201b'; p.fillRect(3, 3, 60, 76); p.fillStyle = '#f8f1e3'; p.fillRect(1, 1, 60, 76); p.fillStyle = '#e9dfca'; p.fillRect(1, 70, 60, 7);
  rows.forEach(([s, col, size], i) => ptxt(p, s, 31, 12 + i * 12, col, size || 7)); for (let i = 0; i < 3; i++) { p.fillStyle = '#d6cbb4'; p.fillRect(8, 52 + i * 5, 46 - i * 8, 2); }
  if (stamp && st > 0) { p.save(); p.translate(32, 60); p.rotate(-0.3); p.globalAlpha = st; p.strokeStyle = '#e03131'; p.lineWidth = 2; p.strokeRect(-26, -9, 52, 18); ptxt(p, stamp, 0, 0, '#e03131', 8); p.restore(); } }); void rot; }

// the inside of the muscle: fibres, a vessel with blood cells, fat underneath (pixel grid 216x384 shown at x5)
function insideMuscle(t, spark) { const cv = createCanvas(216, 384); const p = cv.getContext('2d'); p.fillStyle = '#1a0f12'; p.fillRect(0, 0, 216, 384);
  const band = (y, h, a, b, s) => { p.fillStyle = a; p.fillRect(0, y, 216, h); p.fillStyle = b; p.fillRect(0, y + h - 3, 216, 3); p.fillStyle = 'rgba(255,255,255,0.12)'; p.fillRect(0, y + 1, 216, 2); for (let x = (s * 7) % 9; x < 216; x += 9) { p.fillStyle = 'rgba(80,0,10,0.35)'; p.fillRect(x, y + 3, 1, h - 6); } };
  [70, 96, 122, 170, 196, 222, 248].forEach((y, i) => band(y, 24, i % 2 ? '#d9485f' : '#e8596f', '#a61e4d', i));
  p.fillStyle = '#5c0f1f'; p.fillRect(0, 146, 216, 22); p.fillStyle = '#7d1128'; p.fillRect(0, 148, 216, 18);
  for (let i = 0; i < 9; i++) { const x = ((i * 31 + t * 60) % 240) - 12; p.fillStyle = '#e03131'; p.fillRect(x, 152 + (i % 3) * 4, 8, 5); p.fillStyle = '#ff8787'; p.fillRect(x + 2, 153 + (i % 3) * 4, 3, 2); }
  p.fillStyle = '#2b0a12'; p.fillRect(60, 200, 96, 18); for (let i = 0; i < 6; i++) { p.fillStyle = '#ff6b81'; p.fillRect(66 + i * 15, 203, 2, 12); p.fillRect(72 + i * 15, 206, 6, 6); }
  for (let y = 278; y < 384; y += 16) for (let x = (y / 16 % 2) * 10; x < 216; x += 20) { p.fillStyle = '#f2c14e'; p.fillRect(x + 1, y + 1, 17, 13); p.fillStyle = '#ffe08a'; p.fillRect(x + 3, y + 2, 7, 4); p.fillStyle = '#b8862b'; p.fillRect(x + 1, y + 13, 17, 1); }
  if (spark > 0) { p.save(); p.globalAlpha = Math.min(1, spark * 2); p.strokeStyle = '#fff3bf'; p.lineWidth = 2; for (let j = 0; j < 4; j++) { p.beginPath(); let x = 108; let y = 60; p.moveTo(x, y); for (let i = 0; i < 8; i++) { x += Math.sin(j * 9 + i * 3.1 + t * 20) * 12; y += 22 * Math.min(1, spark * 1.5); p.lineTo(x, y); } p.stroke(); }
    p.fillStyle = '#fff3bf'; p.fillRect(100, 52, 16, 16); p.fillStyle = '#ffd43b'; p.fillRect(104, 56, 8, 8); p.restore(); }
  const g = c(); g.imageSmoothingEnabled = false; g.drawImage(cv, 0, 0, 1080, 1920); }

// ---- shots ----
const UP = [150, 120]; // sprite-space focus for the full body
const shots = [
  // 0 What happens if…
  (t, d) => { const f = UP; const z = lerp(2.2, 2.35, t / d); room(f, z); guy(pushDown(t), f, z); hud('WHAT HAPPENS IF', 'YOUR BICEP BECOMES SENTIENT?', '#ffa94d', t); },
  // 1 Day one, push-ups
  (t, d) => { const f = [lerp(150, 130, t / d), lerp(120, 130, t / d)]; const z = lerp(2.35, 3.2, sm(t / d)); room(f, z); guy(pushDown(t, 1.3), f, z); hud('DAY 1: PUSH-UPS', 'MINDING YOUR BUSINESS', '#69db7c', t); },
  // 2 deep inside the muscle
  (t) => { insideMuscle(t, prog(t, 1.0, 2.2)); hud('DAY 1: INSIDE THE BICEP', 'CONSCIOUSNESS: ' + Math.round(prog(t, 1.0, 2.6) * 100) + '%', '#ffd43b', t); callout([540, 330], [800, 520], 'SOMETHING', prog(t, 1.4, 1.7)); },
  // 3 it opens its eyes (close on the bicep)
  (t) => { const down = 0.1; const p = pointsOf(down, 1); const f = [p.bicep[0] / PX, p.bicep[1] / PX]; const z = 9; room(f, z); guy(down, f, z); const s = toScreen(p.bicep, f, z);
    const open = t < 0.8 ? 0 : t < 1.0 ? 0.3 : t < 1.15 ? 0 : sm(prog(t, 1.15, 1.5)); geraldFace(s, z, { open, look: t > 2 ? -1 : 0 }); },
  // 4 his name is Gerald
  (t) => { const down = 0.1; const p = pointsOf(down, 1); const f = [p.bicep[0] / PX - 6, p.bicep[1] / PX]; const z = 7; room(f, z); guy(down, f, z); const s = toScreen(p.bicep, f, z);
    geraldFace(s, z, { brow: 0.6, mouth: 'smirk' }); callout([s[0] + 40, s[1] - 30], [s[0] + 330, s[1] - 260], 'GERALD', prog(t, 0.4, 0.7)); hud('SUBJECT IDENTIFIED', 'NAME: GERALD', '#ffa94d', t); },
  // 5 Gerald does not speak
  (t) => { const down = 0.1; const p = pointsOf(down, 1); const f = [p.bicep[0] / PX, p.bicep[1] / PX]; const z = 10; room(f, z); guy(down, f, z); const s = toScreen(p.bicep, f, z); geraldFace(s, z, { look: Math.floor(t * 1.5) % 2 ? 1 : -1 }); },
  // 6 only airhorn
  (t) => { const down = 0.1; const b = t > 0.9 && t < 2.4; const p = pointsOf(down, 1); const f = [p.bicep[0] / PX - 10, p.bicep[1] / PX]; const z = 6; const sx = room(f, z, b ? 14 : 0); guy(down, f, z, { sx }); const s = toScreen(p.bicep, f, z, sx);
    geraldFace(s, z, { mouth: b ? 'O' : 'flat', brow: b ? -0.6 : 0 }); airhorn(s[0] - 230, s[1] - 60, 7, pop(t, 0.3), b ? t - 0.9 : 0); hud('DAY 3: COMMUNICATION', 'VOCABULARY: 1 SOUND', '#ffa94d', t); },
  // 7 day seven: rent
  (t) => { const down = 0.1; const p = pointsOf(down, 1); const f = [p.bicep[0] / PX - 14, p.bicep[1] / PX - 8]; const z = 5.5; room(f, z); guy(down, f, z); const s = toScreen(p.bicep, f, z);
    geraldFace(s, z, { mouth: 'smirk', brow: 0.5 }); paper(s[0] - 260, s[1] - 300, 6, pop(t, 0.6), [['RENT', '#212529', 10], ['INVOICE', '#212529', 8], ['FROM: GERALD', '#868e96', 6]]); hud('DAY 7: GERALD WANTS RENT', 'STATUS: UNPAID', '#ff6b6b', t); },
  // 8 four hundred a month
  (t) => { const down = 0.1; const p = pointsOf(down, 1); const f = [p.head[0] / PX + 20, p.head[1] / PX + 10]; const z = 5; room(f, z); guy(down, f, z); const s = toScreen(p.bicep, f, z);
    geraldFace(s, z, { mouth: 'smirk' }); pixelProp(70, 22, 7, 540, 640, pop(t, 0.3), (q) => { q.fillStyle = '#170f0c'; q.fillRect(0, 0, 70, 22); q.fillStyle = '#2b8a3e'; q.fillRect(1, 1, 68, 20); ptxt(q, '€400 / MONTH', 35, 11, '#ffffff', 9); }); },
  // 9 you say no, Gerald flexes, you lose
  (t, d) => { const k = sm(prog(t, 0.9, 1.6)); const bic = 1 + k * 0.9; const down = lerp(0.1, 0.05, k); const p = pointsOf(down, bic); const f = [p.bicep[0] / PX - 10, p.bicep[1] / PX - 6]; const z = 5;
    const sx = room(f, z, t > 1.5 && t < 2.2 ? 10 : 0); guy(down, f, z, { bicep: bic, sx }); const s = toScreen(p.bicep, f, z, sx); geraldFace(s, z * (1 + k * 0.3), { brow: -0.8, mouth: k > 0.5 ? 'smirk' : 'flat' }); hud('NEGOTIATION', k > 0.9 ? 'RESULT: YOU LOST' : 'RESULT: …', k > 0.9 ? '#ff6b6b' : '#adb5bd', t); void d; },
  // 10 day fourteen: taxes
  (t) => { const down = 0.1; const p = pointsOf(down, 1.6); const f = [p.bicep[0] / PX - 12, p.bicep[1] / PX - 10]; const z = 5; room(f, z); guy(down, f, z, { bicep: 1.6 }); const s = toScreen(p.bicep, f, z);
    geraldFace(s, z, { monocle: true, mouth: 'flat' }); [0, 1, 2].forEach((i) => paper(s[0] - 250 + i * 18, s[1] - 300 - i * 18, 5.5, pop(t, 0.3 + i * 0.25), [['TAX', '#212529', 10], ['RETURN', '#212529', 8], ['2026', '#868e96', 7]])); hud('DAY 14: TAXES', 'FILED BY: GERALD', '#ffa94d', t); },
  // 11 claims you as a dependent
  (t) => { const down = 0.1; const p = pointsOf(down, 1.6); const f = [p.bicep[0] / PX - 12, p.bicep[1] / PX - 10]; const z = 5; room(f, z); guy(down, f, z, { bicep: 1.6 }); const s = toScreen(p.bicep, f, z);
    geraldFace(s, z, { monocle: true, mouth: 'smirk', brow: 0.6 }); paper(540, 600, 8, 1, [['DEPENDENTS', '#212529', 8], ['1', '#212529', 12], ['', '#000']], 0, 'YOU', prog(t, 0.8, 1.0)); },
  // 12 day thirty: landlord
  (t, d) => { const bic = 2.0; const down = 0.1; const p = pointsOf(down, bic); const f = [lerp(p.bicep[0] / PX, 150, sm(prog(t, 1.4, d))), lerp(p.bicep[1] / PX - 14, 118, sm(prog(t, 1.4, d)))]; const z = lerp(5, 2.4, sm(prog(t, 1.4, d)));
    room(f, z); guy(down, f, z, { bicep: bic }); const s = toScreen(p.bicep, f, z); geraldFace(s, z, { hat: true, monocle: true, mouth: 'smirk' }); hud('DAY 30: LANDLORD', 'PROPERTY OF GERALD: 100%', '#ffa94d', t); },
  // 13 three months behind, in your own body
  (t) => { const bic = 2.0; const down = 0.1; const p = pointsOf(down, bic); const f = [p.head[0] / PX + 30, p.head[1] / PX + 12]; const z = 4; room(f, z); guy(down, f, z, { bicep: bic }); const s = toScreen(p.bicep, f, z);
    geraldFace(s, z, { hat: true, monocle: true, mouth: 'flat' }); paper(560, 560, 7, pop(t, 0.3), [['EVICTION', '#e03131', 9], ['NOTICE', '#e03131', 9], ['TENANT: YOU', '#495057', 6], ['OWED: €1,200', '#495057', 6]], 0, 'OVERDUE', prog(t, 1.6, 1.8)); },
  // 14 one final message
  (t) => { const bic = 2.0; const down = 0.1; const p = pointsOf(down, bic); const f = [p.bicep[0] / PX, p.bicep[1] / PX]; const z = lerp(6, 9, sm(prog(t, 0, 2))); room(f, z); guy(down, f, z, { bicep: bic }); const s = toScreen(p.bicep, f, z);
    geraldFace(s, z, { hat: true, mouth: 'flat', brow: 0.4, wink: t > 1.5 }); },
  // 15 BWAAAMP
  (t) => { const bic = 2.0; const down = 0.1; const p = pointsOf(down, bic); const f = [p.bicep[0] / PX - 10, p.bicep[1] / PX]; const z = 6; const sx = room(f, z, t > 0.2 ? 18 : 0); guy(down, f, z, { bicep: bic, sx }); const s = toScreen(p.bicep, f, z, sx);
    geraldFace(s, z, { hat: true, mouth: 'O', brow: -0.6 }); airhorn(s[0] - 240, s[1] - 70, 8, 1, t > 0.2 ? t - 0.2 : 0); if (t > 0.2 && t < 0.35) { c().fillStyle = 'rgba(255,255,255,0.5)'; c().fillRect(0, 0, 1080, 1920); } },
];

module.exports = { duration: DUR, lines, draw: (time) => {
  let i = lines.findIndex((l) => time < l.end); if (i < 0) i = lines.length - 1; const l = lines[i]; const lt = time - l.start; K.setTime(time); NOW = time;
  c().fillStyle = '#000'; c().fillRect(0, 0, 1080, 1920); shots[i](lt, l.end - l.start);
  if (i > 0 && lt < 0.08) { c().fillStyle = `rgba(255,255,255,${0.25 * (1 - lt / 0.08)})`; c().fillRect(0, 0, 1080, 1920); }
  if (time > DUR - 0.35) { c().fillStyle = `rgba(0,0,0,${prog(time, DUR - 0.35, DUR)})`; c().fillRect(0, 0, 1080, 1920); }
} };
