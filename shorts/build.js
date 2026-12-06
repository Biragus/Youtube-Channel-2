// Renders a silent vertical short: node shorts/build.js shorts/<name>.js [--still t] -> shorts/out/<name>.mp4 (1080x1920, 30 fps)
// A short file exports { duration, draw(t) }. No voice or music: the owner adds music on YouTube.
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { createCanvas } = require('@napi-rs/canvas');
const K = require('../engine/kit');

const file = path.resolve(process.argv[2]); const name = path.basename(file, '.js'); const short = require(file);
const W = 1080; const H = 1920; const FPS = 30; const OUT = path.join(__dirname, 'out'); fs.mkdirSync(OUT, { recursive: true });
const canvas = createCanvas(W, H); const ctx = canvas.getContext('2d'); K.use(ctx);
// --no-cta: stop at the cut (before the car and LINK IN BIO), fading to black over the last 0.4 s
const NOCTA = process.argv.includes('--no-cta') && short.cut; const DUR = NOCTA ? short.cut : short.duration;
const frame = (t) => { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.shadowBlur = 0; K.setTime(t); ctx.save(); short.draw(t); ctx.restore(); if (NOCTA && t > DUR - 0.4) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(0,0,0,${(t - (DUR - 0.4)) / 0.4})`; ctx.fillRect(0, 0, W, H); } require('./lib').report(t); };

const at = process.argv.indexOf('--still');
if (at > 0) { // stills for checking: --still 2,6,10
  for (const t of process.argv[at + 1].split(',').map(Number)) { frame(t); fs.writeFileSync(path.join(OUT, `${name}-${t}.png`), canvas.toBuffer('image/png')); }
  console.log('stills written'); return;
}
(async () => {
  const out = path.join(OUT, NOCTA ? `${name}-no-cta.mp4` : `${name}.mp4`);
  // a short can bring its own sound (audio(sampleRate) -> mono Float32Array); otherwise the track is silent
  let audioIn = ['-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo'];
  if (short.audio) { const pcm = short.audio(44100); const raw = path.join(OUT, `${name}.f32`); fs.writeFileSync(raw, Buffer.from(pcm.buffer)); audioIn = ['-f', 'f32le', '-ar', '44100', '-ac', '1', '-i', raw]; }
  const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', String(FPS), '-i', '-',
    ...audioIn, '-shortest', '-c:v', 'libx264', '-preset', 'medium', '-crf', '24', '-pix_fmt', 'yuv420p', '-c:a', 'aac', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const n = Math.round(DUR * FPS);
  for (let i = 0; i < n; i++) { frame(i / FPS); if (!ff.stdin.write(canvas.data())) await new Promise((r) => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r)); try { fs.unlinkSync(path.join(OUT, `${name}.f32`)); } catch (e) {} console.log('wrote', out);
})();
