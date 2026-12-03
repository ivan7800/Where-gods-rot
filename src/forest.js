// RC14: authored ritual trail. Data is shared by collision, geometry and campaign.
export const forestRoutes=[
 {id:'deep-forest',width:1.15,surface:'trail',nodes:[[-52,84],[-48,84],[-46,91],[-49,100],[-58,105],[-61,115],[-55,125],[-61,135]]},
 {id:'ritual-loop',width:.85,surface:'trail',nodes:[[-58,105],[-66,108],[-67,119],[-61,126],[-55,125]]}
];
export const forestSites=[
 {id:'forest-tablet',x:-49,z:100,label:'Piedra de los tres signos',text:'Tres signos tallados: de lo que crece bajo tierra nace lo que sostiene al cuerpo; solo después suena el bronce. No respondas a ninguna voz que pronuncie tu nombre. La Hilandera no tiene ojos: oye el crujido de las ramas. Camina despacio.'},
 {id:'ritual-root',x:-66,z:108,label:'Signo de la raíz',text:'La corteza está tibia. Una vibración recorre el suelo.'},
 {id:'ritual-bone',x:-67,z:119,label:'Signo del hueso',text:'Una piedra blanca, pulida por manos que no recuerdas.'},
 {id:'ritual-bell',x:-55,z:125,label:'Signo de la campana',text:'La campana no tiene badajo. Aun así, suena.'},
 {id:'forest-altar',x:-61,z:135,label:'Altar de las voces',text:'88.1 MHz. En el reverso de la losa: SANATORI. No abras la puerta si te llaman por tu nombre.'}
];
export const ritualOrder=['ritual-root','ritual-bone','ritual-bell'];
export const forestProps=[
 {x:-49,z:102,w:1.35,d:.55,h:1.45}, {x:-69,z:110,w:.75,d:.7,h:1.4},
 {x:-69,z:119,w:.7,d:.7,h:1.25}, {x:-55,z:127,w:.8,d:.8,h:1.8},
 {x:-61,z:137,w:2.4,d:1.1,h:.85}, {x:-65,z:137,w:.65,d:.65,h:2.1},
 {x:-57,z:137,w:.65,d:.65,h:1.8}, {x:-64,z:140,w:3,d:.5,h:1.2}, {x:-58,z:140,w:3,d:.5,h:1.1}
];
export function ritualInteract(s,p){
 if(!ritualOrder.includes(p.id))return p;
 if(!s.found.includes('forest-tablet'))return {...p,text:'No entiendes el signo. Busca una inscripción al comienzo del sendero.'};
 if(s.ritual===3)return {...p,text:'El signo permanece en silencio.'};
 if(p.id!==ritualOrder[s.ritual]){s.ritual=0;s.noise={x:s.x,z:s.z,radius:14,ttl:1.6};return {...p,text:'El sonido se rompe. Los tres signos se apagan. Vuelve a empezar en la raíz.'};}
 s.ritual++;s.noise={x:s.x,z:s.z,radius:8,ttl:1.2};return {...p,text:p.text+` (${s.ritual}/3 signos activados.)`};
}
