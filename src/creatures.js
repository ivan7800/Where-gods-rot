import {veilSpecies,veilTactics,veilEncounters,veilVision,veilNoiseRadius,veilContact} from './veil-data.js';
// RC08: authored encounters, deterministic perception and bounded navigation.
import {blocked} from './world.js';
import {clearSegment,planLocalPath} from './engine/navigation.js';
import {damage} from './survival.js';
export const species=Object.freeze({
 ...veilSpecies,
 forgotten:{name:'Desrecordado',hp:75,radius:.30,vision:13,hearing:8,walk:.65,run:2.05,damage:16,reach:1.15,windup:.8,memory:5},
 rooted:{name:'Enraizado',hp:105,radius:.32,vision:7,hearing:17,walk:.48,run:2.8,damage:22,reach:1.4,windup:1.05,memory:8},
 listener:{name:'El Oyente',hp:90,radius:.30,vision:0,hearing:23,walk:.60,run:2.60,damage:19,reach:1.2,windup:1.1,memory:10},
 drowned:{name:'El Hundido',hp:115,radius:.34,vision:9,hearing:19,walk:.54,run:2.9,damage:24,reach:1.45,windup:1.2,memory:9},
 stitched:{name:'El Remendado',hp:65,radius:.42,vision:15,hearing:6,walk:.78,run:3.4,damage:14,reach:1.28,windup:.64,memory:4},
 weaver:{name:'La Hilandera',hp:80,radius:.44,vision:0,hearing:26,walk:.72,run:2.55,damage:17,reach:1.32,windup:.93,memory:13},
 charred:{name:'El Calcinado',hp:120,radius:.44,vision:12,hearing:10,walk:.55,run:1.7,damage:25,reach:1.4,windup:1.38,memory:6},
 bell:{name:'La Campana',hp:95,radius:.38,vision:16,hearing:5,walk:.44,run:1.85,damage:21,reach:1.3,windup:1.48,memory:7},
 flayed:{name:'El Desollado',hp:55,radius:.29,vision:13,hearing:12,walk:.9,run:3.75,damage:13,reach:1.2,windup:.57,memory:3},
 sacristan:{name:'Sacristán',hp:145,radius:.31,vision:17,hearing:11,walk:.88,run:2.35,damage:28,reach:1.35,windup:1.25,memory:12}
});
// RC28: timings and motion profiles shared by simulation and animation.
export const tactics=Object.freeze({
 ...veilTactics,
 forgotten:{recover:1.55,arc:1.0,scan:1.4,stride:4.2,search:.65,sweep:1.0,ambush:0},
 rooted:{recover:1.85,arc:.62,scan:.65,stride:3.2,search:.8,sweep:0,ambush:2.2},
 listener:{recover:1.15,arc:1.2,scan:2.4,stride:6.4,search:1.25,sweep:2.2,ambush:0},
 drowned:{recover:1.65,arc:.78,scan:.85,stride:5.2,search:.9,sweep:0,ambush:1.5},
 stitched:{recover:.92,arc:.74,scan:2.8,stride:8.6,search:1.15,sweep:1.3,ambush:.65},
 weaver:{recover:1.42,arc:.94,scan:2.9,stride:7.6,search:1.3,sweep:2.8,ambush:.4},
 charred:{recover:2.15,arc:.47,scan:.65,stride:3.5,search:.65,sweep:0,ambush:1.0},
 bell:{recover:1.94,arc:1.25,scan:1.05,stride:3.9,search:.75,sweep:1.1,ambush:1.3},
 flayed:{recover:.76,arc:.61,scan:3.1,stride:9.1,search:1.3,sweep:.8,ambush:0},
 sacristan:{recover:1.3,arc:.55,scan:1.1,stride:4.6,search:1,sweep:1.6,ambush:0}
});
export function attackPose(a){const t=species[a.type],p=tactics[a.type];if(a.mode==='attack'){const u=Math.max(0,Math.min(1,1-a.timer/t.windup));return u<.72?-.45*Math.sin(u/.72*Math.PI/2):-.45+1.45*((u-.72)/.28);}if(a.mode==='recover')return Math.max(0,Math.min(1,a.timer/p.recover))**2;return 0;}
export const encounters=[
 {id:'forgotten-road',type:'forgotten',route:[[0,45],[0,51],[1,58]],yaw:Math.PI},
 {id:'rooted-forest',type:'rooted',route:[[-30,34],[-36,39],[-43,47]],yaw:1.9},
 {id:'rooted-shrine',type:'rooted',route:[[-52,78],[-53,81],[-49,83]],yaw:Math.PI},
 {id:'forgotten-bar',type:'forgotten',route:[[23,64],[19,65],[18,62],[19,65]],yaw:Math.PI},
 {id:'sacristan-church',type:'sacristan',route:[[-10,76],[-10,78],[-10,76]],yaw:Math.PI},
 {id:'forgotten-roure',type:'forgotten',route:[[18,154],[22,155],[26,155]],yaw:Math.PI/2},
 {id:'rooted-freixe',type:'rooted',route:[[-12,169],[-20,172.6],[-25,174.7]],yaw:-Math.PI/2},
 {id:'lake-drowned',type:'drowned',route:[[45,78],[45,88],[45,94],[45,88]],yaw:0},
 {id:'hospital-listener',type:'listener',route:[[58,163],[60,172],[65,177],[60,172]],yaw:0},
 {id:'listener-ritual',type:'listener',route:[[-66,108],[-67,119],[-61,126],[-67,119]],yaw:0},
 {id:'repeater-listener',type:'listener',route:[[7,178],[13,180],[17,182],[13,180]],yaw:0},
 {id:'mine-listener',type:'listener',route:[[-57,17],[-57,24],[-57,30],[-57,24]],yaw:0,room:'mine'},
 {id:'stitched-cavern',type:'stitched',route:[[-52,36],[-50,39],[-48,36]],yaw:Math.PI},
 {id:'stitched-hospital',type:'stitched',route:[[44,152],[46,155],[48,152]],yaw:0},
 {id:'weaver-forest',type:'weaver',route:[[-51,106],[-49,109],[-53,109]],yaw:Math.PI},
 {id:'charred-mine',type:'charred',route:[[-47,17],[-45,20],[-49,20]],yaw:Math.PI},
 {id:'bell-monastery',type:'bell',route:[[-27,136],[-25,139],[-29,139]],yaw:Math.PI},
 {id:'flayed-repeater',type:'flayed',route:[[28,176],[30,179],[26,179]],yaw:Math.PI},
 {id:'monastery-sacristan',type:'sacristan',route:[[-15,122],[-20,123],[-26,123],[-29,127],[-26,123],[-20,123]],yaw:Math.PI},
 ...veilEncounters
];
export const creatureDefaults=()=>encounters.map(d=>({id:d.id,type:d.type,hp:species[d.type].hp,x:d.route[0][0],z:d.route[0][1],yaw:d.yaw,mode:'patrol',node:1,memory:0,target:null,timer:0,phase:0,speed:0,replan:0,path:[],navGoal:null,stuck:0,avoidSide:0}));
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z), angle=a=>Math.atan2(Math.sin(a),Math.cos(a));
export const lineOfSight=(a,b,doors)=>clearSegment([a.x,a.z],[b.x,b.z],(x,z)=>blocked(x,z,.035,doors));
export function perceive(a,s){const t=species[a.type],d=dist(a,s),bearing=Math.atan2(s.x-a.x,s.z-a.z),face=Math.cos(angle(bearing-a.yaw)),looking=Math.cos(angle(Math.atan2(a.x-s.x,a.z-s.z)-s.yaw))>.65;const visible=d<t.vision*(a.type==='stitched'?(s.torch?1:.32):a.type==='bell'?(s.realm===0?.34:1):a.type==='flayed'?(s.walkSpeed>3?1:.42):1)*veilVision(a.type,s,looking)*(s.crouched&&a.type!=='pilgrim'?(s.torch?.72:.42):1)&&(d<2.1||face>.24||a.type==='pilgrim')&&lineOfSight(a,s,s.doors);const noise=s.mounted?(Math.abs(s.speed||0)>.2?1:.18):s.walkSpeed>3?.95:s.walkSpeed>.3?(s.crouched?.10:.36):0;const heard=noise>0&&d<t.hearing*noise&&(lineOfSight(a,s,s.doors)||d<t.hearing*noise*.36);const watched=a.type==='forgotten'&&d<16&&Math.cos(angle(Math.atan2(a.x-s.x,a.z-s.z)-s.yaw))>.72&&lineOfSight(a,s,s.doors);return {visible,heard,watched};}
// RC42: bounded deterministic steering. No teleportation, damage or perception changes.
// A target can be legal for Daniel but too narrow for a larger creature.
export function reachableGoal(from,goal,solid){
 if(!solid(...goal))return goal;
 const bearing=Math.atan2(from[0]-goal[0],from[1]-goal[1]);
 for(const r of [.25,.5,.75,1,1.5,2])for(const offset of [0,Math.PI/4,-Math.PI/4,Math.PI/2,-Math.PI/2,Math.PI]){
  const a=bearing+offset,p=[goal[0]+Math.sin(a)*r,goal[1]+Math.cos(a)*r];
  if(!solid(...p))return p;
 }
 return null;
}
// Prefer the direct step; lateral avoidance preserves its side while blocked.
export function steerStep(from,goal,amount,allowed,side=0){
 const dx=goal[0]-from[0],dz=goal[1]-from[1],d=Math.hypot(dx,dz);
 if(d<.05||!(amount>0))return null;
 const bearing=Math.atan2(dx,dz),n=Math.min(d,amount),first=side||1;
 for(const offset of [0,first*.55,-first*.55,first*1.05,-first*1.05,first*1.57,-first*1.57,first*2.15,-first*2.15]){
  const p=[from[0]+Math.sin(bearing+offset)*n,from[1]+Math.cos(bearing+offset)*n];
  if(allowed(...p))return {p,side:offset?Math.sign(offset):0};
 }
 return null;
}
function move(a,goal,s,dt,speed){
 const t=species[a.type],solid=(x,z)=>blocked(x,z,t.radius,s.doors),from=[a.x,a.z];
 a.replan=Math.max(0,(a.replan||0)-dt);
 const dest=reachableGoal(from,goal,solid);
 const fail=()=>{a.speed=0;a.stuck=(a.stuck||0)+dt;if(a.stuck>=.8){a.path=[];a.navGoal=null;}return false;};
 if(!dest)return fail();
 const changed=!a.navGoal||Math.hypot(dest[0]-a.navGoal[0],dest[1]-a.navGoal[1])>1.2;
 if(changed)a.path=[];
 while(a.path.length&&Math.hypot(a.x-a.path[0][0],a.z-a.path[0][1])<.16)a.path.shift();
 let waypoint=dest;
 if(clearSegment(from,dest,solid)){a.path=[];a.navGoal=dest;}
 else{
  if(a.path.length&&!clearSegment(from,a.path[0],solid))a.path=[];
  if(!a.path.length&&a.replan===0){a.path=planLocalPath(from,dest,solid)||[];a.navGoal=dest;a.replan=1.2;}
  waypoint=a.path[0];if(!waypoint)return fail();
 }
 const playerGap=t.radius+(s.mounted?.52:.29),allowed=(x,z)=>!solid(x,z)&&Math.hypot(x-s.x,z-s.z)>=Math.min(dist(a,s),playerGap)-.0001&&!s.creatures.some(b=>b!==a&&b.hp>0&&Math.hypot(b.x-x,b.z-z)<Math.min(dist(a,b),t.radius+species[b.type].radius)-.00001);
 const step=steerStep(from,waypoint,speed*dt,allowed,a.avoidSide);
 if(!step)return fail();
 const [x,z]=step.p,n=Math.hypot(x-a.x,z-a.z),yaw=Math.atan2(x-a.x,z-a.z);
 a.yaw=angle(a.yaw+Math.max(-dt*5,Math.min(dt*5,angle(yaw-a.yaw))));
 a.x=x;a.z=z;a.speed=n/dt;a.phase=(a.phase+n*tactics[a.type].stride)%(Math.PI*2);
 a.avoidSide=step.side||a.avoidSide||0;
 // Persistent lateral motion should not keep a blocked patrol node alive forever.
 a.stuck=step.side?Math.max(0,(a.stuck||0)+dt*.5):0;
 return true;
}
export function tickCreatures(s,dt){if(!Number.isFinite(dt)||dt<=0||s.health<=0)return;dt=Math.min(.05,dt);for(const a of s.creatures){const t=species[a.type],d=dist(a,s),def=encounters.find(e=>e.id===a.id);a.speed=0;if(a.hp<=0){a.mode='dead';continue;}if(d>34&&a.mode==='patrol')continue;const p=perceive(a,s);a.timer=Math.max(0,a.timer-dt);if(a.mode==='stagger'&&a.timer>0)continue;if(a.mode==='attack'){if(a.timer===0){if(d<=t.reach&&Math.abs(angle(Math.atan2(s.x-a.x,s.z-a.z)-a.yaw))<=tactics[a.type].arc&&lineOfSight(a,s,s.doors)&&!p.watched){damage(s,t.damage);veilContact(a.type,s);}a.mode='recover';a.timer=tactics[a.type].recover;}continue;}if(a.mode==='recover'&&a.timer>0)continue;if(p.visible||p.heard){a.searching=false;a.target=[s.x,s.z];a.memory=t.memory;a.mode='chase';}else if(s.noise&&Math.hypot(a.x-s.noise.x,a.z-s.noise.z)<veilNoiseRadius(a.type,s.noise)&& (lineOfSight(a,s.noise,s.doors)||Math.hypot(a.x-s.noise.x,a.z-s.noise.z)<veilNoiseRadius(a.type,s.noise)*.40)){a.searching=false;a.target=[s.noise.x,s.noise.z];a.memory=t.memory;a.mode='search';}else if(a.memory>0){a.memory=Math.max(0,a.memory-dt);a.mode='search';}else{a.searching=false;a.target=null;a.mode='patrol';}if(p.watched){a.mode='stare';a.stuck=0;continue;}if(a.mode==='chase'&&d<=t.reach&&lineOfSight(a,s,s.doors)){a.mode='attack';a.timer=t.windup;a.yaw=Math.atan2(s.x-a.x,s.z-a.z);continue;}if(a.target){const p=tactics[a.type];if(a.mode==='search'&&Math.hypot(a.x-a.target[0],a.z-a.target[1])<.3)a.searching=true;if(a.mode==='search'&&a.searching){const turn=def.yaw+Math.floor((t.memory-a.memory)/2.5)*Math.PI/2,goal=[a.target[0]+Math.sin(turn)*p.sweep,a.target[1]+Math.cos(turn)*p.sweep],solid=(x,z)=>blocked(x,z,t.radius,s.doors);if(p.sweep&&clearSegment([a.x,a.z],goal,solid)&&Math.hypot(a.x-goal[0],a.z-goal[1])>.18)move(a,goal,s,dt,t.walk*p.search);else a.yaw=angle(a.yaw+dt*p.scan);}else move(a,a.target,s,dt,a.mode==='chase'?t.run:t.walk*p.search);}else{if(a.timer>0)continue;const goal=def.route[a.node];if(Math.hypot(a.x-goal[0],a.z-goal[1])<.35){a.node=(a.node+1)%def.route.length;a.timer=tactics[a.type].ambush;if(a.timer>0)continue;}move(a,def.route[a.node],s,dt,t.walk);if(a.stuck>=3){a.node=(a.node+1)%def.route.length;a.path=[];a.navGoal=null;a.stuck=0;a.avoidSide=0;}}}}
export const threat=s=>s.creatures.some(a=>a.hp>0&&dist(a,s)<12&&['chase','attack','stare','search'].includes(a.mode));

// Do not trap a restored player already overlapping an authored encounter.
export function creatureBodyBlocked(s,x,z,r=.29,oldX=s.x,oldZ=s.z){return s.creatures.some(a=>{if(a.hp<=0)return false;const gap=r+species[a.type].radius;return Math.hypot(x-a.x,z-a.z)<gap&&Math.hypot(x-a.x,z-a.z)<Math.hypot(oldX-a.x,oldZ-a.z)-.00001;});}
