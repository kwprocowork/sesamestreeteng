import * as T from './assets/three.module.js';
import {purchasedModel} from './toy-play.js?v=160';
import {attachAccessory,isWearable} from './shop.js?v=160';

export const departments=[
 ['all','All'],['furniture','Furniture'],['toys','Toy shop'],['decoration','Home décor'],
 ['plush','Soft toys'],['sheet','Bed linen'],['clothes','Clothes'],['accessories','Accessories']
];
export const departmentFor=item=>['plush','sheet'].includes(item.kind)?item.kind:item.category;
export function productGroups(inventory,department,filter,state){
 const groups=new Map();
 for(const item of inventory){
  if(department!=='all'&&departmentFor(item)!==department)continue;
  const owned=state.ownedItems.includes(item.id);
  if(filter==='available'&&(owned||item.price>state.stickers))continue;
  if(filter==='owned'&&!owned)continue;
  const key=item.design||item.id;
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(item);
 }
 return [...groups.values()];
}

// One reusable showroom. Render only while it is open and the subject is moving.
let studio;
export function showroom(host,kit,item,appearance,reduced){
 if(!studio){
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-4,4,2,-2,.1,60);
  const key=new T.DirectionalLight(0xfff1d8,2.1);
  key.position.set(-4,7,6);
  const rim=new T.DirectionalLight(0xffecd0,1.2);rim.position.set(4,5,-4);
  scene.add(new T.HemisphereLight(0xfffaff,0xeac8bc,1.95),key,rim);
  studio={renderer,scene,camera};
 }
 const {renderer,scene,camera}=studio;
 cancelAnimationFrame(studio.frame);
 if(studio.display){
  studio.display.traverse(m=>{
   if(m.geometry&&!kit.shared(m.geometry))m.geometry.dispose();
   if(m.material&&!kit.shared(m.material))m.material.dispose();
  });
  scene.remove(studio.display);
 }
 const display=studio.display=new T.Group();
 scene.add(display);
 const actor=kit.actor(appearance);
 const wearable=isWearable(item);
 if(wearable)attachAccessory(actor,item.id);
 const product=purchasedModel(item.id,kit);
 const focus=new T.Group();
 const bounds=new T.Box3().setFromObject(product),size=bounds.getSize(new T.Vector3());
 const center=bounds.getCenter(new T.Vector3());
 product.position.sub(center);
 focus.add(product);focus.scale.setScalar(2.08/Math.max(size.x,size.y,size.z,.01));
 focus.position.set(1.58,.41+size.y*focus.scale.x/2,0);
 display.add(focus,actor);
 const actorBounds=new T.Box3().setFromObject(actor);
 actor.scale.setScalar(Math.min(1,2.84/Math.max(...actorBounds.getSize(new T.Vector3()).toArray())));
 actor.position.set(-1.36,-actorBounds.min.y*actor.scale.x+.055,.2);
 for(const [radius,h,y,color] of [[1.42,.28,.14,0xeeb475],[1.48,.12,.34,0xfff1da],[1.43,.036,.24,0xcf8847]]){
  kit.cyl(color,1.58,y,0,radius,h,display);
 }
 const floor=kit.cyl(0xfaf0d8,-1.36,.01,.2,1.45,.082,display);
 floor.scale.z=.68;
 host.replaceChildren(renderer.domElement);
 let spin=-.38,drag=null,elapsed=0,last=performance.now(),width=0,height=0;
 const canvas=renderer.domElement;
 canvas.onpointerdown=e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId);};
 canvas.onpointermove=e=>{
  if(drag===null)return;
  spin+=(e.clientX-drag)*.017;drag=e.clientX;
  focus.rotation.y=spin;
  if(wearable)actor.rotation.y=spin+.7;
  renderer.render(scene,camera);
 };
 canvas.onlostpointercapture=()=>{drag=null;};
 function draw(now){
  if(!host.isConnected||host.closest('[hidden]'))return;
  const dt=Math.min(.05,(now-last)/1000);last=now;
  if(!reduced&&drag===null)elapsed+=dt;
  if(host.clientWidth!==width||host.clientHeight!==height){
   width=host.clientWidth;height=host.clientHeight;
   renderer.setSize(width,height,false);
   const aspect=width/Math.max(1,height),half=Math.max(1.91,3.46/aspect);
   Object.assign(camera,{left:-half*aspect,right:half*aspect,top:half,bottom:-half});
   camera.position.set(0,4.3,12);camera.lookAt(0,1.46,0);camera.updateProjectionMatrix();
  }
  if(drag===null){
   focus.rotation.y=spin+.36*Math.sin(elapsed*.88);
   actor.rotation.y=wearable?spin+.7+.25*Math.sin(elapsed):.58;
   actor.userData.arms.forEach((arm,i)=>{
    if(i===1&&item.kind==='carry')arm.rotation.x=-.87;
    else arm.rotation.z=(i?1:-1)*(i?.75+.19*Math.sin(elapsed*3):.21);
   });
  }
  renderer.render(scene,camera);
  if(!reduced)studio.frame=requestAnimationFrame(draw);
 }
 draw(last);
}
