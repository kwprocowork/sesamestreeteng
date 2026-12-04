import * as THREE from './assets/three.module.js';
import {CHARACTERS,createCharacterModel} from './character-models.js?v=127';
import {PARK_ROSTER,createParkActor} from './park-trailer.js?v=104';

const sphere=new THREE.SphereGeometry(1,24,16);
const paint=new Map();
function material(color){
  if(!paint.has(color))paint.set(color,new THREE.MeshStandardMaterial({color,roughness:.77}));
  return paint.get(color);
}
export function form(parent,geometry,color,x,y,z,sx=1,sy=1,sz=1){
  const mesh=new THREE.Mesh(geometry,material(color));
  mesh.position.set(x,y,z);
  mesh.scale.set(sx,sy,sz);
  mesh.castShadow=mesh.receiveShadow=true;
  parent.add(mesh);
  return mesh;
}
export function oval(parent,color,x,y,z,sx,sy,sz){
  return form(parent,sphere,color,x,y,z,sx,sy,sz);
}
export function line(parent,color,points,radius=.025){
  const curve=new THREE.CatmullRomCurve3(points.map(point=>new THREE.Vector3(...point)));
  return form(parent,new THREE.TubeGeometry(curve,16,radius,6,false),color,0,0,0);
}
export function block(parent,color,x,y,z,w,h,d){
  return form(parent,new THREE.BoxGeometry(w,h,d),color,x,y,z);
}
export function group(parent,x=0,y=0,z=0){
  const node=new THREE.Group();
  node.position.set(x,y,z);
  parent.add(node);
  return node;
}

const cream=0xfff7e7,mint=0x8cdbad,skin=0xffd5b2,hair=0x8a572f;
export function makeGardenGirl(parent){
  const root=group(parent);
  const body=group(root,0,.49,0);
  const skirtProfile=[[.63,0],[.62,.08],[.52,.28],[.43,.47],[.33,.58],[.319,.64]];
  const pleats=new THREE.LatheGeometry(skirtProfile.map(([r,y])=>new THREE.Vector2(r,y)),64);
  const vertices=pleats.attributes.position;
  for(let i=0;i<vertices.count;i++){
    const x=vertices.getX(i),y=vertices.getY(i),z=vertices.getZ(i);
    const ripple=1+Math.cos(Math.atan2(x,z)*16)*.065*(1-y/.67);
    vertices.setXYZ(i,x*ripple,y,z*ripple);
  }
  pleats.computeVertexNormals();
  form(root,pleats,cream,0,.11,.04,1.46,.98,1.12);
  const hem=[];
  for(let i=0;i<=64;i++){
    const a=i/64*Math.PI*2,r=.64*(1+.066*Math.cos(a*16));
    hem.push([Math.sin(a)*r*1.46,.122,Math.cos(a)*r*1.12+.04]);
  }
  for(let i=0;i<16;i++)line(root,mint,hem.slice(i*4,i*4+5),.037);
  oval(body,cream,0,.38,0,.37,.47,.27);
  oval(body,mint,0,.43,.20,.28,.28,.088);
  oval(body,skin,0,.82,.01,.16,.18,.145);
  for(const side of [-1,1]){
    const strap=oval(body,mint,side*.223,.49,.247,.065,.34,.05);
    strap.rotation.z=side*.12;
    oval(body,0xffd268,side*.213,.36,.285,.043,.044,.025);
    const leg=oval(root,skin,side*.32,.20,.46,.145,.14,.43);
    leg.rotation.y=side*-.29;
    oval(root,cream,side*.35,.16,.70,.152,.13,.18);
    oval(root,0x789ccc,side*.37,.125,.85,.175,.12,.245);
    oval(root,0xabc5df,side*.37,.175,.89,.154,.08,.195);
  }
  const head=group(body,0,.89,.005);
  oval(head,hair,0,.42,-.09,.61,.63,.52);
  oval(head,skin,0,.349,.10,.515,.456,.443);
  oval(head,skin,0,.278,.536,.067,.058,.067);
  const eyes=[],ties=[];
  for(const side of [-1,1]){
    oval(head,skin,side*.505,.31,.015,.10,.124,.09);
    const eye=group(head,side*.213,.36,.495);
    oval(eye,cream,0,0,.016,.122,.135,.047);
    oval(eye,0x87573c,side*-.012,-.003,.049,.084,.103,.032);
    oval(eye,0x30221f,side*-.012,-.001,.075,.052,.069,.017);
    oval(eye,0xfffdf3,-.027,.046,.085,.025,.028,.011);
    oval(eye,0xffe3b1,.022,-.036,.086,.012,.013,.008);
    for(let j=0;j<3;j++){
      const x=side*(.045+j*.026),y=.119-j*.013;
      line(eye,0x543421,[[x,y,.021],[x+side*.028,y+.02,.033],[x+side*.038,y+.031,.031]],.010);
    }
    eyes.push(eye);
    oval(head,0xeeac98,side*.341,.232,.425,.093,.040,.03);
    const tail=group(head,side*.49,.395,-.115);
    const bun=oval(tail,hair,side*.07,-.075,-.013,.226,.25,.238);
    bun.rotation.z=side*.28;
    const end=oval(tail,0xa26d42,side*.17,-.325,.04,.115,.29,.13);
    end.rotation.z=side*.36;
    for(let j=0;j<4;j++)line(tail,0xaf7849,[
      [side*.03+j*.036,.085,.13],[side*.08+j*.04,-.06,.211],[side*.117+j*.034,-.218,.143]
    ],.009);
    for(let j=0;j<2;j++){
      const loop=oval(tail,mint,side*.097+(j?-.125:.125),.125,.025,.141,.075,.096);
      loop.rotation.z=(j?-.48:.48);
    }
    oval(tail,0xc9f4cb,side*.097,.132,.10,.065,.066,.05);
    ties.push(tail);
  }
  for(let i=-3;i<=3;i++){
    const x=i*.139,y=.666+(.02*Math.cos(i));
    const lock=oval(head,i%2?0x946039:0x9d6941,x,y,.353,.145,.235,.231);
    lock.rotation.z=i*.115;
    for(let k=0;k<3;k++)line(head,0xab754b,[
      [x-.065+k*.045,y+.148,.497],[x-.04+k*.043,y+.056,.570],[x-.02+k*.045,y-.101,.545]
    ],.006);
  }
  line(head,0xb97263,[[-.106,.197,.520],[-.053,.151,.542],[0,.144,.551],[.068,.154,.539],[.106,.204,.520]],.020);
  const arms=[-1,1].map(side=>{
    const sleeve=oval(body,cream,side*.341,.627,.045,.172,.19,.162);
    const upper=oval(body,skin,0,0,0,.103,1,.096);
    const fore=oval(body,skin,0,0,0,.098,1,.09);
    const hand=oval(body,skin,0,0,0,.116,.116,.099);
    return {sleeve,upper,fore,hand,shoulder:new THREE.Vector3(side*.35,.61,.069)};
  });
  return {root,body,head,eyes,ties,arms};
}
const axis=new THREE.Vector3(0,1,0);
function aimArm(part,start,end){
  const direction=end.clone().sub(start);
  part.position.copy(start).lerp(end,.5);
  part.scale.y=direction.length()*.54;
  part.quaternion.setFromUnitVectors(axis,direction.normalize());
}
export function reachFor(girl,index,target,elbow){
  const {shoulder,upper,fore,hand}=girl.arms[index];
  aimArm(upper,shoulder,elbow);
  aimArm(fore,elbow,target);
  hand.position.copy(target);
}
export function makePouch(parent,color,trim,x,z,tilt,face){
  const pouch=group(parent,x,.085,z);
  pouch.rotation.y=tilt;
  oval(pouch,color,0,0,0,.365,.077,.24);
  line(pouch,trim,[[-.30,.017,-.105],[-.24,.053,-.19],[0,.064,-.211],[.24,.053,-.19],[.30,.017,-.105]],.015);
  oval(pouch,0xffcf71,.29,.04,-.105,.047,.018,.027);
  oval(pouch,face.color,0,.071,.023,.135,.021,.11);
  for(const side of [-1,1]){
    oval(pouch,cream,side*.045,.090,-.022,.044,.017,.036);
    oval(pouch,0x34272b,side*.045,.105,-.012,.019,.009,.017);
  }
  oval(pouch,face.nose??0x472629,0,.092,.052,.043,.016,.034);
  return pouch;
}

const plushFibre=new THREE.SphereGeometry(1,6,5);
function plushFur(parent,color,center,radii,count){
  const amount=Math.ceil(count*.13);
  const accents=new THREE.InstancedMesh(plushFibre,material(color),amount);
  const seed=new THREE.Object3D();
  const shade=new THREE.Color();
  for(let i=0;i<amount;i++){
    const y=1-2*(i+.5)/amount,theta=i*2.399963,radial=Math.sqrt(1-y*y);
    seed.position.set(center[0]+radial*Math.cos(theta)*radii[0],center[1]+y*radii[1],
      center[2]+radial*Math.sin(theta)*radii[2]);
    seed.scale.setScalar(.017+i%3*.005);
    seed.updateMatrix();
    accents.setMatrixAt(i,seed.matrix);
    accents.setColorAt(i,shade.setScalar(.82+.17*(i%7)/6));
  }
  parent.add(accents);
}
const plushKit={
  orb:(color,x,y,z,sx,sy,sz,parent)=>oval(parent,color,x,y,z,sx,sy,sz),
  cube:(color,x,y,z,w,h,d,parent)=>block(parent,color,x,y,z,w,h,d),
  rod:(color,a,b,r,parent)=>line(parent,color,[a,b],r),
  mesh:(geometry,color,x,y,z,sx,sy,sz,parent)=>form(parent,geometry,color,x,y,z,sx,sy,sz),
  cyl:(color,x,y,z,r,h,parent)=>form(parent,new THREE.CylinderGeometry(r,r,h,18),color,x,y,z),
  fur:plushFur
};
plushKit.puppet=(spec,detail)=>createCharacterModel(spec,plushKit,detail);
export function makeCharacterPlush(parent,name,size,x,y,z,yaw=0){
  const playable=CHARACTERS.find(character=>character.name===name);
  const spec=playable||PARK_ROSTER.find(character=>character.name===name);
  const root=group(parent,x,y,z);
  root.name=name+' plush toy';
  root.userData.character=name;
  root.scale.setScalar(size);
  root.rotation.y=yaw;
  const puppet=playable?plushKit.puppet(spec,size>.54):createParkActor(spec,plushKit);
  puppet.userData.arms.forEach((arm,i)=>{
    arm.rotation.x=-.35;
    arm.rotation.z=i===0?-.42:.42;
  });
  if(name!=='Snuffleupagus')puppet.userData.legs.forEach((leg,i)=>{
    leg.rotation.x=-.47;
    leg.rotation.z=i===0?-.12:.12;
  });
  const bounds=new THREE.Box3().setFromObject(puppet);
  const scale=1.47/(bounds.max.y-bounds.min.y);
  puppet.scale.setScalar(scale);
  puppet.position.y=-bounds.min.y*scale;
  root.add(puppet);
  if(name==='Cookie Monster'){
    oval(root,0xd8a35d,.39,.45,.26,.112,.103,.034);
    for(const [cx,cy] of [[.361,.423],[.438,.49],[.415,.417]])oval(root,0x68432a,cx,cy,.291,.016,.018,.009);
  }
  return root;
}
export function plushFace(name){
  return CHARACTERS.find(character=>character.name===name);
}
