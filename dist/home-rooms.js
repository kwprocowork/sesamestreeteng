import {finishHomeDepth} from './schoolbus/scene-depth.js?v=152';
import * as THREE from './assets/three.module.js';

export const rooms={
  wash:{name:'Washroom',hallX:-10.65,doorX:-7,bounds:[-19.7,-4,-10,4.6],color:0x26bfc6,wall:0xb7f3e7,floor:0xa3dded,spawn:[-12,.8],blocks:[[-8.18,-4.62,-3.17,.35],[-19.5,-17.7,-5.6,-2.3],[-17.9,-12.6,-9.4,-6.3]]},
  reading:{name:'Reading Corner',hallX:-5.25,doorX:6,bounds:[-8.6,8.6,-13.42,3],color:0xed7c61,wall:0xffe4a7,floor:0xffcb97,spawn:[0,-.6],blocks:[[-4,4.25,-12.7,-10.4],[-7.75,-5.1,-8.8,-6.5],[6.32,8.40,-8.22,-2.54]]},
  bedroom:{name:'Bedroom',hallX:5.25,doorX:9.9,bounds:[7,24,-14,3.5],color:0x9474da,wall:0xd8d0fa,floor:0xc2b4e8,spawn:[16,.3],blocks:[[7.2,9.9,-7.75,-2.9],[13.52,17.39,-12.82,-8.3],[17.6,19.03,-12.81,-11.18]]},
  storage:{name:'Storeroom',hallX:10.65,doorX:22.3,bounds:[8,25,0,15],color:0xe48c31,wall:0xffdaa5,floor:0xe5b98c,spawn:[15,10.8],blocks:[[15.3,19.2,.3,2.1],[8.2,11.65,.4,3.2],[23.12,24.92,5.22,14.82]]}
};
export const hallDoors=Object.entries(rooms).map(([key,r])=>({id:'door-'+key,name:r.name,action:'Open '+r.name,point:[r.hallX,-5.65],returnPoint:[r.hallX,-4.92]}));
export function roomWalk(key,x,z,extra=[]){
  const {bounds:[l,r,b,f],blocks}=rooms[key];
  return x>l+.55&&x<r-.55&&z>b+.55&&z<f-.55&&![...blocks,...extra].some(([l,r,b,f])=>x>l&&x<r&&z>b&&z<f);
}
export function roomClamp(key,v){
  const [l,r,b,f]=rooms[key].bounds;
  v.x=THREE.MathUtils.clamp(v.x,l+.48,r-.48);v.z=THREE.MathUtils.clamp(v.z,b+.48,f-.48);
  v.y=THREE.MathUtils.clamp(v.y,1.25,7.48);return v;
}
const cream=0xfff5dc;
export const ROOM_DOOR_PALETTE={wash:0xc1d5cc,reading:0xd9cbb9,bedroom:0xd0cbda,storage:0xd7c9ab};
function moulding(group,x,y,z,r,thick,color,arc=Math.PI*2){
  const m=new THREE.Mesh(new THREE.TorusGeometry(r,thick,10,40,arc),new THREE.MeshStandardMaterial({color,roughness:.6}));
  m.position.set(x,y,z);group.add(m);return m;
}
function door(kit,parent,x,z,color,text,key){
  const {box,orb,board}=kit,g=new THREE.Group();parent.add(g);g.position.set(x,0,z);g.userData.homeDoorKey=key;g.userData.trimColor=color;
  box(cream,0,2.12,0,3.17,4.24,.34,g);
  orb(cream,0,4.18,0,1.58,.82,.17,g);
  box(color,0,2.13,.22,2.78,4.25,.22,g);
  orb(color,0,4.18,.22,1.39,.62,.11,g);
  for(const side of [-1,1])box(cream,side*.64,1.16,.36,.93,1.42,.06,g);
  orb(0x344d67,0,3.43,.37,.57,.57,.07,g);
  orb(0xdce9e5,0,3.43,.45,.43,.43,.05,g);
  orb(0xceaf7c,1.02,2.16,.47,.18,.18,.17,g);
  board(text,0,5.35,.25,4.55,g);
  return g;
}
function modelRoom(kit,key,root){
  const {box,orb,cyl}=kit,r=rooms[key],[l,e,b,f]=r.bounds,x=(l+e)/2,z=(b+f)/2,w=e-l,d=f-b;
  const floor=box(r.floor,x,-.14,z,w+.5,.30,d+.5,root);
  box(cream,x,8.13,z,w+.5,.30,d+.5,root);
  for(const at of [b,f]){
    box(r.wall,x,4,at,w+.28,8.2,.28,root);
    box(r.color,x,.62,at+(at===b?.19:-.19),w,1.18,.13,root);
  }
  for(const at of [l,e]){
    box(r.wall,at,4,z,.28,8.2,d,root);
    box(r.color,at+(at===l?.18:-.18),.62,z,.13,1.18,d,root);
  }
  // A soft local lamp keeps the colours legible under the solid roof.
  const lamp=new THREE.PointLight(0xfff3dc,32,24,2);
  lamp.position.set(x,6.7,z);root.add(lamp);
  cyl(cream,x,7.64,z,.035,.7,root);
  orb(r.color,x,7.12,z,.75,.30,.75,root);
  orb(cream,x,6.95,z,.58,.12,.58,root);
  root.children.filter(o=>o.isMesh&&o.position.y>=7.9).forEach(roof=>{roof.castShadow=false;});
  // Inlaid border and arched windows tie the rooms together in their own palettes.
  const border=cream;
  for(const dx of [l+.55,e-.55])box(border,dx,.028,z,.15,.025,d-.9,root);
  for(const dz of [b+.55,f-.55])box(border,x,.028,dz,w-.9,.025,.15,root);
  const windowZ=z+1.5;
  orb(cream,e-.19,4.65,windowZ,.14,1.62,1.38,root);
  orb(0x9bdadf,e-.34,4.65,windowZ,.12,1.39,1.16,root);
  box(cream,e-.48,4.65,windowZ,.10,2.7,.09,root);
  box(cream,e-.48,4.65,windowZ,.10,.09,2.22,root);
  if(key==='wash'){
    const x=-6.4,z=-1.3;
    const toilet=new THREE.Group();toilet.name='Toilet fixture';root.add(toilet);
    cyl(cream,x,.35,z,.55,.7,toilet);
    orb(0xfffaf0,x,.77,z,.72,.41,.89,toilet);
    orb(0x98c9d0,x,1.08,z,.53,.08,.67,toilet);
    box(cream,x,1.30,z-.82,1.35,1.35,.42,toilet);
    box(0x79caca,x+.39,1.71,z-.58,.29,.10,.10,toilet);
    const curtain=new THREE.Group();
    curtain.name='Toilet privacy curtain';curtain.position.set(x,0,z);curtain.visible=false;root.add(curtain);
    for(let side=0;side<4;side++){
      const sheet=new THREE.Group();
      sheet.rotation.y=side*Math.PI/2;
      curtain.add(sheet);
      const cloth=new THREE.PlaneGeometry(3.44,4.45,48,3);
      const points=cloth.attributes.position;
      for(let i=0;i<points.count;i++){
        const u=points.getX(i),v=points.getY(i);
        points.setXYZ(i,u*(1+.015*(1-v/2.225)),v+.048*Math.cos(20*u),1.69+.083*Math.cos(21*u));
      }
      cloth.computeVertexNormals();
      const mesh=new THREE.Mesh(cloth,new THREE.MeshStandardMaterial({color:0x77bec0,roughness:.99,side:THREE.DoubleSide}));
      mesh.position.y=2.32;mesh.castShadow=true;mesh.receiveShadow=true;sheet.add(mesh);
      box(0xe8c984,0,4.63,1.69,3.52,.095,.095,sheet);
    }
    // Opaque canopy seals the full stall footprint during use, including above an orbiting camera.
    const privacyRoof=box(0x78b6b7,0,4.62,0,3.56,.23,3.56,curtain);
    privacyRoof.name='Opaque toilet privacy canopy';
    for(const side of [-1,1])box(0xe8c984,side*1.76,4.76,0,.065,.055,3.57,curtain);
    // Ripple tiles, a porthole over the sink, and a whale-shaped soaking tub.
    for(let i=0;i<8;i++)for(let j=0;j<3;j++)box((i+j)%2?0x64d4cd:0x91e1e3,l+.17,1.5+j*.72,b+.98+i*1.67,.14,.67,1.59,root);
    for(const [rad,col,dx] of [[1.02,0xf9ca59,.26],[.80,0xa9deef,.36]])orb(col,l+dx,4.72,-3.9,.09,rad,rad,root);
    const tub=new THREE.Group();tub.name='Whale bathtub';root.add(tub);
    orb(0x52b9db,-15.2,.76,-7.9,2.30,.75,1.15,tub);
    orb(cream,-15.2,1.31,-7.9,2.15,.28,1.02,tub);
    orb(0x67d8dd,-15.2,1.52,-7.9,1.84,.12,.80,tub);
    for(const side of [-1,1])orb(0x4daed2,-17.1+side*.28,1.65,-8.0,.37,.41,.17,tub);
    orb(0x273960,-13.73,.88,-7.06,.10,.11,.06,tub);
    const foam=new THREE.Group();foam.name='Bubble bath foam';foam.position.set(-15.2,1.57,-7.9);foam.visible=false;root.add(foam);
    orb(0xfffbef,0,.0,0,1.98,.28,1.15,foam);
    for(let i=0;i<34;i++){
      const angle=i*2.40,ring=.38+(i%5)*.13,radius=.135+(i%7)*.019;
      const puff=orb([0xfff9ed,0xd5f8fc,0xf2eeff][i%3],Math.cos(angle)*ring*1.9,
        .09+(i%6)*.048,Math.sin(angle)*ring*1.1,radius,radius,radius,foam);
      puff.userData.bubbleY=puff.position.y;
    }
    orb(0xfad45b,-16.52,1.83,-7.37,.32,.20,.23,root);
    orb(0xffdb68,-16.40,2.00,-7.31,.16,.15,.15,root);
    orb(0xff9561,-16.26,1.95,-7.23,.105,.052,.081,root);
    for(let i=0;i<9;i++)moulding(root,l+1.35+i*1.05,4.55+Math.sin(i*1.7),b+.19,.17+(i%3)*.14,.055,cream);
  }else if(key==='reading'){
    orb(0xcf735d,-1.8,.045,-5.4,3.80,.045,2.53,root);
    orb(0xffcf85,-1.8,.079,-5.4,3.50,.035,2.29,root);
    // Giant clothbound books frame a cushioned chair beneath the tree canopy.
    for(let i=0;i<6;i++){
      const h=2.7+(i%3)*.52;
      box([0x379c8c,0xd97a58,0xe1aa45][i%3],l+.25,h/2,b+2+i*1.12,.36,h,.96,root);
      box(cream,l+.46,h-.32,b+2+i*1.12,.07,.11,.85,root);
    }
    cyl(0xa97751,-6.9,2.05,-10.1,.37,4.1,root);
    for(let i=0;i<7;i++)orb(i%2?0x77cfa0:0x49af89,-6.7+Math.cos(i)*1.15,4.4+Math.sin(i)*.55,-10.3,.91,.83,.61,root);
    orb(0xe58365,-6.45,.5,-7.78,1.22,.55,1.00,root);
    orb(0xffb36e,-6.45,1.27,-8.40,1.21,1.15,.36,root);
    orb(0xffde8a,-6.45,.92,-7.66,1.05,.24,.87,root);
  }else if(key==='bedroom'){
    orb(0xaf96cf,16.1,.046,-4.05,3.42,.045,2.37,root);
    // Night-sky mural, moon and a striped canopy anchored behind the bed.
    box(0x605caa,17.4,4.06,b+.17,11.45,7.65,.12,root);
    for(let i=0;i<25;i++){
      const s=.10+(i%3)*.055;
      box(0xffdf85,12.15+(i%9)*1.18,3.42+(i*17%13)*.30,b+.27,s,s,.08,root).rotation.z=Math.PI/4;
    }
    orb(0xffdc85,20.5,5.91,b+.31,.85,.85,.12,root);
    orb(0x605caa,20.86,6.15,b+.45,.70,.70,.08,root);
    for(let i=0;i<7;i++)box(i%2?0xb290e5:0xecbbf5,13.83+i*.54,4.55,-12.40,.54,.19,1.98,root).rotation.x=.15;
    for(const at of [13.67,17.27])cyl(0xd6a1ce,at,2.23,-13.05,.09,4.47,root);
  }else{
    // Bin labels, pegboard and a large wind-up key turn storage into a toy workshop.
    box(0x499a94,12.55,3.65,b+.19,7.8,4.85,.18,root);
    for(let i=0;i<36;i++)orb(0x317675,9.2+i%9*.78,2.12+Math.floor(i/9)*.90,b+.32,.075,.075,.04,root);
    for(let i=0;i<3;i++)box([0xf08065,0x7cbfc7,0xffbe64][i],9.83,.48+i*.88,b+1.65,2.42-i*.16,.83,1.77,root);
    for(const at of [11.12,12.18])moulding(root,at,4.16,b+.49,.5,.12,0xffca64);
    box(0xffca64,11.64,3.19,b+.48,.22,1.45,.14,root);
    box(0xffca64,12,2.56,b+.48,.85,.23,.14,root);
  }
  return floor;
}
export function makeRoomDoors(kit){
  const groups={},doors={hall:[]};
  for(const [key,r] of Object.entries(rooms)){
    const group=new THREE.Group();group.name=r.name+' interior';groups[key]=group;
    const doorColor=ROOM_DOOR_PALETTE[key];
    const floor=modelRoom(kit,key,group);
    doors.hall.push(door(kit,kit.house,r.hallX,-7.24,doorColor,r.name,key));
    doors[key]=[door(kit,group,r.doorX,r.bounds[2]+.35,doorColor,'Playroom','hall')];
    const [left,right,back,front]=r.bounds;
    finishHomeDepth(group,key,{left,right,back,front,ceiling:8.13},floor,doors[key]);
  }
  return {groups,doors};
}
