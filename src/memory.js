// RC19: a street remembered incorrectly. The echo makes the route visible.
export const memorySites=[
 {id:'memory-plaque',x:0,z:110,label:'Placa sin fecha',text:'88.1 MHz. En la Vigilia no hay ninguna casa aquí. En el recuerdo, sigue al niño, atraviesa el umbral y busca el nombre del retrato.'},
 {id:'memory-child',x:0,z:115,label:'El niño sin sombra',text:'No me llamaba Daniel. Mi hermano me enseñó a decir mi nombre para que el bosque no lo olvidara.',memory:true},
 {id:'memory-name',x:0,z:124,label:'Retrato de los que nunca nacieron',text:'Daniel Vilar. El nombre no corresponde a quien está en la foto. Tu hermano te prestó su identidad; la mina guarda la prueba.',memory:true}
];
export const memoryOrder=['memory-child','memory-name'];
export const memoryActive=s=>s.realm===1&&s.echoes.includes('identity-echo')&&s.campaignCleared>=7;
export const memoryVisible=(s,p)=>!p.memory||memoryActive(s);
export const memoryReady=s=>s.campaignCleared>=7&&s.found.includes('memory-plaque');
// Solid only in the awakened memory. Two sides remain open to avoid trapping the player.
export const memoryGate={x:0,z:119,w:5.4,d:.48,h:2.7};
export const memoryBlocked=(s,x,z,r=.29)=>memoryActive(s)&&s.identity===0&&Math.abs(x-memoryGate.x)<memoryGate.w/2+r&&Math.abs(z-memoryGate.z)<memoryGate.d/2+r;
export function memoryInteract(s,p){
 if(!memoryOrder.includes(p.id))return p;
 if(!memoryActive(s))return null;
 if(memoryOrder.indexOf(p.id)<s.identity)return p;
 if(p.id!==memoryOrder[s.identity])return {...p,text:'El retrato no tiene rostro. Busca primero al niño junto al umbral.'};
 s.identity++;
 if(!s.found.includes(p.id))s.found.push(p.id);
 s.noise={x:s.x,z:s.z,radius:9,ttl:1.2};
 return {...p,text:p.text+` (${s.identity}/2 recuerdos recuperados.)`};
}
export function dressMemoryPlaque(m,c){const stone=c('817064',40),dark=c('514139',46),light=c('b29a71',9);
 m.box(1.05,0,110,.14,1.05,.14,dark);m.box(1.05,.95,110,.85,.58,.13,stone);m.box(1.05,1.11,109.92,.62,.06,.025,light);
}
export function dressMemory(m,s,c){
 const stone=c('817064',40),dark=c('514139',46),light=c('b29a71',9),flesh=c('6a453b',50);
 if(!memoryActive(s))return;
 // The jambs sit outside the central walking lane; they are visual manifestations.
 for(const x of [-3.6,3.6]){m.box(x,0,119,.65,3.2,.7,stone);m.box(x,2.9,119,.9,.28,.92,dark);m.box(x,0,119,.9,.22,.92,dark);}
 m.box(0,3.12,119,7.8,.38,.7,stone);
 if(s.identity===0){m.box(memoryGate.x,0,memoryGate.z,memoryGate.w,memoryGate.h,memoryGate.d,dark);for(let x=-2.4;x<2.6;x+=.6)m.box(x,.15,118.73,.085,2.4,.06,stone);}
 for(const z of [113,117,122,126])for(const x of [-3.25,3.25]){m.tube([x,0,z],[x*.86,1.3,z+.2],.12,.06,flesh,5);m.tube([x*.86,1.3,z+.2],[x,2.2,z-.18],.06,.02,flesh,5);}
 // Child silhouette and portrait stand remain out of the main walking lane.
 if(s.identity<1){m.tube([.8,.1,115],[.8,1.05,115],.16,.11,stone,6);m.tube([.8,1.05,115],[.8,1.39,115],.13,.09,light,6);}
 m.box(.85,0,124,.13,1.3,.13,dark);m.box(.85,1.2,124,.65,.76,.14,stone);m.box(.85,1.29,123.91,.46,.53,.04,s.identity===2?light:dark);
}
