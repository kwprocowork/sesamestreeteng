import assert from 'node:assert/strict';
import {SchoolTHREE as T} from './dist/schoolbus/core.js';
import {BodyMissionWorld,matchesBodyPart} from './dist/body-world.js';
import {BODY_WORDS} from './dist/body.js';
import {pointBody,clearPoint} from './dist/schoolbus/learning-revision.js';
const add=(parent)=>{const g=new T.Group();parent?.add(g);return g;};
const kit={orb(c,x,y,z,a,b,d,p){const g=add(p);g.position.set(x,y,z);return g;},cube(c,x,y,z,w,h,d,p){const g=add(p);g.position.set(x,y,z);return g;}};
let tested=0;
for(const name of ['Bert','Ernie']){const root=new T.Group(),actor=new T.Group();root.add(actor);root.position.set(8,0,-14);root.rotation.y=.6;actor.scale.setScalar(1.12);actor.userData={arms:[new T.Group(),new T.Group()],legs:[new T.Group(),new T.Group()]};actor.add(...actor.userData.arms,...actor.userData.legs);const station={actor,spec:{name,color:0xe9b75d},zones:[]};BodyMissionWorld.prototype.addAnatomy.call({kit},station);
 for(const word of BODY_WORDS)for(const side of ['', 'left','right']){const zone=station.zones.find(z=>matchesBodyPart(z.userData.part,{word,side}));if(!zone)continue;actor.campusZone=zone;pointBody({model:actor,home:new T.Vector3()},.5,kit);root.updateMatrixWorld(true);const arrow=actor.userData.bodyArrow;assert(arrow.getWorldPosition(new T.Vector3()).distanceTo(zone.getWorldPosition(new T.Vector3()))<1e-6,'arrow tip tracks '+name+' '+side+' '+word);assert(arrow.isSprite);assert.equal(arrow.material.depthTest,false);assert.equal(arrow.material.depthWrite,false);assert(actor.userData.arms.every(a=>a.visible));assert(!actor.pointPose,'no surrogate pointing arm');assert.equal(arrow.center.x,244/256);clearPoint(actor);assert(!arrow.visible);tested++;}
 const count=actor.children.length;for(let i=0;i<100;i++)pointBody({model:actor,home:new T.Vector3()},.5,kit);assert.equal(actor.children.length,count,'reuse one arrow per friend');}
console.log('PASS: '+tested+' anatomical arrow targets, side accuracy under transforms, visible arms, billboard/depth/anchor settings, cleanup and replay reuse.');
