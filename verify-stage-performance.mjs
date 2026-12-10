import assert from 'node:assert/strict';
import * as T from './dist/assets/three.module.js';
import {STAGE_MOTION} from './dist/schoolbus/stage-motion-data.js';
import {stageBeat,poseFriendlyDance,resetStagePose} from './dist/schoolbus/stage-motion.js';
import {ContextEffects,PERFORMANCE_THEMES} from './dist/schoolbus/context-effects.js';
import {addSearchMotion,tickSearchMotion,clearSearchMotion} from './dist/schoolbus/search-motions.js';
import {CampusExplorer} from './dist/schoolbus/campus-explorer.js';
assert.match(STAGE_MOTION.tool,/Blender/);assert.equal(Object.keys(STAGE_MOTION.curves).length,10);
for(const [name,values]of Object.entries(STAGE_MOTION.curves)){assert.equal(values.length,145);for(let j=-5;j<=1005;j++)assert(Number.isFinite(stageBeat(name,j/1000)));}
assert(stageBeat('open',.1)<.02);assert(stageBeat('open',.6)>.99);assert(stageBeat('travel',.15)===0);assert.equal(stageBeat('return',1),0);
const parent=new T.Group();parent.position.set(8,0,3);const subject=new T.Group();parent.add(subject);subject.position.set(-4,1,2);const effects=new ContextEffects(parent);assert.equal(Object.keys(PERFORMANCE_THEMES).length,11);
const values=g=>{g.updateMatrixWorld(true);const v=[];g.traverse(o=>v.push(...o.matrixWorld.elements));return v;};
for(const id of Object.keys(PERFORMANCE_THEMES)){
 assert(effects.start(id,subject));assert(effects.root.position.distanceTo(subject.position)<1e-8);effects.tick(1,{paused:true});assert.equal(effects.active.time,0);
 assert.equal(effects.active.bits.length,12);assert.equal(effects.ripples.length,2);
 let visible=false,ringVisible=false;for(let i=0;i<65;i++){effects.tick(.05);assert(values(effects.root).every(Number.isFinite));if(effects.active)visible||=effects.active.bits.some(b=>b.mat.opacity>.1);ringVisible||=effects.ripples.some(r=>r.material.opacity>.1);}assert(visible&&ringVisible,id+' visible layered feedback');assert(!effects.active);assert(!effects.root.visible);effects.start(id,subject);effects.tick(.1,{reduced:true});assert(!effects.active);assert(!effects.root.visible);
}
assert(effects.pools.size<=11);effects.start('cat-search',subject);assert.equal(effects.active.kind,'sound','no paw hint at an empty hiding place');effects.clear();
const partner=new T.Group();partner.position.set(3,0,4);partner.rotation.y=.4;const original=values(partner);for(let replay=0;replay<3;replay++){poseFriendlyDance(partner,.5);assert(Math.abs(partner.rotation.y-.4)<=.25);poseFriendlyDance(partner,1);assert.deepEqual(values(partner),original);poseFriendlyDance(partner,.3);resetStagePose(partner);assert.deepEqual(values(partner),original);}
const kit={cube(c,x,y,z,w,h,d,p){const o=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:c}));o.position.set(x,y,z);p.add(o);return o;},orb(c,x,y,z,a,b,d,p){const o=new T.Mesh(new T.SphereGeometry(1,10,8),new T.MeshStandardMaterial({color:c}));o.scale.set(a,b,d);o.position.set(x,y,z);p.add(o);return o;},cyl(c,x,y,z,r,h,p){const o=new T.Mesh(new T.CylinderGeometry(r,r,h),new T.MeshStandardMaterial({color:c}));o.position.set(x,y,z);p.add(o);return o;}};
for(const id of ['cat','ball'])for(let index=0;index<4;index++){const s={kind:'search',index,prop:new T.Group(),model:new T.Group(),empty:true};addSearchMotion(s,kit,id);const before=values(s.searchMotion.g);for(let i=0;i<=100;i++)tickSearchMotion(s,i/100,false);clearSearchMotion(s);assert.deepEqual(values(s.searchMotion.g),before,'search hinge/cushion resets exactly');}
// Exercise the real common stage clock and food path, not a duplicate implementation.
const model=new T.Group();model.position.set(0,1.4,0);const baby=new T.Group();baby.userData={};const s={index:0,kind:'food',word:'egg',model,home:model.position.clone(),baby};let cues=0;const c={active:s,time:0,id:'wants',kit:{},showResult:false,onPerformance(){cues++;}};
assert.equal(CampusExplorer.prototype.tick.call(c,2,{paused:true}),false);assert.equal(c.time,0);for(let i=0;i<96;i++)CampusExplorer.prototype.tick.call(c,.05,{});assert(model.position.distanceTo(s.home)<1e-6,'food returns from mouth path');assert.equal(cues,0,'no satisfaction hearts for a declined trial');
effects.dispose();assert(!parent.children.includes(effects.root));console.log('PASS: ten Blender performance curves, eleven contextual effects, exact local anchors, pause/reduced-motion/cleanup, bounded dance/replay, eight search resets and real food reach/return.');
