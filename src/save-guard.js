// RC33: validate a complete snapshot before replacing any existing save or refuge.
import {serialize,restore} from './game.js';
export function readPlayable(storage,key){try{const s=restore(storage.getItem(key));return s&&s.health>0?s:null;}catch{return null;}}
export function writePlayable(storage,key,s){try{if(!s||!(s.health>0))return false;const raw=serialize(s),check=restore(raw);if(!check||check.health<=0)return false;storage.setItem(key,raw);return true;}catch{return false;}}
