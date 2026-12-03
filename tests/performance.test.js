import test from 'node:test';
import assert from 'node:assert/strict';
import {createWorldMesh,sceneActorMesh} from '../src/mesh.js';
import {frameData} from '../src/render.js';
import {partitionMesh,frustumPlanes,chunkVisible,visibleChunks,nextCapacity} from '../src/render-budget.js';
import {newGame} from '../src/game.js';
import {pickups} from '../src/survival.js';
import {createHash} from 'node:crypto';
const original=new Float32Array(createWorldMesh().a),part=partitionMesh(original);
const digest=a=>{const out=[];for(let i=0;i<a.length;i+=30){const bytes=new Uint8Array(a.buffer,a.byteOffset+i*4,120);out.push(createHash('sha256').update(bytes).digest('hex'));}return out.sort();};
test('partition preserves every complete triangle, including original vertex attributes',()=>{assert.equal(part.vertices.length,original.length);assert.deepEqual(digest(part.vertices),digest(original));let cursor=0;for(const c of part.chunks){assert.equal(c.first,cursor);assert.equal(c.count%3,0);for(let j=c.first*10;j<(c.first+c.count)*10;j+=10)for(let k=0;k<3;k++)assert.ok(part.vertices[j+k]>=c.min[k]-.0001&&part.vertices[j+k]<=c.max[k]+.0001);cursor+=c.count;}assert.equal(cursor,original.length/10);});
test('bounds conservatively cover cell-spanning triangles and snap margin',()=>{const v=(x,y,z)=>[x,y,z,0,1,0,1,1,1,0],a=partitionMesh([...v(-30,0,0),...v(0,0,0),...v(30,0,0)],16);assert.equal(a.chunks.length,1);assert.deepEqual(a.chunks[0].min,[-30,0,0]);assert.deepEqual(a.chunks[0].max,[30,0,0]);const m=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],p={min:[1.003,0,0],max:[1.003,.1,.1]};assert.equal(chunkVisible(p,frustumPlanes(m)),false);assert.equal(chunkVisible(p,frustumPlanes(m,.01,.01)),true);assert.equal(chunkVisible(a.chunks[0],frustumPlanes(m)),true);});
const views=[[0,0,0],[-10,52,1.3],[-61,135,0],[62,84,-1],[65,185,2],[-36,140,1],[17,188,0],[-61,22,0],[-64,49,1],[-61,182,2]];
// Independent homogeneous vertex check: all vertices of every omitted batch must
// lie beyond one common clip boundary. Therefore no triangle can cross the frustum.
function assertOutside(c,m,mx,my){const limits=[1+mx,1+my,1],outside=[true,true,true,true,true,true];for(let j=c.first*10;j<(c.first+c.count)*10;j+=10){const x=part.vertices[j],y=part.vertices[j+1],z=part.vertices[j+2],q=[0,1,2,3].map(r=>m[r]*x+m[r+4]*y+m[r+8]*z+m[r+12]);for(let k=0;k<3;k++){outside[k*2]&&=q[k]<-q[3]*limits[k];outside[k*2+1]&&=q[k]>q[3]*limits[k];}if(!outside.some(Boolean))break;}assert.ok(outside.some(Boolean),'rejected batch crosses clip space');}
test('camera and shadow culling exclude only batches wholly outside clip planes',()=>{for(const [x,z,yaw] of views)for(const first of [true,false]){const f=frameData({...newGame(),x,z,yaw,first},853,480);for(const [m,mx,my] of [[f.vp,2/853,2/480],[f.lightVP,0,0]]){const visible=new Set(visibleChunks(part.chunks,m,mx,my));assert.ok(visible.size>0&&visible.size<part.chunks.length);for(const c of part.chunks)if(!visible.has(c))assertOutside(c,m,mx,my);}}});
test('dynamic capacity grows geometrically and does not shrink between frames',()=>{let cap=0;for(const size of [0,5,80,900,23,1200,1200,1]){const n=nextCapacity(cap,size);assert.ok(n>=size&&n>=cap);if(size<=cap)assert.equal(n,cap);cap=n;}assert.equal(cap,2048);});
test('pickup mesh cache invalidates for collected items and restores new campaign geometry',()=>{const s=newGame(),base=sceneActorMesh(s,true).a;assert.deepEqual(sceneActorMesh(s,true).a,base);s.collected=[pickups[0].id];const next=sceneActorMesh(s,true).a;assert.ok(next.length<base.length);assert.deepEqual(sceneActorMesh(s,true).a,next);assert.deepEqual(sceneActorMesh(newGame(),true).a,base);});
