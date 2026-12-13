// node shorts/daily/mix.js shorts/daily/day-001.js
// Mixes the daily video's sound (voice, music, effects) at the approved channel levels and puts it on shorts/out/<name>.mp4.
// The episode module exports lines (with start/end), duration, voice (mp3 path), music [[track, start]], sfx [[name, line, offset, mul, dur]].
const fs = require('fs'); const path = require('path'); const { spawnSync } = require('child_process');
const f = path.resolve(process.argv[2]); const V = require(f); const name = path.basename(f, '.js'); const OUT = path.join(__dirname, '..', 'out');
const ASSETS = path.join(__dirname, '..', '..', 'episodes', '01-nine-dollars', 'audio'); const SR = 44100;
const decode = (file, filter) => { const a = ['-loglevel', 'error', '-i', file]; if (filter) a.push('-af', filter); const r = spawnSync('ffmpeg', [...a, '-f', 'f32le', '-ac', '2', '-ar', String(SR), '-'], { maxBuffer: 1 << 30 }); return new Float32Array(r.stdout.buffer.slice(r.stdout.byteOffset, r.stdout.byteOffset + r.stdout.byteLength)); };
// approved levels (episode 01 table) with the episode 02 reductions; every effect also gets the 0.5 global gain
const SFX_GAIN = 0.5;
const LEVEL = { whoosh: 0.26, boom: 1.0, slam: 0.55, riser: 0.4, buzz: 0.16 / 3, counter: 0.075 / 5, cash: 0.55, notif: 0.8 / 3, typing: 0.27 / 2, paper: 0.1625 / 5, poof: 0.7, chime: 0.7 / 5, send: 0.8 / 5, blip: 0.5, drumroll: 0.9, error: 0.5, pen: 0.36, airhorn: 0.5 };
const MUSIC = (V.musicLevel ?? 0.22);
const len = Math.ceil(V.duration * SR) * 2; const mix = new Float32Array(len);
const add = (pcm, at, vol, dur = Infinity, fadeIn = 0, fadeOut = 0) => { const n = Math.min(pcm.length / 2, Math.floor(dur * SR)); const d0 = Math.round(at * SR);
  for (let i = 0; i < n; i++) { const d = d0 + i; if (d < 0) continue; if (d * 2 + 1 >= len) break; let g = vol; if (fadeIn && i < fadeIn * SR) g *= i / (fadeIn * SR); if (fadeOut && i > n - fadeOut * SR) g *= Math.max(0, (n - i) / (fadeOut * SR)); mix[d * 2] += pcm[i * 2] * g; mix[d * 2 + 1] += pcm[i * 2 + 1] * g; } };
// voice at full level; voiceGap {at, len} opens a pause in it (for a beat with no words, like a drumroll)
{ const v = decode(V.voice); if (V.voiceGap) { const cut = Math.round(V.voiceGap.at * SR) * 2; add(v.subarray(0, cut), 0, 1.0); add(v.subarray(cut), V.voiceGap.at + V.voiceGap.len, 1.0); } else add(v, 0, 1.0); }
// music: compressed and levelled first, then about 11 dB under the voice; soft crossfades between tracks, fade out at the end
V.music.forEach(([track, start], i) => { const next = V.music[i + 1]; const end = next ? next[1] + 0.8 : V.duration;
  add(decode(path.join(ASSETS, `music-${track}.mp3`), 'acompressor=threshold=-30dB:ratio=6:attack=20:release=500,loudnorm=I=-24:LRA=3:TP=-2'), start, MUSIC, end - start, i ? 0.8 : 1.0, next ? 0.8 : 2.0); });
// effects: a whoosh on every cut, then the episode's cues; long sounds stop when their shot ends
// 'blip': one clean synthesized pop (a short sine that drops in pitch), for jumps and things popping up
function blip() { const n = Math.floor(0.11 * SR); const out = new Float32Array(n * 2); let ph = 0; for (let i = 0; i < n; i++) { const t = i / SR; const f = 1100 - 500 * (t / 0.11); ph += 2 * Math.PI * f / SR;
  const env = Math.min(1, t / 0.004) * Math.exp(-t * 38); const v = Math.sin(ph) * env * 0.6; out[i * 2] = v; out[i * 2 + 1] = v; } return out; }
// 'drumroll': a snare roll made of short noise hits that speed up and swell, ending on one accent
function drumroll(len = 1.6) { const n = Math.floor((len + 0.4) * SR); const out = new Float32Array(n * 2); let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
  const hit = (t0, amp, decay) => { const i0 = Math.floor(t0 * SR); for (let i = 0; i < 0.12 * SR && i0 + i < n; i++) { const e = Math.exp(-i / SR * decay) * amp; const v = rnd() * e + Math.sin(i / SR * 2 * Math.PI * 190) * e * 0.5; out[(i0 + i) * 2] += v; out[(i0 + i) * 2 + 1] += v; } };
  let t = 0; while (t < len) { const k = t / len; hit(t, 0.18 + 0.32 * k, 38); t += 0.075 - 0.035 * k; } hit(len, 0.9, 14); return out; }
// 'airhorn': three detuned saw-ish horns in a chord with a little wobble, about 1.1 s
function airhorn(len = 1.1) { const n = Math.floor(len * SR); const out = new Float32Array(n * 2); const ph = [0, 0, 0, 0, 0, 0]; const fr = [415, 523, 622, 417, 526, 619];
  for (let i = 0; i < n; i++) { const t = i / SR; const wob = 1 + 0.006 * Math.sin(t * 2 * Math.PI * 7); let v = 0;
    for (let k = 0; k < 6; k++) { ph[k] = (ph[k] + fr[k] * wob / SR) % 1; const x = ph[k]; v += (2 * x - 1) * 0.6 + (x < 0.5 ? 0.25 : -0.25); }
    const env = Math.min(1, t / 0.03) * Math.min(1, (len - t) / 0.12); v = Math.tanh(v * 0.35) * env * 0.55; out[i * 2] = v; out[i * 2 + 1] = v; } return out; }
const fx = {}; const sfx = (n) => (fx[n] ??= n === 'drumroll' ? drumroll() : n === 'blip' ? blip() : n === 'airhorn' ? airhorn() : decode(path.join(ASSETS, 'sfx', `${n}.mp3`)));
V.lines.forEach((l, i) => { if (i) add(sfx('whoosh'), l.start - 0.1, LEVEL.whoosh * 0.8 * SFX_GAIN); });
for (const [n, li, off = 0, mul = 1, dur] of V.sfx ?? []) { if (!(n in LEVEL)) throw new Error(`unknown sfx ${n}`); if (mul > 1) throw new Error('shot multipliers stay at 1 or below');
  const l = V.lines[li]; const at = l.start + off; const lim = Math.min(dur ?? Infinity, l.end - at); const pcm = sfx(n); const loops = dur ? Math.ceil(lim / (pcm.length / 2 / SR)) : 1; // only long sounds with a set length loop; one-shots play once
  for (let k = 0; k < loops; k++) { const t0 = at + k * pcm.length / 2 / SR; add(pcm, t0, LEVEL[n] * mul * SFX_GAIN, Math.max(0, at + lim - t0), 0, dur && k === loops - 1 ? 0.15 : 0); } }
const raw = path.join(OUT, `${name}-mix.f32`); fs.writeFileSync(raw, Buffer.from(mix.buffer));
const video = path.join(OUT, `${name}.mp4`); const tmp = path.join(OUT, `${name}-tmp.mp4`);
const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', video, '-f', 'f32le', '-ar', String(SR), '-ac', '2', '-i', raw, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', 'loudnorm=I=-15:TP=-1.5:LRA=11', '-ar', String(SR), '-c:a', 'aac', '-b:a', '192k', '-shortest', tmp], { stdio: 'inherit' });
if (r.status) process.exit(r.status); fs.renameSync(tmp, video); fs.unlinkSync(raw); console.log('mixed', video);
