import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,SAVE_KEY,serialize} from '../src/game.js';
import {resetPlayable,readPlayable} from '../src/save-guard.js';
const refuge=SAVE_KEY+'.refuge';
function fixture(){const s=newGame();s.health=71;const old=serialize(s);s.health=63;const oldRefuge=serialize(s);const data=new Map([[SAVE_KEY,old],[refuge,oldRefuge]]);let fail=null;const storage={getItem:k=>data.get(k)??null,setItem(k,v){if(fail===k)throw Error('quota');data.set(k,v);},removeItem:k=>data.delete(k)};return {storage,old,oldRefuge,failOn:k=>fail=k};}
test('new campaign initializes both validated slots',()=>{const {storage}=fixture();assert.equal(resetPlayable(storage,SAVE_KEY,refuge,newGame()),true);assert.equal(readPlayable(storage,SAVE_KEY).health,100);assert.equal(storage.getItem(SAVE_KEY),storage.getItem(refuge));});
test('primary write denial leaves both previous slots unchanged',()=>{const {storage,old,oldRefuge,failOn}=fixture();failOn(SAVE_KEY);assert.equal(resetPlayable(storage,SAVE_KEY,refuge,newGame()),false);assert.equal(storage.getItem(SAVE_KEY),old);assert.equal(storage.getItem(refuge),oldRefuge);});
test('refuge write denial rolls back the primary without deleting either slot',()=>{const {storage,old,oldRefuge,failOn}=fixture();failOn(refuge);assert.equal(resetPlayable(storage,SAVE_KEY,refuge,newGame()),false);assert.equal(storage.getItem(SAVE_KEY),old);assert.equal(storage.getItem(refuge),oldRefuge);});
test('invalid new snapshots are rejected without any storage mutation',()=>{const {storage,old,oldRefuge}=fixture();for(const patch of [{health:0},{x:9999},{found:['invalid']}])assert.equal(resetPlayable(storage,SAVE_KEY,refuge,{...newGame(),...patch}),false);assert.equal(storage.getItem(SAVE_KEY),old);assert.equal(storage.getItem(refuge),oldRefuge);assert.equal(resetPlayable({getItem(){throw Error('denied');}},SAVE_KEY,refuge,newGame()),false);});
