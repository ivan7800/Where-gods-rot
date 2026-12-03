import {english} from './en.js';
export const LANGUAGE_KEY='where-gods-rot.language.v1';
export const readLanguage=v=>v==='en'?'en':'es';
let language='es';
export const getLanguage=()=>language;
export const setLanguage=v=>language=readLanguage(v);
const exact=s=>Object.hasOwn(english,s)?english[s]:s;
// Translate only at the presentation boundary. No game state, identifiers, or puzzle comparisons are changed.
export function t(value,lang=language){if(lang!=='en'||typeof value!=='string'||!value)return value;if(Object.hasOwn(english,value))return english[value];
 const progress=value.match(/^Indicio visitado, todavía sin confirmar\. Consulta «(.+)»\. Progreso: (\d+\/\d+)\.$/);if(progress)return `Clue visited, not yet confirmed. Consult “${exact(progress[1])}”. Progress: ${progress[2]}.`;
 const patterns=[[/^(.+) \((\d+\/\d+)\)$/s,(_,a,n)=>`${exact(a)} (${n})`],[/^(.+) \((\d+\/\d+) signos activados\.\)$/s,(_,a,n)=>`${exact(a)} (${n} signs activated.)`],[/^(.+) \((\d+\/\d+) recuerdos recuperados\.\)$/s,(_,a,n)=>`${exact(a)} (${n} memories recovered.)`],[/^(.+)\n\nProgreso confirmado: (\d+\/\d+)\.$/s,(_,a,n)=>`${exact(a)}\n\nConfirmed progress: ${n}.`],[/^(.+)\n\nModo sin guardado: el progreso de esta sesión no se almacenará\.$/s,(_,a)=>`${exact(a)}\n\n${exact('Modo sin guardado: el progreso de esta sesión no se almacenará.')}`],[/^Recogido: (.+)\.$/,(_,a)=>`Collected: ${exact(a)}.`],[/^Descartado: (.+)\. No se puede recuperar\.$/,(_,a)=>`Discarded: ${exact(a)}. Cannot be recovered.`],[/^(.+): equipada\.$/,(_,a)=>`${exact(a)}: equipped.`],[/^(.+): utilizado\.$/,(_,a)=>`${exact(a)}: used.`],[/^Recarga: (.+)\.$/,(_,a)=>`Reload: ${a}.`],[/^(.+) · puerta (cerrada|abierta)\.$/,(_,a,b)=>`${exact(a)} · door ${b==='cerrada'?'closed':'open'}.`],[/^Refugio guardado · (.+)$/,(_,a)=>`Shelter saved · ${exact(a)}`],[/^(.+) ha caído\.$/,(_,a)=>`${exact(a)} has fallen.`],[/^(.+) · fase (\d+)\.$/,(_,a,n)=>`${exact(a)} · phase ${n}.`],[/^Error gráfico: (.+)$/s,(_,a)=>`Graphics error: ${a}`]];
 for(const [re,fn] of patterns){if(re.test(value))return value.replace(re,fn);}return value;
}
// Static text is captured once, before the first simulation frame; no per-frame DOM scanning.
export function staticTranslator(doc){const nodes=[];const walk=doc.createTreeWalker(doc.body,4);let n;while((n=walk.nextNode())){if(n.parentElement.closest('script,style,#objective,#radioActivate'))continue;const original=n.nodeValue,trimmed=original.trim();if(trimmed&&Object.hasOwn(english,trimmed))nodes.push([n,original,trimmed]);}const labels=[...doc.querySelectorAll('[aria-label]')].map(e=>[e,e.getAttribute('aria-label')]);return lang=>{doc.documentElement.lang=lang;for(const [n,original,trimmed] of nodes)n.nodeValue=lang==='en'?original.replace(trimmed,t(trimmed,lang)):original;for(const [e,v] of labels)e.setAttribute('aria-label',t(v,lang));};}
