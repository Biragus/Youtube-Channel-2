// Shared kit for the pixel "What happens if…" shorts (shadow, leg, brain, hair): camera, the posable guy, props, HUD and the
// call-to-action ending. A short is a STORY of [line, [shot, shot…]]; each line's time is split evenly between its shots.
// Silent: captions are an .srt overlay (shorts/daily/srt.js reads `lines`). Timing is estimated until a voice exists.
const { createCanvas } = require('@napi-rs/canvas');
const K = require('../../engine/kit');
const GY = require('./guy');

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)); const prog = (t, a, b) => clamp((t - a) / (b - a)); const sm = (k) => k * k * (3 - 2 * k); const lerp = (a, b, k) => a + (b - a) * k;
const pop = (t, a, d = 0.2) => { const k = prog(t, a, a + d); return k <= 0 ? 0 : k >= 1 ? 1 : sm(k) * (1 + 0.3 * Math.sin(k * Math.PI)); };
const c = () => K.ctx(); const PX = GY.PX; const S = { now: 0 };
const INK = '#170f0c';

// ---- the guy as cached sprites: fig('flex', 1, {expr, bald, bicep}) ----
const cache = new Map();
function fig(name, arg = 0, o = {}) { const a = Math.round(arg * 20) / 20; const b = Math.round((o.bicep ?? 1) * 10) / 10; const key = [name, a, b, o.expr || '', o.bald ? 1 : 0, o.sweat === false ? 0 : 1].join('|');
  if (!cache.has(key)) { GY.OPT.bicep = b; cache.set(key, GY.sprite(GY.POSES[name](a), { expr: o.expr, bald: o.bald, sweat: o.sweat, mat: name === 'pushup' })); GY.OPT.bicep = 1; } return cache.get(key); }
const sil = new Map(); // solid silhouette of a sprite (for shadows and reflections)
function silhouette(fg, col = '#0d0908') { const k = fg.canvas; if (!sil.has(k)) sil.set(k, new Map()); const m = sil.get(k); if (!m.has(col)) { const cv = createCanvas(k.width, k.height); const g = cv.getContext('2d'); g.drawImage(k, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, k.width, k.height); m.set(col, cv); } return m.get(col); }

// ---- camera: f = focus in source pixels (figure space, floor at GY.G), z = screen pixels per source pixel ----
const THEMES = { room: ['#22190f', '#2c211b', '#3a2b24', '#1e1612', '#2b201b'], night: ['#0b0d1a', '#11142a', '#191c36', '#0a0b16', '#15172a'], sun: ['#7fc8f8', '#a6dcfa', '#d7efff', '#5f8f3a', '#7ab648'], gym: ['#26292f', '#30343b', '#3b4048', '#1c1e22', '#4a3f36'], light: ['#b9c4cf', '#c9d2db', '#d6dde4', '#8d98a3', '#7a6a5c'] };
function room(f, z, shake = 0, theme = 'room') { const g = c(); const T = THEMES[theme]; const sx = shake ? Math.sin(S.now * 90) * shake : 0; const fy = 960 + (GY.G - f[1]) * z;
  const wall = g.createLinearGradient(0, 0, 0, Math.max(10, fy)); wall.addColorStop(0, T[0]); wall.addColorStop(0.6, T[1]); wall.addColorStop(1, T[2]); g.fillStyle = wall; g.fillRect(0, 0, 1080, 1920);
  if (theme !== 'sun') { g.fillStyle = T[3]; g.fillRect(0, fy - 260 * z, 1080, Math.max(4, 10 * z)); }
  g.fillStyle = T[4]; g.fillRect(0, fy, 1080, 1920); if (theme === 'sun') { g.fillStyle = T[3]; g.fillRect(0, fy, 1080, Math.max(4, 8 * z)); }
  for (let i = 0; i < 40; i++) { g.fillStyle = theme === 'night' ? 'rgba(200,210,255,0.08)' : 'rgba(255,240,220,0.06)'; g.fillRect(((i * 211) % 1080) + sx, (i * 389) % 1500, 4, 4); } return sx; }
const scr = (p, f, z, sx = 0) => [540 + (p[0] - f[0]) * z + sx, 960 + (p[1] - f[1]) * z];
function draw(fg, f, z, sx = 0, o = {}) { const g = c(); g.save(); g.imageSmoothingEnabled = false; const cv = o.col ? silhouette(fg, o.col) : fg.canvas; const w = cv.width * PX * z; const h = cv.height * PX * z; let x = 540 - f[0] * z + sx; const y = 960 - f[1] * z;
  if (o.alpha != null) g.globalAlpha = o.alpha; if (o.flip) { g.translate(x + w, y); g.scale(-1, 1); g.drawImage(cv, 0, 0, w, h); } else g.drawImage(cv, x, y, w, h); g.restore(); }
// a sprite drawn anywhere: pivot p (source px) lands on screen point at, scaled z and rotated rot
function drawAt(fg, p, at, z, rot = 0, o = {}) { const g = c(); g.save(); g.imageSmoothingEnabled = false; if (o.alpha != null) g.globalAlpha = o.alpha; g.translate(...at); g.rotate(rot); if (o.flip) g.scale(-1, 1); if (o.sy) g.scale(1, o.sy);
  const cv = o.col ? silhouette(fg, o.col) : fg.canvas; g.drawImage(cv, -p[0] * z, -p[1] * z, cv.width * PX * z, cv.height * PX * z); g.restore(); }
const PTS = ['bicep', 'head', 'hand', 'knee', 'kneeF', 'hip', 'ankle'];
// room + guy; returns the screen positions of his body points
function shot(name, arg, o, f, z, shake = 0, theme) { const fg = fig(name, arg, o); const sx = room(f, z, shake, theme); if (o.behind) o.behind(fg, sx); draw(fg, f, z, sx); const r = { fg, sx, z }; PTS.forEach((k) => { r[k] = scr(fg.pts[k], f, z, sx); }); return r; }
const pt = (name, arg, o, key) => fig(name, arg, o).pts[key];

// ---- pixel blocks, faces, text ----
const block = (x, y, w, h, col, ps) => { c().fillStyle = col; c().fillRect(Math.round(x), Math.round(y), Math.ceil(w * ps), Math.ceil(h * ps)); };
// a little block face: eyes (open 0..1, look -1..1, wink, brow), mouth 'flat' | 'O' | 'smirk' | 'grin' | 'sad'
function face(p, ps, o = {}) { const open = o.open ?? 1; const [x, y] = p; const look = o.look ?? 0; const white = o.white ?? '#ffffff'; const ink = o.ink ?? INK;
  for (const s of [-1, 1]) { const cx = x + s * 3.4 * ps; const ey = y - 2.5 * ps; const wink = o.wink && s > 0;
    if (wink) { block(cx - 2 * ps, ey + ps, 1, 1, ink, ps); block(cx - ps, ey, 2, 1, ink, ps); block(cx + ps, ey + ps, 1, 1, ink, ps); }
    else if (open > 0.15) { const h = Math.max(1, Math.round(3 * open)); block(cx - 2 * ps, ey - ps, 4, h + 2, ink, ps); block(cx - ps * 1.5, ey - ps * 0.5, 3, h + 1, white, ps); block(cx - ps * 0.5 + look * ps * 0.8, ey + ps * (h > 2 ? 0.5 : 0), 1.5, Math.min(h, 2), ink, ps); }
    else block(cx - 2 * ps, ey + ps, 4, 1, ink, ps);
    if (o.brow != null) block(cx - 2 * ps, ey - (2.2 + o.brow * s * 0.7) * ps, 4, 1, o.browCol ?? '#3a1d12', ps); }
  const m = o.mouth ?? 'flat'; const my = y + 3 * ps; if (m === 'none') return;
  if (m === 'O') { block(x - 1.5 * ps, my - ps, 3, 3, ink, ps); block(x - 0.5 * ps, my, 1, 1, '#7a2416', ps); }
  else if (m === 'smirk') { block(x - 2 * ps, my, 3, 1, ink, ps); block(x + ps, my - ps, 1, 1, ink, ps); }
  else if (m === 'grin') { block(x - 2.5 * ps, my - ps, 5, 2, ink, ps); block(x - 1.5 * ps, my - ps, 3, 1, '#ffffff', ps); }
  else if (m === 'sad') { block(x - 1.5 * ps, my, 3, 1, ink, ps); block(x - 2.5 * ps, my + ps, 1, 1, ink, ps); block(x + 1.5 * ps, my + ps, 1, 1, ink, ps); }
  else block(x - 1.5 * ps, my, 3, 1, ink, ps); }
function hud(a, b, col = '#ffa94d', t = 1) { const g = c(); g.font = 'bold 36px monospace'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; const n = Math.floor(clamp(t * 3) * a.length);
  g.fillStyle = '#000'; g.fillText(a.slice(0, n), 64, 304); g.fillStyle = '#f1f3f5'; g.fillText(a.slice(0, n), 62, 300);
  if (b) { const m = Math.floor(clamp(t * 3 - 0.4) * b.length); g.fillStyle = '#000'; g.fillText(b.slice(0, m), 64, 350); g.fillStyle = col; g.fillText(b.slice(0, m), 62, 346); } }
function callout(p, q, label, k = 1) { if (k <= 0) return; const g = c(); g.save(); g.globalAlpha = k; g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.moveTo(...p); g.lineTo(...q); g.stroke(); g.fillStyle = '#fff'; g.fillRect(p[0] - 5, p[1] - 5, 10, 10);
  g.font = 'bold 34px monospace'; g.textAlign = 'center'; g.fillStyle = '#000'; g.fillText(label, q[0] + 2, q[1] - 12); g.fillStyle = '#fff'; g.fillText(label, q[0], q[1] - 14); g.restore(); }
// big pixel text (drawn small, scaled up without smoothing)
function bigText(s, x, y, size, col, k = 1, o = {}) { if (k <= 0) return; const g = c(); const sc = o.px ?? 4; const w = Math.ceil(s.length * size * 0.62) + 8; const h = size + 8; const cv = createCanvas(w, h); const p = cv.getContext('2d');
  p.font = `bold ${size}px monospace`; p.textAlign = 'center'; p.textBaseline = 'middle'; p.fillStyle = o.shadow ?? INK; p.fillText(s, w / 2 + 1, h / 2 + 1); p.fillStyle = col; p.fillText(s, w / 2, h / 2);
  g.save(); g.imageSmoothingEnabled = false; g.translate(x, y); g.rotate(o.rot ?? 0); g.scale(k, k); g.drawImage(cv, -w * sc / 2, -h * sc / 2, w * sc, h * sc); g.restore(); }
function bubble(x, y, s, k = 1, o = {}) { if (k <= 0) return; const g = c(); g.save(); g.translate(x, y); g.scale(k, k); g.font = `bold ${o.size ?? 44}px monospace`; const w = g.measureText(s).width + 56; const h = (o.size ?? 44) + 44;
  g.fillStyle = INK; g.fillRect(-w / 2 - 6, -h / 2 - 6, w + 12, h + 12); g.fillStyle = o.bg ?? '#fff'; g.fillRect(-w / 2, -h / 2, w, h);
  const tx = o.tail ?? -1; g.fillStyle = INK; g.beginPath(); g.moveTo(tx * 30 - 18, h / 2); g.lineTo(tx * 70, h / 2 + 46); g.lineTo(tx * 30 + 18, h / 2); g.fill(); g.fillStyle = o.bg ?? '#fff'; g.beginPath(); g.moveTo(tx * 30 - 10, h / 2 - 2); g.lineTo(tx * 62, h / 2 + 32); g.lineTo(tx * 30 + 10, h / 2 - 2); g.fill();
  g.fillStyle = o.col ?? INK; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 2); g.restore(); }

// ---- props: drawn on a small canvas, scaled up with hard pixels ----
function prop(w, h, scale, x, y, k, fn, rot = 0) { if (k <= 0) return; const cv = createCanvas(w, h); const p = cv.getContext('2d'); fn(p); const g = c(); g.save(); g.imageSmoothingEnabled = false; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.drawImage(cv, -w * scale / 2, -h * scale / 2, w * scale, h * scale); g.restore(); }
const ptxt = (p, s, x, y, col, size = 8, align = 'center') => { p.font = `bold ${size}px monospace`; p.textAlign = align; p.textBaseline = 'middle'; p.fillStyle = col; p.fillText(s, x, y); };
function paper(x, y, scale, k, rows, stamp = null, st = 0, rot = 0) { prop(64, 80, scale, x, y, k, (p) => { p.fillStyle = '#2b201b'; p.fillRect(3, 3, 60, 76); p.fillStyle = '#f8f1e3'; p.fillRect(1, 1, 60, 76); p.fillStyle = '#e9dfca'; p.fillRect(1, 70, 60, 7);
  rows.forEach(([s, col, size], i) => ptxt(p, s, 31, 12 + i * 12, col, size || 7)); for (let i = 0; i < 3; i++) { p.fillStyle = '#d6cbb4'; p.fillRect(8, 52 + i * 5, 46 - i * 8, 2); }
  if (stamp && st > 0) { p.save(); p.translate(32, 60); p.rotate(-0.3); p.globalAlpha = st; p.strokeStyle = '#e03131'; p.lineWidth = 2; p.strokeRect(-27, -9, 54, 18); ptxt(p, stamp, 0, 0, '#e03131', 8); p.restore(); } }, rot); }
// a phone showing a post: lines [[text, col, size]], likes counter
function phone(x, y, scale, k, rows, rot = 0, o = {}) { prop(40, 72, scale, x, y, k, (p) => { p.fillStyle = INK; p.fillRect(0, 0, 40, 72); p.fillStyle = '#212529'; p.fillRect(1, 1, 38, 70); p.fillStyle = o.screen ?? '#f8f9fa'; p.fillRect(3, 6, 34, 58); p.fillStyle = '#495057'; p.fillRect(16, 2, 8, 2);
  if (o.pic) { p.fillStyle = o.pic; p.fillRect(5, 9, 30, 26); if (o.drawPic) o.drawPic(p); } rows.forEach(([s, col, size], i) => ptxt(p, s, 20, (o.pic ? 42 : 14) + i * 8, col, size || 6)); }, rot); }
function money(x, y, scale, k, n) { prop(60, 60, scale, x, y, k, (p) => { for (let i = 0; i < n; i++) { const yy = 52 - i * 5; p.fillStyle = '#1b4d2e'; p.fillRect(6, yy, 48, 6); p.fillStyle = '#40c057'; p.fillRect(6, yy, 48, 4); p.fillStyle = '#d3f9d8'; p.fillRect(26, yy + 1, 8, 2); } }); }
function coin(x, y, s) { block(x - 3 * s, y - 3 * s, 6, 6, '#b8860b', s); block(x - 2.5 * s, y - 2.5 * s, 5, 5, '#ffd43b', s); block(x - 0.5 * s, y - 1.5 * s, 1, 3, '#b8860b', s); }
function sign(x, y, k, label, bg = '#2b8a3e', w = 70) { prop(w, 22, 8, x, y, k, (q) => { q.fillStyle = INK; q.fillRect(0, 0, w, 22); q.fillStyle = bg; q.fillRect(1, 1, w - 2, 20); ptxt(q, label, w / 2, 11, '#ffffff', 9); }); }
function commentBox(t, k, word) { prop(150, 60, 6.6, 540, 1240, k, (p) => { p.fillStyle = '#0f0f10'; p.fillRect(0, 0, 150, 60); ptxt(p, 'Add a comment...', 10, 12, '#ffffff', 9, 'left');
  p.fillStyle = '#e8590c'; p.fillRect(8, 26, 14, 14); p.fillStyle = '#272729'; p.fillRect(28, 26, 112, 16); const typed = word.slice(0, Math.floor(clamp((t - 0.5) * 4) * word.length)); ptxt(p, typed + (Math.floor(t * 3) % 2 ? '|' : ''), 32, 34, '#fff', 10, 'left');
  p.fillStyle = t > 1.9 ? '#3bc9db' : '#495057'; p.beginPath(); p.moveTo(124, 44); p.lineTo(140, 51); p.lineTo(124, 58); p.fill(); }); }
function counter(x, y, label, value, col = '#ffd43b', k = 1) { bigText(label, x, y, 9, '#f1f3f5', k, { px: 5 }); bigText(value, x, y + 80, 16, col, k, { px: 6 }); }
const flash = (a) => { c().fillStyle = `rgba(255,255,255,${a})`; c().fillRect(0, 0, 1080, 1920); };
const dim = (a) => { c().fillStyle = `rgba(0,0,0,${a})`; c().fillRect(0, 0, 1080, 1920); };

// ---- the shared ending (about 10 s). mascot(s, t, which) draws the short's character on top ----
function ending(word, mascot = () => {}) { return [
  ['If you watched this far, you should know something.', [
    (t, d) => { const f = pt('stand', 0, { expr: 'smile' }, 'head'); const s = shot('stand', 0, { expr: 'smile' }, [f[0] + 20, lerp(f[1] + 200, f[1] + 120, sm(t / d))], 2.6); mascot(s, t, 0); }]],
  ['Videos like this are paying people like me thousands.', [
    (t) => { const f = pt('reach', 1, { expr: 'smile' }, 'head'); const s = shot('reach', sm(prog(t, 0, 0.4)), { expr: 'smile' }, [f[0] - 170, f[1] + 160], 2.2); money(s.hand[0] - 20, s.hand[1] - 90, 7, pop(t, 0.4), Math.min(9, 1 + Math.floor(t * 5)));
      for (let i = 0; i < 8; i++) { const y = ((t * 520 + i * 260) % 1700) - 100; coin(120 + (i * 137) % 860, y, 9); } mascot(s, t, 1); }]],
  [`Comment '${word}' to learn how.`, [
    (t) => { const f = pt('flex', 1, { expr: 'smile' }, 'head'); const s = shot('flex', 1, { expr: 'smile' }, [f[0] + 20, f[1] + 260], 2.8); mascot(s, t, 2); commentBox(t, pop(t, 0.15), word); }]],
]; }

// ---- timing and the frame driver ----
// o.name: if shorts/pixel/audio/<name>-voice.mp3 and -words.json exist, lines follow the voice; otherwise timing is estimated.
// o.sfx: [effect, line, shot, seconds into that shot, level multiplier]; o.music: [[track, line]] (line index where it starts)
function makeShort(STORY, o = {}) {
  const fs = require('fs'); const path = require('path'); const VOICE = o.name && path.join(__dirname, 'audio', `${o.name}-voice.mp3`); const WF = o.name && path.join(__dirname, 'audio', `${o.name}-words.json`);
  const words = WF && fs.existsSync(WF) && fs.existsSync(VOICE) ? JSON.parse(fs.readFileSync(WF, 'utf8')) : null; let lines; let DUR;
  if (words) { let w = 0; lines = STORY.map(([text, shots]) => { const n = text.split(/\s+/).length; const ws = words.slice(w, w + n); w += n; return { text, shots, first: ws[0][1], last: ws[n - 1][2] }; });
    if (w !== words.length) throw new Error(`script has ${w} words, voice has ${words.length}`);
    lines.forEach((l, i) => { l.start = i ? l.first - 0.12 : 0; }); lines.forEach((l, i) => { l.end = lines[i + 1] ? lines[i + 1].start : l.last + 0.5; }); DUR = lines[lines.length - 1].end; }
  else { let t0 = 0; lines = STORY.map(([text, shots]) => { const d = Math.max(1.5, text.split(/\s+/).length / 2.8 + 0.35); const l = { text, start: t0, end: t0 + d, shots }; t0 += d; return l; }); DUR = t0 + 0.4; lines[lines.length - 1].end = DUR; }
  const sd = (i) => (lines[i].end - lines[i].start) / lines[i].shots.length;
  const out = { duration: DUR, cut: DUR, lines: lines.map(({ text, start, end }) => ({ text, start, end })), draw: (time) => {
    S.now = time; K.setTime(time); let i = lines.findIndex((l) => time < l.end); if (i < 0) i = lines.length - 1; const l = lines[i]; const n = l.shots.length; const d = sd(i); const lt = Math.max(0, time - l.start); const j = Math.min(n - 1, Math.floor(lt / d)); const st = lt - j * d;
    c().fillStyle = '#000'; c().fillRect(0, 0, 1080, 1920); l.shots[j](st, d);
    if ((i > 0 || j > 0) && st < 0.07) flash(0.22 * (1 - st / 0.07));
    if (time > DUR - 0.35) dim(prog(time, DUR - 0.35, DUR));
  } };
  if (words) { out.voice = VOICE; out.words = words; out.sfx = (o.sfx ?? []).map(([n, li, j, t, mul = 1, dur]) => [n, li, sd(li) * j + t, mul, dur]); out.music = (o.music ?? [['curious', 0], ['drive', lines.length - 3]]).map(([tr, li]) => [tr, lines[li].start]); }
  return out;
}

module.exports = { K, GY, S, c, INK, clamp, prog, sm, lerp, pop, fig, silhouette, room, scr, draw, drawAt, shot, pt, block, face, hud, callout, bigText, bubble, prop, ptxt, paper, phone, money, coin, sign, commentBox, counter, flash, dim, ending, makeShort, createCanvas };
