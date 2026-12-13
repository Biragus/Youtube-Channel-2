// Shots for chapters 4 to 7: shorts vs long, how this video was made, the one thing, the close.
const L = require('./lib');
const { W, H, T, card, line, circle, at, alpha, pop, prog, ease, easeOut, lerp, clamp, rnd, who, P, ORANGE, CREAM, MUTED, GREEN, RED, GOLD, BLUE, MINT, INK,
  BERRY, HOME, walker, words, label, terminal, chart, axes, thumb, clock, folder, mic, note, moneyRain, bar, wave, halo, burst, kin, fmt, windowFrame } = L;
const cx = () => L.K.ctx();
const CROWD = ['#c0392b', '#2e86c1', '#d68910', '#1e8449', '#7d3c98', '#5d6d7e'].map((col, i) => ({ hair: { type: i % 2 ? 'short' : 'curly', color: '#2b2b33' }, top: { type: 'tee', color: col, sleeves: 'short' }, pants: '#3b4252', shoes: '#e5e5e5' }));
const dark = () => { cx().fillStyle = '#0f1420'; cx().fillRect(0, 0, 640, 400); };
// a vertical short on a phone screen (400x720 area)
function shortScreen(t, seed = 0) { for (let i = 0; i < 3; i++) { const y = ((i * 720 - t * 520) % 2160 + 2160) % 2160 - 720; cx().fillStyle = ['#ff6b6b', '#4dabf7', '#ffd43b', '#69db7c'][(i + seed) % 4]; cx().fillRect(0, y, 400, 720); circle(200, y + 300, 90, 'rgba(0,0,0,0.18)'); } }
function stepTitle(f, n, title) { const k = pop(f.t, 0.05, 0.3); const w = 180 + 30 + L.textWidth(title, 64, false, 4); at(960, 150, k, () => { const x0 = -w / 2; card(x0, -60, 180, 120, ORANGE, 24); T(String(n), x0 + 90, 4, 90, INK); T(title, x0 + 210, 4, 64, CREAM, { align: 'left', spacing: 4 }); }, -0.02); }
function stillCard(x, y, s, i, sel) { at(x, y, s, () => { card(-160, -90, 320, 180, '#151823', 14, sel ? ORANGE : '#2a2f42', sel ? 8 : 4); who(BERRY, { x: -60, y: 70, s: 0.32, pose: ['stand', 'point', 'cheer', 'wave'][i % 4], expr: ['neutral', 'happy', 'happy', 'tired'][i % 4], still: true }); card(20, -40 + (i % 3) * 10, 110, 60 + (i % 2) * 30, ['#ff8a3d', '#4dabf7', '#3ddc97'][i % 3], 10); }); }

module.exports = {
  // ---- 4. shorts vs long ------------------------------------------------------------
  '4a': { draw(f) {
    for (let i = 0; i < 8; i++) { const sp = 150 + (i % 3) * 25; const x = ((160 + i * 270 + f.t * sp) % 2200) - 140; walker({ x, y: 980, s: 0.7, dist: f.t * sp, ph: i * 0.37, spec: CROWD[i % CROWD.length], expr: 'happy' }); }
    L.phone(960, 430, 0.8, 1, () => shortScreen(f.t));
    ['15s', '30s', '60s'].forEach((s, i) => label(s, 520 + i * 440, 140, pop(f.t, 1.6 + i * 0.4), ORANGE, 48));
  } },
  '4b': { hits: [2.2], draw(f) {
    who(BERRY, { x: 560, y: 960, s: 1.1, pose: 'phone', expr: 'smile' });
    L.phone(1280, 540, 0.95, 1, () => shortScreen(f.t * 0.5, 1));
    if (f.t > 2.0) { const v = lerp(1200, 2400000, ease(prog(f.t, 2.0, 3.6))); at(1280, 140, pop(f.t, 2.0), () => { card(-250, -60, 500, 120, '#0d0f16', 24, MINT, 5); T(`${fmt(v)} views`, 0, 4, 52, MINT, { mono: true }); }); burst(1280, 540, f.t, 2.1, GOLD); }
  } },
  '4c': { bg: ['#2a1416', '#0a0b10'], draw(f) {
    label('SHORTS RPM', 960, 220, pop(f.t, 0.2), RED, 54);
    at(960, 520, pop(f.t, 0.8), () => T('$0.01 – $0.10', 0, 0, 170, RED, { mono: true, glow: RED }));
    alpha(prog(f.t, 1.6, 2), () => T('per 1,000 views', 960, 700, 60, CREAM, { weight: 700 }));
    for (let i = 0; i < 5; i++) { const k = prog(f.t, 2 + i * 0.2, 3 + i * 0.2); if (k > 0 && k < 1) alpha(1 - k, () => T('¢', 400 + i * 280, 820 + k * 200, 80, GOLD)); }
  } },
  '4d': { draw(f) {
    const k = kin(f, 1.0, 2.6);
    card(170, 200, 760, 640, '#151823', 30, RED, 5); card(990, 200, 760, 640, '#151823', 30, MINT, 5);
    T('SHORT', 550, 270, 50, RED, { spacing: 6 }); T('LONG VIDEO', 1370, 270, 50, MINT, { spacing: 6 });
    T('1,000,000 views', 550, 400, 56, CREAM, { mono: true }); T('20,000 views', 1370, 400, 56, CREAM, { mono: true });
    T(`≈ $${fmt(50 * k)}`, 550, 620, 120, RED, { mono: true }); T(`≈ $${fmt(80 * k)}`, 1370, 620, 120, MINT, { mono: true });
    alpha(prog(f.t, 3, 3.4), () => T('at $0.05 vs $4 RPM', 960, 920, 40, MUTED, { weight: 700 }));
  } },
  '4e': { cam: { z: [1.1, 1.0] }, draw(f) {
    // a crowd of phones all fighting for one swipe
    for (let i = 0; i < 18; i++) { const x = 140 + (i % 6) * 330 + Math.sin(f.t * 3 + i) * 10; const y = 300 + Math.floor(i / 6) * 300 + Math.cos(f.t * 2.5 + i) * 10; at(x, y, 0.33, () => L.phone(0, 0, 1, 1, () => shortScreen(f.t * 0.6 + i * 0.3, i))); }
    alpha(prog(f.t, 1.6, 2.0), () => { card(460, 900, 1000, 120, '#0d0f16', 30, RED, 5); T('EVERYONE WANTS THE SAME SWIPE', 960, 962, 46, CREAM, { spacing: 2 }); });
  } },
  '4e2': { draw(f) {
    who(BERRY, { x: 560, y: 980, s: 1.2, pose: 'slump', expr: 'tired' });
    const v = ease(prog(f.t, 0.5, 3.4)); at(1300, 380, 1, () => { card(-400, -150, 800, 300, '#151823', 30, '#2a2f42', 4); T('VIEWS', -340, -80, 36, MUTED, { align: 'left', spacing: 4 }); T(fmt(v * 3200000), 340, -80, 52, CREAM, { align: 'right', mono: true }); T('EARNED', -340, 40, 36, MUTED, { align: 'left', spacing: 4 }); T(`$${fmt(v * 112)}`, 340, 40, 70, RED, { align: 'right', mono: true }); });
    alpha(prog(f.t, 3, 3.4), () => label('PHONE BILL: $95', 1300, 700, 1, GOLD, 46));
  } },
  '4f': { draw(f) {
    // a quiet road with few runners
    card(0, 760, W, 320, '#141722', 0); for (let i = 0; i < 8; i++) card(((i * 300 - f.t * 300) % 2400 + 2400) % 2400 - 200, 900, 160, 18, '#3a3f55', 6);
    walker({ x: 760, y: 900, s: 1.0, dist: f.t * 300, expr: 'determined' }); walker({ x: 1500, y: 900, s: 0.8, dist: f.t * 300, ph: 0.4, spec: CROWD[3], expr: 'neutral' });
    words(f, ['FEWER PEOPLE.', '*LESS* COMPETITION.'], { size: 96, y: 300 });
  } },
  '4g': { hits: [1.6, 2.2, 2.8], draw(f) {
    // a long timeline with ad slots dropping in
    const x0 = 260; const w = 1400; card(x0, 520, w, 60, '#1d2130', 30); const p = (f.t / f.d); card(x0, 520, w * p, 60, ORANGE, 30);
    T('0:00', x0, 630, 34, MUTED, { mono: true }); T('10:00', x0 + w, 630, 34, MUTED, { mono: true }); line([[x0 + w * 0.8, 500], [x0 + w * 0.8, 600]], CREAM, 4); T('8:00', x0 + w * 0.8, 650, 30, CREAM, { mono: true });
    [0, 0.3, 0.55, 0.8].forEach((u, i) => { const k = pop(f.t, 1.0 + i * 0.6); if (k > 0) at(x0 + w * u, 440 - (1 - k) * 200, k, () => { card(-50, -40, 100, 80, GOLD, 14, INK, 5); T('AD', 0, 3, 36, INK); }); });
    words(f, ['MORE TIME, *MORE ADS*'], { size: 90, y: 220 }); alpha(prog(f.t, 3.4, 3.8), () => T('mid-roll ads unlock at 8 minutes', 960, 820, 46, MUTED, { weight: 700 }));
  } },
  '4h': { draw(f) {
    who(BERRY, { x: 600, y: 960, s: 1.0, pose: 'wave', expr: 'happy' });
    for (let i = 0; i < 6; i++) { const k = pop(f.t, 0.5 + i * 0.35); if (k > 0) who(i + 1, { x: 1050 + (i % 3) * 230, y: 600 + Math.floor(i / 3) * 360, s: 0.6 * k, pose: i % 2 ? 'cheer' : 'wave', expr: 'happy' }); }
    const k = pop(f.t, 2.8); if (k > 0) at(1280, 140, k, () => { card(-280, -60, 560, 120, RED, 30); T('SUBSCRIBED ✓', 0, 4, 52, CREAM); });
  } },
  '4i': { draw(f) { label('8+ MINUTES', 960, 300, pop(f.t, 0.3), ORANGE, 80); at(960, 600, pop(f.t, 0.8), () => thumb(0, 0, 1.4, { len: '9:00', color: '#2b3352' })); alpha(prog(f.t, 2.4, 2.8), () => T('just like this one', 960, 900, 56, CREAM, { weight: 700 })); } },
  '4j': { bg: ['#2b1d12', '#0a0b10'], cam: { z: [1.0, 1.3] }, draw(f) { halo(960, 540, 700, ORANGE, 0.3); words(f, ['HOW DO YOU', 'ACTUALLY *BUILD ONE?*'], { size: 120 }); } },

  // ---- 5. how this video was made --------------------------------------------------
  '5a': { draw(f) {
    at(620, 560, pop(f.t, 0.3), () => L.laptop(0, 200, 0.9, () => { dark(); T('claude', 320, 200, 70, ORANGE, { mono: true }); }));
    T('+', 1060, 520, 120, MUTED);
    at(1440, 520, pop(f.t, 1.2), () => { card(-280, -200, 560, 400, '#151823', 34, ORANGE, 6); T('CLAUDE PRO', 0, -100, 56, ORANGE, { spacing: 4 }); T('$20', 0, 30, 150, CREAM, { mono: true }); T('/ month', 0, 130, 40, MUTED, { weight: 700 }); });
    alpha(prog(f.t, 3.0, 3.4), () => T("THAT'S THE WHOLE KIT", 960, 960, 54, CREAM, { spacing: 3 }));
  } },
  '5b': { draw(f) {
    terminal(f, 260, 180, 1400, 720, { prompt: 'make a folder called scenes and draw the first shot', out: [['created scenes/', MINT], ['wrote scenes/shot-01.js', MINT], ['ran it: error on line 12', RED], ['fixed it. rendering again...', GOLD], ['done: shot-01.png', MINT]], cps: 30, size: 40, outGap: 0.7, spin: true });
  } },
  '5b2': { draw(f) {
    // the loop: four boxes, then arrows slide from each box to the next, one after the other
    const steps = [['YOU EXPLAIN', CREAM, 960, 250], ['IT BUILDS', ORANGE, 1490, 540], ['YOU CHECK', BLUE, 960, 830], ['IT IMPROVES', MINT, 430, 540]];
    const arcs = [[[1180, 250], [1490, 250], [1490, 480]], [[1490, 600], [1490, 830], [1180, 830]], [[740, 830], [430, 830], [430, 600]], [[430, 480], [430, 250], [740, 250]]];
    const q = ([p0, p1, p2], u) => [(1 - u) ** 2 * p0[0] + 2 * (1 - u) * u * p1[0] + u * u * p2[0], (1 - u) ** 2 * p0[1] + 2 * (1 - u) * u * p1[1] + u * u * p2[1]];
    // timed to the voice: "You explain, it builds, you check, it improves." (seconds into the shot, from the pauses in the take)
    const SAY = [3.4, 4.27, 5.14, 5.89, 6.45];
    // the patient assistant: a friendly robot in the middle that waves at the viewer, then settles smaller while the loop runs
    const rk = pop(f.t, 0.1); const settle = easeOut(prog(f.t, 2.9, 3.4)); const wave = Math.sin(f.t * 9) * (1 - settle);
    if (rk > 0) at(960, lerp(560, 545, settle) + Math.sin(f.t * 2.4) * 6, rk * lerp(1.15, 0.72, settle), () => {
      const c = cx(); circle(0, 190, 0, '#000'); c.fillStyle = 'rgba(0,0,0,0.25)'; c.beginPath(); c.ellipse(0, 200, 120, 16, 0, 0, Math.PI * 2); c.fill();
      // body
      card(-95, 40, 190, 150, '#e9edf5', 40, '#b9c2d3', 6); card(-45, 80, 90, 56, '#ff8a3d', 18); circle(0, 108, 12, '#fff3e6');
      // left arm resting, right arm waving
      line([[-95, 70], [-135, 150]], '#b9c2d3', 22); circle(-137, 155, 18, '#e9edf5');
      c.save(); c.translate(95, 70); c.rotate(lerp(-2.3, -0.5, settle) + wave * 0.35); line([[0, 0], [0, 90]], '#b9c2d3', 22); circle(0, 95, 20, '#e9edf5'); c.restore();
      // head with a screen face
      line([[0, -150], [0, -190]], '#b9c2d3', 8); circle(0, -198, 14, '#ff8a3d');
      card(-130, -150, 260, 190, '#e9edf5', 56, '#b9c2d3', 6); card(-100, -122, 200, 132, '#1a1f2c', 36);
      const blink = (f.t % 2.6) < 0.12 ? 0.15 : 1;
      c.fillStyle = '#7ce7ff'; for (const ex of [-42, 42]) { c.beginPath(); c.ellipse(ex, -66, 16, 20 * blink, 0, 0, Math.PI * 2); c.fill(); }
      c.strokeStyle = '#7ce7ff'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.arc(0, -40, 30, 0.25 * Math.PI, 0.75 * Math.PI); c.stroke();
      circle(-150, -60, 0, '#000'); card(-142, -80, 14, 44, '#b9c2d3', 6); card(128, -80, 14, 44, '#b9c2d3', 6);
    });
    arcs.forEach((arc, i) => {
      const k = easeOut(prog(f.t, SAY[i + 1] - 0.45, SAY[i + 1])); if (k <= 0) return; const col = steps[(i + 1) % 4][1];
      const pts = []; for (let j = 0; j <= 30; j++) pts.push(q(arc, 0.06 + (j / 30) * 0.86 * k));
      line(pts, col, 10);
      const [ex, ey] = pts[pts.length - 1]; const [px, py] = pts[pts.length - 2]; const ang = Math.atan2(ey - py, ex - px);
      cx().save(); cx().translate(ex, ey); cx().rotate(ang); cx().fillStyle = col; cx().beginPath(); cx().moveTo(18, 0); cx().lineTo(-16, -17); cx().lineTo(-16, 17); cx().closePath(); cx().fill(); cx().restore();
    });
    steps.forEach(([s, col, x, y], i) => { const ghost = pop(f.t, 2.9 + i * 0.08); const lit = pop(f.t, SAY[i] - 0.05); const flash = i === 0 ? pop(f.t, SAY[4]) * (1 - prog(f.t, SAY[4] + 0.2, SAY[4] + 0.6)) : 0;
      if (ghost > 0) at(x, y, Math.max(ghost * 0.92, lit) + flash * 0.08, () => { alpha(0.25 + 0.75 * lit, () => { card(-220, -60, 440, 120, '#151823', 30, lit > 0 ? col : MUTED, 6); T(s, 0, 4, 46, lit > 0 ? col : MUTED, { spacing: 2 }); }); }); });
  } },
  '5c': { draw(f) {
    stepTitle(f, 1, 'TELL IT WHAT YOU WANT');
    const o = kin(f, 0.6, 1.4); folder(560, 560, 1.4 * pop(f.t, 0.3), ORANGE, o); T('my-channel/', 560, 760, 44, CREAM, { mono: true });
    alpha(prog(f.t, 1.6, 2.0), () => terminal({ t: f.t - 1.6 }, 900, 360, 860, 420, { title: 'claude  ~/my-channel', prompt: 'hi! here is what I want...', cps: 18 }));
  } },
  '5d': { cam: { z: [1.15, 1.02] }, draw(f) {
    terminal(f, 180, 170, 1560, 760, { prompt: 'I want an animated YouTube channel. Stickman characters, eight minute videos. Help me plan it.', out: [['Great idea. A few questions first:', CREAM], ['1. What is the channel about?', ORANGE], ['2. Who is it for?', ORANGE], ['3. What tone: funny, calm, dramatic?', ORANGE]], cps: 28, size: 42, outGap: 0.5 });
  } },
  '5e': { draw(f) {
    const k = prog(f.t, 0.4, 0.8); alpha(1 - prog(f.t, 2.0, 2.4), () => { at(960, 480, 1, () => { T('{ } ; => const', 0, 0, 120, MUTED, { mono: true }); line([[-480, 40], [480, -40]], RED, 18 * k); }); T('NO CODE NEEDED', 960, 720, 70, CREAM, { spacing: 4 }); });
    alpha(prog(f.t, 2.2, 2.6), () => words({ t: f.t - 2.2 }, ['KNOW WHAT YOU WANT.', 'SAY IT *CLEARLY.*'], { size: 110 }));
  } },
  '5e2': { draw(f) {
    who(BERRY, { x: 420, y: 960, s: 1.1, pose: P.think, expr: 'worried' });
    const qs = ['Who is the hero?', 'How should it end?', 'Bright colours or dark?', 'How long is each scene?'];
    qs.forEach((q, i) => { const k = pop(f.t, 0.6 + i * 0.6); if (k > 0) at(1200, 250 + i * 170, k, () => { card(-400, -60, 800, 120, '#151823', 30, ORANGE, 5); T('?', -340, 4, 60, ORANGE); T(q, -280, 4, 46, CREAM, { align: 'left', weight: 700 }); }); });
    if (f.t > 3.4) L.thought(420, 300, 140, pop(f.t, 3.4), () => T('oh, I see!', 0, 0, 40, INK));
  } },
  '5f': { draw(f) {
    stepTitle(f, 2, 'THE SCRIPT');
    at(760, 590, pop(f.t, 0.3), () => { card(-320, -380, 640, 760, CREAM, 18); for (let i = 0; i < 11; i++) { const k = kin(f, 0.6 + i * 0.12, 0.9 + i * 0.12); card(-260, -320 + i * 62, (360 + rnd(i) * 160) * k, 22, '#b9b2a6', 8); } }, -0.03);
    who(BERRY, { x: 1400, y: 980, s: 1.0, pose: P.hold, expr: 'neutral' });
    if (f.t > 2.4) { wave(1150, 340, 500, 120, f.t, { n: 40, k: 0.8 }); }
  } },
  '5g': { draw(f) {
    at(960, 560, 1, () => { card(-620, -360, 1240, 720, CREAM, 18); const ls = ['Furthermore, one must consider...', 'It is imperative to leverage...', 'In conclusion, the synergy...'];
      const fx = ['Honestly? I was sceptical too.', 'This part surprised me.', 'Here is what I learned.'];
      ls.forEach((s, i) => { const at0 = 0.8 + i * 1.0; const k = kin(f, at0, at0 + 0.4); T(s, -540, -220 + i * 180, 46, '#6b6458', { align: 'left', weight: 600 }); line([[-550, -220 + i * 180], [-550 + 1000 * k, -220 + i * 180]], RED, 8); alpha(prog(f.t, at0 + 0.4, at0 + 0.7), () => T(fx[i], -540, -160 + i * 180, 50, '#1b6e3b', { align: 'left', weight: 800 })); });
    }, 0.01);
    alpha(prog(f.t, 4.4, 4.8), () => label('MORE ON THIS SOON', 960, 970, 1, ORANGE, 40));
  } },
  '5h': { draw(f) {
    stepTitle(f, 3, 'THE LOOK');
    windowFrame(140, 280, 700, 600, 'scene.js'); ["bg('#1b1e2b')", "who('berry', {", "  pose: 'wave' })", "icon('laptop')", "text('HELLO')"].forEach((s, i) => alpha(prog(f.t, 0.4 + i * 0.3, 0.6 + i * 0.3), () => T(s, 190, 390 + i * 80, 40, ORANGE, { mono: true, align: 'left', weight: 600 })));
    at(1360, 580, 1, () => { card(-460, -300, 920, 600, '#1b1e2b', 24, '#2a2f42', 4); alpha(prog(f.t, 1.0, 1.3), () => who(BERRY, { x: -200, y: 260, s: 0.9, pose: 'wave', expr: 'happy' })); alpha(prog(f.t, 1.6, 1.9), () => L.laptop(150, 120, 0.3, dark)); alpha(prog(f.t, 2.0, 2.3), () => T('HELLO', 150, -180, 90, ORANGE)); });
  } },
  '5i': { cam: { z: [1.0, 1.18], x: [0, -50], r: [0, 0.02] }, hits: [3.4], draw(f) {
    const tags = [['PUSH IN', 0.3], ['PAN', 1.6], ['SHAKE', 3.4]]; tags.forEach(([s, t0], i) => label(s, 560 + i * 400, 300, pop(f.t, t0) * (f.t > t0 ? 1 : 0), i === 2 ? RED : ORANGE, 56));
    who(BERRY, { x: 960, y: 960, s: 1.2, pose: 'power', expr: 'happy' });
    // camera brackets
    const b = 60; [[300, 330], [1620, 330], [300, 900], [1620, 900]].forEach(([x, y], i) => { const sx = i % 2 ? -1 : 1; const sy = i > 1 ? -1 : 1; line([[x, y + sy * b], [x, y], [x + sx * b, y]], CREAM, 8); });
    if (Math.floor(f.t * 2) % 2) circle(360, 380, 14, RED);
  } },
  '5j': { draw(f) {
    for (let i = 0; i < 12; i++) { const x = 330 + (i % 4) * 420; const y = 260 + Math.floor(i / 4) * 260; const k = pop(f.t, 0.2 + i * 0.1); if (k > 0) stillCard(x, y, k, i, i === 6 && f.t > 2); }
    if (f.t > 2.4) at(1170, 470, pop(f.t, 2.4), () => L.bubble('make him smaller', 0, 0, 1, { size: 40 }));
    if (f.t > 3.6) at(1170, 520, pop(f.t, 3.6), () => L.K.tick(0, 0, 1.2));
  } },
  '5k': { hits: [0.4, 1.3, 2.2], draw(f) {
    const notes = [['BIGGER.', 0.3], ['SLOWER.', 1.2], ['MORE TIRED.', 2.1]]; const i = notes.filter((n) => f.t >= n[1]).length - 1;
    const scale = [1, 1.35, 1.35, 1.35][i + 1] ?? 1; const expr = i >= 2 ? 'tired' : 'neutral';
    who(BERRY, { x: 600, y: 980, s: 1.0 * (i >= 0 ? 1.35 : 1), pose: i >= 2 ? 'slump' : 'stand', expr });
    notes.forEach(([s, t0], j) => { const k = pop(f.t, t0); if (k > 0) at(1320, 300 + j * 200, k, () => T(s, 0, 0, 100, j === i ? ORANGE : MUTED)); });
    void scale;
  } },
  '5k2': { draw(f) {
    // a director's chair and a megaphone
    who(BERRY, { x: 760, y: 960, s: 1.15, pose: 'point', expr: 'smile' });
    at(1100, 860, 1, () => { card(-140, -40, 280, 30, '#6b4a2f', 6); line([[-120, -10], [-60, 160]], '#6b4a2f', 14); line([[120, -10], [60, 160]], '#6b4a2f', 14); line([[-120, 160], [120, -10]], '#6b4a2f', 10); card(-140, -150, 280, 70, '#1b1b1f', 6); T('DIRECTOR', 0, -114, 34, CREAM, { spacing: 4 }); });
    alpha(prog(f.t, 0.6, 1.0), () => { T('ANIMATOR', 1320, 300, 70, MUTED); line([[1150, 300], [1150 + 340 * kin(f, 1.0, 1.4), 300]], RED, 12); });
    alpha(prog(f.t, 1.6, 2.0), () => T('DIRECTOR', 1320, 440, 96, ORANGE, { glow: ORANGE }));
  } },
  '5l': { draw(f) {
    stepTitle(f, 4, 'THE VOICE');
    at(560, 560, pop(f.t, 0.4), () => mic(0, 0, 1.3)); T('YOUR MIC', 560, 860, 44, CREAM, { spacing: 4 });
    T('or', 960, 560, 60, MUTED, { weight: 700 });
    at(1360, 560, pop(f.t, 1.4), () => { card(-260, -170, 520, 340, '#151823', 30, ORANGE, 5); wave(-200, 0, 400, 160, f.t, { n: 30 }); }); T('AI VOICE TOOL', 1360, 860, 44, CREAM, { spacing: 4 });
  } },
  '5m': { draw(f) {
    const gaps = [[0.18, 0.22], [0.41, 0.45], [0.63, 0.67], [0.84, 0.88]]; wave(160, 420, 1600, 220, f.t, { gaps, n: 120 });
    gaps.forEach(([a, b], i) => { const k = pop(f.t, 0.8 + i * 0.4); if (k > 0) at(160 + 1600 * (a + b) / 2, 640, k, () => { line([[0, -360], [0, -40]], ORANGE, 6); card(-36, -30, 72, 60, ORANGE, 12); T('✂', 0, 3, 34, INK); }); });
    for (let i = 0; i < 5; i++) { const k = pop(f.t, 2.4 + i * 0.2); if (k > 0) stillCard(160 + 1600 * [0.09, 0.32, 0.54, 0.76, 0.94][i], 840, 0.6 * k, i, false); }
  } },
  '5m2': { draw(f) {
    // shots flicking past like a film strip
    const off = (f.t * 420) % 440; card(0, 330, W, 420, '#0d0f16', 0); for (let i = -1; i < 6; i++) { const x = i * 440 - off + 220; for (let j = 0; j < 6; j++) { card(x - 200 + j * 72, 345, 40, 26, '#2a2f42', 4); card(x - 200 + j * 72, 715, 40, 26, '#2a2f42', 4); } stillCard(x, 540, 1.15, i + 20 + Math.floor(f.t * 420 / 440), false); }
    label('A NEW SHOT EVERY FEW SECONDS', 960, 180, pop(f.t, 0.4), ORANGE, 46);
  } },
  '5n': { draw(f) {
    stepTitle(f, 5, 'MUSIC + SOUND');
    const tracks = [['VOICE', CREAM, 1.0], ['MUSIC', BLUE, 0.22], ['EFFECTS', ORANGE, 0.5]];
    tracks.forEach(([n, col, v], i) => { const x = 620 + i * 340; const k = kin(f, 0.5 + i * 0.3, 1.2 + i * 0.3); card(x - 40, 300, 80, 560, '#1d2130', 40); const h = 560 * v * k; card(x - 40, 860 - h, 80, h, col, 40); card(x - 70, 860 - h - 22, 140, 44, CREAM, 12); T(n, x, 920, 36, col, { spacing: 4 }); });
    at(1560, 560, pop(f.t, 2.0), () => { circle(0, 0, 120, '#151823'); T('👂', 0, 6, 110); });
  } },
  '5o': { hits: [0.6], draw(f) {
    const q = prog(f.t, 2.4, 3.6); const amp = lerp(1, 0.25, q);
    wave(260, 500, 1400, 520 * amp, f.t, { n: 70, col: q > 0.5 ? MINT : RED });
    alpha(1 - q, () => label('TOO LOUD', 960, 180, pop(f.t, 0.4), RED, 60));
    alpha(q, () => label('QUIETER ✓', 960, 180, 1, MINT, 60));
    alpha(prog(f.t, 1.6, 2.0), () => L.bubble('quieter, please', 1500, 860, 1, { size: 44 }));
  } },
  '5p': { draw(f) {
    stepTitle(f, 6, 'RENDER');
    const k = ease(prog(f.t, 0.6, 3.8)); L.bar(360, 520, 1200, k, { h: 70, label: 'episode.mp4', value: `${Math.round(k * 100)}%`, col: ORANGE });
    if (k > 0.99) { at(960, 790, pop(f.t, 3.9), () => { card(-280, -70, 560, 140, MINT, 34); T('READY TO UPLOAD', 0, 4, 46, INK, { spacing: 3 }); }); }
    alpha(prog(f.t, 4.6, 5.0), () => thumb(1600, 840, 0.7, { color: '#3a2a48', len: 'THUMB' }));
  } },
  '5p2': { draw(f) {
    who(HOME, { x: 220, y: 1010, s: 0.8, pose: P.sitFloor, expr: 'neutral', look: 0.6 });
    windowFrame(360, 140, 1200, 640, 'watch it like a viewer'); card(380, 210, 1160, 550, '#0e1018', 0); const p = (f.t / f.d); card(400, 730, 1120 * p, 12, ORANGE, 6);
    stillCard(960, 470, 2.2, Math.floor(f.t * 1.5), false);
    if (f.t > 3.4) at(1500, 300, pop(f.t, 3.4), () => { card(-160, -50, 320, 100, GOLD, 20); T('FIX THIS', 0, 4, 40, INK, { spacing: 3 }); });
  } },
  '5q': { draw(f) {
    // building an engine: gears turning
    const gear = (x, y, r, a, col) => at(x, y, 1, () => { cx().fillStyle = col; for (let i = 0; i < 10; i++) { cx().save(); cx().rotate(a + (i / 10) * Math.PI * 2); cx().fillRect(-r * 0.16, -r * 1.18, r * 0.32, r * 0.3); cx().restore(); } circle(0, 0, r, col); circle(0, 0, r * 0.4, '#11131c'); });
    gear(760, 540, 180 * pop(f.t, 0.2), f.t * 0.8, ORANGE); gear(1060, 360, 110 * pop(f.t, 0.6), -f.t * 1.3, BLUE); gear(1100, 720, 130 * pop(f.t, 1.0), -f.t * 1.1 + 0.2, MINT);
    alpha(prog(f.t, 1.6, 2.0), () => label('VIDEO 1: BUILD THE ENGINE', 960, 960, 1, ORANGE, 46));
  } },
  '5r': { draw(f) {
    // one machine, videos coming out
    at(560, 560, 1, () => { card(-260, -200, 520, 400, '#151823', 30, ORANGE, 6); T('YOUR ENGINE', 0, -120, 42, ORANGE, { spacing: 4 }); for (let i = 0; i < 3; i++) circle(-120 + i * 120, 40, 40, ['#ff8a3d', '#4dabf7', '#3ddc97'][i]); });
    for (let i = 0; i < 6; i++) { const t0 = 0.4 + i * 0.7; const k = kin(f, t0, t0 + 0.9); if (k > 0) thumb(lerp(820, 1500 + (i % 2) * 120, k), 220 + i * 120, 0.45, { color: ['#2b3352', '#3a2a48', '#1f3346'][i % 3], len: `EP ${i + 2}` }); }
    alpha(prog(f.t, 3.6, 4.0), () => label('≈ 1 HOUR A DAY', 960, 980, 1, MINT, 50));
  } },
  '5r2': { draw(f) {
    const parts = [['MORNING', 'write the script', GOLD], ['LUNCH', 'review the scenes', ORANGE], ['EVENING', 'give your notes', BLUE]];
    parts.forEach(([a, b, col], i) => { const k = pop(f.t, 0.3 + i * 1.0); if (k > 0) at(380 + i * 580, 540, k, () => { card(-250, -260, 500, 520, '#151823', 34, col, 6); clock(0, -90, 0.7, 2 + i * 3, { ring: col, speed: 0.2 }); T(a, 0, 110, 52, col, { spacing: 4 }); T(b, 0, 180, 38, CREAM, { weight: 700 }); }); });
  } },

  // ---- 6. the one thing ------------------------------------------------------------
  '6a': { draw(f) { words(f, ['TWO THINGS THAT', 'WILL SAVE YOU *TIME*'], { size: 110 }); const k = pop(f.t, 1.8); at(960, 860, k, () => { label('#1', -120, 0, 1, ORANGE, 60); label('#2', 120, 0, 1, RED, 60); }); } },
  '6b': { hits: [1.6], draw(f) {
    label('PRO TIP #1', 960, 200, pop(f.t, 0.1), ORANGE, 56);
    const k = prog(f.t, 0.8, 1.2); at(620, 560, 1, () => { card(-260, -110, 520, 220, '#151823', 24, '#2a2f42', 4); for (let r = 0; r < 3; r++) for (let c2 = 0; c2 < 8; c2++) card(-230 + c2 * 58, -80 + r * 58, 48, 48, '#2a2f42', 8); line([[-300, -150], [300, 150]], RED, 20 * k); });
    T("DON'T TYPE.", 620, 820, 70, MUTED); at(1320, 560, pop(f.t, 1.5), () => mic(0, 40, 1.2, ORANGE)); alpha(prog(f.t, 1.5, 1.8), () => T('TALK.', 1320, 820, 90, ORANGE, { glow: ORANGE }));
  } },
  '6c': { draw(f) {
    who(BERRY, { x: 560, y: 960, s: 1.15, pose: 'wave', expr: 'happy' }); wave(760, 420, 300, 140, f.t, { n: 22, col: ORANGE });
    alpha(prog(f.t, 1.0, 1.4), () => terminal({ t: f.t - 1.0 }, 1120, 280, 680, 460, { title: 'voice', prompt: 'can you make the intro a bit punchier?', cps: 30, size: 32 }));
  } },
  '6d': { draw(f) {
    const lines = ['"Make the coffee cup bigger."', '"Cut this line."', '"That music is too loud."'];
    lines.forEach((s, i) => { const k = pop(f.t, 0.3 + i * 1.1); if (k > 0) at(960 + (i - 1) * 60, 300 + i * 200, k, () => { card(-560, -70, 1120, 140, '#151823', 40, ORANGE, 5); wave(-520, 0, 120, 60, f.t + i, { n: 10, lw: 5 }); T(s, -360, 4, 54, CREAM, { align: 'left', weight: 800 }); }); });
    alpha(prog(f.t, 4.2, 4.6), () => T('FASTER THAN TYPING', 960, 960, 54, MINT, { spacing: 3 }));
  } },
  '6d2': { bg: ['#141a33', '#07080d'], draw(f) {
    who(HOME, { x: 700, y: 960, s: 1.15, pose: P.sitFloor, expr: 'tired' }); card(470, 870, 460, 100, '#5c4bd1', 50);
    at(1360, 460, 1, () => { card(-300, -200, 600, 400, '#151823', 30, '#2a2f42', 4); T('typing a paragraph...', 0, -100, 34, MUTED, { mono: true }); card(-240, -30, 480 * (0.2 + 0.1 * Math.sin(f.t)), 20, '#2a2f42', 8); wave(-200, 110, 400, 90, f.t, { n: 26, col: MINT }); });
    alpha(prog(f.t, 1.6, 2.0), () => T('just say it', 1360, 760, 50, MINT, { weight: 800 }));
  } },
  '6e': { bg: ['#2a1416', '#0a0b10'], hits: [2.0], draw(f) {
    const open = kin(f, 1.6, 2.4);
    at(960, 520, 1, () => { card(-260, -200, 520, 400, '#1a1d2a', 36, RED, 8); cx().save(); cx().translate(60, -240); cx().rotate(-open * 0.7); card(-120, -80, 120, 160, 'rgba(0,0,0,0)', 60, RED, 18); cx().restore(); card(-80, -40, 160, 120, RED, 20); });
    halo(960, 520, 700, RED, 0.2 + open * 0.2); label('#2  THE ONE THING', 960, 880, pop(f.t, 2.2), RED, 56);
  } },
  '6f': { draw(f) {
    // identical thumbnails stamped out
    for (let i = 0; i < 15; i++) { const k = pop(f.t, 0.2 + i * 0.12); if (k > 0) thumb(330 + (i % 5) * 315, 260 + Math.floor(i / 5) * 230, 0.62 * k, { color: '#3a3f55', len: 'COPY' }); }
    alpha(prog(f.t, 2.6, 3.0), () => { card(360, 870, 1200, 130, '#0d0f16', 30, RED, 5); T('SAME VIDEO, NEW TITLE ×50', 960, 936, 52, RED, { spacing: 2 }); });
  } },
  '6g': { hits: [0.8], draw(f) {
    for (let i = 0; i < 15; i++) thumb(330 + (i % 5) * 315, 260 + Math.floor(i / 5) * 230, 0.62, { color: '#2a2d38', len: 'COPY' });
    L.K.tint('#000000', 0.45);
    at(960, 520, pop(f.t, 0.6), () => { card(-560, -130, 1120, 260, 'rgba(0,0,0,0)', 30, RED, 14); T('NOT ELIGIBLE', 0, -10, 130, RED); T('FOR MONETIZATION', 0, 90, 50, RED, { spacing: 6 }); }, -0.08);
    alpha(prog(f.t, 2.0, 2.4), () => T('even with views', 960, 900, 50, CREAM, { weight: 700 }));
  } },
  '6h': { draw(f) {
    thumb(960, 440, 1.8 * pop(f.t, 0.2), { color: '#2b3352', len: '10:00' }); halo(960, 440, 600, MINT, 0.18);
    ['YOUR STORY', 'YOUR OPINION', 'SOMETHING USEFUL'].forEach((s, i) => label(s, 400 + i * 560, 860, pop(f.t, 1.4 + i * 0.6), [ORANGE, BLUE, MINT][i], 40));
  } },
  '6h2': { draw(f) {
    const items = [['TEACHES SOMETHING', ORANGE], ['MAKES THEM FEEL', BLUE], ['SAVES THEM TIME', MINT]];
    items.forEach(([s, col], i) => { const k = pop(f.t, 0.4 + i * 0.8); if (k > 0) at(960, 300 + i * 200, k, () => { card(-500, -70, 1000, 140, '#151823', 34, col, 6); L.K.tick(-420, 0, 1); T(s, 40, 4, 60, CREAM, { spacing: 2 }); }); });
    alpha(prog(f.t, 3.4, 3.8), () => T('= WORTH PAYING FOR', 960, 930, 60, GOLD, { spacing: 3 }));
  } },
  '6i': { draw(f) {
    // hands (laptop) vs brain (Kai)
    who(BERRY, { x: 560, y: 960, s: 1.2, pose: 'point', expr: 'determined' }); halo(560, 380, 260, GREEN, 0.25 + 0.1 * Math.sin(f.t * 3));
    L.laptop(1380, 760, 0.75, () => { dark(); for (let i = 0; i < 5; i++) card(40, 40 + i * 66, 560 * kin(f, 0.5 + i * 0.2, 0.9 + i * 0.2), 36, ORANGE, 8); });
    label('YOU = THE BRAIN', 560, 230, pop(f.t, 0.8), GREEN, 44); label('CLAUDE = THE HANDS', 1380, 230, pop(f.t, 1.6), ORANGE, 44);
  } },
  '6j': { cam: { z: [1.0, 1.2] }, draw(f) { halo(960, 520, 700, ORANGE, 0.25); words(f, ['MAKE YOUR IDEAS *REAL.*', 'DON\'T REPLACE *HAVING THEM.*'], { size: 84 }); } },

  // ---- 7. the close ---------------------------------------------------------------
  '7a': { draw(f) {
    const steps = ['IDEA', 'SCRIPT', 'SCENES', 'VOICE', 'SOUND', 'RENDER']; steps.forEach((s, i) => { const x = 260 + i * 280; at(x, 480, pop(f.t, 0.1 + i * 0.12), () => { circle(0, 0, 90, ORANGE); L.K.tick(0, 0, 1.5); T(s, 0, 140, 36, CREAM, { spacing: 3 }); }); });
    alpha(prog(f.t, 1.4, 1.8), () => T('NOTHING HIDDEN', 960, 860, 80, CREAM, { spacing: 6 }));
  } },
  '7b': { draw(f) {
    who('mentor', { x: 760, y: 960, s: 1.1, pose: 'point', expr: 'smug' });
    at(1300, 420, pop(f.t, 0.8), () => { card(-320, -200, 640, 400, GOLD, 30, INK, 8); T('MY COURSE', 0, -90, 70, INK, { spacing: 4 }); T('$997', 0, 30, 130, RED, { mono: true }); T('TODAY ONLY', 0, 140, 36, INK, { spacing: 6 }); }, -0.05);
    for (let i = 0; i < 3; i++) alpha(0.6, () => T('$', 1000 + i * 260 + Math.sin(f.t * 3 + i) * 20, 860 - ((f.t * 80 + i * 90) % 300), 60, GOLD));
  } },
  '7c': { hits: [0.4], draw(f) {
    const x = kin(f, 0.2, 0.6); at(1300, 420, 1 - x * 0.2, () => { card(-320, -200, 640, 400, GOLD, 30, INK, 8); T('MY COURSE', 0, -90, 70, INK, { spacing: 4 }); T('$997', 0, 30, 130, RED, { mono: true }); }, -0.05 + x * 0.2);
    line([[1000, 220], [1000 + 600 * x, 620]], RED, 26); line([[1600, 220], [1600 - 600 * x, 620]], RED, 26);
    who(BERRY, { x: 600, y: 960, s: 1.2, pose: 'shrug', expr: 'smile' });
    alpha(prog(f.t, 1.4, 1.8), () => T("NOT SELLING YOU ANYTHING", 960, 120, 60, CREAM, { spacing: 3 }));
    alpha(prog(f.t, 4.4, 4.8), () => label("IT'S STILL EARLY", 1300, 840, 1, MINT, 50));
  } },
  '7d': { draw(f) {
    // stairs: video 1, 2, 3...
    for (let i = 0; i < 5; i++) { const k = pop(f.t, 0.3 + i * 0.4); if (k > 0) at(380 + i * 300, 900 - i * 120, 1, () => { card(-140, 0, 280, 120 + i * 120, '#151823', 10, '#2a2f42', 4); T(`VIDEO ${i + 1}`, 0, 50, 36, i === 0 ? ORANGE : MUTED, { spacing: 3 }); }); }
    const u = prog(f.t, 0.6, f.d - 0.3) * 4; const st = Math.min(3, Math.floor(u)); const fr = u >= 4 ? 1 : u - st; const up = ease(prog(fr, 0.62, 1)); walker({ x: 300 + (st + fr) * 300, y: 900 - st * 120 - up * 120 - Math.sin(up * Math.PI) * 40, s: 0.75, dist: (st + fr) * 300, expr: 'determined' });
    label('START SMALL', 960, 140, pop(f.t, 0.2), ORANGE, 54);
  } },
  '7d2': { draw(f) {
    thumb(760, 500, 1.4 * pop(f.t, 0.2), { color: '#2b3352', len: '8:03', views: 'my first video · 41 views' });
    at(1420, 360, pop(f.t, 1.2), () => { card(-200, -60, 400, 120, '#151823', 30, GOLD, 5); T('NOT PERFECT', 0, 4, 46, GOLD, { spacing: 3 }); }, 0.05);
    alpha(prog(f.t, 2.8, 3.2), () => { const k = pop(f.t, 2.8); at(1420, 640, k, () => { card(-250, -70, 500, 140, MINT, 34); T('PUBLISH IT', 0, 4, 56, INK, { spacing: 3 }); }); });
  } },
  '7e': { draw(f) {
    who(BERRY, { x: 520, y: 960, s: 1.15, pose: 'wave', expr: 'happy' });
    const press = prog(f.t, 2.6, 2.9); const liked = f.t > 2.9;
    at(1200, 420, pop(f.t, 0.6), () => { card(-230, -80, 460, 160, liked ? ORANGE : '#1d2130', 80, ORANGE, 6); T(liked ? '♥  LIKED' : '♡  LIKE', 0, 4, 60, liked ? INK : CREAM); });
    const sub = f.t > 4.0; at(1200, 680, pop(f.t, 1.4), () => { card(-300, -80, 600, 160, sub ? '#3a3f55' : RED, 80); T(sub ? 'SUBSCRIBED ✓' : 'SUBSCRIBE', 0, 4, 60, CREAM, { spacing: 2 }); });
    const fx = f.t < 3.2 ? lerp(1500, 1260, ease(prog(f.t, 2.0, 2.6))) : lerp(1260, 1290, ease(prog(f.t, 3.2, 3.7))); const fy = f.t < 3.2 ? lerp(900, 470, ease(prog(f.t, 2.0, 2.6))) + press * 10 : lerp(470, 720, ease(prog(f.t, 3.2, 3.7))) + prog(f.t, 3.8, 4.0) * 10;
    if (f.t > 2.0) L.K.finger(fx, fy, 0.8); burst(1200, 420, f.t, 2.9, ORANGE); burst(1200, 680, f.t, 4.0, RED);
  } },
  '7f': { draw(f) {
    const v = lerp(0, 1000, ease(prog(f.t, 0.5, 3.6))); L.bar(360, 520, 1200, v / 1000, { h: 60, label: 'SUBSCRIBERS', value: fmt(v), col: RED });
    who(BERRY, { x: 960, y: 1000, s: 0.75, pose: 'cheer', expr: 'happy' }); alpha(prog(f.t, 3.4, 3.8), () => label('THANK YOU', 960, 260, 1, ORANGE, 56));
  } },
  '7g': { noSlide: true, cam: { z: [1.0, 1.06] }, draw(f) {
    who(BERRY, { x: 960, y: 900, s: 1.1, pose: 'wave', expr: 'happy' });
    alpha(prog(f.t, 0.8, 1.2), () => T('SEE YOU IN THE NEXT ONE', 960, 200, 80, CREAM, { spacing: 4 }));
  } },
};
