// RC32: static spatial batching. Bounds enclose whole triangles, including those
// spanning cells. No distance-only rejection, geometry simplification or LOD.
export function partitionMesh(data,cell=16){
 if(data.length%30||!(cell>0))throw Error('Invalid triangle mesh');
 const groups=new Map();
 for(let i=0;i<data.length;i+=30){const x=Math.floor((data[i]+data[i+10]+data[i+20])/(3*cell)),z=Math.floor((data[i+2]+data[i+12]+data[i+22])/(3*cell)),key=x+','+z;
  let g=groups.get(key);if(!g){g={offsets:[],min:[Infinity,Infinity,Infinity],max:[-Infinity,-Infinity,-Infinity]};groups.set(key,g);}g.offsets.push(i);
  for(let j=i;j<i+30;j+=10)for(let k=0;k<3;k++){g.min[k]=Math.min(g.min[k],data[j+k]);g.max[k]=Math.max(g.max[k],data[j+k]);}
 }
 const vertices=new Float32Array(data.length),chunks=[];let cursor=0;
 for(const g of groups.values()){const first=cursor/10;for(const i of g.offsets){for(let j=0;j<30;j++)vertices[cursor++]=data[i+j];}chunks.push({first,count:cursor/10-first,min:g.min,max:g.max});}
 return {vertices,chunks};
}
// Clip inequalities in homogeneous coordinates. Extra x/y margin covers PS1
// vertex snapping; conservative box-plane test permits false positives only.
export function frustumPlanes(m,marginX=0,marginY=0){const row=r=>[m[r],m[r+4],m[r+8],m[r+12]],w=row(3),planes=[];for(let axis=0;axis<3;axis++){const v=row(axis),margin=axis===0?marginX:axis===1?marginY:0;for(const sign of [-1,1]){const p=w.map((a,i)=>a*(1+margin)+sign*v[i]);if(margin)p.base=w.map((a,i)=>a+sign*v[i]);planes.push(p);}}return planes;}
// For negative clip-w, use the larger of base and expanded support.
export function chunkVisible(c,planes){const support=p=>p[3]+p[0]*(p[0]>=0?c.max[0]:c.min[0])+p[1]*(p[1]>=0?c.max[1]:c.min[1])+p[2]*(p[2]>=0?c.max[2]:c.min[2]);for(const p of planes)if(support(p)<-.002&&(!p.base||support(p.base)<-.002))return false;return true;}
export function visibleChunks(chunks,m,marginX=0,marginY=0){const planes=frustumPlanes(m,marginX,marginY);return chunks.filter(c=>chunkVisible(c,planes));}
export function nextCapacity(current,needed){if(needed<=current)return current;let n=Math.max(current,256);while(n<needed)n*=2;return n;}
