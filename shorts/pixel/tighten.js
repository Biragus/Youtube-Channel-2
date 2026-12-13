// node shorts/pixel/tighten.js <raw.mp3> <raw-words.json> <out.mp3> <out-words.json> [gap]
// Shortens every pause between words to `gap` seconds. Only silence is removed: a stretch is cut only where the audio is quiet, so no word is clipped.
const fs = require('fs'); const { spawnSync } = require('child_process');
const [src, wsrc, dst, wdst, gapArg] = process.argv.slice(2); const GAP = Number(gapArg || 0.14); const SR = 44100;
const r = spawnSync('ffmpeg', ['-loglevel', 'error', '-i', src, '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], { maxBuffer: 1 << 30 });
const pcm = new Float32Array(r.stdout.buffer.slice(r.stdout.byteOffset, r.stdout.byteOffset + r.stdout.byteLength));
const W = JSON.parse(fs.readFileSync(wsrc, 'utf8'));
const loud = (t) => { const i0 = Math.max(0, Math.floor(t * SR)); let m = 0; for (let i = i0; i < Math.min(pcm.length, i0 + SR * 0.01); i++) m = Math.max(m, Math.abs(pcm[i])); return m; };
const QUIET = 0.02; const cuts = [];
for (let k = 0; k + 1 < W.length; k++) { let a = W[k][2]; let b = W[k + 1][1]; if (b - a <= GAP) continue;
  while (a < b && loud(a) > QUIET) a += 0.01; // extend past any tail the timings missed
  while (b > a && loud(b - 0.01) > QUIET) b -= 0.01; // and before any onset
  a += 0.03; b -= 0.03; const keep = GAP - 0.06; if (b - a > keep) cuts.push([a + keep / 2, b - keep / 2]); }
const parts = []; let pos = 0; let removed = 0; const shift = (t) => { let s = 0; for (const [a, b] of cuts) if (t >= b) s += b - a; return t - s; };
for (const [a, b] of cuts) { parts.push(pcm.subarray(Math.floor(pos * SR), Math.floor(a * SR))); removed += b - a; pos = b; } parts.push(pcm.subarray(Math.floor(pos * SR)));
const out = new Float32Array(parts.reduce((n, p) => n + p.length, 0)); let o = 0; for (const p of parts) { out.set(p, o); o += p.length; }
spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'f32le', '-ar', String(SR), '-ac', '1', '-i', '-', '-b:a', '192k', dst], { input: Buffer.from(out.buffer) });
fs.writeFileSync(wdst, JSON.stringify(W.map(([w, s, e]) => [w, +shift(s).toFixed(3), +shift(e).toFixed(3)])));
console.log(cuts.length, 'pauses shortened,', removed.toFixed(2), 's removed, now', (out.length / SR).toFixed(2), 's');
