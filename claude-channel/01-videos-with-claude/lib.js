// Motion-graphics toolkit for the Claude channel, on top of engine/kit.js.
// Every helper draws in 1920x1080 world space; build.js wraps each shot in a moving camera.
const K = require('../../engine/kit');
const { W, H, T, card, line, circle, at, alpha, pop, prog, ease, easeOut, lerp, clamp, rnd, textWidth } = K;

const ORANGE = '#ff8a3d'; const CREAM = '#f4efe6'; const MUTED = '#8a90a6'; const PANEL = '#161925'; const GREEN = '#39ff14';
const RED = '#ff4d4d'; const GOLD = '#f2c14e'; const BLUE = '#4dabf7'; const MINT = '#3ddc97'; const INK = '#0d0f16';
const c = () => K.ctx();

// ---- Berry, the host --------------------------------------------------------------
const { CAST } = require('../../engine/characters');
const BERRY = CAST.berry; const HOME = CAST.berryCasual;
// Side-view walk cycle. ph counts strides (1 = two steps). Opposite arm and leg swing together;
// the swinging leg bends at the knee and the hips dip as the feet pass. Angles: positive = forward.
function walkPose(ph) {
  const a = ph * Math.PI * 2; const s = Math.sin(a); const co = Math.cos(a);
  return { lean: 3, tilt: -2, drop: 7 * Math.abs(s),
    legL: [26 * s, -30 * Math.max(0, co) - 5], legR: [-26 * s, -30 * Math.max(0, -co) - 5],
    armL: [-22 * s, 16 + 10 * Math.max(0, -s)], armR: [22 * s, 16 + 10 * Math.max(0, s)] };
}
// a stride covers about 250 px at scale 1, so phase follows distance and the feet never slide
const STRIDE = 250;
// o: x, y, s, dist (px walked so far), dir (1 right, -1 left), expr, spec
function walker(o) { const sp = o.spec ?? BERRY; K.who(sp, { x: o.x, y: o.y, s: o.s ?? 1, pose: walkPose((o.dist ?? 0) / (STRIDE * (o.s ?? 1)) + (o.ph ?? 0)), expr: o.expr ?? 'neutral', profile: true, flip: (o.dir ?? 1) < 0, still: true }); }

// ---- kinetic text ----------------------------------------------------------------
// lines: strings; *word* is highlighted. Words pop in one after another.
function words(f, lines, o = {}) {
  const size = o.size ?? 130; const gap = o.gap ?? 0.11; const start = o.start ?? 0.08; const lh = size * (o.lh ?? 1.12);
  const y0 = (o.y ?? 540) - ((lines.length - 1) * lh) / 2; let i = 0;
  lines.forEach((ln, li) => {
    const ws = ln.split(' ').filter(Boolean); const sp = size * 0.28;
    const parts = ws.map((w) => { const hi = /^\*.*\*[.,!?]*$/.test(w); const txt = w.replace(/\*/g, ''); return { txt, hi, w: textWidth(txt, size) }; });
    const total = parts.reduce((a, p) => a + p.w, 0) + sp * (parts.length - 1); let x = (o.x ?? W / 2) - total / 2; const y = y0 + li * lh;
    for (const p of parts) {
      const k = pop(f.t, start + i * gap, 0.3); const a = prog(f.t, start + i * gap, start + i * gap + 0.12);
      if (k > 0) {
        const col = p.hi ? (o.hi ?? ORANGE) : (o.color ?? CREAM);
        alpha(a, () => at(x + p.w / 2, y + (1 - a) * 40, k, () => {
          if (p.hi && o.box) { card(-p.w / 2 - 22, -size * 0.62, p.w + 44, size * 1.18, o.hi ?? ORANGE, 18); T(p.txt, 0, 4, size, INK); } else T(p.txt, 0, 0, size, col, { glow: p.hi ? col : null, blur: 30 });
          if (p.hi && !o.box && o.under !== false) { const u = easeOut(prog(f.t, start + i * gap + 0.2, start + i * gap + 0.55)); line([[-p.w / 2, size * 0.58], [-p.w / 2 + p.w * u, size * 0.58]], col, size * 0.07); }
        }));
      }
      x += p.w + sp; i++;
    }
  });
  return start + i * gap;
}
// small label with a coloured slab, e.g. STEP 2 or chapter names
function label(str, x, y, k, col = ORANGE, size = 44) { if (k <= 0) return; const w = textWidth(str, size, false, 6) + 60; at(x, y, k, () => { card(-w / 2, -size * 0.85, w, size * 1.7, col, 16); T(str, 0, 3, size, INK, { spacing: 6 }); }); }

// ---- devices ----------------------------------------------------------------------
function windowFrame(x, y, w, h, title, fill = '#11131c') {
  card(x + 16, y + 22, w, h, 'rgba(0,0,0,0.35)', 26); card(x, y, w, h, fill, 26, '#2a2f42', 4);
  card(x, y, w, 64, '#1d2130', 26); c().fillStyle = '#1d2130'; c().fillRect(x, y + 36, w, 28);
  ['#ff5f57', '#febc2e', '#28c840'].forEach((col, i) => circle(x + 40 + i * 34, y + 32, 11, col));
  if (title) T(title, x + w / 2, y + 33, 26, MUTED, { weight: 600, mono: true });
}
// terminal: typed prompt then answer lines. o.prompt string, o.out [[text, colour]], o.start, o.cps
function terminal(f, x, y, w, h, o = {}) {
  windowFrame(x, y, w, h, o.title ?? 'claude  ~/my-channel');
  const cps = o.cps ?? 34; const t0 = o.start ?? 0.3; const size = o.size ?? 34; const lh = size * 1.55;
  const shown = Math.floor(Math.max(0, f.t - t0) * cps); const p = o.prompt ?? ''; const typed = p.slice(0, shown);
  // wrap prompt
  const maxW = w - 120; const rows = []; let cur = '';
  for (const word of typed.split(' ')) { const tryS = cur ? `${cur} ${word}` : word; if (textWidth(tryS, size, true) > maxW && cur) { rows.push(cur); cur = word; } else cur = tryS; }
  rows.push(cur);
  let yy = y + 110;
  card(x + 30, yy - lh * 0.6, w - 60, rows.length * lh + lh * 0.3, '#1a1e2c', 14);
  rows.forEach((r, i) => { T(i === 0 ? '>' : ' ', x + 60, yy + i * lh, size, ORANGE, { mono: true, align: 'left', weight: 800 }); T(r, x + 100, yy + i * lh, size, CREAM, { mono: true, align: 'left', weight: 500 }); });
  const doneAt = t0 + p.length / cps;
  if (shown < p.length || Math.floor(f.t * 2) % 2) { const last = rows[rows.length - 1]; const cx = x + 100 + textWidth(last, size, true) + 6; if (f.t < doneAt + 0.2 || !o.out) card(cx, yy + (rows.length - 1) * lh - size * 0.55, size * 0.55, size * 1.1, ORANGE, 3); }
  yy += rows.length * lh + lh * 0.6;
  (o.out ?? []).forEach(([txt, col], i) => {
    const at0 = doneAt + 0.35 + i * (o.outGap ?? 0.45); const k = prog(f.t, at0, at0 + 0.2);
    if (k <= 0) return;
    alpha(k, () => { T('●', x + 64, yy + i * lh, size * 0.7, col ?? MINT, { align: 'left' }); T(txt, x + 100, yy + i * lh, size, col ?? CREAM, { mono: true, align: 'left', weight: 500 }); });
  });
  if (o.spin && f.t > doneAt && f.t < doneAt + 0.35 + (o.out?.length ?? 0) * (o.outGap ?? 0.45)) { const a = f.t * 8; c().strokeStyle = ORANGE; c().lineWidth = 6; c().beginPath(); c().arc(x + w - 70, y + h - 60, 20, a, a + 4.2); c().stroke(); }
}
// a social post card (generic, no real platform)
function post(x, y, s, o = {}) {
  at(x, y, s, () => {
    card(-330 + 12, -210 + 16, 660, 420, 'rgba(0,0,0,0.35)', 30); card(-330, -210, 660, 420, '#151823', 30, '#2a2f42', 4);
    circle(-260, -140, 40, o.av ?? BLUE); T(o.ini ?? 'J', -260, -138, 36, INK);
    T(o.name ?? '@laptop.life', -200, -158, 32, CREAM, { align: 'left', weight: 800 }); T(o.when ?? '2h', -200, -118, 24, MUTED, { align: 'left', weight: 600 });
    T(o.text ?? 'made this with claude code', -280, -50, 32, CREAM, { align: 'left', weight: 600 });
    T(o.amount ?? '$42,318 / mo', -280, 20, 66, GREEN, { align: 'left', mono: true, weight: 800, glow: GREEN, blur: 20 });
    const pts = o.pts ?? [0.1, 0.15, 0.13, 0.3, 0.28, 0.5, 0.62, 0.9]; chart(-280, 70, 560, 110, 1, pts, GREEN, true);
  }, o.rot ?? 0);
}
function chart(x, y, w, h, k, pts, col = GREEN, fill = false, o = {}) {
  const n = pts.length - 1; const m = n * clamp(k); const P = []; for (let i = 0; i <= Math.floor(m); i++) P.push([x + (i / n) * w, y + h - pts[i] * h]);
  if (m % 1 > 0 && Math.floor(m) < n) { const i = Math.floor(m); const f2 = m % 1; P.push([x + ((i + f2) / n) * w, y + h - lerp(pts[i], pts[i + 1], f2) * h]); }
  if (P.length < 2) return;
  if (fill) { const g = c().createLinearGradient(0, y, 0, y + h); g.addColorStop(0, `${col}66`); g.addColorStop(1, `${col}00`); c().fillStyle = g; c().beginPath(); c().moveTo(P[0][0], y + h); P.forEach((p) => c().lineTo(p[0], p[1])); c().lineTo(P[P.length - 1][0], y + h); c().fill(); }
  c().save(); c().shadowColor = col; c().shadowBlur = o.glow ?? 18; line(P, col, o.lw ?? 7); c().restore(); const L = P[P.length - 1]; if (o.dot !== false) circle(L[0], L[1], (o.lw ?? 7) * 1.6, col);
}
function axes(x, y, w, h, col = '#2a2f42') { line([[x, y], [x, y + h], [x + w, y + h]], col, 5); for (let i = 1; i < 4; i++) line([[x, y + (h * i) / 4], [x + w, y + (h * i) / 4]], 'rgba(255,255,255,0.05)', 3); }
// 16:9 video thumbnail card
function thumb(x, y, s, o = {}) {
  at(x, y, s, () => {
    card(-200 + 8, -112 + 10, 400, 225, 'rgba(0,0,0,0.35)', 18); card(-200, -112, 400, 225, o.color ?? '#273049', 18);
    if (o.scene) o.scene(); else { circle(-110, 40, 34, '#111114'); line([[-110, 74], [-110, 110]], '#111114', 12); circle(120, -30, 50, 'rgba(255,255,255,0.08)'); }
    card(-44, -32, 88, 64, o.play ?? ORANGE, 18); c().fillStyle = INK; c().beginPath(); c().moveTo(-12, -18); c().lineTo(20, 0); c().lineTo(-12, 18); c().closePath(); c().fill();
    if (o.len) { card(110, 70, 78, 34, 'rgba(0,0,0,0.75)', 8); T(o.len, 149, 88, 22, CREAM, { mono: true, weight: 700 }); }
    if (o.views) T(o.views, -190, 148, 26, MUTED, { align: 'left', weight: 700 });
  }, o.rot ?? 0);
}
function clock(x, y, s, t, o = {}) {
  at(x, y, s, () => {
    circle(0, 0, 130, o.ring ?? ORANGE); circle(0, 0, 112, '#141722');
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; line([[Math.sin(a) * 88, -Math.cos(a) * 88], [Math.sin(a) * 100, -Math.cos(a) * 100]], CREAM, i % 3 ? 4 : 8); }
    const m = t * (o.speed ?? 1.2); const hr = m / 12;
    line([[0, 0], [Math.sin(hr) * 52, -Math.cos(hr) * 52]], CREAM, 12); line([[0, 0], [Math.sin(m) * 80, -Math.cos(m) * 80]], o.ring ?? ORANGE, 8); circle(0, 0, 12, CREAM);
  });
}
function folder(x, y, s, col = ORANGE, open = 0) { at(x, y, s, () => { card(-120, -90, 100, 40, col, 12); card(-120, -70, 240, 160, col, 16); if (open) card(-110, -60 + 20 * (1 - open), 220, 40 * open, CREAM, 6); card(-120, -40 + 10 * open, 240, 130 - 10 * open, `${col}`, 16); line([[-120, -40 + 10 * open], [120, -40 + 10 * open]], 'rgba(0,0,0,0.2)', 4); }); }
function mic(x, y, s, col = CREAM) { at(x, y, s, () => { card(-45, -150, 90, 170, col, 45); for (let i = 0; i < 4; i++) line([[-28, -110 + i * 26], [28, -110 + i * 26]], 'rgba(0,0,0,0.25)', 5); c().strokeStyle = col; c().lineWidth = 12; c().beginPath(); c().arc(0, -20, 75, 0.1, Math.PI - 0.1); c().stroke(); line([[0, 55], [0, 110]], col, 12); line([[-50, 112], [50, 112]], col, 12); }); }
function note(x, y, s, col = ORANGE) { at(x, y, s, () => { circle(-30, 40, 26, col); circle(50, 24, 26, col); line([[-6, 40], [-6, -60], [74, -76], [74, 24]], col, 12); line([[-6, -40], [74, -56]], col, 12); }); }
function dollar(x, y, s, col = GREEN) { at(x, y, s, () => { circle(0, 0, 70, col); circle(0, 0, 58, '#0f2a1a'); T('$', 0, 4, 78, col); }); }
function bill(x, y, s, rot = 0) { at(x, y, s, () => { card(-110, -52, 220, 104, '#2f9e44', 10, '#1b5e2a', 5); circle(0, 0, 30, '#69db7c'); T('$', 0, 3, 40, '#1b5e2a'); }, rot); }
function moneyRain(t, n = 26, seed = 0, alphaK = 1) { alpha(alphaK, () => { for (let i = 0; i < n; i++) { const sp = 160 + rnd(i + seed) * 220; const y = ((t * sp + rnd(i * 3 + seed) * 1400) % 1400) - 160; const x = rnd(i * 7 + seed) * W; bill(x + Math.sin(t * 2 + i) * 30, y, 0.5 + rnd(i * 5) * 0.4, Math.sin(t * 1.5 + i) * 0.6); } }); }
function check(x, y, s, ok = true) { K.tick(x, y, s, ok); }
// horizontal progress bar with label and value
function bar(x, y, w, k, o = {}) {
  card(x, y, w, o.h ?? 46, '#1d2130', 23); const fw = Math.max(0, w * clamp(k)); if (fw > 8) { c().save(); c().shadowColor = o.col ?? ORANGE; c().shadowBlur = 20; card(x, y, fw, o.h ?? 46, o.col ?? ORANGE, 23); c().restore(); }
  if (o.label) T(o.label, x, y - 40, o.ls ?? 36, MUTED, { align: 'left', weight: 800, spacing: 4 }); if (o.value) T(o.value, x + w, y - 40, o.vs ?? 40, CREAM, { align: 'right', mono: true, weight: 800 });
}
// sound wave; gaps = [[from, to]] in 0..1 of the width where it is silent
function wave(x, y, w, h, t, o = {}) {
  const n = o.n ?? 90; for (let i = 0; i < n; i++) { const u = i / n; if ((o.gaps ?? []).some(([a, b]) => u > a && u < b)) { line([[x + u * w, y - 2], [x + u * w, y + 2]], '#3a3f55', 5); continue; } const a = (0.25 + 0.75 * Math.abs(Math.sin(i * 0.7 + t * 6) * Math.sin(i * 0.23 + 1))) * h * (o.k ?? 1); line([[x + u * w, y - a / 2], [x + u * w, y + a / 2]], o.col ?? ORANGE, o.lw ?? 7); }
}
// a brick with a drop shadow, a lit top edge, a darker bottom edge and a few pits; its label shrinks to fit inside
function brick(x, y, w, h, col = '#a8553a', lab) {
  const c = K.ctx(); card(x + 6, y + 9, w, h, 'rgba(0,0,0,0.38)', 8);
  card(x, y, w, h, col, 8, '#4a2216', 4);
  c.save(); c.beginPath(); c.roundRect(x, y, w, h, 8); c.clip();
  c.fillStyle = 'rgba(255,255,255,0.16)'; c.fillRect(x, y, w, h * 0.16); c.fillStyle = 'rgba(0,0,0,0.22)'; c.fillRect(x, y + h * 0.82, w, h * 0.18);
  const seed = Math.round(x * 7 + y * 13); c.fillStyle = 'rgba(0,0,0,0.16)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(x + 14 + rnd(seed + i) * (w - 28), y + 14 + rnd(seed + i + 9) * (h - 28), 2 + rnd(seed + i + 4) * 3, 0, Math.PI * 2); c.fill(); }
  c.restore();
  if (lab) { let size = Math.min(34, h * 0.34); c.save(); c.font = `800 ${size}px Inter`; const tw = c.measureText(lab).width; c.restore(); if (tw > w - 30) size *= (w - 30) / tw; T(lab, x + w / 2, y + h / 2, size, CREAM, { weight: 800, stroke: 'rgba(60,20,10,0.55)', strokeWidth: 5 }); }
}
// world-space caption bar near the bottom (kept small; the voice carries the story)
function sub(str, k = 1, o = {}) { K.cap(str, k, { size: o.size ?? 64, y: o.y ?? 960, color: o.color ?? CREAM }); }
// glow ring behind a focal point
function halo(x, y, r, col = ORANGE, a = 0.35) { const g = c().createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); alpha(a, () => { c().fillStyle = g; c().fillRect(x - r, y - r, r * 2, r * 2); }); }
function burst(x, y, t, at0, col = ORANGE, n = 14, r = 260) { const k = prog(t, at0, at0 + 0.45); if (k <= 0 || k >= 1) return; alpha(1 - k, () => { for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; const r0 = r * 0.4 + k * r * 0.6; line([[x + Math.cos(a) * r0, y + Math.sin(a) * r0], [x + Math.cos(a) * (r0 + 60 * (1 - k) + 10), y + Math.sin(a) * (r0 + 60 * (1 - k) + 10)]], col, 10); } }); }
// slides a value in 0..1 across [a,b] seconds of shot time
const kin = (f, a, b) => easeOut(prog(f.t, a, b));
const fmt = (v) => Math.round(v).toLocaleString('en-US');

module.exports = { ...K, K, BERRY, HOME, walkPose, walker, ORANGE, CREAM, MUTED, PANEL, GREEN, RED, GOLD, BLUE, MINT, INK, words, label, windowFrame, terminal, post, chart, axes, thumb, clock, folder, mic, note, dollar, bill, moneyRain, check, bar, wave, brick, sub, halo, burst, kin, fmt };
