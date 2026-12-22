// Video 03 shots, chapters 1 to 3: one cent, how YouTube pays, the best part.
// Each shot is { draw(f), cam?, hits?, bg? } with f = { t, d, k, at(phrase) }.
const L = require('../01-videos-with-claude/lib');
const { T, card, line, circle, at, alpha, pop, prog, easeOut, lerp, clamp, rnd, who, P, ORANGE, CREAM, MUTED, GREEN, RED, GOLD, BLUE, MINT, INK,
  BERRY, words, label, chart, axes, thumb, bill, moneyRain, halo, burst, kin, fmt } = L;
const X = require('./helpers');
const { coin, player, adCard, codeWin, faceless, centCounter, claudeTile, labsTile, scriptPage, CROWD } = X;

// a big click cursor
function cursor(x, y, s, press = 0) { at(x, y, s * (1 - press * 0.15), () => { const c = L.K.ctx(); c.fillStyle = CREAM; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 150); c.lineTo(38, 116); c.lineTo(66, 176); c.lineTo(92, 164); c.lineTo(64, 106); c.lineTo(112, 106); c.closePath(); c.fill(); c.stroke(); }); }

module.exports = {
  // ---- 1. one cent ------------------------------------------------------------------------
  '1a': { bg: ['#2b1d12', '#0a0b10'], cam: { z: [1.0, 1.12] }, draw(f) {
    const k = pop(f.t, 0, 0.25); if (k > 0) at(960, 470, k, () => { card(-430 + 12, -110 + 16, 860, 220, 'rgba(0,0,0,0.4)', 60); card(-430, -110, 860, 220, f.t > 0.62 ? '#c2410c' : ORANGE, 60); T('CLICK HERE', 0, 6, 110, INK, { spacing: 6 }); });
    const mv = easeOut(prog(f.t, 0.05, 0.55)); const press = prog(f.t, 0.55, 0.62) * (1 - prog(f.t, 0.68, 0.82)); cursor(lerp(1600, 1080, mv), lerp(1000, 500, mv), 1, press);
    burst(960, 470, f.t, 0.62, ORANGE, 16, 520);
    const k2 = pop(f.t, f.at('one cent')); if (k2 > 0) at(960, 800, k2, () => T('+$0.01', 0, 0, 150, MINT, { mono: true, glow: MINT, blur: 30 }));
  } },
  '1b': { draw(f) {
    const k = pop(f.t, 0.1); if (k > 0) coin(960, 420, 1.5 * k, f.t * 0.8);
    const w = pop(f.t, f.at('need your wallet')); if (w > 0) at(960, 720, w, () => T('NO WALLET', 0, 0, 96, CREAM, { spacing: 6 }));
    const p = f.at('pressing play'); const kp = pop(f.t, p); if (kp > 0) player(400, 560, 0.55 * kp, () => faceless(320, 180, 1.4, f.t, 1), { play: f.t < p + 0.5 });
    const m = f.at('in the creator'); const fall = easeOut(prog(f.t, m, m + 0.8)); if (f.t > m) { coin(lerp(960, 1500, fall), lerp(420, 760, fall), lerp(1.5, 0.35, fall), f.t); who(BERRY, { x: 1560, y: 1000, s: 0.85, pose: 'cheer', expr: 'happy' }); }
  } },
  '1c': { draw(f) {
    const items = [['MAYBE A CENT', f.at('Maybe a cent')], ['MAYBE LESS', f.at('Maybe less')]]; items.forEach(([s, t0], i) => { const k = pop(f.t, t0); if (k > 0) at(560 + i * 800, 300, k, () => { card(-300, -70, 600, 140, '#151823', 28, i ? MUTED : ORANGE, 5); T(s, 0, 3, 58, CREAM, { spacing: 3 }); }); });
    const r = f.at('real money'); const kr = pop(f.t, r); if (kr > 0) { coin(960, 640, 0.9 * kr, 0); at(960, 900, kr, () => T('REAL MONEY', 0, 0, 80, MINT, { spacing: 5, glow: MINT, blur: 20 })); }
    const q = f.at('come from somewhere'); if (f.t > q) at(1500, 640, pop(f.t, q), () => T('?', 0, 0, 220, GOLD, { glow: GOLD, blur: 30 }));
  } },
  '1d': { draw(f) {
    who(CROWD[1], { x: 620, y: 1000, s: 1.1, pose: 'phone', expr: 'happy' });
    const k = pop(f.t, f.at("You don't pay")); if (k > 0) at(1280, 420, k, () => { card(-300, -150, 600, 300, '#151823', 30, MINT, 6); L.K.ctx().globalAlpha = 1; T('YOU PAY', 0, -50, 60, MUTED, { spacing: 4 }); T('$0.00', 0, 50, 110, MINT, { mono: true }); });
    const k2 = pop(f.t, f.at('not coming from you')); if (k2 > 0) at(1280, 790, k2, () => T('NOT FROM YOU', 0, 0, 64, CREAM, { spacing: 4 }));
  } },
  '1e': { draw(f) {
    // ads → platform → creator
    const k1 = pop(f.t, f.at('Companies pay')); if (k1 > 0) [0, 1, 2].forEach((i) => adCard(330, 270 + i * 260, 0.6 * k1, { kind: i, col: [BLUE, RED, MINT][i], name: ['DRINK', 'DRIVE', 'PHONE'][i] }));
    const k2 = pop(f.t, f.at('pay YouTube')); if (k2 > 0) at(960, 540, k2, () => { card(-200, -140, 400, 280, '#151823', 40, RED, 6); card(-80, -56, 160, 112, RED, 30); const c = L.K.ctx(); c.fillStyle = CREAM; c.beginPath(); c.moveTo(-24, -34); c.lineTo(36, 0); c.lineTo(-24, 34); c.closePath(); c.fill(); T('PLATFORM', 0, 100, 30, MUTED, { spacing: 4 }); });
    const flow = (a, b, t0, col) => { for (let i = 0; i < 5; i++) { const p = ((f.t - t0) * 0.9 + i / 5) % 1; if (f.t > t0) bill(lerp(a[0], b[0], p), lerp(a[1], b[1], p), 0.35, 0.1); } };
    flow([480, 540], [760, 540], f.at('pay YouTube') + 0.2); flow([1160, 540], [1440, 540], f.at('shares that money') + 0.1);
    const k3 = pop(f.t, f.at('shares that money')); if (k3 > 0) { who(BERRY, { x: 1600, y: 860, s: 0.75, pose: 'cheer', expr: 'happy' }); label('CREATOR', 1600, 950, k3, MINT, 36); }
  } },
  '1f': { bg: ['#14202e', '#0a0b10'], cam: { z: [1.0, 1.15] }, draw(f) { words(f, ['WHY THIS', 'MATTERS TO *YOU.*'], { size: 140, start: f.at('why that') }); } },
  '1g': { draw(f) {
    const n = 24; for (let i = 0; i < n; i++) { const x = 220 + (i % 8) * 210; const y = 260 + Math.floor(i / 8) * 260; const k = pop(f.t, 0.1 + i * 0.05); if (k > 0) at(x, y, k * 0.42, () => { thumb(0, 0, 1, { color: ['#273049', '#2b3d2f', '#3d2b2b', '#2f2b3d'][i % 4], scene: () => faceless(0, 0, 0.55, f.t, i) }); if (f.t > f.at('every single day') + i * 0.04) coin(170, -90, 0.5, f.t + i * 0.3); }); }
    const k = pop(f.t, f.at('never show their face')); if (k > 0) label('NO FACE NEEDED', 960, 1000, k, ORANGE, 46);
  } },
  '1h': { draw(f) {
    const steps = [['HOW YOUTUBE PAYS', f.at('how YouTube')], ['WHAT ONE VIEW IS WORTH', f.at('how much one view')]];
    steps.forEach(([s, t0], i) => { const k = pop(f.t, t0); if (k > 0) at(1180, 380 + i * 240, k, () => { card(-460, -80, 920, 160, '#151823', 30, [ORANGE, MINT][i], 6); card(-460, -80, 120, 160, [ORANGE, MINT][i], 30); T(String(i + 1), -400, 4, 80, INK); T(s, 60, 4, 50, CREAM, { spacing: 3 }); }); });
    who(BERRY, { x: 420, y: 1000, s: 1.05, pose: 'point', expr: 'happy' });
  } },
  '1i': { draw(f) {
    const k = pop(f.t, 0.15); if (k > 0) player(960, 470, 1.25 * k, () => { const c = L.K.ctx(); c.save(); c.scale(0.33, 0.33); c.fillStyle = '#1b1e2b'; c.fillRect(0, 0, 1920, 1080); who(BERRY, { x: 700, y: 950, s: 1.1, pose: 'wave', expr: 'happy' }); T('$0.01', 1300, 450, 160, MINT, { mono: true }); c.restore(); }, { progress: f.k });
    const tags = [['DRAWING', 'every drawing', ORANGE, 380, 220], ['MOVE', 'every move', BLUE, 1540, 220], ['WORD', 'every word', MINT, 380, 760]];
    tags.forEach(([s, p, col, x, y]) => label(s, x, y, pop(f.t, f.at(p)), col, 40));
    const kc = pop(f.t, f.at('Claude Code')); if (kc > 0) claudeTile(1560, 800, 0.85 * kc);
  } },
  '1j': { draw(f) {
    const k = pop(f.t, f.at('part about style')); if (k > 0) at(960, 330, k, () => { card(-360, -90, 720, 180, '#151823', 40, ORANGE, 6); T('STYLE', 0, 6, 110, ORANGE, { spacing: 12, glow: ORANGE, blur: 24 }); });
    const g = f.at('give up'); const kg = pop(f.t, g); if (kg > 0) { who(CROWD[4], { x: 560, y: 1000, s: 0.9, pose: 'slump', expr: 'sad' }); label('GIVE UP', 560, 530, kg, RED, 38); }
    const e = f.at('easiest part'); const ke = pop(f.t, e); if (ke > 0) { who(BERRY, { x: 1360, y: 1000, s: 0.9, pose: 'cheer', expr: 'happy' }); label('EASY FIX', 1360, 530, ke, MINT, 38); }
  } },

  // ---- 2. how YouTube pays ----------------------------------------------------------------
  '2a': { bg: ['#13261c', '#0a0b10'], cam: { z: [1.0, 1.14] }, draw(f) { moneyRain(f.t, 22, 3, 0.5); words(f, ["LET'S TALK", '*MONEY.*'], { size: 150, start: 0.1 }); } },
  '2b': { draw(f) {
    const k = pop(f.t, 0.1); if (k > 0) player(560, 460, 0.95 * k, () => { adCard(320, 180, 0.7, { kind: 0, col: BLUE, name: 'DRINK' }); }, { bar: GOLD, progress: 0.1 });
    const p = f.at('company behind it'); const kp = pop(f.t, p); if (kp > 0) at(1420, 300, kp, () => { card(-260, -90, 520, 180, '#151823', 30, BLUE, 5); T('ADVERTISER', 0, -20, 44, CREAM, { spacing: 3 }); T('pays the platform', 0, 40, 30, MUTED, { weight: 600 }); });
    const c = f.at('called CPM'); const kc = pop(f.t, c); if (kc > 0) at(1420, 640, kc, () => { card(-300, -130, 600, 260, '#151823', 34, GOLD, 6); T('CPM', 0, -36, 120, GOLD, { glow: GOLD, blur: 20 }); T('per 1,000 ad views', 0, 70, 36, CREAM, { weight: 600 }); });
    const t1 = f.at('per thousand'); if (f.t > t1) T('× 1,000', 560, 860, 60, MUTED, { mono: true });
  } },
  '2c': { draw(f) {
    const k = kin(f, f.at('fifty five'), f.at('fifty five') + 1.0); const c = L.K.ctx();
    c.save(); c.translate(760, 540); c.lineWidth = 120; c.strokeStyle = '#2a2f42'; c.beginPath(); c.arc(0, 0, 250, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = MINT; c.beginPath(); c.arc(0, 0, 250, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.55 * k); c.stroke();
    c.strokeStyle = RED; const kk = kin(f, f.at('keeps a part'), f.at('keeps a part') + 0.8); c.beginPath(); c.arc(0, 0, 250, -Math.PI / 2 - Math.PI * 2 * 0.45 * kk, -Math.PI / 2); c.stroke(); c.restore();
    if (k > 0.05) T(`${Math.round(55 * k)}%`, 760, 548, 120, MINT, { mono: true });
    label('CREATOR  55%', 1440, 420, pop(f.t, f.at('creator gets')), MINT, 48); label('PLATFORM  45%', 1440, 640, pop(f.t, f.at('keeps a part')), RED, 48);
    alpha(prog(f.t, f.at('long videos'), f.at('long videos') + 0.3), () => T('LONG VIDEOS', 1440, 840, 40, MUTED, { spacing: 4 }));
  } },
  '2d': { draw(f) {
    const k = pop(f.t, 0.1); if (k > 0) at(560, 520, k, () => { card(-340, -230, 680, 460, '#151823', 34, '#2a2f42', 4); T('YOUR ACCOUNT', 0, -160, 36, MUTED, { spacing: 4 }); const v = lerp(0, 8.4, easeOut(prog(f.t, f.at('lands'), f.at('lands') + 1.5))); T(`$${v.toFixed(2)}`, 0, 0, 120, MINT, { mono: true, glow: MINT, blur: 20 }); T('per 1,000 views', 0, 120, 36, CREAM, { weight: 600 }); });
    const r = f.at('called RPM'); const kr = pop(f.t, r); if (kr > 0) at(1400, 440, kr, () => { T('RPM', 0, 0, 220, ORANGE, { glow: ORANGE, blur: 30 }); });
    label('THE NUMBER TO WATCH', 1400, 700, pop(f.t, f.at('number to watch')), ORANGE, 40);
  } },
  '2e': { hits: ['changes a lot'], draw(f) {
    const tp = [['GAMING', 0.18], ['COMEDY', 0.12], ['MUSIC', 0.08], ['TECH', 0.6], ['AI', 0.75], ['FINANCE', 0.95]];
    axes(300, 220, 1320, 640); tp.forEach(([s, v], i) => { const k = kin(f, 0.2 + i * 0.12, 0.8 + i * 0.12); const h = 600 * v * k; card(360 + i * 210, 860 - h, 150, h, v > 0.5 ? MINT : '#4a5068', 12); T(s, 435 + i * 210, 910, 30, CREAM, { weight: 800 }); });
    label('RPM BY TOPIC', 960, 160, pop(f.t, 0.1), ORANGE, 40);
  } },
  '2f': { draw(f) {
    const k = pop(f.t, f.at('gaming')); if (k > 0) at(560, 440, k, () => { card(-260, -200, 520, 400, '#1f2a44', 30); const c = L.K.ctx(); card(-150, -40, 300, 140, '#3a3f4d', 60); circle(-80, 30, 22, RED); circle(80, 10, 14, BLUE); circle(110, 40, 14, GOLD); T('GAMING', 0, -130, 44, CREAM, { spacing: 4 }); void c; });
    const r = f.at('one to three'); const kr = pop(f.t, r); if (kr > 0) at(1340, 440, kr, () => { T('$1 – $3', 0, 0, 150, GOLD, { mono: true }); T('per 1,000 views', 0, 120, 40, MUTED, { weight: 600 }); });
    const e = f.at('entertainment'); if (f.t > e) label('ENTERTAINMENT', 560, 760, pop(f.t, e), BLUE, 36);
  } },
  '2g': { draw(f) {
    const tops = [['MONEY', MINT, 'Money'], ['BUSINESS', BLUE, 'business'], ['TECH', GOLD, 'tech and'], ['AI', ORANGE, 'AI channels']];
    tops.forEach(([s, col, p], i) => label(s, 330 + i * 420, 260, pop(f.t, f.at(p)), col, 50));
    const r = f.at('ten dollars'); const kr = pop(f.t, r); if (kr > 0) at(960, 560, kr, () => T('$10+', 0, 0, 220, MINT, { mono: true, glow: MINT, blur: 30 }));
    const a = f.at('advertisers pay more'); for (let i = 0; i < 4; i++) { const k = pop(f.t, a + i * 0.15); if (k > 0) adCard(360 + i * 400, 900, 0.5 * k, { kind: i, col: [BLUE, RED, MINT, GOLD][i], name: '$$$' }); }
  } },
  '2g2': { draw(f) {
    const k = pop(f.t, f.at('AI and money')); if (k > 0) at(620, 520, k, () => { card(-320, -200, 640, 400, '#151823', 34, MINT, 6); T('AI + MONEY', 0, -40, 80, MINT, { spacing: 4 }); T('this channel', 0, 60, 40, CREAM, { weight: 600 }); });
    const c = f.at('cat videos'); const kc = pop(f.t, c); if (kc > 0) at(1360, 520, kc, () => { card(-280, -200, 560, 400, '#151823', 34, RED, 6); const x = L.K.ctx(); circle(0, -10, 90, '#d68910'); x.fillStyle = '#d68910'; x.beginPath(); x.moveTo(-80, -60); x.lineTo(-60, -150); x.lineTo(-20, -90); x.moveTo(80, -60); x.lineTo(60, -150); x.lineTo(20, -90); x.fill(); circle(-32, -20, 12, INK); circle(32, -20, 12, INK); T('CAT VIDEOS', 0, 140, 44, CREAM, { spacing: 3 }); line([[-240, 170], [240, -170]], RED, 16 * kin(f, c + 0.3, c + 0.6)); });
  } },
  '2h': { bg: ['#13261c', '#0a0b10'], draw(f) { const k = pop(f.t, 0.1); if (k > 0) coin(960, 400, 1.3 * k, f.t * 0.4); words(f, ["LET'S DO THE *MATH*"], { size: 110, y: 820, start: f.at('do the math') }); } },
  '2i': { draw(f) {
    const a = f.at('ten dollars per'); const ka = pop(f.t, a); if (ka > 0) at(520, 380, ka, () => { T('$10', 0, 0, 160, MINT, { mono: true }); T('per 1,000 views', 0, 110, 40, MUTED, { weight: 600 }); });
    const b = f.at('one view is worth'); const kb = pop(f.t, b); if (kb > 0) { T('÷ 1,000', 960, 400, 80, CREAM, { mono: true }); at(1400, 380, kb, () => { coin(0, 0, 0.9, 0); T('1 VIEW = 1¢', 0, 170, 54, CREAM, { spacing: 3 }); }); }
    const t = f.at('title comes from'); const kt = pop(f.t, t); if (kt > 0) at(960, 840, kt, () => { card(-480, -70, 960, 140, ORANGE, 30); T('CLICK HERE TO GIVE ME $0.01', 0, 4, 52, INK, { spacing: 2 }); });
  } },
  '2j': { draw(f) {
    const a = f.at('sounds like nothing'); if (f.t > a) coin(960, 520, 0.6 * pop(f.t, a), 0);
    const b = f.at('nobody watches'); const n = Math.floor(clamp((f.t - b) / 1.6) * 60); for (let i = 0; i < n; i++) { const ang = rnd(i) * Math.PI * 2; const r = 160 + rnd(i + 7) * 420; coin(960 + Math.cos(ang) * r * 1.5, 520 + Math.sin(ang) * r * 0.8, 0.25, rnd(i + 3)); }
    const c = f.at('just one view'); if (f.t > c) label('MANY VIEWS. MANY VIDEOS.', 960, 960, pop(f.t, c), ORANGE, 44);
  } },
  '2k': { draw(f) {
    if (f.t > f.at('about a thousand') + 0.6) moneyRain(f.t - f.at('about a thousand'), 16, 5, 0.35);
    const a = f.at('hundred thousand'); const v = Math.round(lerp(0, 100000, easeOut(prog(f.t, a, a + 1.3)))); if (f.t > a - 0.1) T(`${fmt(v)} views`, 960, 330, 100, CREAM, { mono: true });
    const b = f.at('about a thousand'); const m = Math.round(lerp(0, 1000, easeOut(prog(f.t, b, b + 1.2)))); if (f.t > b - 0.1) T(`≈ $${fmt(m)}`, 960, 600, 190, MINT, { mono: true, glow: MINT, blur: 30 });
  } },
  '2l': { draw(f) {
    axes(260, 240, 1400, 600); const pts = [0.05, 0.25, 0.4, 0.5, 0.58, 0.64, 0.7, 0.75, 0.8, 0.84, 0.88, 0.92]; chart(260, 240, 1400, 600, kin(f, 0.3, f.d - 0.6), pts, MINT, true);
    [['MONTHS', 'for months'], ['YEARS', 'sometimes years']].forEach(([s, p], i) => label(s, 700 + i * 640, 960, pop(f.t, f.at(p)), [BLUE, GOLD][i], 44));
    const k = pop(f.t, f.at('keeps paying')); if (k > 0) for (let i = 0; i < 8; i++) coin(380 + i * 170, 200 + Math.sin(f.t * 3 + i) * 12, 0.22 * k, f.t + i);
  } },
  '2m': { draw(f) {
    const bar0 = 260; const w = 1400; card(bar0, 520, w, 40, '#2a2f42', 20); const k = kin(f, 0.2, 1.4); card(bar0, 520, w * k, 40, RED, 20);
    T('0:00', bar0, 620, 34, MUTED, { mono: true, align: 'left' }); T('8:00+', bar0 + w, 620, 34, MUTED, { mono: true, align: 'right' });
    const e = f.at('eight minutes'); label('8+ MINUTES', 960, 300, pop(f.t, e), ORANGE, 50);
    const s = f.at('at the start'); const ks = pop(f.t, s); if (ks > 0) at(bar0 + 30, 470, ks, () => { card(-30, -40, 60, 80, GOLD, 10); T('AD', 0, 3, 24, INK); });
    const m = f.at('in the middle'); for (let i = 0; i < 3; i++) { const km = pop(f.t, m + i * 0.2); if (km > 0) at(bar0 + 420 + i * 340, 470, km, () => { card(-30, -40, 60, 80, GOLD, 10); T('AD', 0, 3, 24, INK); }); }
    label('MID-ROLL ADS', 960, 800, pop(f.t, m + 0.4), GOLD, 44);
  } },
  '2n': { draw(f) {
    const a = f.at('higher RPM'); const v = lerp(4, 9, easeOut(prog(f.t, a, a + 1.2))); T('RPM', 640, 360, 90, ORANGE); T(`$${v.toFixed(2)}`, 640, 520, 140, MINT, { mono: true, glow: MINT, blur: 20 });
    const b = f.at('just over eight'); for (let i = 0; i < 4; i++) { const k = pop(f.t, b + i * 0.12); if (k > 0) at(1360, 240 + i * 180, k * 0.55, () => thumb(0, 0, 1, { len: ['8:12', '8:31', '8:05', '8:47'][i], scene: () => faceless(0, 0, 0.55, f.t, i + 2) })); }
    const c = f.at('Like this one'); if (f.t > c) label('LIKE THIS ONE', 640, 820, pop(f.t, c), ORANGE, 48);
  } },
  '2o': { draw(f) {
    const k = pop(f.t, f.at('Partner Program')); if (k > 0) at(960, 460, k, () => { card(-480, -200, 960, 400, '#151823', 40, RED, 6); card(-80, -150, 160, 112, RED, 30); const c = L.K.ctx(); c.fillStyle = CREAM; c.beginPath(); c.moveTo(-24, -128); c.lineTo(36, -94); c.lineTo(-24, -60); c.closePath(); c.fill(); T('PARTNER PROGRAM', 0, 60, 72, CREAM, { spacing: 4 }); T('get paid for views', 0, 140, 36, MUTED, { weight: 600 }); });
    alpha(prog(f.t, 0.1, 0.4), () => T('TO GET PAID:', 960, 170, 56, MUTED, { spacing: 4 }));
  } },
  '2p': { draw(f) {
    const a = f.at('one thousand subscribers'); const s = Math.round(lerp(0, 1000, easeOut(prog(f.t, a, a + 1.0)))); const ka = pop(f.t, a);
    if (ka > 0) at(560, 500, ka, () => { card(-360, -220, 720, 440, '#151823', 36, MINT, 6); T(fmt(s), 0, -30, 150, MINT, { mono: true }); T('SUBSCRIBERS', 0, 110, 50, CREAM, { spacing: 4 }); });
    const b = f.at('four thousand hours'); const h = Math.round(lerp(0, 4000, easeOut(prog(f.t, b, b + 1.2)))); const kb = pop(f.t, b);
    if (kb > 0) at(1360, 500, kb, () => { card(-360, -220, 720, 440, '#151823', 36, GOLD, 6); T(fmt(h), 0, -30, 150, GOLD, { mono: true }); T('WATCH HOURS', 0, 110, 50, CREAM, { spacing: 4 }); });
    label('IN THE LAST 12 MONTHS', 1360, 860, pop(f.t, f.at('twelve months')), GOLD, 36);
  } },
  '2q': { draw(f) {
    who(CROWD[2], { x: 480, y: 1000, s: 1.0, pose: 'shrug', expr: 'worried' }); const a = f.at('sounds like a lot'); if (f.t > a) at(480, 300, pop(f.t, a), () => L.thought(0, 0, 150, 1, () => T('4,000h?!', 0, 0, 56, INK)));
    const b = f.at('long videos'); const h = lerp(0, 4000, easeOut(prog(f.t, b + 0.3, f.d - 0.3))); if (f.t > b) { T(`${fmt(h)} h`, 1300, 300, 110, GOLD, { mono: true }); bar(1300 - 400, 450, 800, h / 4000, { col: GOLD }); }
    const c = f.at('faster than'); label('ADDS UP FAST', 1300, 640, pop(f.t, c), MINT, 44);
    function bar(x, y, w, k, o) { L.bar(x, y, w, k, o); }
  } },
  '2r': { draw(f) {
    const k = pop(f.t, f.at('example numbers')); if (k > 0) at(960, 360, k, () => { card(-520, -110, 1040, 220, '#151823', 40, GOLD, 6); T('EXAMPLE NUMBERS', 0, -20, 80, GOLD, { spacing: 4 }); T('not a promise', 0, 60, 44, CREAM, { weight: 600 }); });
    const d = f.at('Every channel'); for (let i = 0; i < 5; i++) { const kk = pop(f.t, d + i * 0.1); if (kk > 0) at(300 + i * 330, 760, kk * 0.7, () => { thumb(0, 0, 1, { color: ['#273049', '#2b3d2f', '#3d2b2b', '#2f2b3d', '#1d2e3a'][i], scene: () => faceless(0, 0, 0.55, f.t, i) }); T(['$2', '$5', '$9', '$14', '$4'][i] + ' RPM', 0, 165, 44, CREAM, { mono: true }); }); }
  } },
  '2s': { bg: ['#1b1626', '#0a0b10'], draw(f) {
    const q = f.at('only real question'); alpha(prog(f.t, q, q + 0.3), () => T('THE REAL QUESTION:', 960, 200, 56, MUTED, { spacing: 4 }));
    words({ t: f.t }, ['GOOD VIDEOS,', '*OFTEN.*'], { size: 120, y: 450, start: f.at('good videos') });
    const items = [['NO CAMERA', 'without a camera'], ['NO TEAM', 'a team'], ['NO EDITING', 'editing skills']]; items.forEach(([s, p], i) => label(s, 480 + i * 480, 820, pop(f.t, f.at(p)), [RED, BLUE, GOLD][i], 46));
  } },

  // ---- 3. the best part -------------------------------------------------------------------
  '3a': { bg: ['#2b1d12', '#0a0b10'], cam: { z: [1.05, 1.2] }, hits: [0.3], draw(f) { halo(960, 540, 700, ORANGE, 0.3); words(f, ['THE BEST', '*PART?*'], { size: 180, start: 0.05, gap: 0.15 }); } },
  '3b': { hits: ['whole video'], draw(f) {
    const k = pop(f.t, 0.05); if (k > 0) claudeTile(960, 400, 1.6 * k);
    const v = f.at('whole video'); alpha(prog(f.t, v - 0.2, v + 0.1), () => T('MADE THIS WHOLE VIDEO', 960, 790, 90, CREAM, { spacing: 4, glow: ORANGE, blur: 20 }));
    burst(960, 400, f.t, v, ORANGE, 18, 600); label('FINAL RENDER: ABOUT 10 MIN', 960, 930, pop(f.t, f.at('final render')), MINT, 40);
  } },
  '3c': { draw(f) {
    const items = [['SCRIPT', 'Not just the script', () => scriptPage(0, 0, 0.22, 1)], ['STICKMAN', 'The stickman', () => who(BERRY, { x: 0, y: 90, s: 0.42, pose: 'wave', expr: 'happy', still: true })], ['CHARTS', 'The charts', () => chart(-90, -60, 180, 120, 1, [0.1, 0.3, 0.25, 0.6, 0.9], MINT, true, { lw: 6 })],
      ['CAMERA', 'camera moves', () => { card(-80, -50, 130, 100, '#3a3f4d', 16); L.K.ctx().fillStyle = '#3a3f4d'; L.K.ctx().beginPath(); L.K.ctx().moveTo(50, 0); L.K.ctx().lineTo(100, -40); L.K.ctx().lineTo(100, 40); L.K.ctx().fill(); }], ['TIMING', 'The timing', () => L.clock(0, 0, 0.5, f.t)], ['WORDS', 'The words', () => T('Aa', 0, 0, 100, ORANGE)]];
    items.forEach(([s, p, fn], i) => { const k = pop(f.t, f.at(p) + (i === 0 ? 0.3 : 0)); if (k > 0) at(380 + (i % 3) * 580, 330 + Math.floor(i / 3) * 400, k, () => { card(-230, -150, 460, 300, '#151823', 30, [ORANGE, BLUE, MINT, GOLD, RED, ORANGE][i], 5); at(0, -20, 1, fn); T(s, 0, 110, 40, CREAM, { spacing: 4 }); }); });
  } },
  '3d': { draw(f) {
    const items = [['EDITING SOFTWARE', 'editing software'], ['ANIMATION PROGRAM', 'animation program'], ['STOCK FOOTAGE', 'stock footage']];
    items.forEach(([s, p], i) => { const t0 = f.at(p); const k = pop(f.t, t0); if (k > 0) at(960, 300 + i * 220, k, () => { card(-460, -80, 920, 160, '#151823', 30, '#2a2f42', 4); T(s, 0, 4, 64, CREAM, { spacing: 4 }); line([[-430, 30], [430, -30]], RED, 16 * kin(f, t0 + 0.3, t0 + 0.55)); }); });
  } },
  '3e': { draw(f) {
    codeWin(240, 180, 840, 700, kin(f, 0.2, f.d * 0.8), 3, 'shots.js');
    const k = pop(f.t, f.at('drawn with code')); if (k > 0) at(1440, 450, k, () => { card(-280, -170, 560, 340, '#1b1e2b', 20, '#2a2f42', 4); who(BERRY, { x: 0, y: 150, s: 0.55, pose: 'wave', expr: 'happy' }); });
    const n = f.at("didn't write"); const kn = pop(f.t, n); if (kn > 0) at(1440, 820, kn, () => { card(-300, -60, 600, 120, RED, 28); T('LINES I WROTE: 0', 0, 4, 44, CREAM, { mono: true }); });
  } },
  '3f': { draw(f) {
    const steps = [['PLAIN ENGLISH', 'plain English', CREAM], ['WROTE THE CODE', 'wrote the code', ORANGE], ['RAN IT', 'ran it', BLUE], ['LOOKED', 'looked at the result', GOLD], ['FIXED IT', 'fixed what was wrong', MINT]];
    steps.forEach(([s, p, col], i) => { const k = pop(f.t, f.at(p)); const ang = -Math.PI / 2 + i * Math.PI * 2 / 5; if (k > 0) at(960 + Math.cos(ang) * 360, 560 + Math.sin(ang) * 330, k, () => { card(-200, -60, 400, 120, '#151823', 30, col, 5); T(s, 0, 4, 38, CREAM, { spacing: 2 }); }); });
    const c = L.K.ctx(); c.save(); c.translate(960, 560); c.rotate(f.t * 1.2); c.strokeStyle = 'rgba(255,140,60,0.35)'; c.lineWidth = 8; c.setLineDash([20, 18]); c.beginPath(); c.arc(0, 0, 200, 0, Math.PI * 2); c.stroke(); c.restore();
    who(BERRY, { x: 960, y: 700, s: 0.5, pose: P.type, expr: 'happy' });
  } },
  '3f2': { draw(f) {
    const r = Math.min(4, Math.floor(clamp((f.t - 0.2) / (f.d - 0.6)) * 5)); const vs = ['V1', 'V2', 'V3', 'V4', 'V5'];
    vs.forEach((v, i) => { if (i > r) return; at(320 + i * 320, 480, pop(f.t, 0.2 + i * (f.d - 0.6) / 5) * 0.9, () => { card(-140, -110, 280, 220, ['#3a2a2a', '#3a332a', '#2f3a2a', '#2a3a33', '#1b2a44'][i], 20, i === 4 ? MINT : '#2a2f42', 5); who(BERRY, { x: 0, y: 90, s: 0.3 + i * 0.03, pose: 'wave', expr: i === 4 ? 'happy' : 'neutral', still: true }); T(v, -100, -80, 30, CREAM, { mono: true, align: 'left' }); if (i < 4) T('✗', 100, -80, 34, RED); else T('✓', 100, -80, 40, MINT); }); });
    label('OVER AND OVER', 960, 820, pop(f.t, f.at('Over and over')), ORANGE, 44); label('UNTIL IT LOOKED RIGHT', 960, 940, pop(f.t, f.at('looked right')), MINT, 40);
  } },
  '3g': { draw(f) {
    const v = f.at('voice'); const kv = pop(f.t, v); if (kv > 0) at(560, 420, kv, () => { L.wave(-300, 0, 600, 200, f.t, { n: 40 }); T('VOICE', 0, 170, 50, CREAM, { spacing: 4 }); });
    const m = f.at('music'); const km = pop(f.t, m); if (km > 0) at(560, 760, km, () => { L.note(-100, 0, 0.8, BLUE); L.note(80, -20, 0.7, MINT); T('MUSIC', 0, 140, 50, CREAM, { spacing: 4 }); });
    const e = f.at('ElevenLabs'); const ke = pop(f.t, e); if (ke > 0) labsTile(1300, 360, 0.9 * ke);
    const p = f.at('plugs right'); const kp = pop(f.t, p); if (kp > 0) { claudeTile(1300, 780, 0.9 * kp); line([[1300, 470], [1300, 470 + 200 * kin(f, p, p + 0.4)]], ORANGE, 10); }
  } },
  '3h': { draw(f) {
    const team = [['WRITER', ORANGE], ['ANIMATOR', BLUE], ['EDITOR', GOLD]]; const gone = f.at('Now it needs');
    team.forEach(([s, col], i) => { const k = pop(f.t, f.at(s.toLowerCase())); const out = kin(f, gone + i * 0.1, gone + 0.5 + i * 0.1); if (k > 0 && out < 1) alpha(1 - out, () => { who(CROWD[i + 3], { x: 360 + i * 300, y: 900 + out * 200, s: 0.75, pose: P.hold, expr: 'neutral' }); label(s, 360 + i * 300, 980 + out * 200, k, col, 30); }); });
    const k2 = pop(f.t, f.at('one person')); if (k2 > 0) { who(BERRY, { x: 1440, y: 900, s: 0.85, pose: P.type, expr: 'happy' }); at(1440, 330, k2, () => request(0, 0, 620, ['"Make a video about..."'], 1, ORANGE, 40)); }
    alpha(prog(f.t, 0.1, 0.4) * (1 - prog(f.t, gone, gone + 0.3)), () => T('A FEW YEARS AGO', 660, 180, 50, MUTED, { spacing: 4 }));
    const kt = pop(f.t, gone + 0.6); if (kt > 0) claudeTile(660, 540, 1.3 * kt);
    function request(x, y, w, l, k, col, sz) { X.request(x, y, w, l, k, col, sz); }
  } },
  '3i': { draw(f) {
    axes(300, 260, 1320, 560); chart(300, 260, 1320, 560, kin(f, 0.2, f.d - 0.4), [0.9, 0.82, 0.7, 0.58, 0.45, 0.36, 0.26, 0.18, 0.12], MINT, false);
    T('HOW HARD IT IS', 300, 220, 36, MUTED, { align: 'left', spacing: 3 }); label('EASIER EVERY MONTH', 1240, 190, pop(f.t, f.at('every single month')), MINT, 44);
    for (let i = 0; i < 9; i++) { const k = pop(f.t, f.at('everybody') + i * 0.08); if (k > 0) who(CROWD[i % CROWD.length], { x: 400 + i * 150, y: 1000, s: 0.32 * k, pose: 'cheer', expr: 'happy', still: true }); }
  } },
  '3j': { draw(f) {
    who(BERRY, { x: 520, y: 1000, s: 1.05, pose: 'point', expr: 'happy' });
    const k = pop(f.t, f.at('show you how')); if (k > 0) at(1260, 400, k, () => { card(-420, -100, 840, 200, '#151823', 40, ORANGE, 6); T('HOW IT WORKS', 0, 6, 90, ORANGE, { spacing: 6 }); });
    const e = f.at('everybody else'); for (let i = 0; i < 7; i++) { const kk = pop(f.t, e + i * 0.1); if (kk > 0) who(CROWD[i], { x: 1000 + i * 100, y: 1000, s: 0.42, pose: 'phone', expr: 'neutral', still: true }); }
  } },
};
