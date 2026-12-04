// RC33: validate a complete snapshot before replacing any existing save or refuge.
import {serialize,restore,MAX_SAVE_CHARS} from './game.js';
export function readPlayable(storage,key){try{const s=restore(storage.getItem(key));return s&&s.health>0?s:null;}catch{return null;}}
export function writePlayable(storage,key,s){try{if(!s||!(s.health>0))return false;const raw=serialize(s),check=restore(raw);if(!check||check.health<=0)return false;storage.setItem(key,raw);return true;}catch{return false;}}

// Replace the two slots only after validation. Web Storage is atomic per key, not across keys.
export function resetPlayable(storage,key,refuge,s){
 let previous,primaryWritten=false;
 try{
  if(!s||!(s.health>0)||key===refuge)return false;
  const raw=serialize(s),check=restore(raw);if(!check||check.health<=0)return false;
  previous=storage.getItem(key);
  storage.setItem(key,raw);primaryWritten=true;
  storage.setItem(refuge,raw);return true;
 }catch{
  // The old refuge is untouched if its write fails; restore the primary best-effort.
  if(primaryWritten)try{if(previous===null)storage.removeItem(key);else storage.setItem(key,previous);}catch{}
  return false;
 }
}

// Portable local JSON: no network or new save format.
export const MAX_BACKUP_BYTES=MAX_SAVE_CHARS*4;
export function readBackup(raw){if(typeof raw!=='string'||raw.length>MAX_SAVE_CHARS)return null;const s=restore(raw);return s&&s.health>0?s:null;}
export function exportBackup(storage,key){try{const raw=storage.getItem(key);return readBackup(raw)?raw:null;}catch{return null;}}
export function importBackup(storage,key,refuge,raw){const s=readBackup(raw);return !!s&&resetPlayable(storage,key,refuge,s);}
