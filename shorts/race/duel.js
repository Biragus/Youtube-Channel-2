// Two-cage race renderer. duel({ title: [a, b], sides: [A, B], winner, margin, target }) -> short module.
// Each side: { name, sub, color: [bright, dark], arena: Arena options, layerFrac?: [..], stat: 'balls'|'speed'|'size' }.
// HP is tuned automatically so `winner` breaks out when the other cage still has `margin` of its health left,
// and the race is time-scaled to last about `target` seconds. HP is shown on a 100,000 scale.
const K = require('../../engine/kit'); const D = require('../detail'); const L = require('../lib');
const { Arena } = require('./arena');
const SIZE = 400; const CX = [70, 510]; const CY = 760; const SHOW = 100000;
function arenaFor(side, HP) { const fr = side.layerFrac; const o = { ...side.arena }; if (fr) o.layers = side.arena.layers.map((l, i) => ({ size: l.size, hp: HP * fr[i] })); else o.hp = HP; return new Arena(o); }
function race(sides, HP, T = 120) { const a = sides.map((s) => arenaFor(s, HP)); for (let t = 0; t < T; t += 0.25) { a[0].to(t); a[1].to(t); if (a[0].n + a[1].n > 100000) return null; for (let i = 0; i < 2; i++) if (a[i].broke !== null) return { w: i, t: a[i].broke, left: a[1 - i].hp() / a[1 - i].hp0() }; } return null; }
function tune(sides, winner, margin) {
  const layered = sides.some((s) => s.layerFrac);
  if (!layered) { // HP doesn't change the motion until a break, so run once with no HP limit and read the exact HP off the hit counts
    const a = sides.map((s) => new Arena({ ...s.arena, hp: Infinity })); const dt = 1 / 240; let crossed = false;
    for (let t = 0; t < 200; t += dt) { a[0].step(dt); a[1].step(dt); const W = a[winner].dealt; const Lo = a[1 - winner].dealt; if (!crossed && W > Lo) crossed = true;
      if (crossed && W > 30 && Lo <= W * (1 - margin)) { const HP = W; return { HP, r: { w: winner, t: t + dt, left: 1 - Lo / HP } }; } }
    throw new Error('the winner never pulls ahead'); }
  // layered cages change size as they break, so search the HP scale: step up until the winner leads by the margin, then bisect
  const ok = (HP) => { const r = race(sides, HP); return r && r.w === winner ? r : null; };
  let lo = 20; let hi = null; let hiR = null; for (let HP = 20; HP < 2e6; HP *= 1.25) { const r = ok(HP); if (r && r.left >= margin) { hi = HP; hiR = r; break; } lo = HP; }
  if (!hi) throw new Error('no HP gives that winner');
  for (let k = 0; k < 12; k++) { const m = Math.sqrt(lo * hi); const r = ok(m); if (r && r.left >= margin) { hi = m; hiR = r; } else lo = m; }
  return { HP: hi, r: hiR }; }
function duel(o) {
  const sides = o.sides; const best = tune(sides, o.winner, o.margin ?? 0.07); const HP = best.HP; const SCALE = best.r.t / (o.target ?? Math.min(32, Math.max(22, best.r.t))); const END = best.r.t / SCALE; const CUT = END + 2.6; const TB = best.r.t; const WP = 1;
  // time warp: with warp > 1 the slow start plays fast and the finish plays in slow motion (both cages share the clock)
  const simT = (t) => (t <= END ? TB * (1 - (1 - t / END) ** WP) : TB + (t - END) * SCALE); const vidT = (st) => (st <= TB ? END * (1 - (1 - st / TB) ** (1 / WP)) : END + (st - TB) / SCALE);
  let A = sides.map((s) => arenaFor(s, HP)); A[1 - o.winner].stopAt = TB; // the race is over once the winner is out
  const frame = (t) => { const st = simT(Math.min(t, CUT)); A.forEach((a) => a.to(st)); const cx = K.ctx();
    const g = cx.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#0b0d18'); g.addColorStop(1, '#05060b'); cx.fillStyle = g; cx.fillRect(0, 0, 1080, 1920);
    L.label(o.title[0], 540, 290, 50, '#ffffff', { spacing: 2 }); L.label(o.title[1], 540, 354, 50, '#ffd43b', { spacing: 2, glow: 'rgba(255,212,59,0.7)' });
    for (let i = 0; i < 2; i++) { const a = A[i]; const s = sides[i]; const [c1, c2] = s.color; const k = a.hp() / a.hp0(); const brokeT = a.broke !== null ? vidT(a.broke) : null; const off = (SIZE - a.outer) / 2;
      D.glow(CX[i] + SIZE / 2, CY + SIZE / 2, 300, `${c1}14`);
      // health bar
      K.card(CX[i], CY - 70, SIZE, 30, '#11131a', 15, 'rgba(255,255,255,0.25)', 3); if (k > 0) D.hgrad(CX[i] + 3, CY - 67, (SIZE - 6) * k, 24, c1, c2, 12); K.T(Math.ceil(a.hp()).toLocaleString('en-US') + ' HP', CX[i] + SIZE / 2, CY - 100, 30, '#ffffff', { spacing: 1 });
      // cages, inner first; broken ones fly apart
      a.layers.forEach((ly, li) => { const L0 = ly.size * SIZE / a.outer; const x0 = CX[i] + (SIZE - L0) / 2; const y0 = CY + (SIZE - L0) / 2; const bt = ly.broke !== null ? vidT(ly.broke) : null; const dmg = 1 - ly.hp / ly.hp0;
        if (bt !== null) { const f = Math.min(1, (t - bt) * 1.4); if (f >= 1) return; const seg = [[x0, y0, x0 + L0, y0], [x0 + L0, y0, x0 + L0, y0 + L0], [x0, y0 + L0, x0 + L0, y0 + L0], [x0, y0, x0, y0 + L0]];
          seg.forEach(([p, q, r2, s2], j) => { for (let m = 0; m < 4; m++) { const u = (m + 0.5) / 4; const mx = p + (r2 - p) * u; const my = q + (s2 - q) * u; const dx = (mx - (CX[i] + SIZE / 2)) * 1.4 * f; const dy = (my - (CY + SIZE / 2)) * 1.4 * f + 900 * f * f;
            K.alpha(1 - f, () => { cx.save(); cx.translate(mx + dx, my + dy); cx.rotate(f * (j + m) * 1.3); K.line([[(p - r2) / 8, (q - s2) / 8], [(r2 - p) / 8, (s2 - q) / 8]], c1, 8); cx.restore(); }); } }); return; }
        if (a.layers.length > 1) { const lab = Math.ceil(ly.hp).toLocaleString('en-US'); const w2 = K.textWidth(lab, 16, false, 1) + 18; K.card(x0 + L0 / 2 - w2 / 2, y0 - 13, w2, 26, '#0b0d18', 13, c1, 2); K.T(lab, x0 + L0 / 2, y0, 16, '#ffffff', { spacing: 1 }); }
        const active = li === a.li; cx.save(); cx.shadowColor = c1; cx.shadowBlur = active ? 24 : 8; cx.strokeStyle = active ? c1 : `${c1}88`; cx.lineWidth = active ? 9 : 6; cx.strokeRect(x0, y0, L0, L0); cx.restore();
        const nc = Math.floor(dmg * 24); for (let j = 0; j < nc; j++) { const side = j % 4; const u = K.rnd(j * 3 + i + li * 50) * L0; const [px, py] = side === 0 ? [x0 + u, y0] : side === 1 ? [x0 + L0, y0 + u] : side === 2 ? [x0 + u, y0 + L0] : [x0, y0 + u]; const an = K.rnd(j + 9 + li) * Math.PI * 2; const len = 12 + K.rnd(j) * 26;
          K.line([[px, py], [px + Math.cos(an) * len, py + Math.sin(an) * len], [px + Math.cos(an + 0.6) * len * 1.6, py + Math.sin(an + 0.6) * len * 1.6]], 'rgba(255,255,255,0.75)', 2); } });
      // balls
      const sc = SIZE / a.outer; cx.save(); cx.beginPath(); cx.rect(0, 420, 1080, 1100); cx.clip();
      if (s.stat === 'size' || s.stat === 'speed') { for (let j = 0; j < a.n; j++) { const x = CX[i] + a.x[j] * sc; const y = CY + a.y[j] * sc; const r = a.r[j] * sc;
          if (s.stat === 'speed') { const sp = Math.hypot(a.vx[j], a.vy[j]); const tl = Math.min(380, sp / 50); if (tl > 4) { const ux = a.vx[j] / sp; const uy = a.vy[j] / sp; cx.strokeStyle = `${c1}66`; cx.lineWidth = r * 1.6; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x - ux * tl, y - uy * tl); cx.stroke(); } }
          const gg = cx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); gg.addColorStop(0, '#ffffff'); gg.addColorStop(0.35, c1); gg.addColorStop(1, c2); cx.fillStyle = gg; cx.beginPath(); cx.arc(x, y, r, 0, Math.PI * 2); cx.fill(); } }
      else { cx.fillStyle = c1; cx.beginPath(); for (let j = 0; j < a.n; j++) { const x = CX[i] + a.x[j] * sc; const y = CY + a.y[j] * sc; const r = a.r[j] * sc; cx.moveTo(x + r, y); cx.arc(x, y, r, 0, Math.PI * 2); } cx.fill();
        cx.fillStyle = 'rgba(255,255,255,0.7)'; cx.beginPath(); for (let j = 0; j < Math.min(a.n, 3000); j++) { const x = CX[i] + a.x[j] * sc - 2; const y = CY + a.y[j] * sc - 2; cx.moveTo(x + 2, y); cx.arc(x, y, 2, 0, Math.PI * 2); } cx.fill(); }
      cx.restore();
      K.T(s.name, CX[i] + SIZE / 2, CY + SIZE + 56, 38, c1, { spacing: 2, glow: c1, blur: 16 }); K.T(s.sub, CX[i] + SIZE / 2, CY + SIZE + 98, 21, '#adb5bd', { spacing: 2 });
      const sp0 = Math.hypot(a.vx[0], a.vy[0]); const stat = s.stat === 'speed' ? (sp0 >= (s.arena.maxSpeed ?? 1e9) * 0.999 ? 'TOP SPEED' : 'SPEED ×' + Math.round(sp0 / s.arena.speed).toLocaleString('en-US')) : s.stat === 'size' ? (a.r[0] >= 400 * (s.arena.maxFrac ?? 0.46) * 0.999 ? 'MAX SIZE' : 'SIZE ×' + Math.round(a.r[0] / s.arena.r).toLocaleString('en-US')) : Math.round(a.virtual).toLocaleString('en-US') + ' BALLS';
      K.T(stat, CX[i] + SIZE / 2, CY + SIZE + 146, 30, '#ffffff', { spacing: 1 }); if (s.layerFrac) K.T('CAGE ' + Math.min(a.layers.length, a.li + 1) + ' OF ' + a.layers.length, CX[i] + SIZE / 2, CY + SIZE + 190, 24, c1, { spacing: 2 });
      if (brokeT !== null) { const f = Math.min(1, (t - brokeT) * 3); K.alpha(f, () => K.at(CX[i] + SIZE / 2, CY + SIZE / 2, 0.6 + 0.4 * f, () => K.T('BROKE OUT!', 0, 0, 58, '#ffffff', { glow: c1, blur: 30, spacing: 2 }))); } }
    if (t > END) { const f = Math.min(1, (t - END - 0.6) * 2.5); const lo = 1 - o.winner; if (f > 0) K.alpha(f, () => { cx.fillStyle = 'rgba(0,0,0,0.55)'; cx.fillRect(CX[lo] - 10, CY - 130, SIZE + 20, SIZE + 360); K.T('TOO SLOW', CX[lo] + SIZE / 2, CY + SIZE / 2, 50, '#adb5bd', { spacing: 3 }); }); }
    D.finish(t, { vignette: 0.45 }); L.shade('#000000', Math.max(1 - Math.min(1, t / 0.25), Math.max(0, (t - (CUT - 0.4)) / 0.4))); };
  const audio = (SR) => { const n = Math.ceil(CUT * SR); const out = new Float32Array(n); const sim = sides.map((s) => arenaFor(s, HP)); sim[1 - o.winner].stopAt = TB; const dt = 1 / 240; const last = [0, 0]; const brokeSeen = sim.map((a) => a.layers.map(() => false)); const pitch = o.pitch ?? [1320, 880];
    const boom = (vt, vol) => { const s0 = Math.floor(vt * SR); for (let k = 0; k < SR * 0.9; k++) { const idx = s0 + k; if (idx >= n) break; out[idx] += (Math.random() * 2 - 1) * Math.exp(-k / (SR * 0.18)) * 0.6 * vol + Math.sin(2 * Math.PI * 60 * k / SR) * Math.exp(-k / (SR * 0.3)) * 0.5 * vol; } };
    for (let t = 0; t < simT(CUT); t += dt) { for (let i = 0; i < 2; i++) { const a = sim[i]; const before = a.events.length; a.step(dt); const vt = vidT(a.t);
        a.layers.forEach((ly, li) => { if (ly.broke !== null && !brokeSeen[i][li]) { brokeSeen[i][li] = true; boom(vidT(ly.broke), li === a.layers.length - 1 ? 1 : 0.6); } });
        if (a.events.length > before && vt - last[i] >= 0.012) { last[i] = vt; const hits = a.events[a.events.length - 1][1]; const vol = Math.min(0.5, 0.06 + Math.log2(1 + hits) * 0.04); const f = pitch[i] * (0.9 + Math.random() * 0.25) * (sides[i].stat === 'size' ? Math.max(0.3, 7 / a.r[0]) ** 0.5 : 1); const s0 = Math.floor(vt * SR);
          for (let k = 0; k < SR * 0.05; k++) { const idx = s0 + k; if (idx >= n) break; out[idx] += Math.sin(2 * Math.PI * f * k / SR) * Math.exp(-k / (SR * 0.012)) * vol; } } } }
    for (let k = 0; k < n; k++) out[k] = Math.tanh(out[k] * 1.2) * 0.8; return out; };
  return { cut: CUT, duration: CUT, draw: frame, audio, info: { HP, SCALE, END, left: best.r.left } };
}
module.exports = { duel };
