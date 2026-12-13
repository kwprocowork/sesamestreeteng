import {SchoolTHREE as T,schoolBox,schoolMaterial} from './core.js?v=104';
import {homeObjectDetails} from './play-object-details.js?v=152';
import {finishGround} from './ground-materials.js?v=151';

const ivory=0xf1dfc5, shadowWood=0x92715c;
const roomStyles={
  hall:{wood:0xf5d6ad,panel:0x8db5bd,trim:0xc89871,rail:1.37},
  wash:{wood:0xa6d8da,panel:0x84bcba,trim:0x91adad,rail:1.27,tile:true},
  reading:{wood:0xf1cba6,panel:0xe5ad86,trim:0xb6855d,rail:1.28},
  bedroom:{wood:0xe5c9bb,panel:0xb3a5cc,trim:0xb796b0,rail:1.29},
  storage:{wood:0xe4c39d,panel:0xd99f74,trim:0xa77750,rail:1.27}
};

const fabricColors={
  cat:[0xbd997a,0x8da9a2,0xe1b990],
  wants:[0xdab78c,0x83ada7,0xe6ae86],
  comparison:[0xa783a6,0xa47195,0xf0c489],
  letters:[0xb49270,0x83aa8e,0xe4bc7c],
  phonics:[0x9c9f89,0x759d98,0xcaba88],
  ball:[0xc19a82,0x83aab0,0xf1b97d],
  body:[0xa697b3,0x938bb6,0xe7b976],
  'mac-c9e229cf29d0c0d0':[0xbd9875,0xa6ab79,0xe0b179],
  'mac-02e90911c657d5ac':[0xc29f7d,0x78aeac,0xe5b771],
  'mac-e5ffd6e65424dd64':[0xbfb1a6,0x7fa3b5,0xe4c580],
  'mac-4b9930fabacb03a0':[0xb59984,0xa48daf,0xe1bb7e]
};

const cache=new Map();
function box(root,color,x,y,z,w,h,d,{shade=true}={}){
  if(!cache.has(color))cache.set(color,schoolMaterial(color,{roughness:.83}));
  const m=new T.Mesh(schoolBox(w,h,d),cache.get(color));
  m.position.set(x,y,z);
  m.castShadow=shade;
  m.receiveShadow=true;
  root.add(m);
  return m;
}

function wallRun(parent,x,z,angle,width,height,profile){
  const root=new T.Group();
  root.position.set(x,0,z);root.rotation.y=angle;parent.add(root);
  const add=(c,u,y,d,w,h,b,style)=>box(root,c,u,y,d,w,h,b,style);
  // The three moulding profiles stand proud of the existing wall at different depths.
  const rail=profile.rail;
  for(const [y,d,h,b,c] of [[.12,.04,.22,.12,profile.trim],[.25,.05,.055,.15,ivory],
    [rail,.095,.10,.14,profile.trim],[rail+.075,.125,.052,.142,ivory],
    [height-.23,.07,.20,.15,profile.trim],[height-.39,.104,.085,.19,ivory]])add(c,0,y,d,width,h,b);
  const count=Math.max(2,Math.round(width/2.45)),widthOfPanel=width/count-.18;
  for(let i=0;i<count;i++){
    const u=(i+.5)*width/count-width/2;
    add(profile.panel,u,.74,.057,widthOfPanel,.74,.065);
    for(const side of [-1,1]){
      add(ivory,u+.5*side*widthOfPanel,.74,.102,.038,.79,.049);
      add(profile.trim,u,.74+.36*side,.098,widthOfPanel,.035,.05);
    }
  }
  return root;
}

function doorFrame(root,door,profile){
  const g=new T.Group();
  g.name='Stepped doorway casing';
  g.position.set(door.position.x,0,door.position.z+.039);
  root.add(g);
  for(const side of [-1,1]){
    box(g,profile.trim,side*1.66,2.03,0,.19,4.03,.24);
    box(g,ivory,side*1.75,2.03,.08,.075,4.05,.19);
    box(g,ivory,side*1.65,.19,.16,.33,.27,.185);
  }
  box(g,profile.trim,0,4.13,-.06,3.61,.24,.34);
  box(g,ivory,0,4.29,.045,3.76,.105,.33);
}

function wallDisplay(parent,key,left,right,mid,p){
  const group=new T.Group();
  const blue=key==='wash';
  // Wall-mounted objects leave walkways open while adding a foreground silhouette.
  const x=blue?right-.25:left+.25;
  group.position.set(x,0,mid+(key==='hall'?-3.75:0));
  group.rotation.y=blue?-Math.PI/2:Math.PI/2;
  group.name=blue?'Layered washroom tilework':key==='bedroom'?'Moon and star relief':'Built-in wall display';
  parent.add(group);
  if(blue){
    const tones=[0xaacfd4,0x8fc2c5,0xd0e4df,0x83aeb8];
    for(let row=0;row<4;row++)for(let col=0;col<9;col++){
      const x=(col-4)*.32,y=2.25+row*.34;
      box(group,tones[(row*2+col)%tones.length],x,y,.02,.30,.32,.045);
    }
    box(group,ivory,0,2.04,.045,3.04,.077,.12);
    box(group,ivory,0,3.41,.045,3.04,.077,.12);
    return;
  }
  if(key==='bedroom'){
    const moon=new T.Mesh(new T.CylinderGeometry(.64,.64,.062,28),schoolMaterial(0xf2d18c));
    moon.rotation.x=Math.PI/2;moon.position.set(.35,3.55,.08);moon.castShadow=true;group.add(moon);
    for(const [i,x] of [-1.22,-.72,1.21,1.65].entries()){
      box(group,i%2?ivory:0xeec78a,x,3.6+i%3*.26,.08,.18,.18,.085).rotation.z=Math.PI/4;
    }
    return;
  }
  const width=key==='storage'?3.0:3.64;
  box(group,p.trim,0,3.12,.055,width,1.46,.12);
  box(group,0xb2987a,0,3.12,.122,width-.26,1.19,.076);
  box(group,ivory,0,2.51,.19,width+.23,.12,.39);
  box(group,ivory,0,3.87,.115,width+.12,.092,.22);
  const colors=key==='reading'?[0x76a8bc,0xdd8e76,0xe9b76b,0x8f9fc0]:[0x73afb2,0xd99fb4,0xf0c171,0x819ec5];
  for(let i=0;i<6;i++){
    const width=key==='storage'?.35:.24,height=.40+(i%3)*.13;
    const item=box(group,colors[i%4],(i-2.5)*.43,2.58+height/2,.21,width,height,.23);
    item.rotation.z=i===5?-.13:0;
    box(group,ivory,item.position.x,2.64+height*.58,.336,width*.76,.046,.028);
  }
}

function washroomFloor(floor,w,d,p){
  if(typeof globalThis.document?.createElementNS!=='function'){
    floor.material.color.setHex(p.wood);
    return;
  }
  const canvas=document.createElement('canvas');canvas.width=canvas.height=256;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#ebddca';ctx.fillRect(0,0,256,256);
  const colors=['#afcbca','#c7dcce','#b8d5d3','#e4d6b8','#c3d8d0'];
  for(let row=0;row<4;row++)for(let col=0;col<4;col++){
    const x=col*64,y=row*64;
    ctx.fillStyle=colors[(row*3+col)%colors.length];
    ctx.beginPath();ctx.roundRect(x+1.7,y+1.7,60.6,60.6,3.2);ctx.fill();
    ctx.fillStyle='#ffffff4a';ctx.fillRect(x+5,y+4,52,1.3);
    ctx.fillStyle='#537b7726';ctx.fillRect(x+5,y+58,52,1.4);
  }
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  map.wrapS=map.wrapT=T.RepeatWrapping;
  map.repeat.set(w/4,d/4);
  map.anisotropy=4;
  const m=floor.material.clone();
  m.map=map;m.bumpMap=map;m.bumpScale=.024;m.roughness=.59;m.color.setHex(0xffffff);
  floor.material=m;
}

export function finishHomeDepth(root,key,{left,right,back,front,ceiling},floor,doors=[]){
  const p=roomStyles[key], mid=(front+back)/2,cx=(left+right)/2,w=right-left,d=front-back;
  const group=new T.Group();
  group.name='Layered joinery, wall panels and ceiling in '+key;
  group.userData.homeDepth=true;
  root.add(group);
  if(p.tile)washroomFloor(floor,w,d,p);
  else{
    finishGround(floor,'wood',w,d);
    floor.material.color.setHex(p.wood);
    floor.material.normalScale.setScalar(.22);
    floor.material.roughness=.85;
  }
  floor.castShadow=false;
  // The narrow sills follow walls, outside the furniture positions and house routes.
  wallRun(group,left+.19,mid,Math.PI/2,d-.43,ceiling,p);
  wallRun(group,right-.19,mid,-Math.PI/2,d-.43,ceiling,p);
  if(key!=='hall')wallRun(group,cx,front-.18,Math.PI,w-.4,ceiling,p);
  for(const door of doors)doorFrame(group,door,p);
  wallDisplay(group,key,left,right,mid,p);
  homeObjectDetails(group,key);
  for(const side of [-1,1]){
    box(group,ivory,cx+side*(w/2-.42),ceiling-.19,mid,.37,.20,d-.44,{shade:false});
    box(group,shadowWood,cx+side*(w/2-.50),ceiling-.285,mid,.075,.09,d-.48,{shade:false});
  }
  for(const z of (key==='hall'?[back+1.08,front-1.05]:[back+1.30,mid,front-1.22])){
    box(group,p.trim,cx,ceiling-.26,z,w-.48,.22,.39,{shade:false});
    box(group,ivory,cx,ceiling-.31,z,w-.43,.07,.50,{shade:false});
  }
  return group;
}

function rim(root,bounds,palette,y){
  const {min,max}=bounds,w=max.x-min.x,d=max.z-min.z,cx=(max.x+min.x)/2,cz=(max.z+min.z)/2;
  for(const side of [-1,1]){
    for(const offset of [.56,.75]){
      box(root,offset>.6?palette[2]:palette[0],cx+side*(w/2-offset),y,cz,.08,.012,d-1.13,{shade:false});
      box(root,offset>.6?palette[2]:palette[0],cx,y,cz+side*(d/2-offset),w-1.1,.012,.08,{shade:false});
    }
    box(root,palette[0],cx+side*(w/2-.12),y-.23,cz,.25,.15,d+.18,{shade:false});
    box(root,palette[2],cx,y-.209,cz+side*(d/2-.13),w+.16,.095,.25,{shade:false});
  }
}

function indoorBackdrop(root,data,id,palette) {
  const {min,max}=data.bounds, w=max.x-min.x, z=min.z+.56;
  const theatre=id==='comparison', museum=id==='mac-e5ffd6e65424dd64';
  const y=theatre?6.4:museum?5.44:4.52;
  // Deep bands and end pilasters keep the backdrop readable from an oblique camera.
  for(const [dy,d,c] of [[0,.21,palette[0]],[.15,.35,ivory],[.26,.22,palette[2]]]){
    box(root,c,0,y+dy,z,w-.95,.123,d);
  }
  for(const side of [-1,1]){
    const x=side*(w/2-.61);
    box(root,palette[0],x,y/2,z,.36,y,.38);
    box(root,palette[2],x,y-.07,z+.08,.53,.17,.50);
    box(root,ivory,x,.18,z+.06,.49,.31,.46);
  }
  if(theatre)for(const side of [-1,1]){
    const x=side*w*.39;
    box(root,palette[1],x,5.75,z+.30,3.46,.48,.50);
    for(let i=0;i<9;i++)box(root,i%2?palette[1]:palette[0],x+(i-4)*.38,5.51,z+.50,.33,.36+(i%3)*.055,.11);
  }
}

function stageFinish(root,stage){
  const width=21,depth=12,z=-13,front=z+depth/2;
  finishGround(stage,'wood',width,depth);
  stage.material.color.setHex(0xdcba9c);
  stage.material.normalScale.setScalar(.24);
  box(root,0x775769,0,.137,front+.036,width,.275,.097);
  box(root,0xf0c487,0,.256,front+.102,width+.07,.045,.078);
  for(let i=0;i<9;i++){
    const x=(i-4)*2.24;
    box(root,0x9b697f,x,.128,front+.098,1.92,.135,.065);
    box(root,0xddad82,x,.082,front+.14,1.66,.023,.024);
  }
  // Recessed amber glass lenses along the fascia stay below the top of the stage.
  const glass=new T.MeshStandardMaterial({color:0xf0c27b,emissive:0xc88438,emissiveIntensity:.50,roughness:.32});
  const lens=new T.SphereGeometry(.074,9,7);
  for(const x of [-8.8,-6.6,-4.4,-2.2,0,2.2,4.4,6.6,8.8]){
    const m=new T.Mesh(lens,glass);
    m.position.set(x,.169,front+.151);m.scale.set(1,.81,.35);root.add(m);
  }
}

function outdoorBase(root,data,id,palette,floorY) {
  const {min,max}=data.bounds;
  const width=max.x-min.x,depth=max.z-min.z,x=(max.x+min.x)/2,z=(max.z+min.z)/2;
  const outdoorTints={
    body:0xe3d3c5,ball:0xdfd3bb,letters:0xb9cb94,phonics:0xaebf99,
    'mac-c9e229cf29d0c0d0':0xc7c89c,'mac-02e90911c657d5ac':0xe0d5b6,
    'mac-4b9930fabacb03a0':0xdad1bd
  };
  const natural=['letters','phonics','mac-c9e229cf29d0c0d0'].includes(id)
    || !fabricColors[id];
  const skirt=box(root,outdoorTints[id]??0xb9c7a1,x,floorY-.48,z,width+13,.20,depth+14,{shade:false});
  skirt.name='Continuous landscape under the activity';
  finishGround(skirt,natural?'grass':'paving',width+13,depth+14);
  skirt.material.color.setHex(outdoorTints[id]??0xb9c7a1);
  // The visible terrace skirt grounds the episode while keeping task surfaces level.
  for(const side of [-1,1]){
    box(root,palette[0],x+side*(width/2+.24),floorY-.29,z,.58,.27,depth+.31,{shade:false});
    box(root,palette[0],x,floorY-.29,z+side*(depth/2+.23),width+.31,.27,.58,{shade:false});
  }
}

function outdoorBackdrop(root,data,id,palette){
  const {min,max}=data.bounds,w=max.x-min.x,cx=(max.x+min.x)/2;
  const behind=min.z-.16;
  const isField=['phonics','letters','mac-c9e229cf29d0c0d0'].includes(id);
  for(const side of [-1,1]){
    const x=cx+side*w*.39;
    const width=Math.min(6.3,w*.16);
    if(isField){
      // Low stone seats and a timber sill frame the landscape without filling the open sky.
      box(root,palette[0],x,.27,behind,width,.51,.61);
      box(root,palette[2],x,.55,behind,width+.18,.13,.71);
      for(const end of [-1,1])box(root,palette[0],x+end*width*.43,.82,behind,.43,1.57,.51);
    }else{
      box(root,palette[0],x,1.85,behind,width,.21,.62);
      box(root,palette[2],x,2.0,behind,width+.25,.14,.76);
      for(const end of [-1,1]){
        box(root,palette[1],x+end*width*.45,.95,behind,.24,1.9,.31);
        box(root,ivory,x+end*width*.45,.17,behind,.37,.28,.45);
      }
      for(let i=0;i<7;i++)box(root,i%2?palette[1]:palette[2],x+(i-3)*width/7,1.77,behind+.35,width/7,.18,.095);
    }
  }
}

export function finishActivityDepth(venue,id,data){
  const palette=fabricColors[id]??[0xb6a38b,0x86a9a7,0xe3ba83];
  const root=new T.Group();
  root.name='Set depth, perimeter trim and architectural details';
  venue.add(root);
  const floorY=new T.Box3().setFromObject(data.floor).max.y;
  rim(root,data.bounds,palette,floorY+.019);
  if(data.stage)stageFinish(root,data.stage);
  if(data.inside)indoorBackdrop(root,data,id,palette);
  else{
    outdoorBase(root,data,id,palette,floorY);
    outdoorBackdrop(root,data,id,palette);
  }
  // Set elements sit against existing walls or outside the walkable line.
  root.traverse(o=>{o.userData.sceneryOnly=true;});
  return root;
}
