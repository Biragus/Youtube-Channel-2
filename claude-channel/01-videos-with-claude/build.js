// Renders the silent cut of video 01. With no voice yet, each line's length is estimated
// from its word count at 175 words per minute (Charliee's pace), plus a short breath.
//   node build.js            -> out/silent.mp4
//   node build.js --sheets   -> out/sheets/*.png (one still per shot)
//   node build.js --list     -> where each shot lands
//   node build.js --from 1a --to 1f   render only a range of shots (out/part.mp4)
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { createCanvas } = require('@napi-rs/canvas');
const L = require('./lib');
const narration = require('./narration');
const shots = { ...require('./shots-a'), ...require('./shots-b') };

const W = 1920; const H = 1080; const FPS = 30; const WPS = 175 / 60; const BREATH = 0.45; const CH_GAP = 0.35;
const OUT = path.join(__dirname, 'out'); const args = process.argv.slice(2); const opt = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);

const timeline = []; let cursor = 0.3; let n = 0;
for (const c of narration) c.lines.forEach(([id, text], i) => { const d = text.split(/\s+/).length / WPS + BREATH + (i === c.lines.length - 1 ? CH_GAP : 0) + (/[?]/.test(text) ? 0.15 : 0); timeline.push({ id, ch: c.ch, chName: c.name, first: i === 0, text, start: cursor, d, n: n++ }); cursor += d; });
const END = cursor + 0.8; timeline[timeline.length - 1].d += 0.8;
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
function drawFrame(t) {
  const s = shotAt(t); const local = Math.max(0, t - s.start); L.K.setTime(t);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.shadowBlur = 0;
  const def = shots[s.id] ?? {}; const draw = typeof def === 'function' ? def : def.draw; const f = { t: local, d: s.d, k: L.clamp(local / s.d), id: s.id };
  const cam = def.cam ?? CAMS[s.n % CAMS.length]; const e = L.ease(f.k); const get = (p, d0 = 0) => (cam[p] ? L.lerp(cam[p][0], cam[p][1], e) : d0);
  const punch = 0.07 * (1 - L.easeOut(L.prog(local, 0, 0.3)));
  const [dx, dy] = DIRS[s.n % 4]; const slide = 1 - L.easeOut(L.prog(local, 0, 0.32)); const sx = def.noSlide ? 0 : dx * 160 * slide; const sy = def.noSlide ? 0 : dy * 110 * slide;
  let shk = 0; for (const h of def.hits ?? []) { const k = L.prog(local, h, h + 0.4); if (k > 0 && k < 1) shk = Math.max(shk, 22 * (1 - k)); }
  const camX = get('x') + sx + Math.sin(t * 61) * shk; const camY = get('y') + sy + Math.cos(t * 53) * shk;
  background(s, def, t, camX, camY);
  ctx.save(); ctx.translate(W / 2 + camX, H / 2 + camY); ctx.rotate(get('r')); const z = get('z', 1) + punch; ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
  try { if (draw) draw(f); else { L.T(s.id, W / 2, 420, 160, L.CREAM); L.T(s.text.slice(0, 70), W / 2, 600, 40, L.MUTED, { weight: 600 }); } } finally { ctx.restore(); }
  // chapter tag at the start of each chapter (screen space)
  if (s.first && s.ch > 1) { const k = L.pop(local, 0.15, 0.3) * (1 - L.prog(local, 2.6, 3.0)); if (k > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); L.label(`0${s.ch - 1}  ${s.chName.replace(/-/g, ' ').toUpperCase()}`, 360, 110, k, L.ORANGE, 34); ctx.restore(); } }
  // whip flash on the cut
  const fl = 1 - L.prog(local, 0, 0.12); if (fl > 0 && s.n > 0) L.tint('#ffffff', fl * 0.12);
  // vignette
  const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 1.05); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.55)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  const fin = 1 - L.prog(t, 0, 0.35); const fout = L.prog(t, END - 0.8, END); if (fin > 0 || fout > 0) L.tint('#000000', Math.max(fin, fout));
}

async function render(file, from, to) {
  const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', file], { stdio: ['pipe', 'inherit', 'inherit'] });
  const total = Math.round((to - from) * FPS);
  for (let i = 0; i < total; i++) { drawFrame(from + i / FPS); if (!ff.stdin.write(canvas.data())) await new Promise((r) => ff.stdin.once('drain', r)); if (i % 1800 === 0) console.log(`  frame ${i}/${total}`); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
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
  await render(path.join(OUT, `${name}.mp4`), from, to); console.log('wrote', path.join(OUT, `${name}.mp4`));
}
main();
