import {veilPickups} from './veil-data.js';
// RC07: finite resources, authored pickups, no random loot or external dependencies.
import {roomAt} from './interiors.js';
import {blocked} from './world.js';
export const CAPACITY=8;
export const items=Object.freeze({bar:{name:'Palanca',description:'Herramienta de defensa. Selecciona para equipar o guardar.',max:1},revolver:{name:'Revólver',description:'Defensa a distancia. Selecciona para equipar o guardar.',max:1},ammo:{name:'Cartucho',description:'R recarga un cartucho del inventario.',max:6},stone:{name:'Piedra',description:'T crea una distracción sonora.',max:3},battery:{name:'Pilas LR20',description:'Una pareja de pilas nuevas. Recarga la linterna.',max:3},medkit:{name:'Botiquín',description:'Cura 45 puntos de salud.',max:2},water:{name:'Cantimplora',description:'Recupera 60 puntos de resistencia.',max:2},key:{name:'Llave del repetidor',description:'Llave de servicio 96-113. Permite abrir el cuadro de servicio de la rectoría.',max:1},tool:{name:'Multímetro',description:'Instrumento de Daniel. Permite calibrar el cuadro de servicio de la rectoría.',max:1}});
export const pickups=Object.freeze([
{id:'road-battery',type:'battery',x:1.1,z:4},
{id:'station-medkit',type:'medkit',x:33.9,z:31.3,room:'station'},
{id:'station-battery',type:'battery',x:33.9,z:32.4,room:'station'},
{id:'vilar-water',type:'water',x:-8.5,z:54.0,room:'house-a'},
{id:'shop-battery',type:'battery',x:24.35,z:54.7,room:'shop'},
{id:'bar-water',type:'water',x:24.4,z:74.25,room:'bar'},
{id:'rectory-key',type:'key',x:-21.6,z:104.4,room:'rectory'},
{id:'church-medkit',type:'medkit',x:-10,z:90.35,room:'church'},
{id:'forest-battery',type:'battery',x:-39,z:41},
{id:'road-bar',type:'bar',x:-1.1,z:4},
{id:'station-revolver',type:'revolver',x:33.9,z:33.4,room:'station'},
{id:'station-ammo-a',type:'ammo',x:32.7,z:31.3,room:'station'},
{id:'station-ammo-b',type:'ammo',x:33.9,z:34,room:'station'},
{id:'vilar-ammo',type:'ammo',x:-8.5,z:55.1,room:'house-a'},
{id:'road-stone',type:'stone',x:1.2,z:8},
{id:'forest-stone',type:'stone',x:-37,z:39},
{id:'roure-battery',type:'battery',x:34,z:164.6,room:'masia-roure'},
{id:'roure-water',type:'water',x:30,z:160,room:'masia-roure'},
{id:'freixe-medkit',type:'medkit',x:-30.5,z:185.2,room:'masia-freixe'},
{id:'deep-battery',type:'battery',x:-58,z:105},
{id:'deep-stone',type:'stone',x:-61,z:126},
{id:'hospital-medkit',type:'medkit',x:48,z:175,room:'hospital-a'},
{id:'hospital-battery',type:'battery',x:65,z:188,room:'hospital-b'},
{id:'lake-battery',type:'battery',x:45,z:72},
{id:'lake-medkit',type:'medkit',x:45,z:96},
{id:'monastery-battery',type:'battery',x:-20,z:132.7,room:'monastery-library'},
{id:'repeater-battery',type:'battery',x:18.3,z:190.4,room:'repeater-control'},
{id:'cavern-battery',type:'battery',x:-65.6,z:42,room:'cavern'},
{id:'mine-battery',type:'battery',x:-64,z:12,room:'mine'},
{id:'mine-medkit',type:'medkit',x:-58,z:28,room:'mine'},
{id:'monastery-water',type:'water',x:-36,z:136,room:'monastery-chapel'},
// Finite optional expedition caches: placed away from mandatory documents.
{id:'rc30-lake-ammo',type:'ammo',x:44,z:88},
{id:'rc30-monastery-ammo',type:'ammo',x:-18,z:124},
{id:'rc30-repeater-battery',type:'battery',x:15,z:182},
{id:'rc30-mine-ammo',type:'ammo',x:-60,z:5},
{id:'rc30-cavern-battery',type:'battery',x:-55,z:37},
{id:'rc30-mother-medkit',type:'medkit',x:-57,z:145},
{id:'rc30-witness-ammo',type:'ammo',x:-70,z:163},
{id:'rc30-witness-medkit',type:'medkit',x:-58,z:171},
...veilPickups
]);
export const safeSites=Object.freeze([{id:'start',name:'Arcén de llegada',x:0,z:0},{id:'vilar',name:'Casa de los Vilar',x:-8.5,z:54,room:'house-a'},{id:'station',name:'Gasolinera',x:33.9,z:31.3,room:'station'},{id:'roure',name:'Can Roure',x:30,z:160,room:'masia-roure'},{id:'hospital-refuge',name:'Sanatorio · admisión',x:50,z:167,room:'hospital-a'},{id:'mine-refuge',name:'Mina 17 · camino de servicio',x:-53,z:8},{id:'sanctuary-refuge',name:'Sendero de los custodios',x:-68,z:167}]);
export const survivalDefaults=()=>({health:100,stamina:100,charge:100,exhausted:false,inventory:{battery:1,tool:1},collected:[]});
export const essential=id=>id==='key'||id==='tool';
export const usedSlots=s=>Object.entries(s.inventory).reduce((a,[id,n])=>a+(essential(id)?0:n),0);
const clamp=n=>Math.max(0,Math.min(100,n));
function sameRoom(s,p){return (roomAt(s.x,s.z)?.id??null)===(p.room??null);}
function reachable(s,p){if(!sameRoom(s,p))return false;const d=Math.hypot(s.x-p.x,s.z-p.z);if(d>1.6)return false;for(let t=.2;t<1;t+=.2)if(blocked(s.x+(p.x-s.x)*t,s.z+(p.z-s.z)*t,.05,s.doors))return false;return true;}
export function nearPickup(s){if(s.mounted||s.health<=0)return null;return pickups.filter(p=>!s.collected.includes(p.id)&&reachable(s,p)).sort((a,b)=>Math.hypot(s.x-a.x,s.z-a.z)-Math.hypot(s.x-b.x,s.z-b.z))[0]??null;}
export function collect(s){const p=nearPickup(s);if(!p)return 'No hay un objeto al alcance.';if((!essential(p.type)&&usedSlots(s)>=CAPACITY)||(s.inventory[p.type]??0)>=items[p.type].max)return 'Inventario lleno para este objeto. Déjalo aquí por ahora.';s.inventory[p.type]=(s.inventory[p.type]??0)+1;s.collected.push(p.id);return `Recogido: ${items[p.type].name}.`;}
export function useItem(s,id){if(!Object.hasOwn(items,id)||!s.inventory[id]||s.health<=0)return 'Objeto no disponible.';if(id==='battery'){if(s.charge>=99.99)return 'Las pilas aún están llenas.';s.charge=100;}else if(id==='medkit'){if(s.health>=100)return 'No necesitas curarte.';s.health=clamp(s.health+45);}else if(id==='water'){if(s.stamina>=100)return 'No necesitas beber.';s.stamina=clamp(s.stamina+60);if(s.stamina>=25)s.exhausted=false;}else return items[id].description;if(--s.inventory[id]===0)delete s.inventory[id];return `${items[id].name}: utilizado.`;}
export function damage(s,n){if(Number.isFinite(n)&&n>0)s.health=clamp(s.health-n);}
export function toggleTorch(s){if(s.torch){s.torch=false;return 'Linterna apagada.';}if(s.charge<=0&&!s.mounted)return 'Sin pilas. Abre el inventario.';s.torch=true;return 'Luz encendida.';}
export function tickSurvival(s,dt,sprinting=false){if(!Number.isFinite(dt)||dt<=0||s.health<=0)return;dt=Math.min(.05,dt);s.stamina=clamp(s.stamina+(sprinting?-12:8)*dt);if(s.stamina<=0)s.exhausted=true;else if(s.stamina>=25)s.exhausted=false;if(s.torch&&!s.mounted){s.charge=clamp(s.charge-dt/9);if(s.charge<=0)s.torch=false;}}
export const nearSafe=s=>!s.mounted&&s.health>0?safeSites.find(p=>reachable(s,p))??null:null;
export function readSurvival(v){if(!v||![v.health,v.stamina,v.charge].every(n=>Number.isFinite(n)&&n>=0&&n<=100)||typeof v.exhausted!=='boolean'||!v.inventory||typeof v.inventory!=='object'||Array.isArray(v.inventory)||!Array.isArray(v.collected))return null;if(Object.entries(v.inventory).some(([k,n])=>!Object.hasOwn(items,k)||!Number.isInteger(n)||n<1||n>items[k].max)||usedSlots(v)>CAPACITY||v.collected.some(id=>!pickups.some(p=>p.id===id))||new Set(v.collected).size!==v.collected.length)return null;return {health:v.health,stamina:v.stamina,charge:v.charge,exhausted:v.exhausted||v.stamina===0,inventory:{...v.inventory},collected:[...v.collected]};}

// Essential quest objects occupy a separate pocket and cannot be discarded.
export function discard(s,id){if(s.health<=0||!Object.hasOwn(items,id)||!s.inventory[id]||['key','tool'].includes(id))return 'No puedes descartar este objeto.';if(s.weapon===id)s.weapon=null;if(id==='revolver')s.loaded=0;if(--s.inventory[id]===0)delete s.inventory[id];return 'Descartado: '+items[id].name+'. No se puede recuperar.';}
