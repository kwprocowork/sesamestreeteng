import * as T from './assets/three.module.js';
import {schoolBox} from './schoolbus/core.js?v=104';
import {townGrade} from './hillside-streets.js?v=156';

const iron=0x495b59,cream=0xf2d8a5,wood=0xb58158,stone=0xbfa78c;
const mats=new Map();
function solid(root,geo,color,x,y,z){
  if(!mats.has(color))mats.set(color,new T.MeshStandardMaterial({color,roughness:.78}));
  const m=new T.Mesh(geo,mats.get(color));
  m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;root.add(m);return m;
}
const box=(root,color,x,y,z,w,h,d)=>solid(root,schoolBox(w,h,d),color,x,y,z);
const cyl=(root,color,x,y,z,r,h,top=r)=>solid(root,new T.CylinderGeometry(top,r,h,16),color,x,y,z);
function dome(root,color,x,y,z,r,h){
  const cap=solid(root,new T.SphereGeometry(1,18,10,0,Math.PI*2,0,Math.PI/2),color,x,y,z);
  cap.scale.set(r,h,r);
  return cap;
}

function roundCap(root,color,x,y,z,w,h,d){
  const profile=new T.Shape();
  profile.moveTo(-w/2,0);profile.lineTo(w/2,0);profile.lineTo(w/2,h*.42);
  profile.quadraticCurveTo(w/2,h,0,h);profile.quadraticCurveTo(-w/2,h,-w/2,h*.42);profile.closePath();
  return solid(root,new T.ExtrudeGeometry(profile,{depth:d,bevelSize:.028,bevelThickness:.025,bevelSegments:1}),color,x,y,z-d*.5);
}

function bench(root){
  for(const x of [-.79,.79]){
    box(root,iron,x,.27,0,.12,.51,.62);
    box(root,iron,x,.65,-.28,.095,.67,.12);
    box(root,iron,x,.80,.015,.089,.091,.65);
  }
  for(let i=0;i<4;i++)box(root,wood,0,.52,(i-1.5)*.145,1.91,.078,.128);
  for(let i=0;i<3;i++)box(root,i%2?0xbf8c60:0xd29764,0,.70+i*.123,-.25,1.90,.099,.075);
  for(const x of [-.78,.78])for(const z of [-.2,.2])cyl(root,cream,x,.57,z,.032,.02);
}

function shelter(root){
  const red=0xb7755c,roof=0x4c8592;
  box(root,stone,0,-.07,0,3.61,.25,1.91);
  for(const x of [-1.58,1.58])for(const z of [-.73,.73]){
    box(root,iron,x,1.46,z,.151,2.9,.15);
    box(root,cream,x,.27,z,.25,.34,.24);
    box(root,red,x,2.78,z,.27,.14,.26);
  }
  box(root,iron,0,2.81,-.73,3.24,.145,.135);
  box(root,iron,0,2.81,.73,3.24,.145,.135);
  roundCap(root,roof,0,2.87,0,3.48,.35,1.85);
  box(root,cream,0,2.87,1.02,3.51,.078,.10);
  const seat=new T.Group();
  seat.position.set(0,0,-.29);root.add(seat);bench(seat);
  for(const x of [-1.29,1.29]){
    box(root,red,x,1.55,-.754,.46,.95,.075);
    box(root,cream,x,1.55,-.712,.33,.68,.028);
    for(let i=0;i<3;i++)box(root,roof,x,1.33+i*.18,-.687,.22,.035,.02);
  }
}

function postBox(root){
  const red=0xc65a56,shade=0x9e4848;
  cyl(root,iron,0,.10,0,.32,.22);
  cyl(root,shade,0,.63,0,.237,.95);
  cyl(root,red,0,1.17,0,.36,.93);
  dome(root,red,0,1.64,0,.365,.23);
  cyl(root,cream,0,1.43,0,.367,.062);
  box(root,shade,0,1.39,.33,.41,.21,.099);
  box(root,0x4d3f3e,0,1.41,.389,.34,.078,.039);
  const flap=new T.Group();flap.name='Letter slot flap';flap.position.set(0,1.444,.414);root.add(flap);
  box(flap,0xc48358,0,-.029,0,.335,.058,.025);
  box(root,cream,0,1.13,.365,.235,.132,.033);
  for(const side of [-1,1]){
    const flap=box(root,shade,side*.052,1.133,.39,.119,.029,.013);
    flap.rotation.z=side*.37;
  }
  box(root,cream,.108,.91,.345,.049,.052,.043);
}

function bin(root){
  const green=0x668d73,dark=0x41675c;
  cyl(root,dark,0,.09,0,.34,.149);
  const shell=solid(root,new T.CylinderGeometry(.39,.34,.93,18,1,true),green,0,.58,0);
  shell.material.side=T.DoubleSide;
  cyl(root,dark,0,.28,0,.337,.095);
  for(let i=0;i<12;i++){
    const a=i*Math.PI*2/12;
    box(root,dark,Math.sin(a)*.365,.58,Math.cos(a)*.365,.042,.77,.035).rotation.y=a;
  }
  const rim=solid(root,new T.TorusGeometry(.368,.035,10,24),dark,0,1.029,0);
  rim.rotation.x=Math.PI/2;
  const hinge=new T.Group();hinge.name='Rubbish bin hinge';hinge.position.set(0,1.06,-.36);root.add(hinge);
  cyl(hinge,dark,0,0,.36,.402,.07);
  dome(hinge,green,0,.035,.36,.40,.115);
  box(hinge,cream,0,.149,.36,.28,.07,.095);
  box(root,iron,0,1.033,-.386,.148,.102,.094);
  box(root,cream,0,.64,.349,.22,.20,.064);
  box(root,green,0,.64,.39,.106,.064,.025);
}

function hydrant(root,x){
  const red=0xbe564a;
  cyl(root,0x9b4841,x,.08,0,.23,.15);
  cyl(root,red,x,.40,0,.155,.57);
  cyl(root,0xdc7857,x,.68,0,.181,.09);
  dome(root,red,x,.73,0,.167,.15);
  for(const side of [-1,1]){
    cyl(root,red,x+side*.169,.44,0,.101,.19).rotation.z=Math.PI/2;
    cyl(root,cream,x+side*.248,.44,0,.099,.067).rotation.z=Math.PI/2;
  }
  cyl(root,cream,x,.43,.19,.102,.075).rotation.x=Math.PI/2;
}
function fireHose(root){
  const red=0xb3584e;
  box(root,stone,-.34,.113,0,.81,.20,.66);
  box(root,iron,-.34,1.08,-.11,.12,1.95,.15);
  box(root,red,-.34,1.23,0,1.06,1.00,.183);
  box(root,0xefd5a4,-.34,1.22,.103,.875,.808,.078);
  for(const r of [.37,.298,.223]){
    const torus=solid(root,new T.TorusGeometry(r,.035,8,35),red,-.34,1.24,.18);
    torus.receiveShadow=true;
  }
  box(root,iron,-.34,1.24,.208,.333,.060,.054).rotation.z=-.35;
  const tip=cyl(root,0xc3985e,-.055,1.035,.23,.034,.14);
  tip.rotation.z=.47;
  box(root,red,-.34,1.80,.11,1.02,.12,.22);
  hydrant(root,.64);
}

export const COMMUNITY_PROPS={
  shelter:{name:'Neighbourhood shelter',size:[3.72,2.06],build:shelter},
  post:{name:'Vintage post box',size:[.86,.85],build:postBox},
  hose:{name:'Fire hose reel and hydrant',size:[2.18,.83],build:fireHose},
  bin:{name:'Lidded rubbish bin',size:[.91,.90],build:bin},
  bench:{name:'Community bench',size:[2.06,.93],build:bench}
};
export function makeCommunityProp(parent,kind,x,z,angle){
  const rec=COMMUNITY_PROPS[kind],root=new T.Group();
  root.name=rec.name;
  root.userData.communityKind=kind;
  root.position.set(x,townGrade(x,z),z);
  root.rotation.y=angle;
  rec.build(root);
  parent.add(root);
  return root;
}
