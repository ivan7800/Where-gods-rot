import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,serialize,restore} from '../src/game.js';
import {encounters,species,perceive,tickCreatures} from '../src/creatures.js';
import {attack} from '../src/combat.js';
import {blocked,points,discoveries} from '../src/world.js';
import {safeSites,pickups} from '../src/survival.js';
import {clearSegment} from '../src/engine/navigation.js';
import {audioEvents,snapshot} from '../src/audio.js';
import {cues} from '../src/soundscape.js';
const types=['weaver','charred','bell','flayed'];
function setup(type,d=8){const s=newGame(),a=s.creatures.find(v=>v.type===type);Object.assign(a,{x:0,z:30,yaw:0});s.creatures=[a];Object.assign(s,{x:0,z:30+d,yaw:Math.PI,torch:true,walkSpeed:0,realm:0});return {s,a};}
test('Hilandera is blind, hears running and searches the noise location without sight',()=>{const {s,a}=setup('weaver');assert.equal(perceive(a,s).visible,false);assert.equal(perceive(a,s).heard,false);s.walkSpeed=4;assert.ok(perceive(a,s).heard);tickCreatures(s,.05);assert.equal(a.mode,'chase');s.walkSpeed=0;tickCreatures(s,.05);assert.equal(a.mode,'search');assert.deepEqual(a.target,[0,38]);});
test('Calcinado armor blocks 60% of frontal damage, not rear or recovery damage, and lethal armor hit resolves death',()=>{const {s,a}=setup('charred',1);s.weapon='bar';s.inventory.bar=1;assert.match(attack(s),/blindaje/);assert.equal(a.hp,109);assert.equal(a.mode,'patrol');s.cooldown=0;a.mode='recover';attack(s);assert.equal(a.hp,83);s.cooldown=0;a.mode='patrol';s.z=29;s.yaw=0;attack(s);assert.equal(a.hp,57);s.cooldown=0;a.mode='patrol';s.z=31;s.yaw=Math.PI;a.hp=8;assert.match(attack(s),/caído/);assert.equal(a.hp,0);assert.equal(a.mode,'dead');});
test('Campana senses the alternate realms and Desollado notices fast motion',()=>{const {s,a}=setup('bell');assert.equal(perceive(a,s).visible,false);s.realm=1;assert.ok(perceive(a,s).visible);s.realm=2;assert.ok(perceive(a,s).visible);const f=setup('flayed');assert.equal(perceive(f.a,f.s).visible,false);f.s.walkSpeed=4;assert.ok(perceive(f.a,f.s).visible);});
test('four fixed routes remain clear of clues, supplies, refuges and existing patrol nodes',()=>{const defs=encounters.filter(d=>types.includes(d.type));assert.equal(defs.length,4);for(const d of defs)for(let i=0;i<d.route.length;i++){const p=d.route[i],q=d.route[(i+1)%d.route.length];assert.ok(clearSegment(p,q,(x,z)=>blocked(x,z,species[d.type].radius)),d.id);assert.ok([...points,...discoveries,...pickups].every(v=>Math.hypot(v.x-p[0],v.z-p[1])>4),d.id+' clue');assert.ok(safeSites.every(v=>Math.hypot(v.x-p[0],v.z-p[1])>8),d.id+' refuge');assert.ok(encounters.filter(v=>v.id!==d.id).every(v=>v.route.every(r=>Math.hypot(r[0]-p[0],r[1]-p[1])>7)),d.id+' patrol');}});
test('four new attack cues are distinct and triggered only when entering attack',()=>{const sig=new Set();for(const type of types){const {s,a}=setup(type);sig.add(cues[type].join(','));const prev=snapshot(s);a.mode='attack';assert.equal(audioEvents(prev,s,'play').at(-1).kind,type);assert.deepEqual(audioEvents(snapshot(s),s,'play'),[]);}assert.equal(sig.size,4);});
test('older saves without new encounters restore and new wounds persist',()=>{const s=newGame();s.creatures=s.creatures.filter(a=>!types.includes(a.type));const r=restore(serialize(s));assert.ok(r);assert.equal(r.creatures.length,25);for(const type of types){const a=r.creatures.find(v=>v.type===type);a.hp=13;}const t=restore(serialize(r));assert.ok(t);for(const type of types)assert.equal(t.creatures.find(v=>v.type===type).hp,13);});
