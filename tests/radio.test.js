import test from 'node:test';import assert from 'node:assert/strict';
import {newGame,serialize,restore,step} from '../src/game.js';
import {bands,tune,activate,calibrate,tickRadio,signal,anchors,terminal} from '../src/radio.js';
import {blocked} from '../src/world.js';
function memory(){return Object.assign(newGame(),{x:-39,z:41,band:1,found:['forest']});}
function flesh(){return Object.assign(newGame(),{x:-10,z:90.35,band:3,found:['inside-church'],doors:['church']});}
test('receiver wraps five frequencies and ignores invalid input',()=>{let s=newGame();tune(s,-1);assert.equal(s.band,bands.length-1);tune(s,1);tune(s,5);assert.equal(s.band,0);});
test('memory requires location, clue and correct frequency',()=>{let s=memory();assert.ok(signal(s));for(const p of [{band:0},{found:[]},{x:0}]){let a={...s,...p};activate(a);assert.equal(a.realm,0);}activate(s);assert.equal(s.realm,1);assert.deepEqual(s.echoes,['memory']);assert.equal(s.noise.radius,14);activate(s);assert.equal(s.realm,0);});
test('relay requires location, tools, evidence and correct answer',()=>{let s=Object.assign(newGame(),terminal,{doors:['rectory']});calibrate(s,317);assert.equal(s.relay,false);s.inventory.key=1;s.found=['notice','inside-rectory'];calibrate(s,217);assert.equal(s.relay,false);calibrate(s,317);assert.equal(s.relay,true);assert.equal(s.inventory.key,1);});
test('flesh locked until relay calibrated',()=>{let s=flesh();activate(s);assert.equal(s.realm,0);s.relay=true;activate(s);assert.equal(s.realm,2);assert.deepEqual(s.echoes,['flesh']);});
test('exposure forces return, cooldown prevents immediate reentry',()=>{let s=memory();activate(s);s.exposure=99.99;tickRadio(s,.05);assert.equal(s.realm,0);activate(s);assert.equal(s.realm,0);for(let i=0;i<200;i++)tickRadio(s,.05);assert.ok(s.exposure<75);activate(s);assert.equal(s.realm,1);});
test('radio save roundtrip and RC09 migration',()=>{let s=memory();activate(s);let r=restore(serialize(s));assert.equal(r.realm,1);assert.deepEqual(r.echoes,['memory']);let v=JSON.parse(serialize(newGame()));v.worldRevision=8;delete v.radio;assert.deepEqual(restore(JSON.stringify(v)),newGame());});
test('invalid radio saves rejected',()=>{let v=JSON.parse(serialize(newGame()));for(const patch of [{band:5},{exposure:-1},{realm:2},{echoes:['bad']},{echoes:['memory','memory']}])assert.equal(restore(JSON.stringify({...v,radio:{...v.radio,...patch}})),null);});
test('radio anchors stand on traversable geometry',()=>{for(const a of [...anchors,terminal])assert.equal(blocked(a.x,a.z,.29,['church','rectory']),false,a.id);});
test('simulation updates exposure only during play',()=>{let s=memory();activate(s);let e=s.exposure;step(s,{},.05);assert.ok(s.exposure>e);});
