// CAN 20 FIBONACCI BALLS BEAT 1 BALL THAT DOUBLES? (each bounce: a 61.8% chance to split, the golden ratio)
const { duel } = require('./race/duel');
module.exports = duel({ title: ['CAN 20 GOLDEN-RATIO BALLS', 'BEAT 1 BALL THAT DOUBLES?'], warp: 1.5, winner: 0, margin: 0.06, target: 28, pitch: [1100, 760],
  sides: [{ name: '20 BALLS', sub: '×1.618 EVERY BOUNCE', color: ['#facc15', '#854d0e'], stat: 'balls', arena: { size: 400, r: 6, balls: 20, speed: 150, clone: 0.618, seed: 3 } },
    { name: '1 BALL', sub: '×2 EVERY BOUNCE', color: ['#f472b6', '#9d174d'], stat: 'balls', arena: { size: 400, r: 6, balls: 1, speed: 150, clone: 1, seed: 5 } }] });
