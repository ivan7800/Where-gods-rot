import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,interact,serialize,restore,SAVE_KEY} from '../src/game.js';
import {readPlayable,writePlayable} from '../src/save-guard.js';
import {toggleBike} from '../src/bike.js';
import {points,discoveries,blocked} from '../src/world.js';
import {rooms,toggleDoor} from '../src/interiors.js';
import {collect,pickups} from '../src/survival.js';
import {anchors,bands,activate,calibrate,tickRadio,terminal} from '../src/radio.js';
import {advanceCampaign,campaign} from '../src/campaign.js';
import {ritualOrder} from '../src/forest.js';
import {lakeOrder} from '../src/lake.js';
import {monasteryOrder} from '../src/monastery.js';
import {repeaterOrder} from '../src/repeater.js';
import {mineOrder} from '../src/mine.js';
import {cavernOrder} from '../src/cavern.js';
import {chooseEnding} from '../src/ending.js';
import {guardians,guardianSites} from '../src/guardian-data.js';
import {equip,attack} from '../src/combat.js';
function memoryStorage(){const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)};}
test('invalid or dead snapshots never overwrite a playable save or refuge',()=>{const store=memoryStorage(),s=newGame();for(const key of [SAVE_KEY,SAVE_KEY+'.refuge']){assert.ok(writePlayable(store,key,s));const before=store.getItem(key);for(const patch of [{health:0},{x:999},{inventory:{tool:1,battery:99}},{found:['not-a-clue']}]){assert.equal(writePlayable(store,key,{...s,...patch}),false);assert.equal(store.getItem(key),before);}assert.deepEqual(readPlayable(store,key),s);}const dead=newGame();dead.health=0;store.setItem('dead',serialize(dead));assert.equal(readPlayable(store,'dead'),null);assert.equal(readPlayable({getItem(){throw Error('denied');}},SAVE_KEY),null);assert.equal(writePlayable({setItem(){throw Error('quota');}},SAVE_KEY,s),false);});
test('bike transition can be saved immediately after exiting an alternate reality',()=>{const s=newGame();Object.assign(s,{x:s.bike.x,z:s.bike.z,realm:1,echoes:['memory'],charge:0});toggleBike(s);assert.ok(s.mounted);assert.equal(s.realm,0);assert.ok(restore(serialize(s)));toggleBike(s);assert.equal(s.torch,false);assert.ok(restore(serialize(s)));s.health=0;assert.match(toggleBike(s),/No puedes/);assert.equal(s.mounted,false);});
// State-level integration, not a physical playthrough. Move to each interaction coordinate,
// use the public gameplay APIs, and round-trip the real save after every step.
test('complete campaign from a new game with real interactions and save round-trips at every stage',()=>{
 let s=newGame(),count=0;const store=memoryStorage();
 function persist(){advanceCampaign(s);assert.ok(writePlayable(store,SAVE_KEY,s),`invalid save after ${s.found.at(-1)} at ${s.x},${s.z}`);s=readPlayable(store,SAVE_KEY);count++;}
 function place(p){if(p.room&&!s.doors.includes(p.room)){const r=rooms.find(r=>r.id===p.room);Object.assign(s,{x:r.x,z:r.door.z-1});assert.match(toggleDoor(s),/abierta/);persist();}Object.assign(s,{x:p.x,z:p.z});assert.ok(!blocked(s.x,s.z,.29,s.doors),`blocked ${p.id}`);}
 function visit(id){const p=[...points,...discoveries].find(p=>p.id===id);assert.ok(p,id);place(p);assert.equal(interact(s)?.id,id,`interaction ${id}`);persist();}
 function echo(id,leave=true){const a=anchors.find(a=>a.id===id);place(a);while(s.exposure>=70)tickRadio(s,.05);s.band=bands.indexOf(a.band);activate(s);assert.equal(s.realm,a.realm,id);assert.ok(s.echoes.includes(id));persist();if(leave)back();}
 function back(){activate(s);assert.equal(s.realm,0);persist();}
 function cleared(n){assert.equal(s.campaignCleared,n,`chapter ${n}, next ${campaign(s).id}`);}
 place(pickups.find(p=>p.id==='road-bar'));assert.match(collect(s),/Recogido/);assert.match(equip(s,'bar'),/equipada/);persist();
 for(const id of ['sign','notice','phone','inside-house-a','forest'])visit(id);echo('memory');visit('inside-rectory');place(pickups.find(p=>p.id==='rectory-key'));assert.match(collect(s),/Recogido/);persist();place(terminal);assert.match(calibrate(s,317),/calibrado/);persist();visit('church');visit('inside-church');echo('flesh');cleared(1);
 for(const id of ['farm-post','inside-masia-roure','farm-well','inside-masia-freixe'])visit(id);echo('absent');cleared(2);
 visit('forest-tablet');for(const id of ritualOrder)visit(id);visit('forest-altar');echo('forest-voice');cleared(3);
 for(const id of ['hospital-board','inside-hospital-a','inside-hospital-b'])visit(id);echo('hospital-echo');cleared(4);
 visit('lake-board');for(const id of lakeOrder)visit(id);visit('lake-bell');echo('lake-echo');cleared(5);
 visit('monastery-board');visit('inside-monastery-library');for(const id of monasteryOrder)visit(id);echo('monastery-echo');cleared(6);
 visit('repeater-board');for(const id of repeaterOrder)visit(id);echo('repeater-echo');cleared(7);
 visit('memory-plaque');echo('identity-echo',false);visit('memory-child');visit('memory-name');back();cleared(8);
 visit('mine-board');for(const id of mineOrder)visit(id);echo('mine-echo');cleared(9);
 visit('cavern-board');for(const id of cavernOrder)visit(id);echo('cavern-echo');cleared(10);
 const base=serialize(s),results=new Set();
 for(const d of guardians){const p=guardianSites.filter(p=>p.guardian===d.id);visit(p[0].id);visit(p[1].id);visit(p[2].id);assert.equal(s.guardians[d.id].outcome,'remembered');cleared(10);}
 s=restore(base);
 for(const d of guardians){visit(`guardian-${d.id}-start`);Object.assign(s,{x:d.x,z:d.z-d.radius-.4,yaw:0});for(let i=0;i<9&&!s.guardians[d.id].outcome;i++){const hp=s.guardians[d.id].hp;attack(s);assert.ok(s.guardians[d.id].hp<hp,d.id);persist();}assert.equal(s.guardians[d.id].outcome,'destroyed');cleared(10);}

 const resolvedBase=serialize(s);
 function fight(key,x,z){Object.assign(s,{x,z,yaw:0});for(let i=0;i<8&&!s[key].outcome;i++){const hp=s[key].hp;attack(s);assert.ok(s[key].hp<hp,`attack ${key}`);persist();}assert.equal(s[key].hp,0);}
 for(const [mother,witness,choice,expected] of [[false,false,'leave','release'],[false,true,'leave','silence'],[true,false,'carry','debt'],[true,true,'carry','ruin']]){
  s=restore(resolvedBase);visit('mother-board');visit('mother-start');if(mother)fight('mother',-62,154.6);else{visit('mother-east');visit('mother-west');}cleared(11);
  visit('primordial-board');visit('witness-start');if(witness)fight('witness',-61,180.6);else{visit('witness-west');visit('witness-east');}visit('primordial-truth');cleared(12);
  visit('last-plaque');echo('last-echo',false);visit('last-roots');visit('last-name');back();cleared(13);
  visit('final-road');assert.ok(chooseEnding(s,choice));persist();cleared(14);assert.equal(s.ending.id,expected);assert.ok(campaign(s).finished);results.add(s.ending.id);
 }
 assert.equal(results.size,4);assert.ok(count>150,count);console.log(`campaign: ${count} valid save round-trips, ${results.size} endings`);
});
