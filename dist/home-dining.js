import * as THREE from './assets/three.module.js';
import {schoolBox,schoolMaterial} from './schoolbus/core.js?v=104';

const chairStyles=[
 {x:-1.84,z:0,yaw:Math.PI/2,color:0x82c9bf},
 {x:1.84,z:0,yaw:-Math.PI/2,color:0xf2b27d},
 {x:0,z:-1.58,yaw:0,color:0xb6b8eb},
 {x:0,z:1.58,yaw:Math.PI,color:0xf2cf76},
];

export function buildHomeDining(house){
 const root=new THREE.Group(),table=new THREE.Group(),seats=[];
 root.name='Oak dining nook';table.name='Dining table with teapot and cups';
 house.add(root);root.add(table);
 const box=(parent,color,x,y,z,w,h,d)=>{
  const mesh=new THREE.Mesh(schoolBox(w,h,d),schoolMaterial(color));
  mesh.position.set(x,y,z);mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);
  return mesh;
 };
 const pottery=(parent,color,geometry,x,y,z)=>{
  const mesh=new THREE.Mesh(geometry,schoolMaterial(color,{roughness:.36}));
  mesh.position.set(x,y,z);mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);
  return mesh;
 };
 const oak=0xb98254;
 box(table,0xf0c898,0,1.52,0,2.52,.20,2.0);
 box(table,oak,0,1.34,0,2.26,.19,1.75);
 for(const x of [-.96,.96])for(const z of [-.70,.70]){
  box(table,oak,x,.69,z,.17,1.38,.17);
  box(table,0xe3aa73,x,.15,z,.2,.24,.2);
 }
 box(table,0xe9aa99,0,1.628,0,.71,.023,1.91);
 for(const z of [-.79,.79]){
  box(table,0xffded0,0,1.643,z,.69,.01,.042);
 }
 const blue=0x5e9fb7;
 const pot=pottery(table,blue,new THREE.SphereGeometry(.24,22,14),0,1.84,-.12);
 pot.scale.set(1,.82,.89);
 pottery(table,0xa9d2d6,new THREE.SphereGeometry(.10,14,9),0,2.02,-.12).scale.y=.38;
 pottery(table,blue,new THREE.TorusGeometry(.102,.026,8,18),-.23,1.87,-.12);
 pottery(table,blue,new THREE.CylinderGeometry(.036,.073,.22,14),.236,1.91,-.12).rotation.z=-.91;
 for(const x of [-.82,.82]){
  pottery(table,0xffe6c1,new THREE.CylinderGeometry(.16,.13,.033,24),x,1.64,.22);
  pottery(table,0xfff0d7,new THREE.CylinderGeometry(.088,.064,.125,18),x,1.71,.22);
  pottery(table,0xfff0d7,new THREE.TorusGeometry(.045,.012,8,16),x+.082,1.725,.22);
 }
 const chairs=chairStyles.map(({x,z,yaw,color},index)=>{
  const chair=new THREE.Group(),id='dining-chair-'+(index+1);
  chair.name='Dining chair '+(index+1);chair.userData.diningChair=id;
  chair.position.set(x,0,z);chair.rotation.y=yaw;root.add(chair);
  for(const a of [-.36,.36])for(const b of [-.35,.35]){
   box(chair,oak,a,.38,b,.13,.76,.13);
   if(b<0)box(chair,oak,a,1.16,b,.13,.87,.13);
  }
  box(chair,color,0,.78,0,.99,.17,.93);
  box(chair,color,0,1.49,-.36,1.01,.36,.15);
  box(chair,0xfff0d7,0,1.535,-.274,.41,.026,.018);
  seats.push({id,x,z,yaw,dining:true});
  return chair;
 });
 return {root,table,chairs,seats,blocks:[],place(x,z){
  root.position.set(x,0,z);
  this.seats=seats.map(seat=>({...seat,x:seat.x+x,z:seat.z+z}));
  this.blocks=diningBlocks(x,z);
 }};
}

export function diningBlocks(x,z){
 return [[x-1.42,x+1.42,z-1.16,z+1.16],...chairStyles.map(seat=>[
  x+seat.x-.56,x+seat.x+.56,z+seat.z-.56,z+seat.z+.56
 ])];
}

export function diningApproaches(seat,distance){
 // Approach from either open side, clear of the chair back and the table.
 return [Math.PI/2,-Math.PI/2,Math.PI*.67,-Math.PI*.67].map(offset=>[
  seat.x+Math.sin(seat.yaw+offset)*distance,
  seat.z+Math.cos(seat.yaw+offset)*distance
 ]);
}
