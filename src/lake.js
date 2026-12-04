// RC16: authored reservoir, dry shore and narrow wooden pier. No swimming.
export const lake={minX:50,maxX:70,minZ:76,maxZ:100};
export const pier={minX:47,maxX:63,minZ:82.5,maxZ:85.5};
const inside=(b,x,z,r=0)=>x>=b.minX+r&&x<=b.maxX-r&&z>=b.minZ+r&&z<=b.maxZ-r;
export const onPier=(x,z,r=0)=>inside(pier,x,z,r);
export const lakeBlocked=(x,z,r=.29)=>inside(lake,x,z,-r)&&!onPier(x,z,r);
export function lakeTerrain(x,z,h){if(inside(lake,x,z))return -.6;const d=Math.hypot(Math.max(lake.minX-x,0,x-lake.maxX),Math.max(lake.minZ-z,0,z-lake.maxZ));return h*Math.min(1,d/5);}
export const lakeRoutes=[{id:'lake-shore',width:1.15,surface:'gravel',nodes:[[56,39],[50,50],[45,62],[45,70],[45,84],[45,94],[47,102]]},{id:'lake-pier',width:1.3,surface:'trail',nodes:[[45,84],[62,84]]}];
export const lakeSites=[
{id:'lake-board',x:45,z:70,label:'Embalse de Vall Negra · aviso',text:'Compuertas de prueba. Primero la orilla (I), luego el embarcadero (II). Si la aguja llega a cero, escucha 103.1 MHz al final de la pasarela.'},
{id:'lake-valve-a',x:45,z:94,label:'Compuerta I · orilla',text:'La primera rueda gira. Bajo el agua suena un golpe.'},
{id:'lake-valve-b',x:58,z:84,label:'Compuerta II · embarcadero',text:'La segunda rueda gira. El manómetro señala cero.'},
{id:'lake-bell',x:62,z:84,label:'La campana sumergida',text:'Una campana surge de la oscuridad. En el metal se lee: MONESTIR. La voz de la cinta sale de debajo de tus pies.'}];
export const lakeOrder=['lake-valve-a','lake-valve-b'];
export const lakeProps=[{x:47,z:94,w:1.1,d:1.1,h:1.0},{x:58,z:85.15,w:.32,d:.32,h:1.1},{x:47,z:70,w:.2,d:.2,h:1.8},{x:65,z:77,w:8,d:.8,h:1.2}];
export const lakeReady=s=>s.campaignCleared>=4&&s.sluice===2&&lakeSites.every(p=>s.found.includes(p.id));
export function lakeInteract(s,p){if(p.id==='lake-bell'&&s.sluice!==2)return {...p,text:'La campana sigue sumergida. El manómetro aún no marca cero.'};if(!lakeOrder.includes(p.id))return p;if(s.campaignCleared<4||!s.found.includes('lake-board'))return {...p,text:'La rueda no responde. Termina el sanatorio y lee el aviso.'};if(s.sluice===2)return {...p,text:'La compuerta ya está calibrada.'};if(p.id!==lakeOrder[s.sluice]){s.sluice=0;s.noise={x:s.x,z:s.z,radius:14,ttl:1.6};return {...p,text:'El mecanismo se atasca. Vuelve a la compuerta I.'};}s.sluice++;s.noise={x:s.x,z:s.z,radius:10,ttl:1.5};return {...p,text:p.text+` (${s.sluice}/2)`};}
export function dressLake(m,color){const a=lake,b=pier;// Gauge on the outer face of the pier, readable from shore.
 const enamel=color('d0c3a2',50), ink=color('393c36',50);
 m.box(58.5,-.4,82.44,.24,2.4,.08,enamel);
 for(let mark=0;mark<8;mark++)
  m.box(58.48,mark*.25,82.392,mark%2===0?.19:.10,.045,.02,ink);
 const water=color('29474c',55),wood=color('594536',46),stone=color('77796b',40),metal=color('655e50',43);m.quad([a.minX,-.12,a.minZ],[a.minX,-.12,a.maxZ],[a.maxX,-.12,a.maxZ],[a.maxX,-.12,a.minZ],water);for(let x=b.minX+.2;x<b.maxX;x+=.4)m.box(x,-.06,84,.385,.12,3,wood);for(let x=48;x<=62;x+=3.5)for(const z of [82.45,85.55])m.box(x,-.5,z,.16,1.3,.16,wood);for(const p of lakeProps){const y=p.z===77?-.55:0;m.box(p.x,y,p.z,p.w,p.h,p.d,p.z===77?stone:metal);}for(const [x,z] of [[47,94],[58,85.15]]){m.tube([x,1.04,z-.16],[x,1.04,z+.16],.28,.28,metal,8);m.tube([x-.31,1.04,z],[x+.31,1.04,z],.035,.035,wood,6);}m.box(47,1.3,70,1.3,.52,.15,wood);m.tube([65,-.34,84],[65,.35,84],.74,.35,color('736b49',43),10);m.tube([65,.35,84],[65,.54,84],.35,.17,metal,8);m.box(65,.54,84,.14,.23,.14,metal);for(let i=0;i<24;i++){const x=50.4+(i*7%19),z=76.3+(i*11%23);if(onPier(x,z,.1))continue;m.tube([x,-.55,z],[x+.12,.35+(i%4)*.11,z],.045,.012,color('555c3f',3),4);}}
