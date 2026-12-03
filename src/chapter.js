// RC12: chapter progress derived from persisted evidence, no separate save flags.
export const intro={label:'01 · La llegada',text:'28 de noviembre de 1996. 18:42.\n\nLa orden 96-113 llegó al final del turno. Reparar un repetidor en Vall Negra. Daniel reconoció el nombre antes de abrir el sobre: allí desapareció su hermano en 1979.\n\nLa motocicleta se detiene junto a una señal. El aire huele a tierra recién abierta. En el bolsillo, el multímetro vibra aunque está apagado.\n\nInvestiga la carretera. Puedes evitar las criaturas; no necesitas derrotarlas para resolver el misterio.'};
export const beats=[
 {id:'sign',title:'La carretera',hint:'Investiga la señal al norte del arcén.'},
 {id:'notice',title:'La orden 96-113',hint:'Sigue la carretera y lee el aviso de mantenimiento.'},
 {id:'phone',title:'Una llamada imposible',hint:'Busca el teléfono público junto al pueblo.'},
 {id:'inside-house-a',title:'La casa de los Vilar',hint:'Entra en la casa familiar y examina su recuerdo.'},
 {id:'forest',title:'Diecisiete cortes',hint:'Toma el sendero occidental hacia la cruz del bosque.'},
 {id:'memory',title:'La voz de tu hermano',hint:'Junto a la cruz, abre la radio (U), sintoniza 91.7 MHz y escucha.'},
 {id:'inside-rectory',title:'El secreto del rector',hint:'Investiga la rectoría, al norte de la iglesia.'},
 {id:'key',title:'La llave de servicio',hint:'Recoge la llave en la rectoría (Q). Se guarda en el bolsillo de herramientas, incluso con la bolsa llena.'},
 {id:'relay',title:'El circuito',hint:'En la rectoría abre la radio y calibra el cuadro con la hora de la orden.'},
 {id:'church',title:'Los nombres',hint:'Examina la puerta de la iglesia.'},
 {id:'inside-church',title:'El libro de difuntos',hint:'Entra en la iglesia e investiga el altar.'},
 {id:'flesh',title:'Lo que duerme debajo',hint:'Dentro de la iglesia, sintoniza 103.1 MHz y escucha la señal.'},
 {id:'return',title:'Regresa a la Vigilia',hint:'Desactiva la radio o espera a que termine la interferencia.'}
];
function done(s,id){if(id==='key')return !!s.inventory.key||s.relay;if(id==='relay')return s.relay;if(id==='memory'||id==='flesh')return s.echoes.includes(id);if(id==='return')return s.realm===0||s.campaignCleared>=1;return s.found.includes(id);}
export function chapter(s){const index=beats.findIndex(b=>!done(s,b.id));return index<0?{finished:true,index:beats.length,title:'Capítulo I completado',hint:'Puedes continuar explorando Vall Negra.'}:{finished:false,index,...beats[index]};}
export const finale={label:'Fin del capítulo I · La llegada',text:'La radio se apaga. En el silencio, Daniel comprende que la voz no venía del repetidor. Venía de debajo de la iglesia.\n\nEn la última página del libro de difuntos encuentra su propio nombre, escrito con la letra de su hermano. La fecha es mañana.\n\nDesde las montañas llega una campanada. Luego otra, desde el interior de su pecho.\n\nCapítulo II · Los ausentes. Sigue la carretera hacia las masías del norte. Mercè dejó cartas en Can Roure.'};
