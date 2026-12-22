// Renders video 03 (same builder as video 01). With no voice yet, each line's length is estimated
// from its word count at 175 words per minute (Charliee's pace), plus a short breath.
//   node build.js            -> out/silent.mp4
//   node build.js --sheets   -> out/sheets/*.png (one still per shot)
//   node build.js --list     -> where each shot lands
//   node build.js --from 1a --to 1f   render only a range of shots (out/part.mp4)
// Once audio/voice/ch1.mp3 ... exist, shots are timed to the voice instead and the build mixes voice, music and
// effects (sfx.js) -> out/video.mp4. --silent forces the old word-count timing; --reuse-frames redoes only the sound.
const fs = require('fs');
const path = require('path');
const { spawn, spawnSync, execFileSync } = require('child_process');
const { align, duration } = require('../../engine/align');
const SFX = require('./sfx');
const { createCanvas } = require('@napi-rs/canvas');
const L = require('../01-videos-with-claude/lib');
const narration = require('./narration');
const shots = { ...require('./shots-a'), ...(require('fs').existsSync(require('path').join(__dirname, 'shots-b.js')) ? require('./shots-b') : {}) };

const W = 1920; const H = 1080; const FPS = 30; const WPS = 175 / 60; const BREATH = 0.45; const CH_GAP = 0.35;
const OUT = path.join(__dirname, 'out'); const args = process.argv.slice(2); const opt = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);

const VOICE = fs.existsSync(path.join(__dirname, 'audio', 'voice-fast')) ? path.join(__dirname, 'audio', 'voice-fast') : path.join(__dirname, 'audio', 'voice'); const voiced = !args.includes('--silent') && narration.every((c) => fs.existsSync(path.join(VOICE, `ch${c.ch}.mp3`)));
// Trimmed voice: pauses between lines get as short as pauses inside sentences, so line starts are found on the
// original take (audio/voice) and carried over through the speed-up and the cuts tighten-voice.js recorded.
function alignLines(file, lines) {
  const map = file.replace(/\.mp3$/, '.json'); const raw = file.replace(`${path.sep}voice-fast${path.sep}`, `${path.sep}voice${path.sep}`);
  if (!fs.existsSync(map) || !fs.existsSync(raw)) return align(file, lines);
  const { speed, cuts } = JSON.parse(fs.readFileSync(map, 'utf8'));
  const to = (t) => { let x = t / speed; let shift = 0; for (const [a, b] of cuts) { if (x >= b) shift += b - a; else if (x > a) { x = a; } } return Math.max(0, x - shift); };
  return align(raw, lines).map((r) => ({ start: to(r.start), end: to(r.end), pause: r.pause }));
}
// Word cues: f.at('still early') is the time into the shot when that phrase is spoken. The line's characters are spread
// over its spoken parts (pauses skipped), which lands within a few tenths of a second.
const SIL = {};
function quiet(file) {
  return (SIL[file] ??= (() => { const r = spawnSync('ffmpeg', ['-hide_banner', '-i', file, '-af', 'silencedetect=noise=-35dB:d=0.1', '-f', 'null', '-'], { encoding: 'utf8' }); const o = []; const re = /silence_end: ([\d.]+) \| silence_duration: ([\d.]+)/g; let m; while ((m = re.exec(r.stderr))) o.push([+m[1] - +m[2], +m[1]]); return o; })());
}
function cueFn(file, from, to, text) {
  const spans = []; let a = from;
  for (const [s0, s1] of quiet(file)) { if (s1 <= from || s0 >= to) continue; if (s0 > a) spans.push([a, s0]); a = Math.max(a, s1); }
  if (a < to) spans.push([a, to]); const talk = spans.reduce((x, [p, q]) => x + q - p, 0);
  return (phrase, lead = 0.12) => {
    const i = text.toLowerCase().indexOf(phrase.toLowerCase()); if (i < 0) throw new Error(`cue "${phrase}" not in: ${text}`);
    let left = (i / text.length) * talk; for (const [p, q] of spans) { if (left <= q - p) return Math.max(0, p + left - from - lead); left -= q - p; }
    return to - from;
  };
}
const timeline = []; const voiceClips = []; const chapterSpan = {}; let cursor = 0.3; let n = 0;
for (const c of narration) {
  chapterSpan[c.ch] = { start: cursor };
  if (voiced) { // each line runs from its start in the voice file to the next line's start
    const file = path.join(VOICE, `ch${c.ch}.mp3`); const al = alignLines(file, c.lines.map((l) => l[1])); const total = duration(file);
    c.lines.forEach(([id, text], i) => { const from = i === 0 ? 0 : al[i].start; const to = i < c.lines.length - 1 ? al[i + 1].start : total; voiceClips.push({ file, from, to, at: cursor }); timeline.push({ id, ch: c.ch, chName: c.name, first: i === 0, text, start: cursor, n: n++, at: cueFn(file, from, to, text) }); cursor += to - from; });
    cursor += CH_GAP;
  } else c.lines.forEach(([id, text], i) => { const d = text.split(/\s+/).length / WPS + BREATH + (i === c.lines.length - 1 ? CH_GAP : 0) + (/[?]/.test(text) ? 0.15 : 0); timeline.push({ id, ch: c.ch, chName: c.name, first: i === 0, text, start: cursor, d, n: n++ }); cursor += d; });
  chapterSpan[c.ch].end = cursor;
}
const END = cursor + (voiced ? 1.6 : 0.8); timeline.forEach((s, i) => { s.d = (i < timeline.length - 1 ? timeline[i + 1].start : END) - s.start; });
const missing = timeline.filter((s) => !shots[s.id]).map((s) => s.id); if (missing.length) console.log('shots without drawings:', missing.join(' '));

// camera moves: each shot gets one unless it sets its own (cam: { z: [a, b], x: [a, b], y: [a, b], r: [a, b] })
const CAMS = [{ z: [1.0, 1.1] }, { z: [1.12, 1.0] }, { z: [1.06, 1.06], x: [70, -70] }, { z: [1.04, 1.13], r: [-0.018, 0.012] }, { z: [1.08, 1.08], y: [45, -45] }, { z: [1.0, 1.15], x: [-30, 40], r: [0.012, -0.01] }, { z: [1.15, 1.03], r: [0.015, 0] }];
const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];

const canvas = createCanvas(W, H); const ctx = canvas.getContext('2d'); L.K.use(ctx);
function shotAt(t) { let lo = 0; let hi = timeline.length - 1; while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (timeline[mid].start <= t) lo = mid; else hi = mid - 1; } return timeline[lo]; }

function background(s, def, t, camX, camY) {
  const [a, b] = def.bg ?? ['#1b1e2b', '#0a0b10']; L.bg(a, b, W / 2, 480, 1250);
  // moving grid, half the camera's drift for depth
  ctx.save(); ctx.translate(camX * 0.5, camY * 0.5); ctx.strokeStyle = def.grid ?? 'rgba(255,255,255,0.045)'; ctx.lineWidth = 2; const g = 96; const off = (t * 18) % g;
  ctx.beginPath(); for (let x = -g * 2 + off; x < W + g * 2; x += g) { ctx.moveTo(x, -200); ctx.lineTo(x, H + 200); } for (let y = -g * 2 + off * 0.5; y < H + g * 2; y += g) { ctx.moveTo(-200, y); ctx.lineTo(W + 200, y); } ctx.stroke(); ctx.restore();
  // drifting dust
  for (let i = 0; i < 26; i++) { const x = (L.rnd(i) * W + t * (8 + L.rnd(i + 9) * 16) + camX * 0.3) % W; const y = (L.rnd(i + 3) * H - t * (6 + L.rnd(i + 5) * 10) + H * 10) % H; L.circle(x, y, 2 + L.rnd(i + 1) * 3, `rgba(255,255,255,${0.04 + L.rnd(i + 2) * 0.08})`); }
}
// without a voice, a phrase is placed by its share of the line's words
function memo(s) { const c = {}; const fn = s.at ?? ((p, lead = 0.12) => { const i = s.text.toLowerCase().indexOf(p.toLowerCase()); if (i < 0) throw new Error(`cue "${p}" not in: ${s.text}`); return Math.max(0, (i / s.text.length) * (s.d - 0.4) - lead); }); return (p, lead) => (c[`${p}|${lead}`] ??= fn(p, lead)); }
function drawFrame(t) {
  const s = shotAt(t); const local = Math.max(0, t - s.start); L.K.setTime(t);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.shadowBlur = 0;
  const def = shots[s.id] ?? {}; const draw = typeof def === 'function' ? def : def.draw; const f = { t: local, d: s.d, k: L.clamp(local / s.d), id: s.id, at: s.atMemo ??= memo(s) };
  const cam = def.cam ?? CAMS[s.n % CAMS.length]; const e = L.ease(f.k); const get = (p, d0 = 0) => (cam[p] ? L.lerp(cam[p][0], cam[p][1], e) : d0);
  const punch = 0.07 * (1 - L.easeOut(L.prog(local, 0, 0.3)));
  const [dx, dy] = DIRS[s.n % 4]; const slide = 1 - L.easeOut(L.prog(local, 0, 0.32)); const sx = def.noSlide ? 0 : dx * 160 * slide; const sy = def.noSlide ? 0 : dy * 110 * slide;
  let shk = 0; for (const h0 of def.hits ?? []) { const h = typeof h0 === 'string' ? f.at(h0) : h0; const k = L.prog(local, h, h + 0.4); if (k > 0 && k < 1) shk = Math.max(shk, 22 * (1 - k)); }
  const camX = get('x') + sx + Math.sin(t * 61) * shk; const camY = get('y') + sy + Math.cos(t * 53) * shk;
  background(s, def, t, camX, camY);
  ctx.save(); ctx.translate(W / 2 + camX, H / 2 + camY); ctx.rotate(get('r')); const z = get('z', 1) + punch; ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
  try { if (draw) draw(f); else { L.T(s.id, W / 2, 420, 160, L.CREAM); L.T(s.text.slice(0, 70), W / 2, 600, 40, L.MUTED, { weight: 600 }); } } finally { ctx.restore(); }
  // chapter tag at the start of each chapter (screen space)
  if (s.first && s.ch > 1) { const k = L.pop(local, 0.15, 0.3) * (1 - L.prog(local, 2.6, 3.0)); if (k > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); { const str = `0${s.ch - 1}  ${s.chName.replace(/-/g, ' ').toUpperCase()}`; L.label(str, 80 + (L.textWidth(str, 34, false, 6) + 60) / 2, 110, k, L.ORANGE, 34); }; ctx.restore(); } }
  // whip flash on the cut
  const fl = 1 - L.prog(local, 0, 0.12); if (fl > 0 && s.n > 0) L.tint('#ffffff', fl * 0.12);
  // vignette
  const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 1.05); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.55)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  const fin = 1 - L.prog(t, 0, 0.35); const fout = L.prog(t, END - 0.8, END); if (fin > 0 || fout > 0) L.tint('#000000', Math.max(fin, fout));
}

async function render(file, from, to) {
  const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', String(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '24', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', file], { stdio: ['pipe', 'inherit', 'inherit'] });
  const total = Math.round((to - from) * FPS);
  for (let i = 0; i < total; i++) { drawFrame(from + i / FPS); if (!ff.stdin.write(canvas.data())) await new Promise((r) => ff.stdin.once('drain', r)); if (i % 1800 === 0) console.log(`  frame ${i}/${total}`); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
}

// ---- sound (levels from CLAUDE.md, episode 02 defaults) ---------------------------------
const SR = 44100; const ASSETS = path.join(__dirname, '../../episodes/01-nine-dollars/audio'); const SLOW_CLOCK = path.join(__dirname, '../../episodes/02-rejected-100-times/audio/sfx/clock.mp3');
const SFX_GAIN = 0.5;
const LEVEL = { whoosh: 0.26, boom: 1.0, slam: 0.55, riser: 0.4, heartbeat: 0.9, buzz: 0.16, counter: 0.075, laugh: 0.1, cash: 0.55, notif: 0.8, door: 0.5, typing: 0.27,
  paper: 0.1625, error: 0.5, engine: 0.25, poof: 0.7, scratch: 0.25, drip: 0.87, chime: 0.7, glass: 0.7, pen: 0.36, crowd: 0.33, send: 0.8, clock: 0.075 };
const SCALE = { counter: 1 / 5, paper: 1 / 5, chime: 1 / 5, send: 1 / 5, typing: 1 / 2 };
const LOOPY = new Set(['pen', 'typing', 'crowd', 'counter', 'clock']); const TAIL = { boom: 'aecho=0.8:0.7:90|180:0.45|0.3', slam: 'aecho=0.8:0.7:90|180:0.45|0.3' };
// [track, first chapter, last chapter, volume]: each track compressed and levelled first, about 11 dB under the voice
// Tracks generated for this video (audio/music): curious open, focused tutorial, building montage, warm close.
const MUSIC = []; // generated once the voice is approved
function decode(file, filter) {
  const a = ['-loglevel', 'error', '-i', file]; if (filter) a.push('-af', filter);
  const r = spawnSync('ffmpeg', [...a, '-f', 'f32le', '-ac', '2', '-ar', String(SR), '-'], { maxBuffer: 1 << 30 });
  return new Float32Array(r.stdout.buffer, r.stdout.byteOffset, r.stdout.byteLength >> 2);
}
function buildAudio(file, from, to) {
  const len = Math.ceil((to - from) * SR) * 2; const mix = new Float32Array(len);
  const add = (pcm, atSec, vol, srcFrom = 0, srcTo = Infinity, fadeIn = 0, fadeOut = 0) => {
    const s0 = Math.floor(srcFrom * SR); const s1 = Math.min(pcm.length / 2, Math.floor(srcTo * SR)); const cnt = s1 - s0; const dst0 = Math.round((atSec - from) * SR);
    for (let i = 0; i < cnt; i++) { const d = dst0 + i; if (d < 0) continue; if (d * 2 + 1 >= len) break; let g = vol; if (fadeIn && i < fadeIn * SR) g *= i / (fadeIn * SR); if (fadeOut && i > cnt - fadeOut * SR) g *= (cnt - i) / (fadeOut * SR); mix[d * 2] += pcm[(s0 + i) * 2] * g; mix[d * 2 + 1] += pcm[(s0 + i) * 2 + 1] * g; }
  };
  const voice = {}; for (const c of voiceClips) { voice[c.file] ??= decode(c.file); add(voice[c.file], c.at, 1.0, c.from, c.to, 0.004, 0.004); }
  for (const [name, a, b, vol] of MUSIC) {
    const pcm = decode(path.join(__dirname, 'audio', 'music', `${name}.mp3`), 'acompressor=threshold=-30dB:ratio=6:attack=20:release=500,loudnorm=I=-24:LRA=3:TP=-2'); const start = chapterSpan[a].start - 0.3; const end = chapterSpan[b].end + 0.6; const tl = pcm.length / 2 / SR;
    for (let t = start, first = true; t < end; t += tl - 2, first = false) add(pcm, t, vol, 0, Math.min(tl, end - t), first ? 1.2 : 2, t + tl >= end ? 2.2 : 2);
  }
  const fx = {}; const sfx = (nm) => (fx[nm] ??= decode(nm === 'clock' ? SLOW_CLOCK : path.join(ASSETS, 'sfx', `${nm}.mp3`), TAIL[nm]));
  timeline.forEach((s, i) => {
    if (i > 0) add(sfx('whoosh'), s.start - 0.12, LEVEL.whoosh * SFX_GAIN * 0.8);
    for (const [nm, off0 = 0, m = 1] of SFX[s.id] ?? []) { const off = typeof off0 === 'string' ? (s.atMemo ??= memo(s))(off0, 0) : off0; if (!LEVEL[nm]) throw new Error(`unknown sfx ${nm} in ${s.id}`); const g = LEVEL[nm] * SFX_GAIN * m * (SCALE[nm] ?? 1); if (off >= s.d) continue; if (LOOPY.has(nm)) add(sfx(nm), s.start + off, g, 0, Math.max(0.3, s.d - off), 0, 0.2); else add(sfx(nm), s.start + off, g); }
  });
  for (let i = 0; i < len; i++) { const v = mix[i]; mix[i] = Math.abs(v) > 0.7 ? Math.sign(v) * (0.7 + 0.28 * Math.tanh((Math.abs(v) - 0.7) / 0.28)) : v; }
  const raw = `${file}.f32`; fs.writeFileSync(raw, Buffer.from(mix.buffer));
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'f32le', '-ac', '2', '-ar', String(SR), '-i', raw, '-c:a', 'pcm_s16le', file]); fs.unlinkSync(raw);
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const mmss = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
  console.log(`${timeline.length} shots, ${mmss(END)}`);
  if (args.includes('--list')) { for (const s of timeline) console.log(mmss(s.start).padEnd(7), s.id.padEnd(4), s.d.toFixed(1).padStart(5), s.text.slice(0, 70)); return; }
  if (args.includes('--sheets')) {
    const dir = path.join(OUT, 'sheets'); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
    const frac = +(opt('--at') ?? 0.7); const cols = 4; const rows = 4; const tw = 480; const th = 270; const only = opt('--ch'); const list = timeline.filter((s) => !only || String(s.ch) === only);
    for (let p = 0; p * 16 < list.length; p++) {
      const sh = createCanvas(cols * tw, rows * th); const sc = sh.getContext('2d');
      list.slice(p * 16, p * 16 + 16).forEach((s, i) => { drawFrame(s.start + s.d * frac); const x = (i % cols) * tw; const y = Math.floor(i / cols) * th; sc.drawImage(canvas, x, y, tw, th); sc.fillStyle = '#000'; sc.fillRect(x, y, 70, 30); sc.fillStyle = '#fff'; sc.font = '700 22px Inter'; sc.fillText(s.id, x + 6, y + 23); });
      fs.writeFileSync(path.join(dir, `sheet-${String(p + 1).padStart(2, '0')}.png`), sh.toBuffer('image/png'));
    }
    console.log('wrote', dir); return;
  }
  if (opt('--still')) { const s = timeline.find((x) => x.id === opt('--still')); drawFrame(s.start + s.d * +(opt('--at') ?? 0.7)); fs.writeFileSync(path.join(OUT, `still-${s.id}.png`), canvas.toBuffer('image/png')); return; }
  let from = 0; let to = END; let name = 'silent';
  if (opt('--from')) { const a = timeline.find((x) => x.id === opt('--from')); const b = timeline.find((x) => x.id === (opt('--to') ?? opt('--from'))); from = a.start; to = b.start + b.d; name = 'part'; }
  if (!voiced) { await render(path.join(OUT, `${name}.mp4`), from, to); console.log('wrote', path.join(OUT, `${name}.mp4`)); return; }
  const pic = path.join(OUT, `${name}.picture.mp4`); const wav = path.join(OUT, `${name}.wav`); const fin = path.join(OUT, name === 'part' ? 'part.mp4' : 'video.mp4');
  if (!(args.includes('--reuse-frames') && fs.existsSync(pic))) await render(pic, from, to);
  buildAudio(wav, from, to);
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', pic, '-i', wav, '-c:v', 'copy', '-af', 'loudnorm=I=-15:TP=-1.5:LRA=11', '-ar', '44100', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', fin]);
  fs.unlinkSync(wav); console.log('wrote', fin, `${duration(fin).toFixed(1)}s`);
}
main();
