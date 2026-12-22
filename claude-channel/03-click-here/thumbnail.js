// Thumbnail for video 03 -> out/thumbnail.png: the video's own background with the title text, nothing else.
const path = require('path');
const LOOK = require('./look'); // first: upgrades the kit's drawing functions
const { createCanvas } = require('@napi-rs/canvas');
const fs = require('fs');
const K = require('../../engine/kit');
const { T } = K; const W = 1920; const H = 1080; const CREAM = '#f4efe6'; const ORANGE = '#ff8a3d';
const cv = createCanvas(W, H); const c = cv.getContext('2d'); K.use(c); K.setTime(0);
LOOK.setAccent(ORANGE); LOOK.background({ bg: ['#1f2540', '#0a0b14'] }, 3, 0, 0, '#4d6bff');
T('CLICK HERE', W / 2, 235, 270, CREAM, { spacing: 2 });
T('to give me', W / 2, 480, 175, CREAM, { spacing: 0 });
T('1 CENT', W / 2, 800, 390, ORANGE, { spacing: 4, glow: ORANGE, blur: 60 });
LOOK.finish(c, cv, 0);
const out = createCanvas(1280, 720); out.getContext('2d').drawImage(cv, 0, 0, 1280, 720);
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', 'thumbnail.png'), out.toBuffer('image/png'));
