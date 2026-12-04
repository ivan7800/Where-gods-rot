// RC18: authored field station and fictional signal sequence (not a real electrical procedure).
export const repeaterBuildings=[{x:17,z:188,w:9,d:8,h:4.2,type:'house'}];
export const repeaterRoutes=[{id:'repeater-road',width:1.35,surface:'gravel',nodes:[[0,176],[7,178],[13,180],[17,182]]}];
export const repeaterSites=[
{id:'repeater-board',x:7,z:178,label:'Repetidor · orden 96-113',text:'El registro de mantenimiento no menciona ningún corte eléctrico. Protocolo ficticio: pulsa primero el generador y después el receptor de la sala. Escucha 107.9 MHz. No corras si ves al Desollado: distingue mejor el movimiento rápido.'},
{id:'repeater-generator',x:23,z:182,label:'Generador de emergencia',text:'El indicador se enciende sin combustible. El receptor del interior empieza a emitir pulsos.'}
];
export const repeaterRoomDefs=[['repeater-control','Repetidor · sala de control',17,188,9,8,4.2,'control',[['desk',-2.6,1.9,1.65,.85],['cabinet',3,2.4,1.3,.75],['tv',2.7,-1.7,1.2,.65]],[0,2.4],'Grabación 96-113','La cinta registra tu llegada al valle diecisiete años antes de que ocurra. El receptor marca 107.9 MHz. La voz dice: no soy tu hermano; soy el recuerdo que te dejaron.']];
export const repeaterOrder=['repeater-generator','inside-repeater-control'];
export const repeaterProps=[{x:24,z:182,w:1,d:1.2,h:1.1},{x:25,z:190,w:2.4,d:2.4,h:.5}];
export const repeaterReady=s=>s.campaignCleared>=6&&s.transmitter===2&&['repeater-board',...repeaterOrder].every(id=>s.found.includes(id));
export function repeaterInteract(s,p){if(!repeaterOrder.includes(p.id))return p;if(s.campaignCleared<6||!s.found.includes('repeater-board')||!s.inventory.tool)return {...p,text:'Completa Sant Bernat, lee la orden y conserva el multímetro.'};if(s.transmitter===2)return p;if(p.id!==repeaterOrder[s.transmitter]){s.transmitter=0;return {...p,text:'El receptor pierde la señal. Vuelve al generador.'};}s.transmitter++;s.noise={x:s.x,z:s.z,radius:12,ttl:1.4};return {...p,text:p.text+` (${s.transmitter}/2)`};}
export function dressRepeater(m,c){const metal=c('707976',43),rust=c('80614e',43),dark=c('303d3b',43);m.box(24,0,182,1,1.1,1.2,metal);m.box(24,.78,181.38,.55,.18,.05,dark);m.box(25,0,190,2.4,.5,2.4,c('82796b',40));for(const dx of [-.8,.8])for(const dz of [-.8,.8]){m.tube([25+dx,.5,190+dz],[25+dx*.2,13,190+dz*.2],.085,.06,metal,4);for(let y=1;y<12;y+=2){const f=1-y/16,g=1-(y+2)/16;m.tube([25+dx*f,y,190+dz*f],[25-dx*g,y+2,190+dz*g],.04,.04,rust,4);}}for(let y=2;y<13;y+=2){const r=.8*(1-y/16);m.box(25,y,190,r*2,.07,.07,metal);m.box(25,y,190,.07,.07,r*2,metal);}m.box(25,13,190,.12,2,.12,metal);m.box(25,14.4,190,3,.1,.1,metal);
 // Directional antenna above the existing mast footprint.
 for(let i=0;i<5;i++){
  const span=1.6-i*.22;
  m.box(24+i*.48,14.5,190,.07,.07,span,metal);
 }
 m.box(25,15,190,.22,.22,.22,c('a84634',9));}
