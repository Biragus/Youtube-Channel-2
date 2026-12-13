// "What happens if your bicep becomes sentient?" — Gerald (v2: fast cuts, many poses, jeans, 10 s call to action).
// Silent; captions are an .srt overlay (shorts/daily/srt.js reads `lines`). node shorts/build.js shorts/pixel/gerald.js
const { createCanvas } = require('@napi-rs/canvas');
const K = require('../../engine/kit');
const GY = require('./guy');

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)); const prog = (t, a, b) => clamp((t - a) / (b - a)); const sm = (k) => k * k * (3 - 2 * k); const lerp = (a, b, k) => a + (b - a) * k;
const pop = (t, a, d = 0.2) => { const k = prog(t, a, a + d); return k <= 0 ? 0 : k >= 1 ? 1 : sm(k) * (1 + 0.3 * Math.sin(k * Math.PI)); };
const c = () => K.ctx(); const PX = GY.PX; let NOW = 0;

// ---- sprites (cached) ----
const cache = new Map();
function fig(name, arg = 0, o = {}) { const a = Math.round(arg * 20) / 20; const b = Math.round((o.bicep ?? 1) * 10) / 10; const key = [name, a, b, o.expr || ''].join('|');
  if (!cache.has(key)) { GY.OPT.bicep = b; cache.set(key, GY.sprite(GY.POSES[name](a), { expr: o.expr, mat: name === 'pushup' })); GY.OPT.bicep = 1; } return cache.get(key); }

// ---- camera: f = focus in source pixels, z = screen pixels per source pixel ----
function room(f, z, shake = 0) { const g = c(); const sx = shake ? Math.sin(NOW * 90) * shake : 0; const fy = 960 + (GY.G - f[1]) * z;
  const wall = g.createLinearGradient(0, 0, 0, Math.max(10, fy)); wall.addColorStop(0, '#22190f'); wall.addColorStop(0.6, '#2c211b'); wall.addColorStop(1, '#3a2b24'); g.fillStyle = wall; g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = '#1e1612'; g.fillRect(0, fy - 260 * z, 1080, Math.max(4, 10 * z)); g.fillStyle = '#2b201b'; g.fillRect(0, fy, 1080, 1920);
  for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(255,240,220,0.06)'; g.fillRect(((i * 211) % 1080) + sx, (i * 389) % 1500, 4, 4); } return sx; }
function draw(fg, f, z, sx = 0) { const g = c(); g.imageSmoothingEnabled = false; const cv = fg.canvas; g.drawImage(cv, 540 - f[0] * z + sx, 960 - f[1] * z, cv.width * PX * z, cv.height * PX * z); }
const scr = (p, f, z, sx = 0) => [540 + (p[0] - f[0]) * z + sx, 960 + (p[1] - f[1]) * z];
function shot(name, arg, o, f, z, shake = 0) { const fg = fig(name, arg, o); const sx = room(f, z, shake); draw(fg, f, z, sx); return { b: scr(fg.pts.bicep, f, z, sx), h: scr(fg.pts.head, f, z, sx), hand: scr(fg.pts.hand, f, z, sx), fg, sx }; }
const focusOf = (name, arg, o, key) => fig(name, arg, o).pts[key];

// ---- Gerald's face, in blocks the size of the sprite's pixels ----
const block = (x, y, w, h, col, ps) => { c().fillStyle = col; c().fillRect(Math.round(x), Math.round(y), Math.ceil(w * ps), Math.ceil(h * ps)); };
function gerald(p, z, o = {}) { const ps = z * PX * 2.1 * (o.big ?? 1); const open = o.open ?? 1; const [x, y] = p; const look = o.look ?? 0;
  for (const s of [-1, 1]) { const cx = x + s * 3.4 * ps; const ey = y - 2.5 * ps; const wink = o.wink && s > 0;
    if (wink) { block(cx - 2 * ps, ey + ps, 1, 1, '#170f0c', ps); block(cx - ps, ey, 2, 1, '#170f0c', ps); block(cx + ps, ey + ps, 1, 1, '#170f0c', ps); }
    else if (open > 0.15) { const h = Math.max(1, Math.round(3 * open)); block(cx - 2 * ps, ey - ps, 4, h + 2, '#170f0c', ps); block(cx - ps * 1.5, ey - ps * 0.5, 3, h + 1, '#ffffff', ps); block(cx - ps * 0.5 + look * ps * 0.8, ey + ps * (h > 2 ? 0.5 : 0), 1.5, Math.min(h, 2), '#170f0c', ps); }
    else block(cx - 2 * ps, ey + ps, 4, 1, '#170f0c', ps);
    const br = o.brow ?? 0; block(cx - 2 * ps, ey - (2.2 + br * s * 0.7) * ps, 4, 1, '#3a1d12', ps); }
  const m = o.mouth ?? 'flat'; const my = y + 3 * ps;
  if (m === 'O') { block(x - 1.5 * ps, my - ps, 3, 3, '#170f0c', ps); block(x - 0.5 * ps, my, 1, 1, '#7a2416', ps); }
  else if (m === 'smirk') { block(x - 2 * ps, my, 3, 1, '#170f0c', ps); block(x + ps, my - ps, 1, 1, '#170f0c', ps); }
  else if (m === 'grin') { block(x - 2.5 * ps, my - ps, 5, 2, '#170f0c', ps); block(x - 1.5 * ps, my - ps, 3, 1, '#ffffff', ps); }
  else block(x - 1.5 * ps, my, 3, 1, '#170f0c', ps);
  if (o.hat) { const hx = x - 4 * ps; const hy = y - 14 * ps; block(hx + ps, hy, 6, 6, '#141112', ps); block(hx + ps, hy + 4 * ps, 6, 1, '#7a1f1f', ps); block(hx - ps, hy + 6 * ps, 10, 1, '#0d0b0b', ps); }
  if (o.monocle) { const g = c(); g.strokeStyle = '#ffd43b'; g.lineWidth = ps * 0.6; g.strokeRect(x + 1.2 * ps, y - 4 * ps, 4.2 * ps, 4.2 * ps); block(x + 5.2 * ps, y, 0.6, 5, '#ffd43b', ps); } }

// ---- HUD, callouts, props ----
function hud(a, b, col = '#ffa94d', t = 1) { const g = c(); g.font = 'bold 36px monospace'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; const n = Math.floor(clamp(t * 3) * a.length);
  g.fillStyle = '#000'; g.fillText(a.slice(0, n), 64, 304); g.fillStyle = '#f1f3f5'; g.fillText(a.slice(0, n), 62, 300);
  if (b) { const m = Math.floor(clamp(t * 3 - 0.4) * b.length); g.fillStyle = '#000'; g.fillText(b.slice(0, m), 64, 350); g.fillStyle = col; g.fillText(b.slice(0, m), 62, 346); } }
function callout(p, q, label, k = 1) { if (k <= 0) return; const g = c(); g.save(); g.globalAlpha = k; g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.moveTo(...p); g.lineTo(...q); g.stroke(); g.fillStyle = '#fff'; g.fillRect(p[0] - 5, p[1] - 5, 10, 10);
  g.font = 'bold 34px monospace'; g.textAlign = 'center'; g.fillStyle = '#000'; g.fillText(label, q[0] + 2, q[1] - 12); g.fillStyle = '#fff'; g.fillText(label, q[0], q[1] - 14); g.restore(); }
function prop(w, h, scale, x, y, k, fn, rot = 0) { if (k <= 0) return; const cv = createCanvas(w, h); const p = cv.getContext('2d'); fn(p); const g = c(); g.save(); g.imageSmoothingEnabled = false; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.drawImage(cv, -w * scale / 2, -h * scale / 2, w * scale, h * scale); g.restore(); }
const ptxt = (p, s, x, y, col, size = 8) => { p.font = `bold ${size}px monospace`; p.textAlign = 'center'; p.textBaseline = 'middle'; p.fillStyle = col; p.fillText(s, x, y); };
function airhorn(x, y, scale, k, blast) { prop(40, 30, scale, x, y, k, (p) => { p.fillStyle = '#c92a2a'; p.fillRect(4, 10, 12, 16); p.fillStyle = '#ff6b6b'; p.fillRect(6, 11, 3, 14); p.fillStyle = '#212529'; p.fillRect(6, 6, 8, 5); p.fillStyle = '#868e96'; p.fillRect(16, 14, 6, 6);
  p.fillStyle = '#dee2e6'; p.beginPath(); p.moveTo(22, 15); p.lineTo(36, 6); p.lineTo(36, 28); p.lineTo(22, 19); p.fill(); p.fillStyle = '#adb5bd'; p.fillRect(34, 6, 2, 22); });
  if (blast > 0) { const g = c(); g.save(); for (let i = 0; i < 4; i++) { const r = (blast * 1.8 + i * 0.25) % 1; g.globalAlpha = (1 - r) * 0.85; g.strokeStyle = '#fff'; g.lineWidth = 12; g.beginPath(); g.arc(x + 18 * scale * k, y, 60 + r * 520, -0.75, 0.75); g.stroke(); } g.restore(); } }
function paper(x, y, scale, k, rows, stamp = null, st = 0, rot = 0) { prop(64, 80, scale, x, y, k, (p) => { p.fillStyle = '#2b201b'; p.fillRect(3, 3, 60, 76); p.fillStyle = '#f8f1e3'; p.fillRect(1, 1, 60, 76); p.fillStyle = '#e9dfca'; p.fillRect(1, 70, 60, 7);
  rows.forEach(([s, col, size], i) => ptxt(p, s, 31, 12 + i * 12, col, size || 7)); for (let i = 0; i < 3; i++) { p.fillStyle = '#d6cbb4'; p.fillRect(8, 52 + i * 5, 46 - i * 8, 2); }
  if (stamp && st > 0) { p.save(); p.translate(32, 60); p.rotate(-0.3); p.globalAlpha = st; p.strokeStyle = '#e03131'; p.lineWidth = 2; p.strokeRect(-27, -9, 54, 18); ptxt(p, stamp, 0, 0, '#e03131', 8); p.restore(); } }, rot); }
function money(x, y, scale, k, n) { prop(60, 60, scale, x, y, k, (p) => { for (let i = 0; i < n; i++) { const yy = 52 - i * 5; p.fillStyle = '#1b4d2e'; p.fillRect(6, yy, 48, 6); p.fillStyle = '#40c057'; p.fillRect(6, yy, 48, 4); p.fillStyle = '#d3f9d8'; p.fillRect(26, yy + 1, 8, 2); } }); }
function coin(x, y, s) { block(x - 3 * s, y - 3 * s, 6, 6, '#b8860b', s); block(x - 2.5 * s, y - 2.5 * s, 5, 5, '#ffd43b', s); block(x - 0.5 * s, y - 1.5 * s, 1, 3, '#b8860b', s); }
function sign(x, y, k, label) { prop(70, 22, 8, x, y, k, (q) => { q.fillStyle = '#170f0c'; q.fillRect(0, 0, 70, 22); q.fillStyle = '#2b8a3e'; q.fillRect(1, 1, 68, 20); ptxt(q, label, 35, 11, '#ffffff', 9); }); }
function commentBox(t, k) { prop(150, 60, 6.6, 540, 1240, k, (p) => { p.fillStyle = '#0f0f10'; p.fillRect(0, 0, 150, 60); p.fillStyle = '#ffffff'; p.font = 'bold 9px monospace'; p.textAlign = 'left'; p.textBaseline = 'middle'; p.fillText('Add a comment...', 10, 12);
  p.fillStyle = '#e8590c'; p.fillRect(8, 26, 14, 14); p.fillStyle = '#272729'; p.fillRect(28, 26, 112, 16); const word = 'bicep'.slice(0, Math.floor(clamp((t - 0.5) * 4) * 5)); p.fillStyle = '#fff'; p.font = 'bold 10px monospace'; p.fillText(word + (Math.floor(t * 3) % 2 ? '|' : ''), 32, 34);
  p.fillStyle = t > 1.9 ? '#3bc9db' : '#495057'; p.beginPath(); p.moveTo(124, 44); p.lineTo(140, 51); p.lineTo(124, 58); p.fill(); }); }

// the inside of the muscle (pixel grid 216x384 shown at x5)
function insideMuscle(t, spark) { const cv = createCanvas(216, 384); const p = cv.getContext('2d'); p.fillStyle = '#1a0f12'; p.fillRect(0, 0, 216, 384);
  const band = (y, h, a, b, s) => { p.fillStyle = a; p.fillRect(0, y, 216, h); p.fillStyle = b; p.fillRect(0, y + h - 3, 216, 3); p.fillStyle = 'rgba(255,255,255,0.12)'; p.fillRect(0, y + 1, 216, 2); for (let x = (s * 7) % 9; x < 216; x += 9) { p.fillStyle = 'rgba(80,0,10,0.35)'; p.fillRect(x, y + 3, 1, h - 6); } };
  [70, 96, 122, 170, 196, 222, 248].forEach((y, i) => band(y, 24, i % 2 ? '#d9485f' : '#e8596f', '#a61e4d', i));
  p.fillStyle = '#5c0f1f'; p.fillRect(0, 146, 216, 22); p.fillStyle = '#7d1128'; p.fillRect(0, 148, 216, 18);
  for (let i = 0; i < 9; i++) { const x = ((i * 31 + t * 90) % 240) - 12; p.fillStyle = '#e03131'; p.fillRect(x, 152 + (i % 3) * 4, 8, 5); p.fillStyle = '#ff8787'; p.fillRect(x + 2, 153 + (i % 3) * 4, 3, 2); }
  for (let y = 278; y < 384; y += 16) for (let x = (y / 16 % 2) * 10; x < 216; x += 20) { p.fillStyle = '#f2c14e'; p.fillRect(x + 1, y + 1, 17, 13); p.fillStyle = '#ffe08a'; p.fillRect(x + 3, y + 2, 7, 4); }
  if (spark > 0) { p.save(); p.globalAlpha = Math.min(1, spark * 2); p.strokeStyle = '#fff3bf'; p.lineWidth = 2; for (let j = 0; j < 5; j++) { p.beginPath(); let x = 108; let y = 60; p.moveTo(x, y); for (let i = 0; i < 9; i++) { x += Math.sin(j * 9 + i * 3.1 + t * 24) * 13; y += 22 * Math.min(1, spark * 1.5); p.lineTo(x, y); } p.stroke(); }
    p.fillStyle = '#fff3bf'; p.fillRect(100, 52, 16, 16); p.fillStyle = '#ffd43b'; p.fillRect(104, 56, 8, 8); p.restore(); }
  const g = c(); g.imageSmoothingEnabled = false; const zz = 1 + spark * 0.15; g.drawImage(cv, 540 - 540 * zz, 960 - 960 * zz, 1080 * zz, 1920 * zz); }
const flash = (a) => { c().fillStyle = `rgba(255,255,255,${a})`; c().fillRect(0, 0, 1080, 1920); };

// ---- the story: each line has one or more shots sharing its time ----
const BF = (name, arg, o = {}) => focusOf(name, arg, o, 'bicep'); const HF = (name, arg, o = {}) => focusOf(name, arg, o, 'head');
const STORY = [
  ['What happens if your bicep becomes sentient?', [
    (t, d) => { shot('pushup', (1 - Math.cos(t * 7)) / 2, {}, [520, 720], lerp(1.15, 1.3, t / d)); hud('WHAT HAPPENS IF', 'YOUR BICEP BECOMES SENTIENT?', '#ffa94d', t); },
    (t, d) => { const f = BF('pushup', 0); shot('pushup', 0, {}, f, lerp(2.6, 4, sm(t / d))); hud('WHAT HAPPENS IF', 'YOUR BICEP BECOMES SENTIENT?', '#ffa94d', 9); }]],
  ['Day one. Just a normal guy, minding his business.', [
    (t, d) => { shot('walk', t, {}, [lerp(620, 380, t / d), 560], 1.25); hud('DAY 1: NORMAL GUY', 'THREAT LEVEL: 0', '#69db7c', t); },
    (t, d) => { const k = sm(prog(t, 0.1, 0.6)); shot('flex', k, { expr: 'smile' }, [470, 520], lerp(1.5, 1.7, t / d)); hud('DAY 1: NORMAL GUY', 'THREAT LEVEL: 0', '#69db7c', 9); }]],
  ['Deep inside the muscle, something wakes up.', [
    (t) => { insideMuscle(t, 0); hud('DAY 1: INSIDE THE BICEP', 'ALL NORMAL', '#69db7c', t); },
    (t) => { insideMuscle(t + 2, prog(t, 0.2, 1.0)); hud('DAY 1: INSIDE THE BICEP', 'CONSCIOUSNESS: ' + Math.round(prog(t, 0.2, 1.1) * 100) + '%', '#ffd43b', 9); }]],
  ['His bicep opens its eyes.', [
    (t) => { const f = BF('flex', 1, { expr: 'smile' }); const s = shot('flex', 1, { expr: 'smile' }, f, 5.2); const open = t < 0.4 ? 0 : t < 0.55 ? 0.4 : t < 0.7 ? 0 : sm(prog(t, 0.7, 1.0)); gerald(s.b, 5.2, { open }); },
    (t) => { const f = HF('flex', 1, { expr: 'shock' }); const s = shot('flex', 1, { expr: 'shock' }, [f[0] + 40, f[1] + 60], 3.2, 6); gerald(s.b, 3.2, { look: 1 }); }]],
  ['Its name is Gerald.', [
    (t) => { const f = BF('flex', 1, { expr: 'shock' }); const s = shot('flex', 1, { expr: 'shock' }, [f[0] + 30, f[1] + 30], 3.6); gerald(s.b, 3.6, { brow: 0.6, mouth: 'smirk' }); callout([s.b[0] - 20, s.b[1] - 70], [s.b[0] - 40, s.b[1] - 330], 'GERALD', prog(t, 0.2, 0.45)); hud('SUBJECT IDENTIFIED', 'NAME: GERALD', '#ffa94d', t); }]],
  ['Gerald only speaks in airhorn.', [
    (t) => { const f = BF('flex', 1, { expr: 'smile' }); const s = shot('flex', 1, { expr: 'smile' }, f, 5); gerald(s.b, 5, { look: Math.floor(t * 3) % 2 ? 1 : -1 }); hud('DAY 3: COMMUNICATION', 'VOCABULARY: 1 SOUND', '#ffa94d', t); },
    (t) => { const b = t > 0.2; const f = BF('flex', 1, { expr: 'shock' }); const s = shot('flex', 1, { expr: 'shock' }, [f[0] + 60, f[1] + 80], 2.4, b ? 16 : 0); gerald(s.b, 2.4, { mouth: 'O', brow: b ? -0.6 : 0 });
      airhorn(230, 1330, 7, pop(t, 0.05), b ? t - 0.2 : 0); if (t > 0.2 && t < 0.3) flash(0.45); }]],
  ['Day seven. Gerald wants rent.', [
    (t) => { const f = BF('stand', 0, { expr: 'strain' }); const s = shot('stand', 0, { expr: 'strain' }, [f[0] + 20, f[1] - 40], 3.2); gerald(s.b, 3.2, { mouth: 'smirk', brow: 0.5 }); paper(780, 720, 6.4, pop(t, 0.35), [['RENT', '#212529', 10], ['INVOICE', '#212529', 8], ['FROM: GERALD', '#868e96', 6]], null, 0, 0.12); hud('DAY 7: GERALD WANTS RENT', 'STATUS: UNPAID', '#ff6b6b', t); }]],
  ['Four hundred a month, for living on your arm.', [
    (t) => { const f = HF('shock', 1, { expr: 'shock' }); shot('shock', sm(prog(t, 0, 0.3)), { expr: 'shock' }, [f[0] + 30, f[1] + 140], 2.6, t < 0.5 ? 8 : 0); sign(540, 330, pop(t, 0.1), '€400 / MONTH'); },
    (t) => { const f = BF('stand', 0, { expr: 'sad' }); const s = shot('stand', 0, { expr: 'sad' }, [f[0], f[1] - 20], 4.2); gerald(s.b, 4.2, { mouth: 'grin', brow: 0.6 }); }]],
  ['You say no. Gerald flexes. You lose.', [
    (t) => { const f = HF('reach', 0.6, { expr: 'strain' }); shot('reach', 0.6 * sm(prog(t, 0, 0.3)), { expr: 'strain' }, [f[0], f[1] + 120], 2.4); hud('NEGOTIATION', 'YOU: "NO."', '#adb5bd', t); },
    (t) => { const k = sm(prog(t, 0.05, 0.5)); const bic = 1 + k; const f = BF('flex', 1, { expr: 'shock', bicep: bic }); const s = shot('flex', 1, { expr: 'shock', bicep: bic }, [f[0] + 40, f[1] + 60], 2.8, t > 0.3 && t < 0.8 ? 10 : 0); gerald(s.b, 2.8, { brow: -0.8, mouth: 'smirk', big: 1 + k * 0.4 }); hud('NEGOTIATION', 'GERALD: *FLEX*', '#ffa94d', 9); },
    (t) => { shot('slump', 0, { expr: 'sad' }, [470, 560], 1.5, t < 0.3 ? 8 : 0); hud('NEGOTIATION', 'RESULT: YOU LOST', '#ff6b6b', 9); }]],
  ['Day fourteen. Gerald files taxes.', [
    (t) => { const f = BF('stand', 0, { expr: 'strain', bicep: 1.6 }); const s = shot('stand', 0, { expr: 'strain', bicep: 1.6 }, [f[0] + 10, f[1] - 60], 3.2); gerald(s.b, 3.2, { monocle: true }); [0, 1, 2].forEach((i) => paper(760 + i * 22, 760 - i * 26, 5.6, pop(t, 0.2 + i * 0.18), [['TAX', '#212529', 10], ['RETURN', '#212529', 8], ['2026', '#868e96', 7]], null, 0, 0.1 - i * 0.08)); hud('DAY 14: TAXES', 'FILED BY: GERALD', '#ffa94d', t); }]],
  ['And claims you as a dependent.', [
    (t) => { room([480, 560], 1.5); paper(540, 900, 9, 1, [['DEPENDENTS', '#212529', 8], ['1', '#212529', 12]], 'YOU', prog(t, 0.45, 0.6)); },
    (t) => { const f = HF('slump', 0, { expr: 'sad' }); shot('slump', 0, { expr: 'sad' }, [f[0] + 20, f[1] + 40], 3.4); }]],
  ['Day thirty. Gerald is now your landlord.', [
    (t, d) => { const f = BF('flex', 1, { expr: 'sad', bicep: 2 }); const k = sm(prog(t, 0.3, d)); const z = lerp(4.6, 1.6, k); const s = shot('flex', 1, { expr: 'sad', bicep: 2 }, [lerp(f[0], 480, k), lerp(f[1], 560, k)], z); gerald(s.b, z, { hat: true, monocle: true, mouth: 'smirk' }); hud('DAY 30: LANDLORD', 'PROPERTY OF GERALD: 100%', '#ffa94d', t); }]],
  ["You're three months behind. In your own body.", [
    (t) => { const f = HF('slump', 0, { expr: 'sad', bicep: 2 }); shot('slump', 0, { expr: 'sad', bicep: 2 }, [f[0] + 40, f[1] + 160], 2.2); paper(560, 600, 7.4, pop(t, 0.15), [['EVICTION', '#e03131', 9], ['NOTICE', '#e03131', 9], ['TENANT: YOU', '#495057', 6], ['OWED: €1,200', '#495057', 6]], 'OVERDUE', prog(t, 0.9, 1.05), -0.08); },
    (t, d) => { shot('walk', t, { expr: 'sad', bicep: 2 }, [lerp(480, 760, t / d), 560], 1.3); hud('STATUS', 'EVICTED FROM OWN BODY', '#ff6b6b', t); }]],
  ['Bwaaaamp.', [
    (t) => { const f = BF('flex', 1, { expr: 'shock', bicep: 2 }); const s = shot('flex', 1, { expr: 'shock', bicep: 2 }, [f[0] + 30, f[1] + 20], 4, t > 0.15 ? 18 : 0); gerald(s.b, 4, { hat: true, mouth: 'O', brow: -0.6 }); airhorn(230, 1330, 8, 1, t > 0.15 ? t - 0.15 : 0); if (t > 0.15 && t < 0.28) flash(0.5); }]],
  // ---- call to action (about 10 s) ----
  ['If you watched this far, you should know something.', [
    (t, d) => { const f = HF('stand', 0, { expr: 'smile', bicep: 2 }); const s = shot('stand', 0, { expr: 'smile', bicep: 2 }, [f[0] + 20, lerp(f[1] + 200, f[1] + 120, sm(t / d))], 2.6); gerald(s.b, 2.6, { hat: true, mouth: 'smirk', look: -1 }); }]],
  ['Videos like this are paying people like me thousands.', [
    (t) => { const f = HF('reach', 1, { expr: 'smile' }); const s = shot('reach', sm(prog(t, 0, 0.4)), { expr: 'smile' }, [f[0] - 170, f[1] + 160], 2.2); money(s.hand[0] - 20, s.hand[1] - 90, 7, pop(t, 0.4), Math.min(9, 1 + Math.floor(t * 5)));
      for (let i = 0; i < 8; i++) { const y = ((t * 520 + i * 260) % 1700) - 100; coin(120 + (i * 137) % 860, y, 9); } }]],
  ["Comment 'bicep' to learn how.", [
    (t) => { const f = BF('flex', 1, { expr: 'smile', bicep: 2 }); const s = shot('flex', 1, { expr: 'smile', bicep: 2 }, [f[0] + 20, f[1] + 140], 3.2); gerald(s.b, 3.2, { hat: true, wink: t > 1.2, mouth: 'grin' }); commentBox(t, pop(t, 0.15)); }]],
];

// timing from the voice's word timings (Jarnathan, eleven_v4): each line runs from just before its first word to the next line
const fs = require('fs'); const path = require('path');
const VOICE = path.join(__dirname, 'audio', 'gerald-voice.mp3'); const WORDS = JSON.parse(fs.readFileSync(path.join(__dirname, 'audio', 'gerald-words.json'), 'utf8'));
let w = 0; const lines = STORY.map(([text, shots]) => { const n = text.split(/\s+/).length; const ws = WORDS.slice(w, w + n); w += n; return { text, shots, first: ws[0][1], last: ws[n - 1][2] }; });
lines.forEach((l, i) => { l.start = i ? l.first - 0.12 : 0; }); lines.forEach((l, i) => { l.end = lines[i + 1] ? lines[i + 1].start : l.last + 0.5; });
const DUR = lines[lines.length - 1].end;
// effects as [name, line, offset, level multiplier]; sh(i, j, t) = offset of time t into shot j of line i
const sh = (i, j, t) => (lines[i].end - lines[i].start) / lines[i].shots.length * j + t;
const sfx = [['riser', 2, sh(2, 1, 0.1), 0.6], ['blip', 3, sh(3, 0, 0.7)], ['airhorn', 5, sh(5, 1, 0.2)], ['paper', 6, 0.35], ['blip', 7, 0.1],
  ['slam', 8, sh(8, 1, 0.3), 0.8], ['paper', 9, 0.2], ['slam', 10, 0.45, 0.6], ['paper', 12, 0.15], ['slam', 12, 0.9, 0.6], ['airhorn', 13, 0.15, 0.6], ['cash', 15, 0.4, 0.7], ['send', 16, 1.9]];
const music = [['curious', 0], ['drive', lines[14].start]];

module.exports = { duration: DUR, cut: DUR, voice: VOICE, music, sfx, words: WORDS, lines: lines.map(({ text, start, end }) => ({ text, start, end })), draw: (time) => {
  NOW = time; K.setTime(time); let i = lines.findIndex((l) => time < l.end); if (i < 0) i = lines.length - 1; const l = lines[i]; const n = l.shots.length; const sd = (l.end - l.start) / n; const lt = Math.max(0, time - l.start); const j = Math.min(n - 1, Math.floor(lt / sd)); const st = lt - j * sd;
  c().fillStyle = '#000'; c().fillRect(0, 0, 1080, 1920); l.shots[j](st, sd);
  if ((i > 0 || j > 0) && st < 0.07) flash(0.22 * (1 - st / 0.07));
  if (time > DUR - 0.35) { c().fillStyle = `rgba(0,0,0,${prog(time, DUR - 0.35, DUR)})`; c().fillRect(0, 0, 1080, 1920); }
} };
