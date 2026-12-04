// Anchor offsets are fractions of the room footprint. The mesh and shader share the emitter.
const fixtures = {
  home:    [-.18, .10, 'ffd39e', .48, .32],
  church:  [0, .23, 'ffcd87', .64, .62],
  station: [.22, 0, 'd5e7db', .88, .21],
  shop:    [-.20, .04, 'dae4bf', .75, .24],
  bar:     [.12, .23, 'ffbd82', .55, .38],
  rectory: [.19, .12, 'edcb9c', .42, .32],
  hospital:[-.20, .04, 'bcdfd5', 1.65, .25],
  library: [-.19, .13, 'f2cd92', .78, .30],
  control: [.22, .08, 'bed7ea', 1.18, .22],
  mine:    [.15, -.14, 'ffbc78', .33, .28],
  cavern:  [-.20, .10, 'c9b5b2', .40, .40],
};

export function roomLight(room) {
  const [offsetX, offsetZ, tint, width, depth] = fixtures[room.kind];
  const rgb = tint.match(/../g).map(channel => parseInt(channel, 16) / 255);
  return {x: room.x + room.w * offsetX, y: room.ceiling - .36,
    z: room.z + room.d * offsetZ, width, depth, tint, rgb};
}
