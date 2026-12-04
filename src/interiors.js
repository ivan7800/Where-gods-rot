import {roomLight} from './room-light.js';
// RC06: seven ground-floor interiors, authored in world coordinates. No portals.
// Local offsets for furniture are relative to the centre of each building.
import {cavernRoomDefs,cavernObstacles} from './cavern.js';
import {mineRoomDefs,minePartitions,mineObstacles} from './mine.js';
import {repeaterRoomDefs} from './repeater.js';
import {monasteryRoomDefs} from './monastery.js';
import {hospitalRoomDefs} from './sanatorium.js';
const defs=[
 ['house-a','Casa de los Vilar',-10,52,8,10,5.7,'home',[['table',0,0,1.3,1.0],['bed',-2.7,2.4,1.25,2.0],['cabinet',2.9,3.8,1.35,.65],['tv',2.8,-1.7,1.1,.65]], [1.5,2.8], 'Fotografía familiar','En el salón hay una fotografía de Daniel y su hermano. Al dorso: «No volváis al repetidor cuando nieve».' ],
 ['house-b','Casa de la maestra',10,56,7,9,4.7,'home',[['table',0,0,1.2,.9],['bed',-2.25,2.3,1.2,1.9],['cabinet',2.4,3.2,1.25,.65],['tv',2.3,-1.8,1,.65]], [1.4,2.1], 'Cuaderno escolar','Todos los alumnos dibujaron el mismo árbol. En la última hoja, las raíces forman una palabra: VILAR.'],
 ['church','Iglesia de Sant Miquel',-10,87,9,13,6,'church',[['pew',-2.6,0,1.55,.65],['pew',2.6,0,1.55,.65],['pew',-2.6,-2,1.55,.65],['pew',2.6,-2,1.55,.65],['pew',-2.6,1.7,1.55,.65],['pew',2.6,1.7,1.55,.65],['altar',0,4.7,2.6,1.1]], [0,3.35], 'Libro de difuntos','La última inscripción es de 1979. Debajo hay otra, escrita con tinta fresca: Daniel Vilar, 28 de noviembre de 1996. En el margen: 103.1 MHz.'],
 ['station','Gasolinera',32,32,9,5,3.4,'station',[['counter',0,0,2.2,.7],['shelf',-3.4,.8,.65,1.8],['shelf',3.4,.8,.65,1.8]], [2,0], 'Grabación del surtidor','La cinta de vigilancia registra una moto que llega a las 03:17. Su conductor lleva tu chaqueta.'],
 ['shop','Queviures',23,53,6.8,7,4.7,'shop',[['counter',0,0,1.7,.75],['shelf',-2.55,.8,.65,2.5],['shelf',2.55,.8,.65,2.5]], [1.35,1.7], 'Pedido de noviembre','Diecisiete sacos de sal. Entrega: la cripta. El destinatario es un nombre borrado a cuchillo.'],
 ['bar','Bar del Pont',23,73,7.6,7.2,5.7,'bar',[['table',0,0,1.1,.95],['table',-2.45,-1.7,1.05,.9],['table',2.45,-1.7,1.05,.9],['counter',0,2.65,4.6,.72]], [1.4,1.25], 'Teléfono del bar','El contestador reproduce una voz infantil: «Dani, no es mamá. No abras la puerta».' ],
 ['rectory','Rectoría',-23,103,7,6,5.4,'rectory',[['desk',0,0,1.6,.8],['cabinet',-2.5,1.9,1.15,.62],['cabinet',2.5,1.9,1.15,.62]], [1.4,1.4], 'Diario del rector','El sacerdote escribió que los recuerdos no vuelven solos. Algo los transporta dentro de cuerpos prestados.'],
 ['masia-roure','Can Roure',32,162,10,9,5.2,'home',[['table',0,.1,1.7,1.1],['bed',-3,2.4,1.3,2],['cabinet',3.3,3.3,1.4,.7],['tv',3.4,-1.7,1.1,.65]],[2.0,2.6],'Carta de Mercè','Daniel: si vuelves, busca a tu hermano en Cal Freixe. No confíes en quien recuerde tu nombre pero no tu cara. Mercè, 17 de noviembre de 1979.'],
 ['masia-freixe','Cal Freixe',-32,183,9,8,4.6,'rectory',[['desk',0,.3,1.7,.8],['cabinet',-3,2,1.3,.7],['cabinet',3,2,1.3,.7]],[1.5,2.2],'Cuaderno de los ausentes','No son muertos. Son los que la montaña ha borrado. Cada casa conserva una voz. Frecuencia de retorno: 107.9 MHz.'],...hospitalRoomDefs,...monasteryRoomDefs,...repeaterRoomDefs,...mineRoomDefs,...cavernRoomDefs
];
const wall=.20, opening=1.48;
const heights={table:.76,bed:.57,cabinet:1.75,tv:1.22,pew:.88,altar:1.15,counter:1.04,shelf:1.82,desk:.78};
export const rooms=defs.map(([id,label,x,z,w,d,h,kind,items,clue,labelClue,text])=>{
 const front=z-d/2,back=z+d/2,ceiling=['church','cavern'].includes(kind)?4.5:Math.min(2.85,h-.3),sideW=(w-opening)/2;
 const walls=[{x:x-(opening+sideW)/2,z:front+wall/2,w:sideW,d:wall},{x:x+(opening+sideW)/2,z:front+wall/2,w:sideW,d:wall},{x,z:back-wall/2,w,d:wall},{x:x-w/2+wall/2,z,w:wall,d:d-2*wall},{x:x+w/2-wall/2,z,w:wall,d:d-2*wall}];
 if(kind==='mine')walls.push(...minePartitions);
 const furniture=items.map(([type,dx,dz,w,d])=>({type,x:x+dx,z:z+dz,w,d,h:heights[type]}));
 return {id,label,x,z,w,d,h,kind,front,back,ceiling,walls,furniture,door:{x,z:front-.055,w:opening,d:.11},clue:{id:`inside-${id}`,room:id,x:x+clue[0],z:z+clue[1],label:`${label} · ${labelClue}`,text}};
});
export const roomIds=rooms.map(r=>r.id),interiorSites=rooms.map(r=>r.clue);
export const roomFor=b=>rooms.find(r=>r.x===b.x&&r.z===b.z);
const inRect=(x,z,b,r=0)=>Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.d/2+r;
export const roomAt=(x,z)=>rooms.find(b=>inRect(x,z,b,-.12));
export const bikeInteriorBlocked=(x,z,r=.48)=>rooms.some(b=>inRect(x,z,b,r));
export function roomBlocked(b,x,z,r=.29,doors=[]){return (b.kind==='cavern'&&cavernObstacles.some(p=>inRect(x,z,p,r)))||(b.kind==='mine'&&mineObstacles.some(p=>inRect(x,z,p,r)))||b.walls.some(p=>inRect(x,z,p,r))||b.furniture.some(p=>inRect(x,z,p,r))||inRect(x,z,doors.includes(b.id)?{...b.door,x:b.x+1.50}:b.door,r);}
export function nearDoor(s){if(s.mounted)return null;return rooms.filter(r=>Math.hypot(s.x-r.x,s.z-r.door.z)<1.55).sort((a,b)=>Math.hypot(s.x-a.x,s.z-a.door.z)-Math.hypot(s.x-b.x,s.z-b.door.z))[0]??null;}
export function toggleDoor(s){const r=nearDoor(s);if(!r)return 'Acércate a una puerta.';if(s.doors.includes(r.id)){if(inRect(s.x,s.z,r.door,.38)||s.creatures?.some(a=>a.hp>0&&inRect(a.x,a.z,r.door,.34)))return 'Aparta el cuerpo del umbral.';s.doors=s.doors.filter(id=>id!==r.id);return `${r.label} · puerta cerrada.`;}if(inRect(s.x,s.z,{...r.door,x:r.x+1.50},.38)||s.creatures?.some(a=>a.hp>0&&inRect(a.x,a.z,{...r.door,x:r.x+1.50},.34)))return 'Aparta el cuerpo de la hoja.';s.doors=[...s.doors,r.id];return `${r.label} · puerta abierta.`;}
export function shell(m,b,color,wallColor){const r=roomFor(b);if(!r){m.box(b.x,0,b.z,b.w,b.h,b.d,wallColor);return;}for(const p of r.walls)m.box(p.x,0,p.z,p.w,b.h,p.d,wallColor);m.box(r.x,2.23,r.front+.10,opening,b.h-2.23,.20,wallColor);m.box(r.x,r.ceiling,r.z,r.w-.25,.16,r.d-.25,color(['mine','cavern'].includes(r.kind)?'56524a':'534a3b',['mine','cavern'].includes(r.kind)?56:44));m.box(r.x,.001,r.z,r.w-.25,.069,r.d-.25,color(['mine','cavern'].includes(r.kind)?'716856':r.kind==='church'?'807a70':r.kind==='home'?'78624a':r.kind==='hospital'?'81928a':r.kind==='control'?'696e6a':'77756b',r.kind==='cavern'?56:r.kind==='mine'?1:['home','library','rectory','bar'].includes(r.kind)?60:['hospital','shop','station','control'].includes(r.kind)?57:51));}
export function dressInteriors(m,c){const wood=c('66513e',44),dark=c('332d26',44),iron=c('6e716c',43),cloth=c('888576',58),paper=c('d2c19b',59),glass=c('485c53',45);
 const box=(x,y,z,w,h,d,col)=>m.box(x,y,z,w,h,d,col);
 for(const r of rooms){const {x,z,w,d,ceiling,back,kind}=r;
  // Surface-only interior finish, inset into the existing walls. Stone stays exposed in sacred and underground spaces.
  if(['home','bar','shop','station','hospital','rectory','control','library'].includes(kind)){
   const l=x-w/2+.27,rr=x+w/2-.27,f=z-d/2+.27,b=back-.27,lo=.08,hi=ceiling-.015;
   const col=c(kind==='hospital'?'b0b4a1':kind==='control'?'9b9e93':kind==='library'?'a0957a':kind==='home'?'aaa087':'a09c88',41);
   m.quad([l,lo,b],[l,hi,b],[rr,hi,b],[rr,lo,b],col);
   m.quad([l,lo,f],[l,hi,f],[l,hi,b],[l,lo,b],col);
   m.quad([rr,lo,b],[rr,hi,b],[rr,hi,f],[rr,lo,f],col);
  }
  // Wall-mounted details and ceiling beams do not intrude into the walking aisle.
  if(!['mine','cavern'].includes(kind))for(const a of [-1,1]){box(x+a*(w/2-.23),.10,z,.07,.17,d-.45,wood);box(x+a*(w/2-.24),1.02,z,.045,.065,d-.5,wood);}
  if(!['mine','cavern'].includes(kind))for(let i=0;i<3;i++)box(x+(i-1)*w*.27,ceiling-.15,z,.14,.15,d-.42,wood);
  if(kind==='cavern')continue;
  const lamp = roomLight(r);
  box(lamp.x, lamp.y, lamp.z, lamp.width, ceiling-lamp.y, lamp.depth, c(lamp.tint, 63));
  if(!['mine','cavern'].includes(kind))for(const a of [-1,1]){const xx=x+a*w*.27;box(xx,1.35,back-.28,.85,.66,.07,wood);box(xx,1.42,back-.33,.70,.51,.025,c('777966',41));box(xx-.13,1.47,back-.35,.20,.32,.018,c('3f4138',50));box(xx+.14,1.48,back-.35,.18,.28,.018,c('98816b',50));}
  for(const f of r.furniture){const {x,z,w,d,type}=f;
   if(['table','desk','pew'].includes(type)){const h=type==='pew'?.47:.74;for(const a of [-1,1])for(const b of [-1,1])box(x+a*(w/2-.10),.045,z+b*(d/2-.09),.11,h-.04,.11,wood);box(x,h,z,w,.085,d,wood);if(type==='pew')box(x,h+.08,z+d/2-.075,w,.32,.11,dark);else{box(x-.18,h+.09,z,.32,.035,.23,paper);box(x+.28,h+.09,z-.12,.13,.11,.13,iron);}}
   else if(type==='bed'){box(x,.05,z,w,.28,d,wood);box(x,.33,z,w-.08,.22,d-.10,cloth);box(x,.56,z+d*.33,w*.72,.10,.35,c('afa797',58));box(x,.54,z-d*.16,w-.10,.045,d*.58,c('716c5b',58));box(x,.28,z+d*.46,w,.62,.10,wood);}
   else if(type==='tv'){box(x,.045,z,w,.58,d,wood);box(x,.63,z,w*.85,.55,d*.85,dark);box(x-.07,.72,z-d*.44,w*.57,.36,.025,glass);box(x+w*.33,.78,z-d*.45,.09,.10,.025,iron);m.tube([x,.1+1.12,z],[x-.30,1.49,z+.1],.012,.012,iron,4);}
   else if(type==='shelf'){for(const a of [-1,1])box(x+a*(w/2-.05),.05,z,.10,1.76,d,wood);for(let i=0;i<4;i++){const y=.12+i*.45;box(x,y,z,w,.075,d,wood);for(let j=0;j<4;j++)box(x,y+.075,z-d*.35+j*d*.22,w*.65,kind==='library'? .28-(j%2)*.06:.22,kind==='library'? .24:.16,c(['9b8054','685e45','8a7057','8d9380'][j],41));}}
   else {const h=f.h;box(x,.045,z,w,h-.045,d,wood);box(x,h-.04,z,w,.08,d,c(type==='altar'?'a0957a':'786955',type==='altar'?40:44));for(let j=0;j<3;j++){box(x+(j-1)*w*.29,h*.54,z-d/2-.01,w*.21,.045,.035,iron);}if(type==='altar'){for(const a of [-1,1]){box(x+a*.85,h+.04,z,.10,.24,.10,paper);box(x+a*.85,h+.28,z,.045,.07,.045,c('d6ae6e',9));}box(x,h+.05,z,.48,.07,.35,paper);}else if(type==='counter'){box(x-w*.29,h+.04,z,.33,.23,.33,iron);box(x-w*.29,h+.24,z-.05,.22,.08,.08,glass);}}
  }
  // Distinct props for each building, anchored to existing surfaces or walls.
  if(kind==='bar'){const f=r.furniture.find(p=>p.type==='counter');for(let i=0;i<9;i++){const xx=f.x-1.7+i*.37;box(xx,1.08,f.z+.18,.10,.26,.10,c(['53654a','76613a','625340'][i%3],45));box(xx,1.34,f.z+.18,.045,.085,.045,iron);}box(f.x+1.42,1.08,f.z-.12,.36,.15,.25,dark);box(f.x+1.42,1.23,f.z-.12,.28,.075,.09,iron);}
  if(kind==='home'){const f=r.furniture.find(p=>p.type==='table');box(f.x-.35,.83,f.z+.24,.22,.20,.16,glass);box(f.x+.18,.83,f.z+.19,.28,.06,.20,c('a79a79',41));box(f.x+.18,.89,f.z+.19,.20,.03,.13,c('56554b',50));}
  if(kind==='station'||kind==='shop'){const f=r.furniture.find(p=>p.type==='counter');box(f.x+.45,1.08,f.z-.05,.22,.12,.19,dark);box(f.x+.45,1.2,f.z-.05,.18,.035,.15,paper);}
  if(kind==='rectory'){const f=r.furniture.find(p=>p.type==='desk');box(f.x-.43,.83,f.z+.18,.20,.05,.24,dark);box(f.x-.43,.88,f.z+.18,.13,.025,.17,paper);m.tube([f.x+.42,.83,f.z+.21],[f.x+.42,1.18,f.z+.21],.025,.025,iron,6);m.tube([f.x+.42,1.16,f.z+.21],[f.x+.42,1.29,f.z+.21],.18,.06,c('786747',43),8);}
  if(kind==='hospital'){const pale=c('9da59c',43);for(const f of r.furniture.filter(p=>p.type==='bed')){for(const a of [-1,1]){box(f.x+a*f.w*.46,.25,f.z,.045,.48,f.d*.84,pale);box(f.x+a*f.w*.46,.70,f.z,.065,.055,f.d*.84,pale);}box(f.x,.56,f.z,.54,.035,.42,cloth);}for(const a of [-1,1])box(x+a*(w/2-.23),1.85,z,.055,.32,d-.6,c('658176',41));box(x,2.12,back-.28,.65,.36,.065,c('495d55',45));}
  if(kind==='church'){box(x,2.25,back-.32,.17,1.45,.11,wood);box(x,3.10,back-.32,.89,.16,.11,wood);}
  // Original wall-mounted details: high enough to leave the existing collision layout unchanged.
  if(['home','rectory','bar'].includes(kind)){const xx=x;box(xx,1.62,back-.32,.34,.47,.035,paper);box(xx,1.98,back-.345,.34,.10,.018,c('743d30',59));for(let j=0;j<4;j++)box(xx,1.68+j*.068,back-.352,.26,.012,.008,dark);}
  if(kind==='hospital'){for(const sign of [-1,1]){const xx=x+sign*(w/2-.305);box(xx,1.08,z,.045,.58,d-.62,c('8b9b8e',57));box(xx,1.68,z,.06,.055,d-.62,iron);} }
  if(kind==='control'){box(x,1.52,back-.34,1.8,.58,.08,iron);for(let j=0;j<5;j++){box(x-.68+j*.33,1.76,back-.395,.23,.17,.025,dark);box(x-.68+j*.33,1.82,back-.42,.05,.04,.02,c(j===2?'b4844e':'67856b',9));}}
  // An authored investigation marker: folded note on a low stand against the nearest prop, never a solid floor obstacle.
  const p=r.clue;box(p.x,.073,p.z,.23,.025,.32,paper);for(let i=0;i<3;i++)box(p.x,.099,p.z-.09+i*.07,.15,.006,.014,dark);
 }
}
export function dressDoors(m,c,doors=[]){const wood=c('634d3b',44),iron=c('888477',43);for(const r of rooms){const open=doors.includes(r.id),x=r.x+(open?1.50:0),z=r.door.z; m.box(x,.045,z,r.door.w,2.18,.105,wood);for(let i=-2;i<=2;i++)m.box(x+i*.25,.10,z-.065,.025,2.04,.024,c('3c332a',44));m.box(x+.49,1.06,z-.10,.10,.08,.08,iron);m.box(x+.49,1.06,z+.09,.10,.08,.08,iron);}}
