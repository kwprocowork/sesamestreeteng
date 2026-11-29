// Exact visible-triangle checks for town conversations/mini games. Large batched
// facades cannot be handled by a single world-wide bounding rectangle.
import {SchoolTHREE as T} from './core.js?v=83z';
const visible=o=>{for(let n=o;n;n=n.parent)if(!n.visible)return false;return true;};
const inside=(o,root)=>{for(let n=o;n;n=n.parent)if(n===root)return true;return false;};
const actor=o=>{for(let n=o;n;n=n.parent)if(n.userData.spec||n.userData.arms||n.userData.neighbour!==undefined)return true;return false;};
export class ForegroundGuard{
 constructor(){this.changed=[];this.cache=new WeakMap();this.ray=new T.Raycaster();}
 restore(){for(const [m,material]of this.changed)m.material=material;this.changed=[];}
 guard(camera,roots,subjects){this.restore();camera.updateMatrixWorld(true);this.ray.camera=camera;const meshes=[];for(const root of roots.filter(Boolean))if(visible(root)){root.updateWorldMatrix(true,true);root.traverse(m=>{if(m.isMesh&&visible(m)&&!actor(m)&&!subjects.some(s=>inside(m,s)))meshes.push(m);});}const blocked=new Set();for(const s of subjects.filter(Boolean)){s.updateWorldMatrix(true,true);const b=new T.Box3().setFromObject(s);if(b.isEmpty())continue;const c=b.getCenter(new T.Vector3());for(const y of[c.y,Math.max(b.min.y+.4,b.max.y-.25)]){const target=c.clone().setY(y),delta=target.sub(camera.position),distance=delta.length();this.ray.set(camera.position,delta.normalize());this.ray.far=Math.max(0,distance-.2);for(const h of this.ray.intersectObjects(meshes,false))if(h.point.y>.2)blocked.add(h.object);}}// Also clear large near-camera scenery that covers most of the play area,
 // even if the two centre rays happen to pass just above its sign/awning.
 const reach=Math.min(...subjects.filter(Boolean).map(o=>camera.position.distanceTo(o.getWorldPosition(new T.Vector3()))));this.ray.far=Math.max(0,reach-.6);for(const [x,y]of[[-.7,0],[.7,0],[0,-.6],[-.6,-.6],[.6,-.6],[0,.6]]){this.ray.setFromCamera(new T.Vector2(x,y),camera);for(const h of this.ray.intersectObjects(meshes,false))if(h.point.y>.2)blocked.add(h.object);}
 for(const mesh of blocked){const original=mesh.material;let cached=this.cache.get(mesh);if(!cached||cached.original!==original){const list=(Array.isArray(original)?original:[original]).map(m=>{const q=m.clone();q.transparent=true;q.opacity=.06;q.depthWrite=false;return q;});cached={original,material:Array.isArray(original)?list:list[0]};this.cache.set(mesh,cached);}this.changed.push([mesh,original]);mesh.material=cached.material;}}
}
