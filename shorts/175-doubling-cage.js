// CAN 100 BALLS BREAK OUT BEFORE 1 BALL THAT DOUBLES? Every hit takes exactly 1 HP; every ball on screen is real.
const { duel } = require('./race/duel');
module.exports = duel({ title: ['CAN 100 BALLS BREAK OUT', 'BEFORE 1 BALL THAT DOUBLES?'], winner: 1, margin: 0.015,
  sides: [{ name: '100 BALLS', sub: 'FAST', color: ['#22d3ee', '#0e7490'], stat: 'balls', arena: { size: 400, r: 7, balls: 100, speed: 700, seed: 3 } },
    { name: '1 BALL', sub: 'DOUBLES EVERY BOUNCE', color: ['#f472b6', '#9d174d'], stat: 'balls', arena: { size: 400, r: 5, balls: 1, speed: 110, clone: 1, seed: 5 } }] });
