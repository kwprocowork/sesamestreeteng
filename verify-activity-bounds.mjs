import assert from 'node:assert/strict';import {SchoolTHREE as T} from './dist/schoolbus/core.js';import {containActivityView} from './dist/schoolbus/activity-bounds.js';
const b=new T.Box3(new T.Vector3(-18,0,-26),new T.Vector3(18,8,8));
for(const aspect of [.56,.75,1,1.78,2.2])for(const x of[-15,0,15])for(const z of[-23,-8,5]){
 const cam=new T.PerspectiveCamera(55,aspect,.1,600),look=new T.Vector3(x,1.4,z);cam.position.copy(look).add(new T.Vector3(2.5,5.8,9));containActivityView(cam,look,b,{position:new T.Vector3(x,0,z)});
 for(const y of[.1,3.5]){const p=new T.Vector3(x,y,z).project(cam);assert(Math.abs(p.x)<.96&&Math.abs(p.y)<.96,'player stays visible');}
 const ray=new T.Raycaster();for(const sx of[-1,1])for(const sy of[-1,1]){ray.setFromCamera(new T.Vector2(sx,sy),cam);const hit=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),new T.Vector3());assert(hit);assert(hit.x>=b.min.x-.001&&hit.x<=b.max.x+.001);assert(hit.z>=b.min.z-.001&&hit.z<=b.max.z+.001);}
 assert(Number.isFinite(cam.zoom)&&cam.zoom<10);
}
console.log('PASS: all four viewport floor corners stay in bounds at 45 portrait/landscape edge/centre compositions.');

import {schoolBox,schoolMaterial} from './dist/schoolbus/core.js';
import {StoryFestival} from './dist/schoolbus/story-festival.js';
import {CAMPUS_SUPPORTED} from './dist/schoolbus/campus-explorer.js';
import {smoothActivityCamera} from './dist/schoolbus/smooth-camera.js';
const gradient={addColorStop(){}};globalThis.document={createElement(){const c={width:256,height:256,toDataURL:()=>''};c.getContext=()=>new Proxy({canvas:c,measureText:t=>({width:t.length*10}),createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,createPattern:()=>null},{get:(o,k)=>o[k]||(()=>{})});return c;}};globalThis.window={};const add=(p,g,c,x,y,z)=>{const m=new T.Mesh(g,schoolMaterial(c));m.position.set(x,y,z);p.add(m);return m;};const kit={cube:(c,x,y,z,w,h,d,p)=>add(p,schoolBox(w,h,d),c,x,y,z),cyl:(c,x,y,z,r,h,p)=>add(p,new T.CylinderGeometry(r,r,h),c,x,y,z),orb:(c,x,y,z,a,b=a,d=a,p)=>{const m=add(p,new T.SphereGeometry(1,10,8),c,x,y,z);m.scale.set(a,b,d);return m;},rod(c,a,b,r,p){const x=new T.Vector3(...a),y=new T.Vector3(...b),m=add(p,new T.CylinderGeometry(r,r,x.distanceTo(y)),c,0,0,0);m.position.copy(x).lerp(y,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),y.sub(x).normalize());return m;},labelBoard(){},practiceFriend(){const g=new T.Group();g.userData.arms=[new T.Group(),new T.Group()];g.userData.legs=[new T.Group(),new T.Group()];g.add(...g.userData.arms,...g.userData.legs);return g;}};
const festival=new StoryFestival(new T.Scene(),kit);
let samples=0;
for(const id of CAMPUS_SUPPORTED){
 festival.start(id);
 for(const aspect of [.56,.78,1.33,1.78]){
  const cam=new T.PerspectiveCamera(60,aspect,.1,600);
  const look=new T.Vector3(),position=new T.Vector3();
  const centre=festival.venue.bounds.getCenter(new T.Vector3());
  const first=new T.Vector3();
  for(let frame=0;frame<=60;frame++){
   festival.overview(frame/60,aspect,position,look);
   if(frame===0)first.copy(position);
   else assert(position.distanceTo(cam.position)<.3,'gentle intro dolly '+id);
   cam.position.copy(position);cam.lookAt(look);cam.updateMatrixWorld(true);
   const bounds=festival.venue.bounds;
   for(const x of [bounds.min.x,bounds.max.x])for(const z of [bounds.min.z,bounds.max.z]){
    const edge=new T.Vector3(x,0,z).project(cam);
    assert(Math.abs(edge.x)<.94&&Math.abs(edge.y)<.94,'full venue fits '+id);
   }
   samples++;
  }
  const actor={position:centre.clone().setY(0)};
  const target=actor.position.clone().add(new T.Vector3(0,1.35,0));
  const goalCamera=new T.PerspectiveCamera(60,aspect,.1,600);
  goalCamera.position.copy(target).add(new T.Vector3(3,7.2,12));
  containActivityView(goalCamera,target,festival.venue.bounds,actor);
  const last=cam.position.clone();
  smoothActivityCamera(cam,goalCamera.position,look,target,.016);
  assert(cam.position.distanceTo(last)<Math.max(4,cam.position.distanceTo(goalCamera.position)*.16),'bounded intro handoff '+id);
  assert(cam.position.toArray().every(Number.isFinite));
 }
 festival.stop();
}
console.log('PASS: '+CAMPUS_SUPPORTED.size+' story locations, '+samples+' overview frames across four viewport ratios, smooth handoff and finite camera transforms.');
