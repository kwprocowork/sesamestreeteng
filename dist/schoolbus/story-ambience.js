import {SchoolTHREE as T,schoolBox,schoolMaterial} from './core.js?v=104';
import {WEATHER} from '../weather.js?v=145';
import {KITE_KING} from '../kite-and-king.js?v=148';

const cream=0xf5e2bd, timber=0xb88b63, teal=0x5b8d95, coral=0xd78373, green=0x89ad86, plum=0x997eac;
const ballGeometry=new T.SphereGeometry(1,12,8);
const wheelGeometry=new T.CylinderGeometry(1,1,1,18);

function group(parent,name,x=0,y=0,z=0){
  const node=new T.Group();
  node.name=name;node.position.set(x,y,z);parent.add(node);
  return node;
}

function mesh(parent,geometry,color,x,y,z){
  const node=new T.Mesh(geometry,schoolMaterial(color));
  node.position.set(x,y,z);node.castShadow=node.receiveShadow=true;parent.add(node);
  return node;
}
function box(parent,color,x,y,z,w,h,d){
  return mesh(parent,schoolBox(w,h,d),color,x,y,z);
}
function ball(parent,color,x,y,z,w,h,d){
  const node=mesh(parent,ballGeometry,color,x,y,z);
  node.scale.set(w,h,d);
  return node;
}
function disk(parent,color,x,y,z,r,depth){
  const node=mesh(parent,wheelGeometry,color,x,y,z);
  node.scale.set(r,depth,r);node.rotation.x=Math.PI/2;
  return node;
}

function crate(parent,x,z,color,{fruit=false}={}){
  const node=group(parent,fruit?'Harvest crate':'Supply crate',x,0,z);
  box(node,timber,0,.065,0,.92,.13,.63);
  for(const s of [-1,1]){
    for(const y of [.22,.39]){
      box(node,color,0,y,s*.30,.92,.12,.064);
      box(node,color,s*.43,y,0,.062,.12,.56);
    }
    for(const end of [-1,1])box(node,timber,s*.42,.23,end*.27,.074,.46,.085);
  }
  if(fruit)for(let i=0;i<5;i++){
    ball(node,i%2?0xd98b5f:0xc57964,(i%3-1)*.23,.42,Math.floor(i/3)*.26-.14,.13,.12,.13);
  }
  return node;
}

function stand(parent,color,x,z,width){
  box(parent,color,x,.94,z,width,.14,.53);
  for(const s of [-1,1])box(parent,timber,x+s*width*.42,.47,z,.12,.89,.23);
}

function windmill(parent,x,z,{height=1.54,color=coral,size=.54}={}){
  box(parent,timber,x,height*.51,z,.11,height,.14);
  box(parent,color,x,.084,z,.45,.168,.43);
  const rotor=group(parent,'Wind-driven blades',x,height,z+.115);
  disk(rotor,cream,0,0,.095,size*.17,.14);
  for(let i=0;i<4;i++){
    const blade=group(rotor,'Windmill blade');
    blade.rotation.z=i*Math.PI/2;
    box(blade,i%2?cream:color,size*.15,size*.48,0,size*.41,size*.79,.058).rotation.z=-.42;
  }
  return rotor;
}

function leaf(parent,color,x,y,z,size){
  const g=ball(parent,color,x,y,z,size*.49,size,.027);
  g.rotation.z=.38;
  return g;
}

function discovery(root){
  const x=0,z=0;
  stand(root,teal,x,z,2.4);
  crate(root,x+.65,z+.10,coral);
  for(let i=0;i<4;i++)box(root,[coral,cream,teal,green][i],x+.6+(i-1.5)*.16,.52,z+.11,.12,.24,.20);
  box(root,cream,x-.55,1.02,z,.66,.08,.51);
  const pin=group(root,'Colour wheel on the drying shelf',x-.55,1.67,z);
  for(let i=0;i<6;i++){
    const a=i*Math.PI/3;
    ball(pin,[coral,0xe3aa64,cream,green,teal,plum][i],Math.sin(a)*.35,Math.cos(a)*.35,0,.16,.18,.036);
  }
  disk(pin,cream,0,0,.063,.12,.09);
  return t=>{pin.rotation.z=.12+t*.70;};
}

function orchard(root){
  const left=0,z=0;
  const bed=group(root,'Orchard herb trough',left,0,z);
  box(bed,0xc69b72,0,.21,0,1.78,.41,.76);
  box(bed,0x92745f,0,.437,0,1.61,.045,.58);
  const herbs=[];
  for(let i=0;i<6;i++){
    const stalk=group(bed,'Basil sprig',(i-2.5)*.23,.44,(i%2-.5)*.28);
    box(stalk,0x78966a,0,.17,0,.038,.34,.038);
    leaf(stalk,i%2?green:0x719772,.08,.26,0,.131);
    leaf(stalk,green,-.069,.18,.08,.112);
    herbs.push(stalk);
  }
  const rotor=windmill(root,left+.83,z-.35,{height:1.55,color:0xd9a262,size:.43});
  return t=>{
    rotor.rotation.z=.13+t*.81;
    herbs.forEach((g,i)=>{g.rotation.z=Math.sin(t*1.14+i*.52)*.11;});
  };
}

function lookout(root){
  const right=0,z=0;
  box(root,timber,right,1.49,z,.16,2.98,.19);
  box(root,timber,right-.46,2.98,z,1.11,.13,.17);
  box(root,cream,right+.15,1.56,z-.12,.36,.45,.33);
  disk(root,0x4e6f6a,right+.15,1.62,z+.057,.053,.025);
  const chimes=[];
  for(let i=0;i<4;i++){
    const c=group(root,'Woodland wind chime',right-.84+i*.223,2.92,z+.046);
    box(c,timber,0,-.116,0,.023,.24,.023);
    box(c,i%2?teal:0x8eaa8e,0,-.36-i*.044,0,.067,.25+i*.088,.074);
    chimes.push(c);
  }
  return t=>chimes.forEach((g,i)=>{g.rotation.z=Math.sin(t*1.21+i*.67)*.155;});
}

function music(root){
  const x=0,z=0;
  stand(root,0xa98175,x,z,2.20);
  const instrument=group(root,'Pavilion percussion rack',x,1.03,z);
  box(instrument,cream,0,.64,-.02,1.72,.13,.21);
  const bars=[];
  for(let i=0;i<7;i++){
    const bar=group(instrument,'Hanging rhythm bar',(i-3)*.235,.60,0);
    box(bar,[teal,cream,coral][i%3],0,-.30,0,.14,.57+(i%3)*.10,.10);
    bars.push(bar);
  }
  const pointer=group(root,'Silent metronome',x+.81,1.15,z+.24);
  box(pointer,0xbcc4a5,0,.26,0,.039,.49,.038);
  ball(pointer,cream,0,.39,.015,.072,.062,.026);
  return t=>{
    pointer.rotation.z=Math.sin(t*1.9)*.35;
    bars.forEach((g,i)=>{g.rotation.x=Math.sin(t*1.18-i*.5)*.09;});
  };
}

function quietRoom(root){
  const x=0,z=0;
  box(root,timber,x,2.29,z,2.27,.09,.13);
  box(root,cream,x,1.49,z+.015,2.01,1.36,.048);
  box(root,0x9abdc5,x,1.55,z+.05,1.74,1.13,.027);
  const folds=[];
  for(const s of [-1,1])for(let i=0;i<5;i++){
    const panel=group(root,'Window curtain fold',x+s*(.41+i*.127),2.235,z+.136);
    box(panel,i%2?0xa9bbc8:0x8dabb6,0,-.492,0,.151,.981-.044*i,.125);
    folds.push(panel);
  }
  return t=>folds.forEach((g,i)=>{g.rotation.x=Math.sin(t*.92-i*.35)*.12;});
}

function homeKitchen(root){
  const x=0,z=0;
  box(root,cream,x,1.72,z,1.89,.12,.29);
  ball(root,0x8eafa5,x-.32,1.92,z+.10,.255,.19,.175);
  box(root,teal,x-.50,1.95,z+.11,.18,.069,.086).rotation.z=.39;
  ball(root,cream,x-.32,2.085,z+.097,.076,.057,.086);
  for(let i=0;i<3;i++)box(root,[cream,green,coral][i],x+.20+i*.19,1.86,z+.10,.132,.18,.14);
  const drops=Array.from({length:3},(_,i)=>ball(root,0xf2eee2,x-.48,2.14+i*.14,z+.12,.091,.065,.074));
  return t=>drops.forEach((g,i)=>{
    const u=(i/3+t*.31)%1,f=Math.sin(u*Math.PI);
    g.position.set(x-.48+Math.sin(u*3.1)*.18,2.12+u*.53,z+.125);
    g.scale.set(.105*f,.073*f,.083*f);
  });
}

function theatre(root){
  const z=0;
  const props=[];
  for(const s of [-1,1]){
    const x=s*11.7;
    box(root,plum,x+s*1.36,2.72,z-.08,.21,5.44,.27);
    box(root,cream,x+s*1.36,.10,z-.08,.43,.20,.49);
    box(root,plum,x,5.47,z,2.91,.20,.33);
    for(let i=0;i<3;i++){
      const pivot=group(root,'Suspended theatre ornament',x+(i-1)*.92,5.39,z+.18);
      const hang=.41+i*.22;
      box(pivot,timber,0,-hang/2,0,.018,hang,.022);
      for(let j=0;j<4;j++)box(pivot,i%2?cream:0xcaab9f,0,-hang,0,.066,.30,.037).rotation.z=j*Math.PI/4;
      props.push(pivot);
    }
    box(root,cream,x,5.45,z+.23,.42,.12,.12);
  }
  return t=>props.forEach((g,i)=>{g.rotation.z=Math.sin(t*.83+i*.5)*.12;});
}

function farm(root){
  const x=0,z=0;
  crate(root,x-.37,z+.43,0xc49b70,{fruit:true});
  crate(root,x+.49,z-.13,0xa9a67e);
  for(let i=0;i<3;i++)box(root,cream,x-.72+i*.53,.33,z-.53,.081,.66,.13);
  box(root,timber,x-.15,.42,z-.54,1.24,.095,.07);
  const rotor=windmill(root,x+.66,z-.43,{height:2.26,color:0xc2765a,size:.69});
  return t=>{rotor.rotation.z=.23+t*.49;};
}

function transport(root){
  const x=0,z=0;
  box(root,0x758e97,x,2.52,z-.15,.37,4.52,.23);
  box(root,teal,x,3.98,z,3.6,.89,.18);
  for(let i=0;i<6;i++)box(root,i%2?0xabc4b4:0xd3cfa9,x+(i-2.5)*.46,3.97,z+.112,.30,.09,.028);
  disk(root,0x516f81,x,5.19,z,.53,.17);
  disk(root,cream,x,5.19,z+.105,.437,.052);
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6;
    box(root,0x557180,x+Math.sin(a)*.34,5.19+Math.cos(a)*.34,z+.143,.026,.067,.022).rotation.z=-a;
  }
  const hand=group(root,'Concourse clock hand',x,5.19,z+.176);
  box(hand,coral,0,.128,0,.026,.32,.022);
  box(root,teal,x+.094,5.25,z+.172,.242,.051,.022).rotation.z=.48;
  return t=>{hand.rotation.z=-t*.32;};
}

function gallery(root){
  const x=0,z=0;
  box(root,timber,x,.54,z,.15,1.08,.25);
  box(root,cream,x,1.10,z,.83,.11,.44);
  const frame=group(root,'Turning gallery postcard frame',x,1.53,z);
  box(frame,teal,0,0,0,.61,.76,.105);
  box(frame,cream,0,0,.066,.501,.64,.035);
  ball(frame,coral,0,.096,.117,.133,.103,.025);
  box(frame,plum,0,-.164,.109,.253,.049,.022);
  box(frame,green,0,-.245,.107,.20,.032,.018);
  box(root,cream,x-.55,.09,z-.20,.63,.17,.48);
  for(let i=0;i<3;i++)box(root,[plum,teal,coral][i],x-.55,.208+i*.055,z-.202,.47-i*.034,.052,.32);
  return t=>{frame.rotation.y=Math.sin(t*.67)*.39;};
}

function classroom(root){
  const x=0,z=0;
  box(root,teal,x-1.10,1.66,z-.14,.13,3.32,.19);
  box(root,teal,x-.51,3.28,z-.14,1.31,.10,.19);
  box(root,timber,x,1.25,z-.11,.61,2.18,.13);
  box(root,timber,x,2.84,z,2.29,.10,.27);
  for(let i=0;i<7;i++){
    const tint=[cream,coral,teal,plum][i%4];
    box(root,tint,x-1+i*.142,2.993,z+.027,.113,.243+(i%2)*.10,.20);
  }
  box(root,cream,x+.68,2.93,z+.01,.33,.13,.19);
  const mobile=group(root,'Classroom paper shapes',x+.13,3.22,z+.102);
  box(mobile,timber,0,0,0,1.28,.062,.074);
  for(let i=0;i<3;i++){
    const length=.28+(i%2)*.21;
    const px=(i-1)*.49;
    box(mobile,timber,px,-length/2,0,.015,length,.014);
    box(mobile,[coral,green,plum][i],px,-length-.08,0,.16,.17,.043).rotation.z=i*.55+.23;
  }
  return t=>{mobile.rotation.z=Math.sin(t*.88)*.12;mobile.rotation.y=Math.sin(t*.59)*.17;};
}

function weather(root){
  const x=0,z=0;
  box(root,teal,x,.97,z,.129,1.94,.16);
  disk(root,cream,x,1.19,z+.10,.22,.076);
  box(root,coral,x,1.21,z+.157,.155,.026,.033).rotation.z=.74;
  const sock=group(root,'Quiet windsock',x,1.96,z);
  for(let i=0;i<5;i++){
    const rad=.20-i*.022;
    ball(sock,i%2?cream:coral,.17+i*.132,0,0,.095,rad,rad*.86);
  }
  ball(sock,teal,-.038,0,0,.089,.078,.079);
  return t=>{sock.rotation.y=.18+Math.sin(t*.86)*.51;sock.rotation.z=.03+Math.sin(t*1.8)*.16;};
}

function meadow(root){
  const x=0,z=0;
  crate(root,x-.13,z-.13,0xb0a57b);
  for(let i=0;i<2;i++){
    disk(root,i?plum:coral,x-.36+i*.35,.49,z+.02,.134,.21);
    disk(root,cream,x-.36+i*.35,.49,z+.151,.149,.037);
  }
  const tails=[];
  for(let i=0;i<2;i++){
    const px=x-.62+i*1.28;
    box(root,timber,px,1.17,z,.075,2.35,.095);
    const flag=group(root,'Meadow ribbon',px,2.17-i*.15,z);
    box(flag,i?0xd6aa79:teal,.29,0,0,.57,.14,.034);
    box(flag,cream,.585,-.014,0,.16,.077,.034).rotation.z=-.20;
    tails.push(flag);
  }
  return t=>tails.forEach((flag,i)=>{
    flag.rotation.y=Math.sin(t*1.15+i*.74)*.32;flag.rotation.z=Math.sin(t*1.61+i*.69)*.14;
  });
}

const designs={
  ball:['Toy court paint and supplies',discovery],
  letters:['Orchard potting corner',orchard],
  phonics:['Woodland lookout chimes',lookout],
  body:['Bandstand percussion pavilion',music],
  cat:['Hideaway window alcove',quietRoom],
  wants:['Playhouse kitchen shelf',homeKitchen],
  comparison:['Theatre hanging ornaments',theatre],
  'mac-c9e229cf29d0c0d0':['Farmyard harvest and windmill',farm],
  'mac-e5ffd6e65424dd64':['Transport concourse clock',transport],
  'mac-4b9930fabacb03a0':['Gallery postcard display',gallery],
  'mac-02e90911c657d5ac':['Classroom paper mobile',classroom],
  [WEATHER.id]:['Weather station windsock',weather],
  [KITE_KING.id]:['Meadow ribbon and spool basket',meadow]
};

// These are fixed set positions, chosen from the ordinary arrival view. A
// lighter scale lets the props sit to the side of walking and task approaches.
const storyPlacement={
  ball:{x:.16,y:-.09,z:-4.32,scale:.72},
  letters:{x:-1.55,y:.28,z:-8.05,scale:.69},
  phonics:{x:3.18,y:-.02,z:-3.39,scale:.83},
  body:{x:3.24,y:-.075,z:-5.91,scale:.80},
  cat:{x:-6.10,y:0,z:-9.66,scale:1},
  wants:{x:-5.78,y:-.18,z:-9.62,scale:1},
  comparison:{x:0,y:.30,z:-9.18,scale:.63},
  'mac-c9e229cf29d0c0d0':{x:-5.81,y:-.09,z:-4.61,scale:.79},
  'mac-e5ffd6e65424dd64':{x:0,y:1.17,z:-8.31,scale:.52},
  'mac-4b9930fabacb03a0':{x:1.76,y:-.10,z:-3.57,scale:.76},
  'mac-02e90911c657d5ac':{x:-5.20,y:.02,z:-5.05,scale:.65},
  [WEATHER.id]:{x:3.24,y:-.095,z:-3.68,scale:.83},
  [KITE_KING.id]:{x:-5.55,y:-.08,z:-2.42,scale:.76}
};

export function buildStoryAmbience(parent,id){
  const design=designs[id],place=storyPlacement[id];
  if(!design||!place)return null;
  const [name,build]=design;
  const scene=group(parent,'Background scenery');
  const root=group(scene,name,place.x,place.y,place.z);
  root.scale.setScalar(place.scale);
  const pose=build(root);
  scene.traverse(node=>{node.userData.sceneryOnly=true;node.userData.ambientStorySet=true;});
  let time=0,neutral=true;
  pose(0);
  return {
    root,
    tick(dt,{reduced=false}={}){
      if(reduced){
        if(!neutral)pose(0);
        neutral=true;
        return;
      }
      time+=dt;
      pose(time);
      neutral=false;
    },
    reset(){
      time=0;neutral=true;pose(0);
    }
  };
}
