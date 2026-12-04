import {roomFor,roomBlocked,shell} from './interiors.js';
// RC05: deliberately authored village precinct. All substantial props share collision footprints.
export const villageBuildings=[
 {id:'shop',x:23,z:53,w:6.8,d:7,h:4.7,type:'shop'},
 {id:'bar',x:23,z:73,w:7.6,d:7.2,h:5.7,type:'bar'},
 {id:'hall',x:27,z:90,w:8,d:8,h:6.1,type:'hall'},
 {id:'barn',x:-23,z:60,w:7,d:8,h:4.4,type:'barn'},
 {id:'rectory',x:-23,z:103,w:7,d:6,h:5.4,type:'rectory'}
];
export const villagePaving=[
 {x:13,z:64,w:17,d:3.4},{x:22,z:62,w:12,d:10},
 {x:22,z:80,w:3.4,d:26},{x:13,z:46,w:18,d:3.4},
 {x:-14,z:73,w:22,d:3.4},{x:-23,z:77,w:3.5,d:8},
 {x:-23,z:88,w:10,d:18},{x:22,z:97,w:15,d:3.2}
];
export const villageLamps=[[17,3.6,64],[26,3.6,82],[-24,3.6,76]];
export const villageProps=[
 ...villageLamps.map(([x,y,z],i)=>({id:`lamp-${i}`,x:x+.68,z,w:.16,d:.16,h:y+.4,type:'lamp'})),
 {id:'fountain',x:23,z:62,w:2.5,d:2.5,h:1.55,type:'fountain'},
 {id:'bench-east',x:27,z:64,w:1.9,d:.65,h:.9,type:'bench'},
 {id:'bench-west',x:18,z:61,w:1.9,d:.65,h:.9,type:'bench'},
 {id:'car',x:15,z:46,w:1.75,d:4.1,h:1.4,type:'car'},
 {id:'van',x:29,z:72,w:1.9,d:4.3,h:2.05,type:'van'},
 {id:'board',x:25.5,z:84,w:1.6,d:.48,h:2.0,type:'board'},
 {id:'cemetery-left',x:-28,z:88,w:.45,d:18,h:1.25,type:'cemwall'},
 {id:'cemetery-right',x:-18,z:88,w:.45,d:18,h:1.25,type:'cemwall'},
 {id:'cemetery-back',x:-23,z:97,w:10,d:.45,h:1.25,type:'cemwall'},
 {id:'cemetery-front-l',x:-26.3,z:79,w:3.4,d:.45,h:1.25,type:'cemwall'},
 {id:'cemetery-front-r',x:-19.7,z:79,w:3.4,d:.45,h:1.25,type:'cemwall'},
 {id:'gate-l',x:-24.5,z:79,w:.6,d:.6,h:2.25,type:'pillar'},
 {id:'gate-r',x:-21.5,z:79,w:.6,d:.6,h:2.25,type:'pillar'},
 ...[-26,-20].flatMap((x,i)=>[83,86,89,92,95].map((z,j)=>({id:`grave-${i}-${j}`,x,z,w:1.05,d:2.0,h:.7,type:'grave',variant:(i+j)%3})))
];
export const villageSites=[
 {id:'shop-ledger',x:23,z:48.6,label:'Queviures · libreta de fiados',text:'28 de noviembre. Diecisiete pedidos de pan, todos a nombre de familias que dejaron el pueblo en 1979. Alguien ha pagado con monedas aún húmedas.'},
 {id:'bar-calendar',x:23,z:68.4,label:'Bar del Pont · calendario',text:'El calendario sigue en noviembre de 1979. En el reverso, una anotación reciente: «Daniel llegará el jueves. No le dejéis escuchar la campana».'},
 {id:'fountain-water',x:23,z:60.35,label:'Fuente de la plaza',text:'El agua permanece inmóvil pese al viento. En el fondo hay una llave de latón y un reflejo que no es el tuyo.'},
 {id:'hall-list',x:27,z:85.1,label:'Ajuntament · tablón de avisos',text:'Se suspende el pleno del 28/11/1996. Se ruega a los vecinos no responder a quienes llamen desde casas deshabitadas.'},
 {id:'grave-1979',x:-24,z:92,label:'Cementerio · lápida sin nombre',text:'1979–1996. No hay nombre, solo diecisiete pequeñas incisiones. La tierra parece recién removida.'},
 {id:'rectory-letter',x:-23,z:99,label:'Rectoría · carta sin enviar',text:'«No es el bosque el que devuelve a nuestros muertos. Es lo que duerme debajo. No confundáis una voz conocida con una persona».'}
];
const inRect=(x,z,b,r=0)=>Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.d/2+r;
export const villageBlocked=(x,z,r=.29,doors=[])=>[...villageBuildings,...villageProps].some(b=>roomFor(b)?roomBlocked(roomFor(b),x,z,r,doors):inRect(x,z,b,r+(b.type==='car'||b.type==='van'?.15:0)));
export const villageSurface=(x,z)=>villagePaving.some(b=>inRect(x,z,b));
export const villageTreeExcluded=(x,z)=>x>-32&&x<33&&z>43&&z<108;
export const villageFlatten=(x,z)=>Math.max(0,Math.min(1,Math.max(Math.abs(x-0)-32,44-z,z-108)/5));
// Original visual assets are authored here, distinct from the reusable rural-house mesh.
export function dressVillage(m,color,lettering,pitchedRoof){
 const c=color,stone=c('8d8879',40),trim=c('ada28b',40),wood=c('66513d',44),steel=c('555d5b',43),glass=c('384b4c',45),dark=c('282b29',45),paper=c('d2c3a0',41);
 const box=(x,y,z,w,h,d,col)=>m.box(x,y,z,w,h,d,col);
 for(const [i,p] of villagePaving.entries()){const a=p.x-p.w/2,b=p.x+p.w/2,f=p.z-p.d/2,g=p.z+p.d/2,y=.052+i*.001;
  m.quad([a,y,f],[a,y,g],[b,y,g],[b,y,f],c(i===6?'77756c':'8c8778',51));}
 for(const b of villageBuildings){const {x,z,w,d,h,type}=b,f=z-d/2-.055;
  const wall=c(type==='hall'?'a49c86':type==='bar'?'92806a':type==='shop'?'a9a18c':type==='barn'?'807769':'95907c',type==='shop'||type==='hall'?41:40);
  shell(m,b,c,wall);pitchedRoof(m,{...b,y:0});
  const door=(u,ww=1.15)=>{box(x+u,.04,f,ww+.2,2.25,.12,trim);box(x+u,.08,f-.08,ww,2.08,.12,wood);for(let j=-1;j<=1;j++)box(x+u+j*ww*.25,.12,f-.16,.025,1.98,.02,dark);box(x+u+ww*.32,1.06,f-.2,.09,.08,.08,steel);};
  const win=(u,y,ww,hh,shutter=false)=>{box(x+u,y-.08,f,ww+.2,hh+.2,.13,trim);box(x+u,y,f-.10,ww,hh,.08,glass);box(x+u,y,f-.16,.07,hh,.06,wood);box(x+u,y+hh*.53,f-.16,ww,.07,.06,wood);if(shutter)for(const s of [-1,1])box(x+u+s*(ww/2+.19),y,f-.12,.33,hh,.11,wood);};
  if(!roomFor(b))door(0,type==='barn'?2.9:1.22);for(const s of [-1,1]){win(s*w*.30,1.1,type==='shop'?1.65:1.02,1.18,type!=='shop');if(h>5)win(s*w*.26,h-1.75,1,1.1,true);}
  // Side elevations have stone window recesses and timber shutters.
  for(const s of [-1,1])for(const u of [-.25,.25]){const xx=x+s*(w/2+.06),zz=z+d*u;box(xx,1.22,zz,.12,1.25,1.15,trim);box(xx+s*.08,1.3,zz,.09,1.08,.92,glass);box(xx+s*.14,1.3,zz,.04,1.08,.065,wood);}
  const sign=(text,y,col)=>{box(x,y-.05,f-.14,w*.76,.58,.14,col);lettering(m,text,x,y+.04,f-.24,Math.min(.055,w*.70/(text.length*6)),c('e0d4b8',50));};
  if(type==='shop'){box(x-w*.30,.56,f-.12,1.2,.36,.15,c('4d5b47',44));for(let j=0;j<4;j++)box(x-w*.30-.44+j*.29,.70,f-.22,.18,.16,.03,c(['a09069','755747','c4b38c','786a4c'][j],41));sign('QUEVIURES',2.76,c('435c4b',43));box(x,2.42,f-.35,w*.83,.14,.63,c('786747',44));for(let j=0;j<7;j++)box(x-w*.35+j*w*.117,2.43,f-.64,w*.06,.15,.06,c('a6a18b',41));}
  if(type==='bar'){box(x+w*.29,.43,f-.10,.76,.53,.07,c('433a31',44));lettering(m,'CAFE',x+w*.29,.58,f-.17,.035,paper);sign('BAR DEL PONT',2.74,c('754e38',44));box(x,3.54,f-.48,w*.68,.16,.9,wood);for(let j=-4;j<=4;j++)box(x+j*w*.072,3.7,f-.87,.055,.65,.065,steel);box(x,4.35,f-.87,w*.67,.07,.08,steel);}
  if(type==='hall'){box(x-w*.29,.55,f-.10,.9,.55,.09,wood);box(x-w*.29,.61,f-.16,.72,.42,.02,paper);sign('AJUNTAMENT',2.75,c('59544a',44));box(x,0,f-.18,1.95,.15,.45,stone);box(x,3.5,f-.13,1.45,.32,.16,c('827052',43));for(let i=0;i<4;i++)box(x-.5+i*.32,3.55,f-.23,.15,.22,.025,c('985244',43));}
  if(type==='barn'){box(x,3.02,f-.08,1.6,.68,.12,dark);for(let j=-2;j<=2;j++)box(x+j*.24,3.04,f-.17,.07,.65,.06,wood);}
  if(type==='rectory'){sign('RECTORIA',2.76,wood);box(x,3.5,f-.14,.13,.9,.13,steel);box(x,4.0,f-.14,.55,.13,.13,steel);}
 }
 for(const b of villageProps){const {x,z,w,d,h,type}=b;
  if(type==='lamp')continue; // lamp mesh rendered with the shared light coordinates
  if(type==='fountain'){box(x,0,z,w,.16,d,trim);box(x,.16,z,w,.22,d,stone);for(const s of [-1,1]){box(x+s*(w/2-.12),.38,z,.24,.34,d,stone);box(x,.38,z+s*(d/2-.12),w,.34,.24,stone);}box(x,.37,z,w-.5,.015,d-.5,c('465854',55));m.tube([x,.38,z],[x,1.4,z],.28,.19,stone,8);box(x,1.4,z,.64,.15,.64,trim);
   // Copper basin catches the lamplight above the square stone plinth.
   m.tube([x,1.52,z],[x,1.67,z],.18,.54,c('887058',43),10);
   m.tube([x,1.67,z],[x,1.70,z],.49,.49,c('496267',55),10);box(x,1.16,z-.32,.12,.1,.32,steel);}
  else if(type==='bench'){for(const s of [-1,1])box(x+s*.73,0,z,.13,.44,.53,steel);for(let i=0;i<4;i++)box(x,.44,z-.23+i*.13,w,.09,.11,wood);for(let i=0;i<3;i++)box(x,.58+i*.12,z+.26,w,.10,.08,wood);}
  else if(type==='car'||type==='van'){const van=type==='van',body=c(van?'aca48b':'754b3b',43),rubber=c('262b28',50);box(x,.25,z,w,.55,d,body);box(x,.8,z+(van?.15:.12),w*.88,van?1.18:.57,d*(van?.79:.50),body);box(x,.88,z-d*(van?.26:.15),w*.78,van?.56:.4,.035,glass);box(x,.88,z+d*(van?.55:.37),w*.75,van?.65:.4,.04,glass);for(const s of [-1,1]){for(const t of [-1,1]){m.tube([x+s*w*.46,.34,z+t*d*.31],[x+s*w*.55,.34,z+t*d*.31],.34,.34,rubber,12);m.tube([x+s*w*.55,.34,z+t*d*.31],[x+s*w*.56,.34,z+t*d*.31],.17,.17,steel,10);box(x+s*w*.45,.45,z+t*d*.48,.30,.15,.10,c(t<0?'a99e7f':'92413a',43));}box(x+s*w*.45,.94,z-.25,.035,.35,.85,glass);}box(x,.32,z-d/2-.03,w*.9,.12,.13,steel);box(x,.36,z+d/2+.03,.45,.12,.04,paper);}
  else if(type==='board'){for(const s of [-1,1])box(x+s*.65,0,z,.12,2,.12,wood);box(x,.94,z,w,1,.19,wood);box(x,1.04,z-.12,w-.16,.8,.025,paper);for(let j=0;j<4;j++)box(x-.51+j*.34,1.18,z-.145,.25,.38,.015,c(['b7ac94','c8c0a3','928978','c7b69a'][j],41));}
  else if(type==='grave'){box(x,0,z,w,.17,d,stone);box(x,.17,z,w-.11,.13,d-.12,c('777368',40));box(x,.30,z+d*.38,w*.76,b.variant===1?.71:.55,.18,trim);if(b.variant!==0){const mat=b.variant===1?steel:trim;box(x,.72,z+d*.38,.13,.65,.13,mat);box(x,1.10,z+d*.38,.53,.13,.13,mat);}box(x,.31,z-.57,.15,.16,.15,c('6d4e3e',43));}
  else {box(x,0,z,w,h,d,stone);box(x,h,z,w+.14,.12,d+.14,trim);if(type==='pillar')box(x,h+.12,z,w*.64,.22,d*.64,stone);}
 }
 // Small tufts along the cemetery boundary; open central aisle stays clear.
 for(let i=0;i<34;i++){const x=i%2?-27.45:-18.55,z=80+(i%17)*.95;for(let j=0;j<3;j++){const a=x+(j-1)*.07; m.tri([a-.045,.06,z],[a+.04,.06,z+.035],[a+(j-1)*.05,.17+(i%4)*.045,z+.02],c('4d5941',3));}}
 // Gate header kept above walking clearance; no invisible barrier across opening.
 box(-23,2.27,79,3.55,.19,.22,steel);for(let i=0;i<7;i++)box(-24.44+i*.48,2.46,79,.07,.31,.07,steel);
}
