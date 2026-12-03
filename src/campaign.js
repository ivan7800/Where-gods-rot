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
const secondDone=(s,b)=>b.id==='absent'?s.echoes.includes(b.id):b.id==='return'?(s.realm===0||s.campaignCleared>=2):s.found.includes(b.id);
const thirdDone=(s,b)=>b.id==='ritual'?s.ritual===3:b.id==='forest-voice'?s.echoes.includes(b.id):b.id==='return'?(s.realm===0||s.campaignCleared>=3):s.found.includes(b.id);
export function campaign(s){const a=chapter(s);if(!a.finished)return {...a,number:1,total:beats.length};for(const [number,list,done] of [[2,secondBeats,secondDone],[3,thirdBeats,thirdDone]]){const index=list.findIndex(b=>!done(s,b));if(index>=0)return {...list[index],number,total:list.length,index,finished:false};}return {number:3,total:thirdBeats.length,index:thirdBeats.length,finished:true,title:'Capítulo III completado',hint:'El camino al sanatorio se abrirá en la siguiente versión.'};}
export const thirdFinale={label:'Fin del capítulo III · La voz entre los árboles',text:'La última campanada apaga el bosque. Daniel escucha su nombre en una cinta que nunca grabó. La inscripción del altar señala el sanatorio. Allí guardaron algo más que los nombres de los ausentes.'};
export const secondFinale={label:'Fin del capítulo II · Los ausentes',text:'La voz de Mercè se deshace entre la estática. Daniel mira el cuaderno: las últimas páginas están en blanco. En el reflejo del cristal aparece una silueta que se parece a su hermano. Al girarse, solo encuentra la puerta abierta.\n\nEl sanatorio conserva los nombres, pero el bosque guarda el camino.\n\nContinuará en el capítulo III · La voz entre los árboles.'};
// Record only completed chapters, never a transient change of reality.
export function advanceCampaign(s){if(chapter(s).finished){s.campaignCleared=Math.max(s.campaignCleared??0,1);if(secondBeats.every(b=>secondDone(s,b))){s.campaignCleared=Math.max(s.campaignCleared,2);if(thirdBeats.every(b=>thirdDone(s,b)))s.campaignCleared=3;}}return campaign(s);}
