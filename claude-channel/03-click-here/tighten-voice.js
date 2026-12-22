// Makes the voice faster and trims long pauses -> audio/voice-fast/chN.mp3 (build.js uses these when present).
// Only true silence (quieter than -45 dB for over MAX seconds) is shortened: half of MAX is kept on each side of
// the cut, so word endings and breaths into the next word are never touched.
const fs = require('fs'); const path = require('path'); const { spawnSync, execFileSync } = require('child_process');
const SPEED = 1.07; const MAX = 0.4; const SR = 44100;
const IN = path.join(__dirname, 'audio', 'voice'); const OUT = path.join(__dirname, 'audio', 'voice-fast'); fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(IN).filter((x) => x.endsWith('.mp3')).sort()) {
  const r = spawnSync('ffmpeg', ['-loglevel', 'error', '-i', path.join(IN, f), '-af', `atempo=${SPEED}`, '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], { maxBuffer: 1 << 30 });
  const pcm = new Float32Array(r.stdout.buffer, r.stdout.byteOffset, r.stdout.byteLength >> 2);
  const tmp = path.join(OUT, `${f}.f32`); fs.writeFileSync(tmp, Buffer.from(pcm.buffer, pcm.byteOffset, pcm.byteLength));
  const d = spawnSync('ffmpeg', ['-hide_banner', '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-i', tmp, '-af', `silencedetect=noise=-45dB:d=${MAX}`, '-f', 'null', '-'], { encoding: 'utf8' });
  const sil = []; const re = /silence_end: ([\d.]+) \| silence_duration: ([\d.]+)/g; let m; while ((m = re.exec(d.stderr))) sil.push([+m[1] - +m[2], +m[1]]);
  const keep = []; const cuts = []; let pos = 0; let cut = 0;
  for (const [a, b] of sil) { const ca = a + MAX / 2; const cb = b - MAX / 2; if (cb <= ca) continue; keep.push([pos, ca]); cuts.push([ca, cb]); pos = cb; cut += cb - ca; }
  keep.push([pos, pcm.length / SR]);
  const parts = keep.map(([a, b]) => pcm.subarray(Math.round(a * SR), Math.round(b * SR))); const total = parts.reduce((s, p) => s + p.length, 0); const out = new Float32Array(total); let o = 0;
  for (const p of parts) { out.set(p, o); o += p.length; }
  fs.writeFileSync(tmp, Buffer.from(out.buffer));
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-i', tmp, '-c:a', 'libmp3lame', '-b:a', '192k', path.join(OUT, f)]); fs.unlinkSync(tmp);
  fs.writeFileSync(path.join(OUT, f.replace('.mp3', '.json')), JSON.stringify({ speed: SPEED, cuts })); // lets build.js map times from the original take
  console.log(f, `${(pcm.length / SR).toFixed(1)}s -> ${(total / SR).toFixed(1)}s`, `(${sil.length} pauses trimmed, ${cut.toFixed(1)}s cut)`);
}
