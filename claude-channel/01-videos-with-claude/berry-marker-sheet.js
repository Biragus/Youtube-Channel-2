// Preview: three ways to show Berry in the marker look -> out/berry-marker.png
const fs = require('fs'); const { createCanvas } = require('@napi-rs/canvas');
const L = require('./lib'); const { marker } = require('../../engine/marker');
const W = 1920; const H = 1080;
const canvas = createCanvas(W, H); const ctx = canvas.getContext('2d'); L.K.use(ctx); L.K.setTime(0);
const off = createCanvas(W, H); const octx = off.getContext('2d');
const { T, who, head, BERRY, HOME } = L; const opts = { width: 8, offset: [4, 3], skip: ['#5a3a24', '#140c08'] };
const M = (fn) => marker(ctx, fn, opts);
// white "sticker" edge: draw the marker drawing off-screen, then stamp its silhouette in white around it
function sticker(fn, r = 7) {
  octx.setTransform(1, 0, 0, 1, 0, 0); octx.clearRect(0, 0, W, H); L.K.use(octx); marker(octx, fn, opts); L.K.use(ctx);
  ctx.save(); ctx.shadowColor = '#f4efe6'; ctx.shadowBlur = 0; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; ctx.shadowOffsetX = Math.cos(a) * r; ctx.shadowOffsetY = Math.sin(a) * r; ctx.drawImage(off, 0, 0); } ctx.restore(); ctx.drawImage(off, 0, 0);
}
// three panels
L.bg('#1b1e2b', '#0a0b10'); ctx.fillStyle = '#f4efe6'; ctx.fillRect(1280, 0, 640, H);
for (let i = 0; i < 30; i++) { ctx.strokeStyle = 'rgba(120,110,90,0.08)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(1280, 40 + i * 36); ctx.lineTo(1920, 40 + i * 36); ctx.stroke(); }
L.line([[640, 60], [640, 1040]], 'rgba(255,255,255,0.1)', 3);
T('A  MARKER', 320, 60, 36, '#f4efe6', { spacing: 6 }); T('B  MARKER + STICKER EDGE', 960, 60, 36, '#f4efe6', { spacing: 6 }); T('C  MARKER ON PAPER', 1600, 60, 36, '#16161a', { spacing: 6 });
M(() => head(BERRY, 320, 280, 1.3, 'smile')); M(() => who(BERRY, { x: 200, y: 1000, s: 0.85, pose: 'wave', expr: 'happy', still: true })); M(() => L.walker({ x: 470, y: 1000, s: 0.85, dist: 60, expr: 'determined' }));
sticker(() => head(BERRY, 960, 280, 1.3, 'smile')); sticker(() => who(BERRY, { x: 840, y: 1000, s: 0.85, pose: 'wave', expr: 'happy', still: true })); sticker(() => L.walker({ x: 1110, y: 1000, s: 0.85, dist: 60, expr: 'determined' }));
M(() => head(BERRY, 1600, 280, 1.3, 'smile')); M(() => who(HOME, { x: 1480, y: 1000, s: 0.85, pose: 'point', expr: 'happy', still: true })); M(() => who(BERRY, { x: 1760, y: 1000, s: 0.85, pose: 'cheer', expr: 'happy', still: true }));
fs.writeFileSync('out/berry-marker.png', canvas.toBuffer('image/png'));
