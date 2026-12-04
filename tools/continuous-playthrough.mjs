// Campaign traversal through the public movement and interaction APIs.
// Every change of position comes from game.step; no fixture coordinates are assigned.
import assert from 'node:assert/strict';
import {newGame,step,interact,serialize,restore} from '../src/game.js';
import {points,discoveries,blocked,bounds} from '../src/world.js';
import {rooms,toggleDoor} from '../src/interiors.js';
import {pickups,collect,nearPickup,useItem} from '../src/survival.js';
import {bands,anchors,activate,calibrate,terminal} from '../src/radio.js';
import {equip,attack} from '../src/combat.js';
import {chooseEnding} from '../src/ending.js';
import {campaign} from '../src/campaign.js';
import {ritualOrder} from '../src/forest.js';
import {lakeOrder} from '../src/lake.js';
import {monasteryOrder} from '../src/monastery.js';
import {repeaterOrder} from '../src/repeater.js';
import {mineOrder} from '../src/mine.js';
import {cavernOrder} from '../src/cavern.js';
import {witnessActive} from '../src/primordial.js';
import {clearSegment,planLocalPath} from '../src/engine/navigation.js';

let state=newGame(),ticks=0,metres=0,chapters=0;
const dt=.05, radius=.35, grid=.75;
const free=(x,z)=>!blocked(x,z,radius,state.doors)&&!(witnessActive(state)&&Math.hypot(x+61,z-182)<1.4);
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const angle=a=>Math.atan2(Math.sin(a),Math.cos(a));
function path(start,goal){
 if(!free(...goal))throw Error(`Goal blocked: ${goal}`);
 if(dist(start,goal)<32){const local=planLocalPath(start,goal,(x,z)=>!free(x,z));if(local)return local;}
 const minX=bounds.minX,minZ=bounds.minZ,nx=Math.floor((bounds.maxX-minX)/grid)+1,nz=Math.floor((bounds.maxZ-minZ)/grid)+1;
 const coords=k=>[minX+(k%nx)*grid,minZ+Math.floor(k/nx)*grid],index=(x,z)=>z*nx+x;
 const from=p=>[Math.round((p[0]-minX)/grid),Math.round((p[1]-minZ)/grid)];
 const [sx,sz]=from(start),open=[],cost=new Map(),parent=new Map(),closed=new Set();
 for(let dz=-2;dz<=2;dz++)for(let dx=-2;dx<=2;dx++){
  const x=sx+dx,z=sz+dz,k=index(x,z),p=coords(k);
  if(x<0||x>=nx||z<0||z>=nz||!clearSegment(start,p,(a,b)=>!free(a,b)))continue;
  const g=dist(start,p);cost.set(k,g);parent.set(k,null);open.push({k,g,f:g+dist(p,goal)});
 }
 let expanded=0;
 while(open.length&&expanded<30000){
  open.sort((a,b)=>b.f-a.f);const n=open.pop();if(closed.has(n.k)||n.g!==cost.get(n.k))continue;
  closed.add(n.k);expanded++;const p=coords(n.k);
  if(dist(p,goal)<1.5&&clearSegment(p,goal,(x,z)=>!free(x,z))){
   const route=[goal];for(let k=n.k;k!==null;k=parent.get(k))route.push(coords(k));route.reverse();
   const result=[];let at=start;
   for(let i=0;i<route.length;){let j=Math.min(route.length-1,i+25);while(j>i&&!clearSegment(at,route[j],(x,z)=>!free(x,z)))j--;result.push(route[j]);at=route[j];i=j+1;}
   return result;
  }
  const x=n.k%nx,z=Math.floor(n.k/nx);
  for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
   const xx=x+dx,zz=z+dz;if(xx<0||xx>=nx||zz<0||zz>=nz)continue;
   const k=index(xx,zz),q=coords(k),g=n.g+Math.hypot(dx,dz)*grid;
   if(closed.has(k)||g>=(cost.get(k)??Infinity)||!clearSegment(p,q,(a,b)=>!free(a,b)))continue;
   cost.set(k,g);parent.set(k,n.k);open.push({k,g,f:g+dist(q,goal)});
  }
 }
 throw Error(`No path ${start} -> ${goal} (expanded ${expanded}, doors ${state.doors.join(',')})`);
}
function walk(target,label='target'){
 const goal=[target.x,target.z];let route=path([state.x,state.z],goal),replans=0;
 while(dist([state.x,state.z],goal)>.38){
  if(!route.length){if(++replans>5)throw Error(`Stuck near ${label} at ${state.x.toFixed(2)},${state.z.toFixed(2)}`);route=path([state.x,state.z],goal);}
  const waypoint=route[0];if(dist([state.x,state.z],waypoint)<.29){route.shift();continue;}
  const hostile=state.creatures.filter(a=>a.hp>0&&Math.hypot(a.x-state.x,a.z-state.z)<1.50).sort((a,b)=>Math.hypot(a.x-state.x,a.z-state.z)-Math.hypot(b.x-state.x,b.z-state.z))[0];
  if(hostile){
   const face=Math.atan2(hostile.x-state.x,hostile.z-state.z),delta=angle(face-state.yaw);
   step(state,{turn:Math.max(-1,Math.min(1,delta/(2*dt)))},dt);ticks++;
   if(Math.abs(delta)<.13&&state.cooldown===0)attack(state);
   if(state.health<60&&state.inventory.medkit)useItem(state,'medkit');
   if(state.health<=0)throw Error(`Died fighting ${hostile.id} at ${state.x.toFixed(2)},${state.z.toFixed(2)}`);
   continue;
  }
  if(state.health<60&&state.inventory.medkit)useItem(state,'medkit');
  const heading=Math.atan2(waypoint[0]-state.x,waypoint[1]-state.z),turn=angle(heading-state.yaw),before=[state.x,state.z];
  step(state,{turn:Math.max(-1,Math.min(1,turn/(2*dt))),throttle:Math.abs(turn)<.12?1:0,sprint:Math.abs(turn)<.12},dt);
  ticks++;metres+=dist(before,[state.x,state.z]);
  if(state.health<=0){const near=state.creatures.filter(a=>a.hp>0&&Math.hypot(a.x-state.x,a.z-state.z)<12).map(a=>({id:a.id,mode:a.mode,hp:a.hp,x:a.x,z:a.z}));throw Error(`Died traveling to ${label} at tick ${ticks}, ${state.x.toFixed(2)},${state.z.toFixed(2)} waypoint ${waypoint} near ${JSON.stringify(near)}`);}
  if(ticks>100000)throw Error(`Time limit at ${label}`);
  if(dist(before,[state.x,state.z])<.001&&ticks%80===0){route=path([state.x,state.z],goal);replans++;}
 }
}
function persist(label){const saved=restore(serialize(state));assert.ok(saved,`invalid save at ${label}`);state=saved;}
function approach(p){if(p.room&&!state.doors.includes(p.room)){
 const r=rooms.find(r=>r.id===p.room);assert.ok(r,`room ${p.room}`);
 walk({x:r.x,z:r.door.z-1},`door ${r.id}`);
 assert.match(toggleDoor(state),/abierta/,`door ${r.id}`);
 }
 walk(p,p.id??'anchor');
}
function visit(id){const p=[...points,...discoveries].find(p=>p.id===id);assert.ok(p,`missing ${id}`);approach(p);const seal=id==='witness-west'?1:id==='witness-east'?2:null;let response=interact(state);for(let n=0;seal&&state.witness.seals<seal&&n<180;n++){if(state.health<60&&state.inventory.medkit)useItem(state,'medkit');step(state,{},dt);ticks++;if(state.health<=0)throw Error(`Died waiting for ${id}`);response=interact(state);}assert.equal(response?.id,id,`interaction ${id} at ${state.x},${state.z}`);if(seal)assert.equal(state.witness.seals,seal,`seal ${id}: ${response?.text}`);persist(id);console.log(`CH${campaign(state).number} ${id} ${Math.round(metres)}m ${Math.round(ticks*dt)}s HP${state.health.toFixed(0)}`);}
function supply(id){const p=pickups.find(p=>p.id===id);assert.ok(p,id);if(state.inventory.medkit>=2&&state.health===100)return;if(state.inventory.medkit>=2||state.health<60&&state.inventory.medkit)useItem(state,'medkit');approach(p);assert.equal(nearPickup(state)?.id,id,`supply ${id}`);assert.match(collect(state),/Recogido/,id);persist(id);console.log(`SUPPLY ${id} HP${state.health.toFixed(0)} medkits ${state.inventory.medkit??0}`);}
function echo(id,leave=true){const a=anchors.find(a=>a.id===id);approach(a);state.band=bands.indexOf(a.band);assert.match(activate(state),new RegExp(a.text.slice(0,6)));assert.equal(state.realm,a.realm);persist(id);if(leave)back();}
function back(){assert.match(activate(state),/Vigilia/);persist('return');}
function chapter(n){assert.equal(state.campaignCleared,n,`chapter ${n}, next ${campaign(state).id}`);chapters=n;console.log(`Completed chapter ${n}, ${Math.round(metres)}m / ${Math.round(ticks*dt)}s / HP ${state.health.toFixed(0)}`);}
approach(pickups.find(p=>p.id==='road-bar'));assert.ok(nearPickup(state));assert.match(collect(state),/Recogido/);assert.match(equip(state,'bar'),/equipada/);persist('bar');
for(const id of ['sign','notice','phone','inside-house-a','forest'])visit(id);
echo('memory');visit('inside-rectory');approach(pickups.find(p=>p.id==='rectory-key'));assert.match(collect(state),/Recogido/);approach(terminal);assert.match(calibrate(state,317),/calibrado/);persist('relay');visit('church');visit('inside-church');supply('church-medkit');echo('flesh');chapter(1);
for(const id of ['farm-post','inside-masia-roure','farm-well','inside-masia-freixe'])visit(id);supply('freixe-medkit');echo('absent');chapter(2);
visit('forest-tablet');for(const id of ritualOrder)visit(id);visit('forest-altar');echo('forest-voice');chapter(3);
for(const id of ['hospital-board','inside-hospital-a'])visit(id);supply('hospital-medkit');visit('inside-hospital-b');echo('hospital-echo');chapter(4);
supply('lake-medkit');visit('lake-board');for(const id of lakeOrder)visit(id);visit('lake-bell');echo('lake-echo');chapter(5);
visit('monastery-board');visit('inside-monastery-library');for(const id of monasteryOrder)visit(id);echo('monastery-echo');chapter(6);
visit('repeater-board');for(const id of repeaterOrder)visit(id);echo('repeater-echo');chapter(7);
visit('memory-plaque');echo('identity-echo',false);visit('memory-child');visit('memory-name');back();chapter(8);
visit('mine-board');supply('mine-medkit');for(const id of mineOrder)visit(id);echo('mine-echo');chapter(9);
visit('cavern-board');for(const id of cavernOrder)visit(id);echo('cavern-echo');chapter(10);
supply('rc30-mother-medkit');visit('mother-board');visit('mother-start');visit('mother-east');visit('mother-west');chapter(11);
supply('rc30-witness-medkit');visit('primordial-board');visit('witness-start');visit('witness-west');visit('witness-east');visit('primordial-truth');chapter(12);
visit('last-plaque');echo('last-echo',false);visit('last-roots');visit('last-name');back();chapter(13);
visit('final-road');assert.ok(chooseEnding(state,'leave'));persist('ending');chapter(14);
console.log(`FINISHED ${state.ending.id}, ${Math.round(metres)} metres, ${Math.round(ticks*dt)} seconds simulation, ${ticks} ticks, HP ${state.health}`);
console.log('Final inventory', JSON.stringify(state.inventory), 'deaths 0 (a death aborts this run)');
