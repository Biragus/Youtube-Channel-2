// CAN 100 BALLS BREAK OUT BEFORE 1 BALL THAT DOUBLES? Two cages, same HP, same damage per hit.
// Left: 100 fast balls. Right: 1 slow ball that splits in two every time it hits a wall.
const K = require('../engine/kit'); const D = require('./detail');
const { Cage } = require('./race/cage');
const L = require('./lib');
const SCALE = 1.22; // sim seconds per video second
const HP = 8500; const SHOW = 100000; // the cage's real hit points, shown as 100,000
const SIZE = 400; const R = 7; const CX = [70, 510]; const CY = 760;
const make = () => [new Cage({ size: SIZE, r: R, balls: 100, speed: 700, hp: HP, damage: 1, seed: 3 }), new Cage({ size: SIZE, r: R, balls: 1, speed: 110, hp: HP, damage: 1, doubling: true, seed: 5, cap: 8000 })];
let C = make();
// find when each cage breaks, to set the length
const probe = make(); let END = 60; for (let t = 0; t < 60; t += 0.25) { probe[0].to(t); probe[1].to(t); if (probe[0].broke !== null || probe[1].broke !== null) { END = t / SCALE; break; } }
const WIN = probe[1].broke !== null ? 1 : 0; const CUT = END + 2.6;
const COL = [['#22d3ee', '#0e7490'], ['#f472b6', '#9d174d']];
function cageArt(i, k, t, broke) { const x0 = CX[i]; const y0 = CY; const [c1, c2] = COL[i]; const cx = K.ctx(); const dmg = 1 - k;
  if (broke !== null) { const f = Math.min(1, (t - broke) * 1.4); // walls fly apart
    const seg = [[x0, y0, x0 + SIZE, y0], [x0 + SIZE, y0, x0 + SIZE, y0 + SIZE], [x0, y0 + SIZE, x0 + SIZE, y0 + SIZE], [x0, y0, x0, y0 + SIZE]];
    seg.forEach(([a, b, c, d], j) => { for (let p = 0; p < 4; p++) { const u0 = p / 4; const u1 = (p + 1) / 4; const mx = a + (c - a) * (u0 + u1) / 2; const my = b + (d - b) * (u0 + u1) / 2; const dx = (mx - (x0 + SIZE / 2)) * 1.6 * f; const dy = (my - (y0 + SIZE / 2)) * 1.6 * f + 900 * f * f;
      K.alpha(1 - f, () => { cx.save(); cx.translate(mx + dx, my + dy); cx.rotate(f * (j + p) * 1.3); K.line([[(a - c) * 0.125, (b - d) * 0.125], [(c - a) * 0.125, (d - b) * 0.125]], c1, 10); cx.restore(); }); } }); return; }
  cx.save(); cx.shadowColor = c1; cx.shadowBlur = 24; cx.strokeStyle = c1; cx.lineWidth = 10; cx.strokeRect(x0, y0, SIZE, SIZE); cx.restore();
  // cracks spread as the cage loses health
  const n = Math.floor(dmg * 26); for (let j = 0; j < n; j++) { const side = j % 4; const u = K.rnd(j * 3 + i) * SIZE; const [px, py] = side === 0 ? [x0 + u, y0] : side === 1 ? [x0 + SIZE, y0 + u] : side === 2 ? [x0 + u, y0 + SIZE] : [x0, y0 + u]; const ang = K.rnd(j + 9) * Math.PI * 2; const len = 14 + K.rnd(j) * 30;
    K.line([[px, py], [px + Math.cos(ang) * len, py + Math.sin(ang) * len], [px + Math.cos(ang + 0.6) * len * 1.6, py + Math.sin(ang + 0.6) * len * 1.6]], 'rgba(255,255,255,0.75)', 2); } }
function hpBar(i, k) { const x0 = CX[i]; const [c1, c2] = COL[i]; K.card(x0, CY - 70, SIZE, 30, '#11131a', 15, 'rgba(255,255,255,0.25)', 3); if (k > 0) D.hgrad(x0 + 3, CY - 67, (SIZE - 6) * k, 24, c1, c2, 12);
  K.T(Math.ceil(k * SHOW).toLocaleString('en-US') + ' HP', x0 + SIZE / 2, CY - 100, 30, '#ffffff', { spacing: 1 }); }
module.exports = { cut: CUT, duration: CUT, draw: (t) => {
  const st = t * SCALE; C[0].to(Math.min(st, (END + 2.6) * SCALE)); C[1].to(Math.min(st, (END + 2.6) * SCALE));
  const cx = K.ctx(); const g = cx.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#0b0d18'); g.addColorStop(1, '#05060b'); cx.fillStyle = g; cx.fillRect(0, 0, 1080, 1920);
  L.label('CAN 100 BALLS BREAK OUT', 540, 290, 52, '#ffffff', { spacing: 2 }); L.label('BEFORE 1 BALL THAT DOUBLES?', 540, 356, 52, '#ffd43b', { spacing: 2, glow: 'rgba(255,212,59,0.7)' });
  for (let i = 0; i < 2; i++) { const c = C[i]; const k = Math.max(0, c.hp / HP); const broke = c.broke !== null ? c.broke / SCALE : null; const [c1] = COL[i];
    D.glow(CX[i] + SIZE / 2, CY + SIZE / 2, 300, i ? 'rgba(244,114,182,0.08)' : 'rgba(34,211,238,0.08)'); hpBar(i, k); cageArt(i, k, t, broke);
    // the balls (clipped to a wide area so escaping ones can leave)
    cx.save(); cx.beginPath(); cx.rect(0, 420, 1080, 1100); cx.clip(); cx.fillStyle = c1; cx.beginPath(); for (let j = 0; j < c.n; j++) { const x = CX[i] + c.x[j]; const y = CY + c.y[j]; cx.moveTo(x + R, y); cx.arc(x, y, R, 0, Math.PI * 2); } cx.fill();
    cx.fillStyle = 'rgba(255,255,255,0.7)'; cx.beginPath(); for (let j = 0; j < Math.min(c.n, 3000); j++) { const x = CX[i] + c.x[j] - 2; const y = CY + c.y[j] - 2; cx.moveTo(x + 2.2, y); cx.arc(x, y, 2.2, 0, Math.PI * 2); } cx.fill(); cx.restore();
    K.T(i ? '1 BALL' : '100 BALLS', CX[i] + SIZE / 2, CY + SIZE + 56, 40, c1, { spacing: 2, glow: c1, blur: 16 });
    K.T(i ? 'DOUBLES EVERY BOUNCE' : 'FAST', CX[i] + SIZE / 2, CY + SIZE + 100, 22, '#adb5bd', { spacing: 2 });
    K.T((i ? Math.round(c.virtual) : c.n).toLocaleString('en-US') + ' BALLS', CX[i] + SIZE / 2, CY + SIZE + 150, 30, '#ffffff', { spacing: 1 });
    if (broke !== null) { const f = Math.min(1, (t - broke) * 3); K.alpha(f, () => K.at(CX[i] + SIZE / 2, CY + SIZE / 2, 0.6 + 0.4 * f, () => K.T('BROKE OUT!', 0, 0, 60, '#ffffff', { glow: c1, blur: 30, spacing: 2 }))); } }
  if (t > END) { const f = Math.min(1, (t - END - 0.6) * 2.5); if (f > 0) K.alpha(f, () => { cx.fillStyle = 'rgba(0,0,0,0.55)'; cx.fillRect(CX[1 - WIN] - 10, CY - 130, SIZE + 20, SIZE + 340); K.T('TOO SLOW', CX[1 - WIN] + SIZE / 2, CY + SIZE / 2, 50, '#adb5bd', { spacing: 3 }); }); }
  D.finish(t, { vignette: 0.45 }); L.shade('#000000', Math.max(1 - Math.min(1, t / 0.25), Math.max(0, (t - (CUT - 0.4)) / 0.4)));
},
// bounce sound: one soft "plink" per wall hit (thinned out when there are many), pitched per cage
audio: (SR) => { const n = Math.ceil(CUT * SR); const out = new Float32Array(n); const sim = make(); const dt = 1 / 240; let last = [0, 0];
  for (let t = 0; t < CUT * SCALE; t += dt) { for (let i = 0; i < 2; i++) { const c = sim[i]; const before = c.events.length; c.step(dt); if (c.events.length > before) { const [, hits] = c.events[c.events.length - 1]; const vt = c.t / SCALE; if (vt - last[i] < 0.012) continue; last[i] = vt;
        const vol = Math.min(0.5, 0.06 + Math.log2(1 + hits) * 0.04); const f = (i ? 880 : 1320) * (0.9 + Math.random() * 0.25); const s0 = Math.floor(vt * SR);
        for (let k = 0; k < SR * 0.05; k++) { const idx = s0 + k; if (idx >= n) break; out[idx] += Math.sin(2 * Math.PI * f * k / SR) * Math.exp(-k / (SR * 0.012)) * vol; } }
      if (c.broke !== null && !c._boom) { c._boom = true; const s0 = Math.floor(c.broke / SCALE * SR); for (let k = 0; k < SR * 0.9; k++) { const idx = s0 + k; if (idx >= n) break; out[idx] += (Math.random() * 2 - 1) * Math.exp(-k / (SR * 0.18)) * 0.6 + Math.sin(2 * Math.PI * 60 * k / SR) * Math.exp(-k / (SR * 0.3)) * 0.5; } } } }
  for (let k = 0; k < n; k++) { const v = out[k]; out[k] = Math.tanh(v * 1.2) * 0.8; } return out; },
};
