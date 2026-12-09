// DAY 2: the Day 1 results (it flopped), the first client app (2,000 EUR), next steps, and the numbers.
// Vertical 1080x1920, same set and rig as Day 1. No burned-in captions: shorts/daily/srt.js writes the .srt.
// Timing is estimated (~2.7 words a second) until the voice exists; then audio/day-002-words.json takes over.
const K = require('../../engine/kit'); const M = require('../../engine/motion'); const D = require('../detail'); const L = require('../lib');
const { GREEN, RED, lerp, prog, pop, at, alpha, card, line, circle, T } = K;
const D1 = require('./day-001.js'); const { FL, S, DET, set, sitAt, standFront, laptop, bigNum, dayOne, blinkAt, mouthAt } = D1.kit;
const fs = require('fs'); const path = require('path'); const c = () => K.ctx(); const sm = M.smooth;

// ---- the script ('' = a beat with no words: the drumroll) ----------------------------------------
const SCRIPT = [
  ['Day 2 of finding out if Claude Code can actually make you rich.', 4.0],
  ['Yesterday we posted our very first video, and…', 3.0],
  ['', 1.8],
  ['…it flopped.', 1.6],
  ['A hundred and eleven views. Seven seconds of watch time. One follow.', 4.8],
  ["Now, I'm not worried. I knew this was gonna take some time.", 4.0],
  ['But… what the hell?!', 2.2],
  ['Anyway. Today, a company we already work with asked us to build them an app.', 5.2],
  ['We sent them our price. Two thousand euros.', 3.4],
  ['And… they accepted.', 2.4],
  ['Not a bad start.', 1.8],
  ['Next steps: more outreach, and figuring out how to make these videos actually go viral.', 5.6],
  ['So, the numbers.', 1.6],
  ['Followers: one. Money made: zero, because the payment still has to come through.', 5.2],
  ['Oh, and by the way… Claude Code already cost me twenty-two euros.', 4.4],
  ['Ouch. See you on Day 3.', 2.6],
];
const VOICE = path.join(__dirname, 'audio', 'day-002-voice.mp3'); const WORDS_F = path.join(__dirname, 'audio', 'day-002-words.json');
const words = fs.existsSync(WORDS_F) ? JSON.parse(fs.readFileSync(WORDS_F, 'utf8')) : null;
let lines; let DUR;
if (words) { // real timing: each shot starts just before its first word; the drumroll beat sits in the pause the mixer opens in the voice
  let w = 0; lines = SCRIPT.map(([text, d]) => { if (!text) return { text, beat: d }; const n = text.split(/\s+/).length; const ws = words.slice(w, w + n); w += n; return { text, words: ws, first: ws[0][1], last: ws[ws.length - 1][2] }; });
  let shift = 0; lines.forEach((l, i) => { if (!l.text) { const p = lines[i - 1]; l.first = (p.last + 0.05) + shift; shift += l.beat; l.last = l.first + l.beat - 0.15; l.start = l.first; return; } l.first += shift; l.last += shift; l.start = i ? l.first - 0.15 : 0; if (l.words) l.words = l.words.map(([x, a, b]) => [x, a + shift, b + shift]); });
  lines.forEach((l, i) => { l.end = i + 1 < lines.length ? lines[i + 1].start : l.last + 0.9; }); DUR = lines[lines.length - 1].end + 0.2;
} else { let t0 = 0; lines = SCRIPT.map(([text, d]) => { const l = { text, start: t0, end: t0 + d }; t0 += d; return l; }); DUR = t0 + 0.6; }

// ---- props -------------------------------------------------------------------------------------
// the Day 1 reel on a phone, then its insights
function reelPhone(x, y, s, k, mode, t) { K.phone(x, y, s, k, () => { D.grad(0, 0, 400, 720, '#0e1118', '#05070b');
  if (mode === 'post') { D.grad(70, 70, 260, 460, '#252c48', '#141828', 12); T('DAY 1', 200, 160, 44, '#ffffff', { glow: GREEN, blur: 14 }); K.who('kai', { x: 200, y: 500, s: 0.5, pose: 'wave', expr: 'happy', still: true });
    const up = Math.min(1, t / 1.6); card(70, 580, 260, 18, '#2b2f3a', 9); card(70, 580, 260 * up, 18, '#4dabf7', 9); T(up < 1 ? 'POSTING…' : 'POSTED ✓', 200, 640, 26, up < 1 ? '#adb5bd' : GREEN, { spacing: 3 }); }
  else if (mode === 'loading') { T('Reel insights', 200, 60, 28, '#ffffff'); const g = K.ctx(); g.save(); g.strokeStyle = '#4dabf7'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.arc(200, 360, 60, t * 9, t * 9 + 4.2); g.stroke(); g.restore(); T('loading results…', 200, 470, 24, '#adb5bd'); }
  else { T('Reel insights', 200, 60, 28, '#ffffff'); [['VIEWS', '111'], ['WATCH TIME', '7s'], ['FOLLOWS', '1'], ['LIKES', '3']].forEach(([a, b], i) => { const x = 30 + (i % 2) * 175; const yy = 120 + Math.floor(i / 2) * 170; D.grad(x, yy, 165, 150, '#1f232c', '#171a21', 14); T(a, x + 82, yy + 40, 18, '#adb5bd', { spacing: 2 }); T(b, x + 82, yy + 95, 56, '#ffffff'); });
    K.ctx().strokeStyle = '#4dabf7'; K.ctx().lineWidth = 5; K.ctx().beginPath(); for (let i = 0; i <= 30; i++) { const xx = 40 + i * 11; const yy = 610 - (i < 6 ? i * 14 : 70 - (i - 6) * 2.6) ; i ? K.ctx().lineTo(xx, yy) : K.ctx().moveTo(xx, yy); } K.ctx().stroke(); } }); }
// a stat card that pops in
const stat = (label, value, x, y, color, k) => { if (k <= 0) return; at(x, y, k, () => bigNum(label, value, 0, 0, color)); };
// an email on the laptop screen
const emailScreen = (t) => { D.grad(0, 0, 640, 400, '#f8f9fa', '#e9ecef'); card(0, 0, 640, 44, '#1c7ed6', 0); T('Inbox', 30, 22, 22, '#ffffff', { align: 'left' }); const k = prog(t, 1.4, 1.8);
  alpha(k, () => { card(24, 64 - (1 - k) * 20, 592, 150, '#ffffff', 12); circle(70, 110, 26, '#9c36b5'); T('C', 70, 112, 26, '#ffffff'); T('Client (existing)', 112, 98, 24, '#212529', { align: 'left' }); T('Can you build an app for us?', 112, 136, 22, '#495057', { align: 'left', weight: 700 }); card(560, 84, 14, 14, RED, 7); }); };
const invoiceScreen = (t, stamp) => { D.grad(0, 0, 640, 400, '#ffffff', '#f1f3f5'); T('INVOICE', 40, 50, 30, '#212529', { align: 'left', spacing: 4 }); T('#0001', 600, 50, 22, '#868e96', { align: 'right' });
  card(40, 90, 560, 2, '#dee2e6', 0); T('App development', 40, 140, 24, '#495057', { align: 'left', weight: 700 }); T('€2,000', 600, 140, 30, '#212529', { align: 'right' }); card(40, 180, 560, 2, '#dee2e6', 0); T('TOTAL', 40, 225, 24, '#868e96', { align: 'left' }); T('€2,000', 600, 225, 44, '#2f9e44', { align: 'right' });
  if (stamp > 0) at(330, 320, 1 + (1 - stamp) * 1.2, () => { const g = c(); g.save(); g.rotate(-0.15); g.globalAlpha = stamp; g.strokeStyle = '#2f9e44'; g.lineWidth = 8; g.strokeRect(-170, -42, 340, 84); T('ACCEPTED ✓', 0, 2, 46, '#2f9e44', { spacing: 4 }); g.restore(); }); };
// a notebook page with the next steps, ticked off as they are said
function notebook(t, ticks) { D.shadow(0, 300, 300, 0.4); at(0, 0, 1, () => { D.grad(-300, -260, 600, 540, '#fff9db', '#f3e9b5', 14); for (let i = 0; i < 9; i++) card(-280, -160 + i * 52, 560, 2, 'rgba(28,126,214,0.25)', 0); card(-230, -260, 3, 540, 'rgba(224,49,49,0.4)', 0);
  T('NEXT STEPS', 0, -205, 40, '#212529', { spacing: 5 }); [['More outreach', ticks[0]], ['Go viral (how??)', ticks[1]]].forEach(([s2, at0], i) => { const y = -110 + i * 104; const g = c(); g.strokeStyle = '#495057'; g.lineWidth = 4; g.strokeRect(-200, y - 22, 44, 44);
    const k = sm(prog(t, at0, at0 + 0.3)); if (k > 0) line([[-192, y], [-180 + 6 * k, y + 12 * k], [-180 + 30 * k, y - 22 * k]], '#2f9e44', 7); T(s2, -130, y, 36, '#343a40', { align: 'left', weight: 800 }); }); }); }
// pixel sunglasses that drop onto Kai's face
function shades(x, y, k, px = 9) { if (k <= 0) return; const rows = ['XXXXXXX.XXXXXXX', 'XXWWXXXXXWWXXXX', 'XXXXXXX.XXXXXXX', '.XXXXX...XXXXX.']; const yy = y - (1 - k) * 420; const g = c(); g.save();
  rows.forEach((r, i) => [...r].forEach((ch, j) => { if (ch === '.') return; g.fillStyle = ch === 'W' ? '#ffffff' : '#0b0b0e'; g.fillRect(x - rows[0].length * px / 2 + j * px, yy + i * px, px + 0.5, px + 0.5); })); g.restore(); }
// Kai drumming on the desk (both hands fast)
const drum = (t) => { const a = Math.max(0, Math.sin(t * 34)) * 22; const b = Math.max(0, Math.sin(t * 34 + Math.PI)) * 22; return { handL: [530, FL - 140 * S - 10 - a], handR: [565, FL - 140 * S - 10 - b] }; };
// the head of Kai standing at x (front pose 'stand', scale S): for the shades
const headAt = (x) => [x, FL - 562];

// ---- the shots, one per line ---------------------------------------------------------------------
const shots = [
  (t) => { K.bg('#0b0d16', '#000000', 540, 960, 1300); dayOne(t, 'DAY 2'); },
  (t, d) => L.camera({ x: 560, y: 1080, z: lerp(1.1, 1.2, t / d), t }, () => { set(t); sitAt('kai', 380, t, { expr: 'smile', typing: false, handR: [560, FL - 140 * S - 30] }); reelPhone(870, 760, 0.6, prog(t, 0, 0.35), 'post', t); }),
  (t, d) => L.camera({ x: 600, y: 1060, z: lerp(1.25, 1.45, t / d), t: t + 1 }, () => { set(t); const h = drum(t); sitAt('kai', 380, t, { expr: 'shock', typing: false, ...h }); reelPhone(870, 760, 0.6, 1, 'loading', t); }),
  (t, d) => L.camera({ x: 640, y: 900, z: lerp(1.5, 1.4, t / d), t }, () => { set(t, { lamp: 0.5 }); sitAt('kai', 380, t, { expr: 'sad', typing: false, lean: 22, tilt: 24 }); reelPhone(870, 760, 0.6, 1, 'insights', t); }),
  (t) => { L.camera({ x: 560, y: 1080, z: 1.1, t }, () => { set(t, { lamp: 0.6 }); sitAt('kai', 380, t, { expr: 'sad', typing: false, lean: 18, tilt: 16 }); });
    stat('VIEWS', '111', 300, 430, '#4dabf7', pop(t, 0.15)); stat('WATCH TIME', '7s', 780, 430, '#ffd43b', pop(t, 2.3)); stat('FOLLOWS', '1', 540, 720, GREEN, pop(t, 4.3)); },
  (t, d) => L.camera({ x: 560, y: 1040, z: lerp(1.25, 1.35, t / d), t }, () => { set(t); standFront('kai', 520, t, t < 1.6 ? 'shrug' : 'stand', 'smile', { look: 0 }); }),
  (t) => { const sh = t < 0.8 ? 0 : Math.sin(t * 60) * 7 * Math.exp(-(t - 0.8) * 3); L.camera({ x: 540 + sh, y: 840, z: lerp(2.4, 2.9, sm(prog(t, 0.7, 1.0))), t }, () => { set(t); standFront('kai', 520, t, 'stand', t < 0.8 ? 'worried' : 'shock', { look: 0 }); }); },
  (t, d) => L.camera({ x: lerp(560, 700, sm(t / d)), y: lerp(1080, 1000, sm(t / d)), z: lerp(1.1, 1.55, sm(t / d)), t }, () => { set(t, { screen: () => emailScreen(t) }); sitAt('kai', 380, t, { expr: t > 1.8 ? 'shock' : 'determined', typing: t < 1.4 }); }),
  (t, d) => L.camera({ x: 700, y: 1000, z: 1.55, t }, () => { set(t, { screen: () => invoiceScreen(t, 0) }); sitAt('kai', 380, t, { expr: 'determined' }); }),
  (t) => { const yes = t > 0.9; const st = sm(prog(t, 0.75, 1.0)); L.camera({ x: lerp(700, 600, sm(prog(t, 1.0, 1.6))), y: 1040, z: lerp(1.55, 1.2, sm(prog(t, 1.0, 1.6))), t }, () => { set(t, { screen: () => invoiceScreen(t, st) });
    const seated = () => sitAt('kai', 380, t, { expr: 'worried', typing: false }); const cheer = () => M.celebrate('kai', 470, FL, S, t, 1.3, { expr: 'happy', height: 90 });
    if (t < 1.2) seated(); else M.transition(t, 1.2, 0.3, seated, cheer); }); void yes; },
  (t) => L.camera({ x: 540, y: 860, z: 2.2, t }, () => { set(t); standFront('kai', 520, t, 'crossed', 'smug', { look: 0 }); const [hx, hy] = headAt(520); shades(hx, hy - 18, sm(prog(t, 0.2, 0.7)), 9); }),
  (t) => { L.camera({ x: 560, y: 1080, z: 1.1, t }, () => { set(t); sitAt('kai', 380, t, { expr: 'determined' }); }); at(290, 520, 0.72, () => notebook(t, [1.1, 4.3])); },
  (t) => L.camera({ x: 560, y: 1080, z: 1.15, t }, () => { set(t); standFront('kai', 520, t, 'point', 'smile', { look: 0 }); }),
  (t) => { L.camera({ x: 560, y: 1080, z: 1.1, t }, () => { set(t); standFront('kai', 520, t, 'shrug', 'neutral', { look: 0 }); });
    stat('FOLLOWERS', '1', 300, 420, '#4dabf7', pop(t, 0.2)); stat('MONEY MADE', '€0', 780, 420, GREEN, pop(t, 1.7));
    if (t > 3.3) at(780, 590, pop(t, 3.3), () => { card(-150, -30, 300, 60, 'rgba(255,212,59,0.15)', 30); T('€2,000 PENDING', 0, 2, 26, '#ffd43b', { spacing: 2 }); }); },
  (t) => { const k = sm(prog(t, 3.2, 3.8)); L.camera({ x: 560, y: 1080, z: 1.1, t }, () => { set(t); standFront('kai', 520, t, 'stand', t > 3.2 ? 'worried' : 'neutral', { look: 0 }); });
    stat('MONEY MADE', k > 0 ? '−€' + Math.round(22 * k) : '€0', 540, 420, k > 0 ? '#ff6b6b' : GREEN, 1);
    if (t > 1.5) at(540, 640, pop(t, 1.5), () => { D.grad(-210, -46, 420, 92, 'rgba(217,119,87,0.2)', 'rgba(217,119,87,0.1)', 46); T('CLAUDE CODE  −€22', 0, 2, 32, '#ec9a7c', { spacing: 2 }); }); },
  (t, d) => { L.camera({ x: lerp(560, 640, sm(t / d)), y: 1100, z: lerp(1.1, 1.3, sm(t / d)), t }, () => { set(t, { screen: () => D1.kit.terminal(t, Math.floor(prog(t, 0.6, 2.4) * 8)) }); sitAt('kai', 380, t, { expr: t < 0.8 ? 'worried' : 'determined', typing: t > 0.8 }); });
    if (t > 1.6) at(540, 400, pop(t, 1.6), () => T('DAY 3 →', 0, 0, 120, GREEN, { glow: GREEN, blur: 40, spacing: 8 })); },
];

// sound for shorts/daily/mix.js: [name, line index, offset, multiplier (<= 1), max length]
const music = [['curious', 0], ['drive', 13.0]];
const sfx = [['blip', 0, 0.55, 0.6], ['blip', 0, 1.0, 0.6], ['blip', 0, 1.45, 0.6], ['blip', 0, 2.05, 0.8], ['drumroll', 2, 0], ['blip', 4, 0.15], ['blip', 4, 2.3], ['blip', 4, 4.3],
  ['notif', 7, 1.4], ['typing', 8, 0.2, 0.5, 1.2], ['cash', 9, 0.75], ['blip', 13, 0.2], ['blip', 13, 1.7], ['error', 14, 3.2, 0.33], ['typing', 15, 0.9, 0.5, 1.6]];
const TALK = new Set([5, 6, 10, 12]); // Kai faces us and says the line
const ER = 40; let ENV = null;
if (fs.existsSync(VOICE)) { const r = require('child_process').spawnSync('ffmpeg', ['-loglevel', 'error', '-i', VOICE, '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], { maxBuffer: 1 << 28 }); const pcm = new Float32Array(r.stdout.buffer, r.stdout.byteOffset, r.stdout.byteLength / 4);
  const win = 16000 / ER; const n = Math.floor(pcm.length / win); ENV = new Float32Array(n); for (let i = 0; i < n; i++) { let q = 0; for (let j = 0; j < win; j++) { const v = pcm[i * win + j]; q += v * v; } ENV[i] = Math.sqrt(q / win); }
  const hi = Array.from(ENV).sort((a, b) => a - b)[Math.floor(n * 0.95)] || 1; for (let i = 0; i < n; i++) ENV[i] = Math.min(1, Math.max(0, (ENV[i] / hi - 0.08) / 0.92)); }
// the voice file has no drumroll pause; the mixer inserts it, so the envelope is read at the shifted time
const voiceTime = (time) => { if (!words) return time; const b = lines.find((l) => !l.text); return time < b.first ? time : (time < b.first + b.beat ? -1 : time - b.beat); };
const envAt = (time) => { const v = voiceTime(time); if (!ENV || v < 0) return 0; const x = v * ER; const i = Math.floor(x); const a = ENV[i] ?? 0; const b = ENV[i + 1] ?? 0; return (a + (b - a) * (x - i)) ** 0.8; };
const beat = lines.find((l) => !l.text); const voiceGap = words ? { at: beat.first, len: beat.beat } : null;
const capWords = words ? lines.filter((l) => l.words).flatMap((l) => l.words) : null;

module.exports = { cut: DUR, duration: DUR, lines, words: capWords, voice: VOICE, voiceGap, music, sfx, draw: (time) => {
  let i = lines.findIndex((l) => time < l.end); if (i < 0) i = lines.length - 1; const l = lines[i]; const lt = time - l.start; K.setTime(lt);
  DET.blink = blinkAt(time); DET.mouth = TALK.has(i) ? (ENV ? envAt(time) : mouthAt(l.text, l.end - l.start, lt)) : null;
  c().fillStyle = '#000000'; c().fillRect(0, 0, 1080, 1920); shots[i](lt, l.end - l.start);
  D.finish(time, { vignette: 0.5 }); L.watermark();
  if (i > 0 && lt < 0.12) L.shade('#ffffff', 0.25 * (1 - lt / 0.12)); L.shade('#000000', prog(time, DUR - 0.5, DUR));
} };
