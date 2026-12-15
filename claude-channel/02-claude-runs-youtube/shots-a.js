// Video 02 shots, chapters 1 to 4: open loop, why now, the tools, step 1 (the script).
// Each shot is { draw(f), cam?, hits?, bg? } with f = { t: seconds into the shot, d: its length, k: 0..1 }.
const L = require('../01-videos-with-claude/lib');
const { W, T, card, line, circle, at, alpha, pop, prog, easeOut, lerp, clamp, rnd, who, P, ORANGE, CREAM, MUTED, GREEN, RED, GOLD, BLUE, MINT, INK,
  BERRY, HOME, words, label, terminal, chart, axes, thumb, folder, mic, note, dollar, bill, moneyRain, bar, wave, halo, burst, kin, fmt, windowFrame } = L;
const H2 = require('./helpers');
const { CROWD, claudeTile, labsTile, studio, stepTitle, channelCard, faceless, dark, checklist, scriptPage } = H2;

module.exports = {
  // ---- 1. open loop -------------------------------------------------------------------
  '1a': { draw(f) {
    L.phone(960, 560, 1.15, pop(f.t, 0.1, 0.4), () => { const c = L.K.ctx(); c.fillStyle = '#0f1420'; c.fillRect(0, 0, 400, 720); faceless(200, 210, 0.9, f.t, 0); T('Why nobody talks about...', 24, 390, 22, CREAM, { align: 'left', weight: 800 }); T('412K views', 24, 424, 18, MUTED, { align: 'left', weight: 600 }); faceless(200, 590, 0.9, f.t, 2); });
    const q = f.at('no idea'); const k = pop(f.t, q); if (k > 0) at(1440, 380, k, () => { L.thought(0, 0, 200, 1, () => T('?', 0, 0, 160, INK)); });
    who(BERRY, { x: 420, y: 1000, s: 1.0, pose: 'phone', expr: f.t > q ? 'worried' : 'neutral' });
  } },
  '1b': { hits: ['No face', 'No camera'], draw(f) {
    const items = [['NO FACE', f.at('No face')], ['NO CAMERA', f.at('No camera')]]; items.forEach(([s, t0], i) => { const k = pop(f.t, t0); if (k > 0) at(520 + i * 880, 300, k, () => { T(s, 0, 0, 96, CREAM, { spacing: 4 }); line([[-260, 10], [260, -10]], RED, 14 * clamp((f.t - t0 - 0.2) * 4)); }); });
    const k2 = pop(f.t, f.at('Just a voice')); if (k2 > 0) at(960, 640, k2, () => { faceless(0, 0, 1.6, f.t, 1); });
    const v0 = f.at('a few hundred'); const v = Math.round(lerp(0, 384000, easeOut(prog(f.t, v0, v0 + 1.4)))); if (f.t > v0) T(`${fmt(v)} views`, 960, 900, 70, GREEN, { mono: true, glow: GREEN, blur: 20 });
  } },
  '1c': { draw(f) {
    const n = 15; for (let i = 0; i < n; i++) { const x = 300 + (i % 5) * 330; const y = 260 + Math.floor(i / 5) * 230; const k = pop(f.t, 0.2 + i * 0.07); if (k > 0) at(x, y, k * 0.62, () => { thumb(0, 0, 1, { color: ['#273049', '#2b3d2f', '#3d2b2b', '#2f2b3d'][i % 4], scene: () => faceless(0, 0, 0.55, f.t, i) }); const a0 = f.at('made almost') + i * 0.08; const ai = f.t > a0; if (ai) at(150, -80, pop(f.t, a0), () => { card(-52, -30, 104, 60, ORANGE, 14); T('AI', 0, 3, 40, INK); }); }); }
  } },
  '1d': { draw(f) {
    const parts = ['SCRIPT', 'VOICE', 'VISUALS', 'MUSIC', 'THUMBNAIL']; parts.forEach((p, i) => { const k = pop(f.t, f.at(p)); if (k > 0) at(260 + i * 350, 260, k, () => { card(-150, -50, 300, 100, '#151823', 22, [ORANGE, BLUE, MINT, GOLD, RED][i], 5); T(p, 0, 3, 40, CREAM, { spacing: 3 }); }); });
    const k = pop(f.t, f.at('One person')); if (k > 0) { who(BERRY, { x: 760, y: 990, s: 0.95, pose: P.type, expr: 'happy' }); at(1150, 760, k, () => L.laptop(0, 0, 0.75, () => { dark(); T('claude', 320, 200, 70, ORANGE, { mono: true }); })); }
    const k2 = pop(f.t, f.at('couple of tools')); if (k2 > 0) at(1560, 700, k2, () => { claudeTile(0, -90, 0.7); labsTile(0, 110, 0.7); });
  } },
  '1e': { draw(f) {
    axes(300, 300, 1100, 560); const pts = [0.05, 0.1, 0.18, 0.2, 0.3, 0.38, 0.44, 0.52, 0.6, 0.66, 0.74, 0.8]; chart(300, 300, 1100, 560, kin(f, 0.3, 2.6), pts, GREEN, true);
    const k = pop(f.t, f.at('Not lottery')); if (k > 0) at(1600, 300, k, () => { card(-170, -60, 340, 120, '#151823', 24, RED, 5); T('LOTTERY', 0, 3, 48, MUTED, { spacing: 4 }); line([[-150, 20], [150, -20]], RED, 12); });
    const k2 = pop(f.t, f.at('Steady')); if (k2 > 0) at(1600, 520, k2, () => { card(-170, -60, 340, 120, '#151823', 24, MINT, 5); T('STEADY', 0, 3, 48, MINT, { spacing: 4 }); });
    for (let i = 0; i < 6; i++) { const at0 = f.at('real money') + i * 0.3; const k3 = pop(f.t, at0); if (k3 > 0) at(380 + i * 190, 940, k3 * 0.55, () => bill(0, 0, 1, (i % 2 ? 0.1 : -0.1))); }
  } },
  '1f': { cam: { z: [1.0, 1.12] }, draw(f) {
    // the frame you are watching, built up layer by layer
    const k1 = kin(f, 0.2, 0.7); alpha(k1, () => { card(360, 180, 1200, 680, '#11131c', 26, '#2a2f42', 4); });
    alpha(prog(f.t, 0.8, 1.1), () => { const c = L.K.ctx(); c.strokeStyle = 'rgba(255,255,255,0.08)'; c.lineWidth = 2; c.beginPath(); for (let x = 400; x < 1560; x += 60) { c.moveTo(x, 200); c.lineTo(x, 840); } c.stroke(); });
    alpha(prog(f.t, 1.4, 1.7), () => who(BERRY, { x: 760, y: 830, s: 0.8, pose: 'wave', expr: 'happy' }));
    alpha(prog(f.t, f.at('every sound'), f.at('every sound') + 0.3), () => wave(1000, 420, 460, 140, f.t, { n: 36 }));
    alpha(prog(f.t, f.at('every word'), f.at('every word') + 0.3), () => T('EVERY WORD', 1230, 640, 64, ORANGE, { spacing: 3 }));
    ['FRAME', 'SOUND', 'WORD'].forEach((s, i) => label(s, 600 + i * 360, 950, pop(f.t, f.at(`every ${s}`)), [ORANGE, BLUE, MINT][i], 44));
  } },
  '1g': { bg: ['#2b1d12', '#0a0b10'], cam: { z: [1.0, 1.2] }, draw(f) { halo(960, 540, 700, ORANGE, 0.3); words(f, ["YOU'RE STILL", '*EARLY.*'], { size: 170, gap: 0.2, start: f.at('you are still early') }); } },
  '1h': { draw(f) {
    const need = [['CAMERA', f.at('a camera')], ['EDITING SKILLS', f.at('editing skills')], ['A FACE ON SCREEN', f.at('a face')]];
    need.forEach(([s, t0], i) => { const k = pop(f.t, t0); if (k > 0) at(1240, 330 + i * 200, k, () => { card(-380, -70, 760, 140, '#151823', 28, '#2a2f42', 4); T(s, -320, 3, 54, CREAM, { align: 'left', spacing: 3 }); }); });
    who(BERRY, { x: 480, y: 990, s: 1.1, pose: 'shrug', expr: 'worried' });
    alpha(prog(f.t, 0.1, 0.4), () => T('"YOUTUBE NEEDS..."', 480, 220, 54, MUTED, { spacing: 3 }));
  } },
  '1i': { hits: ['Not anymore'], draw(f) {
    const need = ['CAMERA', 'EDITING SKILLS', 'A FACE ON SCREEN']; need.forEach((s, i) => { const n0 = f.at('Not anymore') - 0.1; const k = 1 - kin(f, n0 + i * 0.12, n0 + 0.4 + i * 0.12); if (k > 0.01) alpha(k, () => at(1240, 330 + i * 200 - (1 - k) * 200, 1, () => { card(-380, -70, 760, 140, '#151823', 28, '#2a2f42', 4); T(s, -320, 3, 54, CREAM, { align: 'left', spacing: 3 }); line([[-360, 0], [360, 0]], RED, 12); })); });
    who(BERRY, { x: 480, y: 990, s: 1.1, pose: 'crossed', expr: 'smug' });
    alpha(prog(f.t, f.at('Not anymore'), f.at('Not anymore') + 0.3), () => words({ t: f.t - f.at('Not anymore') }, ['NOT *ANYMORE.*'], { size: 130, x: 1240 }));
  } },
  '1j': { draw(f) {
    who(BERRY, { x: 500, y: 990, s: 1.1, pose: P.wide, expr: 'happy' });
    const items = [['COURSE', f.at('No course')], ['LINK', f.at('No link')], ['SECRET GROUP', f.at('No secret')]];
    items.forEach(([s, t0], i) => { const k = pop(f.t, t0); if (k > 0) at(1260, 300 + i * 220, k, () => { card(-340, -75, 680, 150, '#151823', 30, RED, 5); T(s, 0, 3, 58, CREAM, { spacing: 4 }); line([[-300, 30], [300, -30]], RED, 14 * kin(f, t0 + 0.2, t0 + 0.45)); }); });
    label("I'M NOT SELLING ANYTHING", 960, 130, pop(f.t, f.at("I'm not here")), ORANGE, 44);
  } },
  '1k': { draw(f) {
    const n = 7; for (let i = 0; i < n; i++) { const x = 300 + i * 220; const k = pop(f.t, 0.3 + i * 0.15); if (k > 0) { who(CROWD[i], { x, y: 900, s: 0.62, pose: f.t > f.at('win with') ? 'cheer' : 'stand', expr: f.t > f.at('win with') ? 'happy' : 'neutral' }); } }
    const w0 = f.at('win with'); const k2 = pop(f.t, w0); for (let i = 0; i < 7; i++) if (k2 > 0) at(300 + i * 220, 330, k2, () => L.check(0, 0, 1.2, true));
    alpha(prog(f.t, f.at('step by step'), f.at('step by step') + 0.4), () => label('STEP BY STEP', 960, 160, 1, MINT, 50));
  } },
  '1l': { cam: { z: [1.0, 1.1] }, draw(f) {
    const k1 = pop(f.t, f.at('Claude Code')); if (k1 > 0) at(600, 520, k1, () => claudeTile(0, 0, 1.6));
    T('+', 960, 520, 140, MUTED);
    const k2 = pop(f.t, f.at('ElevenLabs')); if (k2 > 0) at(1320, 520, k2, () => labsTile(0, 0, 1.6));
    alpha(prog(f.t, f.at('how they fit'), f.at('how they fit') + 0.4), () => { T('the writer, animator, editor', 600, 820, 38, MUTED, { weight: 700 }); T('the voice, music, sound', 1320, 820, 38, MUTED, { weight: 700 }); });
  } },

  // ---- 2. why now ----------------------------------------------------------------------
  '2a': { bg: ['#141a33', '#07080d'], draw(f) { words(f, ['WHY THIS', '*WORKS*'], { size: 150 }); } },
  '2b': { draw(f) {
    at(760, 520, pop(f.t, 0.2), () => thumb(0, 0, 2.0, { color: '#273049', len: '8:42', scene: () => faceless(0, 0, 0.6, f.t, 3) }));
    const k = pop(f.t, f.at('an ad plays')); if (k > 0) at(760, 330, k, () => { card(-110, -40, 220, 80, GOLD, 14); T('AD', 0, 3, 48, INK, { spacing: 6 }); });
    for (let i = 0; i < 5; i++) { const at0 = f.at('you keep') + i * 0.4; const u = easeOut(prog(f.t, at0, at0 + 0.9)); if (u > 0 && u < 1) dollar(lerp(980, 1520, u), lerp(520, 420 - Math.sin(u * 3) * 120, u), 0.6, GREEN); }
    at(1560, 520, pop(f.t, f.at('you keep')), () => { card(-180, -180, 360, 360, '#151823', 40, MINT, 5); T('YOU', 0, -40, 70, CREAM); T('a share', 0, 60, 44, MUTED, { weight: 700 }); });
  } },
  '2c': { draw(f) {
    label('RPM', 960, 220, pop(f.t, f.at('called RPM')), ORANGE, 90);
    alpha(prog(f.t, 0.2, 0.5), () => T('= what you earn per 1,000 views', 960, 380, 58, CREAM, { weight: 800 }));
    const ts = [['MONEY', 0.9], ['TECH', 0.75], ['AI', 0.7], ['VLOGS', 0.3], ['GAMING', 0.2]];
    ts.forEach(([n, v], i) => { const b0 = f.at('changes a lot') + i * 0.2; const k = kin(f, b0, b0 + 0.8); bar(560, 520 + i * 100, 900, v * k, { col: v > 0.5 ? MINT : MUTED, h: 44 }); T(n, 520, 542 + i * 100, 38, CREAM, { align: 'right', weight: 800 }); });
  } },
  '2d': { draw(f) {
    const L1 = [['MONEY', '$$$$', MINT], ['TECH', '$$$$', MINT], ['AI', '$$$', MINT]]; const R1 = [['GAMING', '$', MUTED], ['FUN', '$', MUTED]];
    L1.forEach(([n, v, col], i) => { const k = pop(f.t, f.at(['money', 'tech', 'and AI'][i])); if (k > 0) at(560, 330 + i * 200, k, () => { card(-300, -70, 600, 140, '#151823', 28, col, 5); T(n, -250, 3, 56, CREAM, { align: 'left' }); T(v, 250, 3, 64, col, { align: 'right', mono: true }); }); });
    R1.forEach(([n, v, col], i) => { const k = pop(f.t, f.at(['gaming', 'entertainment'][i])); if (k > 0) at(1360, 430 + i * 200, k, () => { card(-300, -70, 600, 140, '#151823', 28, '#2a2f42', 4); T(n, -250, 3, 56, MUTED, { align: 'left' }); T(v, 250, 3, 64, col, { align: 'right', mono: true }); }); });
    alpha(prog(f.t, f.at('many times'), f.at('many times') + 0.4), () => T('MANY TIMES MORE', 560, 950, 56, MINT, { spacing: 3 }));
  } },
  '2e': { draw(f) {
    const x0 = 260; const w = 1400; const y = 560; card(x0, y - 20, w, 40, '#2a2f42', 20); const p = kin(f, 0.3, 2.0); card(x0, y - 20, w * p, 40, ORANGE, 20);
    const mark = x0 + w * 0.62; alpha(prog(f.t, f.at('eight minutes'), f.at('eight minutes') + 0.3), () => { line([[mark, y - 120], [mark, y + 60]], CREAM, 6); T('8:00', mark, y - 160, 56, CREAM, { mono: true }); });
    [0.0, 0.3, 0.7, 0.88].forEach((u, i) => { const at0 = i < 2 ? 0.5 + i * 0.3 : f.at('in the middle') + (i - 2) * 0.4; const k = pop(f.t, at0); if (k > 0) at(x0 + w * u + 40, y + 140, k, () => { card(-60, -34, 120, 68, i < 2 ? GOLD : MINT, 12); T('AD', 0, 3, 36, INK, { spacing: 4 }); }); });
    alpha(prog(f.t, f.at('More ads'), f.at('More ads') + 0.4), () => T('MORE ADS, SAME VIEW', 960, 880, 64, MINT, { spacing: 3 }));
  } },
  '2f': { draw(f) {
    const cal = ['NEXT WEEK', 'NEXT MONTH', 'NEXT YEAR'];
    at(400, 540, pop(f.t, 0.2), () => thumb(0, 0, 1.3, { color: '#273049', len: '8:42', scene: () => faceless(0, 0, 0.55, f.t, 4) }));
    cal.forEach((s, i) => { const k = pop(f.t, f.at(s)); if (k > 0) at(1000 + i * 330, 540, k, () => { card(-150, -150, 300, 300, '#151823', 26, '#2a2f42', 4); card(-150, -150, 300, 70, RED, 26); T(s, 0, -112, 30, CREAM, { spacing: 2 }); T(fmt(1200 * (i + 1) ** 2), 0, 30, 54, GREEN, { mono: true }); T('views', 0, 90, 30, MUTED, { weight: 700 }); }); });
    alpha(prog(f.t, f.at('after you post'), f.at('after you post') + 0.4), () => T('POSTED ONCE', 400, 820, 44, CREAM, { spacing: 3 }));
  } },
  '2f2': { draw(f) {
    label('EXAMPLE', 960, 170, pop(f.t, 0.1), GOLD, 44);
    at(960, 520, pop(f.t, f.at('ten dollars')), () => { card(-560, -170, 1120, 340, '#151823', 40, MINT, 6); T('$10', -260, 0, 170, MINT, { mono: true, glow: MINT, blur: 20 }); T('per 1,000', 260, -30, 64, CREAM, { weight: 800 }); T('views', 260, 50, 64, CREAM, { weight: 800 }); });
  } },
  '2f3': { draw(f) {
    const k = pop(f.t, f.at('fifty')); if (k > 0) at(560, 300, k, () => { thumb(0, 0, 0.9, { color: '#273049', scene: () => faceless(0, 0, 0.5, f.t, 5) }); T('50,000 views', 0, 170, 50, CREAM, { mono: true }); });
    const e0 = f.at('five hundred'); alpha(prog(f.t, e0 - 0.3, e0), () => T('=', 960, 330, 120, MUTED));
    if (f.t > e0) T(`$${fmt(lerp(0, 500, easeOut(prog(f.t, e0, e0 + 1.0))))}`, 1360, 330, 160, GREEN, { mono: true, glow: GREEN, blur: 24 });
    for (let i = 0; i < 10; i++) { const k2 = pop(f.t, f.at('Ten videos') + i * 0.1); if (k2 > 0) at(360 + (i % 5) * 300, 700 + Math.floor(i / 5) * 150, k2 * 0.6, () => thumb(0, 0, 1, { color: '#273049', scene: () => faceless(0, 0, 0.5, f.t, i) })); }
    alpha(prog(f.t, f.at('second income'), f.at('second income') + 0.4), () => label('A SECOND INCOME?', 960, 1000, 1, MINT, 42));
  } },
  '2f4': { draw(f) {
    at(960, 470, pop(f.t, 0.2), () => { card(-540, -150, 1080, 300, '#151823', 34, GOLD, 6); T('EXAMPLE NUMBERS', 0, -40, 80, GOLD, { spacing: 4 }); T('not a promise', 0, 60, 56, CREAM, { weight: 700 }); });
    alpha(prog(f.t, f.at('get excited'), f.at('get excited') + 0.4), () => who(BERRY, { x: 960, y: 1180, s: 0.9, pose: 'cheer', expr: 'happy' }));
  } },
  '2g': { draw(f) {
    const r = [['GOOD VIDEOS', ORANGE], ['OFTEN', BLUE], ['NO BURNOUT', MINT]];
    r.forEach(([s, col], i) => { const k = pop(f.t, f.at(['good videos', 'often', 'without burning'][i])); if (k > 0) at(380 + i * 580, 540, k, () => { card(-250, -130, 500, 260, '#151823', 36, col, 6); T(String(i + 1), 0, -50, 80, col); T(s, 0, 50, 54, CREAM, { spacing: 3 }); }); });
    label('THE GAME', 960, 200, pop(f.t, 0.1), ORANGE, 50);
  } },
  '2h': { draw(f) {
    const jobs = [['WRITE', '📄'], ['RECORD', null], ['ANIMATE', null], ['EDIT', null]];
    jobs.forEach(([s], i) => { const k = pop(f.t, f.at(['Writing', 'recording', 'animating', 'editing'][i])); if (k > 0) at(380 + i * 390, 360, k, () => { card(-170, -90, 340, 180, '#151823', 26, [ORANGE, BLUE, MINT, GOLD][i], 5); T(s, 0, 3, 50, CREAM, { spacing: 4 }); }); });
    who(BERRY, { x: 960, y: 1000, s: 0.95, pose: 'slump', expr: 'tired' });
    if (f.t > f.at('editing')) for (let i = 0; i < 5; i++) { const y = 640 - ((f.t * 60 + i * 30) % 140); alpha(0.6, () => circle(1040 + i * 14, y, 8, BLUE)); }
    alpha(prog(f.t, f.at('full team'), f.at('full team') + 0.3), () => label('A FULL TEAM', 960, 140, 1, RED, 46));
  } },
  '2i': { cam: { z: [1.05, 1.0] }, draw(f) {
    const k = kin(f, f.at('The team'), f.at('The team') + 1.2);
    const roles = ['WRITE', 'RECORD', 'ANIMATE', 'EDIT']; roles.forEach((s, i) => { const x = lerp(380 + i * 390, 960, k); const y = lerp(360, 520, k); const s2 = lerp(1, 0.2, k); if (s2 > 0.25) at(x, y, s2, () => { card(-170, -90, 340, 180, '#151823', 26, [ORANGE, BLUE, MINT, GOLD][i], 5); T(s, 0, 3, 50, CREAM, { spacing: 4 }); }); });
    at(960, 640, 1, () => L.laptop(0, 0, 1.15, () => { dark(); if (k > 0.8) { [ORANGE, BLUE, MINT, GOLD].forEach((col, i) => { card(70 + i * 130, 150, 110, 100, col, 14); }); } }));
    burst(960, 520, f.t, f.at('The team') + 1.2, ORANGE);
  } },
  '2j': { draw(f) {
    // a door opening with light pouring out; people scroll past
    const o = kin(f, f.at('door is'), f.at('door is') + 1.3); at(960, 560, 1, () => { card(-210, -330, 420, 660, '#2a1f17', 10); const c = L.K.ctx(); const g = c.createLinearGradient(0, -330, 0, 330); g.addColorStop(0, '#ffd29a'); g.addColorStop(1, '#ff8a3d'); c.fillStyle = g; c.fillRect(-190, -310, 380, 640); c.fillStyle = '#5a3a24'; c.beginPath(); c.moveTo(-190, -310); c.lineTo(-190 + 380 * (1 - o), -310 + 60 * o); c.lineTo(-190 + 380 * (1 - o), 330 - 60 * o); c.lineTo(-190, 330); c.closePath(); c.fill(); });
    halo(960, 560, 600, ORANGE, 0.3 * o);
    for (let i = 0; i < 3; i++) { const x = ((f.t * 140 + i * 520) % 2200) - 200; who(CROWD[i + 2], { x: 2000 - x, y: 990, s: 0.55, pose: 'phone', expr: 'neutral', still: true }); }
    alpha(prog(f.t, f.at('door is'), f.at('door is') + 0.4), () => label('THE DOOR IS OPEN', 960, 140, 1, ORANGE, 46));
  } },

  // ---- 3. the tools --------------------------------------------------------------------
  '3a': { bg: ['#141a33', '#07080d'], draw(f) { words(f, ['EVERYTHING', 'YOU *NEED*'], { size: 150 }); } },
  '3b': { draw(f) {
    const items = [[0.2, () => L.laptop(0, 40, 0.62, () => { dark(); T('~', 320, 200, 70, MUTED, { mono: true }); }), 'A COMPUTER', ''],
      [f.at('Claude Pro'), () => { card(-200, -150, 400, 300, '#151823', 30, ORANGE, 6); T('CLAUDE PRO', 0, -60, 44, ORANGE, { spacing: 3 }); T('$20', 0, 40, 110, CREAM, { mono: true }); }, 'CLAUDE PRO', '/ month'],
      [f.at('ElevenLabs account'), () => labsTile(0, 0, 1.25), 'ELEVENLABS', 'account']];
    items.forEach(([t0, fn, s, sub], i) => { const k = pop(f.t, t0); if (k > 0) { at(360 + i * 600, 480, k, fn); T(s, 360 + i * 600, 760, 46, CREAM, { spacing: 3 }); if (sub) T(sub, 360 + i * 600, 820, 34, MUTED, { weight: 700 }); } });
  } },
  '3c': { draw(f) {
    terminal(f, 200, 170, 1520, 740, { title: 'claude  ~/my-channel', prompt: 'make a script file and check it runs', out: [['wrote script.js', MINT], ['ran it: error on line 4', RED], ['fixed it. running again...', GOLD], ['done', MINT]], cps: 30, size: 42, outGap: 0.75, spin: true });
    folder(1580, 240, 0.5 * pop(f.t, 0.2), ORANGE, 1);
  } },
  '3d': { draw(f) {
    const roles = [['WRITER', ORANGE], ['ANIMATOR', BLUE], ['EDITOR', MINT]];
    roles.forEach(([s, col], i) => { const k = pop(f.t, f.at(s)); if (k > 0) at(560, 300 + i * 200, k, () => { card(-260, -70, 520, 140, '#151823', 28, col, 5); T(s, 0, 3, 56, CREAM, { spacing: 4 }); }); });
    const k = pop(f.t, f.at('all in one')); if (k > 0) at(1360, 520, k, () => claudeTile(0, 0, 1.4));
    alpha(prog(f.t, f.at('all in one') + 0.3, f.at('all in one') + 0.6), () => { line([[840, 300], [1180, 480]], MUTED, 5); line([[840, 500], [1180, 520]], MUTED, 5); line([[840, 700], [1180, 560]], MUTED, 5); });
    alpha(prog(f.t, f.at('You talk'), f.at('You talk') + 0.4), () => T('YOU TALK. IT BUILDS.', 1360, 860, 54, ORANGE, { spacing: 3 }));
  } },
  '3e': { draw(f) {
    const k = pop(f.t, 0.2); if (k > 0) at(960, 300, k, () => labsTile(0, 0, 1.1));
    const parts = [['VOICES', () => wave(-120, 0, 240, 100, f.t, { n: 18 })], ['MUSIC', () => note(0, 0, 0.7, BLUE)], ['SOUND FX', () => { for (let i = 0; i < 3; i++) { const c = L.K.ctx(); c.strokeStyle = MINT; c.lineWidth = 8; c.beginPath(); c.arc(-40, 0, 30 + i * 28, -0.7, 0.7); c.stroke(); } circle(-40, 0, 14, MINT); }]];
    parts.forEach(([s, fn], i) => { const k2 = pop(f.t, f.at(['Voices', 'music and', 'sound effects'][i])); if (k2 > 0) at(460 + i * 500, 700, k2, () => { card(-200, -150, 400, 300, '#151823', 30, '#2a2f42', 4); at(0, -30, 1, fn); T(s, 0, 100, 40, CREAM, { spacing: 3 }); }); });
    alpha(prog(f.t, f.at('all made'), f.at('all made') + 0.4), () => T('all made from text', 960, 960, 44, MUTED, { weight: 700 }));
  } },
  '3e2': { draw(f) {
    wave(260, 420, 1400, 260, f.t, { n: 90, col: ORANGE });
    alpha(prog(f.t, f.at('the voice'), f.at('the voice') + 0.4), () => label('THIS VOICE', 960, 220, 1, ORANGE, 50));
    for (let i = 0; i < 6; i++) { const at0 = f.at('every note') + i * 0.3; const u = prog(f.t, at0, at0 + 2.5); if (u > 0 && u < 1) alpha(1 - u, () => note(300 + i * 260, 860 - u * 200, 0.5, BLUE)); }
    alpha(prog(f.t, f.at('every note'), f.at('every note') + 0.4), () => label('THIS MUSIC', 960, 960, 1, BLUE, 44));
  } },
  '3f': { draw(f) {
    const c0 = f.at('You connect'); const k = kin(f, c0, c0 + 1.2);
    at(lerp(400, 700, k), 520, 1.3, () => claudeTile(0, 0, 1));
    at(lerp(1520, 1220, k), 520, 1.3, () => labsTile(0, 0, 1));
    if (k > 0.98) { burst(960, 520, f.t, c0 + 1.2, MINT); at(960, 520, pop(f.t, c0 + 1.2), () => { circle(0, 0, 60, MINT); line([[-24, 2], [-6, 20], [26, -16]], INK, 12); }); }
    alpha(prog(f.t, f.at('One time'), f.at('One time') + 0.4), () => { label('ONE TIME SETUP', 960, 820, 1, ORANGE, 46); T('a couple of minutes', 960, 920, 40, MUTED, { weight: 700 }); });
  } },
  '3f2': { draw(f) {
    // a browser tab crossed out, then everything from one terminal
    const w0 = f.at('their website'); const k = 1 - kin(f, w0, w0 + 0.4); if (k > 0) alpha(k, () => { windowFrame(560, 220, 800, 300, 'website'); line([[600, 300], [1320, 480]], RED, 14); line([[600, 480], [1320, 300]], RED, 14); });
    alpha(prog(f.t, w0 + 0.2, w0 + 0.5), () => terminal({ t: f.t - w0 - 0.2 }, 260, 200, 1400, 700, { prompt: 'make the voice for chapter 1, then make some calm music', out: [['ElevenLabs: voice ready  ch1.mp3', MINT], ['ElevenLabs: music ready  calm.mp3', MINT], ['saved in your folder', CREAM]], cps: 30, size: 40, outGap: 0.6 }));
  } },
  '3f3': { draw(f) {
    const k = pop(f.t, 0.3); if (k > 0) at(620, 520, k, () => { card(-300, -200, 600, 400, '#151823', 36, MINT, 6); T('FREE PLAN', 0, -60, 64, MINT, { spacing: 4 }); T('to try it', 0, 40, 48, CREAM, { weight: 700 }); });
    const k2 = pop(f.t, f.at('paid plans')); if (k2 > 0) at(1300, 520, k2, () => { card(-300, -200, 600, 400, '#151823', 36, ORANGE, 6); T('PAID PLANS', 0, -60, 64, ORANGE, { spacing: 4 }); T('when you need more', 0, 40, 44, CREAM, { weight: 700 }); });
  } },
  '3g': { draw(f) {
    const no = [['CAMERA', f.at('No camera')], ['MICROPHONE*', f.at('No microphone')], ['EDITING SOFTWARE', f.at('No editing')]];
    no.forEach(([s, t0], i) => { const k = pop(f.t, t0); if (k > 0) at(960, 300 + i * 200, k, () => { card(-460, -70, 920, 140, '#151823', 28, '#2a2f42', 4); T(s.replace('*', ''), -400, 3, 56, CREAM, { align: 'left', spacing: 3 }); at(380, 0, pop(f.t, t0 + 0.3), () => L.check(0, 0, 1.3, false)); }); });
    alpha(prog(f.t, f.at("if you don't"), f.at("if you don't") + 0.4), () => T("* if you don't want one", 960, 940, 36, MUTED, { weight: 700 }));
  } },
  '3h': { bg: ['#2b1d12', '#0a0b10'], cam: { z: [1.0, 1.2] }, draw(f) { halo(960, 540, 700, ORANGE, 0.3); words(f, ["LET'S MAKE", 'A *VIDEO*'], { size: 150 }); const k = pop(f.t, f.at('Five steps')); if (k > 0) at(960, 900, k, () => { for (let i = 0; i < 5; i++) { card(-330 + i * 140, -40, 100, 80, ORANGE, 16); T(String(i + 1), -280 + i * 140, 3, 50, INK); } }); } },

  // ---- 4. step 1: the script -----------------------------------------------------------
  '4a': { draw(f) { stepTitle(f, 1, 'IDEA + SCRIPT'); at(960, 680, pop(f.t, 0.6), () => scriptPage(0, 0, 0.75, kin(f, 0.8, 2.4))); } },
  '4b': { draw(f) {
    const o = kin(f, 0.4, 1.2); folder(520, 540, 1.4 * pop(f.t, 0.2), ORANGE, o); T('my-channel/', 520, 760, 44, CREAM, { mono: true });
    alpha(prog(f.t, f.at('open Claude'), f.at('open Claude') + 0.4), () => terminal({ t: f.t - f.at('open Claude') }, 860, 320, 900, 460, { title: 'claude  ~/my-channel', prompt: 'hi! can you help me start a YouTube channel?', cps: 24, size: 36 }));
  } },
  '4c': { draw(f) {
    const qs = [['WHAT IS IT ABOUT?', ORANGE], ['WHO IS WATCHING?', BLUE], ['HOW SHOULD IT FEEL?', MINT]];
    qs.forEach(([q, col], i) => { const k = pop(f.t, f.at(['what your channel', 'who is watching', 'how you want'][i])); if (k > 0) at(1180, 300 + i * 220, k, () => { card(-460, -80, 920, 160, '#151823', 30, col, 5); T(q, 0, 3, 54, CREAM, { spacing: 2 }); }); });
    who(BERRY, { x: 420, y: 990, s: 1.1, pose: P.think, expr: 'neutral' });
  } },
  '4c2': { draw(f) {
    terminal(f, 200, 200, 1520, 680, { title: 'claude  ~/my-channel', prompt: 'I want a calm, honest channel about making money with AI, for people who are tired of hype.', out: [['Love it. Calm, honest, no hype.', CREAM], ['Here are ten first video ideas...', ORANGE]], cps: 32, size: 44, outGap: 0.6 });
  } },
  '4d': { draw(f) {
    const ideas = ['GET RICH QUICK', '10 AI HACKS', 'MY MORNING ROUTINE', 'AI WILL REPLACE YOU', 'CRYPTO + AI', 'TOP 5 TOOLS'];
    ideas.forEach((s, i) => { const k = pop(f.t, 0.2 + i * 0.15); const x = 560 + (i % 2) * 800; const y = 260 + Math.floor(i / 2) * 200; if (k > 0) at(x, y, k, () => { card(-340, -65, 680, 130, '#151823', 26, '#2a2f42', 4); T(s, 0, 3, 44, CREAM, { spacing: 2 }); const no = pop(f.t, f.at('Say no') + i * 0.2); if (no > 0) at(300, -40, no, () => L.check(0, 0, 1, false)); }); });
    alpha(prog(f.t, f.at('Ask for ten more'), f.at('Ask for ten more') + 0.4), () => label('TEN MORE, PLEASE', 960, 930, 1, ORANGE, 50));
  } },
  '4e': { draw(f) {
    const ideas = ['THE LAZY WAY', 'WHY SHORTS DON\'T PAY', 'CLAUDE RUNS YOUTUBE'];
    ideas.forEach((s, i) => { const k = pop(f.t, 0.2 + i * 0.2); const sel = i === 2 && f.t > f.at('little spark'); if (k > 0) at(960, 280 + i * 190, k * (sel ? 1 + 0.06 * Math.sin(f.t * 6) : 1), () => { card(-480, -70, 960, 140, '#151823', 28, sel ? ORANGE : '#2a2f42', sel ? 8 : 4); T(s, 0, 3, 52, sel ? ORANGE : CREAM, { spacing: 2 }); }); });
    if (f.t > f.at('little spark')) { for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + f.t; const r = 560 + Math.sin(f.t * 4 + i) * 20; alpha(0.8, () => L.star(960 + Math.cos(a) * r, 660 + Math.sin(a) * 110, 16, GOLD)); } }
    alpha(prog(f.t, f.at('write the script'), f.at('write the script') + 0.4), () => T('write it with me', 960, 900, 54, CREAM, { weight: 800 }));
  } },
  '4f': { draw(f) {
    who(BERRY, { x: 620, y: 1000, s: 1.1, pose: P.hold, expr: 'happy' });
    at(1260, 540, pop(f.t, 0.3), () => scriptPage(0, 0, 0.8, 1));
    if (f.t > f.at('Read the draft')) wave(980, 900, 560, 110, f.t, { n: 34 });
    alpha(prog(f.t, f.at('Read the draft'), f.at('Read the draft') + 0.4), () => label('READ IT OUT LOUD', 960, 140, 1, ORANGE, 50));
  } },
  '4g': { hits: ['Say it simpler', 'Cut this', 'Make the ending'], draw(f) {
    at(820, 560, 1, () => { card(-560, -380, 1120, 760, CREAM, 18);
      const ls = ['Furthermore, it is imperative to...', 'In todays fast paced digital world...', 'Unlock your full potential...'];
      ls.forEach((s, i) => { const at0 = f.at(['Say it simpler', 'Cut this', 'Make the ending'][i]) - 0.3; const k = kin(f, at0, at0 + 0.35); T(s, -500, -250 + i * 220, 44, '#6b6458', { align: 'left', weight: 600 }); line([[-510, -250 + i * 220], [-510 + 960 * k, -250 + i * 220]], RED, 8); });
    }, -0.01);
    const notes = ['SAY IT SIMPLER', 'CUT THIS', 'MAKE IT LAND']; notes.forEach((s, i) => { const k = pop(f.t, f.at(['Say it simpler', 'Cut this', 'Make the ending'][i])); if (k > 0) at(1560, 300 + i * 220, k, () => L.bubble(s, 0, 60, 1, { size: 36 })); });
  } },
  '4h': { draw(f) {
    const r = Math.min(3, Math.floor(f.t / 1.0) + 1);
    for (let i = 0; i < 3; i++) { const k = pop(f.t, i * 1.0); if (k > 0) at(560 + i * 400, 520, k * 0.62, () => scriptPage(0, 0, 1, 1, i)); if (k > 0) T(`ROUND ${i + 1}`, 560 + i * 400, 860, 40, i + 1 === r ? ORANGE : MUTED, { spacing: 3 }); }
    const a = prog(f.t, f.at('stops sounding'), f.at('stops sounding') + 0.6); alpha(a, () => { T('AI', 560, 200, 80, MUTED, { spacing: 4 }); line([[480, 200], [640, 200]], RED, 10); T('YOU', 1360, 200, 90, MINT, { spacing: 4, glow: MINT, blur: 20 }); });
  } },
  '4h2': { draw(f) {
    at(700, 540, pop(f.t, 0.2), () => scriptPage(0, 0, 0.9, 1));
    const c0 = f.at('counts the words'); const n = Math.round(lerp(0, 1520, easeOut(prog(f.t, c0, c0 + 1.6)))); const k = pop(f.t, 0.6); if (k > 0) at(1340, 440, k, () => { card(-300, -130, 600, 260, '#151823', 34, ORANGE, 6); T(fmt(n), 0, -20, 120, CREAM, { mono: true }); T('words', 0, 80, 44, MUTED, { weight: 700 }); });
    alpha(prog(f.t, f.at('how long'), f.at('how long') + 0.4), () => T('≈ 8:40', 1340, 720, 70, MINT, { mono: true }));
  } },
  '4i': { draw(f) {
    at(960, 340, pop(f.t, 0.2), () => { card(-420, -110, 840, 220, '#151823', 34, ORANGE, 6); T('~1,500 WORDS', 0, 3, 90, CREAM, { spacing: 3 }); });
    T('↓', 960, 560, 90, MUTED);
    at(960, 760, pop(f.t, f.at('eight minutes')), () => { card(-420, -110, 840, 220, '#151823', 34, MINT, 6); T('8+ MINUTES', 0, -20, 90, MINT, { spacing: 3 }); T('mid-video ads', 0, 62, 40, CREAM, { weight: 700 }); });
  } },
  '4j': { draw(f) {
    at(960, 560, 1, () => { card(-620, -380, 1240, 760, CREAM, 18);
      const ls = ['You have probably watched a faceless channel today.', 'And you had no idea how it was made.', 'No face. No camera.', 'Just a voice, some animation...'];
      const sep = kin(f, f.at('each sentence'), f.at('each sentence') + 1.2);
      ls.forEach((s, i) => { const y = lerp(-250 + i * 70, -260 + i * 150, sep); T(s, -560, y, 42, '#3b3630', { align: 'left', weight: 700 }); if (i && sep > 0.6) alpha(sep, () => line([[-560, y - 75], [560, y - 75]], '#d8cfbf', 3)); });
    });
    alpha(prog(f.t, f.at('its own line'), f.at('its own line') + 0.4), () => label('ONE SENTENCE PER LINE', 960, 990, 1, ORANGE, 44));
  } },
};
