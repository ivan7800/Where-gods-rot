// RC37: authored optional encounters away from the mandatory route and refuges.
export const guardians=Object.freeze([
 {id:'surgeon',name:'El Cirujano',x:69,z:150,chapter:4,hp:132,radius:.9,kind:'line',damage:21,windup:1.55,rest:2.8,voice:[1.1,1850,.32,.78,190,1.9],rites:['Registro de los pacientes','Nombre del paciente 17'],clue:'El bisturí sigue una línea recta. Sal de la trayectoria marcada. Devuelve primero el registro y después el nombre; o ataca cuando sus brazos se abran.'},
 {id:'abbot',name:'El Abad sin Rostro',x:-46,z:124,chapter:6,hp:160,radius:1,kind:'ring',damage:24,windup:1.8,rest:3.1,voice:[1.7,580,.31,.94,116,.97],rites:['Antífona olvidada','Voto de silencio'],clue:'Las campanas marcan un anillo de condena. Busca el centro o sal de su borde. Pronuncia la antífona y luego guarda silencio; o ataca durante la pausa.'},
 {id:'buried',name:'El Dios Sepultado',x:-56,z:61,chapter:10,hp:198,radius:1.15,kind:'circle',damage:29,windup:1.65,rest:3.2,voice:[1.9,220,.37,.70,39,.63],rites:['Piedra de los que nacieron','Piedra de los que faltan'],clue:'La montaña abre una herida donde estabas, no donde estás. Abandona el círculo. Recuerda primero a los nacidos y después a los ausentes; o hiere su núcleo en reposo.'}
]);
export const guardianSites=guardians.flatMap(d=>[
 {id:`guardian-${d.id}-start`,guardian:d.id,stage:0,x:d.x,z:d.z-5,label:`${d.name} · desafío opcional`,text:d.clue},
 {id:`guardian-${d.id}-first`,guardian:d.id,stage:1,x:d.x+4,z:d.z,label:d.rites[0],text:'La primera ofrenda devuelve un recuerdo al valle.'},
 {id:`guardian-${d.id}-second`,guardian:d.id,stage:2,x:d.x-4,z:d.z,label:d.rites[1],text:'El custodio renuncia a su nombre. El recuerdo queda libre.'}
]);
export function guardianVisible(s,p){if(!p.guardian)return true;const d=guardians.find(d=>d.id===p.guardian),b=s.guardians?.[d.id];return !!b&&s.campaignCleared>=d.chapter&&(p.stage===0||b.started&&!b.outcome);}
