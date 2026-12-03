// RC20: covered mine adit in the shared ground-plane world.
export const mineBuildings=[{x:-61,z:22,w:12,d:26,h:3.4,type:'mine'}];
export const mineRoutes=[{id:'mine-road',width:1.15,surface:'trail',nodes:[[-17,27],[-27,20],[-40,12],[-52,7],[-61,7.5]]}];
export const mineSites=[{id:'mine-board',x:-61,z:6,label:'Mina 17 · aviso',text:'Turno de noche. Primero libera el freno junto a la vía izquierda; después gira el cabrestante de la galería del fondo. La veta responde a 96.3 MHz. No golpees de frente al Calcinado: espera a que termine el ataque o busca su espalda.'},{id:'mine-brake',x:-65,z:17,room:'mine',label:'Freno de la vagoneta',text:'El freno cede. La cadena tira de algo al otro lado de la roca.'}];
export const mineRoomDefs=[['mine','Mina 17 · galerías',-61,22,12,26,3.4,'mine',[['cabinet',-4,9,1.3,.75],['desk',4,-9,1.5,.75]],[4,10],'Cabrestante y veta','El cabrestante libera una placa con fecha de 1979. Debajo hay huellas de manos que nunca tocaron la superficie. 96.3 MHz.']];
export const minePartitions=[{x:-61,z:19,w:.34,d:10.4},{x:-61,z:29,w:.34,d:4.4}];
export const mineObstacles=[{x:-66.3,z:17,w:.75,d:.8},{x:-57,z:33.45,w:1,d:.65},{x:-63.4,z:14,w:.9,d:1.4},...[-65,-57].flatMap(x=>[12,16,20,24,28,32].flatMap(z=>[-1.6,1.6].map(dx=>({x:x+dx,z,w:.18,d:.20}))))];
export const mineOrder=['mine-brake','inside-mine'];
export const mineReady=s=>s.campaignCleared>=8&&s.winch===2&&['mine-board',...mineOrder].every(id=>s.found.includes(id));
export function mineInteract(s,p){if(!mineOrder.includes(p.id))return p;if(s.campaignCleared<8||!s.found.includes('mine-board'))return {...p,text:'Completa el recuerdo y lee el aviso exterior.'};if(s.winch===2||mineOrder.indexOf(p.id)<s.winch)return p;if(p.id!==mineOrder[s.winch])return {...p,text:'El mecanismo sigue bloqueado. Libera primero el freno de la vía izquierda.'};s.winch++;s.noise={x:s.x,z:s.z,radius:14,ttl:1.5};return {...p,text:p.text+` (${s.winch}/2)`};}
export function mineFlat(x,z){return Math.max(0,Math.min(1,Math.max(Math.abs(x+61)-7,Math.abs(z-22)-14)/5));}
export function dressMine(m,c){const rock=c('514d45',56),beam=c('514033',44),steel=c('77736a',43),rust=c('775446',43),amber=c('b88e55',9);
 for(const x of [-65,-57]){for(const z of [12,16,20,24,28,32]){for(const dx of [-1.6,1.6])m.box(x+dx,0,z,.18,2.7,.20,beam);m.box(x,2.52,z,3.6,.24,.25,beam);}for(const dx of [-.42,.42])m.box(x+dx,.075,22,.07,.07,22,steel);for(let z=11;z<33;z+=.85)m.box(x,.045,z,1.2,.045,.15,beam);}
 // Low-poly rock faces and caps surround the covered adit; supports and rails are visual details.
 for(const x of [-67.5,-54.5])for(let z=10;z<35;z+=4)m.tube([x,0,z],[x+.1,3.7,z+.5],1.2,.45,rock,5);
 m.box(-66.3,.10,17,.75,.30,.8,rust);m.tube([-66.3,.40,17],[-66.5,.95,17.2],.04,.04,steel,5);
 m.box(-57,.1,33.45,1,.45,.65,rust);m.tube([-57.4,.65,33.45],[-56.6,.65,33.45],.28,.28,steel,8);m.box(-57,2.35,31,.38,.16,.28,amber);
 m.box(-61,2.45,8.7,2.5,.40,.22,beam);m.box(-62.4,0,6,.12,1.5,.12,beam);m.box(-62.4,1.16,6,.85,.39,.14,rock);m.box(-63.4,.10,14,.9,.55,1.4,rust);for(const z of [13.5,14.5])m.tube([-63.85,.15,z],[-62.95,.15,z],.17,.17,steel,6);
}
