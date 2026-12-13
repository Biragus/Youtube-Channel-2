// Character sheet for Berry, the host -> out/berry-sheet.png
const fs = require('fs'); const { createCanvas } = require('@napi-rs/canvas');
const L = require('./lib'); const { CAST } = require('../../engine/characters');
const canvas = createCanvas(1920, 1080); const ctx = canvas.getContext('2d'); L.K.use(ctx); L.K.setTime(0);
const { T, who, head, P, CREAM, MUTED, ORANGE } = L; const B = CAST.berry; const BC = CAST.berryCasual;
L.bg('#1b1e2b', '#0a0b10');
T('BERRY', 960, 70, 64, CREAM, { spacing: 10 }); T('the host', 960, 120, 30, MUTED, { weight: 700 });
head(B, 300, 400, 2.3, 'neutral'); T('CLOSE-UP', 300, 640, 28, MUTED, { spacing: 4 });
who(B, { x: 690, y: 960, s: 1.0, pose: 'stand', expr: 'smile', still: true }); T('MAIN LOOK', 690, 1010, 28, MUTED, { spacing: 4 });
who(BC, { x: 950, y: 960, s: 1.0, pose: 'wave', expr: 'happy', still: true }); T('AT HOME', 950, 1010, 28, MUTED, { spacing: 4 });
[['neutral'], ['happy'], ['smile'], ['shock'], ['tired'], ['determined'], ['sad'], ['smug']].forEach(([e], i) => { const x = 1230 + (i % 4) * 170; const y = 270 + Math.floor(i / 4) * 230; head(B, x, y, 0.95, e); T(e.toUpperCase(), x, y + 105, 20, MUTED, { spacing: 3 }); });
[['point', 'point'], ['cheer', 'cheer'], [P.think, 'think']].forEach(([p, n], i) => { const x = 1300 + i * 210; who(B, { x, y: 960, s: 0.62, pose: p, expr: 'happy', still: true }); T(n.toUpperCase(), x, 1010, 22, MUTED, { spacing: 3 }); });
fs.mkdirSync('out', { recursive: true }); fs.writeFileSync('out/berry-sheet.png', canvas.toBuffer('image/png'));
