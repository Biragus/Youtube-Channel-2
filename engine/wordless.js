// Shared pieces for the wordless Kai films (the "Someday" style): rooms, the shadow, bed, desk, captions, tags,
// a closing guide card, and film(S) which turns a list of scenes into { S, duration, draw }. 1920x1080.
const K = require('./kit');
const M = require('./motion');
const { GREEN, GOLD, INK, lerp, prog, ease, easeOut, pop, at, alpha, card, line, circle, T, rnd } = K;
const W = 1920; const H = 1080; const FLOOR = 900;
const sm = M.smooth;
const c = () => K.ctx();
// ---- shared pieces -------------------------------------------------------------
function room(o = {}) { // dark room with a window
  K.bg(o.inner ?? '#1b1f2b', o.outer ?? '#05060a', o.cx ?? 960, o.cy ?? 420, 1300);
  if (o.window !== false) { const wx = o.wx ?? 1480; card(wx, 150, 300, 340, o.sky ?? '#0b1430', 10, '#2a2f3d', 12); line([[wx + 150, 150], [wx + 150, 490]], '#2a2f3d', 10); line([[wx, 320], [wx + 300, 320]], '#2a2f3d', 10); if (o.moon !== false) { circle(wx + 220, 230, 34, '#e9ecef'); circle(wx + 236, 222, 30, o.sky ?? '#0b1430'); } }
  c().fillStyle = o.floor ?? '#0c0e14'; c().fillRect(0, FLOOR, W, H - FLOOR); line([[0, FLOOR], [W, FLOOR]], 'rgba(255,255,255,0.06)', 4);
}
function glow(x, y, r, color) { const g = c().createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)'); c().fillStyle = g; c().fillRect(x - r, y - r, r * 2, r * 2); }
function vignette(a = 0.55) { const g = c().createRadialGradient(960, 540, 380, 960, 540, 1150); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); c().fillStyle = g; c().fillRect(0, 0, W, H); }
function cam(lt, d, z0, z1, cx, cy, fn, shake = 0) { c().save(); if (shake) c().translate(Math.sin(lt * 83) * shake, Math.cos(lt * 71) * shake); K.zoom(lerp(z0, z1, sm(lt / d)), fn, cx, cy); c().restore(); }
let TAG = null; function dayTag(n, lt, color = '#ffffff') { TAG = [typeof n === 'number' ? `DAY ${n}` : n, lt, color]; }
function drawTag(n, lt, color) { at(130, 110, pop(lt, 0.15), () => { T(n, 0, 0, 46, color, { mono: true, spacing: 6, align: 'left' }); card(0, 34, 70, 6, color === '#ffffff' ? '#ff3b3b' : color, 3); }); }
function caption(str, y, lt, a, b, color = '#ffffff', size = 64, o = {}) { alpha(prog(lt, a, a + 0.4) * (1 - prog(lt, b - 0.4, b)), () => T(str, 960, y + (1 - easeOut(prog(lt, a, a + 0.5))) * 20, size, color, { spacing: 4, ...o })); }
// the shadow's voice: red, shaky, fades in and out
function whisper(str, x, y, lt, a, b, size = 50) { const k = prog(lt, a, a + 0.5) * (1 - prog(lt, b - 0.5, b)); if (k <= 0) return; alpha(k, () => { const j = 2.2; T(str, x + Math.sin(lt * 37) * j, y + Math.cos(lt * 29) * j, size, '#ff4a4a', { glow: '#ff0000', blur: 30, spacing: 3, weight: 800 }); }); }

// the shadow: a dark copy of Kai with a red rim and slit eyes. (x, y) is where it stands; s scales it (1 = 720 px tall)
function demon(x, y, s, lt, o = {}) {
  if (s <= 0.01) return;
  const sway = Math.sin(lt * 1.3) * 12; const hL = o.handL ?? [-230 + Math.sin(lt * 1.7) * 14, -240]; const hR = o.handR ?? [230 - Math.sin(lt * 1.5) * 14, -240];
  const parts = (fill, g) => { const cc = c(); cc.fillStyle = fill; cc.strokeStyle = fill;
    for (let i = 0; i < 12; i++) { const px = -170 + i * 31 + Math.sin(lt * 2 + i) * 10; cc.beginPath(); cc.arc(px, -26 - Math.abs(Math.sin(i * 1.7 + lt * 1.3)) * 26, 46 + rnd(i) * 24 + g, 0, Math.PI * 2); cc.fill(); }
    cc.beginPath(); cc.moveTo(-150 - g, -20); cc.bezierCurveTo(-200 - g, -200, -210 - g, -380, -130 - g + sway * 0.4, -470 - g); cc.quadraticCurveTo(sway * 0.5, -520 - g, 130 + g + sway * 0.4, -470 - g); cc.bezierCurveTo(210 + g, -380, 200 + g, -200, 150 + g, -20); cc.closePath(); cc.fill();
    cc.beginPath(); cc.arc(sway * 0.6, -590, 100 + g, 0, Math.PI * 2); cc.fill();
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * 0.42; const bx = sway * 0.6 + Math.cos(a) * 80; const by = -590 + Math.sin(a) * 80; cc.beginPath(); cc.moveTo(bx - 30 - g, by + 10); cc.lineTo(bx + Math.cos(a) * (80 + g) + Math.sin(lt * 3 + i) * 6, by + Math.sin(a) * (80 + g)); cc.lineTo(bx + 30 + g, by + 10); cc.closePath(); cc.fill(); }
    cc.lineCap = 'round'; cc.lineJoin = 'round';
    for (const [sx, hd] of [[-1, hL], [1, hR]]) { const sh = [sx * 140 + sway * 0.4, -430]; const el = [lerp(sh[0], hd[0], 0.5) + sx * 50, lerp(sh[1], hd[1], 0.5) + 30]; cc.lineWidth = 46 + g * 2; cc.beginPath(); cc.moveTo(sh[0], sh[1]); cc.quadraticCurveTo(el[0], el[1], hd[0], hd[1]); cc.stroke();
      cc.lineWidth = 12 + g * 2; for (let f = -1; f <= 1; f++) { cc.beginPath(); cc.moveTo(hd[0], hd[1]); cc.lineTo(hd[0] + sx * 34 + f * 14, hd[1] + 30 + Math.abs(f) * -8); cc.stroke(); } }
  };
  alpha(o.a ?? 1, () => at(x, y, s, () => {
    c().save(); c().shadowColor = '#ff1a1a'; c().shadowBlur = 50; alpha(0.85, () => parts('#7a0b0b', 5)); c().restore();
    parts('#040406', 0);
    const blink = (lt % 3.7) > 3.55 ? 0.15 : 1;
    for (const sx of [-1, 1]) at(sway * 0.6 + sx * 40, -598, 1, () => { c().scale(1, blink); c().shadowColor = '#ff0000'; c().shadowBlur = 30; c().fillStyle = '#ff2d2d'; c().beginPath(); c().ellipse(0, 0, 30, 8, sx * 0.28, 0, Math.PI * 2); c().fill(); });
  }));
}
// lying in bed: blanket over the body, head on the pillow, one arm that can reach out
function bed(lt, o = {}) { // headboard on the right, beside the nightstand
  card(400, 690, 980, 70, '#3a2a22', 10); card(400, 760, 40, 140, '#2a1e18', 6); card(1340, 760, 40, 140, '#2a1e18', 6); card(1330, 560, 50, 340, '#2a1e18', 10);
  card(1110, 640, 220, 70, '#cfd4dc', 30);
  if (o.empty) { card(420, 650, 700, 70, '#3b4a6b', 30); return; }
  at(1200, 622, 0.95, () => K.head('kai', 0, 0, 1, o.expr ?? 'tired', 0), 1.35 + Math.sin(lt * 1.1) * 0.03);
  card(420, 640 - Math.sin(lt * 1.6) * 4, 720, 80, '#3b4a6b', 34);
  if (o.hand) { const [hx, hy] = o.hand; const sh = [1110, 668]; const el = [lerp(sh[0], hx, 0.5) - 10, Math.min(sh[1], hy) - 60]; c().lineCap = 'round'; c().lineJoin = 'round'; line([sh, el, [hx, hy]], '#8a8f99', 28); circle(hx, hy, 17, '#111114'); }
}
function nightstand(x, time, lt, o = {}) {
  card(x - 110, 720, 220, 180, '#2a1e18', 10); card(x - 90, 650, 180, 70, '#111114', 12, '#2b2f3a', 4);
  const ring = o.ring && (lt % 0.5) < 0.3; const col = o.color ?? '#ff3b3b';
  T(time, x, 687, 50, ring ? '#ffffff' : col, { mono: true, glow: col, blur: ring ? 40 : 18 });
  if (o.ring) for (const sd of [-1, 1]) alpha(ring ? 1 : 0.3, () => { line([[x + sd * 110, 640], [x + sd * 140, 615]], '#ffd43b', 6); line([[x + sd * 116, 672], [x + sd * 152, 668]], '#ffd43b', 6); });
}
function desk(x, o = {}) { card(x - 300, 690, 600, 26, '#3a2a22', 8); card(x - 270, 716, 22, 184, '#2a1e18', 4); card(x + 248, 716, 22, 184, '#2a1e18', 4); }
function chair(x) { card(x - 70, 740, 140, 20, '#24262e', 6); card(x - 60, 760, 14, 140, '#1a1c22', 4); card(x + 46, 760, 14, 140, '#1a1c22', 4); card(x - 70, 560, 20, 190, '#24262e', 6); }
function laptopAt(x, y, s, draw) { K.laptop(x, y, s, draw); }
function screen(fill) { c().fillStyle = fill; c().fillRect(0, 0, 640, 400); }
function poofAt(x, y, lt, t0, n = 14, r = 160) { const k = prog(lt, t0, t0 + 0.8); if (k <= 0 || k >= 1) return; alpha(1 - k, () => { for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; circle(x + Math.cos(a) * r * easeOut(k), y + Math.sin(a) * r * 0.7 * easeOut(k), 40 * (1 - k * 0.5), '#e9ecef'); } circle(x, y, 120 * (1 - k), '#ffffff'); }); }

// a closing card: the guide floats on the right, Kai points at it, the question and the CTA
function guideScene(lt, question) {
  K.bg('#16202f', '#04060a'); c().fillStyle = '#0a0d14'; c().fillRect(0, FLOOR, W, H - FLOOR); glow(1260, 500, 380, 'rgba(57,255,20,0.18)');
  at(1260, 500 + Math.sin(lt * 1.6) * 8, pop(lt, 0.6), () => { card(-170, -230, 340, 460, '#0f1a12', 18, GREEN, 6); card(-130, -190, 260, 8, GREEN, 4); T('HOW TO MAKE', 0, -120, 30, '#ffffff', { spacing: 3 }); T('& SELL', 0, -76, 30, '#ffffff', { spacing: 3 }); T('DIGITAL', 0, 0, 52, GREEN, { glow: GREEN, blur: 16 }); T('PRODUCTS', 0, 60, 52, GREEN, { glow: GREEN, blur: 16 }); T('step-by-step guide', 0, 160, 24, '#9aa3b5', { weight: 700, spacing: 2 }); }, Math.sin(lt * 1.2) * 0.03);
  const point = sm(prog(lt, 1.0, 1.6)); M.idle('kai2', 640, FLOOR, 1.15, lt, { armR: [lerp(10, 92, point), lerp(4, -6, point)], expr: 'smile', look: 0.6 });
  caption(question, 130, lt, 1.6, 9.8, '#ffffff', 48, { weight: 800 });
  alpha(prog(lt, 3.6, 4.1), () => T('The step-by-step guide is linked in my bio.', 960, 990, 40, GREEN, { weight: 800, spacing: 1 })); vignette(0.4); }
// a sunrise over a hill with Kai on top, arms opening; money counts up
function sunriseScene(lt, d, tag, amount, sub) {
  const rise = sm(prog(lt, 0, 6)); const g = c().createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgb(${lerp(14, 58, rise)},${lerp(20, 70, rise)},${lerp(48, 120, rise)})`); g.addColorStop(1, `rgb(${lerp(40, 255, rise)},${lerp(30, 150, rise)},${lerp(60, 80, rise)})`); c().fillStyle = g; c().fillRect(0, 0, W, H);
  cam(lt, d, 1.08, 1.0, 960, 600, () => { glow(960, lerp(1000, 640, rise), 520, 'rgba(255,190,90,0.55)'); circle(960, lerp(1000, 640, rise), 130, '#ffd27a');
    c().fillStyle = '#0b0d16'; c().beginPath(); c().moveTo(0, 820); c().quadraticCurveTo(500, 700, 960, 760); c().quadraticCurveTo(1400, 820, 1920, 700); c().lineTo(1920, 1080); c().lineTo(0, 1080); c().closePath(); c().fill();
    const open = sm(prog(lt, 2.0, 3.6)); M.idle('kai2', 960, 762, 1.05, lt, { armL: [lerp(10, 130, open), lerp(4, 10, open)], armR: [lerp(10, 130, open), lerp(4, 10, open)], expr: 'happy' }); });
  at(130, 110, 1, () => { T(tag, 0, 0, 46, '#ffffff', { mono: true, spacing: 6, align: 'left' }); card(0, 34, 70, 6, GOLD, 3); });
  alpha(prog(lt, 4.2, 4.8), () => { T(K.money(Math.round(lerp(0, amount, easeOut(prog(lt, 4.2, 6.4))))), 960, 170, 96, GOLD, { glow: GOLD, blur: 30, spacing: 4 }); T(sub, 960, 260, 36, '#ffffff', { weight: 700, spacing: 3 }); }); }
// a title card: a word struck through in red, then the answer in green
function strikeScene(lt, word, answer) { K.bg('#0d0f16', '#000000');
  at(960, 470, pop(lt, 0.3), () => { T(word, 0, 0, 150, '#ffffff', { spacing: 14 }); const k = easeOut(prog(lt, 1.4, 1.8)); const w2 = K.textWidth(word, 150, false, 14) / 2 + 30; if (k > 0) { c().save(); c().shadowColor = '#ff0000'; c().shadowBlur = 20; line([[-w2, 10], [-w2 + 2 * w2 * k, -10]], '#ff3b3b', 18); c().restore(); } });
  alpha(prog(lt, 2.5, 2.8), () => at(960, 680, pop(lt, 2.5), () => T(answer, 0, 0, 120, GREEN, { spacing: 12, glow: GREEN, blur: 40 }))); }
// a laptop at a desk with Kai typing (seated, side-on); screen(w, h) draws inside 640x400
function typingAt(spec, x, lt, screenFn, o = {}) { desk(x + 260); chair(x); laptopAt(x + 320, 680, 0.42, screenFn); glow(x + 320, 560, 220, o.glow ?? 'rgba(120,170,255,0.18)');
  const k = Math.sin(lt * 18) * (o.typing === false ? 0 : 1); M.sit(spec, x + 10, FLOOR, 1.05, lt, { seat: 745, lean: o.lean ?? 8, handL: [x + 190, 668 + k * 4], handR: [x + 230, 668 - k * 4], elbow: -1, expr: o.expr ?? 'determined', look: 0.4 }); }
function film(S) { let t = 0; for (const s of S) { s.start = t; t += s.d; } const duration = t;
  function draw(time) { const i = Math.max(0, S.findIndex((s) => time < s.start + s.d)); const s = S[i === -1 ? S.length - 1 : i]; const lt = time - s.start;
    K.setTime(lt); TAG = null; c().save(); c().setTransform(1, 0, 0, 1, 0, 0); c().fillStyle = '#000000'; c().fillRect(0, 0, W, H); c().restore(); s.draw(lt); if (TAG) { c().setTransform(1, 0, 0, 1, 0, 0); drawTag(...TAG); }
    const fi = s.fadeIn ?? 0.18; const fo = s.fadeOut ?? 0; const a = Math.max(1 - lt / fi, fo ? prog(lt, s.d - fo, s.d) : 0); if (a > 0) { c().fillStyle = `rgba(0,0,0,${Math.min(1, a)})`; c().fillRect(0, 0, W, H); } }
  return { S, duration, draw, W, H }; }
module.exports = { W, H, FLOOR, sm, c, room, glow, vignette, cam, dayTag, caption, whisper, demon, bed, nightstand, desk, chair, laptopAt, screen, poofAt, guideScene, sunriseScene, strikeScene, typingAt, film };
