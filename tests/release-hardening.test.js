import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {newGame,step,serialize,restore,MAX_SAVE_CHARS} from '../src/game.js';
import {readPlayable,writePlayable,exportBackup,importBackup,readBackup} from '../src/save-guard.js';
import {readGamepad} from '../src/interface.js';
import {t} from '../src/i18n.js';
test('oversized and non-string save inputs are rejected while ordinary saves still round-trip',()=>{
 const raw=serialize(newGame());assert.ok(raw.length<MAX_SAVE_CHARS/4);assert.ok(restore(raw));
 assert.equal(restore(raw+' '.repeat(MAX_SAVE_CHARS)),null);assert.equal(restore({toString:()=>raw}),null);
 assert.equal(restore(null),null);assert.ok(restore(raw.padEnd(MAX_SAVE_CHARS,' ')));
 assert.equal(readPlayable({getItem:()=>raw+' '.repeat(MAX_SAVE_CHARS)},'slot'),null);
 let previous=raw;const storage={setItem(k,v){previous=v;}};assert.equal(writePlayable(storage,'slot',{...newGame(),found:Array(40000).fill('sign')}),false);assert.equal(previous,raw);
});
test('unavailable or restricted Gamepad API does not break the simulation',()=>{
 assert.equal(readGamepad(undefined),null);assert.equal(readGamepad({}),null);assert.equal(readGamepad({getGamepads(){throw new Error('SecurityError');}}),null);
 const pad={id:'controller',connected:true,buttons:[],axes:[]};assert.equal(readGamepad({getGamepads:()=>[null,{...pad,connected:false},pad]}),pad);
 assert.equal(readGamepad({getGamepads:()=>[null,{id:'invalid'}]}),null);
});
test('release HTML restricts external code and connections and references only local static resources',()=>{
 const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');const csp=html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)[1];
 for(const directive of ["default-src 'none'","script-src 'self'","style-src 'self'","connect-src 'none'","object-src 'none'","base-uri 'none'","form-action 'none'"])assert.ok(csp.split('; ').includes(directive),directive);
 assert.ok(!/unsafe-inline|unsafe-eval/.test(csp));assert.ok(!/\b(?:src|href)="(?:https?:|\/\/)/i.test(html));assert.ok(!/\son\w+=/i.test(html));
 const version=JSON.parse(readFileSync(new URL('../package.json',import.meta.url),'utf8')).version;const rc='RC'+version.match(/-rc\.(\d+)$/)[1];assert.equal(t('Fin de la campaña · '+rc,'en'),'End of campaign · '+rc);assert.ok(html.includes('WHERE GODS ROT · '+rc));assert.ok(html.includes('Fin de la campaña · '+rc));
});

test('portable backups validate before replacing slots and retain old refuge on rejected import',()=>{const map=new Map(),storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};const s=newGame(),raw=serialize(s);storage.setItem('save',raw);storage.setItem('refuge',raw);assert.equal(exportBackup(storage,'save'),raw);assert.ok(readBackup(raw));assert.equal(importBackup(storage,'save','refuge','{}'),false);assert.equal(importBackup(storage,'save','refuge',raw+' '.repeat(MAX_SAVE_CHARS)),false);assert.equal(storage.getItem('save'),raw);s.torch=false;const next=serialize(s);assert.ok(importBackup(storage,'save','refuge',next));assert.equal(readPlayable(storage,'save').torch,false);assert.equal(readPlayable(storage,'refuge').torch,false);const deny={...storage,setItem(k,v){if(k==='refuge')throw Error('quota');storage.setItem(k,v);}};assert.equal(importBackup(deny,'save','refuge',raw),false);assert.equal(storage.getItem('save'),next);assert.equal(storage.getItem('refuge'),next);});
test('pedestrian turn sensitivity scales yaw while defaults and save schema stay compatible',()=>{const low=newGame(),high=newGame(),base=newGame();step(low,{turn:1,turnSensitivity:.5},.05);step(high,{turn:1,turnSensitivity:1.5},.05);step(base,{turn:1},.05);assert.ok(Math.abs(low.yaw-.05)<1e-8);assert.ok(Math.abs(base.yaw-.1)<1e-8);assert.ok(Math.abs(high.yaw-.15)<1e-8);assert.ok(!serialize(high).includes('turnSensitivity'));});
