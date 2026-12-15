// Video 02 shots, chapters 5 to 9: the voice, the visuals, music and sound, thumbnail and upload, close.
const L = require('../01-videos-with-claude/lib');
const { W, T, card, line, circle, at, alpha, pop, prog, easeOut, lerp, clamp, rnd, who, P, ORANGE, CREAM, MUTED, GREEN, RED, GOLD, BLUE, MINT, INK,
  BERRY, words, label, terminal, chart, axes, thumb, folder, mic, note, dollar, bill, moneyRain, bar, wave, halo, burst, kin, fmt, windowFrame } = L;
const { CROWD, claudeTile, labsTile, stepTitle, faceless, dark, scriptPage } = require('./helpers');
const cx = () => L.K.ctx();
// a filmstrip of small scene cards
function stillCard(x, y, s, i, sel) { at(x, y, s, () => { card(-160, -90, 320, 180, '#151823', 14, sel ? ORANGE : '#2a2f42', sel ? 8 : 4); who(BERRY, { x: -60, y: 70, s: 0.32, pose: ['stand', 'point', 'cheer', 'wave'][i % 4], expr: ['neutral', 'happy', 'happy', 'worried'][i % 4], still: true }); card(20, -40 + (i % 3) * 10, 110, 60 + (i % 2) * 30, ['#ff8a3d', '#4dabf7', '#3ddc97'][i % 3], 10); }); }
// a mixer fader
function fader(x, name, col, v, k) { card(x - 40, 300, 80, 560, '#1d2130', 40); const h = 560 * v * k; card(x - 40, 860 - h, 80, h, col, 40); card(x - 70, 860 - h - 22, 140, 44, CREAM, 12); T(name, x, 920, 36, col, { spacing: 4 }); }
// a speaker with sound rings
function speaker(x, y, s, t, col = MINT) { at(x, y, s, () => { card(-60, -50, 60, 100, col, 10); cx().fillStyle = col; cx().beginPath(); cx().moveTo(0, -50); cx().lineTo(70, -100); cx().lineTo(70, 100); cx().lineTo(0, 50); cx().closePath(); cx().fill(); for (let i = 0; i < 3; i++) { const a = 0.5 + 0.5 * Math.sin(t * 6 - i); cx().strokeStyle = col; cx().globalAlpha = a; cx().lineWidth = 12; cx().beginPath(); cx().arc(80, 0, 60 + i * 45, -0.8, 0.8); cx().stroke(); cx().globalAlpha = 1; } }); }
// generic upload screen (no platform logo)
function uploadScreen(f, k) { windowFrame(360, 180, 1200, 720, 'upload'); card(420, 280, 640, 360, '#273049', 18); faceless(740, 460, 1.6, f.t, 0); T('Title', 1100, 300, 30, MUTED, { align: 'left', weight: 700 }); card(1100, 320, 400, 60, '#1d2130', 12); T('Claude runs YouTube', 1120, 352, 28, CREAM, { align: 'left', weight: 700 }); T('Description', 1100, 420, 30, MUTED, { align: 'left', weight: 700 }); card(1100, 440, 400, 200, '#1d2130', 12); for (let i = 0; i < 5; i++) card(1120, 465 + i * 34, 300 + rnd(i) * 60, 14, '#3a3f55', 6); bar(420, 760, 1080, k, { col: MINT, h: 40 }); }

module.exports = {
  // ---- 5. step 2: the voice ------------------------------------------------------------
  '5a': { draw(f) { stepTitle(f, 2, 'THE VOICE'); at(960, 640, pop(f.t, 0.5), () => labsTile(0, 0, 1.3)); if (f.t > 1.2) wave(460, 900, 1000, 120, f.t, { n: 60, col: BLUE }); } },
  '5b': { draw(f) {
    const k = pop(f.t, f.at('Pick a voice')); if (k > 0) at(560, 540, k, () => { card(-320, -280, 640, 560, '#151823', 34, BLUE, 6); T('LIBRARY', 0, -210, 54, BLUE, { spacing: 4 }); ['Calm narrator', 'Deep storyteller', 'Friendly guide', 'Warm host'].forEach((s, i) => { card(-260, -140 + i * 100, 520, 76, '#1d2130', 16); wave(-230, -102 + i * 100, 120, 40, f.t + i, { n: 10, col: BLUE, lw: 5 }); T(s, -80, -100 + i * 100, 32, CREAM, { align: 'left', weight: 700 }); }); });
    T('or', 960, 540, 60, MUTED, { weight: 700 });
    const k2 = pop(f.t, f.at('clone your own')); if (k2 > 0) at(1360, 540, k2, () => { card(-320, -280, 640, 560, '#151823', 34, ORANGE, 6); T('YOUR OWN', 0, -210, 54, ORANGE, { spacing: 4 }); L.K.head(BERRY, 0, 20, 0.9, 'happy'); T('cloned', 0, 210, 40, CREAM, { weight: 700 }); });
  } },
  '5c': { draw(f) {
    who(BERRY, { x: 400, y: 990, s: 1.0, pose: P.hold, expr: 'happy' }); mic(640, 640, 0.7 * pop(f.t, 0.2));
    const a0 = f.at('After that'); if (f.t < a0 + 0.6) wave(760, 620, 360, 120, f.t, { n: 24 });
    const k = kin(f, a0, a0 + 1.0); const u = clamp(k); circle(lerp(1000, 1300, u), 620, 16, ORANGE);
    const k2 = pop(f.t, f.at('in your voice')); if (k2 > 0) at(1450, 600, k2, () => { card(-260, -170, 520, 340, '#151823', 30, BLUE, 6); T('YOUR VOICE', 0, -100, 44, BLUE, { spacing: 3 }); wave(-200, 10, 400, 100, f.t, { n: 26, col: BLUE }); T('ready', 0, 120, 36, MINT, { weight: 800 }); });
    alpha(prog(f.t, f.at('a few minutes'), f.at('a few minutes') + 0.3), () => T('a few minutes of talking', 700, 300, 44, CREAM, { weight: 700 }));
  } },
  '5d': { cam: { z: [1.0, 1.15] }, draw(f) {
    wave(260, 540, 1400, 300, f.t, { n: 100, col: ORANGE });
    alpha(prog(f.t, f.at('My voice'), f.at('My voice') + 0.4), () => label('MY VOICE', 960, 240, 1, ORANGE, 56));
    const k = pop(f.t, f.at('without me recording')); if (k > 0) at(960, 860, k, () => { card(-360, -60, 720, 120, '#151823', 30, RED, 5); T('NOT RECORDED', 0, 3, 54, CREAM, { spacing: 4 }); mic(-300, 10, 0.25); line([[-340, 40], [-260, -40]], RED, 10); });
  } },
  '5e': { draw(f) {
    terminal(f, 120, 160, 1100, 760, { prompt: 'read the script in my voice, one take per chapter', out: [['sending chapter 1 to ElevenLabs', BLUE], ['saved voice/ch1.mp3', MINT], ['sending chapter 2...', BLUE], ['saved voice/ch2.mp3', MINT], ['saved voice/ch3.mp3', MINT]], cps: 30, size: 36, outGap: 0.7, spin: true });
    const s0 = f.at('saves the files'); const k = pop(f.t, s0); if (k > 0) at(1560, 360, k, () => { folder(0, 0, 0.9, ORANGE, 1); T('voice/', 0, 140, 40, CREAM, { mono: true }); });
    for (let i = 0; i < 5; i++) { const at0 = s0 + 0.5 + i * 0.5; const k2 = pop(f.t, at0); if (k2 > 0) at(1560, 620 + i * 70, k2, () => { card(-170, -28, 340, 56, '#1d2130', 14); T(`ch${i + 1}.mp3`, -140, 2, 30, CREAM, { mono: true, align: 'left' }); wave(40, 0, 110, 30, f.t + i, { n: 10, col: BLUE, lw: 4 }); }); }
  } },
  '5e2': { draw(f) {
    const chs = ['CH 1', 'CH 2', 'CH 3', 'CH 4']; chs.forEach((s, i) => { const y = 280 + i * 170; const bad = i === 2; T(s, 260, y, 40, bad ? RED : CREAM, { align: 'left', spacing: 3 }); const redo = bad && f.t > f.at('It takes seconds'); wave(420, y, 1100, 90, f.t + i, { n: 70, col: bad && !redo ? RED : redo ? MINT : BLUE }); if (bad) { const k = pop(f.t, f.at('redo just')); if (k > 0 && !redo) at(1620, y, k, () => { card(-90, -40, 180, 80, RED, 20); T('REDO', 0, 3, 36, INK, { spacing: 3 }); }); if (redo) at(1620, y, pop(f.t, f.at('It takes seconds')), () => L.check(0, 0, 1.3, true)); } });
    alpha(prog(f.t, f.at('It takes seconds'), f.at('It takes seconds') + 0.4), () => T('seconds', 960, 980, 50, MINT, { weight: 800 }));
  } },
  '5f': { draw(f) {
    const gaps = [[0.18, 0.22], [0.41, 0.45], [0.63, 0.67], [0.84, 0.88]]; wave(160, 480, 1600, 240, f.t, { gaps, n: 120 });
    gaps.forEach(([a, b], i) => { const k = pop(f.t, f.at('tiny pause') + i * 0.3); if (k > 0) at(160 + 1600 * (a + b) / 2, 760, k, () => { line([[0, -380], [0, -100]], ORANGE, 6); card(-90, -60, 180, 80, ORANGE, 16); T('pause', 0, -18, 34, INK); }); });
    alpha(prog(f.t, 0.2, 0.5), () => label('ONE LINE = ONE PAUSE', 960, 200, 1, ORANGE, 46));
  } },
  '5g': { draw(f) {
    const gaps = [[0.18, 0.22], [0.41, 0.45], [0.63, 0.67], [0.84, 0.88]]; wave(160, 380, 1600, 200, f.t, { gaps, n: 120 });
    gaps.forEach(([a, b], i) => { const k = pop(f.t, f.at('cut the video') + i * 0.25); if (k > 0) at(160 + 1600 * (a + b) / 2, 540, k, () => { line([[0, -260], [0, -40]], ORANGE, 6); card(-36, -30, 72, 60, ORANGE, 12); T('✂', 0, 3, 34, INK); }); });
    for (let i = 0; i < 5; i++) { const k = pop(f.t, f.at('One scene') + i * 0.25); if (k > 0) stillCard(160 + 1600 * [0.09, 0.32, 0.54, 0.76, 0.94][i], 790, 0.75 * k, i, false); }
    alpha(prog(f.t, f.at('every sentence'), f.at('every sentence') + 0.4), () => T('one scene per sentence', 960, 990, 44, CREAM, { weight: 700 }));
  } },
  '5h': { draw(f) {
    const tight = kin(f, f.at('speed it up'), f.at('speed it up') + 1.2);
    const segs = [0.0, 0.16, 0.24, 0.46, 0.54, 0.8, 0.88, 1.0]; // voice / silence / voice ...
    let x = 200; const total = 1520 * lerp(1, 0.78, tight);
    for (let i = 0; i < segs.length - 1; i++) { const silent = i % 2 === 1; const w = (segs[i + 1] - segs[i]) * 1520 * (silent ? lerp(1, 0.25, tight) : lerp(1, 0.9, tight)); if (silent) { card(x, 520, w, 40, '#2a2f42', 12); } else wave(x, 540, w, 200, f.t + i, { n: Math.round(w / 22), col: ORANGE }); x += w; }
    void total;
    label(tight > 0.5 ? '1.1x, SHORTER PAUSES' : 'TOO SLOW', 960, 260, 1, tight > 0.5 ? MINT : RED, 50);
    alpha(prog(f.t, f.at('Without cutting'), f.at('Without cutting') + 0.4), () => T('no words cut', 960, 820, 54, CREAM, { weight: 800 }));
  } },

  // ---- 6. step 3: the visuals ----------------------------------------------------------
  '6a': { draw(f) { stepTitle(f, 3, 'THE VISUALS'); at(960, 640, pop(f.t, 0.5), () => claudeTile(0, 0, 1.3)); } },
  '6b': { draw(f) {
    const r = prog(f.t, f.at('Everything you see'), f.at('drawn in code') + 0.3); // the frame peels into code
    at(960, 540, 1, () => { card(-640, -360, 1280, 720, '#11131c', 26, '#2a2f42', 4); cx().save(); cx().beginPath(); cx().rect(-640, -360, 1280 * (1 - r), 720); cx().clip(); who(BERRY, { x: -300, y: 300, s: 0.85, pose: 'wave', expr: 'happy' }); chart(-50, -200, 560, 340, 1, [0.1, 0.2, 0.25, 0.4, 0.6, 0.9], MINT, true); cx().restore();
      cx().save(); cx().beginPath(); cx().rect(-640 + 1280 * (1 - r), -360, 1280 * r, 720); cx().clip(); ["who('berry', {", "  pose: 'wave',", "  expr: 'happy' })", "chart(points, MINT)", "text('EVERY FRAME')", "render(30 fps)"].forEach((s, i) => T(s, -560, -260 + i * 90, 46, ORANGE, { mono: true, align: 'left', weight: 600 })); cx().restore();
      if (r > 0 && r < 1) line([[-640 + 1280 * (1 - r), -360], [-640 + 1280 * (1 - r), 360]], ORANGE, 8); });
    alpha(prog(f.t, f.at('drawn in code'), f.at('drawn in code') + 0.4), () => label('DRAWN IN CODE', 960, 990, 1, ORANGE, 46));
  } },
  '6c': { draw(f) {
    const g0 = f.at('A chart'); const ideas = [['A guy at a desk', f.at('A guy'), () => { who(BERRY, { x: -40, y: 140, s: 0.45, pose: P.type, expr: 'neutral', still: true }); L.K.table(60, 60, 220); }],
      ['A chart going up', g0, () => chart(-160, -100, 320, 200, kin(f, g0 + 0.2, g0 + 1.4), [0.1, 0.2, 0.18, 0.4, 0.6, 0.95], MINT, true, { lw: 6 })],
      ['Money from the sky', f.at('Money falling'), () => { for (let i = 0; i < 6; i++) { const y = ((f.t * 140 + i * 70) % 300) - 150; bill(-140 + i * 56, y, 0.4, Math.sin(f.t + i) * 0.5); } }]];
    ideas.forEach(([s, t0, fn], i) => { const k = pop(f.t, t0); if (k > 0) at(380 + i * 580, 520, k, () => { card(-250, -220, 500, 440, '#151823', 30, '#2a2f42', 4); cx().save(); cx().beginPath(); cx().roundRect(-250, -220, 500, 440, 30); cx().clip(); fn(); cx().restore(); T(`"${s}"`, 0, 290, 38, CREAM, { weight: 700 }); }); });
  } },
  '6d': { draw(f) {
    terminal(f, 120, 200, 900, 640, { title: 'claude  ~/my-channel', prompt: 'draw a guy at a desk, waving', out: [['wrote scenes/desk.js', MINT], ['rendering...', GOLD], ['done', MINT]], cps: 26, size: 36, outGap: 0.6 });
    const k = pop(f.t, f.at('frame by frame')); if (k > 0) at(1440, 520, k, () => { card(-380, -230, 760, 460, '#1b1e2b', 24, '#2a2f42', 4); who(BERRY, { x: -120, y: 200, s: 0.55, pose: 'wave', expr: 'happy' }); L.K.table(100, 120, 260); });
    const k2 = pop(f.t, f.at('give notes')); if (k2 > 0) at(1440, 880, k2, () => L.bubble('nice! now...', 0, 0, 1, { size: 36 }));
  } },
  '6e': { hits: ['Make him', 'Move the text', 'These arrows'], draw(f) {
    const step = f.t < 1.4 ? 0 : f.t < 2.6 ? 1 : 2;
    at(760, 540, 1, () => { card(-560, -340, 1120, 680, '#1b1e2b', 24, '#2a2f42', 4);
      const sz = lerp(0.9, 0.6, kin(f, f.at('Make him') + 0.1, f.at('Make him') + 0.5)); who(BERRY, { x: -320, y: 300, s: sz, pose: 'point', expr: 'happy' });
      T('EARN MORE', 140, lerp(-240, -80, kin(f, f.at('Move the text') + 0.1, f.at('Move the text') + 0.5)), 70, CREAM, { spacing: 3 });
      const ak = prog(f.t, f.at('arrive with'), f.at('arrive with') + 0.8); for (let i = 0; i < 3; i++) { const a = clamp(ak * 3 - i); if (a > 0) alpha(a, () => { line([[-40 + i * 180, 140], [80 + i * 180, 140]], ORANGE, 10); line([[60 + i * 180, 120], [80 + i * 180, 140], [60 + i * 180, 160]], ORANGE, 10); }); }
    });
    const notes = ['make him smaller', 'move the text lower', 'arrows with the voice']; notes.forEach((s, i) => { const k = pop(f.t, f.at(['Make him', 'Move the text', 'These arrows'][i])); if (k > 0) at(1540, 300 + i * 230, k, () => L.bubble(s, 0, 60, 1, { size: 30 })); });
    void step;
  } },
  '6e2': { draw(f) {
    L.clock(560, 520, 1.0, f.t * 3, { ring: ORANGE });
    alpha(prog(f.t, f.at('under a minute'), f.at('under a minute') + 0.4), () => T('< 1 MIN', 560, 780, 64, ORANGE, { mono: true }));
    terminal(f, 900, 260, 860, 520, { title: 'claude  ~/my-channel', prompt: 'make him smaller', out: [['changed scenes/desk.js', MINT], ['rendered again', MINT]], cps: 24, size: 36, outGap: 0.6 });
  } },
  '6f': { draw(f) {
    const n = Math.min(12, Math.floor(f.t * 3)); for (let i = 0; i < n; i++) { const x = 300 + (i % 4) * 440; const y = 250 + Math.floor(i / 4) * 200; at(x, y, pop(f.t, i / 3), () => L.bubble(['bigger', 'smaller', 'move left', 'slower', 'louder', 'quieter', 'too busy', 'again', 'brighter', 'nope', 'almost', 'perfect'][i], 0, 50, 1, { size: 30 })); }
    const k = pop(f.t, f.at('honestly')); if (k > 0) at(1560, 900, k, () => claudeTile(0, 0, 0.7));
    alpha(prog(f.t, f.at('never gets tired'), f.at('never gets tired') + 0.4), () => T('never tired', 1150, 920, 54, MINT, { weight: 800 }));
  } },
  '6g': { bg: ['#2a1416', '#0a0b10'], draw(f) { words(f, ['WHY THIS', '*MATTERS*'], { size: 150 }); } },
  '6h': { hits: ['demonetized'], draw(f) {
    at(620, 500, pop(f.t, 0.2), () => thumb(0, 0, 1.6, { color: '#3d2b2b', views: 'reuploaded clip', scene: () => { for (let i = 0; i < 4; i++) card(-150 + i * 80, -60, 60, 120, ['#555', '#777', '#666', '#888'][i], 6); } }));
    const k = pop(f.t, f.at('reused content')); if (k > 0) at(1320, 400, k, () => { card(-340, -90, 680, 180, '#151823', 30, RED, 6); T('REUSED CONTENT', 0, 3, 56, RED, { spacing: 3 }); });
    const d0 = f.at('demonetized'); const k2 = pop(f.t, d0); if (k2 > 0) at(1320, 680, k2, () => { card(-300, -80, 600, 160, RED, 30); T('DEMONETIZED', 0, 3, 60, INK, { spacing: 3 }); });
    if (f.t > d0) alpha(1 - prog(f.t, d0, d0 + 0.8), () => L.K.tint(RED, 0.15));
  } },
  '6i': { draw(f) {
    for (let i = 0; i < 8; i++) { const k = pop(f.t, 0.2 + i * 0.15); if (k > 0) at(330 + (i % 4) * 420, 360 + Math.floor(i / 4) * 300, k, () => { faceless(0, 0, 1.0, f.t, i); at(130, -60, pop(f.t, f.at('from scratch') + i * 0.08), () => { card(-80, -26, 160, 52, MINT, 14); T('ORIGINAL', 0, 2, 24, INK, { spacing: 2 }); }); }); }
    alpha(prog(f.t, f.at('problem is gone'), f.at('problem is gone') + 0.4), () => label('PROBLEM GONE', 960, 960, 1, MINT, 48));
  } },
  '6j': { draw(f) {
    const n = Math.min(5, Math.floor(f.t * 1.4) + 1); for (let i = 0; i < n; i++) at(280 + i * 340, 420, pop(f.t, i / 1.4) * 0.8, () => thumb(0, 0, 1, { color: '#1f2a44', scene: () => faceless(0, 0, 0.6, f.t, 0) }));
    const k = pop(f.t, f.at('people recognize')); if (k > 0) { for (let i = 0; i < 5; i++) who(CROWD[i], { x: 400 + i * 280, y: 1000, s: 0.5, pose: 'point', expr: 'happy' }); at(960, 700, k, () => L.bubble('oh, it\'s that channel!', 0, 0, 1, { size: 38 })); }
    alpha(prog(f.t, 0.3, 0.6), () => T('one character, one style, one look', 960, 190, 44, CREAM, { weight: 700 }));
  } },
  '6j2': { draw(f) {
    const p0 = f.at('not paying'); const k = pop(f.t, p0); if (k > 0) at(560, 500, k, () => { card(-300, -200, 600, 400, '#151823', 34, RED, 6); T('ANIMATOR', 0, -90, 54, MUTED, { spacing: 3 }); T('$$$$', 0, 30, 110, RED, { mono: true }); line([[-260, 100], [260, -120]], RED, 14 * kin(f, p0 + 0.6, p0 + 1.0)); });
    const k2 = pop(f.t, f.at('paying for a subscription')); if (k2 > 0) at(1360, 500, k2, () => { card(-300, -200, 600, 400, '#151823', 34, MINT, 6); T('CLAUDE PRO', 0, -90, 54, ORANGE, { spacing: 3 }); T('$20', 0, 30, 110, MINT, { mono: true }); T('you already have it', 0, 140, 34, CREAM, { weight: 700 }); });
  } },

  // ---- 7. step 4: music, sound, render ---------------------------------------------------
  '7a': { draw(f) { stepTitle(f, 4, 'MUSIC + SOUND'); for (let i = 0; i < 5; i++) { const k = pop(f.t, 0.5 + i * 0.2); if (k > 0) note(560 + i * 200, 640 + Math.sin(f.t * 3 + i) * 30, 0.7 * k, [ORANGE, BLUE, MINT, GOLD, RED][i]); } speaker(960, 880, 0.6, f.t, MINT); } },
  '7b': { draw(f) {
    terminal(f, 160, 200, 1000, 640, { title: 'claude  ~/my-channel', prompt: 'make calm, curious music for the intro, about a minute', out: [['asking ElevenLabs for music...', BLUE], ['saved music/intro.mp3', MINT]], cps: 30, size: 36, outGap: 0.9, spin: true });
    const k = pop(f.t, f.at('to make it')); if (k > 0) at(1500, 520, k, () => { card(-240, -200, 480, 400, '#151823', 30, BLUE, 6); note(0, -40, 1.0, BLUE); T('intro.mp3', 0, 140, 36, CREAM, { mono: true }); });
  } },
  '7c': { draw(f) {
    const moods = [['INTRO', 'calm + curious', BLUE], ['HONEST PART', 'soft piano', MINT], ['ENDING', 'something warm', ORANGE]];
    moods.forEach(([s, d, col], i) => { const k = pop(f.t, f.at(['Calm and curious', 'Soft piano', 'Something warm'][i])); if (k > 0) at(380 + i * 580, 520, k, () => { card(-250, -220, 500, 440, '#151823', 34, col, 6); T(s, 0, -150, 44, col, { spacing: 3 }); note(0, -10, 0.9, col); T(d, 0, 150, 38, CREAM, { weight: 700 }); }); });
  } },
  '7d': { draw(f) {
    const segs = [[0, 0.22, BLUE], [0.22, 0.45, MINT], [0.45, 0.7, GOLD], [0.7, 1, ORANGE]]; segs.forEach(([a, b, col], i) => { const k = kin(f, 0.3 + i * 0.4, 0.7 + i * 0.4); card(200 + 1520 * a + 6, 480, (1520 * (b - a) - 12) * k, 120, col, 20); if (k > 0.9) note(200 + 1520 * (a + b) / 2, 380, 0.5, col); });
    alpha(prog(f.t, f.at('different piece'), f.at('different piece') + 0.4), () => T('a different piece for each part', 960, 760, 54, CREAM, { weight: 800 }));
  } },
  '7e': { hits: ['A whoosh', 'A ding', 'A cash'], draw(f) {
    const fx = [['WHOOSH', f.at('A whoosh'), () => { for (let i = 0; i < 4; i++) line([[-140 + i * 10, -40 + i * 26], [140 - i * 30, -40 + i * 26]], CREAM, 10); }], ['DING', f.at('A ding'), () => { circle(0, -20, 70, GOLD); T('1,500', 0, -18, 40, INK, { mono: true }); }], ['CHA-CHING', f.at('A cash'), () => { bill(0, -20, 1.1, -0.1); }]];
    fx.forEach(([s, t0, fn], i) => { const k = pop(f.t, t0); if (k > 0) at(380 + i * 580, 520, k, () => { card(-250, -220, 500, 440, '#151823', 34, '#2a2f42', 4); fn(); T(s, 0, 150, 50, ORANGE, { spacing: 3 }); }); });
  } },
  '7e2': { hits: ['slamming'], draw(f) {
    terminal(f, 160, 140, 1600, 380, { title: 'claude  ~/my-channel', prompt: 'a heavy door slamming in an empty hallway', cps: 28, size: 40 });
    // the hallway and the door
    at(960, 800, 1, () => { cx().fillStyle = '#1a1d28'; cx().beginPath(); cx().moveTo(-600, -200); cx().lineTo(600, -200); cx().lineTo(300, 0); cx().lineTo(-300, 0); cx().closePath(); cx().fill(); card(-300, -200, 600, 400, '#141722', 0); const sl = f.at('slamming'); const sw = 1 - kin(f, sl - 0.4, sl); card(-90, -170, 180, 340, '#5a3a24', 6); cx().fillStyle = '#0a0b10'; cx().fillRect(-90 + 180 * (1 - sw), -170, 180 * sw, 340); circle(60, 0, 10, GOLD); });
    if (f.t > f.at('slamming')) alpha(1 - prog(f.t, f.at('slamming'), f.at('slamming') + 0.6), () => T('SLAM!', 1340, 700, 110, ORANGE));
  } },
  '7f': { draw(f) {
    folder(560, 520, 1.6 * pop(f.t, 0.2), ORANGE, 1); T('my-channel/', 560, 760, 44, CREAM, { mono: true });
    const files = ['voice/', 'music/', 'sfx/', 'scenes/']; files.forEach((s, i) => { const k = pop(f.t, f.at('same folder') + i * 0.3); if (k > 0) at(1260, 320 + i * 130, k, () => { card(-200, -45, 400, 90, '#1d2130', 18); T(s, -160, 2, 40, CREAM, { mono: true, align: 'left' }); L.check(150, 0, 0.8, true); }); });
    alpha(prog(f.t, f.at('ask it to mix'), f.at('ask it to mix') + 0.4), () => label('"MIX IT"', 1260, 900, 1, ORANGE, 50));
  } },
  '7g': { draw(f) {
    const vols = [['VOICE', CREAM, 1.0], ['MUSIC', BLUE, lerp(0.75, 0.22, kin(f, f.at('Music well'), f.at('Music well') + 0.8))], ['EFFECTS', ORANGE, lerp(0.85, 0.4, kin(f, f.at('Effects quiet'), f.at('Effects quiet') + 0.8))]];
    vols.forEach(([n, col, v], i) => fader(620 + i * 340, n, col, v, kin(f, 0.2 + i * 0.2, 0.8 + i * 0.2)));
    const k = pop(f.t, f.at('trust your ears')); if (k > 0) at(1620, 520, k, () => { circle(0, 0, 120, '#151823'); speaker(-30, 0, 0.7, f.t, MINT); });
    alpha(prog(f.t, f.at('trust your ears'), f.at('trust your ears') + 0.4), () => T('trust your ears', 1620, 720, 44, CREAM, { weight: 800 }));
  } },
  '7h': { hits: [0.4, 1.2, 2.0], draw(f) {
    who(BERRY, { x: 760, y: 990, s: 1.15, pose: 'shrug', expr: 'tired' });
    for (let i = 0; i < 3; i++) { const k = pop(f.t, 0.4 + i * 0.8); if (k > 0) at(1340, 300 + i * 200, k, () => { card(-260, -70, 520, 140, '#151823', 28, RED, 5); T(['TOO LOUD', 'STILL LOUD', 'LOUD.'][i], 0, 3, 52, RED, { spacing: 3 }); }); }
  } },
  '7i': { draw(f) {
    const p = kin(f, 0.4, 3.2); at(960, 470, 1, () => { card(-560, -300, 1120, 600, '#11131c', 26, '#2a2f42', 4); cx().save(); cx().beginPath(); cx().rect(-560, -300, 1120 * p, 600); cx().clip(); faceless(0, 0, 3.0, f.t, 0); cx().restore(); });
    bar(400, 870, 1120, p, { col: MINT, label: 'RENDERING', value: `${Math.round(p * 100)}%` });
    if (p >= 1) at(960, 980, pop(f.t, 3.2), () => label('video.mp4  READY', 0, 0, 1, MINT, 44));
  } },

  // ---- 8. step 5: thumbnail, title, upload ---------------------------------------------
  '8a': { draw(f) { stepTitle(f, 5, 'THUMBNAIL + UPLOAD'); at(960, 640, pop(f.t, 0.5), () => thumb(0, 0, 1.5, { color: '#273049', len: '8:40', scene: () => faceless(0, 0, 0.7, f.t, 0) })); } },
  '8b': { draw(f) {
    at(960, 520, pop(f.t, 0.2), () => { card(-640, -360, 1280, 720, '#ffffff', 30); chart(-560, -60, 1120, 360, kin(f, 0.4, 1.6), [0.04, 0.06, 0.05, 0.08, 0.1, 0.15, 0.3, 0.5, 0.75, 0.95], '#34a853', true, { glow: 0 }); const k = pop(f.t, f.at('Big simple text')); if (k > 0) at(-160, -200, k, () => { card(-380, -80, 760, 160, INK, 26); T('THE LAZY WAY', 0, 3, 90, CREAM, { spacing: 2 }); }); });
    ['BIG TEXT', 'ONE IMAGE', 'NOT BUSY'].forEach((s, i) => label(s, 520 + i * 440, 990, pop(f.t, f.at(['Big simple', 'one strong', 'nothing busy'][i])), [ORANGE, BLUE, MINT][i], 40));
  } },
  '8c': { draw(f) {
    const ts = ['How I make videos with AI', 'Claude runs YouTube', 'The lazy way to YouTube', 'Faceless channels explained', 'My AI video workflow'];
    ts.forEach((s, i) => { const k = pop(f.t, 0.2 + i * 0.2); const sel = i === 1 && f.t > f.at('pick the one'); if (k > 0) at(960, 220 + i * 150, k, () => { card(-520, -55, 1040, 110, '#151823', 24, sel ? ORANGE : '#2a2f42', sel ? 7 : 4); T(s, -470, 3, 46, sel ? ORANGE : CREAM, { align: 'left', weight: 800 }); if (sel) L.check(460, 0, 1, true); }); });
  } },
  '8d': { draw(f) {
    terminal(f, 160, 160, 1600, 760, { title: 'claude  ~/my-channel', prompt: 'write the description and chapters', out: [['0:00  Open loop', CREAM], ['1:00  Why now', CREAM], ['2:10  The tools', CREAM], ['3:05  Step 1: the script', CREAM], ['4:20  Step 2: the voice', CREAM]], cps: 30, size: 40, outGap: 0.3 });
  } },
  '8e': { bg: ['#2a1416', '#0a0b10'], draw(f) { words(f, ['TWO *RULES*'], { size: 170 }); const k = pop(f.t, 1.0); if (k > 0) at(960, 800, k, () => { label('1', -100, 0, 1, ORANGE, 70); label('2', 100, 0, 1, RED, 70); }); } },
  '8f': { hits: ['gets you reported'], draw(f) {
    label('1. NEVER FAKE IT', 960, 170, pop(f.t, 0.1), ORANGE, 54);
    const k = pop(f.t, 0.6); if (k > 0) at(620, 560, k, () => { card(-360, -200, 720, 400, '#ffffff', 30); T('$84,000 / mo', 0, -60, 80, '#188038', { mono: true }); T('(fake)', 0, 40, 44, '#9aa0a6', { weight: 700 }); line([[-330, 180], [330, -180]], RED, 16 * kin(f, f.at('No fake'), f.at('No fake') + 0.4)); });
    const k2 = pop(f.t, f.at('gets you reported')); if (k2 > 0) at(1360, 560, k2, () => { card(-280, -130, 560, 260, '#151823', 30, RED, 6); T('REPORTED', 0, 3, 70, RED, { spacing: 3 }); });
  } },
  '8g': { draw(f) {
    label('2. LABEL REALISTIC AI', 960, 170, pop(f.t, 0.1), RED, 54);
    at(960, 560, pop(f.t, 0.6), () => { card(-560, -240, 1120, 480, '#151823', 34, '#2a2f42', 4); card(-480, -150, 60, 60, '#1d2130', 12); if (f.t > f.at('label it')) L.check(-450, -120, 1.1 * pop(f.t, f.at('label it')), true); T('Altered or synthetic content', -390, -120, 44, CREAM, { align: 'left', weight: 800 }); T('Realistic people or events made with AI', -480, -10, 36, MUTED, { align: 'left', weight: 600 }); T('Cartoons like this one: not needed', -480, 80, 36, MINT, { align: 'left', weight: 700 }); });
    alpha(prog(f.t, f.at('costs you nothing'), f.at('costs you nothing') + 0.4), () => T('costs you nothing', 960, 950, 50, MINT, { weight: 800 }));
  } },
  '8h': { draw(f) { uploadScreen(f, kin(f, 0.4, 2.6)); if (f.t > f.at('start the next')) at(960, 960, pop(f.t, f.at('start the next')), () => label('UPLOADED. NEXT ONE.', 0, 0, 1, MINT, 46)); } },
  '8h2': { draw(f) {
    const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']; for (let w = 0; w < 3; w++) days.forEach((d, i) => { const x = 330 + i * 210; const y = 320 + w * 210; card(x - 90, y - 90, 180, 180, '#151823', 22, '#2a2f42', 4); if (!w) T(d, x, 200, 32, MUTED, { spacing: 3 }); if (i === 3) { const k = pop(f.t, f.at('One video a week') + w * 0.4); if (k > 0) at(x, y, k, () => thumb(0, 0, 0.38, { color: '#273049', scene: () => faceless(0, 0, 0.6, f.t, w) })); } });
    alpha(prog(f.t, f.at('is plenty'), f.at('is plenty') + 0.4), () => label('ONE A WEEK IS PLENTY', 960, 990, 1, MINT, 44));
  } },
  '8h3': { draw(f) {
    const k = pop(f.t, 0.2); if (k > 0) at(560, 520, k, () => { card(-380, -300, 760, 600, '#151823', 30, '#2a2f42', 4); T('Watch time', -320, -230, 36, MUTED, { align: 'left', weight: 700 }); const pts = [1, 0.92, 0.85, 0.8, 0.74, 0.7, 0.66, 0.5, 0.46, 0.44]; chart(-320, -160, 640, 380, kin(f, 0.4, 1.8), pts, BLUE, true, { lw: 6 }); const dk = pop(f.t, f.at('where they left')); if (dk > 0) at(100, -10, dk, () => { circle(0, 0, 26, RED); T('they left here', 0, -60, 30, RED, { weight: 800 }); }); });
    terminal(f, 1000, 260, 760, 520, { title: 'claude', prompt: 'what should my next video be?', out: [['More of video 2.', MINT], ['Shorter intro.', GOLD]], cps: 26, size: 34, outGap: 0.6, start: f.at('ask what to make') });
  } },
  '8i': { draw(f) {
    L.clock(560, 520, 1.1, f.t * 2);
    alpha(prog(f.t, f.at('an hour'), f.at('an hour') + 0.4), () => T('~1 HOUR', 560, 790, 80, ORANGE, { mono: true }));
    ['10 min  idea', '20 min  script', '30 min  notes'].forEach((s, i) => { const k = pop(f.t, f.at('an hour') + 0.5 + i * 0.4); if (k > 0) at(1300, 360 + i * 160, k, () => { card(-320, -55, 640, 110, '#151823', 24, '#2a2f42', 4); T(s, -270, 3, 42, CREAM, { mono: true, align: 'left' }); }); });
    alpha(prog(f.t, f.at('Spread over'), f.at('Spread over') + 0.4), () => T('over a few days', 1300, 880, 44, MUTED, { weight: 700 }));
  } },
  '8j': { draw(f) {
    at(960, 420, pop(f.t, 0.2), () => { card(-400, -130, 800, 260, '#151823', 34, RED, 6); T('ZERO WORK?', 0, 3, 100, CREAM, { spacing: 3 }); });
    const k = pop(f.t, f.at('No.')); if (k > 0) at(1340, 260, k, () => L.check(0, 0, 2, false));
    alpha(prog(f.t, f.at('selling you'), f.at('selling you') + 0.4), () => label('= SELLING SOMETHING', 960, 690, 1, RED, 44));
  } },
  '8k': { draw(f) {
    // Berry on the sofa with a laptop, evening light
    halo(960, 520, 700, ORANGE, 0.2);
    at(960, 860, 1, () => { card(-520, -120, 1040, 160, '#5a3a5c', 40); card(-560, -220, 120, 260, '#4a2f4c', 40); card(440, -220, 120, 260, '#4a2f4c', 40); card(-520, -260, 1040, 160, '#6b4a6e', 40); });
    who(L.HOME, { x: 880, y: 860, s: 0.9, pose: P.sit, expr: 'tired' }); at(1080, 720, 1, () => L.laptop(0, 0, 0.45, () => { dark(); T('claude', 320, 200, 70, ORANGE, { mono: true }); }));
    alpha(prog(f.t, 0.6, 1.0), () => { L.star(400, 200, 20, GOLD); circle(1560, 200, 70, '#fff3bf'); circle(1590, 185, 60, '#0e1018'); });
    alpha(prog(f.t, f.at('makes it possible'), f.at('makes it possible') + 0.4), () => label('THAT MAKES IT POSSIBLE', 960, 160, 1, MINT, 44));
  } },

  // ---- 9. close ------------------------------------------------------------------------
  '9a': { draw(f) {
    const k1 = pop(f.t, f.at('Two tools')); if (k1 > 0) at(520, 420, k1 * 0.8, () => claudeTile(0, 0, 1)); const k2 = pop(f.t, f.at('Two tools') + 0.3); if (k2 > 0) at(520, 680, k2 * 0.8, () => labsTile(0, 0, 1));
    for (let i = 0; i < 5; i++) { const k = pop(f.t, f.at('five steps') + i * 0.12); if (k > 0) at(1000 + i * 150, 540, k, () => { card(-60, -60, 120, 120, ORANGE, 20); T(String(i + 1), 0, 3, 64, INK); }); }
    alpha(prog(f.t, f.at('nothing hidden'), f.at('nothing hidden') + 0.4), () => T('nothing hidden', 1300, 760, 54, CREAM, { weight: 800 }));
  } },
  '9b': { draw(f) {
    who(BERRY, { x: 520, y: 990, s: 1.1, pose: P.wide, expr: 'happy' });
    const c0 = f.at('a course'); const k = pop(f.t, c0); if (k > 0) at(1300, 420, k, () => { card(-340, -110, 680, 220, '#151823', 30, RED, 6); T('COURSE', 0, 3, 80, MUTED, { spacing: 4 }); line([[-300, 50], [300, -50]], RED, 16 * kin(f, c0 + 0.4, c0 + 0.7)); });
    alpha(prog(f.t, f.at('Everything I use'), f.at('Everything I use') + 0.4), () => T("it's all in this video", 1300, 700, 50, MINT, { weight: 800 }));
  } },
  '9c': { bg: ['#2b1d12', '#0a0b10'], cam: { z: [1.0, 1.15] }, draw(f) {
    const o = 0.85; at(960, 560, 1, () => { card(-210, -330, 420, 660, '#2a1f17', 10); const c = cx(); const g = c.createLinearGradient(0, -330, 0, 330); g.addColorStop(0, '#ffd29a'); g.addColorStop(1, '#ff8a3d'); c.fillStyle = g; c.fillRect(-190, -310, 380, 640); c.fillStyle = '#5a3a24'; c.beginPath(); c.moveTo(-190, -310); c.lineTo(-190 + 380 * (1 - o), -310 + 60 * o); c.lineTo(-190 + 380 * (1 - o), 330 - 60 * o); c.lineTo(-190, 330); c.closePath(); c.fill(); });
    halo(960, 560, 700, ORANGE, 0.3); walkerIn(f);
    alpha(prog(f.t, f.at('still early'), f.at('still early') + 0.4), () => label('STILL EARLY', 960, 140, 1, ORANGE, 50));
  } },
  '9d': { draw(f) {
    at(700, 520, pop(f.t, 0.2), () => thumb(0, 0, 1.6, { color: '#3a2418', len: '8:12', scene: () => { faceless(0, 0, 0.7, f.t, 1); T('v1', 140, -70, 40, MUTED); } }));
    const k = pop(f.t, f.at('not be perfect')); if (k > 0) at(700, 820, k, () => { card(-220, -50, 440, 100, '#151823', 24, GOLD, 5); T('not perfect', 0, 3, 44, GOLD, { weight: 800 }); });
    const u0 = f.at('Publish it'); const k2 = pop(f.t, u0); if (k2 > 0) at(1400, 520, k2, () => L.K.button('PUBLISH', 0, 0, 420, ORANGE, 1, prog(f.t, u0 + 0.5, u0 + 0.7)));
  } },
  '9e': { draw(f) {
    const pts = [0.1, 0.18, 0.27, 0.36, 0.46, 0.56, 0.67, 0.78, 0.9]; pts.forEach((v, i) => { const k = pop(f.t, 0.2 + i * 0.22); if (k > 0) at(280 + i * 170, 900 - v * 560, k * 0.38, () => thumb(0, 0, 1, { color: '#273049', scene: () => faceless(0, 0, 0.6, f.t, i) })); });
    alpha(prog(f.t, f.at('a little better'), f.at('a little better') + 0.4), () => label('A LITTLE BETTER EACH TIME', 960, 140, 1, MINT, 46));
  } },
  '9e2': { draw(f) {
    const n = 6; for (let i = 0; i < n; i++) { const x = lerp(-200, 2100, ((f.t * 0.12 + i / n) % 1)); L.walker({ spec: CROWD[i], x, y: 960, s: 0.6, dist: x, dir: 1, expr: 'determined' }); }
    alpha(prog(f.t, f.at('not geniuses'), f.at('not geniuses') + 0.4), () => T('NOT GENIUSES', 960, 260, 90, MUTED, { spacing: 4 }));
    alpha(prog(f.t, f.at('They just started'), f.at('They just started') + 0.4), () => T('THEY STARTED. THEY KEPT GOING.', 960, 420, 72, ORANGE, { spacing: 2 }));
  } },
  '9f': { draw(f) {
    const items = [['WINS', MINT], ['MISTAKES', RED], ['REAL NUMBERS', GOLD]]; items.forEach(([s, col], i) => { const k = pop(f.t, f.at(s)); if (k > 0) at(380 + i * 580, 560, k, () => { card(-250, -160, 500, 320, '#151823', 34, col, 6); T(s, 0, 3, 54, col, { spacing: 3 }); }); });
    alpha(prog(f.t, 0.1, 0.4), () => label('DOCUMENTING IT ALL', 960, 220, 1, ORANGE, 46));
  } },
  '9g': { draw(f) {
    who(BERRY, { x: 520, y: 990, s: 1.1, pose: 'point', expr: 'happy' });
    const k = pop(f.t, f.at('a like')); if (k > 0) at(1240, 380, k, () => { card(-240, -80, 480, 160, '#1d2130', 40); T('👍  LIKE', 0, 3, 60, CREAM, { weight: 900 }); });
    const k2 = pop(f.t, f.at('subscribe')); if (k2 > 0) L.K.button('SUBSCRIBE', 1240, 640, 560, RED, k2, prog(f.t, f.at('genuinely'), f.at('genuinely') + 0.2));
  } },
  '9h': { noSlide: true, cam: { z: [1.0, 1.06] }, draw(f) {
    halo(960, 520, 700, ORANGE, 0.25);
    who(BERRY, { x: 960, y: 1000, s: 1.2, pose: 'wave', expr: 'happy' });
    alpha(prog(f.t, f.at('See you in'), f.at('See you in') + 0.4), () => T('SEE YOU IN THE NEXT ONE', 960, 200, 70, CREAM, { spacing: 3 }));
  } },
};
// people walking toward the open door
function walkerIn(f) { for (let i = 0; i < 3; i++) { const x = lerp(-200 - i * 260, 760 - i * 120, easeOut(prog(f.t, 0.2 + i * 0.3, 3.0 + i * 0.3))); L.walker({ spec: CROWD[i + 3], x, y: 960, s: 0.6, dist: x, dir: 1, expr: 'happy' }); } }
