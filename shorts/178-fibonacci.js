// CAN 20 GOLDEN-RATIO BALLS BREAK OUT BEFORE 1 BALL THAT DOUBLES? Golden: 61.8% chance to split per bounce (x1.618). 1 hit = 1 HP.
const { duel } = require('./race/duel');
module.exports = duel({ title: ['CAN 20 GOLDEN-RATIO BALLS', 'BEAT 1 BALL THAT DOUBLES?'], winner: 1, margin: 0.015, pitch: [1100, 760],
  sides: [{ name: '20 BALLS', sub: '×1.618 EVERY BOUNCE', color: ['#facc15', '#854d0e'], stat: 'balls', arena: { size: 400, r: 4, balls: 20, speed: 120, clone: 0.618, seed: 3 } },
    { name: '1 BALL', sub: '×2 EVERY BOUNCE', color: ['#f472b6', '#9d174d'], stat: 'balls', arena: { size: 400, r: 4, balls: 1, speed: 120, clone: 1, seed: 5 } }] });
