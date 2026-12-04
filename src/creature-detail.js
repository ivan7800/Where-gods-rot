// RC27 — hand-authored low-poly details in actor-local space. No new hitboxes.
// Material 50 intentionally uses model-baked facet colours, not world-space noise.
export function creatureDetail(m,type,h,hip,shoulder,head,sway,attack,c){
 const tube=(p,q,r,t,col,n=5)=>m.tube(p,q,r,t,c(col,50),n), tri=(a,b,d,col)=>m.tri(a,b,d,c(col,50)), box=(x,y,z,w,h,d,col)=>m.box(x,y,z,w,h,d,c(col,50));
 if(type==='forgotten'){
  // Torn civilian jacket, uneven collar, hollow face with a ragged seam.
  for(const s of [-1,1]){tri([s*.025,shoulder+.035,sway+.16],[s*.21,shoulder-.03,sway+.12],[s*.10,shoulder-.23,.22],'756c55');tube([s*.13,hip+.04,.14],[s*.19,hip-.19,.18],.035,.004,'393c37');box(s*.051,head+.055,.147,.061,.025,.025,'302d2b');}
  for(let i=0;i<5;i++)tube([-.054+i*.026,head-.052,.154],[-.045+i*.026,head-.098,.158],.008,.003,'b1a08a',4);
 }else if(type==='rooted'){
  // Asymmetric split bark shell and exposed rib cage.
  for(let j=0;j<5;j++){let y=hip+.12+j*.118,s=j%2?1:-1;tube([s*.05,y,.19],[s*.24,y+.07,.23],.038,.017,'a08b69');tube([s*.24,y+.07,.23],[s*.30,y+.17,.11],.017,.004,'6d5943');}
  for(const s of [-1,1]){tube([s*.18,shoulder-.12,-.15],[s*.36,shoulder+.17,-.28],.10,.048,'6e5740');tube([s*.36,shoulder+.17,-.28],[s*.25,shoulder+.48,-.38],.048,.007,'a08760');tri([s*.16,hip+.18,-.15],[s*.29,shoulder-.08,-.13],[s*.40,shoulder-.24,-.26],'4e3b2b');}
 }else if(type==='listener'){
  // No eyes: paired, cupped acoustic membranes and taut throat cords.
  for(const s of [-1,1]){const p=[s*.27,head+.09,-.015],tip=[s*.39,head+.25,-.01],bottom=[s*.30,head-.06,.02];tri(p,tip,[s*.18,head+.18,.075],'a39a87');tri(p,bottom,tip,'5a4d47');tube(tip,bottom,.021,.014,'b4a58c');tube([s*.085,head-.10,.105],[s*.13,shoulder-.12,.17],.026,.018,'9a8270');}
  for(let i=0;i<4;i++)tube([-.09,head+.04+i*.018,.185],[.09,head+.04+i*.018,.185],.009,.009,'332d2d',4);
 }else if(type==='drowned'){
  // Waterlogged hood, swollen shoulders, hanging weed strands.
  for(const s of [-1,1]){tube([s*.12,shoulder-.15,.05],[s*.25,shoulder+.03,.02],.10,.085,'52645c',7);tube([s*.13,head+.16,-.015],[s*.17,head-.08,-.01],.035,.026,'334b45');for(let i=0;i<3;i++){const x=s*(.11+i*.046);tube([x,shoulder-.06,-.14],[x+s*.018,hip-.13-i*.07,-.20],.021,.006,'647d51');}}
  box(0,head-.05,.17,.12,.028,.025,'252c2a');for(let i=0;i<4;i++)tube([-.04+i*.027,head-.02,.184],[-.04+i*.027,head-.075,.184],.009,.007,'a6a891',4);
 }else if(type==='sacristan'){
  // Broken halo, folded vestment panels and stitched collar.
  for(const s of [-1,1]){tri([s*.035,shoulder+.01,.23],[s*.19,shoulder-.045,.19],[s*.08,hip+.08,.28],'78634f');tube([s*.08,hip+.08,.28],[s*.14,.22,.29],.018,.010,'b29c76');tube([s*.13,head+.14,-.045],[s*.23,head+.31,-.07],.029,.017,'857456');tube([s*.23,head+.31,-.07],[s*.12,head+.40,-.07],.017,.004,'857456');}
  for(let i=0;i<4;i++)box(0,hip+.14+i*.115,.281,.035,.024,.016,'ad9874');
 }
}
// Details on both guardians are purely visual and follow their collapse state.
export function motherDetail(m,x,y,z,h,c,exposed){
 const bark=c('574330',50),edge=c('9b8060',50),flesh=c('805249',50);
 for(let i=0;i<8;i++){const a=i*Math.PI/4,dx=Math.cos(a),dz=Math.sin(a),tx=-dz,tz=dx;
  const p=[x+dx*.53,y+.4*h,z+dz*.53],q=[x+dx*.92,y+1.6*h,z+dz*.92],r=[x+dx*.51,y+2.55*h,z+dz*.51];
  m.tube(p,q,.12,.085,bark,6);m.tube(q,r,.085,.032,edge,6);m.tri(p,[q[0]+tx*.25,q[1],q[2]+tz*.25],r,bark);
  m.tube([x+dx*.6,y+1.55*h,z+dz*.6],[x+dx*.28,y+1.06*h,z+dz*.28],.045,.025,flesh,5);
  m.tube([x+dx*.28,y+3.1*h,z+dz*.28],[x+dx*.68,y+3.65*h,z+dz*.68],.065,.024,edge,5);
 }
 // Readable exposed heart on the approach side; dim when the guard closes.
 const heart=c(exposed?'aa6652':'563c30',50),rim=c('856952',50);
 m.tube([x,y+.86*h,z-.69],[x,y+1.24*h,z-.78],.15,.22,heart,8);
 m.tube([x,y+1.24*h,z-.78],[x,y+1.51*h,z-.70],.22,.075,heart,8);
 for(const sign of [-1,1])m.tube([x+sign*.31,y+1.38*h,z-.66],[x+sign*.13,y+1.03*h,z-.86],.045,.019,rim,6);
}
export function witnessDetail(m,x,y,z,h,c){
 const bone=c('a39b85',50),membrane=c('705954',50),shadow=c('3c3034',50);
 for(let i=0;i<8;i++){const a=i*Math.PI/4,dx=Math.cos(a),dz=Math.sin(a),tx=-dz,tz=dx;
  const p=[x+dx*.60,y+2.12*h,z+dz*.60],q=[x+dx*1.38,y+2.72*h,z+dz*1.38],tip=[x+dx*2.35,y+(3.5+(i%2)*.7)*h,z+dz*2.35];
  const edge=[x+dx*1.72+tx*.28,y+2.04*h,z+dz*1.72+tz*.28];m.tri(q,tip,edge,membrane);m.tri(p,q,edge,shadow);m.tube(q,edge,.035,.012,bone,5);m.tube(edge,tip,.027,.005,bone,5);
  m.tube([x+dx*.38,y+1.25*h,z+dz*.38],[x+dx*.68,y+2.06*h,z+dz*.68],.06,.025,bone,5);
 }
 // Segmented outer iris rim; no change to the original luminous target.
 for(let i=0;i<16;i++){const a=i*Math.PI/8,b=a+.26,p=t=>[x+Math.cos(t)*.67,y+2.15*h+Math.sin(t)*.67,z-.57];m.tube(p(a),p(b),.036,.022,bone,5);}
}

// RC43: bounded diegetic accents. Fixed local anchors, no hitboxes or randomness.
// The core is readable from all sides; warning and recovery use different palettes.
const bossPalettes={surgeon:['9ab5ad','bb8167'],abbot:['b6a879','bd7955'],buried:['b98968','ad5b49'],mother:['bd9160','b76c4c'],witness:['a9b5b4','c27158']};
export function bossAtmosphere(m,c,{x,y,z,kind,mode,timer,phase=1,outcome=null}){
 if(outcome||!bossPalettes[kind]||!['warn','rest'].includes(mode))return;
 const [rest,warn]=bossPalettes[kind],warning=mode==='warn',t=Number.isFinite(timer)?timer:0;
 const hue=warning?warn:rest,glow=c(hue,63),dim=c(hue,50),n=phase===2?12:8;
 const pulse=.5+.5*Math.sin(t*5),rise=warning?.35:.12;
 // Small suspended fragments, sparse enough to leave the telegraph visible.
 for(let i=0;i<n;i++){
  const a=i*Math.PI*2/n+(warning?-t*.25:t*.12),r=1.05+(i%3)*.22+(warning?.18*pulse:0);
  const px=x+Math.cos(a)*r,pz=z+Math.sin(a)*r,py=y+.45+(i%4)*.43+rise*Math.sin(t*3+i);
  const w=.026+(i%2)*.012;
  const u=[Math.cos(a)*w,0,Math.sin(a)*w],p=[px,py+w*2,pz],q=[px,py-w*2,pz],l=[px-u[0],py,pz-u[2]],rgt=[px+u[0],py,pz+u[2]];
  m.tri(p,l,rgt,glow);m.tri(q,rgt,l,dim);
  m.tri(p,[px-u[2],py,pz+u[0]],[px+u[2],py,pz-u[0]],glow);
 }
 // Short radial ribs around the central body, not the damage boundary.
 for(let i=0;i<6;i++){
  const a=i*Math.PI/3,dx=Math.cos(a),dz=Math.sin(a),r=.47+(warning?.05*pulse:0);
  m.tube([x+dx*r,y+.65,z+dz*r],[x+dx*(r+.10),y+.92+.10*pulse,z+dz*(r+.10)],.021,.009,warning?dim:glow,4);
 }
}
// Deterministic anchored environmental motes, never attached to the camera.
export function atmosphereMotes(m,c,{x,y,z,realm=0,time=0,seed=0}){
 const tint=c(realm===2?'a15e54':realm===1?'b19a77':'82958e',63),t=Number.isFinite(time)?time:0;
 for(let i=0;i<8;i++){
  const a=i*2.399+seed*.71,r=.55+(i%4)*.37;
  const px=x+Math.cos(a)*r+.19*Math.sin(t*.8+i),pz=z+Math.sin(a)*r+.13*Math.cos(t*.6+i);
  const py=y+.35+(i%5)*.24+.09*Math.sin(t*1.1+i),w=.012+(i%3)*.006;
  m.tri([px-w,py,pz],[px+w,py,pz],[px,py+w*2,pz],tint);
  m.tri([px,py,pz-w],[px,py,pz+w],[px,py+w*2,pz],tint);
 }
}
