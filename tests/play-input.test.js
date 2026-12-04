import test from 'node:test';
import assert from 'node:assert/strict';
import {movementIntent} from '../src/play-input.js';
import {chapterTransitions} from '../src/chapter-transitions.js';

test('keyboard override preserves independent pad axes and deadzone', () => {
  const pad = {axes:[.1,-.8,.7], buttons:[]};
  const move = movementIntent(new Set(['KeyS']), pad, {deadzone:.19,turnSensitivity:1});
  assert.equal(move.brake,1);
  assert.equal(move.throttle,0);
  assert.equal(Math.abs(move.strafe),0);
  assert.equal(move.turn,-.7);
});

test('resuming a late chapter only presents subsequent transitions once', () => {
  const advance = chapterTransitions({number:13,finished:false});
  assert.equal(advance({number:13,finished:false}),null);
  assert.match(advance({number:14,finished:false}).note.label,/XIII/);
  assert.deepEqual(advance({number:14,finished:true}),{ending:true});
  assert.equal(advance({number:14,finished:true}),null);
});
