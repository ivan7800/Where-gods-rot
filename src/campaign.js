// RC13: progression derives from persisted evidence, including early exploration.
import {chapter,beats} from './chapter.js';
export const secondBeats=[
{id:'farm-post',title:'Cartas sin destinatario',hint:'Sigue la carretera al norte y toma el camino oriental de las masías. Investiga el buzón.'},
{id:'inside-masia-roure',title:'La carta de Mercè',hint:'Entra en Can Roure y examina la carta.'},
{id:'farm-well',title:'El agua sin rostro',hint:'Desde la carretera norte, toma el sendero occidental hacia Cal Freixe. Investiga el pozo.'},
{id:'inside-masia-freixe',title:'Los nombres borrados',hint:'Entra en Cal Freixe y lee el cuaderno.'},
{id:'absent',title:'Una voz prestada',hint:'Junto al cuaderno de Cal Freixe, sintoniza 107.9 MHz y escucha el eco.'},
{id:'return',title:'Vuelve a tu cuerpo',hint:'Regresa a la Vigilia.'}];
export const thirdBeats=[
{id:'forest-tablet',title:'El sendero de los signos',hint:'Desde el oratorio sigue el nuevo sendero hacia el norte.'},
{id:'ritual',title:'La raíz, el hueso y la campana',hint:'Activa los tres signos en el orden de la inscripción. E para tocar cada uno.'},
{id:'forest-altar',title:'El altar de las voces',hint:'Sigue el sendero hasta las ruinas del altar.'},
{id:'forest-voice',title:'La voz que no es tu hermano',hint:'En el altar sintoniza 88.1 MHz y escucha el eco.'},
{id:'return',title:'Sal del recuerdo',hint:'Regresa a la Vigilia.'}];
export const fourthBeats=[{id:'hospital-board',title:'El sanatorio de Santa Llúcia',hint:'Sigue el camino de Can Roure hacia el este. Lee el aviso en el patio.'},{id:'inside-hospital-a',title:'El paciente 17',hint:'Entra en admisión, pabellón A, y lee el registro.'},{id:'inside-hospital-b',title:'La cinta clínica',hint:'Cruza el patio en silencio y entra en el pabellón B. Encuentra la cinta.'},{id:'hospital-echo',title:'La voz del paciente',hint:'Sintoniza 96.3 MHz junto a la cinta, con el registro identificado.'},{id:'return',title:'Alta imposible',hint:'Regresa a la Vigilia.'}];
export const fifthBeats=[{id:'lake-board',title:'El embalse',hint:'Desde la gasolinera toma el camino al norte hacia el pantano. Lee el aviso.'},{id:'sluice',title:'El manómetro a cero',hint:'Acciona la compuerta I al norte de la orilla y luego la II en el embarcadero.'},{id:'lake-bell',title:'La campana sumergida',hint:'Investiga el extremo de la pasarela.'},{id:'lake-echo',title:'La voz bajo el agua',hint:'Sintoniza 103.1 MHz junto a la campana.'},{id:'return',title:'Respira',hint:'Regresa a la Vigilia.'}];
export const sixthBeats=[{id:'monastery-board',title:'Sant Bernat',hint:'Desde la carretera al norte del pueblo, sigue el ramal occidental al monasterio.'},{id:'inside-monastery-library',title:'La antífona',hint:'Entra en la biblioteca y lee el manuscrito.'},{id:'liturgy',title:'El nombre y el silencio',hint:'Toca el sello del claustro y después el relicario en la nave.'},{id:'monastery-echo',title:'El evangelio de la carne',hint:'Sintoniza 91.7 MHz junto al relicario.'},{id:'return',title:'El silencio',hint:'Regresa a la Vigilia.'}];
const sixthDone=(s,b)=>b.id==='liturgy'?s.liturgy===2:b.id==='monastery-echo'?s.echoes.includes(b.id):b.id==='return'?(s.realm===0||s.campaignCleared>=6):s.found.includes(b.id);
const fifthDone=(s,b)=>b.id==='sluice'?s.sluice===2:b.id==='lake-echo'?s.echoes.includes(b.id):b.id==='return'?(s.realm===0||s.campaignCleared>=5):s.found.includes(b.id);
const fourthDone=(s,b)=>b.id==='hospital-echo'?s.echoes.includes(b.id):b.id==='return'?(s.realm===0||s.campaignCleared>=4):s.found.includes(b.id);
const secondDone=(s,b)=>b.id==='absent'?s.echoes.includes(b.id):b.id==='return'?(s.realm===0||s.campaignCleared>=2):s.found.includes(b.id);
const thirdDone=(s,b)=>b.id==='ritual'?s.ritual===3:b.id==='forest-voice'?s.echoes.includes(b.id):b.id==='return'?(s.realm===0||s.campaignCleared>=3):s.found.includes(b.id);
export function campaign(s){const a=chapter(s);if(!a.finished)return {...a,number:1,total:beats.length};for(const [number,list,done] of [[2,secondBeats,secondDone],[3,thirdBeats,thirdDone],[4,fourthBeats,fourthDone],[5,fifthBeats,fifthDone],[6,sixthBeats,sixthDone]]){const index=list.findIndex(b=>!done(s,b));if(index>=0)return {...list[index],number,total:list.length,index,finished:false};}return {number:6,total:sixthBeats.length,index:sixthBeats.length,finished:true,title:'Capítulo VI completado',hint:'El repetidor se abrirá en la siguiente versión.'};}
export const thirdFinale={label:'Fin del capítulo III · La voz entre los árboles',text:'La última campanada apaga el bosque. Daniel escucha su nombre en una cinta que nunca grabó. La inscripción del altar señala el sanatorio. Allí guardaron algo más que los nombres de los ausentes.'};
export const secondFinale={label:'Fin del capítulo II · Los ausentes',text:'La voz de Mercè se deshace entre la estática. Daniel mira el cuaderno: las últimas páginas están en blanco. En el reflejo del cristal aparece una silueta que se parece a su hermano. Al girarse, solo encuentra la puerta abierta.\n\nEl sanatorio conserva los nombres, pero el bosque guarda el camino.\n\nContinuará en el capítulo III · La voz entre los árboles.'};
// Record only completed chapters, never a transient change of reality.
export function advanceCampaign(s){if(chapter(s).finished){s.campaignCleared=Math.max(s.campaignCleared??0,1);if(secondBeats.every(b=>secondDone(s,b))){s.campaignCleared=Math.max(s.campaignCleared,2);if(thirdBeats.every(b=>thirdDone(s,b))){s.campaignCleared=Math.max(s.campaignCleared,3);if(fourthBeats.every(b=>fourthDone(s,b))){s.campaignCleared=Math.max(s.campaignCleared,4);if(fifthBeats.every(b=>fifthDone(s,b))){s.campaignCleared=Math.max(s.campaignCleared,5);if(sixthBeats.every(b=>sixthDone(s,b)))s.campaignCleared=6;}}}}}return campaign(s);}

export const fifthFinale={label:'Fin del capítulo V · Bajo el agua negra',text:'Daniel regresa a la orilla. El agua no refleja las montañas, sino la nave de un monasterio. La campana suena por última vez. Alguien ha escrito su nombre en el barro.'};
export const fourthFinale={label:'Fin del capítulo IV · Los pacientes de nadie',text:'La cinta gira sin corriente. Daniel oye el agua del pantano y su propia voz pidiendo que no la encuentre. En el registro, su nombre desaparece. Solo queda el número 17.'};

export const sixthFinale={label:'Fin del capítulo VI · El evangelio de la carne',text:'La nave queda en silencio. Bajo el relicario hay un plano del repetidor, dibujado antes de que existiera. Daniel comprende que la señal no viene del cielo.'};
