import {witnessDetail,bossAtmosphere} from './creature-detail.js';
import {height,blocked} from './world.js';
import {damage} from './survival.js';
import {witnessCenter as center,primordialProps,primordialSites} from './primordial-data.js';
export const witnessDefaults=()=>({started:false,hp:156,seals:0,outcome:null,mode:'idle',timer:0,pulse:'inner'});
export const witnessActive=s=>s.witness?.started&&!s.witness.outcome&&s.campaignCleared>=11;
export const witnessNear=s=>Math.hypot(s.x-center.x,s.z-center.z)<10;
export const witnessPhase=s=>s.witness.hp<=78?2:1;
export const witnessBodyBlocked=(s,x,z)=>witnessActive(s)&&Math.hypot(x-center.x,z-center.z)<1.1&&Math.hypot(x-center.x,z-center.z)<Math.hypot(s.x-center.x,s.z-center.z);
export function witnessInteract(s,p){
 if(!primordialSites.some(q=>q.id===p.id)||p.id==='primordial-board')return p;
 const b=s.witness;
 if(s.campaignCleared<11||!s.found.includes('primordial-board'))return {...p,text:'Completa el capítulo de la Madre y lee la inscripción.'};
 if(p.id==='primordial-truth'){if(!b.outcome)return {...p,text:'La memoria permanece sellada.'};if(!s.found.includes(p.id))s.found.push(p.id);return p;}
 if(b.outcome)return {...p,text:'El Testigo permanece en silencio.'};
 if(p.id==='witness-start'){if(!b.started){b.started=true;b.mode='rest';b.timer=3;}return p;}
 if(!b.started)return {...p,text:'Activa primero el umbral.'};
 const i=p.id==='witness-west'?0:1;
 if(i<b.seals)return p;
 if(i!==b.seals)return {...p,text:'La piedra oeste debe hablar primero.'};
 if(b.mode!=='rest')return {...p,text:'Espera a que el anillo se apague.'};
 b.seals++;
 if(b.seals===2){b.outcome='released';b.mode='dead';b.timer=0;return {...p,text:'El Testigo libera la primera memoria.'};}
 return p;
}
export function tickWitness(s,dt){if(!witnessActive(s)||!witnessNear(s)||s.health<=0||!Number.isFinite(dt)||dt<=0)return;const b=s.witness;b.timer=Math.max(0,b.timer-Math.min(.05,dt));if(b.timer>0)return;const phase=witnessPhase(s),d=Math.hypot(s.x-center.x,s.z-center.z);if(b.mode==='warn'){if(b.pulse==='inner'?d<3.8:d>=3.8&&d<8.5)damage(s,phase===2?30:19);b.mode='rest';b.timer=phase===2?2.1:3.2;b.pulse=b.pulse==='inner'?'outer':'inner';}else{b.mode='warn';b.timer=phase===2?1.15:1.75;}}
export function witnessTarget(s,w){if(!witnessActive(s)||!witnessNear(s))return null;const p=center,d=Math.hypot(s.x-p.x,s.z-p.z),dot=Math.cos(Math.atan2(p.x-s.x,p.z-s.z)-s.yaw);if(d>w.range+.7||dot<w.cone||d<.4)return null;for(let t=.15;t<1;t+=.15)if(blocked(s.x+(p.x-s.x)*t,s.z+(p.z-s.z)*t,.05,s.doors))return null;return d;}
export function hitWitness(s,n){const b=s.witness;if(!witnessActive(s))return 'El iris no responde.';if(b.mode!=='rest')return 'El iris está cerrado. Espera al silencio.';b.hp=Math.max(0,b.hp-n);if(!b.hp){b.outcome='broken';b.mode='dead';b.timer=0;return 'El iris se rompe. La primera memoria queda expuesta.';}return 'El iris se agrieta.';}
export function readWitness(v,s,cleared){if(!v||typeof v.started!=='boolean'||!Number.isInteger(v.hp)||v.hp<0||v.hp>156||![0,1,2].includes(v.seals)||![null,'released','broken'].includes(v.outcome)||!['inner','outer'].includes(v.pulse))return false;if(!v.started&&(v.hp!==156||v.seals||v.outcome)||v.started&&(cleared<11||!s.found.includes('primordial-board')||!s.found.includes('witness-start'))||v.seals>0&&!s.found.includes('witness-west')||v.seals===2&&!s.found.includes('witness-east')||(v.seals===2)!==(v.outcome==='released')||(v.hp===0)!==(v.outcome==='broken')||s.found.includes('primordial-truth')&&!v.outcome)return false;s.witness={...witnessDefaults(),started:v.started,hp:v.hp,seals:v.seals,outcome:v.outcome,pulse:v.pulse,mode:v.outcome?'dead':v.started?'rest':'idle',timer:v.started&&!v.outcome?3:0};return true;}
export const writeWitness=s=>({started:s.witness.started,hp:s.witness.hp,seals:s.witness.seals,outcome:s.witness.outcome,pulse:s.witness.pulse});
function ring(m,x,z,y,r1,r2,c,n=36){for(let i=0;i<n;i++){const a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n,p=(t,r)=>[x+Math.cos(t)*r,y,z+Math.sin(t)*r];if(r1===0)m.tri(p(a,0),p(b,r2),p(a,r2),c);else m.quad(p(a,r1),p(b,r1),p(b,r2),p(a,r2),c);}}
export function dressPrimordial(m,c){const {x,z}=center,y=height(x,z);ring(m,x,z,y+.015,0,9,c('373633',56));ring(m,x,z,y+.035,3.7,3.85,c('9a7860',56));ring(m,x,z,y+.035,8.35,8.5,c('79644d',56));for(const p of primordialProps){const h=height(p.x,p.z);m.box(p.x,h,p.z,p.w,.3,p.d,c('655d50',56));m.tube([p.x,h+.3,p.z],[p.x+.12,h+p.h,p.z-.14],.45,.31,c('514c43',56),6);m.tube([p.x+.12,h+p.h,p.z-.14],[p.x-.15,h+p.h+.75,p.z],.31,.04,c('6f6457',56),6);for(let k=1;k<4;k++)m.box(p.x,h+k*.55,p.z-.43,.55,.045,.02,c('a58d66',56));}for(const p of primordialSites.filter(p=>p.id!=='witness-start')){const h=height(p.x,p.z);m.tube([p.x,h+.03,p.z],[p.x,h+.15,p.z],.34,.26,c('96856e',56),7);}}
export function dressWitness(m,s,c){if(!s.witness?.started||Math.hypot(s.x-center.x,s.z-center.z)>50)return;const first=m.a.length,b=s.witness,{x,z}=center,y=height(x,z),h=b.outcome?.32:1,skin=c('746b60',56),dark=c('342d32',53),core=c(b.mode==='rest'?'e0a36f':'744939',b.mode==='rest'?9:53);m.tube([x,y+.15,z],[x,y+2.25*h,z],.12,.66,dark,10);m.tube([x,y+2.25*h,z],[x,y+3.45*h,z],.66,.08,skin,10);for(let i=0;i<8;i++){const a=i*Math.PI/4,dx=Math.cos(a),dz=Math.sin(a),tip=[x+dx*2.35,y+(3.5+(i%2)*.7)*h,z+dz*2.35];m.tube([x+dx*.45,y+2.1*h,z+dz*.45],[x+dx*1.35,y+2.7*h,z+dz*1.35],.22,.14,skin,5);m.tube([x+dx*1.35,y+2.7*h,z+dz*1.35],tip,.14,.015,dark,5);m.tri([x+dx*.45,y+1.6*h,z+dz*.45],tip,[x+dx*1.45,y+1.9*h,z+dz*1.45],skin);}for(let i=0;i<12;i++){const a=i*Math.PI/6,k=(i+1)*Math.PI/6,p=(t,r)=>[x+Math.cos(t)*r,y+2.15*h+Math.sin(t)*r,z-.55];m.quad(p(a,.59),p(k,.59),p(k,.31),p(a,.31),core);m.tri(p(a,.28),p(k,.28),[x,y+2.15*h,z-.6],dark);}witnessDetail(m,x,y,z,h,c);if(!b.outcome){const u=b.mode==='warn'?Math.max(0,1-b.timer/(witnessPhase(s)===2?1.15:1.75)):0;for(let i=first;i<m.a.length;i+=10){const dy=m.a[i+1]-y,scale=1+.09*u*Math.min(1,dy/3);m.a[i]=x+(m.a[i]-x)*scale;m.a[i+2]=z+(m.a[i+2]-z)*scale;}}bossAtmosphere(m,c,{x,y,z,kind:'witness',mode:b.mode,timer:b.timer,phase:witnessPhase(s),outcome:b.outcome});if(b.mode==='warn'){const inner=b.pulse==='inner',lo=inner?0:3.8,hi=inner?3.8:8.5,u=Math.max(0,Math.min(1,1-b.timer/(witnessPhase(s)===2?1.15:1.75)));ring(m,x,z,y+.08,lo,hi,c('a95c36',9));const r=Math.max(lo+.12,inner?hi*u:hi-(hi-lo)*u);ring(m,x,z,y+.095,r-.10,r,c('e0ac68',9));}}
