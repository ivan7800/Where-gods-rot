// RC38: six fixed peripheral encounters and recoverable field notes.
// IDs are stable because wounds and collected objects are saved by ID.
export const veilSpecies=Object.freeze({
 lantern:{name:'El Farolero',hp:76,radius:.34,vision:14,hearing:6,walk:.52,run:2.2,damage:16,reach:1.28,windup:1.03,memory:5},
 widow:{name:'La Viuda',hp:84,radius:.33,vision:13,hearing:7,walk:.58,run:2.65,damage:18,reach:1.36,windup:.88,memory:7},
 leech:{name:'La Sanguijuela',hp:68,radius:.42,vision:9,hearing:11,walk:.68,run:2.45,damage:12,reach:1.2,windup:.82,memory:6},
 chorus:{name:'El Coro',hp:108,radius:.39,vision:6,hearing:20,walk:.48,run:1.95,damage:20,reach:1.42,windup:1.26,memory:11},
 moth:{name:'La Polilla',hp:60,radius:.36,vision:16,hearing:4,walk:.75,run:3.05,damage:11,reach:1.18,windup:.69,memory:4},
 pilgrim:{name:'El Peregrino',hp:130,radius:.42,vision:8,hearing:9,walk:.46,run:1.85,damage:24,reach:1.48,windup:1.42,memory:9}
});
export const veilTactics=Object.freeze({
 lantern:{recover:1.62,arc:.68,scan:1.5,stride:4.7,search:.9,sweep:1.5,ambush:.8},
 widow:{recover:1.08,arc:.86,scan:2.2,stride:5.7,search:1.2,sweep:1.9,ambush:.3},
 leech:{recover:1.21,arc:.96,scan:1.7,stride:6.1,search:1.1,sweep:.7,ambush:.4},
 chorus:{recover:2.02,arc:1.28,scan:.8,stride:3.1,search:.7,sweep:2.5,ambush:1.6},
 moth:{recover:.88,arc:.70,scan:3.2,stride:9.4,search:1.3,sweep:1.7,ambush:0},
 pilgrim:{recover:2.28,arc:.52,scan:1.1,stride:3.7,search:.7,sweep:0,ambush:1.9}
});
export const veilEncounters=Object.freeze([
 {id:'veil-lantern-road',type:'lantern',route:[[-22,22],[-20,24],[-24,24]],yaw:Math.PI},
 {id:'veil-widow-village',type:'widow',route:[[34,87],[36,89],[32,89]],yaw:Math.PI},
 {id:'veil-leech-lake',type:'leech',route:[[38,106],[40,108],[36,108]],yaw:Math.PI},
 {id:'veil-chorus-forest',type:'chorus',route:[[-46,92],[-44,94],[-48,94]],yaw:Math.PI},
 {id:'veil-moth-farm',type:'moth',route:[[-42,160],[-40,162],[-44,162]],yaw:Math.PI},
 {id:'veil-pilgrim-north',type:'pilgrim',route:[[43,186],[45,188],[41,188]],yaw:0}
]);
export const veilSites=Object.freeze([
 {id:'veil-note-lantern',x:-29,z:21,label:'Cuaderno del caminero',text:'28-X-1996. El farol vacío seguía mis pasos. Cuando encendí la linterna se perdió en la cuneta. He dejado pilas junto al cuaderno.'},
 {id:'veil-note-widow',x:34,z:80,label:'Carta sin destinatario',text:'La Viuda se acerca cuando le doy la espalda. Si la miro no se paraliza, pero me distingue peor. Hay un cartucho aquí; no vuelvas por el mismo camino.'},
 {id:'veil-note-leech',x:37,z:114,label:'Nota del pescador',text:'No fue el agua lo que me agotó. La Sanguijuela me dejó las piernas sin fuerzas. Guarda agua para recuperar el aliento.'},
 {id:'veil-note-chorus',x:-53,z:91,label:'Cinta de ensayo',text:'El Coro confundió una piedra con nuestros pasos. Incluso una distracción lejana lo atrae. Hay un cartucho bajo el estuche.'},
 {id:'veil-note-moth',x:-46,z:154,label:'Registro de Cal Freixe',text:'La Polilla sigue la luz y arranca la energía de las pilas al golpear. Apaga la linterna antes de cruzar el prado.'},
 {id:'veil-note-pilgrim',x:49,z:192,label:'Hoja de admisión extraviada',text:'El Peregrino lleva ojos alrededor de la cabeza. No basta con pasar por detrás ni agacharse. Mantén distancia o interpón un muro. He dejado un botiquín.'}
]);
export const veilPickups=Object.freeze(veilSites.map((p,i)=>({id:p.id.replace('-note-','-cache-'),type:['battery','ammo','water','ammo','battery','medkit'][i],x:p.x+.65,z:p.z})));
export const veilCues=Object.freeze({lantern:[.84,730,.24,.63,97,.81],widow:[.73,1280,.25,.71,286,.71],leech:[.59,350,.27,.11,62,.44],chorus:[1.36,940,.29,.88,131,1.08],moth:[.48,2700,.19,.52,340,1.31],pilgrim:[1.23,460,.31,.32,75,.63]});
// Pure vision factors, never bypass static line-of-sight.
export function veilVision(type,s,looking){switch(type){case 'lantern':return s.torch?.27:1;case 'widow':return looking?.28:1;case 'moth':return s.torch?1:.24;default:return 1;}}
export const veilNoiseRadius=(type,noise)=>noise.radius*(type==='chorus'&&noise.radius===12?1.65:1);
export function veilContact(type,s){if(type==='leech'){s.stamina=Math.max(0,s.stamina-22);if(s.stamina===0)s.exhausted=true;}else if(type==='moth'&&s.torch&&!s.mounted){s.charge=Math.max(0,s.charge-18);if(s.charge===0)s.torch=false;}}
