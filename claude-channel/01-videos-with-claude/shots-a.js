// Shots for chapters 1 to 3: the open loop, the dream, the honest math.
// Each shot is { draw(f), cam?, hits?, bg? } with f = { t: seconds into the shot, d: its length, k: 0..1 }.
const L = require('./lib');
const { W, H, T, E, card, line, circle, at, alpha, pop, prog, ease, easeOut, lerp, clamp, rnd, who, P, ORANGE, CREAM, MUTED, GREEN, RED, GOLD, BLUE, MINT, INK,
  BERRY, HOME, walker, words, label, terminal, post, chart, axes, thumb, clock, folder, dollar, bill, moneyRain, check, bar, wave, brick, halo, burst, kin, fmt, windowFrame } = L;

const UP = [0.05, 0.12, 0.1, 0.22, 0.2, 0.36, 0.45, 0.42, 0.6, 0.72, 0.95];
// a palm tree and beach for the "screenshot" fantasy
function beach(f, x, y, s) {
  at(x, y, s, () => {
    card(-420, -260, 840, 520, '#ffb36b', 30); const g = L.K.ctx().createLinearGradient(0, -260, 0, 60); g.addColorStop(0, '#ff8a3d'); g.addColorStop(1, '#ffd29a'); L.K.ctx().fillStyle = g; L.K.ctx().fillRect(-420, -230, 840, 290);
    circle(140, 0, 90, '#fff1c9'); card(-420, 60, 840, 70, '#3fa7d6', 0); card(-420, 130, 840, 130, '#f2d49b', 0); card(-420, 230, 840, 30, '#f2d49b', 30);
    line([[-260, 200], [-230, 20], [-250, -120]], '#6b4a2f', 22);
    for (let i = 0; i < 5; i++) { const a = -2.6 + i * 0.55 + Math.sin(f.t * 2 + i) * 0.05; line([[-250, -120], [-250 + Math.cos(a) * 150, -120 + Math.sin(a) * 90 + 40]], '#2f9e44', 20); }
  });
}
// hand-drawn laptop on a lap
function lapLaptop(x, y, s, screen) { L.laptop(x, y, s, screen); }


// ---- the show-off profile (generic photo app, no real brand) ---------------------
const D = require('../../engine/draw');
const g = () => L.K.ctx();
function sky(top, bot, h = 400) { const gr = g().createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); gr.addColorStop(1, bot); g().fillStyle = gr; g().fillRect(0, 0, 400, h); }
function guru(x, y, s, pose = 'hipHand') { who('mentor', { x, y, s, pose, expr: 'smug', still: true }); card(x - 30 * s * 2.2, y - 455 * s, 62 * s * 2.2, 20 * s * 2.2, '#111114', 6 * s); }
const PICS = {
  yacht() { sky('#5ec8f2', '#bfe9ff', 250); card(0, 240, 400, 160, '#1c7ed6', 0); for (let i = 0; i < 5; i++) line([[20 + i * 80, 300 + (i % 2) * 30], [60 + i * 80, 300 + (i % 2) * 30]], 'rgba(255,255,255,0.5)', 5);
    const c = g(); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(40, 230); c.lineTo(370, 230); c.lineTo(330, 290); c.lineTo(70, 290); c.closePath(); c.fill(); card(110, 180, 200, 52, '#f1f3f5', 10); card(160, 145, 110, 38, '#e9ecef', 10);
    for (let i = 0; i < 5; i++) card(125 + i * 36, 195, 24, 18, '#1f3346', 4); card(70, 262, 270, 8, '#1f3346', 4); guru(330, 232, 0.26, 'wave'); circle(330, 60, 34, '#fff3bf'); },
  jet() { sky('#ff9a5a', '#ffd6a5'); card(0, 330, 400, 70, '#6c757d', 0); line([[0, 362], [400, 362]], '#ffd43b', 4);
    const c = g(); c.fillStyle = '#f8f9fa'; c.beginPath(); c.moveTo(20, 250); c.quadraticCurveTo(20, 205, 90, 205); c.lineTo(330, 205); c.lineTo(390, 140); c.lineTo(395, 215); c.quadraticCurveTo(380, 262, 320, 262); c.lineTo(70, 262); c.quadraticCurveTo(20, 262, 20, 250); c.closePath(); c.fill();
    for (let i = 0; i < 6; i++) circle(110 + i * 34, 225, 8, '#1f3346'); card(40, 215, 34, 14, '#1f3346', 6); line([[150, 262], [270, 300]], '#ced4da', 14); line([[60, 262], [60, 330]], '#343a40', 6); line([[300, 262], [300, 330]], '#343a40', 6);
    for (let i = 0; i < 4; i++) card(250 - i * 0, 270 + i * 15, 40, 8, '#adb5bd', 2); guru(140, 335, 0.26); },
  lambo() { sky('#2b1055', '#ff7e5f', 330); card(0, 300, 400, 100, '#2a2a33', 0); D.supercar(g(), 210, 330, { s: 0.55, color: '#ffd43b', door: 0 }); guru(62, 335, 0.24); },
  redcar() { sky('#89f7fe', '#66a6ff', 300); card(0, 290, 400, 110, '#ced4da', 0); for (let i = 0; i < 4; i++) card(i * 110, 330, 60, 8, '#ffffff', 2); D.supercar(g(), 200, 330, { s: 0.55, color: '#e03131' }); },
  villa() { sky('#74c0fc', '#d0ebff', 240); card(30, 110, 340, 130, '#f8f9fa', 6); card(60, 140, 90, 70, '#1f3346', 4); card(180, 140, 160, 70, '#1f3346', 4); card(0, 240, 400, 160, '#e9d8a6', 0); card(40, 270, 320, 90, '#3bc9db', 30); guru(300, 300, 0.18, 'cheer'); },
  cash() { sky('#1b4332', '#081c15'); for (let i = 0; i < 7; i++) at(200, 260, 1, () => card(-120, -60, 240, 120, '#2f9e44', 10, '#1b5e2a', 5), -0.6 + i * 0.2); T('$', 200, 262, 70, '#d3f9d8'); },
  blackcar() { sky('#141517', '#343a40', 300); card(0, 300, 400, 100, '#1b1b1f', 0); D.supercar(g(), 200, 330, { s: 0.55, color: '#22252b', lights: true }); guru(330, 330, 0.18, 'crossed'); },
  watch() { sky('#f1f3f5', '#dee2e6'); card(170, 40, 60, 320, '#adb5bd', 20); circle(200, 200, 95, '#f2c14e'); circle(200, 200, 78, '#1b1b1f'); line([[200, 200], [200, 140]], '#f2c14e', 6); line([[200, 200], [240, 215]], '#f2c14e', 6); },
  orangecar() { sky('#f8f9fa', '#ced4da', 300); card(0, 300, 400, 100, '#868e96', 0); D.supercar(g(), 200, 330, { s: 0.55, color: '#ff8a3d', door: 0 }); guru(70, 330, 0.24, 'point'); },
};
const ORDER = ['lambo', 'yacht', 'jet', 'redcar', 'villa', 'cash', 'jet', 'blackcar', 'yacht', 'watch', 'orangecar', 'lambo', 'yacht', 'redcar', 'jet', 'villa', 'lambo', 'cash', 'blackcar', 'yacht', 'orangecar', 'jet', 'redcar', 'watch'];
// screen is 400x720; scroll moves everything below the top bar up
function profileScreen(f, scroll) {
  const c = g(); c.fillStyle = '#ffffff'; c.fillRect(0, 0, 400, 720);
  c.save(); c.beginPath(); c.rect(0, 80, 400, 640); c.clip(); c.translate(0, -scroll);
  c.translate(0, 16);
  // header
  circle(70, 130, 46, '#f59f00'); circle(70, 130, 41, '#ffffff'); circle(70, 130, 37, '#ffe8cc'); L.K.head('mentor', 70, 132, 0.5, 'smug'); card(46, 116, 48, 12, '#111114', 4);
  [['312', 'posts'], ['1.2M', 'followers'], ['4', 'following']].forEach(([n, l], i) => { T(n, 180 + i * 80, 118, 24, INK, { weight: 800 }); T(l, 180 + i * 80, 144, 15, '#6b7280', { weight: 600 }); });
  T('Max | AI money machine', 24, 200, 18, INK, { align: 'left', weight: 800 }); T('made $1M with AI before 25 🚀', 24, 226, 16, INK, { align: 'left', weight: 500 }); T('free course in bio 👇', 24, 250, 16, INK, { align: 'left', weight: 500 });
  card(24, 272, 170, 36, '#1c7ed6', 10); T('Follow', 109, 291, 17, '#ffffff', { weight: 800 }); card(204, 272, 172, 36, '#e9ecef', 10); T('Message', 290, 291, 17, INK, { weight: 800 });
  for (let i = 0; i < 4; i++) { circle(52 + i * 84, 350, 28, '#dee2e6'); circle(52 + i * 84, 350, 24, ['#ffd43b', '#74c0fc', '#ff8787', '#69db7c'][i]); }
  line([[0, 398], [400, 398]], '#e9ecef', 2);
  // grid
  const tw = 132; const gap = 2; const y0 = 402;
  ORDER.forEach((name, i) => { const x = (i % 3) * (tw + gap); const y = y0 + Math.floor(i / 3) * (tw + gap); if (y - scroll > 720 || y + tw - scroll < 80) return;
    c.save(); c.beginPath(); c.rect(x, y, tw, tw); c.clip(); c.translate(x, y); c.scale(tw / 400, tw / 400); PICS[name](); c.restore();
    if (i % 4 === 1) { const hk = pop(f.t, 1 + i * 0.25); if (hk > 0 && hk < 1.2) at(x + tw / 2, y + tw / 2, hk * 0.9, () => T('♥', 0, 0, 70, '#ffffff', { glow: '#ff4d6d', blur: 20 })); } });
  c.restore();
  // top bar (fixed)
  c.fillStyle = '#ffffff'; c.fillRect(0, 0, 400, 80); line([[0, 80], [400, 80]], '#e9ecef', 2);
  const hx = 200 + L.textWidth('max.money.ai', 22) * 0.5 * 0.93 + 16; T('‹', 24, 58, 34, INK, { weight: 600 }); T('max.money.ai', 200, 58, 22, INK, { weight: 800 }); circle(hx, 58, 10, '#1c7ed6'); line([[hx - 5, 58], [hx - 1, 62], [hx + 6, 54]], '#ffffff', 3);
}

module.exports = {
  // ---- 1. open loop -----------------------------------------------------------------
  '1a': { cam: { z: [1.0, 1.07], r: [0.012, -0.006] }, noSlide: true, draw(f) {
    // a show-off profile on a phone: the header, then a grid of yachts, jets and supercars scrolling past
    const scroll = Math.max(0, f.t - 1.7) * 125 + easeOut(prog(f.t, 1.7, 2.6)) * 40;
    L.phone(960, 545, 1.27, 1, () => profileScreen(f, scroll));
    const pills = [['♥  48,210 likes', 0.9, 360, 330, -0.06], ['+ 2,140 followers', 1.9, 1560, 420, 0.05], ['"how do you do it??"', 2.9, 380, 700, 0.04], ['♥  91,377 likes', 3.9, 1550, 760, -0.05]];
    pills.forEach(([str, t0, x, y, r]) => { const k = pop(f.t, t0) * (1 - prog(f.t, t0 + 2.2, t0 + 2.6)); if (k > 0) at(x, y - prog(f.t, t0, t0 + 2.6) * 40, k, () => { const w = L.textWidth(str, 36) + 70; card(-w / 2, -40, w, 80, '#ffffff', 40); T(str, 0, 2, 36, str.startsWith('♥') ? '#e8364f' : INK, { weight: 800 }); }, r); });
  } },
  '1b': { hits: [0.5], draw(f) {
    const cards = [[-560, -40, -0.08, '@laptop.life', '$42,318 / mo', BLUE, 'J'], [0, 30, 0.04, '@ai.hustle', '$27,900 / mo', ORANGE, 'A'], [560, -30, 0.07, '@no.boss.ever', '$61,045 / mo', MINT, 'N']];
    cards.forEach(([dx, dy, r, name, amount, av, ini], i) => { const k = pop(f.t, 0.15 + i * 0.35, 0.35); if (k > 0) post(960 + dx, 470 + dy + (1 - k) * 200, 0.82 * k, { name, amount, av, ini, rot: r, text: 'all thanks to claude code' }); });
    alpha(prog(f.t, 1.8, 2.1), () => words({ t: f.t - 1.8 }, ['TENS OF *THOUSANDS*', 'A MONTH?'], { size: 84, y: 900, gap: 0.08 }));
  } },
  '1c': { draw(f) {
    who(BERRY, { x: 960, y: 940, s: 1.35, pose: 'crossed', expr: 'smug', look: 0 });
    const k = pop(f.t, 1.6); L.bubble('Yeah, sure.', 1260, 360, k, { size: 70 });
    const e = prog(f.t, 0.4, 0.8); for (let i = 0; i < 3; i++) alpha(e * (0.7 - i * 0.2), () => T('?', 650 - i * 90, 330 + Math.sin(f.t * 3 + i) * 20 - i * 60, 120 - i * 20, MUTED));
  } },
  '1d': { cam: { z: [1.0, 1.25] }, draw(f) {
    // endless scroll on a phone, then the thumb stops
    const stop = 2.4; const off = f.t < stop ? f.t * 900 : stop * 900 + easeOut(prog(f.t, stop, stop + 0.5)) * 120;
    L.phone(960, 560, 1.15, 1, () => { for (let i = -1; i < 9; i++) { const y = ((i * 260 - off) % 2340 + 2340) % 2340 - 260; card(20, y + 20, 360, 220, '#eef1f6', 18); circle(60, y + 60, 22, [BLUE, ORANGE, MINT][i % 3 < 0 ? 0 : (i + 30) % 3]); card(96, y + 46, 160, 22, '#c7cedb', 8); T('$' + (20 + ((i * 7 + 30) % 9) * 6) + 'k/mo', 40, y + 140, 44, '#1b7f3a', { align: 'left', mono: true }); } });
    who(BERRY, { x: 1460, y: 1000, s: 1.1, pose: 'phone', expr: f.t > stop + 0.3 ? 'determined' : 'tired' });
    if (f.t > stop + 0.3) words({ t: f.t - stop - 0.3 }, ['*TRY IT.*'], { size: 120, x: 470, y: 520 });
  } },
  '1e': { draw(f) {
    // a big shiny "magic button" fades away; a small glowing terminal remains
    const gone = prog(f.t, 1.2, 1.8);
    alpha(1 - gone, () => at(960, 520, 1 + gone * 0.4, () => { L.button('MAGIC BUTTON', 0, 0, 640, RED, 1, 0); }));
    alpha(gone, () => { L.halo(960, 540, 520, ORANGE, 0.25); terminal({ t: f.t - 1.6 }, 560, 330, 800, 420, { prompt: 'make me a video', out: [['writing scenes...', MUTED], ['done.', MINT]], cps: 22 }); });
  } },
  '1f': { draw(f) {
    // Kai on a beanbag while a robot arm-like laptop does the work
    const sw = prog(f.t, 2.3, 2.6);
    alpha(1 - sw, () => words(f, ['THE *LAZY* WAY'], { size: 170, y: 520 }));
    alpha(sw, () => {
      who(HOME, { x: 640, y: 930, s: 1.15, pose: P.sitFloor, expr: 'smile' }); card(420, 840, 440, 110, '#5c4bd1', 55);
      L.laptop(1300, 760, 0.8, () => { L.K.ctx().fillStyle = '#0f1420'; L.K.ctx().fillRect(0, 0, 640, 400); for (let i = 0; i < 6; i++) { const k = prog(f.t, 2.6 + i * 0.25, 2.8 + i * 0.25); card(30, 30 + i * 60, 580 * k, 36, i % 2 ? ORANGE : MINT, 8); } });
      T('THE MACHINE DOES THE HEAVY LIFTING', 960, 170, 54, CREAM, { spacing: 2 });
    });
  } },
  '1g': { draw(f) {
    clock(520, 500, 1.3, f.t * 2, {});
    label('1 HOUR A DAY', 520, 820, pop(f.t, 0.4), ORANGE, 50);
    const items = ['NO CAMERA', 'NO EDITING SOFTWARE', 'NO CLIENTS'];
    items.forEach((s, i) => { const k = pop(f.t, 1.2 + i * 0.7); if (k <= 0) return; at(1320, 340 + i * 180, k, () => { card(-380, -64, 760, 128, '#151823', 26, '#2a2f42', 4); T(s, 40, 3, 44, CREAM, { spacing: 2 }); L.K.tick(-320, 0, 0.9, false); }); });
  } },
  '1h': { hits: [2.6], cam: { z: [1.0, 1.2] }, draw(f) {
    // the frame inside the frame: this video playing on a screen, getting closer
    const k = kin(f, 0.2, 2.5);
    windowFrame(960 - 760 * (0.6 + k * 0.4), 540 - 430 * (0.6 + k * 0.4), 1520 * (0.6 + k * 0.4), 860 * (0.6 + k * 0.4), 'this-video.mp4', '#0e1018');
    at(960, 560, 0.6 + k * 0.4, () => { who(BERRY, { x: -300, y: 300, s: 0.9, pose: 'point', expr: 'happy' }); T('YOU ARE HERE', 250, -40, 80, ORANGE, { glow: ORANGE }); line([[60, 0], [-80, 80]], ORANGE, 10); });
    if (f.t > 2.6) label('MADE WITH CLAUDE', 960, 950, pop(f.t, 2.6), ORANGE, 52);
  } },
  '1i': { draw(f) {
    // code on the left turns into a drawing on the right
    windowFrame(110, 230, 760, 620, 'scene.js');
    const code = ["who('berry', {", '  pose: "point",', '  expr: "happy",', '});', 'camera.push(1.2);', 'chart.grow();'];
    code.forEach((s, i) => { const k = prog(f.t, 0.3 + i * 0.35, 0.5 + i * 0.35); alpha(k, () => T(s, 160, 340 + i * 70, 40, i < 4 ? ORANGE : MINT, { mono: true, align: 'left', weight: 600 })); });
    const a = kin(f, 1.0, 1.6); line([[900, 540], [900 + 120 * a, 540]], CREAM, 10); if (a > 0.95) { line([[1000, 510], [1030, 540], [1000, 570]], CREAM, 10); }
    alpha(kin(f, 1.5, 2.0), () => { card(1080, 260, 720, 560, '#151823', 30, '#2a2f42', 4); who(BERRY, { x: 1260, y: 760, s: 0.95, pose: 'point', expr: 'happy' }); axes(1430, 380, 320, 300); chart(1430, 380, 320, 300, kin(f, 2.0, 3.6), UP, GREEN, true); });
    alpha(prog(f.t, 3, 3.4), () => T('PLAIN ENGLISH  →  VIDEO', 960, 960, 56, CREAM, { spacing: 3 }));
  } },
  '1j': { draw(f) {
    const steps = ['IDEA', 'SCRIPT', 'SCENES', 'VOICE', 'SOUND', 'RENDER'];
    steps.forEach((s, i) => { const x = 260 + i * 280; const k = pop(f.t, 0.3 + i * 0.28); if (i) line([[x - 280 + 90, 540], [x - 280 + 90 + 100 * kin(f, 0.3 + i * 0.28, 0.5 + i * 0.28), 540]], '#3a3f55', 8); if (k > 0) at(x, 540, k, () => { circle(0, 0, 90, i === 5 ? ORANGE : '#1d2130'); T(String(i + 1), 0, -8, 70, i === 5 ? INK : ORANGE); T(s, 0, 140, 36, CREAM, { spacing: 3 }); }); });
    words({ t: f.t - 0.1 }, ['STEP BY *STEP*'], { size: 90, y: 250 });
  } },
  '1k': { bg: ['#2a1416', '#0a0b10'], hits: [1.2], draw(f) {
    // a locked box with a question mark
    const k = pop(f.t, 0.2); at(960, 500, k * (1 + Math.sin(f.t * 4) * 0.015), () => { card(-260, -200, 520, 400, '#1a1d2a', 36, RED, 8); card(-60, -320, 120, 160, 'rgba(0,0,0,0)', 60, RED, 18); card(-80, -40, 160, 120, RED, 20); circle(0, 0, 18, INK); T('?', 0, -120, 120, CREAM); });
    L.halo(960, 500, 600, RED, 0.25 + Math.sin(f.t * 3) * 0.08);
    alpha(prog(f.t, 1.4, 1.8), () => T('THE ONE THING NOBODY TELLS YOU', 960, 900, 62, CREAM, { spacing: 3 }));
  } },
  '1l': { draw(f) {
    label('STICK WITH ME', 960, 170, pop(f.t, 0.2), ORANGE, 60);
    // a progress bar through the video with a question mark near the end, kept above Berry's head
    const k = kin(f, 0.6, 3.5); L.bar(360, 290, 1200, k * 0.25, { h: 30 }); circle(360 + 1200 * 0.82, 305, 34, RED); T('?', 360 + 1200 * 0.82, 307, 40, CREAM);
    who(BERRY, { x: 960, y: 1045, s: 1.15, pose: 'wave', expr: 'smile' });
  } },

  // ---- 2. the dream ---------------------------------------------------------------
  '2a': { draw(f) { words(f, ['WHAT ONLINE WORK', '*REALLY* LOOKS LIKE'], { size: 120 }); } },
  '2b': { hits: [1.6, 2.6, 3.4], draw(f) {
    who(BERRY, { x: 640, y: 980, s: 1.25, pose: 'phone', expr: 'tired' });
    const msgs = ['Quick change?', 'Can we try blue?', 'Back to the first one', 'Need it by 9am', 'Small tweak!'];
    msgs.forEach((m, i) => { const k = pop(f.t, 0.6 + i * 0.55); if (k <= 0) return; at(1320 + (i % 2) * 60, 230 + i * 150, k, () => { card(-300, -55, 600, 110, '#151823', 24, i === 3 ? RED : '#2a2f42', 4); circle(-240, 0, 30, [BLUE, ORANGE, MINT, RED, GOLD][i]); T(m, -190, 2, 38, CREAM, { align: 'left', weight: 700 }); T('11:4' + i + ' PM', 270, 2, 24, MUTED, { align: 'right', mono: true }); }, (i % 2 ? 1 : -1) * 0.02); });
  } },
  '2c': { draw(f) {
    const items = [['STOCK', ORANGE], ['SHIPPING', BLUE], ['REFUNDS', RED], ['SUPPORT', GOLD]];
    items.forEach(([s, col], i) => { const k = pop(f.t, 0.2 + i * 0.4); const y = 840 - i * 150 - (1 - k) * 200; if (k > 0) at(960 + Math.sin(i * 2) * 30, y, 1, () => { card(-260, -70, 520, 140, col, 14, INK, 6); T(s, 0, 4, 56, INK, { spacing: 4 }); }, Math.sin(i * 3) * 0.06 + Math.sin(f.t * 3 + i) * 0.01 * i); });
    who(BERRY, { x: 470, y: 960, s: 1.1, pose: 'shrug', expr: 'worried' });
  } },
  '2d': { cam: { z: [1.1, 1.0] }, draw(f) {
    const up = kin(f, 1.0, 1.8);
    thumb(960, 600 - up * 120, 1.6, { len: '9:12', views: '', color: '#2b3352' });
    L.burst(960, 480, f.t, 1.8, ORANGE);
    alpha(prog(f.t, 2.4, 2.8), () => { const v = Math.floor(lerp(0, 48210, ease(prog(f.t, 2.4, f.d)))); T(`${fmt(v)} views`, 960, 900, 70, MINT, { mono: true }); });
    alpha(1 - prog(f.t, 0.8, 1.1), () => label('MAKE IT ONCE', 960, 220, pop(f.t, 0.1), ORANGE, 54));
    alpha(prog(f.t, 1.0, 1.3), () => label('UPLOAD', 960, 220, 1, ORANGE, 54));
  } },
  '2e': { bg: ['#141a33', '#07080d'], draw(f) {
    for (let i = 0; i < 60; i++) circle(rnd(i) * W, rnd(i + 7) * 500, 2 + rnd(i + 3) * 2, `rgba(255,255,255,${0.3 + 0.5 * Math.abs(Math.sin(f.t + i))})`);
    circle(1600, 200, 80, '#f8f1d8'); circle(1640, 180, 70, '#141a33');
    // the bed, side on: headboard, legs, mattress
    card(250, 520, 46, 370, '#5a3e2e', 14); card(1080, 700, 36, 190, '#5a3e2e', 12); card(280, 860, 30, 40, '#3d2a1f', 6); card(1060, 860, 30, 40, '#3d2a1f', 6);
    card(290, 760, 810, 100, '#e9e6f5', 20);
    // nightstand with a phone that lights up
    card(1150, 760, 170, 140, '#4a3326', 12); card(1190, 735, 90, 26, '#111114', 8); if (Math.sin(f.t * 2.2) > 0.6) { card(1194, 738, 82, 20, '#9fd8ff', 6); }
    // pillow and head
    L.K.ctx().fillStyle = '#ffffff'; L.K.ctx().beginPath(); L.K.ctx().ellipse(410, 720, 120, 52, -0.06, 0, Math.PI * 2); L.K.ctx().fill();
    L.K.head(HOME, 420, 660, 0.82, 'sleep', 0.2);
    // duvet over the body, breathing
    const br = Math.sin(f.t * 1.7) * 5; const g = L.K.ctx();
    g.fillStyle = '#3f5fbf'; g.beginPath(); g.moveTo(470, 770); g.lineTo(470, 712 - br * 0.4); g.bezierCurveTo(560, 650 - br, 760, 655 - br, 840, 700 - br * 0.5); g.bezierCurveTo(900, 690, 960, 668, 1010, 690); g.quadraticCurveTo(1060, 712, 1060, 770); g.closePath(); g.fill();
    g.fillStyle = '#5a78d6'; g.beginPath(); g.moveTo(470, 712 - br * 0.4); g.quadraticCurveTo(500, 700 - br * 0.6, 520, 714 - br * 0.4); g.lineTo(520, 770); g.lineTo(470, 770); g.closePath(); g.fill(); // folded edge
    g.fillStyle = 'rgba(255,255,255,0.12)'; for (let i = 0; i < 5; i++) g.fillRect(560 + i * 90, 720, 40, 40);
    card(470, 760, 590, 18, '#33509f', 8);
    for (let i = 0; i < 3; i++) alpha(0.5 + 0.5 * Math.sin(f.t * 2 + i), () => T('z', 500 + i * 55, 540 - i * 60 - (f.t * 20 % 40), 44 + i * 14, CREAM));
    const v = 2 + f.t * 3.2; at(1350, 520, 1, () => { card(-300, -150, 600, 300, '#0d0f16', 30, MINT, 6); T('AD REVENUE', 0, -80, 36, MUTED, { spacing: 6 }); T(`$${v.toFixed(2)}`, 0, 30, 110, MINT, { mono: true, glow: MINT }); });
  } },
  '2f': { draw(f) {
    const a = ['NO BOSS', 'NO CLIENTS', 'NO DEADLINES'];
    a.forEach((s, i) => { const k = pop(f.t, 0.2 + i * 0.45); if (k <= 0) return; at(960, 330 + i * 190, k, () => { T(s, 0, 0, 110, CREAM); const sk = kin({ t: f.t }, 0.5 + i * 0.45, 0.8 + i * 0.45); const w = L.textWidth(s, 110); line([[-w / 2 - 20, 10], [-w / 2 - 20 + (w + 40) * sk, -10]], ORANGE, 14); }); });
    alpha(prog(f.t, 2.4, 2.8), () => T('(except the ones you set)', 960, 930, 46, MUTED, { weight: 700 }));
  } },
  '2g': { cam: { z: [1.0, 1.06] }, draw(f) {
    // three little worlds, each drawn inside its own box: kitchen, train, abroad
    const c = L.K.ctx(); const BX = [90, 690, 1290]; const TOP = 240; const BW = 540; const BH = 520;
    const grad = (y0, y1, a, b) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
    const box = (i, name, scene) => { const k = pop(f.t, 0.1 + i * 0.3); if (k <= 0) return; const cx = BX[i] + BW / 2;
      at(cx, TOP + BH / 2, k, () => { c.save(); c.translate(-cx, -(TOP + BH / 2));
        card(BX[i] + 10, TOP + 14, BW, BH, 'rgba(0,0,0,0.35)', 30);
        c.save(); c.beginPath(); c.roundRect(BX[i], TOP, BW, BH, 30); c.clip(); scene(BX[i]); c.restore();
        c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 8; c.beginPath(); c.roundRect(BX[i], TOP, BW, BH, 30); c.stroke();
        c.restore(); });
      alpha(k, () => T(name, cx, 820, 44, MUTED, { spacing: 6 })); };
    const screen = (glow) => () => { c.fillStyle = '#10151f'; c.fillRect(0, 0, 640, 400); c.fillStyle = glow; for (let r = 0; r < 6; r++) c.fillRect(40, 40 + r * 55, 200 + rnd(r) * 300, 22); };
    // kitchen: window with morning sun, cabinets, counter, steaming mug
    box(0, 'KITCHEN', (x) => {
      c.fillStyle = '#f3e2c4'; c.fillRect(x, TOP, BW, BH); c.fillStyle = '#e7cfa8'; for (let i = 0; i < 12; i++) c.fillRect(x + i * 46, TOP, 3, BH);
      card(x + 40, 290, 170, 140, grad(290, 430, '#9fd8ff', '#ffe3a8'), 6, '#ffffff', 10); circle(x + 160, 330, 26, '#ffd43b'); line([[x + 125, 290], [x + 125, 430]], '#ffffff', 8);
      card(x + 30, 430, 190, 14, '#ffffff', 4); card(x + 60, 400, 34, 32, '#c0703f', 6); circle(x + 77, 392, 20, '#2f9e44'); circle(x + 64, 384, 12, '#37b24d');
      for (let i = 0; i < 2; i++) { card(x + 300 + i * 110, 275, 100, 110, '#9a6a45', 8, '#6b4a2f', 5); circle(x + 300 + i * 110 + (i ? 16 : 84), 345, 6, '#e9d5b5'); }
      c.fillStyle = '#d9c3a0'; c.fillRect(x, 690, BW, BH); for (let i = 0; i < 6; i++) line([[x + i * 100, 690], [x + i * 100 - 40, TOP + BH]], 'rgba(0,0,0,0.08)', 4);
      card(x + 270, 560, 290, 140, '#7a4f33', 6, '#5a3825', 5); card(x + 255, 548, 300, 20, '#efe6d8', 6, '#cbbba3', 4);
      for (let i = 0; i < 2; i++) { card(x + 285 + i * 140, 585, 120, 95, '#8a5a3c', 6, '#5a3825', 4); circle(x + 345 + i * 140, 600, 5, '#e9d5b5'); }
      card(x + 450, 505, 48, 44, '#e03131', 14); line([[x + 498, 515], [x + 516, 505]], '#e03131', 8);
      card(x + 290, 522, 30, 28, '#ffffff', 6, '#cbbba3', 3); for (let i = 0; i < 2; i++) line([[x + 298 + i * 12, 515], [x + 294 + i * 12 + Math.sin(f.t * 4 + i) * 6, 495], [x + 300 + i * 12, 478]], 'rgba(255,255,255,0.8)', 4);
      who(BERRY, { x: x + 150, y: 700, s: 0.58, pose: P.type, expr: 'smile' });
      L.laptop(x + 395, 548, 0.17, screen('#ffb066'));
    });
    // train: window with the countryside sliding past, seats, luggage rack
    box(1, 'TRAIN', (x) => {
      c.fillStyle = '#dfe6ee'; c.fillRect(x, TOP, BW, BH);
      card(x + 20, 255, BW - 40, 16, '#9aa6b5', 8); for (let i = 0; i < 6; i++) line([[x + 40 + i * 92, 271], [x + 40 + i * 92, 290]], '#9aa6b5', 4);
      c.save(); c.beginPath(); c.roundRect(x + 24, 300, BW - 48, 170, 18); c.clip();
      c.fillStyle = grad(300, 470, '#7cc4f2', '#d8f1ff'); c.fillRect(x, 300, BW, 170);
      const sc = (f.t * 260) % 400; for (let i = -1; i < 4; i++) { c.fillStyle = '#7fbf6a'; c.beginPath(); c.ellipse(x + i * 400 - sc + 150, 470, 260, 80, 0, Math.PI, 0); c.fill(); }
      const sc2 = (f.t * 620) % 300; for (let i = -1; i < 4; i++) { const px = x + i * 300 - sc2 + 100; line([[px, 360], [px, 470]], '#5c6470', 8); c.fillStyle = '#4e9a43'; c.beginPath(); c.arc(px + 140, 440, 34, 0, Math.PI * 2); c.fill(); }
      c.restore();
      for (let i = 1; i < 3; i++) card(x + 24 + i * ((BW - 48) / 3) - 6, 300, 12, 170, '#c5ced9', 4);
      c.strokeStyle = '#c5ced9'; c.lineWidth = 10; c.beginPath(); c.roundRect(x + 24, 300, BW - 48, 170, 18); c.stroke();
      c.fillStyle = '#5b6270'; c.fillRect(x, 700, BW, BH);
      card(x + 20, 470, 110, 240, '#2f5d8a', 26, '#24486b', 5); card(x + 420, 470, 110, 240, '#2f5d8a', 26, '#24486b', 5); card(x + 30, 480, 90, 40, '#e9eef5', 10); card(x + 430, 480, 90, 40, '#e9eef5', 10);
      who(BERRY, { x: x + 210, y: 705, s: 0.58, pose: P.type, expr: 'smile' });
      card(x + 300, 575, 150, 14, '#8d99a8', 6); card(x + 368, 589, 14, 120, '#8d99a8', 4);
      L.laptop(x + 375, 575, 0.15, screen('#7cc4f2'));
    });
    // abroad: sunset over the sea, a palm and a little cafe table
    box(2, 'ABROAD', (x) => {
      c.fillStyle = grad(TOP, 520, '#ff7a59', '#ffd08a'); c.fillRect(x, TOP, BW, BH); circle(x + 380, 470, 60, '#fff3c4');
      c.fillStyle = grad(480, 600, '#2b8bc6', '#1f5f8f'); c.fillRect(x, 480, BW, 130); for (let i = 0; i < 7; i++) { const wy = 500 + i * 15; const wx = (f.t * 30 + i * 70) % BW; line([[x + wx, wy], [x + wx + 50, wy]], 'rgba(255,255,255,0.45)', 3); }
      c.fillStyle = '#f2d49b'; c.fillRect(x, 600, BW, BH); c.fillStyle = '#e6c27f'; for (let i = 0; i < 20; i++) circle(x + rnd(i) * BW, 620 + rnd(i + 3) * 130, 4, '#e2bd78');
      line([[x + 480, 700], [x + 470, 520], [x + 490, 340]], '#7a5232', 22);
      for (let i = 0; i < 6; i++) { const a = -2.9 + i * 0.6 + Math.sin(f.t * 2 + i) * 0.05; line([[x + 490, 340], [x + 490 + Math.cos(a) * 120, 340 + Math.sin(a) * 70 + 35]], '#2f9e44', 16); }
      line([[x + 330, 700], [x + 330, 430]], '#ececec', 8);
      c.save(); c.translate(x + 330, 430); for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#ffffff' : '#e03131'; c.beginPath(); c.moveTo(0, -60); c.lineTo(-130 + i * 43.3, 10); c.lineTo(-130 + (i + 1) * 43.3, 10); c.closePath(); c.fill(); } c.restore();
      who(BERRY, { x: x + 170, y: 705, s: 0.58, pose: P.type, expr: 'smile' });
      card(x + 260, 585, 150, 14, '#f8f8f8', 6, '#bbbbbb', 3); card(x + 328, 599, 14, 110, '#bbbbbb', 4);
      card(x + 270, 560, 24, 24, '#ffffff', 5, '#cccccc', 2); circle(x + 282, 560, 9, '#6b4a2f');
      L.laptop(x + 350, 585, 0.15, screen('#ffd08a'));
    });
    alpha(prog(f.t, 2.4, 2.8), () => T('MONDAY 9AM  ·  SATURDAY 11PM', 960, 160, 52, CREAM, { spacing: 3 }));
  } },
  '2h': { hits: [2.8], draw(f) {
    who(BERRY, { x: 460, y: 960, s: 1.0, pose: 'cheer', expr: 'happy' });
    const fall = easeOut(prog(f.t, 2.6, 3.0));
    for (let r = 0; r < 6; r++) for (let cc = 0; cc < 5; cc++) { const off = r % 2 ? 60 : 0; brick(900 + cc * 180 - off, 980 - (r + 1) * 110 - (1 - fall) * (900 + r * 80), 175, 105, '#a8553a'); }
  } },
  '2i': { draw(f) {
    const labs = ['ANIMATION', 'EDITING', 'SOUND DESIGN', 'YEARS', '$$$'];
    for (let r = 0; r < 6; r++) for (let cc = 0; cc < 7; cc++) { const off = r % 2 ? 90 : 0; const idx = r * 7 + cc; const lab = [9, 17, 24, 30, 37].includes(idx) ? labs[[9, 17, 24, 30, 37].indexOf(idx)] : null; const k = pop(f.t, 0.1 + idx * 0.02); if (k > 0) at(260 + cc * 230 - off + 115, 1000 - (r + 1) * 140 + 70, k, () => brick(-112, -67, 225, 135, lab ? '#c2410c' : '#8f4632', lab)); }
    who(BERRY, { x: 1720, y: 1000, s: 0.75, pose: 'slump', expr: 'sad' });
  } },
  '2i2': { bg: ['#1a1b22', '#0a0b10'], draw(f) {
    const walk = kin(f, 0.4, 3.5);
    for (let r = 0; r < 6; r++) for (let cc = 0; cc < 4; cc++) brick(1100 + cc * 200 - (r % 2 ? 100 : 0), 1000 - (r + 1) * 130, 195, 125, '#6f3a2a');
    L.K.grey(() => walker({ x: 900 - walk * 700, y: 1000, s: 1.0, dist: walk * 700, dir: -1, expr: 'sad' }));
    alpha(prog(f.t, 2, 2.4), () => T('MOST PEOPLE GAVE UP HERE', 600, 220, 62, MUTED, { spacing: 3 }));
  } },
  '2j': { hits: [0.5], draw(f) {
    const fall = prog(f.t, 0.3, 1.8);
    for (let r = 0; r < 6; r++) for (let cc = 0; cc < 7; cc++) { const idx = r * 7 + cc; const d = clamp(fall * 2 - rnd(idx) * 0.8); const y = 1000 - (r + 1) * 140 + d * d * 900; at(260 + cc * 230 - (r % 2 ? 90 : 0) + 115, y + 70, 1, () => brick(-112, -67, 225, 135, '#8f4632'), d * (rnd(idx + 3) - 0.5) * 3); }
    alpha(prog(f.t, 1.6, 2.0), () => { L.halo(960, 520, 600, ORANGE, 0.3); words({ t: f.t - 1.6 }, ["LET'S TALK", '*MONEY.*'], { size: 130 }); T('honestly', 1420, 720, 50, MUTED, { weight: 700 }); });
  } },

  // ---- 3. the math ------------------------------------------------------------------
  '3a': { draw(f) {
    words(f, ['*RPM*'], { size: 300, y: 380, box: true });
    const ex = [['R', 'REVENUE'], ['P', 'PER'], ['M', 'MILLE (1,000 VIEWS)']]; ex.forEach(([a, b], i) => { const k = pop(f.t, 1.0 + i * 0.5); if (k > 0) at(960, 650 + i * 100, k, () => { T(a, -300, 0, 70, ORANGE, { align: 'left' }); T(b, -220, 0, 60, CREAM, { align: 'left' }); }); });
  } },
  '3a2': { draw(f) {
    // a pie: YouTube keeps a slice, the creator gets the rest
    const k = kin(f, 0.3, 1.6); const c2 = L.K.ctx(); const cx = 700; const cy = 520;
    c2.fillStyle = '#2a2f42'; c2.beginPath(); c2.arc(cx, cy, 280, 0, Math.PI * 2); c2.fill();
    c2.fillStyle = MINT; c2.beginPath(); c2.moveTo(cx, cy); c2.arc(cx, cy, 280, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.55 * k); c2.closePath(); c2.fill();
    alpha(prog(f.t, 1.5, 1.9), () => { T('YOU', 1140, 420, 80, MINT, { align: 'left' }); T('YOUTUBE', 1140, 640, 80, '#8a90a6', { align: 'left' }); line([[1110, 420], [940, 400]], MINT, 6); line([[1110, 640], [920, 690]], '#8a90a6', 6); });
    alpha(prog(f.t, 2.6, 3.0), () => T('RPM = WHAT YOU ACTUALLY KEEP', 960, 940, 56, CREAM, { spacing: 2 }));
  } },
  '3b': { cam: { z: [1.0, 1.08], r: [-0.02, 0.02] }, draw(f) {
    // a needle swinging wildly
    const a = Math.sin(f.t * 3.2) * 1.1; at(960, 700, 1, () => { const c2 = L.K.ctx(); for (const [col, s0, s1] of [[RED, 0, 0.33], [GOLD, 0.33, 0.66], [MINT, 0.66, 1]]) { c2.strokeStyle = col; c2.lineWidth = 60; c2.beginPath(); c2.arc(0, 0, 380, Math.PI + s0 * Math.PI, Math.PI + s1 * Math.PI); c2.stroke(); } line([[0, 0], [Math.sin(a) * 330, -Math.cos(a) * 330]], CREAM, 16); circle(0, 0, 30, CREAM); T('$', -440, 30, 60, RED); T('$$$', 450, 30, 60, MINT); });
    words(f, ['ALL OVER THE *PLACE*'], { size: 90, y: 180 });
  } },
  '3c': { draw(f) {
    // bars for niches
    const data = [['GAMING', 2, '#868e96'], ['VLOGS', 4, BLUE], ['EDUCATION', 9, GOLD], ['TECH', 18, ORANGE], ['FINANCE', 30, MINT]];
    axes(300, 200, 1320, 640);
    data.forEach(([n, v, col], i) => { const k = kin(f, 0.3 + i * 0.35, 1.0 + i * 0.35); const h = (v / 32) * 600 * k; const x = 380 + i * 250; card(x, 840 - h, 170, h, col, 14); T(n, x + 85, 890, 32, CREAM, { spacing: 2 }); if (k > 0.5) T(`$${Math.round(v * k)}`, x + 85, 840 - h - 40, 50, col, { mono: true }); });
    T('RPM BY NICHE (rough examples)', 960, 140, 40, MUTED, { spacing: 4 });
  } },
  '3c2': { draw(f) {
    who(BERRY, { x: 420, y: 950, s: 1.0, pose: P.think, expr: 'neutral' });
    const kinds = [['Bank', MINT, '$$$'], ['Software', BLUE, '$$$'], ['Candy', GOLD, '$']];
    kinds.forEach(([n, col, p], i) => { const k = pop(f.t, 0.5 + i * 0.5); if (k <= 0) return; at(1250, 300 + i * 220, k, () => { card(-380, -80, 760, 160, '#151823', 26, col, 5); T(`${n} ad`, -330, 2, 52, CREAM, { align: 'left' }); T(p, 330, 2, 64, col, { align: 'right', mono: true }); }); });
    alpha(prog(f.t, 2.6, 3), () => T("IT'S ABOUT WHO'S WATCHING", 960, 980, 50, ORANGE, { spacing: 3 }));
  } },
  '3d': { hits: [0.3], draw(f) { const k = pop(f.t, 0.1); at(960, 500, k, () => { card(-240, -320, 480, 640, '#20232f', 40, '#3a3f55', 6); card(-190, -270, 380, 140, '#0d2a1a', 18); T('0', 160, -200, 90, GREEN, { mono: true, align: 'right' }); for (let r = 0; r < 4; r++) for (let cc = 0; cc < 3; cc++) card(-190 + cc * 130, -90 + r * 100, 110, 80, r === 3 && cc === 2 ? ORANGE : '#343a4f', 16); }, Math.sin(f.t * 2) * 0.03); words({ t: f.t - 0.6 }, ['QUICK *MATH*'], { size: 90, y: 960 }); } },
  '3e': { hits: [3.6], draw(f) {
    const rows = [['50,000', 'VIEWS'], ['÷ 1,000', ''], ['× $30', 'RPM']];
    rows.forEach(([a, b], i) => { const k = pop(f.t, 0.3 + i * 0.9); if (k > 0) at(700, 260 + i * 150, k, () => { T(a, 0, 0, 100, CREAM, { mono: true, align: 'right' }); T(b, 30, 6, 44, MUTED, { align: 'left', spacing: 4 }); }); });
    const lk = kin(f, 2.9, 3.3); line([[300, 700], [300 + 540 * lk, 700]], CREAM, 8);
    if (f.t > 3.4) { const v = lerp(0, 1500, easeOut(prog(f.t, 3.4, 4.4))); at(700, 820, pop(f.t, 3.4), () => T(`$${fmt(v)}`, 0, 0, 150, GREEN, { mono: true, align: 'right', glow: GREEN })); L.burst(560, 820, f.t, 4.4, GREEN); }
    alpha(prog(f.t, 4.6, 5), () => thumb(1440, 520, 1.3, { len: '10:24', views: 'ONE VIDEO', color: '#2b3352' }));
    alpha(prog(f.t, 4.2, 4.8), () => moneyRain(f.t, 14, 3, 0.5));
  } },
  '3f': { draw(f) {
    who(BERRY, { x: 960, y: 980, s: 1.25, pose: 'stand', expr: 'neutral' });
    alpha(prog(f.t, 0.6, 1), () => { T('$30', 960, 260, 140, MUTED, { mono: true }); const k = kin(f, 1.4, 1.8); line([[860, 300], [860 + 200 * k, 220]], RED, 16); });
    alpha(prog(f.t, 2.0, 2.4), () => T('MOST CHANNELS: NOT HERE', 960, 120, 48, CREAM, { spacing: 3 }));
  } },
  '3g': { draw(f) {
    const v1 = lerp(0, 200, easeOut(prog(f.t, 1.4, 2.6))); const v2 = lerp(0, 500, easeOut(prog(f.t, 1.4, 2.6)));
    label('$4 – $10 RPM', 960, 220, pop(f.t, 0.3), GOLD, 56); T('50,000 VIEWS  =', 960, 420, 70, CREAM);
    at(960, 620, pop(f.t, 1.2), () => T(`$${fmt(v1)} – $${fmt(v2)}`, 0, 0, 170, GREEN, { mono: true, glow: GREEN }));
    alpha(prog(f.t, 3.4, 3.8), () => T('still real money, from one video', 960, 860, 48, MUTED, { weight: 700 }));
  } },
  '3h': { cam: { z: [1.0, 1.1], x: [80, -80] }, draw(f) {
    axes(220, 260, 1480, 560); const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const pts = [0.05, 0.5, 0.42, 0.36, 0.33, 0.3, 0.3, 0.28, 0.29, 0.27, 0.27, 0.26]; const k = kin(f, 0.4, f.d * 0.85);
    months.forEach((m, i) => T(m, 220 + (i / 11) * 1480, 870, 28, MUTED, { weight: 700 }));
    const n = 11 * k; for (let i = 0; i <= n; i++) card(220 + (i / 11) * 1480 - 40, 820 - pts[i] * 560, 80, pts[i] * 560, 'rgba(61,220,151,0.75)', 10);
    T('ONE VIDEO, STILL EARNING', 960, 170, 54, CREAM, { spacing: 3 });
  } },
  '3i': { draw(f) {
    const n = Math.min(20, Math.floor(lerp(1, 21, ease(prog(f.t, 0.8, 3.2)))));
    for (let i = 0; i < n; i++) { const x = 330 + (i % 5) * 315; const y = 200 + Math.floor(i / 5) * 165; thumb(x, y, 0.62 * pop(f.t, 0.8 + i * 0.12), { color: ['#2b3352', '#3a2a48', '#1f3346', '#3b2a22'][i % 4] }); }
    const v = n * 350; at(960, 900, 1, () => { card(-380, -60, 760, 120, '#0d0f16', 26, MINT, 5); T(`≈ $${fmt(v)} / mo`, 0, 4, 70, MINT, { mono: true }); });
  } },
  '3j': { bg: ['#2a1416', '#0a0b10'], hits: [0.4], draw(f) { words(f, ["THERE'S ONE", '*CATCH.*'], { size: 150, hi: RED }); } },
  '3k': { draw(f) {
    label('YOUTUBE PARTNER PROGRAM', 960, 200, pop(f.t, 0.2), ORANGE, 50);
    const k1 = ease(prog(f.t, 1.4, 5.0)); const k2 = ease(prog(f.t, 2.4, 6.5));
    L.bar(360, 440, 1200, k1, { label: 'SUBSCRIBERS', value: `${fmt(k1 * 1000)} / 1,000`, col: ORANGE, h: 60 });
    L.bar(360, 680, 1200, k2, { label: 'WATCH HOURS (12 MONTHS)', value: `${fmt(k2 * 4000)} / 4,000`, col: BLUE, h: 60 });
    if (k1 > 0.99) L.K.tick(1640, 470, 1); if (k2 > 0.99) L.K.tick(1640, 710, 1);
  } },
  '3l': { draw(f) {
    // a calendar filling with ticks
    at(960, 560, 1, () => { card(-560, -380, 1120, 760, '#151823', 30, '#2a2f42', 5); card(-560, -380, 1120, 110, ORANGE, 30); T('A HABIT, NOT A LUCKY VIDEO', 0, -324, 46, INK, { spacing: 3 }); for (let i = 0; i < 28; i++) { const x = -450 + (i % 7) * 150; const y = -180 + Math.floor(i / 7) * 135; L.K.ctx().strokeStyle = '#2a2f42'; L.K.ctx().lineWidth = 4; L.K.ctx().strokeRect(x - 60, y - 55, 120, 110); if (i % 3 === 0 && pop(f.t, 0.3 + i * 0.1) > 0) at(x, y, pop(f.t, 0.3 + i * 0.1), () => thumb(0, 0, 0.24, { color: '#2b3352' })); } });
  } },
  '3m': { draw(f) { words(f, ['WHAT KIND OF VIDEOS', 'SHOULD YOU *MAKE?*'], { size: 116 }); const q = pop(f.t, 2.2); at(1640, 260, q, () => T('?', 0, 0, 220, ORANGE, { glow: ORANGE }), Math.sin(f.t * 3) * 0.1); } },
};
