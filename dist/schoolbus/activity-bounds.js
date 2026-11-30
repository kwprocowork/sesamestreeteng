import {SchoolTHREE as T} from './core.js?v=87a';
const history=new WeakMap();
const floor=new T.Plane(new T.Vector3(0,1,0),0);
// Solve against the authored floor AND the visible player, rather than hiding
// subjects to clear the camera or translating them offscreen near an edge.
export function containActivityView(camera,look,bounds,player=null,target=null){
 if(!bounds||camera.position.y<.5)return;
 const original=camera.position.clone(),aim=look.clone(),b=bounds.clone();
 b.min.x+=.12;b.max.x-=.12;b.min.z+=.12;b.max.z-=.12;
 const avatar=player?.position||aim.clone().setY(0),ray=new T.Raycaster();
 const corners=[];for(const x of[-.65,.65])for(const z of[-.45,.45])for(const y of[.1,3.5])corners.push(avatar.clone().add(new T.Vector3(x,y,z)));
 if(target)corners.push(target.clone());
 const base=Math.atan2(original.x-aim.x,original.z-aim.z),centre=b.getCenter(new T.Vector3()),inside=Math.atan2(centre.x-avatar.x,centre.z-avatar.z);
 const solve=(pos)=>{
  let zoom=1;
  for(let i=0;i<25;i++,zoom*=1.1){
   camera.position.copy(pos);look.copy(aim);camera.zoom=zoom;
   camera.updateProjectionMatrix();camera.lookAt(look);camera.updateMatrixWorld(true);const points=[];
   for(const x of[-1,1])for(const y of[-1,1]){ray.setFromCamera(new T.Vector2(x,y),camera);const p=ray.ray.intersectPlane(floor,new T.Vector3());if(p)points.push(p);}
   const view=points.length===4?new T.Box3().setFromPoints(points):null;
   if(!view||view.max.x-view.min.x>b.max.x-b.min.x||view.max.z-view.min.z>b.max.z-b.min.z)continue;
   const fit=(lo,hi,min,max)=>lo<min?min-lo:hi>max?max-hi:0;
   const delta=new T.Vector3(fit(view.min.x,view.max.x,b.min.x,b.max.x),0,fit(view.min.z,view.max.z,b.min.z,b.max.z));
   camera.position.add(delta);look.add(delta);camera.lookAt(look);camera.updateMatrixWorld(true);
   if(corners.every(p=>{const v=p.clone().project(camera);return Math.abs(v.x)<.96&&Math.abs(v.y)<.96&&v.z<1;})){history.set(camera,{bounds,offset:pos.clone().sub(aim)});return true;}
  }
  return false;
 };
 const distance=Math.hypot(original.x-aim.x,original.z-aim.z),height=Math.max(original.y-aim.y,distance*.6);
 const previous=history.get(camera);
 if(previous?.bounds===bounds&&solve(aim.clone().add(previous.offset)))return;
 if(solve(new T.Vector3(original.x,aim.y+height,original.z)))return;
 for(const yaw of[inside+Math.PI,inside+Math.PI+.65,inside+Math.PI-.65,inside,inside+.65,inside-.65,base+Math.PI,base+Math.PI/2,base-Math.PI/2])for(const slope of[1,1.6,2.4])for(const d of[7,10,13]){
  if(solve(aim.clone().add(new T.Vector3(Math.sin(yaw)*d,d*slope,Math.cos(yaw)*d))))return;
 }
}

export function constrainActivityGoal(camera,position,look,bounds,player,target){
 const probe=camera.userData.activityProbe||(camera.userData.activityProbe=new T.PerspectiveCamera());
 probe.fov=camera.fov;probe.aspect=camera.aspect;probe.near=camera.near;probe.far=camera.far;
 probe.position.copy(position);containActivityView(probe,look,bounds,player,target);
 position.copy(probe.position);camera.zoom=probe.zoom;camera.updateProjectionMatrix();
}
