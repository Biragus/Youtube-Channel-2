// DAY 3: fast cuts, opens straight on Kai's face. Still 1 follower, still -22 EUR, YouTube > Instagram, and the 3-way money plan.
// Vertical 1080x1920, same set and rig as Day 1. Captions come from shorts/daily/srt.js.
// Timing is estimated (~2.9 words a second) until the voice exists; then audio/day-003-words.json takes over.
const K = require('../../engine/kit'); const M = require('../../engine/motion'); const D = require('../detail'); const L = require('../lib');
const { GREEN, RED, lerp, prog, pop, at, alpha, card, line, circle, T } = K;
const D1 = require('./day-001.js'); const { FL, S, DET, set, sitAt, standFront, bigNum, blinkAt, mouthAt } = D1.kit;
const fs = require('fs'); const path = require('path'); const c = () => K.ctx(); const sm = M.smooth;

// ---- the script: one shot per line ------------------------------------------------------------
const SCRIPT = [
  'Day 3 of finding out',
  'if Claude Code can actually make you rich.',
  "So, quick update. We're still at one follower…",
  '…and still minus twenty-two euros.',
  'Day 2 got way more comments on YouTube than on Instagram.',
  'Some were really nice…',
  '…and some, not so much.',
  'And still, no virality yet. Not even there.',
  'But the good news is, we finally have a direction.',
  "We're gonna make money in three ways.",
  'YouTube ad revenue,',
  'a digital product,',
  'where we share everything we learn,',
  'and apps and videos for clients, on commission.',
  'Three ways.',
  'Zero of them paying yet.',
  "But hey, it's only Day 3. See you tomorrow.",
];
const VOICE = path.join(__dirname, 'audio', 'day-003-voice.mp3'); const WORDS_F = path.join(__dirname, 'audio', 'day-003-words.json');
const words = fs.existsSync(WORDS_F) ? JSON.parse(fs.readFileSync(WORDS_F, 'utf8')) : null;
let lines; let DUR;
if (words) { let w = 0; lines = SCRIPT.map((text) => { const n = text.split(/\s+/).length; const ws = words.slice(w, w + n); w += n; return { text, words: ws, first: ws[0][1], last: ws[ws.length - 1][2] }; });
  lines.forEach((l, i) => { l.start = i ? l.first - 0.15 : 0; }); lines.forEach((l, i) => { l.end = i + 1 < lines.length ? lines[i + 1].start : l.last + 0.9; }); DUR = lines[lines.length - 1].end + 0.2;
} else { let t0 = 0; lines = SCRIPT.map((text) => { const d = Math.max(1.1, text.split(/\s+/).length / 2.9 + 0.35); const l = { text, start: t0, end: t0 + d }; t0 += d; return l; }); DUR = t0 + 0.6; }

// ---- helpers -----------------------------------------------------------------------------------
// punch-in on every cut: the camera starts 14% closer and settles in a quarter second
const punch = (t, z) => z * (1 + 0.14 * (1 - sm(Math.min(1, t / 0.25))));
const cam = (t, x, y, z, fn, sh = 0) => L.camera({ x, y, z: punch(t, z), t, shake: sh }, fn);
// a slam: big -> 1 in 0.15 s
const slam = (t, a = 0) => (t < a ? 0 : 1 + 0.6 * (1 - sm(Math.min(1, (t - a) / 0.15))));
const HEAD = [520, FL - 562];
// the room with Kai standing, facing us
const standing = (t, pose, expr, o = {}) => { set(t, o.set || {}); standFront('kai', 520, t, pose, expr, { look: 0 }); };
// a dark panel in screen space
const panel = (x, y, w, h, k, fn, edge = GREEN) => { if (k <= 0) return; at(x, y, k, () => { D.grad(-w / 2, -h / 2, w, h, 'rgba(14,17,26,0.94)', 'rgba(8,10,16,0.94)', 30); const g = c(); g.strokeStyle = edge; g.lineWidth = 4; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 30); g.stroke(); fn(); }); };

// code-drawn icons (all drawn big, so no emoji)
const playIcon = (s = 1, grey = 0) => { const g = c(); g.save(); g.scale(s, s); g.fillStyle = grey ? '#495057' : '#ff3b30'; g.beginPath(); g.roundRect(-110, -78, 220, 156, 44); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(-32, -44); g.lineTo(48, 0); g.lineTo(-32, 44); g.closePath(); g.fill(); g.restore(); };
const camIcon = (s = 1, grey = 0) => { const g = c(); g.save(); g.scale(s, s); const gr = g.createLinearGradient(-100, 100, 100, -100); if (grey) { gr.addColorStop(0, '#495057'); gr.addColorStop(1, '#343a40'); } else { gr.addColorStop(0, '#f59f00'); gr.addColorStop(0.5, '#e8590c'); gr.addColorStop(1, '#ae3ec9'); }
  g.fillStyle = gr; g.beginPath(); g.roundRect(-100, -100, 200, 200, 54); g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 16; g.beginPath(); g.roundRect(-62, -62, 124, 124, 36); g.stroke(); g.beginPath(); g.arc(0, 0, 30, 0, Math.PI * 2); g.stroke(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(40, -40, 9, 0, Math.PI * 2); g.fill(); g.restore(); };
const coin = (x, y, r = 34) => { circle(x, y, r, '#f59f00'); circle(x, y, r * 0.78, '#ffd43b'); T('€', x, y + 2, r * 1.0, '#e67700'); };
const book = (s = 1) => { const g = c(); g.save(); g.scale(s, s); card(-120 + 10, -160 + 12, 240, 320, 'rgba(0,0,0,0.35)', 14); D.grad(-120, -160, 240, 320, '#1b4332', '#081c15', 14); card(-120, -160, 26, 320, '#0b2b20', 8);
  T('FROM', 14, -80, 40, '#ffffff', { spacing: 6 }); T('ZERO', 14, -30, 58, GREEN, { glow: GREEN, blur: 16, spacing: 4 }); card(-50, 20, 128, 4, 'rgba(255,255,255,0.4)', 2); T('the guide', 14, 60, 26, '#adb5bd'); T('Day 1 → ∞', 14, 120, 22, '#69db7c'); g.restore(); };
const clapper = (s = 1, open = 0) => { const g = c(); g.save(); g.scale(s, s); card(-80, -30, 160, 110, '#212529', 10); g.save(); g.translate(-80, -30); g.rotate(-0.45 * open); card(0, -30, 160, 30, '#f8f9fa', 6); for (let i = 0; i < 4; i++) { g.fillStyle = '#212529'; g.beginPath(); g.moveTo(10 + i * 40, -30); g.lineTo(30 + i * 40, -30); g.lineTo(20 + i * 40, 0); g.lineTo(0 + i * 40, 0); g.fill(); } g.restore(); T('APP + VIDEO', 0, 26, 20, '#ffffff', { spacing: 2 }); g.restore(); };
const appPhone = (s = 1) => { const g = c(); g.save(); g.scale(s, s); card(-70, -130, 140, 260, '#111114', 24); card(-60, -118, 120, 236, '#f1f3f5', 16); card(-48, -104, 96, 40, '#4dabf7', 10); for (let i = 0; i < 3; i++) card(-48, -50 + i * 46, 96, 34, '#dee2e6', 8); circle(0, 100, 10, '#adb5bd'); g.restore(); };
const jar = (fill) => { const g = c(); g.save(); g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 8; g.beginPath(); g.moveTo(-110, -120); g.lineTo(-110, 110); g.quadraticCurveTo(-110, 140, -80, 140); g.lineTo(80, 140); g.quadraticCurveTo(110, 140, 110, 110); g.lineTo(110, -120); g.stroke(); card(-124, -140, 248, 22, 'rgba(255,255,255,0.8)', 8);
  if (fill > 0) card(-100, 130 - 240 * fill, 200, 240 * fill, 'rgba(81,207,102,0.6)', 10); T('€0', 0, 20, 70, fill > 0 ? '#ffffff' : '#868e96'); g.restore(); };
const arrow = (x, y, up, k, col) => { if (k <= 0) return; alpha(k, () => { const g = c(); g.save(); g.translate(x, y); if (!up) g.rotate(Math.PI); g.fillStyle = col; g.beginPath(); g.moveTo(0, -60); g.lineTo(46, -6); g.lineTo(18, -6); g.lineTo(18, 50); g.lineTo(-18, 50); g.lineTo(-18, -6); g.lineTo(-46, -6); g.closePath(); g.fill(); g.restore(); }); };
// a YouTube-style comment row on the phone
const NICE = [['Hope ur account grows alot'], ['Come on you got This'], ['I followed'], ['Hahahah. What the hell']];
const MEAN = [['AI is not the way to go, the AI', 'bubble is gonna pop'], ["Maybe don't use AI for animation?"], ['You have to make story videos', 'to get more views']];
const row = (y, txt, col, i) => { circle(44, y + 8, 22, ['#e8590c', '#1c7ed6', '#2f9e44', '#9c36b5', '#f08c00'][i % 5]); txt.forEach((s2, j) => T(s2, 80, y + j * 28, 21, '#f1f3f5', { align: 'left', weight: 700 })); if (col) T('♥', 372, y + 8, 26, col); };
const comments = (t) => { D.grad(0, 0, 400, 720, '#0f0f10', '#0f0f10'); T('Comments', 30, 50, 30, '#ffffff', { align: 'left' }); T(String(Math.min(14, Math.floor(t * 6))), 370, 50, 26, '#adb5bd', { align: 'right' }); card(0, 84, 400, 2, '#2b2b2e', 0);
  const all = [NICE[0], MEAN[0], NICE[1], MEAN[1], NICE[2], MEAN[2], NICE[3]]; const off = t * 110; let y = 420 - off; all.forEach((txt, i) => { if (y > 100 && y < 700) row(y, txt, null, i); y += 50 + txt.length * 28; }); };
const commentList = (items, col, k) => () => { D.grad(0, 0, 400, 720, '#0f0f10', '#0f0f10'); T('Comments', 30, 50, 30, '#ffffff', { align: 'left' }); card(0, 84, 400, 2, '#2b2b2e', 0); let y = 140;
  items.forEach((txt, i) => { alpha(Math.max(0, Math.min(1, (k - i * 0.4) / 0.2)), () => row(y, txt, col, i)); y += 60 + txt.length * 28; }); };

// ---- the shots, one per line ---------------------------------------------------------------------
const old = [
  // 0 Day 3. — straight on Kai's face, DAY 3 slams in from frame 0
  (t) => { cam(t, 540, 860, 2.6, () => standing(t, 'stand', 'determined')); at(540, 470, slam(t, 0), () => T('DAY 3', 0, 0, 190, GREEN, { glow: GREEN, blur: 40, spacing: 10 })); },
  // 1 Still one follower.
  (t) => { cam(t, 600, 880, 2.1, () => standing(t, 'stand', 'neutral')); at(540, 470, slam(t, 2.2) * 0.9, () => bigNum('FOLLOWERS', '1', 0, 0, '#4dabf7')); },
  // 2 Still minus twenty-two euros.
  (t) => { cam(t, 480, 880, 2.3, () => standing(t, 'stand', 'worried', { set: { lamp: 0.6 } })); at(540, 470, slam(t, 0.7) * 0.9, () => bigNum('MONEY MADE', '−€22', 0, 0, '#ff6b6b')); },
  // 3 But Day 2 got a ton of comments on YouTube.
  (t, d) => { cam(t, lerp(620, 760, sm(t / d)), 960, lerp(1.3, 1.6, sm(t / d)), () => { set(t); sitAt('kai', 380, t, { expr: t > 0.8 ? 'shock' : 'smile', typing: false, handR: [560, FL - 140 * S - 30] }); K.phone(860, 820, 0.62, 1, () => comments(t)); }); },
  // 4 So YouTube gets our full attention.
  (t) => { cam(t, 560, 1000, 1.5, () => standing(t, 'point', 'smile')); at(540, 470, pop(t, 0.1), () => { playIcon(1.4); }); arrow(820, 470, true, sm(prog(t, 0.5, 0.8)), GREEN); },
  // 5 Instagram? Not so much.
  (t) => { const k = sm(prog(t, 0.8, 1.3)); cam(t, 560, 1000, 1.5, () => standing(t, 'shrug', 'neutral'));
    at(540, 470 + k * 60, pop(t, 0.05), () => { const g = c(); g.rotate(-0.25 * k); g.globalAlpha = 1 - 0.55 * k; camIcon(1.2, k > 0.5 ? 1 : 0); }); arrow(800, 480, false, k, '#ff6b6b'); },
  // 6 And now we have an actual plan.
  (t, d) => { cam(t, 540, lerp(900, 860, sm(t / d)), lerp(2.0, 2.4, sm(t / d)), () => standing(t, 'crossed', 'smug'));
    at(540, 470, slam(t, 2.2), () => { const g = c(); g.rotate(-0.08); g.strokeStyle = GREEN; g.lineWidth = 10; g.strokeRect(-260, -80, 520, 160); T('THE PLAN', 0, 4, 96, GREEN, { glow: GREEN, blur: 20, spacing: 8 }); }); },
  // 7 Three ways to make money.
  (t) => { cam(t, 560, 1000, 1.45, () => standing(t, 'power', 'determined')); at(540, 470, slam(t, 1.15), () => T('3', 0, 0, 340, '#ffd43b', { glow: '#ffd43b', blur: 40 }));
    [[250, 0.5], [830, 0.7], [380, 0.9], [700, 1.1]].forEach(([x, a], i) => { if (t > a) coin(x, 300 + ((t - a) * 900) % 1400 - 100 + i * 20, 38); }); },
  // 8 One: YouTube ad revenue.
  (t) => { cam(t, 380, 1060, 1.25, () => { set(t, { lamp: 0.7 }); sitAt('kai', 380, t, { expr: 'smile', typing: false }); });
    panel(540, 600, 820, 560, pop(t, 0.05), () => { T('1', -330, -200, 80, GREEN, { glow: GREEN, blur: 16 }); T('AD REVENUE', 40, -200, 44, '#ffffff', { spacing: 6 }); at(0, 20, 1, () => playIcon(1.1));
      for (let i = 0; i < 5; i++) { const a = 0.4 + i * 0.22; if (t > a) { const y = Math.min(200, -120 + (t - a) * 1000); coin(-200 + i * 100, y, 30); } } }); },
  // 9 Two: a digital product,
  (t) => { cam(t, 380, 1060, 1.25, () => { set(t, { lamp: 0.7 }); sitAt('kai', 380, t, { expr: 'determined', typing: true }); });
    panel(540, 600, 820, 560, pop(t, 0.05), () => { T('2', -330, -200, 80, GREEN, { glow: GREEN, blur: 16 }); T('DIGITAL PRODUCT', 40, -200, 44, '#ffffff', { spacing: 5 }); at(0, 50, pop(t, 0.3) * 0.95, () => book(1)); }); },
  // 10 sharing everything we learn along the way.
  (t, d) => { cam(t, 380, 1060, 1.25, () => { set(t, { lamp: 0.7 }); sitAt('kai', 380, t, { expr: 'smile', typing: true }); });
    panel(540, 600, 820, 560, 1, () => { at(-190, 40, 0.8, () => book(1)); ['Day 1  flopped', 'Day 2  first client', 'Day 3  the plan'].forEach((s2, i) => { const a = 0.3 + i * (d - 0.8) / 3; if (t < a) return; alpha(sm(prog(t, a, a + 0.2)), () => {
      card(-20, -150 + i * 110, 360, 84, '#1f232c', 16); T('✓', 20, -108 + i * 110, 40, GREEN); T(s2, 60, -108 + i * 110, 28, '#f1f3f5', { align: 'left', weight: 800 }); }); }); }); },
  // 11 Three: apps and videos for clients, on commission.
  (t) => { cam(t, 380, 1060, 1.25, () => { set(t, { lamp: 0.7 }); sitAt('kai', 380, t, { expr: 'smug', typing: false }); });
    panel(540, 600, 820, 560, pop(t, 0.05), () => { T('3', -330, -200, 80, GREEN, { glow: GREEN, blur: 16 }); T('CLIENT WORK', 40, -200, 44, '#ffffff', { spacing: 6 }); at(-170, 30, pop(t, 0.4), () => appPhone(1)); at(170, 30, pop(t, 1.0), () => clapper(1.2, Math.max(0, Math.sin(t * 6)) * 0.6));
      if (t > 1.8) at(0, 200, pop(t, 1.8), () => { card(-150, -30, 300, 60, 'rgba(255,212,59,0.15)', 30); T('€2,000 PENDING', 0, 2, 26, '#ffd43b', { spacing: 2 }); }); }); },
  // 12 Three streams.
  (t) => { cam(t, 380, 1060, 1.25, () => { set(t, { lamp: 0.6 }); sitAt('kai', 380, t, { expr: 'smile', typing: false }); });
    panel(540, 600, 820, 560, 1, () => { const xs = [-260, 0, 260]; xs.forEach((x, i) => at(x, -170, pop(t, 0.05 + i * 0.15) * 0.5, () => [() => playIcon(1), () => book(0.6), () => appPhone(0.9)][i]()));
      xs.forEach((x, i) => { const k = sm(prog(t, 0.5 + i * 0.1, 0.9 + i * 0.1)); if (k > 0) line([[x, -80], [lerp(x, 0, k), lerp(-80, 60, k)]], 'rgba(81,207,102,0.8)', 10); }); at(0, 150, pop(t, 0.7) * 0.6, () => jar(0)); }); },
  // 13 Zero of them paying yet.
  (t) => { cam(t, 520, 880, 2.2, () => standing(t, 'slump', 'sad', { set: { lamp: 0.5 } })); at(540, 470, slam(t, 0.15) * 0.85, () => bigNum('PAYING', '0 / 3', 0, 0, '#ff6b6b')); },
  // 14 Let's fix that. See you on Day 4.
  (t, d) => { cam(t, lerp(560, 640, sm(t / d)), 1100, lerp(1.1, 1.3, sm(t / d)), () => { set(t, { screen: () => D1.kit.terminal(t, Math.floor(prog(t, 0.1, 1.4) * 8)) }); sitAt('kai', 380, t, { expr: 'determined', typing: true }); });
    if (t > 1.9) at(540, 420, slam(t, 1.9), () => T('DAY 4 →', 0, 0, 120, GREEN, { glow: GREEN, blur: 40, spacing: 8 })); },
];

const check = (x, y, k) => { if (k <= 0) return; at(x, y, k, () => { circle(0, 0, 34, GREEN); line([[-15, 0], [-4, 12], [16, -12]], '#0b0d16', 9); }); };
const fresh = {
  // if Claude Code can actually make you rich: typing, coins float up past the screen
  rich: (t, d) => { cam(t, lerp(620, 700, sm(t / d)), 1060, 1.5, () => { set(t, { screen: () => D1.kit.terminal(t, Math.floor(prog(t, 0.1, 1.6) * 6)) }); sitAt('kai', 380, t, { expr: 'determined', typing: true }); });
    [[300, 0.4], [760, 0.7], [520, 1.0], [860, 1.3]].forEach(([x, a0]) => { if (t > a0) alpha(1 - prog(t, a0 + 1.2, a0 + 1.6), () => coin(x, 760 - (t - a0) * 260, 40)); }); at(540, 420, slam(t, 1.9) * 0.8, () => T('RICH?', 0, 0, 130, '#ffd43b', { glow: '#ffd43b', blur: 30, spacing: 8 })); },
  // But here's the thing
  thing: (t) => cam(t, 600, 860, 2.4, () => standing(t, 'point', 'smug')),
  // the nice comments
  nice: (t) => { cam(t, 700, 960, 1.5, () => { set(t); sitAt('kai', 380, t, { expr: 'happy', typing: false, handR: [560, FL - 140 * S - 30] }); K.phone(820, 800, 0.78, 1, commentList(NICE, '#ff6b6b', t)); }); },
  // the not-so-nice ones
  mean: (t) => { cam(t, 700, 960, 1.5, () => { set(t, { lamp: 0.6 }); sitAt('kai', 380, t, { expr: 'worried', typing: false, handR: [560, FL - 140 * S - 30] }); K.phone(820, 800, 0.78, 1, commentList(MEAN, null, t)); }); },
  // no virality yet: both bars far under the VIRAL line
  bars: (t) => { cam(t, 540, 880, 1.4, () => standing(t, 'shrug', 'neutral', { set: { lamp: 0.6 } }));
    panel(540, 580, 700, 500, pop(t, 0.05), () => { const k = sm(prog(t, 0.2, 1.0)); const base = 180; const g = c(); g.save(); g.setLineDash([18, 14]); g.strokeStyle = '#ffd43b'; g.lineWidth = 5; g.beginPath(); g.moveTo(-290, -150); g.lineTo(290, -150); g.stroke(); g.restore(); T('VIRAL', 0, -190, 34, '#ffd43b', { spacing: 8 });
      card(-200, base - 60 * k, 140, 60 * k, '#e8590c', 14); card(60, base - 120 * k, 140, 120 * k, '#ff3b30', 14); at(-130, base + 50, 0.32, () => camIcon(1)); at(130, base + 50, 0.32, () => playIcon(1)); }); },
  // like the app from yesterday
  app: (t) => { cam(t, 520, 880, 2.1, () => standing(t, 'crossed', 'smug')); at(540, 470, slam(t, 0.2) * 0.9, () => bigNum('FIRST CLIENT', '€2,000', 0, 0, '#ffd43b')); },
};
const shots = [old[0], fresh.rich, old[1], old[2], old[3], fresh.nice, fresh.mean, fresh.bars, old[6], old[7], old[8], old[9], old[10], old[11], old[12], old[13], old[14]];

// the DAY 3 tag in the corner, drawn in screen space after the first shot
const tag = () => { card(64, 236, 170, 58, 'rgba(10,12,18,0.85)', 29); c().strokeStyle = GREEN; c().lineWidth = 3; c().beginPath(); c().roundRect(64, 236, 170, 58, 29); c().stroke(); T('DAY 3', 149, 266, 30, GREEN, { glow: GREEN, blur: 10, spacing: 4 }); };

// sound for shorts/daily/mix.js: [name, line index, offset, multiplier (<= 1), max length]. Single clean hits only.
const music = [['curious', 0], ['drive', 18.9]];
const sfx = [['blip', 0, 0.02, 0.8], ['blip', 1, 1.9], ['blip', 2, 2.2], ['error', 3, 1.5, 0.33], ['notif', 4, 1.4], ['blip', 5, 0.2], ['error', 6, 1.0, 0.25], ['blip', 8, 2.2], ['blip', 9, 1.15],
  ['cash', 10, 0.5, 0.6], ['paper', 11, 0.3], ['blip', 13, 0.4], ['blip', 13, 1.0], ['blip', 14, 0.7], ['error', 15, 0.2, 0.33], ['typing', 16, 0.1, 0.5, 1.2], ['blip', 16, 1.9, 0.8]];
const TALK = new Set([0, 2, 3, 7, 8, 15]); // Kai faces us and says the line
const ER = 40; let ENV = null;
if (fs.existsSync(VOICE)) { const r = require('child_process').spawnSync('ffmpeg', ['-loglevel', 'error', '-i', VOICE, '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], { maxBuffer: 1 << 28 }); const pcm = new Float32Array(r.stdout.buffer, r.stdout.byteOffset, r.stdout.byteLength / 4);
  const win = 16000 / ER; const n = Math.floor(pcm.length / win); ENV = new Float32Array(n); for (let i = 0; i < n; i++) { let q = 0; for (let j = 0; j < win; j++) { const v = pcm[i * win + j]; q += v * v; } ENV[i] = Math.sqrt(q / win); }
  const hi = Array.from(ENV).sort((a, b) => a - b)[Math.floor(n * 0.95)] || 1; for (let i = 0; i < n; i++) ENV[i] = Math.min(1, Math.max(0, (ENV[i] / hi - 0.08) / 0.92)); }
const envAt = (time) => { if (!ENV) return 0; const x = time * ER; const i = Math.floor(x); const a = ENV[i] ?? 0; const b = ENV[i + 1] ?? 0; return (a + (b - a) * (x - i)) ** 0.8; };
const capWords = words ? lines.flatMap((l) => l.words) : null;
void RED; void HEAD; void line;

module.exports = { cut: DUR, duration: DUR, lines, words: capWords, voice: VOICE, music, sfx, draw: (time) => {
  let i = lines.findIndex((l) => time < l.end); if (i < 0) i = lines.length - 1; const l = lines[i]; const lt = time - l.start; K.setTime(lt);
  DET.blink = blinkAt(time); DET.mouth = TALK.has(i) ? (ENV ? envAt(time) : mouthAt(l.text, l.end - l.start, lt)) : null;
  c().fillStyle = '#000000'; c().fillRect(0, 0, 1080, 1920); shots[i](lt, l.end - l.start);
  D.finish(time, { vignette: 0.5 }); L.watermark(); if (i > 0) tag(); T('made with Claude Code', 1036, 1872, 20, 'rgba(255,255,255,0.5)', { align: 'right' });
  if (i > 0 && lt < 0.1) L.shade('#ffffff', 0.3 * (1 - lt / 0.1)); L.shade('#000000', prog(time, DUR - 0.4, DUR));
} };
