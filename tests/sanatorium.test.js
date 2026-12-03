import test from 'node:test';import assert from 'node:assert/strict';
import {newGame,interact,serialize,restore} from '../src/game.js';
import {campaign,advanceCampaign,secondBeats,thirdBeats,fourthBeats} from '../src/campaign.js';
import {beats} from '../src/chapter.js';
import {ritualOrder} from '../src/forest.js';
import {hospitalBuildings,hospitalRoutes,hospitalSites,hospitalClues} from '../src/sanatorium.js';
import {blocked,height,discoveries,trees} from '../src/world.js';
import {rooms,toggleDoor} from '../src/interiors.js';
import {activate,signal} from '../src/radio.js';
import {clearSegment} from '../src/engine/navigation.js';
function threeComplete(){const s=newGame();s.found=[...beats,...secondBeats,...thirdBeats].filter(b=>!['memory','flesh','relay','return','key','absent','ritual','forest-voice'].includes(b.id)).map(b=>b.id);s.found.push(...ritualOrder);s.ritual=3;s.relay=true;s.echoes=['memory','flesh','absent','forest-voice'];advanceCampaign(s);return s;}
function at(s,id){const p=discoveries.find(p=>p.id===id);if(p.room&&!s.doors.includes(p.room)){const r=rooms.find(r=>r.id===p.room);Object.assign(s,{x:r.x,z:r.front-.85});toggleDoor(s);assert.ok(s.doors.includes(r.id));}Object.assign(s,{x:p.x,z:p.z});assert.equal(interact(s)?.id,id);}
test('hospital courtyard, route and foundations clear',()=>{for(const r of hospitalRoutes)for(let i=1;i<r.nodes.length;i++)assert.ok(clearSegment(r.nodes[i-1],r.nodes[i],(x,z)=>blocked(x,z,.29)),r.id);for(const b of hospitalBuildings){assert.equal(height(b.x,b.z),0);assert.ok(!trees.some(t=>Math.abs(t.x-b.x)<b.w/2&&Math.abs(t.z-b.z)<b.d/2));}for(const p of hospitalSites)assert.ok(!blocked(p.x,p.z));});
test('chapter IV completes through real clues, doors and radio, persists after save',()=>{let s=threeComplete();assert.equal(s.campaignCleared,3);assert.equal(campaign(s).number,4);for(const id of hospitalClues){assert.equal(campaign(s).id,id);at(s,id);}s.band=2;assert.equal(signal(s).id,'hospital-echo');activate(s);assert.equal(s.realm,1);assert.equal(campaign(s).id,'return');s=restore(serialize(s));assert.ok(s);activate(s);advanceCampaign(s);assert.equal(s.campaignCleared,4);assert.equal(campaign(s).number,5);s=restore(serialize(s));assert.ok(s);s.realm=1;assert.equal(campaign(s).number,5);});
test('hospital echo requires earlier chapters and all three pieces of evidence',()=>{const s=threeComplete();at(s,'inside-hospital-b');s.band=2;assert.equal(signal(s).id,'hospital-echo');assert.match(activate(s),/Faltan/);assert.equal(s.realm,0);at(s,'hospital-board');at(s,'inside-hospital-a');at(s,'inside-hospital-b');s.campaignCleared=2;assert.match(activate(s),/Faltan/);assert.equal(s.realm,0);});
test('RC14 save migrates to chapter IV; old positions occupied by pavilion are relocated',()=>{const s=threeComplete(),v=JSON.parse(serialize(s));v.worldRevision=11;v.x=50;v.z=171;const r=restore(JSON.stringify(v));assert.ok(r);assert.equal(r.campaignCleared,3);assert.equal(campaign(r).id,fourthBeats[0].id);assert.ok(!blocked(r.x,r.z));assert.ok(!rooms.some(b=>Math.abs(r.x-b.x)<b.w/2&&Math.abs(r.z-b.z)<b.d/2));});
test('forged hospital echo without the required evidence rejected',()=>{const v=JSON.parse(serialize(threeComplete()));v.radio.echoes.push('hospital-echo');assert.equal(restore(JSON.stringify(v)),null);});
