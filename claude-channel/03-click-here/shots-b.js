// Video 03 shots, chapters 4 to 7: how it works, the style, the routine, your turn.
const L = require('../01-videos-with-claude/lib');
const { T, card, line, circle, at, alpha, pop, prog, easeOut, lerp, clamp, rnd, who, P, ORANGE, CREAM, MUTED, GREEN, RED, GOLD, BLUE, MINT, INK,
  BERRY, words, label, terminal, chart, thumb, folder, halo, burst, kin, fmt } = L;
const X = require('./helpers');
const { coin, player, codeWin, filmStrip, contactSheet, request, stylePill, faceless, claudeTile, labsTile, scriptPage, dark, CROWD } = X;
const cx = () => L.K.ctx();

// a sample frame of "our" style, drawn in a 640x360 box; v = 0 messy first try ... 1 final look
function sample(t, v = 1) {
  const c = cx();
  if (v < 0.5) { c.fillStyle = '#e9e2ff'; c.fillRect(0, 0, 640, 360); circle(140, 110, 50, '#ff5fa2'); card(380, 60, 200, 80, '#7cff6b', 0); T('VIDEO!!', 330, 290, 64, '#ff2d2d', { weight: 800 }); who(BERRY, { x: 470, y: 330, s: 0.32, pose: 'wave', expr: 'neutral', still: true }); return; }
  const g = c.createRadialGradient(320, 140, 20, 320, 180, 420); g.addColorStop(0, '#1b1e2b'); g.addColorStop(1, '#0a0b10'); c.fillStyle = g; c.fillRect(0, 0, 640, 360);
  c.strokeStyle = 'rgba(255,255,255,0.05)'; c.lineWidth = 1; c.beginPath(); for (let x = (t * 8) % 32; x < 640; x += 32) { c.moveTo(x, 0); c.lineTo(x, 360); } for (let y = 0; y < 360; y += 32) { c.moveTo(0, y); c.lineTo(640, y); } c.stroke();
  who(BERRY, { x: 190, y: 330, s: 0.34, pose: 'point', expr: 'happy', still: true }); T('ONE', 430, 140, 54, CREAM); T('CENT', 430, 210, 64, ORANGE, { glow: ORANGE, blur: 16 });
}
const shotFrame = (x, y, s, v, t, col = '#2a2f42') => at(x, y, s, () => { card(-330, -195, 660, 390, '#11131c', 22, col, 6); c0(); function c0() { const c = cx(); c.save(); c.beginPath(); c.roundRect(-320, -180, 640, 360, 14); c.clip(); c.translate(-320, -180); sample(t, v); c.restore(); } });

module.exports = {
  // ---- 4. how it works --------------------------------------------------------------------
  '4a': { bg: ['#14202e', '#0a0b10'], cam: { z: [1.0, 1.14] }, draw(f) { words(f, ["HERE'S HOW", 'IT *WORKS.*'], { size: 150, start: 0.05 }); } },
  '4b': { draw(f) {
    const items = [['COMPUTER', 'a computer', () => L.laptop(0, 60, 0.28, () => dark())], ['CLAUDE PLAN', 'Claude subscription', () => { card(-90, -60, 180, 120, ORANGE, 20); T('PRO', 0, 4, 50, INK); }], ['CLAUDE CODE', 'and Claude Code', () => T('>_', 0, 0, 100, ORANGE, { mono: true })]];
    items.forEach(([s, p, fn], i) => { const k = pop(f.t, f.at(p)); if (k > 0) at(400 + i * 560, 420, k, () => { card(-230, -180, 460, 360, '#151823', 30, [BLUE, ORANGE, MINT][i], 5); at(0, -30, 1, fn); T(s, 0, 130, 40, CREAM, { spacing: 4 }); }); });
    const k = pop(f.t, f.at('inside a folder')); if (k > 0) { folder(1520, 860, 0.7 * k, ORANGE, 0.3); T('my-video/', 1520, 990, 34, CREAM, { mono: true }); }
  } },
  '4b2': { draw(f) {
    const k = pop(f.t, f.at('paid Claude plans')); if (k > 0) at(960, 380, k, () => { card(-420, -150, 840, 300, '#151823', 34, ORANGE, 6); T('CLAUDE PLAN', 0, -40, 70, ORANGE, { spacing: 4 }); T('+ Claude Code included', 0, 60, 46, CREAM, { weight: 600 }); });
    [['INSTALL ONCE', 'install it once'], ['NO EDITING SOFTWARE', 'no editing software']].forEach(([s, p], i) => label(s, 560 + i * 800, 800, pop(f.t, f.at(p)), MINT, 42));
  } },
  '4c': { draw(f) {
    const k = pop(f.t, f.at('empty folder')); if (k > 0) { folder(480, 520, 1.2 * k, ORANGE, kin(f, f.at('Open Claude'), f.at('Open Claude') + 0.4)); T('my-video/', 480, 760, 44, CREAM, { mono: true }); }
    const o = f.at('Open Claude'); if (f.t > o) terminal({ t: f.t - o }, 860, 260, 900, 520, { title: 'claude  ~/my-video', prompt: 'hi! I want to make a video', start: f.at('start talking') - o, cps: 26 });
  } },
  '4d': { draw(f) {
    terminal(f, 200, 200, 960, 560, { title: 'claude  ~/my-video', prompt: 'The video is about how YouTube pays per view. Here is my script:', start: 0.2, cps: 34 });
    const k = pop(f.t, f.at('Paste in')); if (k > 0) scriptPage(1500, 560, 0.62 * k, kin(f, f.at('Paste in'), f.at('Paste in') + 1));
    label('OR WRITE IT TOGETHER', 1430, 960, pop(f.t, f.at('write one with you')), ORANGE, 36);
  } },
  '4e': { draw(f) { terminal(f, 260, 200, 1400, 600, { title: 'claude  ~/my-video', prompt: 'Make an animated video for this script, one shot for every sentence.', start: f.at('Something like'), cps: 30, out: [['Reading the script...', MUTED], ['Planning 98 shots', CREAM], ['Writing shots.js', ORANGE]], spin: true }); } },
  '4f': { draw(f) {
    codeWin(140, 160, 700, 560, kin(f, 0.1, 1.6), 7, 'shots.js');
    const k = pop(f.t, f.at('flip book')); if (k > 0) for (let i = 0; i < 6; i++) { const pg = (f.t * 4 + i) % 6; at(1320 + i * 8, 440 - i * 8, k, () => { card(-260, -170, 520, 340, '#f4efe6', 14); cx().save(); cx().beginPath(); cx().rect(-240, -150, 480, 300); cx().clip(); who(BERRY, { x: -40 + pg * 20, y: 140, s: 0.5, pose: Math.floor(pg) % 2 ? 'wave' : 'point', expr: 'happy', still: true }); cx().restore(); }, (i - 3) * 0.02); }
    const t = f.at('Thirty drawings'); const kt = pop(f.t, t); if (kt > 0) at(1320, 860, kt, () => T('30 FRAMES / SECOND', 0, 0, 60, MINT, { mono: true, glow: MINT, blur: 14 }));
  } },
  '4g': { draw(f) {
    const off = Math.floor(f.t * 6); filmStrip(960 - ((f.t * 260) % 230) * 1.4, 380, 9, 1.4, (i) => { cx().save(); cx().scale(0.3125, 0.3111); sample(f.t + i * 0.03, 1); cx().restore(); }, off);
    const k = pop(f.t, f.at('real video file')); if (k > 0) at(960, 760, k, () => { card(-300, -90, 600, 180, '#151823', 30, MINT, 6); T('video.mp4', 0, -10, 70, MINT, { mono: true }); T('ready to upload', 0, 56, 32, CREAM, { weight: 600 }); });
  } },
  '4h': { draw(f) {
    const k = pop(f.t, 0.1); if (k > 0) player(1180, 460, 1.0 * k, () => sample(f.t, 1), { progress: f.k });
    who(BERRY, { x: 460, y: 1000, s: 1.05, pose: 'cheer', expr: 'happy' }); const m = f.at('magic'); for (let i = 0; i < 14; i++) { const p = clamp((f.t - m) * 0.8 - i * 0.04); if (p > 0 && p < 1) alpha(1 - p, () => T('✦', 1180 + Math.cos(i) * 500 * p, 460 + Math.sin(i * 1.7) * 300 * p, 50, GOLD)); }
  } },
  '4i': { draw(f) {
    const k = pop(f.t, f.at('look closer')); if (k > 0) player(620, 480, 0.9 * k, () => sample(f.t, 0), { progress: 0.6 });
    const h = f.at('in your head'); const kh = pop(f.t, h); if (kh > 0) { who(BERRY, { x: 1440, y: 1000, s: 0.9, pose: 'shrug', expr: 'worried' }); at(1440, 330, kh, () => L.thought(0, 0, 230, 1, () => { cx().save(); cx().scale(0.55, 0.55); cx().translate(-320, -180); sample(f.t, 1); cx().restore(); })); }
    const n = f.at('looks nothing like'); if (f.t > n) T('≠', 1080, 480, 140, RED, { glow: RED, blur: 20 });
  } },
  '4j': { draw(f) { words(f, ["THAT'S *NORMAL.*"], { size: 140, y: 420, start: 0.05 }); label('STEP ONE', 960, 760, pop(f.t, f.at('step one')), ORANGE, 60); } },

  // ---- 5. the style -----------------------------------------------------------------------
  '5a': { bg: ['#2b1d12', '#0a0b10'], cam: { z: [1.0, 1.16] }, draw(f) { halo(960, 500, 700, ORANGE, 0.3); words(f, ['THE *STYLE.*'], { size: 190, y: 460, start: f.at('the style') }); label('WHERE MOST PEOPLE QUIT', 960, 820, pop(f.t, f.at('quit way')), RED, 44); } },
  '5b': { draw(f) {
    const a = f.at('first attempt'); const ka = pop(f.t, a); if (ka > 0) { shotFrame(560, 440, 0.8 * ka, 0, f.t, RED); label('ATTEMPT 1  ✗', 560, 760, ka, RED, 40); }
    const b = f.at('Your second'); const kb = pop(f.t, b); if (kb > 0) { shotFrame(1360, 440, 0.8 * kb, 0.3, f.t, RED); label('ATTEMPT 2  ✗', 1360, 760, kb, RED, 40); }
    alpha(prog(f.t, 0.05, 0.3), () => T('THE TRUTH:', 960, 150, 56, MUTED, { spacing: 4 }));
  } },
  '5c': { draw(f) {
    const n = 5; for (let i = 0; i < n; i++) { const t0 = 0.2 + i * 0.35; const k = pop(f.t, t0); if (k > 0) shotFrame(340 + i * 310, 400, 0.44 * k, i / (n - 1) > 0.7 ? 1 : 0, f.t, i === n - 1 ? MINT : '#2a2f42'); }
    label('SEVERAL ROUNDS', 960, 700, pop(f.t, f.at('several rounds')), ORANGE, 44);
    const p = f.at('That is the process'); alpha(prog(f.t, p, p + 0.3), () => T('NOT A FLAW. THE PROCESS.', 960, 880, 64, CREAM, { spacing: 3 }));
  } },
  '5c2': { draw(f) {
    const items = [['WRONG HERO', 'wrong character', () => { circle(0, 0, 70, '#d97757'); circle(-24, -8, 9, INK); circle(24, -8, 9, INK); line([[-90, -90], [90, 90]], RED, 12); }],
      ['TEXT TOO EARLY', 'too early', () => L.clock(0, 0, 0.45, f.t * 3)], ['BLOB HANDS', 'hands that looked like blobs', () => { cx().fillStyle = '#5a5e6e'; cx().beginPath(); cx().ellipse(-30, 0, 70, 50, 0.4, 0, Math.PI * 2); cx().fill(); cx().beginPath(); cx().ellipse(50, 20, 40, 60, -0.3, 0, Math.PI * 2); cx().fill(); }]];
    items.forEach(([s, p, fn], i) => { const k = pop(f.t, f.at(p)); if (k > 0) at(400 + i * 560, 480, k, () => { card(-240, -200, 480, 400, '#151823', 30, RED, 5); at(0, -40, 1, fn); T(s, 0, 130, 40, CREAM, { spacing: 3 }); }); });
    alpha(prog(f.t, 0.05, 0.3), () => T('MY EARLY ATTEMPTS', 960, 170, 56, MUTED, { spacing: 4 }));
  } },
  '5d': { draw(f) {
    who(BERRY, { x: 420, y: 1000, s: 1.0, pose: P.think, expr: 'neutral' }); const a = f.at("cannot read your mind"); if (f.t > a) at(420, 300, pop(f.t, a), () => L.thought(0, 0, 150, 1, () => T('?', 0, 0, 140, INK)));
    const b = f.at('only read what'); const kb = pop(f.t, b); if (kb > 0) terminal({ t: f.t - b }, 760, 200, 1000, 400, { title: 'claude', prompt: 'make a video', start: 0.1, cps: 20 });
    const d = f.at('more detailed'); const k = clamp((f.t - d) / 1.5); if (f.t > d) { T('DETAIL', 1260, 720, 44, MUTED, { spacing: 4 }); L.bar(860, 790, 800, k, { col: MINT }); T('RESULT', 1260, 900, 44, MUTED, { spacing: 4 }); L.bar(860, 970, 800, k * 0.95, { col: ORANGE }); }
  } },
  '5e': { bg: ['#14202e', '#0a0b10'], draw(f) { words(f, ['COMPARE *THESE TWO*'], { size: 120, y: 360, start: 0.05 }); label('A', 640, 720, pop(f.t, 0.6), RED, 90); label('B', 1280, 720, pop(f.t, 0.8), MINT, 90); } },
  '5f': { draw(f) {
    request(960, 380, 900, ['"Make it look cool."'], pop(f.t, f.at('Make it look cool')), RED, 70);
    const a = f.at('almost nothing'); const ka = pop(f.t, a); if (ka > 0) { shotFrame(960, 790, 0.55 * ka, 0, f.t, RED); label('ALMOST NOTHING TO WORK WITH', 960, 1010, ka, RED, 34); }
  } },
  '5g': { draw(f) {
    request(700, 360, 1100, ['"A dark navy background,', 'with a faint grid that', 'drifts slowly behind everything."'], pop(f.t, 0.15), MINT, 50, f);
    const k = kin(f, f.at('dark navy'), f.at('dark navy') + 0.6); const g = kin(f, f.at('faint grid'), f.at('faint grid') + 0.6);
    at(1390, 780, pop(f.t, f.at('dark navy')) * 0.95, () => { card(-330, -195, 660, 390, '#11131c', 22, MINT, 6); cx().save(); cx().beginPath(); cx().roundRect(-320, -180, 640, 360, 14); cx().clip(); cx().fillStyle = `rgba(20,26,44,${k})`; cx().fillRect(-320, -180, 640, 360); cx().strokeStyle = `rgba(255,255,255,${0.18 * g})`; cx().lineWidth = 2; cx().beginPath(); for (let x = -320 + (f.t * 20) % 40; x < 320; x += 40) { cx().moveTo(x, -180); cx().lineTo(x, 180); } for (let y = -180; y < 180; y += 40) { cx().moveTo(-320, y); cx().lineTo(320, y); } cx().stroke(); cx().restore(); });
  } },
  '5h': { draw(f) {
    request(700, 300, 1100, ['"One character. A simple stickman', 'in a blue blazer, with sleepy,', 'happy eyes and no eyebrows."'], pop(f.t, 0.15), MINT, 48, f);
    const k = pop(f.t, f.at('simple stickman')); if (k > 0) who(BERRY, { x: 1500, y: 1000, s: 1.0 * k, pose: 'wave', expr: 'happy' });
    label('BLUE BLAZER', 1500, 300, pop(f.t, f.at('blue blazer')), BLUE, 34); label('SLEEPY EYES', 1500, 400, pop(f.t, f.at('sleepy')), CREAM, 34);
  } },
  '5i': { draw(f) {
    request(700, 300, 1100, ['"Bold white text that pops in', 'exactly when the voice says the word,', 'soft orange glow on important ones."'], pop(f.t, 0.15), MINT, 46, f);
    const p = f.at('pops in'); words({ t: f.t }, ['WORDS', 'THAT *POP*'], { size: 110, x: 1300, y: 760, start: p, gap: 0.25 });
  } },
  '5j': { cam: { z: [1.0, 1.07], x: [30, -30] }, draw(f) {
    request(700, 300, 1100, ['"The camera slowly pushes in or', 'drifts sideways. Every cut gets', 'a quick slide and a whoosh."'], pop(f.t, 0.15), MINT, 48, f);
    const z = 1 + 0.25 * kin(f, f.at('pushes in'), f.d); at(1360, 760, 0.75 * z, () => { card(-330, -195, 660, 390, '#11131c', 22, MINT, 6); cx().save(); cx().beginPath(); cx().roundRect(-320, -180, 640, 360, 14); cx().clip(); cx().translate(-320, -180); sample(f.t, 1); cx().restore(); });
    const w = f.at('whoosh'); for (let i = 0; i < 4; i++) { const p = prog(f.t, w + i * 0.04, w + 0.4 + i * 0.04); if (p > 0 && p < 1) alpha(1 - p, () => line([[900 + p * 300, 660 + i * 50], [1100 + p * 400, 660 + i * 50]], CREAM, 6)); }
  } },
  '5k': { draw(f) {
    const k = pop(f.t, f.at('That second request')); if (k > 0) at(960, 300, k, () => { card(-400, -100, 800, 200, '#151823', 40, MINT, 6); T('= A STYLE', 0, 6, 100, MINT, { spacing: 6 }); });
    const s = f.at('same way'); for (let i = 0; i < 4; i++) { const kk = pop(f.t, s + i * 0.15); if (kk > 0) shotFrame(330 + i * 420, 760, 0.55 * kk, 1, f.t + i, MINT); }
  } },
  '5l': { bg: ['#14202e', '#0a0b10'], draw(f) { words(f, ['PIECE', 'BY *PIECE*'], { size: 150, start: f.at('piece by') - 0.3 }); } },
  '5m': { draw(f) {
    stylePill(960, 220, pop(f.t, f.at('Colors')), 'COLORS', ORANGE, () => { circle(-40, 0, 30, ORANGE); circle(10, 0, 30, BLUE); circle(60, 0, 30, CREAM); });
    const cols = ['#0f1420', '#1b2a44', ORANGE, CREAM]; cols.forEach((c, i) => { const k = pop(f.t, f.at('two or three') + i * 0.12); if (k > 0) at(510 + i * 300, 560, k, () => { card(-120, -120, 240, 240, c, 30, '#2a2f42', 4); }); });
    [['DARK / BRIGHT', 'Dark or bright'], ['WARM / COOL', 'Warm or cool']].forEach(([s, p], i) => label(s, 660 + i * 600, 860, pop(f.t, f.at(p)), [BLUE, GOLD][i], 42));
  } },
  '5n': { draw(f) {
    stylePill(960, 200, pop(f.t, f.at('Characters')), 'CHARACTERS', BLUE, () => { circle(0, -26, 34, CREAM); line([[0, 8], [0, 62]], CREAM, 12); });
    const items = [['LOOK', 'look like', 'wave', 'neutral'], ['CLOTHES', 'wear', 'point', 'happy'], ['MOVES', 'how they move', 'cheer', 'happy'], ['FACE', 'their face', 'shrug', 'smug']];
    items.forEach(([s, p, pose, expr], i) => { const k = pop(f.t, f.at(p)); if (k > 0) { who(BERRY, { x: 380 + i * 390, y: 900, s: 0.7 * k, pose, expr }); label(s, 380 + i * 390, 980, k, BLUE, 34); } });
  } },
  '5o': { draw(f) {
    stylePill(960, 200, pop(f.t, f.at('Text')), 'TEXT', MINT, () => T('Aa', 0, 4, 80, MINT));
    const items = [['SIZE', 'How big', () => { T('A', -40, 10, 50, CREAM); T('A', 40, 0, 110, CREAM); }], ['FONT', 'which font', () => T('Ag', 0, 0, 100, ORANGE, { mono: true })], ['HOW OFTEN', 'how often', () => [0, 1, 2].forEach((j) => card(-90, -50 + j * 40, 180 - j * 40, 22, MUTED, 8))], ['ENTRANCE', 'how it comes in', () => { const p = (f.t * 0.8) % 1; at(0, 0, L.pop(p, 0, 0.4), () => T('POP', 0, 0, 70, GOLD)); }]];
    items.forEach(([s, p, fn], i) => { const k = pop(f.t, f.at(p)); if (k > 0) at(330 + i * 420, 620, k, () => { card(-180, -170, 360, 340, '#151823', 30, MINT, 5); at(0, -30, 1, fn); T(s, 0, 120, 34, CREAM, { spacing: 3 }); }); });
  } },
  '5p': { draw(f) {
    stylePill(960, 200, pop(f.t, f.at('Motion')), 'MOTION', GOLD, () => { line([[-60, 20], [40, 20]], GOLD, 10); line([[20, -5], [50, 20], [20, 45]], GOLD, 10); });
    const items = [['CAMERA', 'camera moves'], ['SPEED', 'how fast'], ['CUTS', 'every cut']];
    items.forEach(([s, p], i) => { const k = pop(f.t, f.at(p)); if (k > 0) at(440 + i * 520, 640, k, () => { card(-240, -170, 480, 340, '#151823', 30, GOLD, 5); const ph = f.t * 2 + i; if (i === 0) { card(-110 + Math.sin(ph) * 30, -80, 220, 130, '#3a3f4d', 14); } else if (i === 1) { for (let j = 0; j < 3; j++) line([[-140, -60 + j * 40], [-140 + 280 * ((ph * 0.5 + j * 0.2) % 1), -60 + j * 40]], CREAM, 8); } else { card(-150, -70, 140, 110, '#1f2a44', 12); card(10, -70, 140, 110, '#3a2418', 12); line([[-5, -90], [-5, 60]], CREAM, 6); } T(s, 0, 120, 38, CREAM, { spacing: 3 }); }); });
  } },
  '5q': { draw(f) {
    stylePill(960, 200, pop(f.t, f.at('sound')), 'SOUND', RED, () => { L.wave(-70, 0, 140, 80, f.t, { n: 9 }); });
    const ch = [['VOICE', 1.0, CREAM, 'under the voice'], ['EFFECTS', 0.45, GOLD, 'Which effects'], ['MUSIC', 0.3, BLUE, 'the music sits']];
    ch.forEach(([s, v, col, p], i) => { const k = pop(f.t, f.at(p)); if (k > 0) at(560 + i * 400, 640, k, () => { card(-40, -200, 80, 400, '#151823', 20, '#2a2f42', 4); const hh = 360 * v; card(-28, 180 - hh, 56, hh, col, 14); card(-70, 180 - hh - 20, 140, 40, CREAM, 10); T(s, 0, 250, 36, CREAM, { spacing: 3 }); }); });
  } },
  '5r': { draw(f) {
    const k = pop(f.t, 0.1); if (k > 0) player(1200, 440, 0.95 * k, () => sample(f.t, 0.3), { progress: f.k });
    const d = f.at('movie director'); const kd = pop(f.t, d); who(BERRY, { x: 460, y: 1000, s: 1.0, pose: 'point', expr: 'determined' });
    if (kd > 0) at(460, 470, kd, () => { card(-110, -70, 220, 140, '#111114', 10); for (let i = 0; i < 4; i++) { cx().fillStyle = i % 2 ? '#111114' : CREAM; cx().beginPath(); cx().moveTo(-110 + i * 55, -70); cx().lineTo(-70 + i * 55, -70); cx().lineTo(-90 + i * 55, -110); cx().lineTo(-130 + i * 55, -110); cx().fill(); } T('TAKE 3', 0, 10, 44, CREAM, { mono: true }); });
    label('REACT', 1200, 900, kd, ORANGE, 50);
  } },
  '5s': { draw(f) {
    request(560, 420, 700, ['"This is bad."'], pop(f.t, f.at('this is bad')), RED, 70);
    const e = f.at('exactly what'); request(1360, 420, 760, ['"The text is too early.', 'Make it pop in on the word."'], pop(f.t, e), MINT, 46);
    const k = pop(f.t, f.at('this is bad') + 0.5); if (k > 0) at(560, 640, k, () => T('✗', 0, 0, 120, RED)); const k2 = pop(f.t, f.at('what you want')); if (k2 > 0) at(1360, 660, k2, () => T('✓', 0, 0, 120, MINT));
  } },
  '5t': { draw(f) {
    request(960, 220, 1200, ['"The text shows up too early. Make it', 'pop in right when I say the word."'], pop(f.t, 0.1), ORANGE, 46, f);
    // voice wave with the word marker; before / after
    L.wave(310, 560, 1300, 140, f.t, { n: 60 }); const mk = 960 + 120; line([[mk, 470], [mk, 650]], ORANGE, 6); T('"early"', mk, 440, 34, ORANGE, { mono: true });
    const fix = f.at('right when'); const before = f.t < fix; const x = before ? 960 - 350 : mk; at(x, 800, pop(f.t, before ? 0.3 : fix), () => { card(-180, -60, 360, 120, before ? RED : MINT, 24); T('EARLY', 0, 4, 60, INK, { spacing: 4 }); });
    T(before ? 'BEFORE' : 'AFTER', 960, 960, 40, before ? RED : MINT, { spacing: 6 });
  } },
  '5u': { draw(f) {
    request(960, 200, 1200, ['"The hands look like they are floating.', 'Put them on the globe. Spread the fingers."'], pop(f.t, 0.1), ORANGE, 44, f);
    const fix = f.at('Put them'); const k = kin(f, fix, fix + 0.8); const c = cx();
    c.save(); c.beginPath(); c.arc(960, 1300, 620, 0, Math.PI * 2); c.clip(); const g = c.createRadialGradient(900, 800, 50, 960, 1100, 700); g.addColorStop(0, '#4aa3ff'); g.addColorStop(1, '#0b2a63'); c.fillStyle = g; c.fillRect(300, 600, 1400, 700); circle(760, 900, 120, '#4caf50'); circle(1180, 940, 150, '#3d8f41'); c.restore();
    [-1, 1].forEach((d) => { const hx = 960 + d * lerp(470, 330, k); const hy = lerp(560, 760, k); at(hx, hy, 1, () => { card(-62, -80, 124, 130, '#6b7083', 44); card(-66, -120, 132, 50, CREAM, 12); for (let i = 0; i < 4; i++) { const a = (1.5 - i) * lerp(0.03, 0.3, k); at((i - 1.5) * 30, 30, 1, () => card(-15, 0, 30, [92, 112, 106, 84][i], '#6b7083', 15), a); } at(-d * 50, -20, 1, () => card(-16, 0, 32, 90, '#6b7083', 16), d * lerp(0.2, 0.9, k)); }, d * lerp(0, -0.3, k)); });
    label(k < 0.5 ? 'FLOATING' : 'ON THE GLOBE', 960, 430, 1, k < 0.5 ? RED : MINT, 44);
  } },
  '5v': { draw(f) {
    request(960, 220, 1200, ['"The effects are too loud. Bring every', 'sound down, keep the music under the voice."'], pop(f.t, 0.1), ORANGE, 44, f);
    const fix = f.at('Bring every'); const k = kin(f, fix, fix + 1.0);
    const ch = [['VOICE', 1.0, 1.0, CREAM], ['EFFECTS', 0.95, 0.4, GOLD], ['MUSIC', 0.85, 0.3, BLUE]];
    ch.forEach(([s, a, b, col], i) => { const v = lerp(a, b, k); at(640 + i * 320, 680, 1, () => { card(-40, -200, 80, 400, '#151823', 20, '#2a2f42', 4); card(-28, 180 - 360 * v, 56, 360 * v, col, 14); card(-70, 180 - 360 * v - 20, 140, 40, CREAM, 10); T(s, 0, 250, 34, CREAM, { spacing: 3 }); }); });
  } },
  '5w': { draw(f) {
    const notes = ['"too early"', '"floating hands"', '"too loud"', '"the mascot needs to be the mascot"', '"make it more evil"', '"bigger globe"'];
    notes.forEach((s, i) => { const k = pop(f.t, 0.2 + i * 0.25); if (k > 0) at(440 + (i % 3) * 520, 340 + Math.floor(i / 3) * 220, k, () => { card(-240, -70, 480, 140, '#f4efe6', 18); T(s, 0, 4, s.length > 20 ? 26 : 38, INK, { weight: 700 }); }, (rnd(i) - 0.5) * 0.12); });
    label('REAL NOTES', 960, 160, pop(f.t, f.at('real note')), ORANGE, 44); label('EVERY ONE MADE IT BETTER', 960, 860, pop(f.t, f.at('made it better')), MINT, 44);
  } },
  '5x': { draw(f) {
    const a = f.at('screenshot'); const ka = pop(f.t, a); if (ka > 0) at(620, 520, ka, () => { card(-340, -220, 680, 440, '#151823', 26, BLUE, 5); cx().save(); cx().beginPath(); cx().roundRect(-320, -200, 640, 360, 12); cx().clip(); cx().translate(-320, -200); sample(f.t, 1); cx().restore(); T('screenshot.png', 0, 190, 28, MUTED, { mono: true }); }, -0.03);
    const b = f.at('quick sketch'); const kb = pop(f.t, b); if (kb > 0) at(1340, 520, kb, () => { card(-300, -220, 600, 440, '#f4efe6', 10); cx().strokeStyle = '#33333a'; cx().lineWidth = 6; cx().lineCap = 'round'; cx().beginPath(); cx().arc(0, 160, 200, Math.PI, 0); cx().stroke(); cx().beginPath(); cx().arc(0, -80, 60, 0, Math.PI * 2); cx().stroke(); line([[-150, 40], [-80, 100]], '#33333a', 6); line([[150, 40], [80, 100]], '#33333a', 6); }, 0.04);
    alpha(prog(f.t, f.at('show it'), f.at('show it') + 0.3), () => T('SHOW, DON\'T TELL', 960, 900, 60, CREAM, { spacing: 4 }));
  } },
  '5y': { draw(f) {
    const a = f.at('rough sketch'); const ka = pop(f.t, a); if (ka > 0) at(560, 500, ka, () => { card(-320, -230, 640, 460, '#f4efe6', 10); const c = cx(); c.strokeStyle = '#33333a'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.arc(0, 260, 300, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); c.beginPath(); c.ellipse(0, -60, 90, 110, 0, 0, Math.PI * 2); c.stroke(); line([[-30, -80], [-30, -40]], '#33333a', 8); line([[30, -80], [30, -40]], '#33333a', 8); c.strokeRect(-60, 70, 120, 80); }, -0.04);
    const p = f.at('sent it over'); if (f.t > p) { const k = kin(f, p, p + 0.6); line([[900, 500], [900 + 120 * k, 500]], ORANGE, 12); }
    const r = f.at('Claude rebuilt it'); const kr = pop(f.t, r); if (kr > 0) at(1400, 500, kr, () => { card(-330, -200, 660, 400, '#2a0606', 20, ORANGE, 6); const c = cx(); c.save(); c.beginPath(); c.roundRect(-320, -190, 640, 380, 14); c.clip(); const g = c.createRadialGradient(0, -80, 10, 0, -40, 400); g.addColorStop(0, '#6a0d08'); g.addColorStop(1, '#080202'); c.fillStyle = g; c.fillRect(-320, -190, 640, 380); circle(0, 360, 300, '#2b6fd6'); for (let i = 0; i < 12; i++) at(0, -80, 1, () => card(-6, 0, 12, 70, '#d97757', 6), i * Math.PI / 6); card(-55, 110, 110, 76, '#ff0033', 20); c.restore(); });
  } },
  '5z': { draw(f) {
    who(BERRY, { x: 440, y: 1000, s: 1.0, pose: 'point', expr: 'happy' });
    const a = f.at('saves the most time'); label('TIME SAVER', 440, 330, pop(f.t, a), MINT, 44);
    const b = f.at('write it down'); const kb = pop(f.t, b); if (kb > 0) terminal({ t: f.t - b }, 760, 260, 1000, 420, { title: 'claude', prompt: 'I love this look. Write it down as a style guide.', start: 0.1, cps: 70 });
  } },
  '5aa': { draw(f) {
    const k = pop(f.t, f.at('style guide')); if (k > 0) at(620, 540, k, () => { card(-340, -380, 680, 760, '#f4efe6', 18); T('STYLE.md', 0, -320, 50, INK, { mono: true });
      const rows = [['Colors', 'navy, orange, cream'], ['Character', 'Berry, blue blazer'], ['Text', 'pops on the word'], ['Camera', 'slow push, whoosh cut'], ['Sound', 'effects x0.5, music -11dB']];
      rows.forEach(([a, b], i) => { const kk = pop(f.t, f.at('The colors') + i * 0.35); if (kk > 0) { T(a, -290, -220 + i * 120, 36, ORANGE, { align: 'left', weight: 800 }); T(b, -290, -176 + i * 120, 28, '#3a3f4d', { align: 'left', weight: 600, mono: true }); } }); });
    folder(1440, 600, 1.1 * pop(f.t, f.at('in your folder')), ORANGE, 0.5); label('SAVED', 1440, 860, pop(f.t, f.at('everything you agreed')), MINT, 44);
  } },
  '5ab': { draw(f) {
    const a = f.at('reads that file'); const ka = pop(f.t, a); if (ka > 0) at(420, 480, ka, () => { card(-200, -260, 400, 520, '#f4efe6', 16); T('STYLE.md', 0, -200, 40, INK, { mono: true }); for (let i = 0; i < 6; i++) card(-150, -130 + i * 60, 200 + rnd(i) * 100, 18, '#b9b2a6', 8); });
    if (f.t > a) { const k = kin(f, a + 0.3, a + 0.8); line([[640, 480], [640 + 160 * k, 480]], ORANGE, 12); }
    const b = f.at('same channel'); for (let i = 0; i < 3; i++) { const kk = pop(f.t, b - 0.4 + i * 0.25); if (kk > 0) shotFrame(1260 + (i - 1) * 60, 340 + i * 200, 0.55 * kk, 1, f.t + i * 3, MINT); }
    label('FIRST TRY', 1260, 980, pop(f.t, f.at('very first try')), MINT, 44);
  } },
  '5ac': { draw(f) {
    const a = f.at('many rounds'); const n = 7; for (let i = 0; i < n; i++) { const k = pop(f.t, a + i * 0.06); if (k > 0) at(260 + i * 90, 500, k, () => card(-36, -160, 72, 320, '#4a5068', 14)); }
    T('BEFORE', 530, 760, 44, MUTED, { spacing: 4 });
    const b = f.at('almost none'); const kb = pop(f.t, b); if (kb > 0) { at(1400, 500, kb, () => card(-36, -160, 72, 320, MINT, 14)); T('AFTER', 1400, 760, 44, MINT, { spacing: 4 }); }
    if (f.t > b - 0.4) line([[960, 500], [960 + 260 * kin(f, b - 0.4, b), 500]], ORANGE, 12);
  } },

  // ---- 6. the routine ---------------------------------------------------------------------
  '6a': { bg: ['#14202e', '#0a0b10'], cam: { z: [1.0, 1.14] }, draw(f) { words(f, ['THEN IT\'S A', '*ROUTINE.*'], { size: 150, start: f.at('rest becomes') }); } },
  '6b': { draw(f) { const k = kin(f, f.at('One still'), f.at('single page')); contactSheet(1270, 540, 0.95, k); terminal({ t: f.t }, 180, 240, 580, 360, { title: 'claude', prompt: 'make a contact sheet', start: 0.15, cps: 24, size: 28 }); label('ONE STILL PER SHOT', 1270, 960, pop(f.t, f.at('One still')), ORANGE, 38); } },
  '6c': { draw(f) {
    contactSheet(760, 540, 0.95, 1); const p = (f.t * 0.6) % 1; const gi = Math.floor(p * 16); at(760 - 400 * 0.95 + (gi % 4) * 202 * 0.95 + 90, 540 - 270 * 0.95 + Math.floor(gi / 4) * 140 * 0.95 + 60, 1, () => { cx().strokeStyle = ORANGE; cx().lineWidth = 6; cx().strokeRect(-100, -66, 200, 132); });
    const a = f.at('ten seconds'); const ka = pop(f.t, a); if (ka > 0) at(1560, 420, ka, () => { L.clock(0, 0, 0.9, f.t * 4); T('10 SEC', 0, 170, 60, GOLD, { mono: true }); });
    label('BEFORE RENDERING', 1560, 800, pop(f.t, f.at('before anything')), MINT, 36);
  } },
  '6d': { draw(f) {
    const a = f.at('Point at'); contactSheet(760, 540, 0.95, 1, f.t > a ? 6 : -1);
    const k = pop(f.t, f.at('have them fixed')); if (k > 0) at(1500, 380, k, () => { card(-260, -80, 520, 160, '#151823', 30, MINT, 5); T('SHOT 7: FIXED ✓', 0, 4, 40, MINT, { mono: true }); });
    const v = f.at('add the voice'); const kv = pop(f.t, v); if (kv > 0) at(1500, 720, kv, () => { L.wave(-220, 0, 440, 140, f.t, { n: 26 }); T('+ VOICE', 0, 120, 44, CREAM, { spacing: 4 }); });
  } },
  '6e': { draw(f) {
    L.wave(210, 360, 1500, 170, f.t, { n: 70 }); const ws = ['line', 'every', 'animation', 'up', 'with', 'the', 'words'];
    const head = 210 + 1500 * clamp(f.t / f.d); line([[head, 250], [head, 470]], ORANGE, 6);
    let xx = 260; const XS = ws.map((w) => { const tw = L.textWidth(w.toUpperCase(), 56); const x = xx + tw / 2; xx += tw + 40; return x; });
    ws.forEach((w, i) => { const x = XS[i]; if (head > x) { const k = pop(f.t, (x - 210) / 1500 * f.d); at(x, 640, k, () => T(w.toUpperCase(), 0, 0, 56, i === 2 ? ORANGE : CREAM)); line([[x, 470], [x, 590]], 'rgba(255,255,255,0.2)', 3); } });
    label('EXACTLY WHEN THEY\'RE SAID', 960, 880, pop(f.t, f.at('exactly when')), MINT, 42);
  } },
  '6e2': { bg: ['#2b1d12', '#0a0b10'], draw(f) { words(f, ['RIGHT AS', 'I *SAY THEM*'], { size: 140, start: f.at('right as'), gap: 0.22 }); } },
  '6f': { draw(f) {
    const items = [['MUSIC', 'the music', BLUE, () => L.note(0, 0, 0.8, BLUE)], ['SOUND FX', 'sound effects', GOLD, () => { burst(0, 0, 0.2, 0, GOLD, 10, 120); T('BOOM', 0, 0, 50, GOLD); }], ['RENDER', 'final render', MINT, () => T('▶', 0, 0, 100, MINT)]];
    items.forEach(([s, p, col, fn], i) => { const k = pop(f.t, f.at(p)); if (k > 0) at(400 + i * 560, 480, k, () => { card(-230, -180, 460, 360, '#151823', 30, col, 5); at(0, -30, 1, fn); T(s, 0, 130, 44, CREAM, { spacing: 4 }); }); });
    const r = f.at('final render'); if (f.t > r) { L.bar(560, 860, 800, kin(f, r, f.d), { col: MINT }); }
  } },
  '6g': { draw(f) {
    const steps = [['DESCRIBE', 'Describe it'], ['LOOK', 'look at it'], ['REACT', 'react'], ['REPEAT', 'repeat']];
    steps.forEach(([s, p], i) => { const k = pop(f.t, f.at(p)); if (k > 0) label(s, 370 + i * 390, 860, k, [ORANGE, BLUE, GOLD, MINT][i], 46); });
    const v = Math.min(3, Math.floor(clamp((f.t - 0.3) / (f.d - 0.6)) * 4)); at(960, 430, pop(f.t, 0.1), () => { card(-400, -230, 800, 460, '#11131c', 22, '#2a2f42', 4); const c = cx(); c.save(); c.beginPath(); c.roundRect(-390, -220, 780, 440, 16); c.clip(); const g = c.createRadialGradient(0, -100, 10, 0, -60, 500); g.addColorStop(0, ['#2a2a2a', '#3d1a12', '#5a0d08', '#6a0d08'][v]); g.addColorStop(1, '#080202'); c.fillStyle = g; c.fillRect(-390, -220, 780, 440); circle(0, 420, 300 + v * 30, '#2b6fd6'); for (let i = 0; i < 12; i++) at(0, -90, 1, () => card(-7, 0, 14, 80, '#d97757', 7), i * Math.PI / 6); c.restore(); T(`v${v + 1}`, -350, -180, 30, CREAM, { mono: true, align: 'left' }); });
  } },
  '6h': { draw(f) {
    const a = f.at('upload'); const ka = pop(f.t, a); if (ka > 0) at(420, 460, ka, () => { card(-220, -200, 440, 400, '#151823', 30, RED, 5); line([[0, 80], [0, -80]], CREAM, 18); line([[-60, -20], [0, -80], [60, -20]], CREAM, 18); T('UPLOAD', 0, 150, 44, CREAM, { spacing: 4 }); });
    const m = f.at('little machine'); for (let i = 0; i < 6; i++) { const k = pop(f.t, m + i * 0.15); if (k > 0) at(900 + (i % 3) * 360, 340 + Math.floor(i / 3) * 360, k * 0.6, () => { thumb(0, 0, 1, { scene: () => faceless(0, 0, 0.55, f.t, i) }); for (let j = 0; j < 3; j++) { const p = ((f.t + j * 0.4 + i * 0.3) % 1.2) / 1.2; alpha(1 - p, () => coin(150, -100 - p * 160, 0.3, p)); } }); }
    label('COLLECTING CENTS', 1260, 960, pop(f.t, f.at('collecting cents')), MINT, 44);
  } },

  // ---- 7. your turn -----------------------------------------------------------------------
  '7a': { draw(f) {
    const k = pop(f.t, 0.1); if (k > 0) coin(960, 380, 1.3 * k, f.t * 0.5);
    const c = f.at('about a cent'); if (f.t > c) X.centCounter(960, 720, 0.01 * kin(f, c, c + 0.6), pop(f.t, c));
    alpha(prog(f.t, f.at('Thank you'), f.at('Thank you') + 0.3), () => T('THANK YOU', 960, 900, 80, CREAM, { spacing: 6 }));
  } },
  '7b': { draw(f) {
    who(BERRY, { x: 520, y: 1000, s: 1.0, pose: 'point', expr: 'happy' });
    const a = f.at('could be the one'); const ka = pop(f.t, a); if (ka > 0) { who(CROWD[1], { x: 1360, y: 1000, s: 1.0, pose: 'cheer', expr: 'happy' }); label('YOU', 1360, 340, ka, MINT, 60); }
    const b = f.at('collecting those'); for (let i = 0; i < 10; i++) { const p = ((f.t - b) * 0.7 + i / 10) % 1; if (f.t > b) coin(1360 + Math.sin(i * 2.3) * 300, lerp(100, 700, p), 0.25, p * 3 + i); }
  } },
  '7c': { draw(f) {
    [['NO CAMERA', 'No camera'], ['NO FACE', 'No face'], ['NO EDITING', 'No editing']].forEach(([s, p], i) => { const t0 = f.at(p); const k = pop(f.t, t0); if (k > 0) at(380 + i * 580, 260, k, () => { card(-240, -60, 480, 120, '#151823', 26, RED, 4); T(s, 0, 4, 48, CREAM, { spacing: 3 }); }); });
    [['CLEAR IDEA', 'clear idea'], ['DETAILED DESCRIPTION', 'detailed description'], ['A FEW ATTEMPTS', 'few attempts']].forEach(([s, p], i) => label(s, 960, 520 + i * 160, pop(f.t, f.at(p)), [ORANGE, MINT, GOLD][i], 54));
  } },
  '7c2': { draw(f) {
    for (let i = 0; i < 5; i++) { const k = pop(f.t, 0.2 + i * 0.3); if (k > 0) at(320 + i * 320, 760 - i * 110, k, () => { card(-120, -80, 240, 160, '#151823', 22, i === 4 ? MINT : '#2a2f42', 5); T(`#${i + 1}`, 0, 4, 60, i === 4 ? MINT : CREAM, { mono: true }); }); }
    label('THE 5TH IS WAY EASIER', 960, 200, pop(f.t, f.at('fifth one')), MINT, 46);
  } },
  '7d': { draw(f) {
    [['THE TOOLS ARE HERE', 'tools are here', ORANGE], ['THEY\'RE CHEAP', 'cheap', MINT]].forEach(([s, p, col], i) => label(s, 960, 260 + i * 170, pop(f.t, f.at(p)), col, 56));
    const n = f.at("haven't noticed"); for (let i = 0; i < 7; i++) { const k = pop(f.t, n - 0.6 + i * 0.08); if (k > 0) who(CROWD[i], { x: 360 + i * 200, y: 1000, s: 0.55, pose: 'phone', expr: 'neutral' }); }
    if (f.t > n) who(BERRY, { x: 1720, y: 1000, s: 0.6, pose: 'wave', expr: 'happy' });
  } },
  '7e': { draw(f) {
    const a = f.at('subscribe'); const ka = pop(f.t, a); if (ka > 0) at(960, 380, ka, () => { card(-360, -100, 720, 200, f.t > a + 0.8 ? '#3a3f4d' : RED, 50); T(f.t > a + 0.8 ? 'SUBSCRIBED ✓' : 'SUBSCRIBE', 0, 6, 80, CREAM, { spacing: 4 }); });
    const mv = easeOut(prog(f.t, a - 0.6, a + 0.4)); const press = prog(f.t, a + 0.6, a + 0.75) * (1 - prog(f.t, a + 0.8, a + 1)); if (f.t > a - 0.6) at(lerp(1500, 1080, mv), lerp(900, 420, mv), 1 - press * 0.15, () => { const c = cx(); c.fillStyle = CREAM; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 150); c.lineTo(38, 116); c.lineTo(66, 176); c.lineTo(92, 164); c.lineTo(64, 106); c.lineTo(112, 106); c.closePath(); c.fill(); c.stroke(); });
    who(BERRY, { x: 360, y: 1000, s: 0.9, pose: 'wave', expr: 'happy' }); claudeTile(1580, 760, 0.6 * pop(f.t, f.at('one person and Claude')));
    label('ONE VIDEO AT A TIME', 960, 700, pop(f.t, f.at('one video at a time')), MINT, 40);
  } },
  '7f': { draw(f) {
    const a = f.at('in the comments'); const ka = pop(f.t, a); if (ka > 0) at(1200, 460, ka, () => { card(-460, -170, 920, 340, '#151823', 30, BLUE, 5); circle(-370, -80, 40, MINT); T('you', -310, -96, 32, CREAM, { align: 'left', weight: 800 }); T('I started my channel!', -310, -40, 40, CREAM, { align: 'left', weight: 600 }); circle(-370, 70, 40, BLUE); T('Berry', -310, 54, 32, CREAM, { align: 'left', weight: 800 }); T('Love it. Keep going!', -310, 108, 40, MINT, { align: 'left', weight: 600 }); });
    who(BERRY, { x: 420, y: 1000, s: 1.0, pose: 'wave', expr: 'happy' });
    label('SEE YOU IN THE NEXT ONE', 1200, 860, pop(f.t, f.at('love to see')), ORANGE, 40);
  } },
};
