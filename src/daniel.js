// Original articulated low-poly character. Metres, +Z forward. Geometry colours
// are attached to the model, not sampled in world space (no swimming fabric).
import {footCycle} from './engine/rig.js';
import {height,blocked} from './world.js';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]);
const mul=(a,k)=>a.map(v=>v*k), dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const unit=a=>mul(a,1/(Math.hypot(...a)||1));
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
export function localToWorld(s,p){const c=Math.cos(s.yaw),q=Math.sin(s.yaw);return [s.x+c*p[0]+q*p[2],height(s.x,s.z)+p[1],s.z-q*p[0]+c*p[2]];}
export function updateCharacter(s,dt,investigating=false){if(!Number.isFinite(dt)||dt<=0)return;dt=Math.min(.05,dt);s.animTime=((s.animTime||0)+dt)%120;s.inspect=(s.inspect||0)+((investigating?1:0)-(s.inspect||0))*(1-Math.exp(-dt*9));const target=clamp(s.walkSpeed/2.6,0,1);s.poseBlend=(s.poseBlend||0)+(target-(s.poseBlend||0))*(1-Math.exp(-dt*14));const raise=s.torch?1:0;const previous=s.torchRaise??raise;s.torchRaise=previous+(raise-previous)*(1-Math.exp(-dt*12));}
// Analytic two-link solution, including lateral motion and uneven ground.
export function solveLeg(hip,goal,upper=.45,lower=.44){const delta=sub(goal,hip),d=Math.hypot(...delta),axis=d>1e-8?mul(delta,1/d):[0,-1,0];const r=clamp(d,Math.abs(upper-lower)+.0001,upper+lower-.0001);const along=(upper*upper-lower*lower+r*r)/(2*r),bend=Math.sqrt(Math.max(0,upper*upper-along*along));const front=[0,0,1];let perp=sub(front,mul(axis,dot(front,axis)));if(Math.hypot(...perp)<.001)perp=sub([1,0,0],mul(axis,axis[0]));return {knee:add(add(hip,mul(axis,along)),mul(unit(perp),bend)),ankle:add(hip,mul(axis,r))};}
// Action-specific follow-through curves. Damage remains immediate in combat.js.
export function weaponMotion(s){const m=s.combatMotion;if(!m||!Number.isFinite(m.elapsed)||!Number.isFinite(m.duration)||m.duration<=0||!(s.weapon==='bar'&&m.kind==='swing'||s.weapon==='revolver'&&['shot','reload'].includes(m.kind)))return {kind:'ready',phase:1,strike:0,follow:0,recoil:0,reload:0};const phase=clamp(m.elapsed/m.duration,0,1);return {kind:m.kind,phase,strike:m.kind==='swing'?(1-phase)**2:0,follow:m.kind==='swing'?Math.sin(Math.PI*phase)*(1-phase):0,recoil:m.kind==='shot'?Math.exp(-phase*9)*(1-phase):0,reload:m.kind==='reload'?Math.sin(Math.PI*phase):0};}
export function characterPose(s){if(s.mounted){const hipY=.93,lean=.16,torso=[0,hipY,-.25],head=[0,hipY+.59,-.25+lean],legs=[],arms=[];for(const sign of [-1,1]){const hip=[sign*.119,hipY,-.25],knee=[sign*.28,.63,.03],ankle=[sign*.25,.26,-.19];legs.push({hip,knee,ankle,stance:true});arms.push({shoulder:[sign*.225,hipY+.49,-.25+lean],elbow:[sign*.33,1.19,.18],hand:[sign*.32,1.14,.48]});}return {torso,head,legs,arms,lean,inspect:0,torchDir:[0,-.08,1],torchTip:[.32,1.14,.67]};}const speed=clamp(s.walkSpeed||0,0,4.5),blend=clamp(s.poseBlend??speed/2.6,0,1),run=clamp((speed-2.6)/1.9,0,1),p=s.walkPhase||0,inspect=clamp(s.inspect||0,0,1),breath=Math.sin((s.animTime||0)*2.1)*.008;const forward=s.walkForward||0,side=s.walkSide||0,mag=Math.hypot(forward,side),move=mag>.01?[side/mag,forward/mag]:[0,1];const hipY=.97-(s.crouched?.29:0)-.09*blend-.025*run+Math.cos(2*p)*.018*blend+breath;const hipZ=.035*run,lean=.085*run+.025*blend;const legs=[];
 for(const sign of [-1,1]){const cycle=footCycle(p+(sign===1?Math.PI:0),(.38+.04*run)*blend,.125*(1+run*.45)*blend,.60-run*.10);const hip=[sign*.119,hipY,hipZ];const x=sign*.12+move[0]*cycle.z,z=move[1]*cycle.z;const w=localToWorld(s,[x,0,z]);const ground=clamp(height(w[0],w[2])-height(s.x,s.z),-.12,.12);const goal=[x,.105+cycle.y+ground,z];legs.push({hip,...solveLeg(hip,goal),stance:cycle.stance});}
 const torso=[0,hipY,hipZ],shoulderY=hipY+.49,head=[0,hipY+.59,hipZ+lean],arms=[],action=weaponMotion(s);let weaponDir=[0,0,1];
 for(const sign of [-1,1]){const shoulder=[sign*.245,shoulderY-.012,hipZ+lean];const swing=Math.sin(p+(sign===1?Math.PI:0))*(.16+.035*run)*blend;let elbow,hand;if(sign===1){const raise=.06+.79*(s.torchRaise??(s.torch?1:0));const freeSwing=swing*(1-raise);elbow=[.365,shoulderY-.26,hipZ+.015+raise*.095+freeSwing*.65];hand=[.345,shoulderY-.46+raise*.36,hipZ+.065+raise*.39+freeSwing];hand=mix(hand,[.25,shoulderY-.18,hipZ+.42],inspect*.8);}else{elbow=[-.36,shoulderY-.275,hipZ+swing];hand=[-.345,shoulderY-.51,hipZ+swing*1.65+.045];elbow=mix(elbow,[-.355,shoulderY-.26,hipZ+.075],inspect);hand=mix(hand,[-.235,shoulderY-.20,hipZ+.37],inspect);}if(sign===-1&&s.weapon){const {strike,follow,recoil,reload}=action;elbow=[-.36,shoulderY-.21,hipZ+.09];if(s.weapon==='bar'){elbow=[-.36-.04*follow,shoulderY-.21,hipZ+.09+.05*strike];hand=[-.325-.12*follow,shoulderY-.34+.18*strike,hipZ+.24+.19*strike-.17*follow];weaponDir=unit([-.82*follow,.85*(1-strike)+.18,.16+.95*strike]);}else{elbow=[-.36,shoulderY-.21-.035*reload,hipZ+.09-.04*recoil];hand=[-.325,shoulderY-.29+.06*recoil-.11*reload,hipZ+.34-.09*recoil-.08*reload];const pitch=.36*recoil-.55*reload;weaponDir=[0,Math.sin(pitch),Math.cos(pitch)];}}arms.push({shoulder,elbow,hand});}
 const hand=arms[1].hand,torchDir=unit([0,-.08-.18*inspect,1]),torchTip=add(hand,mul(torchDir,.19));return {torso,head,legs,arms,torchDir,torchTip,lean,inspect,weaponDir};}
export function torchTransform(s,pose=characterPose(s)){const c=Math.cos(s.yaw),q=Math.sin(s.yaw),d=pose.torchDir;return {pos:localToWorld(s,pose.torchTip),dir:[c*d[0]+q*d[2],d[1],-q*d[0]+c*d[2]]};}
// Test the whole boom, not just its end. Shrink immediately on collision.
export function cameraClearance(s,desired=3.55){const f=[Math.sin(s.yaw),Math.cos(s.yaw)],side=[Math.cos(s.yaw),-Math.sin(s.yaw)];let safe=0;for(let d=.10;d<=desired+.001;d+=.05){const ratio=d/3.55,x=s.x-f[0]*d+side[0]*.39*ratio,z=s.z-f[1]*d+side[1]*.39*ratio;if(blocked(x,z,.15,s.doors))break;safe=d;}return Math.min(desired,safe);}
export function updateCamera(s,dt){if(!Number.isFinite(dt)||dt<=0)return;const safe=cameraClearance(s);const last=Number.isFinite(s.cameraDistance)?s.cameraDistance:safe;s.cameraDistance=Math.min(safe,last+(safe-last)*(1-Math.exp(-Math.min(.05,dt)*8)));}
// All geometry is custom-authored rings/panels. No external models or assets.
export function buildDaniel(s,Mesh,color){const m=new Mesh(),p=characterPose(s);const c=(h)=>color(h,50);const jacket=c('66594a'),jacketDark=c('494337'),jacketLight=c('796a54'),shirt=c('39453e'),denim=c('424b52'),denimDark=c('303a43'),denimLight=c('56616a'),skin=c('b59075'),skinDark=c('916c58'),skinLight=c('c3a087'),hair=c('39322a'),boot=c('352f2b'),sole=c('1e2020'),metal=c('a4a29a');
 // Elliptical sections, front +Z, flat-shaded individual fabric/skin planes.
 function rings(rows,palette,n=10){const r=rows.map(([x,y,z,rx,rz])=>Array.from({length:n},(_,i)=>[x+Math.cos(2*Math.PI*i/n)*rx,y,z+Math.sin(2*Math.PI*i/n)*rz]));for(let j=0;j<r.length-1;j++)for(let i=0;i<n;i++){const k=(i+1)%n;m.quad(r[j][i],r[j+1][i],r[j+1][k],r[j][k],palette[(i+j*3)%palette.length]);}for(let i=0;i<n;i++){const k=(i+1)%n;m.tri(rows[0].slice(0,3),r[0][i],r[0][k],palette[0]);m.tri(rows.at(-1).slice(0,3),r.at(-1)[k],r.at(-1)[i],palette[0]);}}
 function limb(a,b,r1,r2,palette,n=8){const axis=unit(sub(b,a));let u=unit(cross(axis,Math.abs(axis[1])>.9?[0,0,1]:[0,1,0]));const v=cross(axis,u);const ring=(o,r)=>Array.from({length:n},(_,i)=>add(o,add(mul(u,r[0]*Math.cos(i*2*Math.PI/n)),mul(v,r[1]*Math.sin(i*2*Math.PI/n)))));const A=ring(a,r1),B=ring(b,r2);for(let i=0;i<n;i++){const k=(i+1)%n;m.quad(A[i],A[k],B[k],B[i],palette[i%palette.length]);m.tri(a,A[k],A[i],palette[0]);m.tri(b,B[i],B[k],palette[0]);}}
 const [tx,y,z]=p.torso,L=p.lean;const bodyRows=[[0,y-.095,z,.18,.115],[0,y+.045,z,.205,.135],[0,y+.22,z+L*.45,.195,.125],[0,y+.405,z+L*.9,.236,.145],[0,y+.49,z+L,.21,.115],[0,y+.54,z+L,.10,.08]];rings(bodyRows,[jacket,jacket,jacketLight,jacketDark,jacket,jacketLight,jacketDark,jacket],12);
 // Front zipper, lapels, breast pockets, cuffs, belt and canvas tool bag.
 const front=z+L*.6+.14;m.box(0,y+.04,front,.018,.39,.018,metal);m.box(0,y-.07,z+.118,.35,.048,.035,jacketDark);m.box(0,y-.063,z+.143,.06,.044,.019,metal);
 for(const sign of [-1,1]){const x=sign*.106;m.box(x,y+.22,front+.004,.119,.105,.025,jacketDark);m.box(x,y+.303,front+.022,.13,.03,.025,jacketLight);m.tri([sign*.024,y+.53,z+L+.087],[sign*.12,y+.47,z+L+.121],[sign*.052,y+.34,front+.028],shirt);m.box(sign*.16,y+.065,front-.01,.063,.105,.025,jacketDark);}
 // A field technician's worn cross-body strap and split coat hem remain readable
 // at the actual 480p presentation resolution, without adding collision geometry.
 const canvas=c('756549'),seam=c('a18b68'),harness=c('433d34');
 m.tube([-.172,y+.475,front+.015],[.145,y-.058,front+.018],.022,.022,canvas,6);
 m.box(.085,y+.05,front+.051,.085,.064,.023,harness);
 m.box(.085,y+.072,front+.068,.048,.018,.012,seam);
 for(const sign of [-1,1]){
  const swing=Math.sin((s.walkPhase||0)+(sign>0?Math.PI:0))*(s.poseBlend||0)*.035;
  m.quad([sign*.018,y-.082,z+.126],[sign*.185,y-.082,z+.115],[sign*.205,y-.31,z+.082+swing],[sign*.025,y-.31,z+.10+swing],sign<0?jacketDark:jacket);
  m.tube([sign*.18,y-.09,z+.12],[sign*.20,y-.29,z+.09+swing],.008,.008,seam,4);
 }
 m.box(-.135,y+.36,front+.047,.10,.082,.026,canvas);
 m.box(-.135,y+.385,front+.065,.072,.012,.008,seam);
 rings([[0,y+.50,z+L,.105,.085],[0,y+.60,z+L,.084,.076]],[shirt,shirt,jacketDark],10);
 const bagZ=z-.177;m.box(0,y+.045,bagZ,.31,.305,.125,jacketDark);m.box(0,y+.26,bagZ-.02,.33,.10,.15,c('555b4b'));for(const sign of [-1,1]){m.box(sign*.095,y+.085,bagZ-.077,.036,.25,.016,c('81725a'));limb([sign*.14,y+.44,z+L-.09],[sign*.14,y+.10,bagZ-.045],[.026,.018],[.026,.018],[c('514c3b')],6);}m.box(.015,y+.18,bagZ-.09,.06,.035,.015,metal);
 for(const leg of p.legs){const {hip,knee,ankle}=leg;limb(hip,knee,[.114,.105],[.087,.079],[denim,denimLight,denim,denimDark]);limb(knee,ankle,[.091,.082],[.064,.061],[denim,denimDark,denim,denimLight]);rings([[...knee,.085,.081],[knee[0],knee[1]+.037,knee[2],.085,.08]],[denim,denimDark],8);const [x,ay,az]=ankle; // shaped leather boot, toe points forward
 rings([[x,ay-.103,az+.06,.096,.157],[x,ay-.075,az+.06,.099,.16],[x,ay-.018,az+.048,.09,.145],[x,ay+.064,az-.015,.075,.09]],[sole,boot,boot,c('55453a'),boot],10);m.box(x,ay-.101,az+.06,.17,.028,.28,sole);for(let i=0;i<3;i++)m.box(x,ay+.008+i*.014,az+.092-i*.022,.075,.012,.014,c('74644f'));}
 // Sleeves: continuous shoulder overlap, articulated elbow, contrasted cloth and cuffs.
 const sleeve=c('796b57'),sleeveLight=c('92816a'),sleeveDark=c('554c40'),cuff=c('403b34');
 for(const arm of p.arms){const {shoulder,elbow,hand}=arm;const upperStart=mix(shoulder,elbow,-.09),upperEnd=mix(shoulder,elbow,1.08),foreStart=mix(elbow,hand,-.12),wrist=mix(elbow,hand,.86);limb(upperStart,upperEnd,[.116,.110],[.088,.083],[sleeve,sleeveLight,sleeve,sleeveDark],10);limb(foreStart,wrist,[.091,.085],[.064,.061],[sleeve,sleeveDark,sleeveLight,sleeve],10);limb(mix(elbow,hand,.78),hand,[.067,.064],[.061,.058],[cuff,sleeveDark,cuff,cuff],8);rings([[hand[0],hand[1]-.055,hand[2],.045,.042],[hand[0],hand[1]+.012,hand[2]+.012,.052,.049],[hand[0],hand[1]+.045,hand[2],.039,.034]],[skin,skinDark,skinLight],8);}
 const [hx,hy,hz]=p.head; // neck, jaw, cheekbones, brow, crown
 rings([[hx,hy-.025,hz,.063,.061],[hx,hy+.072,hz,.067,.067]],[skin,skinDark],10);
 rings([[hx,hy+.047,hz+.011,.074,.075],[hx,hy+.083,hz+.01,.099,.089],[hx,hy+.17,hz,.108,.103],[hx,hy+.245,hz-.007,.103,.096],[hx,hy+.288,hz-.014,.078,.073]],[skin,skin,skinLight,skinDark,skin,skinLight,skin,skinDark],12);
 rings([[hx,hy+.219,hz-.012,.107,.099],[hx,hy+.271,hz-.018,.103,.094],[hx,hy+.308,hz-.017,.075,.066],[hx,hy+.321,hz-.012,.015,.017]],[hair,c('4d4034'),hair,c('2e2925')],12);
 for(const sign of [-1,1]){const ex=sign*.043;m.box(ex,hy+.171,hz+.098,.040,.017,.007,c('5c463c'));m.box(ex,hy+.177,hz+.104,.029,.010,.008,c('c2b5a0'));m.box(ex,hy+.176,hz+.110,.010,.011,.005,c('333b36'));m.box(ex,hy+.196,hz+.099,.048,.011,.010,hair);rings([[sign*.105,hy+.123,hz-.008,.018,.024],[sign*.111,hy+.174,hz-.009,.021,.027],[sign*.105,hy+.188,hz-.008,.013,.017]],[skin,skinDark],6);m.box(sign*.096,hy+.182,hz-.035,.022,.11,.08,hair);}
 const noseTop=[0,hy+.183,hz+.105],tip=[0,hy+.137,hz+.141],left=[-.023,hy+.126,hz+.104],right=[.023,hy+.126,hz+.104];m.tri(noseTop,tip,left,skinLight);m.tri(noseTop,right,tip,skin);m.tri(left,tip,right,skinDark);m.box(0,hy+.101,hz+.098,.063,.012,.009,c('805c50'));m.box(0,hy+.093,hz+.097,.044,.007,.006,skinLight);
 // Model-space stitching, jacket seams and facial planes; follow existing pose.
 for(const sign of [-1,1]){const sx=sign*.197;m.tube([sx,y+.12,z+.03],[sign*.22,y+.40,z+L*.8+.02],.012,.009,jacketDark,5);for(let i=0;i<4;i++)m.box(sign*.106-.044+i*.029,y+.31,front+.039,.012,.007,.006,metal);m.tri([sign*.024,hy+.117,hz+.105],[sign*.085,hy+.14,hz+.078],[sign*.066,hy+.085,hz+.085],skinDark);m.tri([sign*.035,hy+.20,hz+.096],[sign*.09,hy+.207,hz+.062],[sign*.092,hy+.165,hz+.084],skinLight);}
 for(let i=0;i<8;i++)m.box(0,y+.078+i*.041,front+.017,.023,.009,.009,jacketLight);
 // Metal flashlight with rubber grip, bezel and lens; light originates here.
 if(!s.mounted&&s.weapon){const hand=p.arms[0].hand,dir=p.weaponDir,at=n=>add(hand,mul(dir,n));if(s.weapon==='bar'){const side=unit(cross(dir,[1,0,0]));limb(at(-.20),at(.27),[.023,.023],[.022,.022],[metal,c('68665e')],6);limb(at(-.12),at(.055),[.031,.031],[.031,.031],[c('403b34'),c('514c40')],8);limb(at(.27),add(at(.31),mul(side,.065)),[.022,.022],[.014,.014],[metal],6);}else{const up=unit(cross(dir,[1,0,0]));const receiver=add(hand,mul(up,.045)),tip=add(receiver,mul(dir,.20));limb(add(receiver,mul(dir,-.07)),add(receiver,mul(dir,.075)),[.047,.042],[.045,.04],[metal,c('676660')],8);limb(add(receiver,mul(dir,.06)),tip,[.026,.028],[.022,.024],[metal,c('77766e')],8);limb(add(hand,mul(up,-.065)),add(receiver,mul(dir,-.035)),[.041,.035],[.041,.035],[c('433a30'),c('625043')],6);limb(add(receiver,mul(dir,.18)),tip,[.029,.029],[.029,.029],[c('4a4945')],8);}}
 if(!s.mounted){const hand=p.arms[1].hand,d=p.torchDir,base=add(hand,mul(d,-.06)),end=add(hand,mul(d,.14));limb(base,end,[.035,.035],[.036,.036],[c('292d29'),c('4a5049')],10);limb(end,p.torchTip,[.049,.049],[.049,.049],[metal,c('575a52')],10);const ringCenter=add(p.torchTip,mul(d,.001));const u=unit(cross(d,[0,1,0])),v=cross(d,u);const lens=s.torch?color('d8bc85',9):c('646c69');for(let i=0;i<10;i++){const a=i*2*Math.PI/10,b=(i+1)*2*Math.PI/10,point=t=>add(ringCenter,add(mul(u,.038*Math.cos(t)),mul(v,.038*Math.sin(t))));m.tri(ringCenter,point(a),point(b),lens);}}
 // Transform position and normals once; mesh layout remains compatible with RC02.
 const a=m.a,cos=Math.cos(s.yaw),sin=Math.sin(s.yaw),gy=height(s.x,s.z);for(let i=0;i<a.length;i+=10){const x=a[i],z=a[i+2],nx=a[i+3],nz=a[i+5];a[i]=s.x+cos*x+sin*z;a[i+1]+=gy;a[i+2]=s.z-sin*x+cos*z;a[i+3]=cos*nx+sin*nz;a[i+5]=-sin*nx+cos*nz;}return m;
}

 // RC46: camera-relative foreground equipment, independent of world collision.
 // Coordinates: +X screen right, +Y up, +Z forward. All dimensions in metres.
 export const lookPitch=s=>Number.isFinite(s.lookPitch)?clamp(s.lookPitch,-.85,.85):0;
 export const firstFov=s=>Number.isFinite(s.firstFov)?clamp(s.firstFov,65,100):75;
 export function firstPersonPose(s){
  const reduced=s.reduceMotion===true,mounted=s.mounted===true,p=s.walkPhase||0,blend=clamp(s.poseBlend||0,0,1),t=s.animTime||0;
  const bob=reduced?0:Math.sin(p*2)*.018*blend+Math.sin(t*2.1)*.007, sway=reduced?0:Math.sin(p)*.024*blend;
  const a=weaponMotion(s),raised=clamp(s.torchRaise??(s.torch?1:0),0,1);
  const torchHand=[-.24+sway,-.32+.065*raised+bob,.57],torchDir=unit([0,-.045,1]),torchTip=add(torchHand,mul(torchDir,.19));
  const weaponHand=[.23+sway-.13*a.follow,-.30+bob+.12*a.strike+.035*a.recoil-.09*a.reload,.56+.13*a.strike-.10*a.recoil-.08*a.reload];
  const dir=s.weapon==='bar'?unit([-.65*a.follow,.90*(1-a.strike)+.12,.24+.85*a.strike]):unit([0,.42*a.recoil-.5*a.reload,1]);
  const grips=[[-.29,-.29+bob,.65],[.29,-.29+bob,.65]];
  return {mounted,bob,sway,torchHand,torchDir,torchTip,weaponHand,dir,grips};
 }
 // Shared transform for camera-facing equipment and its light source.
 export function firstPersonBasis(s,eye){const y=s.yaw,p=lookPitch(s)-(s.mounted?.14:0),cp=Math.cos(p),sp=Math.sin(p),sy=Math.sin(y),cy=Math.cos(y),right=[-cy,0,sy],up=[-sy*sp,cp,-cy*sp],forward=[sy*cp,sp,cy*cp];const vector=v=>[0,1,2].map(i=>right[i]*v[0]+up[i]*v[1]+forward[i]*v[2]);return {vector,point:v=>add(eye,vector(v)),forward};}
 export function buildFirstPerson(s,Mesh,color,eye){
  const m=new Mesh();if(!s.first)return m;const p=firstPersonPose(s),c=h=>color(h,64);
  const fabric=c('796b57'),shadow=c('51483c'),cuff=c('403b34'),skin=c('b59075'),skinDark=c('916c58'),metal=c('a4a29a'),rubber=c('292d29');
  const tube=(a,b,r,t,col,n=8)=>m.tube(a,b,r,t,col,n);
  const arm=(sign,hand)=>{const elbow=[sign*.38,-.50+p.bob,.28],start=[sign*.43,-.65,.20],wrist=mix(elbow,hand,.86);tube(start,elbow,.10,.087,shadow);tube(elbow,wrist,.086,.055,fabric,10);tube(mix(elbow,hand,.78),hand,.061,.052,cuff);tube(add(hand,[0,-.035,0]),add(hand,[0,.045,.02]),.046,.044,skin,8);for(let i=0;i<3;i++)tube(add(hand,[(i-1)*.022,-.02,.035]),add(hand,[(i-1)*.022,.025,.04]),.012,.011,skinDark,5);};
  if(p.mounted){for(const [i,hand] of p.grips.entries())arm(i?1:-1,hand);tube([-.36,-.29+p.bob,.65],[.36,-.29+p.bob,.65],.025,.025,metal);for(const hand of p.grips)tube(add(hand,[-.075,0,0]),add(hand,[.075,0,0]),.038,.038,rubber);m.box(0,-.48+p.bob,.68,.28,.15,.25,c('6d4438'));m.box(0,-.30+p.bob,.68,.14,.05,.12,shadow);m.box(0,-.24+p.bob,.70,.09,.006,.07,c('b0ab88'));}else{
   arm(-1,p.torchHand);
   const at=n=>add(p.torchHand,mul(p.torchDir,n));tube(at(-.065),at(.14),.036,.036,rubber,10);tube(at(.14),p.torchTip,.049,.049,metal,10);tube(at(.18),at(.191),.038,.038,s.torch?color('d8bc85',9):c('646c69'),10);
   if(s.weapon){const h=p.weaponHand,dir=p.dir,q=n=>add(h,mul(dir,n)),up=unit(cross(dir,[1,0,0]));arm(1,h);if(s.weapon==='bar'){tube(q(-.17),q(.29),.023,.022,metal,6);tube(q(-.10),q(.05),.032,.032,rubber);tube(q(.29),add(q(.33),mul(up,.065)),.022,.014,metal,6);}else{const receiver=add(h,mul(up,.045));tube(add(receiver,mul(dir,-.07)),add(receiver,mul(dir,.075)),.048,.043,metal,8);tube(add(receiver,mul(dir,.06)),add(receiver,mul(dir,.22)),.028,.024,metal,8);tube(add(h,mul(up,-.065)),add(receiver,mul(dir,-.035)),.041,.035,c('544236'),6);tube(add(receiver,mul(dir,.19)),add(receiver,mul(dir,.22)),.033,.033,shadow,8);}}
   else arm(1,[.31+p.sway,-.43+p.bob,.45]);
  }
  const b=firstPersonBasis(s,eye);for(let i=0;i<m.a.length;i+=10){const pos=b.point(m.a.slice(i,i+3)),normal=b.vector(m.a.slice(i+3,i+6));for(let j=0;j<3;j++){m.a[i+j]=pos[j];m.a[i+3+j]=normal[j];}}return m;
 }
