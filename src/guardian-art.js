import {guardians,guardianSites,guardianVisible} from './guardian-data.js';
import {height} from './world.js';
import {bossAtmosphere} from './creature-detail.js';
import {dressGuardianWarnings,guardianPhase} from './guardians.js';
// Hand-authored shapes in local coordinates; no static scene or collision changes.
export function dressGuardians(m,s,c){for(const d of guardians){if(Math.hypot(s.x-d.x,s.z-d.z)>42)continue;const b=s.guardians?.[d.id];if(!b)continue;for(const p of guardianSites.filter(p=>p.guardian===d.id&&guardianVisible(s,p))){const y=height(p.x,p.z);m.tube([p.x,y+.02,p.z],[p.x,y+.46,p.z],.27,.20,c('625c50',56),6);m.tube([p.x,y+.46,p.z],[p.x,y+.54,p.z],.22,.16,c(s.found.includes(p.id)?'688267':'bfa074',9),6);}
if(!b.started)continue;const y=height(d.x,d.z),h=b.outcome ? .28 : 1,u=b.mode==='warn'?1-Math.max(0,Math.min(1,b.timer/(d.windup*(guardianPhase(d,b)===2?.72:1)))):0;
const shade=col=>Object.assign(c(col,50).map(v=>v*(b.outcome?.43:.69)),{material:50});const pos=(x,yy,z)=>[d.x+x,y+yy*h+(height(d.x+x,d.z+z)-y)*Math.max(0,1-yy/.7),d.z+z],tube=(a,f,r,t,col,n=6)=>m.tube(pos(...a),pos(...f),r,t,shade(col),n),tri=(a,f,g,col)=>m.tri(pos(...a),pos(...f),pos(...g),shade(col));
if(d.id==='surgeon'){
 // A folded operating theatre: a wheeled frame with four articulated blade-limbs.
 for(const a of [-1,1]){tube([a*.47,.11,-.48],[a*.47,.11,.48],.17,.17,'383e3b',8);tube([a*.47,.25,0],[a*.30,1.35,0],.10,.19,'535d57');tube([a*.30,1.35,0],[a*.55,2.1,0],.19,.25,'8c8272');tri([a*.45,1.65,-.13],[a*.20,.65,-.30],[a*.03,1.7,-.34],'736c60');for(const off of [-.35,.35]){const elbow=[a*(.98+u*.36),2.25+off,-.27],tip=[a*(.88+u*.70),1.25+off,-.92-u*.38];tube([a*.47,2.1+off,0],elbow,.12,.08,'676e64');tube(elbow,tip,.08,.048,'a19b83');tri(tip,[tip[0]+a*.12,tip[1]-.1,tip[2]-.1],[tip[0]+a*.32,tip[1]-.48,tip[2]-.36],'b7ac97');}}
 tube([0,.66,0],[0,2.1,0],.39,.48,'68665c',8);tube([0,2.1,0],[0,2.68,-.08],.28,.24,'90897b',7);tube([0,2.43,-.18],[0,2.55,-.35],.18,.15,'c2b9a2');for(let j=0;j<5;j++){const v=.93+j*.19;for(const a of [-1,1]){tube([a*.08,v,-.42],[a*.31,v+.055,-.35],.036,.025,'a69c89');tube([a*.31,v+.055,-.35],[a*.43,v+.12,-.19],.025,.012,'6e665b');}}for(let i=0;i<5;i++)tube([-.16+i*.08,2.4,-.36],[-.16+i*.08,2.53,-.36],.014,.014,'554844',4);
 }else if(d.id==='abbot'){
 // Monumental hollow vestment, split mitre, suspended bronze censer.
 tube([0,.06,0],[0,1.65,0],.94,.39,'463e35',10);tube([0,1.65,0],[0,2.38,0],.39,.57,'665548',9);tube([0,2.38,0],[0,3.0,0],.31,.27,'7d6a53',8);tube([0,2.66,-.16],[0,2.91,-.25],.21,.17,'262727',8);
 for(const a of [-1,1]){tri([a*.31,2.95,0],[a*.34,3.75,.04],[0,3.18,-.21],'a28b64');tri([a*.40,2.35,-.18],[a*.16,.10,-.75],[a*.07,1.6,-.52],'8a7554');tube([a*.43,2.28,0],[a*(.78+u*.3),1.92,-.10],.21,.15,'665548');tube([a*(.78+u*.3),1.92,-.1],[a*(.98+u*.4),1.72,-.4],.15,.095,'8d7964');const x=a*(.98+u*.4);tube([x,1.72,-.4],[x,.95+u*.2,-.4],.025,.025,'8c7953',4);tube([x,.72+u*.2,-.4],[x,1.08+u*.2,-.4],.26,.12,'8b7049',9);}
 for(let j=0;j<8;j++){const a=j*Math.PI/4;const p=[Math.cos(a)*.35,1.58,Math.sin(a)*.35],q=[Math.cos(a+.12)*.88,.08,Math.sin(a+.12)*.88];tube(p,q,.055,.025,'6a5a48',5);}for(let i=0;i<6;i++)tube([-.23,1.95-i*.20,-.52-i*.035],[.23,1.95-i*.20,-.52-i*.035],.018,.018,'b29a6f',4);
 }else{
 // A mineral organism, asymmetric ribs and a suspended blackened heart.
 tube([0,.12,0],[0,1.35,0],.89,.55,'463831',9);tube([0,1.35,0],[0,2.74,0],.55,.29,'59473c',9);for(let i=0;i<9;i++){const a=i*Math.PI*2/9,dx=Math.cos(a),dz=Math.sin(a),k=i%3*.25;const p=[dx*1.52,.05,dz*1.52],q=[dx*(1.12+u*.22),1.22+k,dz*(1.12+u*.22)],r=[dx*.50,2.65+k,dz*.50],t=[dx*.85,3.45+k+u*.4,dz*.85];tube(p,q,.24,.17,'66554b');tube(q,r,.17,.13,'887762');tube(r,t,.13,.025,'a08b72');tri(q,r,[dx*.60,1.5,dz*.60],'66544c');}tube([0,1.12,-.55],[0,1.69,-.69],.36,.40,b.mode==='rest'?'a9684e':'61443b',9);tube([0,1.69,-.69],[0,2.04,-.52],.40,.13,'795045',9);
 }
 if(!b.outcome){const heart=c(b.mode==='rest'?'946039':'4d352b',b.mode==='rest'?9:50);m.tube(pos(0,1.35,-.57),pos(0,1.6,-.57),.12,.16,heart,7);bossAtmosphere(m,c,{x:d.x,y,z:d.z,kind:d.id,mode:b.mode,timer:b.timer,phase:guardianPhase(d,b),outcome:b.outcome});dressGuardianWarnings(m,d,b,c);}
}}
