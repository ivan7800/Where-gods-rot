// RC38 — distinct original actor-local body plans with animated joints and attack poses.
import {attackPose} from './creatures.js';
export function veilMesh(m,a,c){
 const u=attackPose(a),walk=Math.min(1,a.speed),p=a.phase,bob=Math.sin(p*2)*walk*.035;
 const shade=h=>c(h.match(/../g).map(v=>Math.round(parseInt(v,16)*.47).toString(16).padStart(2,'0')).join(''),50);
 const tube=(p,q,r,t,col,n=7)=>m.tube(p,q,r,t,shade(col),n),box=(x,y,z,w,h,d,col)=>m.box(x,y,z,w,h,d,shade(col)),tri=(p,q,r,col)=>m.tri(p,q,r,shade(col)),quad=(p,q,r,s,col)=>m.quad(p,q,r,s,shade(col));
 if(a.type==='lantern'){
  // Tall, hollow cage suspended between two stilt legs; lamp swings with attacks.
  const y=1.27+bob,z=.22*u; tube([0,.72,0],[0,y,0],.14,.20,'46504a',8);tube([0,y,0],[0,1.64+bob,z],.20,.12,'696154',8);
  for(const s of [-1,1]){const k=Math.sin(p+(s===1?Math.PI:0))*walk*.23; const knee=[s*.24,.55,-k*.5],foot=[s*.25,.06,k];tube([s*.12,.91,0],knee,.10,.065,'4b554d');tube(knee,foot,.065,.028,'9d8970');box(s*.25,.025,k+.05,.14,.08,.28,'353a35');const elbow=[s*.42,1.13+bob,.12+.17*u],hand=[s*.34,.86+bob,.34+.43*u];tube([s*.18,y,.02],elbow,.09,.056,'646656');tube(elbow,hand,.056,.031,'8b826a');for(let i=0;i<3;i++)tube([hand[0]+(i-1)*.025,hand[1],hand[2]],[hand[0]+(i-1)*.04,hand[1]-.12,hand[2]+.12],.013,.003,'b0a089',5);}
  const h=1.95+bob;for(let i=0;i<8;i++){const t=i*Math.PI/4,b=t+Math.PI/4,x=Math.cos(t)*.24,w=Math.sin(t)*.24; tube([x,h-.24,z+w],[x*.65,h+.24,z+w*.65],.027,.023,'ad9972',5);tube([x,h-.24,z+w],[Math.cos(b)*.24,h-.24,z+Math.sin(b)*.24],.028,.028,'756a58',5);}
  tube([0,h-.28,z],[0,h-.22,z],.23,.24,'53483d',8);tube([0,h+.23,z],[0,h+.36,z],.17,.03,'756b57',8);tube([0,h-.18,z],[0,h+.14,z],.095,.055,'82653c',6);
  for(const sign of [-1,1]){tri([sign*.20,y+.02,.08],[sign*.38,y-.45,.11],[sign*.15,y-.32,.17],'40433c');tube([sign*.22,1.08+bob,-.13],[sign*.11,.84+bob,-.22],.026,.008,'776b56',5);}
 }else if(a.type==='widow'){
  // Bell-shaped torn shroud with an inverted mask and four draped arms.
  const y=.87+bob,h=1.55+bob,z=.24*u; tube([0,.29,0],[0,y,0],.32,.19,'463c50',9);tube([0,y,0],[0,h,z],.19,.25,'564253',9);tube([0,h-.05,z],[0,h+.39,z],.20,.085,'777080',8);
  for(let i=0;i<9;i++){const t=i*Math.PI*2/9,k=Math.sin(p+i*.8)*walk;const top=[Math.cos(t)*.22,y,.0+Math.sin(t)*.22],hem=[Math.cos(t)*(.32+.04*k),.10+Math.abs(k)*.12,Math.sin(t)*(.32+.04*k)];tube(top,hem,.035,.01,i%2?'8b777d':'5b4c63',5);tri(top,hem,[hem[0]+.07,.23,hem[2]-.07],'3f354b');}
  for(const s of [-1,1])for(let i=0;i<2;i++){const start=[s*.22,h-i*.22,z],elbow=[s*(.45+i*.08),h-.27-i*.19,z+.11],hand=[s*(.32+i*.08),h-.60-i*.14,z+.30+.43*u];tube(start,elbow,.07,.045,'65566e',6);tube(elbow,hand,.045,.024,'a28d93',6);for(let j=0;j<3;j++)tube([hand[0]+j*.02,hand[1],hand[2]],[hand[0]+j*.03,hand[1]-.13,hand[2]+.10],.013,.003,'aa9291',4);}
  for(let j=0;j<5;j++){const t=j*.09;for(const sign of [-1,1])tube([sign*.045,h-.12-t,z+.25],[sign*(.16-.02*j),h-.15-t,z+.24],.015,.009,'8c7785',5);}
  box(0,h-.58,z+.20,.06,.10,.018,'aa9380');for(const sign of [-1,1])tri([sign*.18,h+.18,z-.08],[sign*.25,h-.22,z+.04],[sign*.13,h-.38,z-.03],'473d50');tube([0,h+.06,z+.17],[0,h+.29,z+.13],.13,.09,'b0a49b',7);box(0,h+.10,z+.27,.11,.08,.02,'322b37');for(const s of [-1,1])box(s*.055,h+.24,z+.235,.04,.025,.02,'443646');
 }else if(a.type==='leech'){
  // Segmented, worm-like body with a circular jaw and short crawling hooks.
  const f=i=>[Math.sin(i*.72+p)*walk*.11,.27+.09*Math.sin(i*.6)+bob,-.82+i*.16];
  for(let i=0;i<8;i++){const r=.10+Math.sin(Math.PI*(i+1)/10)*.19;const v=f(i),w=f(i+1);tube(v,w,r,r*.91,i%2?'73634a':'5a634f',9);for(const s of [-1,1]){const k=Math.sin(p+i*.8+(s===1?Math.PI:0))*walk;const knee=[v[0]+s*(r+.10),v[1]-.05,v[2]+k*.1],foot=[v[0]+s*(r+.18),.055,v[2]+k*.16];tube([v[0]+s*r*.7,v[1],v[2]],knee,.043,.027,'89906a',5);tube(knee,foot,.027,.009,'b4a57b',5);}}
  const h=f(8),z=h[2]+.22+.35*u; tube(h,[h[0],h[1],z],.22,.25,'676e4f',10);tube([h[0],h[1],z],[h[0],h[1],z+.08],.25,.20,'9c815b',10);for(let i=0;i<10;i++){let t=i*Math.PI/5;const x=h[0]+Math.cos(t)*.17,y=h[1]+Math.sin(t)*.17;tube([x,y,z+.08],[h[0]+Math.cos(t)*.065,h[1]+Math.sin(t)*.065,z+.20],.028,.006,'b7aa80',5);}
 }else if(a.type==='chorus'){
  // Three discordant heads on branching necks, broad bent torso.
  const y=.92+bob,h=1.43+bob,z=.24*u;tube([0,y,0],[0,h,z],.24,.34,'635047',10);tube([0,h,z],[0,h+.15,z],.34,.19,'776053',9);
  for(const s of [-1,1]){const k=Math.sin(p+(s===1?Math.PI:0))*walk*.23;const knee=[s*.23,.47,-k*.4],foot=[s*.25,.08,k];tube([s*.18,y,0],knee,.15,.10,'4c4842');tube(knee,foot,.10,.075,'756b5a');box(s*.25,.035,k+.06,.23,.10,.28,'373632');for(let i=0;i<2;i++){const el=[s*(.47+i*.08),h-.30-i*.22,.08+.18*u],hand=[s*(.32+i*.17),h-.52-i*.25,.38+.39*u];tube([s*.28,h-i*.23,z],el,.10,.07,'886e5f',6);tube(el,hand,.07,.045,'ae8d76',6);tube(hand,[hand[0],hand[1]-.13,hand[2]+.11],.046,.012,'bca88c',5);}}
  for(let i=-1;i<=1;i++){const x=i*.29,h2=1.90+bob-Math.abs(i)*.15,z2=z+.10+i*.03;tube([i*.12,h+.06,z],[x,h2-.13,z2],.085,.06,'8d675b');tube([x,h2-.13,z2],[x,h2+.14,z2],.14,.115,'a98d7a',8);box(x,h2-.02,z2+.13,.13,.075+.04*Math.max(0,u),.025,'302926');tri([x-.039,h2+.10,z2+.14],[x+.032,h2+.045,z2+.14],[x,h2+.015,z2+.20],'907968');for(const s of [-1,1])box(x+s*.045,h2+.08,z2+.115,.036,.025,.024,'4c3730');}
  for(let j=0;j<7;j++)tube([-.20,y+.08+j*.08,.22],[.20,y+.08+j*.08,.22],.025,.018,'ba9c7d',5);
 }else if(a.type==='moth'){
  // Low hovering winged shape with folded rib wings and hooked limbs.
  const h=1.12+bob+Math.sin(p*2)*walk*.08,z=.22*u;tube([0,h-.53,-.09],[0,h,z],.10,.17,'54475b',9);tube([0,h,z],[0,h+.26,z+.13],.16,.11,'8a756b',8);
  tube([0,h-.53,-.09],[0,h-.68,-.20],.092,.027,'695366',7);
  for(let i=0;i<5;i++){const y=h-.46+i*.085;for(const sign of [-1,1])tube([0,y,z+.08],[sign*.12,y+.025,z+.06],.020,.012,'9c8175',5);}
  for(const s of [-1,1]){const flap=.21*Math.sin(p*2)*walk+.20*u;const shoulder=[s*.12,h,z],top=[s*.64,h+.49+flap,-.12],tip=[s*.91,h-.05+flap,-.28],lower=[s*.61,h-.64+flap,-.19];tri(shoulder,top,tip,'564459');tri(shoulder,tip,[lower[0]+s*.08,lower[1]+.13,lower[2]],'483b50');tri(shoulder,lower,[s*.24,h-.47,z+.01],'615068');tri(shoulder,tip,[s*.22,h-.45,z+.02],'756079');tube(shoulder,top,.038,.018,'a68c84',5);tube(top,tip,.018,.009,'9b837c',5);tube(shoulder,lower,.035,.012,'a68c84',5);for(let i=0;i<5;i++){const t=(i+1)/6;const end=[tip[0]*(1-t)+lower[0]*t,tip[1]*(1-t)+lower[1]*t,tip[2]*(1-t)+lower[2]*t];tube(shoulder,end,.017,.007,'93798a',5);}
   for(let i=0;i<2;i++){const el=[s*(.27+i*.07),h-.26-i*.16,z+.13],hand=[s*(.20+i*.1),h-.45-i*.12,z+.31+.31*u];tube([s*.10,h-i*.18,z],el,.052,.033,'786879',6);tube(el,hand,.033,.014,'b39a93',6);tube(hand,[hand[0],hand[1]-.11,hand[2]+.05],.015,.004,'d0b4a2',5);}tube([s*.06,h+.24,z+.13],[s*.21,h+.53,z+.17],.026,.007,'ac9985',5);box(s*.065,h+.13,z+.25,.07,.05,.025,'3c354a');}
 }else if(a.type==='pilgrim'){
  // Bulky burden bearer with a crown of eyes, bowed shoulders and massive forearms.
  const y=.91+bob,h=1.51+bob,z=.19+.18*u;tube([0,y,-.09],[0,h,z],.25,.34,'56574e',10);tube([0,h,z],[0,h+.16,z],.34,.22,'696653',9);tube([0,h+.08,z],[0,h+.46,z+.06],.24,.16,'a1987d',10);
  for(const s of [-1,1]){const k=Math.sin(p+(s===1?Math.PI:0))*walk*.17;const knee=[s*.24,.48,-k*.5],foot=[s*.26,.08,k];tube([s*.18,y,0],knee,.16,.13,'42463e');tube(knee,foot,.13,.09,'716c58');box(s*.26,.02,k+.06,.24,.12,.33,'494b42');const elbow=[s*.45,h-.29,z+.13],hand=[s*.42,h-.67,z+.21+.48*u];tube([s*.28,h,z],elbow,.19,.14,'726b56',8);tube(elbow,hand,.14,.10,'a49779',8);for(let i=0;i<4;i++)tube([hand[0]+(i-1.5)*.032,hand[1],hand[2]],[hand[0]+(i-1.5)*.045,hand[1]-.15,hand[2]+.12],.021,.006,'c0b194',5);for(let i=0;i<4;i++)tube([s*.08,y+.05+i*.17,-.28],[s*.35,y+.14+i*.17,-.33],.055,.019,'877e64',6);}
  for(let i=0;i<10;i++){const t=i*Math.PI/5,dx=Math.sin(t),dz=Math.cos(t);tube([dx*.14,h+.32,z+.06+dz*.14],[dx*.225,h+.32,z+.06+dz*.225],.06,.04,'b6aa89',6);tube([dx*.225,h+.32,z+.06+dz*.225],[dx*.245,h+.32,z+.06+dz*.245],.032,.024,'363934',6);}box(0,h+.06,z+.23,.12,.04,.02,'312f28');for(const sign of [-1,1]){tri([sign*.24,h+.12,z],[sign*.40,h-.05,z-.09],[sign*.15,y+.18,z+.14],'555547');tube([sign*.29,h-.03,z+.09],[sign*.22,y+.18,z+.15],.027,.019,'999075',6);}
 }
}
