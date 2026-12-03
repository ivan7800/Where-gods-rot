// RC36 — Four original body plans; mesh is actor-local, collision remains planar.
import {attackPose} from './creatures.js';
export function beneathMesh(m,a,c){
 const u=attackPose(a),walk=Math.min(1,a.speed),phase=a.phase,bob=Math.sin(phase*2)*.035*walk;
 const shade=col=>c(col.match(/../g).map(v=>Math.round(parseInt(v,16)*.46).toString(16).padStart(2,'0')).join(''),50);
 const tube=(p,q,r,t,col,n=7)=>m.tube(p,q,r,t,shade(col),n), tri=(p,q,r,col)=>m.tri(p,q,r,shade(col)),box=(x,y,z,w,h,d,col)=>m.box(x,y,z,w,h,d,shade(col));
 if(a.type==='weaver'){
  // Blind, six-jointed spider with a suspended spindle abdomen.
  const y=.53+bob; tube([0,y,-.68],[0,y+.14,-.28],.12,.28,'4a3c48',9);tube([0,y+.14,-.28],[0,y,.29],.28,.19,'69555a',9);tube([0,y,.29],[0,y-.09,.52+.24*u],.18,.08,'a08b72',8);
  for(const s of [-1,1])for(let i=0;i<3;i++){const z=-.43+i*.34,p=Math.sin(phase+i*1.6+(s===1?Math.PI:0))*walk,foot=[s*(.53+i*.06),.06+Math.max(0,p)*.12,z+p*.19];const k=[s*.64,y+.26,z-p*.12];tube([s*.14,y,z],k,.07,.042,'6d5860',6);tube(k,foot,.042,.016,'9b806f',6);tube(foot,[foot[0]+s*.08,foot[1]-.02,foot[2]+.12],.022,.004,'302931',5);}
  for(let i=0;i<9;i++){const z=-.58+i*.105;for(const s of [-1,1])tube([0,y+.29,z],[s*.23,y+.04,z+.04],.019,.011,'b2a08a',5);}
  for(const s of [-1,1]){tube([s*.06,y-.08,.48],[s*.19,y-.20,.63+.25*u],.038,.017,'886b65',6);tube([s*.19,y-.20,.63+.25*u],[s*.08,y-.18,.79+.25*u],.017,.004,'c2ab90',5);}
 }else if(a.type==='charred'){
  // Armoured, wide furnace-like torso; cracks expose the soft back.
  const y=.82+bob,h=1.36+bob; tube([0,y,0],[0,h,.02],.29,.43,'302e2a',10);tube([0,h,.02],[0,1.81+bob,0],.39,.22,'49443a',10);tube([0,1.78+bob,.02],[0,2.14+bob,.04],.21,.13,'7b6751',8);
  for(const s of [-1,1]){const k=Math.sin(phase+(s===1?Math.PI:0))*walk*.22;const knee=[s*.25,.45,-k*.4],foot=[s*.27,.10,k];tube([s*.2,y,0],knee,.17,.12,'393631');tube(knee,foot,.12,.105,'51483a');box(s*.27,.03,k+.07,.23,.16,.34,'292927');const elbow=[s*.48,1.10+bob,.12+.18*u],fist=[s*.42,.83+bob,.37+.47*u];tube([s*.37,h,.01],elbow,.19,.15,'524a40');tube(elbow,fist,.15,.13,'69604c');tube(fist,[fist[0],fist[1]-.12,fist[2]+.08],.145,.105,'3e3930');for(let i=0;i<5;i++){const yy=y+.12+i*.16;box(s*.19,yy,.385,.29,.125,.11,'746551');tri([s*.045,yy,.448],[s*.32,yy,.448],[s*.16,yy+.09,.46],'91806a');}}
  for(let i=0;i<6;i++)tube([-.12,1.0+i*.13,-.30],[.10,1.08+i*.13,-.30],.028,.018,'935e44',5);
  box(0,1.99+bob,.18,.19,.035,.025,'201d19');
 }else if(a.type==='bell'){
  // Tall suspended bell with three tendrils, resonant cavity and hanging clapper.
  const y=1.04+bob; tube([0,y-.26,0],[0,y-.11,0],.43,.34,'535b61',12);tube([0,y-.11,0],[0,y+.22,0],.34,.235,'717b75',12);tube([0,y+.22,0],[0,y+.62,0],.235,.20,'515854',12);tube([0,y+.62,0],[0,y+.8,0],.20,.12,'717b75',12);tube([0,y+.8,0],[0,y+1.07,0],.11,.07,'a18f68',8);
  for(let i=0;i<12;i++){const t=i*Math.PI/6,dx=Math.sin(t),dz=Math.cos(t);tube([dx*.13,y+.77,dz*.13],[dx*.24,y+.20,dz*.24],.028,.034,'ab9871',5);tube([dx*.24,y+.20,dz*.24],[dx*.44,y-.26,dz*.44],.034,.025,'9b8b68',5);}
  tube([0,y-.28,0],[.12*u,y-.60,.24*u],.05,.10,'382d3a',8);tube([.12*u,y-.60,.24*u],[.12*u,y-.72,.24*u],.10,.055,'967551',8);
  for(let i=0;i<3;i++){const t=i*Math.PI*2/3,k=Math.sin(phase+i*2.1)*walk,dx=Math.cos(t),dz=Math.sin(t);const knee=[dx*.47,.48,dz*.47+k*.12],foot=[dx*.36,.055+Math.max(0,k)*.09,dz*.36+k*.18];tube([dx*.19,y-.22,dz*.19],knee,.075,.04,'473c4d',7);tube(knee,foot,.04,.019,'897586',6);tube(foot,[foot[0]+dx*.12,.02,foot[2]+dz*.12],.027,.007,'c1a78b',5);}
  for(let i=0;i<8;i++){const t=i*Math.PI/4;box(Math.sin(t)*.32,y-.17,Math.cos(t)*.32,.08,.04,.08,'342f38');}
 }else if(a.type==='flayed'){
  // Lean, long-armed runner. Head and spine hang forward as it lunges.
  const y=.76+bob,sh=1.32+bob,head=1.52+bob; tube([0,y,-.1],[0,sh,.22+.24*u],.13,.23,'63434a',9);tube([0,sh,.22+.24*u],[0,head,.43+.28*u],.13,.16,'875758',8);tube([0,head,.43+.28*u],[0,head+.13,.53+.28*u],.16,.08,'b19588',8);
  for(const s of [-1,1]){const k=Math.sin(phase+(s===1?Math.PI:0))*walk,foot=[s*.13,.06+Math.max(0,k)*.11,.08+k*.35],knee=[s*.20,.44,-.16-k*.12];tube([s*.10,y,-.1],knee,.08,.06,'6d4149');tube(knee,foot,.06,.035,'b08b80');tube(foot,[s*.14,foot[1]-.02,foot[2]+.2],.045,.012,'48333d');const elbow=[s*.33,sh-.38,.03+k*.19+.35*u],hand=[s*.34,.28+bob,.27+k*.21+.56*u];tube([s*.20,sh,.2+.24*u],elbow,.09,.062,'81575b');tube(elbow,hand,.062,.032,'b28d83');for(let i=0;i<4;i++)tube([hand[0]+(i-1.5)*.021,hand[1],hand[2]],[hand[0]+(i-1.5)*.027,hand[1]-.14,hand[2]+.10],.012,.003,'b9a499',5);for(let i=0;i<6;i++)tube([s*.04,y+.06+i*.095,-.08+i*.05],[s*.19,y+.08+i*.095,.05+i*.045],.019,.009,'a17876',5);}
  for(let i=0;i<7;i++)tube([0,y+.1+i*.086,-.24+i*.04],[.022,y+.16+i*.086,-.26+i*.04],.028,.012,'c0a08a',5);
  box(0,head+.03,.59+.28*u,.13,.045,.02,'352730');for(const sign of [-1,1]){box(sign*.056,head+.09,.601+.28*u,.05,.024,.021,'231c25');tube([sign*.065,head-.03,.59+.28*u],[sign*.035,head-.16,.64+.28*u],.024,.01,'ad8e7c',5);}
 }
}
