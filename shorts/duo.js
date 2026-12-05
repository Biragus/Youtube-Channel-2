// "Same start, two paths" story shorts, the format of the viral references: a fixed two-colour headline,
// two lanes (top: him, bottom: Kai), a time chip on the divider that ticks forward, counters that change every beat,
// and a two-line lesson at the end. Scenery is detailed but pushed into one dark hue; the people and props are in colour.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const D = require('./detail');
const { GREEN, GOLD, RED, lerp, prog, at, card, line, circle, rnd } = K;
const L = require('./lib');
const TOPFY = 760; const BOTFY = 1660;
const fyOf = (y0) => (y0 ? BOTFY : TOPFY);
const him = { hair: { type: 'short', color: '#2b2b33' }, top: { type: 'hoodie', color: '#6c7a96' }, pants: '#2b2f3a', shoes: '#e5e5e5' };

// ---- scenery (drawn before the mono pass) ----
function room(y0, t, o = {}) { const fy = fyOf(y0); const top = y0 ? 1020 : 110;
  D.grad(-200, top - 40, 1480, fy - top + 40, o.wall ?? '#3a3550', o.wall2 ?? '#262338'); for (let i = 0; i < 26; i++) line([[-200 + i * 60, top], [-200 + i * 60, fy - 40]], 'rgba(0,0,0,0.12)', 2);
  D.grad(-200, fy - 44, 1480, 44, '#4a4560', '#2c2840'); D.grad(-200, fy, 1480, 300, '#5a4636', '#2e231b'); for (let i = 0; i < 24; i++) line([[-200 + i * 70, fy], [-200 + i * 70, fy + 300]], 'rgba(0,0,0,0.25)', 2);
  const night = o.night ?? 1; const wx = o.wx ?? 120; const wy = fy - 380; D.grad(wx - 8, wy - 8, 196, 196, '#4a4f5e', '#2b2f3a', 6);
  D.grad(wx, wy, 180, 180, night > 0.5 ? '#0e1a36' : '#7fb3e6', night > 0.5 ? '#1d2a4a' : '#cfe6ff'); if (night > 0.5) { circle(wx + 130, wy + 50, 18, '#e9e4d0'); for (let i = 0; i < 6; i++) circle(wx + 20 + rnd(i + y0) * 140, wy + 20 + rnd(i + 3) * 140, 1.6, 'rgba(255,255,255,0.7)'); } else { circle(wx + 50, wy + 60, 26, '#ffe08a'); D.glow(wx + 50, wy + 60, 90, 'rgba(255,230,150,0.5)'); }
  line([[wx + 90, wy], [wx + 90, wy + 180]], '#4a4f5e', 6); line([[wx, wy + 90], [wx + 180, wy + 90]], '#4a4f5e', 6);
  if (o.lamp !== false) { const lx = o.lampX ?? 900; line([[lx, top - 40], [lx, fy - 330]], '#2b2f3a', 3); D.grad(lx - 40, fy - 340, 80, 40, '#4a4f5e', '#2b2f3a', 12); D.glow(lx, fy - 300, 220, 'rgba(255,220,150,0.18)'); } }

// outdoors: sky, stars, moon, blurred far hills and a ground band from y = surface down
function outdoor(y0, t, surface, o = {}) { const top = y0 ? 980 : 0; const cx = K.ctx();
  D.grad(-300, top, 1680, surface - top + 10, o.sky ?? '#0e1426', o.sky2 ?? '#2e2c4a'); for (let i = 0; i < 30; i++) circle(rnd(i + y0) * 1300 - 100, top + 40 + rnd(i + 7) * (surface - top - 200), 1.6, 'rgba(255,255,255,0.45)');
  if (o.moon !== false) { circle(o.moonX ?? 860, top + 230, 30, '#e9e4d0'); D.glow(o.moonX ?? 860, top + 230, 120, 'rgba(255,240,210,0.25)'); }
  D.blurred(2, () => { cx.fillStyle = o.hill ?? '#232c44'; cx.beginPath(); cx.moveTo(-300, surface); for (let x = -300; x <= 1400; x += 40) cx.lineTo(x, surface - 70 - Math.abs(Math.sin(x / 230 + y0)) * 90); cx.lineTo(1400, surface); cx.closePath(); cx.fill(); });
  D.grad(-300, surface, 1680, 1000, o.ground ?? '#3b2a20', o.ground2 ?? '#1a120d'); for (let i = 0; i < 70; i++) line([[-280 + i * 24, surface], [-276 + i * 24, surface - 8 - rnd(i + y0) * 10]], o.grass ?? '#3f5434', 3);
  if (o.rocks) for (let i = 0; i < 40; i++) circle(rnd(i + 3) * 1300 - 100, surface + 40 + rnd(i + 11) * 500, 4 + rnd(i) * 7, 'rgba(0,0,0,0.2)'); }
// ---- props (drawn after the mono pass, in colour) ----
function desk(x, fy, w = 260) { D.shadow(x + w / 2, fy + 4, w * 0.6, 0.45); D.grad(x, fy - 150, w, 18, '#b98a5e', '#8a5a3c', 4); D.grad(x + 12, fy - 132, 14, 132, '#6b4a2f', '#3b2a20'); D.grad(x + w - 26, fy - 132, 14, 132, '#6b4a2f', '#3b2a20'); }
function chair(x, fy) { D.grad(x - 50, fy - 108, 100, 14, '#3a3f4b', '#23262e', 6); D.grad(x - 46, fy - 200, 14, 100, '#3a3f4b', '#23262e', 4); line([[x - 36, fy - 96], [x - 44, fy]], '#23262e', 6); line([[x + 36, fy - 96], [x + 44, fy]], '#23262e', 6); }
// laptop on a surface at (x, y = surface top); screen(w, h) draws inside a 150x96 screen; open 0..1
function laptop(x, y, screen, open = 1, glow = 'rgba(120,200,255,0.25)') { const c = K.ctx(); D.grad(x - 10, y - 10, 180, 12, '#adb5bd', '#6c757d', 4);
  c.save(); c.translate(x, y - 10); c.scale(1, open); D.grad(0, -110, 160, 108, '#2b2f3a', '#1a1d24', 8); c.save(); c.beginPath(); c.rect(5, -105, 150, 96); c.clip(); c.translate(5, -105); D.grad(0, 0, 150, 96, '#0f1a2a', '#0a121e'); if (open > 0.8) screen(150, 96); c.restore(); c.restore(); if (open > 0.8) D.glow(x + 80, y - 60, 140, glow); }
function couch(x, fy, col = '#7a2430') { D.shadow(x + 150, fy + 4, 200, 0.5); D.grad(x, fy - 170, 300, 90, col, '#3a1016', 22); D.grad(x - 10, fy - 100, 320, 60, '#8a2a38', '#4a1219', 16); D.grad(x - 30, fy - 130, 50, 110, col, '#3a1016', 16); D.grad(x + 280, fy - 130, 50, 110, col, '#3a1016', 16); line([[x + 10, fy - 40], [x + 10, fy]], '#2a1e1a', 6); line([[x + 290, fy - 40], [x + 290, fy]], '#2a1e1a', 6); }
function jar(x, y, fill) { D.grad(x - 34, y - 90, 68, 90, 'rgba(200,230,255,0.28)', 'rgba(200,230,255,0.12)', 12); if (fill > 0) D.grad(x - 30, y - 6 - 80 * fill, 60, 4 + 80 * fill, '#ffd43b', '#c99a1e', 8); for (let i = 0; i < Math.floor(fill * 6); i++) L.coin(x - 18 + (i % 3) * 18, y - 14 - Math.floor(i / 3) * 16 - (80 * fill - 30), 9, i); D.grad(x - 38, y - 98, 76, 12, '#adb5bd', '#6c757d', 4); line([[x - 24, y - 80], [x - 24, y - 20]], 'rgba(255,255,255,0.45)', 3); }

// ---- the frame: headline, lanes, chip, counters, lesson ----
function headline(a, b, colB) { L.label(a, 540, 290, 58, '#ffffff', { spacing: 3 }); L.label(b, 540, 360, 58, colB, { spacing: 3, glow: colB }); }
let HUD = null; // tags and counters are drawn after the zoomed scene, at a fixed size
function tag(y0, str, color) { if (HUD) return HUD.push(() => tag2(y0, str, color)); tag2(y0, str, color); }
function tag2(y0, str, color) { const top = y0 ? 1060 : 330; at(110, top, 1, () => { const w = K.textWidth(str, 22, false, 2) + 40; K.card(0, -20, w, 40, 'rgba(10,12,20,0.8)', 20, color, 3); K.T(str, w / 2, 1, 22, color, { spacing: 2 }); }); }
// a counter at the top right of a lane; value is a number (formatted as money), with a little bump whenever it changes
function counter(y0, caption, value, color, bump = 0) { if (HUD) return HUD.push(() => counter2(y0, caption, value, color, bump)); counter2(y0, caption, value, color, bump); }
function counter2(y0, caption, value, color, bump = 0) { const top = y0 ? 1060 : 330; K.T(caption, 960, top - 4, 18, '#adb5bd', { align: 'right', spacing: 3 }); at(960, top + 40, 1 + bump * 0.18, () => K.T(typeof value === 'string' ? value : (value < 0 ? '-' : '') + K.money(Math.abs(Math.round(value))), 0, 0, 48, color, { align: 'right', glow: color, blur: 16 })); }
function chip(t, beats) { let i = 0; while (i < beats.length - 1 && t >= beats[i + 1][0]) i++; const k = M.smooth(prog(t, beats[i][0], beats[i][0] + 0.35));
  const draw = (s, a, dy) => K.alpha(a, () => at(540, 852 + dy, 1, () => { const w = K.textWidth(s, 26, false, 3) + 56; K.card(-w / 2, -26, w, 52, '#0d1018', 26, GOLD, 3); K.T(s, 0, 2, 26, GOLD, { spacing: 3 }); }));
  if (i > 0 && k < 1) draw(beats[i - 1][1], 1 - k, -20 * k); draw(beats[i][1], k, 20 * (1 - k)); }
function lesson(t, t0, a, b, colB) { const k = M.smooth(prog(t, t0, t0 + 0.6)); if (k <= 0) return; L.shade('#05060a', 0.72 * k); K.alpha(k, () => { L.label(a, 540, 880 - 10 * (1 - k), 60, '#ffffff', { spacing: 3 }); L.label(b, 540, 960 - 10 * (1 - k), 60, colB, { spacing: 3, glow: colB }); });
  K.alpha(M.smooth(prog(t, t0 + 1.2, t0 + 1.8)), () => L.label('SEND THIS TO SOMEONE WHO NEEDS IT', 540, 1080, 26, '#adb5bd', { spacing: 3 })); }

// make({ cut, head: [a, b, col], beats, lessonAt, lesson: [a, b, col], draw(y0, t, fy) })
function make(o) { return { cut: o.cut, duration: o.cut, draw: (t) => {
  L.dark(960);
  L.halves(t, o.cut, (y0) => { const fy = fyOf(y0); HUD = []; const c = K.ctx(); c.save(); c.translate(540, fy - 160); c.scale(o.zoom ?? 1.22, o.zoom ?? 1.22); c.translate(-540, -(fy - 160)); o.draw(y0, t, fy); c.restore(); const h = HUD; HUD = null; h.forEach((f) => f()); });
  chip(t, o.beats); headline(...o.head);
  lesson(t, o.lessonAt, ...o.lesson);
  D.finish(t, { vignette: 0.5 }); L.watermark(); L.shade('#000000', Math.max(1 - prog(t, 0, 0.3), prog(t, o.cut - 0.4, o.cut)));
} }; }
// a value that steps up at event times, with a bump just after each step
function steps(t, times, per) { let n = 0; let last = -9; for (const x of times) if (t >= x) { n++; last = x; } return { v: n * per, bump: Math.max(0, 1 - (t - last) / 0.3) }; }
module.exports = { make, outdoor, room, desk, chair, laptop, couch, jar, tag, counter, steps, him, TOPFY, BOTFY };

// ---- 3 or 4 lanes ---------------------------------------------------------------------------------
// Lanes sit in the safe band under the headline. Each lane is designed in local units: LH tall, ground at GY;
// draw(i, t, GY, w) gets the visible width w. Tags and counters (tagN, counterN) are drawn at a fixed size.
const LH = 420; const GY = 360; let LANE = null;
function tagN(str, color) { const L0 = LANE; LANE.hud.push(() => at(56, L0.y + 26, 1, () => { const w = K.textWidth(str, 18, false, 2) + 32; K.card(0, -17, w, 34, 'rgba(10,12,20,0.82)', 17, color, 3); K.T(str, w / 2, 1, 18, color, { spacing: 2 }); })); }
function counterN(caption, value, color, bump = 0) { const L0 = LANE; LANE.hud.push(() => { K.T(caption, 1016, L0.y + 18, 15, '#adb5bd', { align: 'right', spacing: 2 }); at(1016, L0.y + 50, 1 + bump * 0.18, () => K.T(typeof value === 'string' ? value : (value < 0 ? '-' : '') + K.money(Math.abs(Math.round(value))), 0, 0, 36, color, { align: 'right', glow: color, blur: 14 })); }); }
function chipTop(t, beats) { let i = 0; while (i < beats.length - 1 && t >= beats[i + 1][0]) i++; const k = M.smooth(prog(t, beats[i][0], beats[i][0] + 0.35));
  const draw = (s, a, dx) => K.alpha(a, () => at(540 + dx, 430, 1, () => { const w = K.textWidth(s, 24, false, 3) + 52; K.card(-w / 2, -24, w, 48, '#0d1018', 24, GOLD, 3); K.T(s, 0, 2, 24, GOLD, { spacing: 3 }); }));
  if (i > 0 && k < 1) draw(beats[i - 1][1], 1 - k, -40 * k); draw(beats[i][1], k, 40 * (1 - k)); }
function makeN(o) { const n = o.n; const top = 470; const bot = 1490; const gap = 14; const h = (bot - top - gap * (n - 1)) / n; const sc = h / LH;
  return { cut: o.cut, duration: o.cut, draw: (t) => {
    L.dark(960);
    for (let i = 0; i < n; i++) { const y = top + i * (h + gap); const c = K.ctx(); LANE = { y, hud: [] };
      c.save(); c.beginPath(); c.roundRect(40, y, 1000, h, 18); c.clip(); c.translate(40, y); c.scale(sc, sc); o.draw(i, t, GY, 1000 / sc); c.restore();
      c.save(); c.strokeStyle = i === (o.hero ?? n - 1) ? 'rgba(57,255,20,0.6)' : 'rgba(255,255,255,0.14)'; c.lineWidth = 3; c.beginPath(); c.roundRect(40, y, 1000, h, 18); c.stroke(); c.restore();
      const hud = LANE.hud; LANE = null; hud.forEach((f) => f()); }
    chipTop(t, o.beats); headline(...o.head); lesson(t, o.lessonAt, ...o.lesson);
    D.finish(t, { vignette: 0.5 }); L.watermark(); L.shade('#000000', Math.max(1 - prog(t, 0, 0.3), prog(t, o.cut - 0.4, o.cut)));
  } }; }
// a simple lane backdrop in local units: wall (or sky) to the ground, floor below, an optional window
function laneBg(w, o = {}) { D.grad(0, 0, w, GY, o.wall ?? '#3a3550', o.wall2 ?? '#262338'); if (o.window !== false) { const wx = o.wx ?? w - 260; D.grad(wx - 6, 70, 152, 142, '#4a4f5e', '#2b2f3a', 6); D.grad(wx, 76, 140, 130, o.sky ?? '#0e1a36', o.sky2 ?? '#1d2a4a'); circle(wx + 100, 110, 14, '#e9e4d0'); line([[wx + 70, 76], [wx + 70, 206]], '#4a4f5e', 5); }
  D.grad(0, GY, w, LH - GY + 60, o.floor ?? '#5a4636', o.floor2 ?? '#2e231b'); for (let i = 0; i < w / 70; i++) line([[i * 70, GY], [i * 70, LH + 60]], 'rgba(0,0,0,0.25)', 2); }
Object.assign(module.exports, { makeN, laneBg, tagN, counterN, LH, GY });
