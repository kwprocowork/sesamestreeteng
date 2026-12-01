import assert from 'node:assert/strict';
import {cc0Model,cc0Motion} from './dist/schoolbus/cc0-models.js';
import {SchoolTHREE as T} from './dist/schoolbus/core.js';
for(const id of ['animal-bee','animal-bunny','animal-chick']){
 const a=cc0Model(id,1),b=cc0Model(id,1);assert.equal(a.animations.length,8);
 const pose=g=>{g.updateMatrixWorld(true);const values=[];g.traverse(n=>values.push(...n.matrixWorld.elements));return values;};
 const independent=pose(b),m=cc0Motion(a,'walk');m.mixer.update(.1);const before=pose(a);m.mixer.update(.24);const after=pose(a);assert(before.some((n,i)=>Math.abs(n-after[i])>.00001),id+' authored motion is visible');assert.deepEqual(pose(b),independent,'instance animation must not move other pets');assert(after.every(Number.isFinite));
 a.traverse(n=>{if(n.isMesh){assert(n.geometry.attributes.color);assert(n.material.vertexColors);assert([...n.geometry.attributes.color.array].every(c=>c>=0&&c<=1));}});
}
console.log('PASS: 24 authored pet clips, visible real node animation, independent clones and finite palette colours.');
