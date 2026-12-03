import {veilSites} from './veil-data.js';
import {guardianSites,guardianVisible} from './guardian-data.js';
import {exitSite,endingVisible} from './ending.js';
import {lastSites,lastVisible} from './last-memory.js';
import {primordialRoutes,primordialSites,primordialProps,primordialFlat} from './primordial-data.js';
import {motherRoutes,motherSites,motherFlat} from './mother-data.js';
import {cavernBuildings,cavernRoutes,cavernSites,cavernFlat} from './cavern.js';
import {mineBuildings,mineRoutes,mineSites,mineFlat} from './mine.js';
import {memorySites,memoryVisible} from './memory.js';
import {repeaterBuildings,repeaterRoutes,repeaterSites,repeaterProps} from './repeater.js';
import {monasteryBuildings,monasteryRoutes,monasterySites,monasteryProps} from './monastery.js';
import {lake,lakeRoutes,lakeSites,lakeProps,lakeBlocked,lakeTerrain,onPier} from './lake.js';
import {hospitalBuildings,hospitalRoutes,hospitalSites} from './sanatorium.js';
import {forestRoutes,forestSites,forestProps} from './forest.js';
import {roomFor,roomBlocked,roomAt,interiorSites} from './interiors.js';
import {villageBuildings,villageProps,villageSites,villageBlocked,villageSurface,villageTreeExcluded,villageFlatten} from './village.js';
// Authored opening area. World units are metres, north is +z.
export const bounds={minX:-76,maxX:76,minZ:-12,maxZ:198};
export const roadX=z=>2.8*Math.sin(z*.054);
// Hand-authored branches and clearings; only decorative foliage is scattered.
export const routes=[
 {id:'gas-road',width:2.1,surface:'gravel',nodes:[[1.8,12],[10,15],[19,19],[27,23],[36,25],[46,31],[56,39]]},
 {id:'old-forest',width:1.75,surface:'gravel',nodes:[[2.5,23],[-7,24],[-17,27],[-28,33],[-37,39],[-45,49]]},
 {id:'shrine-trail',width:.85,surface:'trail',nodes:[[-45,49],[-51,56],[-55,65],[-57,76],[-52,84]]},
 {id:'overlook',width:1.4,surface:'gravel',nodes:[[2.7,119],[12,121],[24,125],[34,131],[45,136]]},
 {id:'masia-east',width:1.6,surface:'gravel',nodes:[[2.7,151],[12,153],[22,155],[32,155]]},
 {id:'masia-west',width:1.2,surface:'trail',nodes:[[-.9,168],[-12,169],[-23,174],[-32,176]]},...forestRoutes,...hospitalRoutes,...lakeRoutes,...monasteryRoutes,...repeaterRoutes,...mineRoutes,...cavernRoutes,...motherRoutes,...primordialRoutes
];
export function segmentDistance(x,z,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz);}
export function routeDistance(x,z,r){return Math.min(...r.nodes.slice(1).map((b,i)=>segmentDistance(x,z,r.nodes[i],b)));}
export const sites=[{id:'fuel',x:32,z:28,label:'Gasolinera · recibo',text:'28/11/1996 · 03:17. El recibo lleva tu matrícula. No has repostado aquí.'},{id:'forest',x:-39,z:41,label:'Cruz del bosque',text:'La corteza de los árboles está marcada con diecisiete cortes. Uno todavía rezuma resina. Una chapa dice 91.7 MHz.'},{id:'shrine',x:-52,z:84,label:'Oratorio de piedra',text:'La hornacina conserva una fotografía de dos niños. Reconoces tu abrigo. El rostro de tu hermano está raspado.'},{id:'overlook',x:43,z:136,label:'Mirador · aviso de protección civil',text:'El valle no aparece en la cartografía de emergencia. Prohibido bajar si se escucha una campana.'}];
export const farmSites=[{id:'farm-post',x:10,z:153,label:'Camino de las masías · buzón',text:'Tres cartas sin abrir. Mercè escribe que todos los vecinos fueron llamados a la era el día 17. La última carta lleva fecha de 1979.'},{id:'farm-well',x:-40,z:178,label:'Pozo de Cal Freixe',text:'En el brocal, diecisiete marcas y una cinta roja. El agua refleja una casa que ya no existe.'}];
export const props=[{x:32,z:32,w:9,d:5,h:3.4,type:'station'},{x:28,z:26.6,w:.22,d:.22,h:2.7,type:'post'},{x:36,z:26.6,w:.22,d:.22,h:2.7,type:'post'},{x:27.5,z:28,w:.7,d:.7,h:1.3,type:'pump'},{x:29.5,z:28,w:.7,d:.7,h:1.3,type:'pump'},{x:-52,z:87,w:3.1,d:2.5,h:2.6,type:'shrine'},{x:-40.5,z:42.5,w:.35,d:.35,h:2.1,type:'cross'},{x:46,z:136,w:.8,d:3.6,h:.65,type:'parapet'},{x:45,z:139,w:3.2,d:.8,h:.65,type:'parapet'}];
export const height=(x,z)=>{const a=Math.max(0,Math.abs(x-roadX(z))-(z>26&&z<105?23:12));let h=Math.min(9,a*.095)*(1+.40*Math.sin(z*.065+x*.07));let near=Math.min(...routes.map(r=>Math.max(0,routeDistance(x,z,r)-r.width-1.6)),...[...sites,...farmSites,...forestSites,...hospitalSites,...hospitalBuildings,...lakeSites,...monasterySites,...monasteryBuildings,...monasteryProps,...repeaterSites,...repeaterBuildings,...repeaterProps,{x:32,z:162},{x:-32,z:183}].map(p=>Math.max(0,Math.hypot(x-p.x,z-p.z)-8)));return onPier(x,z)?0:lakeTerrain(x,z,h*Math.min(1,near/8)*villageFlatten(x,z)*mineFlat(x,z)*cavernFlat(x,z)*motherFlat(x,z)*primordialFlat(x,z));};
export function surfaceAt(x,z){if(Math.abs(x-roadX(z))<2.8)return 'asphalt';return villageSurface(x,z)||routes.some(r=>routeDistance(x,z,r)<r.width+.45)?'gravel':'forest';}
export const buildings=[
 {x:-10,z:52,w:8,d:10,h:5.7,type:'house'}, {x:10,z:56,w:7,d:9,h:4.7,type:'house'},
 {x:-12,z:67,w:8,d:9,h:5.3,type:'house'}, {x:12,z:72,w:9,d:10,h:6,type:'house'},
 {x:-10,z:87,w:9,d:13,h:6,type:'church'}, {x:16,z:91,w:8,d:9,h:4.6,type:'house'},
 {x:10,z:34,w:5,d:5,h:3.1,type:'hut'},
 {x:32,z:162,w:10,d:9,h:5.2,type:'house'}, {x:-32,z:183,w:9,d:8,h:4.6,type:'house'},...hospitalBuildings,...monasteryBuildings,...repeaterBuildings,...mineBuildings,...cavernBuildings];
export const points=[
 {id:'sign',x:4.8,z:14,label:'Señal de carretera',text:'VALL NEGRA · 2 km. Alguien ha tachado el nombre con una navaja.'},
 {id:'notice',x:6.7,z:30,label:'Aviso de mantenimiento',text:'Orden 96-113. Repetidor sin servicio desde las 03:17. No acceder al bosque sin autorización.'},
 {id:'phone',x:-5.5,z:55,label:'Teléfono público',text:'No hay tono. Sin embargo, al acercar el auricular, oyes a un niño contar hasta diecisiete.'},
 {id:'church',x:-10,z:79.5,label:'Puerta de la iglesia',text:'En la madera hay diecisiete nombres. El último es el de tu hermano. Desde dentro, alguien llama tres veces.'}
];
const random=(()=>{let s=962117;return()=>((s=Math.imul(s,1664525)+1013904223|0)>>>0)/4294967296})();
export const trees=[];
for(let i=0;i<530;i++){let x=-53+random()*106,z=-9+random()*120;let h=5+random()*7;if(Math.abs(x-roadX(z))<9||buildings.some(b=>Math.abs(x-b.x)<b.w/2+3&&Math.abs(z-b.z)<b.d/2+3)||points.some(p=>Math.hypot(x-p.x,z-p.z)<3))continue;const variant=random();if(routes.some(r=>routeDistance(x,z,r)<r.width+2)||sites.some(p=>Math.hypot(x-p.x,z-p.z)<8))continue;trees.push({x,z,h,variant});}
// Extend the forest beyond the old bounds, without moving existing trees.
for(let i=0;i<180;i++){const x=-75+random()*150,z=-9+random()*157,h=5+random()*7,variant=random();if(Math.abs(x)<54&&z<112||Math.abs(x-roadX(z))<8||routes.some(r=>routeDistance(x,z,r)<r.width+2)||sites.some(p=>Math.hypot(x-p.x,z-p.z)<8))continue;trees.push({x,z,h,variant});}
for(let i=trees.length-1;i>=0;i--)if(villageTreeExcluded(trees[i].x,trees[i].z))trees.splice(i,1);
// Only scatter decorative trees in the new northern sector; keep authored approaches clear.
for(let i=0;i<120;i++){const x=-74+random()*148,z=150+random()*47,h=5+random()*7,variant=random();if(Math.abs(x-roadX(z))<8||routes.some(r=>routeDistance(x,z,r)<r.width+2)||buildings.some(b=>Math.abs(x-b.x)<b.w/2+4&&Math.abs(z-b.z)<b.d/2+4)||farmSites.some(p=>Math.hypot(x-p.x,z-p.z)<5))continue;trees.push({x,z,h,variant});}
// Walls and well are collidable, separate from the investigation approaches.
export const farmProps=[{x:27,z:154,w:5,d:.5,h:.85},{x:37,z:154,w:5,d:.5,h:.85},{x:-37,z:175,w:4,d:.5,h:.75},{x:-40,z:180,w:1.45,d:1.45,h:.85}];
// Keep the entire ritual clearing and patrol corridor free of decorative trunks.
for(let i=trees.length-1;i>=0;i--){const t=trees[i];if(t.x<-43&&t.z>93&&t.z<145&&(forestRoutes.some(r=>routeDistance(t.x,t.z,r)<r.width+2)||forestSites.some(p=>Math.hypot(t.x-p.x,t.z-p.z)<4)||forestProps.some(p=>Math.hypot(t.x-p.x,t.z-p.z)<3)))trees.splice(i,1);}
// Clear the new courtyard and approaches of scattered foliage.
for(let i=trees.length-1;i>=0;i--){const t=trees[i];if(t.x>=38&&t.z>=153&&(hospitalRoutes.some(r=>routeDistance(t.x,t.z,r)<r.width+3)||hospitalBuildings.some(b=>Math.abs(t.x-b.x)<b.w/2+4&&Math.abs(t.z-b.z)<b.d/2+4)||hospitalSites.some(p=>Math.hypot(t.x-p.x,t.z-p.z)<4)))trees.splice(i,1);}
for(let i=trees.length-1;i>=0;i--){const t=trees[i];if(t.x>=42&&t.x<=73&&t.z>=46&&t.z<=105&&(lakeBlocked(t.x,t.z,2)||onPier(t.x,t.z,-2)||lakeRoutes.some(r=>routeDistance(t.x,t.z,r)<r.width+2)||lakeSites.some(p=>Math.hypot(t.x-p.x,t.z-p.z)<3)||lakeProps.some(p=>Math.abs(t.x-p.x)<p.w/2+2&&Math.abs(t.z-p.z)<p.d/2+2)))trees.splice(i,1);}
for(let i=trees.length-1;i>=0;i--){const t=trees[i];if(monasteryRoutes.some(r=>routeDistance(t.x,t.z,r)<r.width+2)||[...monasteryBuildings,...monasteryProps,...repeaterProps].some(b=>Math.abs(t.x-b.x)<b.w/2+3&&Math.abs(t.z-b.z)<b.d/2+3)||monasterySites.some(p=>Math.hypot(t.x-p.x,t.z-p.z)<3))trees.splice(i,1);}
for(let i=trees.length-1;i>=0;i--){const t=trees[i];if(repeaterRoutes.some(r=>routeDistance(t.x,t.z,r)<r.width+2)||[...repeaterBuildings,...repeaterProps].some(b=>Math.abs(t.x-b.x)<b.w/2+3&&Math.abs(t.z-b.z)<b.d/2+3)||repeaterSites.some(p=>Math.hypot(t.x-p.x,t.z-p.z)<3))trees.splice(i,1);}
for(let i=trees.length-1;i>=0;i--){const t=trees[i];if(mineFlat(t.x,t.z)<.7||mineRoutes.some(r=>routeDistance(t.x,t.z,r)<r.width+2)||mineSites.some(p=>Math.hypot(t.x-p.x,t.z-p.z)<3))trees.splice(i,1);}
for(let i=trees.length-1;i>=0;i--){const t=trees[i];if(cavernFlat(t.x,t.z)<.7||cavernRoutes.some(r=>routeDistance(t.x,t.z,r)<r.width+2))trees.splice(i,1);}
for(let i=trees.length-1;i>=0;i--){const t=trees[i];if(motherFlat(t.x,t.z)<.7||motherRoutes.some(r=>routeDistance(t.x,t.z,r)<r.width+2))trees.splice(i,1);}
for(let i=trees.length-1;i>=0;i--){const t=trees[i];if(primordialFlat(t.x,t.z)<.7||primordialRoutes.some(r=>routeDistance(t.x,t.z,r)<r.width+2))trees.splice(i,1);}
export const walls=[];
for(let z=40;z<102;z+=3)for(const x of [-4.6,4.6])if(z%9!==1)walls.push({x,z,w:.46,d:2.9});
export function blocked(x,z,r=.29,doors=[]){return !Number.isFinite(x)||!Number.isFinite(z)||x<bounds.minX+r||x>bounds.maxX-r||z<bounds.minZ+r||z>bounds.maxZ-r||lakeBlocked(x,z,r)||villageBlocked(x,z,r,doors)||buildings.some(b=>roomFor(b)?roomBlocked(roomFor(b),x,z,r,doors):Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.d/2+r)||props.some(b=>roomFor(b)?roomBlocked(roomFor(b),x,z,r,doors):Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.d/2+r)||[...farmProps,...forestProps,...lakeProps,...monasteryProps,...repeaterProps,...primordialProps].some(b=>Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.d/2+r)||walls.some(b=>Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.d/2+r)||trees.some(t=>Math.hypot(x-t.x,z-t.z)<.28+r);}
export const discoveries=[...sites,...farmSites,...forestSites,...hospitalSites,...lakeSites,...monasterySites,...repeaterSites,...memorySites,...mineSites,...cavernSites,...motherSites,...primordialSites,...lastSites,...guardianSites,...veilSites,exitSite,...villageSites,...interiorSites];
export function nearestPoint(s){return [...points,...discoveries].filter(p=>guardianVisible(s,p)&&endingVisible(s,p)&&lastVisible(s,p)&&memoryVisible(s,p)&&(!p.room||!['mine','cavern'].includes(p.room)||[.2,.4,.6,.8].every(t=>!blocked(s.x+(p.x-s.x)*t,s.z+(p.z-s.z)*t,.05,s.doors)))&&Math.hypot(p.x-s.x,p.z-s.z)<2.5&&(p.room?roomAt(s.x,s.z)?.id===p.room:!roomAt(s.x,s.z))).sort((a,b)=>Math.hypot(a.x-s.x,a.z-s.z)-Math.hypot(b.x-s.x,b.z-s.z))[0]??null;}
