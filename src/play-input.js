import {axis} from './interface.js';

// A pressed keyboard direction overrides the stick on that axis only.
export function movementIntent(keys, pad, settings) {
  const stick = index => axis(pad?.axes[index], settings.deadzone);
  const forward = keys.has('KeyW') || keys.has('ArrowUp');
  const backward = keys.has('KeyS') || keys.has('ArrowDown');
  const longitudinal = forward ? 1 : backward ? -1 : -stick(1);
  return {
    throttle: Math.max(longitudinal, 0),
    brake: Math.max(-longitudinal, 0),
    strafe: keys.has('KeyD') ? -1 : keys.has('KeyA') ? 1 : -stick(0),
    turn: keys.has('ArrowRight') ? -1 : keys.has('ArrowLeft') ? 1 : -stick(2),
    turnSensitivity: settings.turnSensitivity,
    sprint: keys.has('ShiftLeft') || keys.has('ShiftRight') || Boolean(pad?.buttons[4]?.pressed),
  };
}
