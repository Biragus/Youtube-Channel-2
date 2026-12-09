// DAY 1: "finding out if Claude Code can actually make you rich". Vertical 1080x1920, detailed style, no burned-in captions.
// The spoken lines and their timing are exported as `lines`; shorts/daily/srt.js turns them into an editable .srt file.
const K = require('../../engine/kit'); const M = require('../../engine/motion'); const A = require('../../engine/actions'); const D = require('../detail');
const { GREEN, GOLD, RED, lerp, prog, easeOut, pop, at, alpha, card, line, circle, T, rnd } = K;
const L = require('../lib');
const c = () => K.ctx(); const sm = M.smooth; const FL = 1440; const S = 1.5;
const DET = require('../../engine/characters').DETAIL; DET.on = true; // shaded, detailed rig for this series

// ---- the script (timing at ~2.7 words a second; retimed once the voice exists) ---------------------------
const SCRIPT = [
  ['Day 1 of finding out if Claude Code can actually make you rich.', 4.4],
  ['Hi, my name is Kai!', 2.0],
  ["Well… actually it's not. But that's what you're gonna call me for now.", 4.8],
  ["I'm a guy in my twenties, and just like you, I'm tired of living a boring, cheap life.", 6.0],
  ['For years I tried to make money online.', 3.0],
  ['Dropshipping. Crypto. Courses that promised everything.', 3.8],
  ['I made… basically nothing.', 2.8],
  ["Then I found Claude Code. An AI that doesn't just chat. It builds.", 5.0],
  ["It even made the video you're watching right now.", 3.6],
  ["And honestly? It feels like easy money. Which is exactly why I don't trust it.", 5.6],
  ["So I'm documenting everything. Every day. Every dollar. Every mistake. Starting from zero.", 6.2],
  ["If it works, you'll see how. If it doesn't, you'll see that too.", 4.8],
  ['Balance: zero dollars. Followers: zero.', 3.4],
  ["Follow, and let's find out together. Day 2 tomorrow.", 4.2],
];
// timing comes from the real voice: ElevenLabs word timings (audio/day-001-words.json); each shot starts just before its line's first word
const fs = require('fs'); const path = require('path'); const VOICE = path.join(__dirname, 'audio', 'day-001-voice.mp3'); const WORDS_F = path.join(__dirname, 'audio', 'day-001-words.json');
let lines; let DUR; const words = fs.existsSync(WORDS_F) ? JSON.parse(fs.readFileSync(WORDS_F, 'utf8')) : null;
if (words) { let w = 0; lines = SCRIPT.map(([text]) => { const n = text.split(/\s+/).length; const ws = words.slice(w, w + n); w += n; return { text, words: ws, first: ws[0][1], last: ws[ws.length - 1][2] }; });
  lines.forEach((l, i) => { l.start = i ? l.first - 0.15 : 0; }); lines.forEach((l, i) => { l.end = i + 1 < lines.length ? lines[i + 1].start : l.last + 0.9; }); DUR = lines[lines.length - 1].end + 0.2;
} else { let t0 = 0; lines = SCRIPT.map(([text, d]) => { const l = { text, start: t0, end: t0 + d }; t0 += d; return l; }); DUR = t0 + 0.6; }
// mouth: the voice's loudness, 25 ms windows, smoothed and normalised (0..1)
let ENV = null; const ER = 40;
if (fs.existsSync(VOICE)) { const r = require('child_process').spawnSync('ffmpeg', ['-loglevel', 'error', '-i', VOICE, '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], { maxBuffer: 1 << 28 }); const pcm = new Float32Array(r.stdout.buffer, r.stdout.byteOffset, r.stdout.byteLength / 4);
  const win = 16000 / ER; const n = Math.floor(pcm.length / win); ENV = new Float32Array(n); for (let i = 0; i < n; i++) { let q = 0; for (let j = 0; j < win; j++) { const v = pcm[i * win + j]; q += v * v; } ENV[i] = Math.sqrt(q / win); }
  const sorted = Array.from(ENV).sort((a, b) => a - b); const hi = sorted[Math.floor(n * 0.95)] || 1; for (let i = 0; i < n; i++) ENV[i] = Math.min(1, Math.max(0, (ENV[i] / hi - 0.08) / 0.92)); }
const envAt = (time) => { if (!ENV) return 0; const x = time * ER; const i = Math.floor(x); const a = ENV[i] ?? 0; const b = ENV[i + 1] ?? 0; return (a + (b - a) * (x - i)) ** 0.8; };

// ---- the room ------------------------------------------------------------------------------------
function roomBack(t, o = {}) { // wall, window with the city, shelf, posters (later pushed into one hue)
  D.grad(-400, -200, 1900, FL + 200, '#2a2f45', '#1a1d2c'); for (let i = 0; i < 24; i++) line([[-400 + i * 90, 0], [-400 + i * 90, FL]], 'rgba(0,0,0,0.12)', 2);
  const wx = 620; const wy = 380; D.grad(wx - 14, wy - 14, 388, 488, '#4a4f5e', '#2b2f3a', 10); D.grad(wx, wy, 360, 460, '#0b1430', '#1d2a50');
  for (let i = 0; i < 9; i++) { const bx = wx + i * 44 - 10; const bh = 120 + rnd(i + 3) * 200; card(bx, wy + 460 - bh, 40, bh, '#121a33', 2); for (let r = 0; r < 6; r++) if (rnd(i * 13 + r) > 0.5) card(bx + 8 + (r % 2) * 16, wy + 470 - bh + Math.floor(r / 2) * 30, 8, 12, 'rgba(255,212,59,0.6)', 1); }
  circle(wx + 280, wy + 80, 30, '#e9e4d0'); D.glow(wx + 280, wy + 80, 110, 'rgba(255,240,210,0.3)'); line([[wx + 180, wy], [wx + 180, wy + 460]], '#4a4f5e', 8); line([[wx, wy + 230], [wx + 360, wy + 230]], '#4a4f5e', 8);
  D.grad(wx - 30, wy + 460, 420, 20, '#5a5f6b', '#3a3f4b', 4);
  D.grad(80, 520, 360, 16, '#6b4a2f', '#3b2a20', 4); ['#e03131', '#1c7ed6', '#f59f00', '#2f9e44', '#9c36b5', '#e8590c', '#1c7ed6'].forEach((col, i) => D.grad(100 + i * 44, 520 - 90 - (i % 3) * 14, 36, 90 + (i % 3) * 14, col, '#1a1d24', 3));
  D.grad(110, 640, 220, 290, '#3a3550', '#2a2640', 6); K.ctx().strokeStyle = '#6b4a2f'; K.ctx().lineWidth = 8; K.ctx().strokeRect(110, 640, 220, 290); for (let i = 0; i < 3; i++) circle(170 + i * 50, 760 + (i % 2) * 40, 26, ['#ff6b6b', '#ffd43b', '#4dabf7'][i]);
  D.grad(-400, FL, 1900, 600, '#4a3a2e', '#241a14'); for (let i = 0; i < 20; i++) line([[-400 + i * 110, FL], [-420 + i * 110, FL + 600]], 'rgba(0,0,0,0.25)', 2);
}
function desk(x, s = S) { const top = FL - 140 * s; D.shadow(x + 230 * s, FL + 6, 300 * s, 0.5); D.grad(x, top, 470 * s, 22 * s, '#b98a5e', '#8a5a3c', 6); D.grad(x + 20 * s, top + 22 * s, 18 * s, 118 * s, '#6b4a2f', '#3b2a20'); D.grad(x + 430 * s, top + 22 * s, 18 * s, 118 * s, '#6b4a2f', '#3b2a20'); return top; }
function chair(x, s = S, seat = FL - 105 * s) { D.grad(x - 60 * s, seat, 130 * s, 16 * s, '#3a3f4b', '#23262e', 8); D.grad(x - 64 * s, seat - 170 * s, 18 * s, 180 * s, '#3a3f4b', '#23262e', 6); line([[x, seat + 16 * s], [x, FL - 20]], '#23262e', 8 * s); line([[x - 50 * s, FL - 6], [x + 50 * s, FL - 6]], '#23262e', 8 * s); }
function lamp(x, top, on = 1) { line([[x, top], [x + 40, top - 200]], '#495057', 8); line([[x + 40, top - 200], [x + 110, top - 170]], '#495057', 8); D.grad(x + 80, top - 196, 90, 50, '#ffd43b', '#c99a1e', 20); if (on) { D.cone(x + 125, top - 150, 360, 170, 'rgba(255,214,140,0.22)'); D.glow(x + 125, top - 150, 160, 'rgba(255,220,150,0.35)'); } }
function noodles(x, y) { D.shadow(x, y + 2, 40, 0.4); D.grad(x - 30, y - 60, 60, 60, '#f8f9fa', '#ced4da', 6); D.grad(x - 30, y - 60, 60, 18, '#e03131', '#a61e1e', 4); for (let i = 0; i < 2; i++) { const k = ((K.ctx().__t ?? 0) + i * 0.5) % 1; } line([[x - 6, y - 60], [x + 18, y - 110]], '#d9b38c', 4); }
function mug(x, y) { D.shadow(x, y + 2, 30, 0.4); D.grad(x - 22, y - 46, 44, 46, '#e9ecef', '#adb5bd', 8); K.ctx().strokeStyle = '#adb5bd'; K.ctx().lineWidth = 6; K.ctx().beginPath(); K.ctx().arc(x + 24, y - 24, 12, -1.2, 1.2); K.ctx().stroke(); }
// laptop seen from the side-front: screen(w=640,h=400) draws inside
function laptop(x, y, s, draw, glowCol = 'rgba(120,200,255,0.28)') { D.shadow(x, y + 4, 200 * s, 0.4); K.laptop(x, y, s, draw); D.glow(x, y - 210 * s, 360 * s, glowCol); }
const terminal = (t, n = 8) => { D.grad(0, 0, 640, 400, '#0b0f14', '#05070a'); card(0, 0, 640, 30, '#1a1d24', 0); for (let i = 0; i < 3; i++) circle(18 + i * 22, 15, 6, ['#ff6b6b', '#ffd43b', '#51cf66'][i]);
  const rows = ['> claude', '  building your website...', '  ✓ index.html', '  ✓ styles.css', '  ✓ app.js', '  rendering video...', '  ✓ day-001.mp4', '  done in 41s'];
  rows.slice(0, n).forEach((r, i) => T(r, 24, 60 + i * 40, 24, i === 0 ? '#51cf66' : (r.includes('✓') ? '#69db7c' : '#adb5bd'), { align: 'left', mono: true, weight: 700 })); if (Math.floor(t * 2) % 2) card(24 + 14 * (rows[Math.min(n, rows.length) - 1] ?? '').length, 40 + Math.min(n, rows.length - 1) * 40 + 32, 14, 24, '#51cf66', 0); };
// seated side-on at the desk (profile), feet planted, hands on the keyboard; typing is a soft alternating tap with pauses
const SEAT = FL - 88 * S;
function sitAt(spec, x, t, o = {}) {
  chair(x - 6, S, SEAT + 6); const top = FL - 140 * S; const br = Math.sin(t * 2.1) * 1.6;
  const on = o.typing === false ? 0 : sm(0.5 + 0.5 * Math.sin(t * 0.9 + 1.3) * 1.6); // bursts of typing with short rests
  const tap = (ph) => Math.max(0, Math.sin(t * 13 + ph)) ** 2 * 9 * on;
  const kb = [x + 175, top - 10];
  const hl = o.handL ?? [kb[0] - 14 + Math.sin(t * 3.1) * 3 * on, kb[1] - tap(0)];
  const hr = o.handR ?? [kb[0] + 22 + Math.sin(t * 2.7 + 1) * 3 * on, kb[1] - tap(Math.PI)];
  M.figure({ spec, hip: [x, SEAT + br], ground: FL, s: S, profile: true, footL: [x + 92 * S, FL], footR: [x + 112 * S, FL], lean: (o.lean ?? 12) + Math.sin(t * 1.3) * 1.2, tilt: (o.tilt ?? 6) + Math.sin(t * 0.8) * 2 + on * Math.sin(t * 6.5) * 0.8,
    handL: hl, handR: hr, elbow: 1, expr: o.expr ?? 'determined' }); }
// standing, facing the viewer, with a soft floor shadow (rig pose names: wave, crossed, shrug, point...)
function standFront(spec, x, t, pose, expr, o = {}) { D.shadow(x, FL + 4, 130 * (o.s ?? S), 0.5); K.who(spec, { x, y: FL, s: o.s ?? S, pose, expr, look: o.look ?? 0 }); }
// talking: the mouth follows the syllables of the line (vowel groups spread over the line, with rests at punctuation)
const talk = (t, a = 'smile') => a; // the expression stays; the mouth itself comes from DET.mouth
function syllables(text, dur) { const units = []; for (const w of text.split(/\s+/)) { const n = Math.max(1, (w.toLowerCase().match(/[aeiouy]+/g) ?? []).length); for (let i = 0; i < n; i++) units.push(1); if (/[.!?…]$/.test(w)) units.push(-3); else if (/[,:]$/.test(w)) units.push(-1.5); }
  const tot = units.reduce((a, u) => a + Math.abs(u), 0); const span = dur - 0.35; let at0 = 0.12; return units.map((u) => { const d = Math.abs(u) / tot * span; const r = { a: at0, b: at0 + d, on: u > 0 }; at0 += d; return r; }); }
function mouthAt(text, dur, t) { const sy = syllables(text, dur); const k = sy.findIndex((q) => t >= q.a && t < q.b); if (k < 0 || !sy[k].on) return 0; const u = (t - sy[k].a) / (sy[k].b - sy[k].a); return Math.sin(u * Math.PI) ** 0.7 * (0.55 + 0.45 * rnd(k * 7 + text.length)); }
const blinkAt = (time) => { const p = 3.4; const ph = ((time + 0.7) % p) / p * p; const k = ph < 0.16 ? Math.sin(ph / 0.16 * Math.PI) : 0; return k; };
const bigNum = (label, value, x, y, color) => { at(x, y, 1, () => { D.grad(-220, -120, 440, 240, 'rgba(14,17,26,0.92)', 'rgba(8,10,16,0.92)', 28); K.ctx().strokeStyle = color; K.ctx().lineWidth = 4; K.ctx().beginPath(); K.ctx().roundRect(-220, -120, 440, 240, 28); K.ctx().stroke(); T(label, 0, -60, 30, '#adb5bd', { spacing: 6 }); T(value, 0, 30, 110, color, { glow: color, blur: 24 }); }); };
// the standard set: back wall (one hue), then desk, lamp, laptop and props in colour
function set(t, o = {}) { roomBack(t); D.mono('#252c48', 0.3); const top = desk(380); lamp(400, top, o.lamp ?? 1); mug(860, top); if (o.noodles) noodles(470, top); laptop(700, top, 0.5, o.screen ?? ((tt) => terminal(t, 1))); return top; }

// ---- the opening: DAY 1 on screen from the first frame, and a little pixel pet hopping across the letters --------------
const PET = ['..XXXXXXXX..', '..XEXXXXEX..', 'XXXEXXXXEXXX', 'XXXXXXXXXXXX', '..XXXXXXXX..', '..X.X..X.X..'];
// the pet, feet at (x, y); sq > 0 squashes (landing), sq < 0 stretches (in the air); blink closes the eyes
function pet(x, y, sq = 0, blink = 0, px = 18) { const w = 12 * px; const h = 6 * px; const g = c(); g.save(); g.translate(x, y); g.scale(1 + sq * 0.5, 1 - sq);
  g.fillStyle = 'rgba(0,0,0,0.35)'; g.beginPath(); g.ellipse(0, 4, w * 0.42, 9, 0, 0, Math.PI * 2); g.fill();
  PET.forEach((row, r) => [...row].forEach((ch, q) => { if (ch === '.') return; const X = -w / 2 + q * px; const Y = -h + r * px;
    if (ch === 'E') { g.fillStyle = '#d97757'; g.fillRect(X, Y, px + 0.5, px + 0.5); if (blink < 0.5 || r === 2) { g.fillStyle = '#1a1210'; g.fillRect(X + 2, Y + (blink >= 0.5 ? px * 0.5 : 0), px - 4, blink >= 0.5 ? 3 : px + 0.5); } return; }
    g.fillStyle = r === 0 ? '#ec9a7c' : (r >= 4 ? '#b85c3f' : '#d97757'); g.fillRect(X, Y, px + 0.5, px + 0.5); }));
  g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(-w / 2 + 2 * px, -h, 8 * px, 4); g.restore(); }
function dayOne(t, word = 'DAY 1') {
  const size = 260; const sp = 12; const g = c(); g.save(); g.font = `900 ${size}px Inter`; g.letterSpacing = `${sp}px`;
  const ws = [...word].map((ch) => g.measureText(ch).width); g.restore(); const total = ws.reduce((a, b) => a + b, 0); let x0 = 540 - total / 2;
  const cx = ws.map((w) => { const m = x0 + (w - sp) / 2; x0 += w; return m; }); const Y = 820; const TOP = Y - size * 0.36 - 10;
  // hops: from below the left edge, onto D, A, Y, then the 1
  const stops = [[-120, Y + 240, 0.05], [cx[0], TOP, 0.55], [cx[1], TOP, 1.0], [cx[2], TOP, 1.45], [cx[4], TOP, 2.05]];
  const landed = (j) => t - stops[j][2]; let px = stops[0][0]; let py = stops[0][1]; let sq = 0; let air = false;
  for (let j = 1; j < stops.length; j++) { const [ax, ay, ta] = stops[j - 1]; const [bx, by, tb] = stops[j]; const lift = ta + 0.08;
    if (t >= ta && t < lift && j > 1) { sq = 0.22 * Math.sin((t - ta) / 0.08 * Math.PI / 2); px = ax; py = ay; break; } // crouch before the jump
    if (t >= lift && t < tb) { const u = (t - lift) / (tb - lift); px = lerp(ax, bx, u); py = lerp(ay, by, u) - Math.sin(u * Math.PI) * (j === 1 ? 260 : 150); sq = -0.12 * Math.sin(u * Math.PI); air = true; break; }
    if (t >= tb) { px = bx; py = by; const k = t - tb; sq = k < 0.25 ? 0.3 * Math.exp(-k * 14) * Math.cos(k * 30) : 0; } }
  // the text pops in on the first frame; each letter dips when the pet lands on it
  const k = t < 0.22 ? 1 + Math.sin(t / 0.22 * Math.PI) * 0.12 - (1 - t / 0.22) ** 3 * 0.4 : 1;
  at(540, Y, k, () => { [...word].forEach((ch, i) => { if (ch === ' ') return; const j = [1, 2, 3, null, 4][i]; const lt = j ? landed(j) : -1; const dip = lt > 0 ? 18 * Math.exp(-lt * 8) * Math.cos(lt * 16) : 0;
    T(ch, cx[i] - 540, dip, size, '#ffffff', { glow: GREEN, blur: 50 }); }); });
  // after the last landing it settles, bobs gently and blinks
  const settle = t > 2.4 ? Math.abs(Math.sin((t - 2.4) * 3)) * 0.04 : 0; const blink = (t > 2.6 && (t - 2.6) % 1.6 < 0.12) ? 1 : 0;
  if (t > 0.05) pet(px, py + (air ? 0 : 0), sq + settle, blink); }

// the wall calendar: days get circled one after another; the one on 'mistake' is circled in red
const MISTAKE_AT = 4.35; // 'mistake' in the voice, from the start of the shot
function calendar(t, d) { const g = c(); D.shadow(0, 196, 150, 0.35); D.grad(-160, -200, 320, 380, '#f8f9fa', '#dee2e6', 10); card(-160, -200, 320, 60, RED, 10); T('DAY', 0, -170, 28, '#ffffff', { spacing: 4 });
  const times = []; for (let k = 0, x = 0.5; x < d - 0.35 && k < 20; k++, x += 0.42) times.push(x); let red = 0; times.forEach((x, k) => { if (Math.abs(x - MISTAKE_AT) < Math.abs(times[red] - MISTAKE_AT)) red = k; }); times[red] = MISTAKE_AT;
  for (let r = 0; r < 4; r++) for (let q = 0; q < 5; q++) { const n = r * 5 + q; const x = -112 + q * 56; const y = -85 + r * 70; g.strokeStyle = '#ced4da'; g.lineWidth = 2; g.strokeRect(-140 + q * 56, -120 + r * 70, 56, 70);
    const done = n < times.length && t >= times[n]; T(String(n + 1), x, y, 26, done ? '#212529' : '#868e96', { weight: done ? 900 : 700 });
    if (n < times.length && t >= times[n]) { const ring = sm(prog(t, times[n], times[n] + 0.28)); const col = n === red ? RED : '#2f9e44'; g.save(); g.strokeStyle = col; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.arc(x, y, 24, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ring); g.stroke(); g.restore(); } } }

// ---- the shots, one per line ---------------------------------------------------------------------
const shots = [
  (t, d) => { K.bg('#0b0d16', '#000000', 540, 960, 1300); dayOne(t);
    alpha(prog(t, 2.6, 3.2), () => { at(540, 1260, 1, () => { K.laptop(0, 0, 0.75, () => terminal(t, Math.floor(prog(t, 2.8, 4.1) * 8))); }); D.glow(540, 1100, 420, 'rgba(81,207,102,0.18)'); }); },
  (t, d) => L.camera({ x: 560, y: 1080, z: lerp(1.0, 1.06, t / d), t }, () => { set(t); chair(560); standFront('kai', 520, t, 'wave', talk(t, 'happy', 'laugh'), { look: 0 }); }),
  (t, d) => { L.camera({ x: 540, y: 820, z: 2.6, t }, () => { set(t); chair(560); standFront('kai', 520, t, 'stand', t < 1.4 ? 'smile' : talk(t, 'smug', 'smile'), { look: M.keys(t, [[1.0, 0], [1.45, -0.75], [2.5, -0.75], [2.95, 0]]) }); }); },
  (t, d) => L.camera({ x: lerp(620, 560, sm(t / d)), y: 1100, z: lerp(1.25, 1.08, sm(t / d)), t }, () => { const top = set(t, { noodles: true }); sitAt('kai', 380, t, { typing: false, expr: 'tired', lean: 4, tilt: 10, handR: [560, top - 30], handL: [520, top - 20] });
    at(640, top - 20, 1, () => { D.grad(-40, -10, 80, 14, '#111114', '#000000', 4); }); K.phone(260, 900, 0.42, prog(t, 1.4, 2.0), () => { D.grad(0, 0, 400, 720, '#0f1a2a', '#05080e'); T('BALANCE', 200, 220, 30, '#adb5bd', { spacing: 6 }); T('$0.00', 200, 320, 80, '#ff6b6b', { glow: RED, blur: 14 }); line([[40, 60], [300, 520], [360, 680]], 'rgba(255,255,255,0.35)', 3); }, -0.12); }),
  (t, d) => { const yr = ['2021', '2022', '2023', '2024'][Math.min(3, Math.floor(t / d * 4))]; L.camera({ x: 560, y: 1080, z: 1.1, t }, () => { set(t, { screen: () => terminal(0, 0) }); sitAt('kai', 380, t, { expr: 'determined' }); }); at(540, 380, pop(t % (d / 4), 0), () => T(yr, 0, 0, 120, '#ffffff', { glow: '#4dabf7', blur: 30, spacing: 8 })); },
  (t, d) => { const cuts = [0, 1.15, 2.05, d]; const i = t < cuts[1] ? 0 : (t < cuts[2] ? 1 : 2); const k = (t - cuts[i]) / (cuts[i + 1] - cuts[i]); L.camera({ x: 560, y: 1080, z: 1.15, t }, () => { set(t, { screen: () => {
      if (i === 0) { D.grad(0, 0, 640, 400, '#fff4e6', '#ffe8cc'); T('YOUR STORE', 320, 50, 30, '#e8590c', { spacing: 4 }); T('0 ORDERS', 320, 200, 70, '#e03131'); }
      else if (i === 1) { D.grad(0, 0, 640, 400, '#0b0f14', '#05070a'); K.ctx().strokeStyle = '#ff6b6b'; K.ctx().lineWidth = 8; K.ctx().beginPath(); for (let x = 0; x <= 600; x += 20) { const y = 80 + (x < 300 ? -x * 0.1 : (x - 300) * 0.9 * k * 1.6) + Math.sin(x / 30) * 12; x ? K.ctx().lineTo(20 + x, y) : K.ctx().moveTo(20 + x, y); } K.ctx().stroke(); T('-87%', 520, 70, 40, '#ff6b6b'); }
      else { D.grad(0, 0, 640, 400, '#1a1d24', '#0b0d12'); T('BECOME RICH', 320, 90, 44, '#ffd43b', { spacing: 3 }); T('IN 30 DAYS', 320, 150, 34, '#ffffff', { spacing: 3 }); card(200, 240, 240, 80, '#e03131', 20); T('BUY NOW  $997', 320, 280, 28, '#ffffff'); } } });
    if (i === 0) for (let b = 0; b < 6; b++) { const bx = 120 + (b % 3) * 90; const by = FL - Math.floor(b / 3) * 80; D.shadow(bx + 40, by + 4, 50, 0.3); D.grad(bx, by - 80, 82, 80, '#d9b38c', '#a77c52', 4); line([[bx, by - 40], [bx + 82, by - 40]], '#c9a06e', 5); }
    sitAt('kai', 380, t, { expr: ['worried', 'shock', 'sad'][i], typing: false }); }); },
  (t, d) => { const v = t < 1.2 ? 0 : (t < 2.0 ? lerp(0, 3.17, sm(prog(t, 1.2, 1.8))) : 0); L.camera({ x: 560, y: 1140, z: lerp(1.2, 1.32, t / d), t }, () => { set(t, { lamp: 0.6 }); sitAt('kai', 380, t, { expr: 'sad', typing: false, lean: 26, tilt: 26 }); }); bigNum('EARNED', '$' + v.toFixed(2), 540, 420, v > 0 ? GREEN : '#ff6b6b'); },
  (t, d) => { const k = prog(t, 0.6, 4.4); L.camera({ x: lerp(560, 760, sm(t / d)), y: lerp(1080, 1000, sm(t / d)), z: lerp(1.05, 1.5, sm(t / d)), t }, () => { set(t, { screen: (tt) => terminal(t, Math.floor(k * 8)) }); sitAt('kai', 380, t, { expr: 'shock', typing: false, look: 0.6 });
    [['WEBSITE', '#1c7ed6'], ['APP', '#9c36b5'], ['VIDEO', '#e8590c']].forEach(([s2, col], i) => { const f = sm(prog(t, 1.6 + i * 0.6, 2.4 + i * 0.6)); if (f <= 0) return; at(lerp(760, 560 + i * 200, f), lerp(1000, 640 - (i % 2) * 60, f), 0.4 + 0.6 * f, () => { D.grad(-90, -110, 180, 220, '#f8f9fa', '#dee2e6', 16); card(-90, -110, 180, 36, col, 16); for (let r = 0; r < 4; r++) card(-70, -50 + r * 34, 140 - (r % 2) * 40, 14, '#ced4da', 6); T(s2, 0, 92, 20, col, { spacing: 2 }); D.glow(0, 0, 140, 'rgba(81,207,102,0.15)'); }); }); }); },
  (t, d) => { const z = lerp(3.0, 1.0, sm(prog(t, 0.2, 2.4))); L.camera({ x: 700, y: lerp(1260 - 260 * 0.5, 1080, sm(prog(t, 0.2, 2.4))), z, t }, () => { set(t, { screen: () => { D.grad(0, 0, 640, 400, '#0b0d16', '#000000'); at(320, 200, 1, () => { D.grad(-110, -190, 220, 380, '#252c48', '#141828', 10); K.who('kai', { x: 0, y: 150, s: 0.42, pose: 'wave', expr: 'happy' }); T('DAY 1', 0, -150, 28, '#ffffff', { glow: GREEN, blur: 10 }); }); } }); sitAt('kai', 380, t, { expr: 'smug', typing: false, look: 0.6 }); }); },
  (t, d) => L.camera({ x: 560, y: 1000, z: lerp(1.4, 1.5, t / d), t }, () => { set(t, { screen: (tt) => terminal(t, 8) }); standFront('kai', 520, t, t < 2.2 ? 'stand' : 'crossed', t < 2.2 ? 'smile' : talk(t, 'smug', 'determined'), { look: 0.5 }); }),
  (t, d) => { L.camera({ x: 560, y: 1080, z: 1.1, t }, () => { set(t); at(290, 630, 1.2, () => calendar(t, d)); sitAt('kai', 380, t, { expr: 'determined' }); }); },
  (t, d) => { L.camera({ x: 540, y: 960, z: 1.0, t }, () => { K.bg('#141828', '#05060a', 540, 960, 1300); for (const [i, col, up] of [[0, GREEN, 1], [1, RED, -1]]) at(540, 640 + i * 620, 1, () => { D.grad(-420, -250, 840, 500, 'rgba(14,17,26,0.92)', 'rgba(8,10,16,0.92)', 24); K.ctx().strokeStyle = col; K.ctx().lineWidth = 3; K.ctx().beginPath(); K.ctx().roundRect(-420, -250, 840, 500, 24); K.ctx().stroke();
      const k = prog(t, 0.3 + i * 2.4, 2.2 + i * 2.4); K.ctx().strokeStyle = col; K.ctx().lineWidth = 10; K.ctx().lineCap = 'round'; K.ctx().beginPath(); for (let x = 0; x <= 700 * k; x += 10) { const y = (up > 0 ? 160 - (x / 700) ** 1.6 * 320 : -120 + (x / 700) ** 1.4 * 300) + Math.sin(x / 25) * 10; x ? K.ctx().lineTo(-350 + x, y) : K.ctx().moveTo(-350 + x, y); } K.ctx().stroke(); D.glow(-350 + 700 * k, 0, 140, up > 0 ? 'rgba(81,207,102,0.2)' : 'rgba(255,107,107,0.2)'); }); }); },
  (t, d) => { L.camera({ x: 560, y: 1080, z: 1.1, t }, () => { set(t); standFront('kai', 520, t, 'shrug', talk(t, 'smile', 'happy'), { look: 0 }); }); const a = pop(t, 0.2); const b = pop(t, 2.2); if (t > 0.2) at(300, 420, a, () => bigNum('BALANCE', '$0', 0, 0, '#ff6b6b')); if (t > 2.2) at(780, 420, b, () => bigNum('FOLLOWERS', '0', 0, 0, '#4dabf7')); },
  (t, d) => { L.camera({ x: lerp(560, 640, sm(t / d)), y: 1100, z: lerp(1.1, 1.3, sm(t / d)), t }, () => { set(t, { screen: (tt) => terminal(t, Math.floor(prog(t, 1.4, 3.6) * 8)) }); const crack = t < 1.2; sitAt('kai', 380, t, { expr: 'determined', typing: !crack, handL: crack ? [545, 1150] : undefined, handR: crack ? [570, 1142 + Math.sin(t * 14) * 5] : undefined }); });
    if (t > 2.1) at(540, 400, pop(t, 2.1), () => { T('DAY 2 →', 0, 0, 120, GREEN, { glow: GREEN, blur: 40, spacing: 8 }); }); },
];

const TALK = new Set([1, 2, 9, 12]); // shots where Kai faces us and says the line on camera
// sound for shorts/daily/mix.js: [name, line index, offset in the shot, multiplier (<= 1), max length]
const music = [['curious', 0], ['drive', 25.0]];
const sfx = [['blip', 0, 0.55, 0.6], ['blip', 0, 1.0, 0.6], ['blip', 0, 1.45, 0.6], ['blip', 0, 2.05, 0.8], ['typing', 4, 0.2, 1, 2.3], ['error', 5, 1.2, 0.33], ['counter', 6, 1.2, 1, 0.6],
  ['blip', 7, 1.6], ['blip', 7, 2.2], ['blip', 7, 2.8], ['chime', 10, 0.7], ['notif', 12, 0.2], ['notif', 12, 2.2], ['typing', 13, 1.3, 0.5, 2.6]];
// shared with the later days (shorts/daily/day-00N.js)
const kit = { FL, S, SEAT, DET, set, sitAt, standFront, chair, desk, laptop, terminal, bigNum, pet, dayOne, calendar, blinkAt, mouthAt, talk };
module.exports = { kit, cut: DUR, duration: DUR, lines, words, voice: VOICE, music, sfx, draw: (time) => {
  const i = Math.max(0, lines.findIndex((l) => time < l.end)); const l = lines[i === -1 ? lines.length - 1 : i]; const lt = time - l.start; K.setTime(lt);
  DET.blink = blinkAt(time); DET.mouth = TALK.has(i) ? (ENV ? envAt(time) : mouthAt(l.text, l.end - l.start, lt)) : null;
  c().fillStyle = '#000000'; c().fillRect(0, 0, 1080, 1920); shots[Math.min(i === -1 ? lines.length - 1 : i, shots.length - 1)](lt, l.end - l.start);
  D.finish(time, { vignette: 0.5 }); L.watermark();
  // a quick white flash on each cut, a fade in and out
  const since = lt; if (i > 0 && since < 0.12) L.shade('#ffffff', 0.25 * (1 - since / 0.12)); L.shade('#000000', Math.max(0, prog(time, DUR - 0.5, DUR)));
} };
