import assert from 'node:assert/strict';import {SchoolTHREE as T} from './dist/schoolbus/core.js';import {containActivityView} from './dist/schoolbus/activity-bounds.js';
const b=new T.Box3(new T.Vector3(-18,0,-26),new T.Vector3(18,8,8));
for(const aspect of [.56,.75,1,1.78,2.2])for(const x of[-15,0,15])for(const z of[-23,-8,5]){
 const cam=new T.PerspectiveCamera(55,aspect,.1,600),look=new T.Vector3(x,1.4,z);cam.position.copy(look).add(new T.Vector3(2.5,5.8,9));containActivityView(cam,look,b,{position:new T.Vector3(x,0,z)});
 for(const y of[.1,3.5]){const p=new T.Vector3(x,y,z).project(cam);assert(Math.abs(p.x)<.96&&Math.abs(p.y)<.96,'player stays visible');}
 const ray=new T.Raycaster();for(const sx of[-1,1])for(const sy of[-1,1]){ray.setFromCamera(new T.Vector2(sx,sy),cam);const hit=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),new T.Vector3());assert(hit);assert(hit.x>=b.min.x-.001&&hit.x<=b.max.x+.001);assert(hit.z>=b.min.z-.001&&hit.z<=b.max.z+.001);}
 assert(Number.isFinite(cam.zoom)&&cam.zoom<10);
}
console.log('PASS: all four viewport floor corners stay in bounds at 45 portrait/landscape edge/centre compositions.');
