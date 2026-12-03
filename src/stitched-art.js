// RC34 — El Remendado: original four-legged, low-slung silhouette.
import {attackPose} from './creatures.js';
export function stitchedMesh(m,a,c){
 const skin=c('53413c',50),scar=c('796151',50),dark=c('2a2328',50),bone=c('8b7964',50),flesh=c('483136',50);
 const tube=(p,q,r,t,col,n=7)=>m.tube(p,q,r,t,col,n);
 const u=attackPose(a),walk=Math.min(1,a.speed),bob=Math.sin(a.phase*2)*.035*walk;
 const mid=.64+bob,front=mid-.07*u,reach=.23*u;
 tube([0,mid,-.60],[0,mid+.12,-.24],.16,.31,skin,9);
 tube([0,mid+.12,-.24],[0,front,.39],.31,.26,flesh,9);
 tube([0,front,.39],[0,front-.08,.68+reach],.22,.13,skin,8);
 tube([0,front-.08,.68+reach],[0,front-.13,.93+reach],.16,.085,dark,8);
 for(const side of [-1,1]){
  for(const end of [-1,1]){
   const phase=Math.sin(a.phase+(side===end?0:Math.PI))*walk;
   const z=end*.38,step=phase*.24+(end===1?reach:0),lift=Math.max(0,phase)*.12;
   const hip=[side*.20,mid-.08,z],knee=[side*.49,.30+lift*.4,z-end*.13+step*.5],foot=[side*.40,.065+lift,z+step];
   tube(hip,knee,.11,.08,skin);tube(knee,foot,.08,.048,bone);
   for(let i=0;i<3;i++)tube([foot[0]+(i-1)*.035,foot[1],foot[2]],[foot[0]+(i-1)*.065,foot[1]-.035,foot[2]+.16],.018,.003,dark,5);
  }
  for(let i=0;i<5;i++){const z=-.43+i*.17;const p=[side*.04,mid+.27,z],q=[side*.28,mid+.06,z+.035],r=[side*.20,mid-.12,z+.075];tube(p,q,.024,.021,bone,5);tube(q,r,.021,.009,scar,5);}
  m.box(side*.075,front-.035,.86+reach,.05,.034,.045,bone);
  for(let i=0;i<3;i++)tube([side*(.04+i*.028),front-.15,.89+reach],[side*(.04+i*.028),front-.23,.94+reach],.011,.003,bone,4);
 }
 for(let i=0;i<7;i++){const z=-.50+i*.14;tube([0,mid+.28,z],[.035*(i%2?1:-1),mid+.36,z+.05],.034,.007,scar,5);}
 // Split stitched hide with a bony dorsal seam and four independently animated legs.
 for(let i=0;i<6;i++)tube([-.045,mid+.292,-.39+i*.14],[.045,mid+.292,-.34+i*.14],.009,.009,dark,4);
}
