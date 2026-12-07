// CAN 6 BALLS BREAK OUT BEFORE 1 BALL THAT SPEEDS UP? +6% speed per bounce, up to a top speed. 1 hit = 1 HP.
const { duel } = require('./race/duel');
module.exports = duel({ title: ['CAN 6 BALLS BREAK OUT', 'BEFORE 1 BALL THAT SPEEDS UP?'], winner: 1, margin: 0.015,
  sides: [{ name: '6 BALLS', sub: 'SAME SPEED', color: ['#22d3ee', '#0e7490'], stat: 'balls', arena: { size: 400, r: 9, balls: 6, speed: 300, seed: 3 } },
    { name: '1 BALL', sub: '+6% SPEED EVERY BOUNCE', color: ['#fb923c', '#9a3412'], stat: 'speed', arena: { size: 400, r: 11, balls: 1, speed: 250, speedMul: 1.06, maxSpeed: 4500, seed: 7 } }] });
