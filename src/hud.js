// Only HUD projection and copy live here. Campaign transitions remain in main.js.
import {t} from './i18n.js';
import {guardianStatus} from './guardians.js';
import {witnessActive,witnessNear,witnessPhase} from './primordial.js';
import {motherActive,motherNear,motherPhase} from './mother.js';
import {campaign} from './campaign.js';
import {bands,nearTerminal} from './radio.js';
import {weapons} from './combat.js';
import {threat} from './creatures.js';
import {nearDoor,roomAt} from './interiors.js';
import {nearestPoint,points,discoveries,surfaceAt} from './world.js';
import {nearBike} from './bike.js';
import {nearPickup,nearSafe,items} from './survival.js';
import {updateVitals} from './field-ui.js';
const $=id=>document.getElementById(id);
export function renderHud(state,{now,message,messageUntil,text}){
const p=nearestPoint(state),door=nearDoor(state),room=roomAt(state.x,state.z),loot=nearPickup(state),safe=nearSafe(state);const mission=campaign(state);$('objective').textContent=mission.finished?t(mission.title):`${String(mission.number).padStart(2,'0')} · ${t(mission.title)}`;text('mission',mission.hint);$('chapterProgress').textContent=`${t('Capítulo')} ${['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV'][mission.number-1]} · ${mission.index}/${mission.total}`;if(room)$('objective').textContent+=' · '+t(room.label);$('progress').textContent=`${t('Indicios')} ${points.filter(p=>state.found.includes(p.id)).length}/${points.length} · ${t('Hallazgos')} ${discoveries.filter(p=>state.found.includes(p.id)).length}/${discoveries.length} · ${state.mounted?`${Math.round(state.speed*3.6)} km/h · M${state.gear} · ${t(surfaceAt(state.x,state.z)==='asphalt'?'Asfalto':surfaceAt(state.x,state.z)==='gravel'?'Grava':'Bosque')}`:t(state.torch?'Linterna encendida':'Linterna apagada')}`;const hints=[];if(door)hints.push(`F / RB · ${t(state.doors.includes(door.id)?'Cerrar':'Abrir')} ${t(door.label)}`);if(p)hints.push(`E / A · ${t(p.label)}`);if(loot)hints.push(`Q / ↑ · ${t('Recoger')} ${t(items[loot.type].name)}`);if(safe)hints.push(t('G / ↓ · Guardar refugio'));if(nearTerminal(state))hints.push(t('U · Cuadro de servicio'));if(nearBike(state))hints.push(t('B · Montar'));$('prompt').textContent=now<messageUntil?t(message):state.mounted?t('W / S acelerar y frenar · B bajar al detenerte'):hints.join(' · ')||t('Explora Vall Negra. I bolsa · J diario · M mapa.');updateVitals(state);$('combatStatus').textContent=state.mounted?'':`${t(state.crouched?'AGACHADO':'DE PIE')} · ${t(state.weapon?weapons[state.weapon].name:'Sin arma')}${state.weapon==='revolver'?` · ${state.loaded}/6 · ${t('Reserva')} ${state.inventory.ammo||0}`:''} · ${t('Espacio atacar · R recargar · Ctrl sigilo · T distraer')}`;$('realmStatus').textContent=t(['VIGILIA','MEMORIA','CARNE'][state.realm])+' · Radio '+bands[state.band].toFixed(1)+' MHz · '+t('Interferencia')+' '+Math.ceil(state.exposure)+'%';$('danger').textContent=witnessActive(state)&&witnessNear(state)?`${t('EL TESTIGO')} · ${t('FASE')} ${witnessPhase(state)} · ${state.witness.hp}/156 · ${t(state.witness.mode==='warn'?(state.witness.pulse==='inner'?'¡ALÉJATE DEL CENTRO!':'¡ACÉRCATE AL CENTRO!'):'IRIS VULNERABLE')}`:motherActive(state)&&motherNear(state)?`${t('LA MADRE')} · ${t('FASE')} ${motherPhase(state)} · ${state.mother.hp}/104 · ${t(state.mother.mode==='warn'?'¡ESQUIVA EL CÍRCULO!':'CORAZÓN VULNERABLE')}`:guardianStatus(state).split(' · ').map(x=>x.startsWith('FASE ')?t('FASE')+x.slice(4):t(x)).join(' · ')||(threat(state)?t('PRESENCIA CERCANA · HUYE O ESCÓNDETE'):'');return mission;
}
