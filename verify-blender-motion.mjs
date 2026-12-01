import assert from 'node:assert/strict';
import * as T from './dist/assets/three.module.js';
import {BLENDER_MOTION} from './dist/schoolbus/blender-motion-data.js';
import {sampleBlenderMotion,poseBlenderResponse} from './dist/schoolbus/blender-motion.js';
import {homeModel} from './dist/home-models.js';
import {ToyPlayWorld,poseToy} from './dist/toy-play.js';
const scene=new T.Scene(),add=(g,c,x,y,z,p)=>{const o=new T.Mesh(g,new T.MeshStandardMaterial({color:c}));o.position.set(x,y,z);(p||scene).add(o);return o;};
const kit={cube:(c,x,y,z,w,h,d,p)=>add(new T.BoxGeometry(w,h,d),c,x,y,z,p),cyl:(c,x,y,z,r,h,p)=>add(new T.CylinderGeometry(r,r,h),c,x,y,z,p),orb:(c,x,y,z,a,b,d,p)=>{const o=add(new T.SphereGeometry(1,12,8),c,x,y,z,p);o.scale.set(a,b,d);return o;}};
assert.match(BLENDER_MOTION.tool,/^Blender /);assert.equal(Object.keys(BLENDER_MOTION.clips).length,10);
const rest=[0,0,0,0,0,0,1,1,1,0,0,0,0,0];
for(const [name,frames]of Object.entries(BLENDER_MOTION.clips)){
 assert.equal(frames.length,73);assert.deepEqual(frames[0],rest);assert.deepEqual(frames.at(-1),rest);assert(frames.some(r=>r.some((v,i)=>Math.abs(v-rest[i])>.01)),name+' moves');
 for(let n=-10;n<=1010;n++){const v=sampleBlenderMotion(name,n/1000);assert([...v].every(Number.isFinite));assert(Math.abs(v[0])<=1);assert(v[1]>=-.04&&v[1]<1.8);for(let i=6;i<9;i++)assert(v[i]>.9&&v[i]<1.25);}
}
const matrix=g=>{g.updateMatrixWorld(true);const a=[];g.traverse(o=>a.push(...o.matrixWorld.elements));return a;};
for(const id of Object.keys(BLENDER_MOTION.clips).filter(k=>k.startsWith('toy-'))){const a=homeModel(id,kit),b=homeModel(id,kit);scene.add(a,b);const original=matrix(a),untouched=matrix(b);for(let r=0;r<3;r++){poseToy(a,id,.43);assert(matrix(a).some((v,i)=>Math.abs(v-original[i])>.0001));assert.deepEqual(matrix(b),untouched);poseToy(a,id,1);assert.deepEqual(matrix(a),original,'exact endpoint '+id);poseToy(a,id,.66);poseToy(a,id,.66,true);assert.deepEqual(matrix(a),original,'reduced motion restores every part '+id);}}
const world=new ToyPlayWorld(scene,kit),state={ownedItems:['toy-blocks'],playmatToys:['toy-blocks'],playmatPositions:{'toy-blocks':{x:0,z:4,turn:0}},originalMatClearance84:true};world.sync(state);const player=new T.Group();player.position.copy(world.toys.get('toy-blocks').anchor.position);assert(world.play('toy-blocks',player.position));world.tick(1,player,{paused:true});assert.equal(world.effect.time,0);world.tick(.8,player);world.tick(3,player);assert.equal(world.effect,null);world.sync({...state,playmatToys:[],playmatPositions:{}});assert.equal(world.effect,null);assert.equal(world.toys.size,0);
for(const kind of ['travel','cat','sound','dance','theatre','family','garden','carrot','stationery','food']){const g=new T.Group();poseBlenderResponse(g,kind,.5);assert(matrix(g).every(Number.isFinite));poseBlenderResponse(g,kind,1);assert.equal(g.position.length(),0);assert.deepEqual(g.scale.toArray(),[1,1,1]);}
console.log('PASS: ten Blender actions; safe extents, exact endpoints, six native toys, child-part reset, independent clones, replay/pause/cancellation/reduced motion and every celebration style.');
