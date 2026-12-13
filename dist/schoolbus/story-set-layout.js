import {SchoolTHREE as T} from './core.js?v=104';
import {WEATHER} from '../weather.js?v=145';
import {KITE_KING} from '../kite-and-king.js?v=148';

const COLOR_SETS = {
  cat: [0xd79c6f,0xecccb0,0x829eaa,0xe3eabd,0x8db7a1],
  wants: [0xd6ac7d,0xf2d6ae,0x87a9ad,0xe8c5a5,0xa7c3a0],
  ball: [0xd4a37c,0xf1d497,0x75a5ab,0xe1b4a1,0xa2bf91],
  letters: [0xe3c992,0xf1d9a8,0x7d9d8e,0xd2958a,0x9cad80],
  phonics: [0xc59e78,0xe5ca9d,0x5d918b,0xcd8768,0x9ab58c],
  body: [0xd6a18b,0xf4ddae,0x719ea8,0xda9c82,0x9eb0ae],
  comparison: [0xb896af,0xe5c4ba,0x896e9f,0xd599a7,0xb7a6c5],
  'mac-02e90911c657d5ac': [0xc7ab85,0xf5ddb1,0x719c95,0xe5a491,0x9ebca4],
  'mac-e5ffd6e65424dd64': [0xb6b9b5,0xe5dfcf,0x7897ad,0xe5b08e,0x8eacae],
  'mac-4b9930fabacb03a0': [0xcdb79e,0xf1dec1,0x719aa6,0xc79991,0x9eb6bd],
  'mac-c9e229cf29d0c0d0': [0xd4ad79,0xe8c18c,0x7b9b83,0xc98b67,0x9cb57a],
  [KITE_KING.id]: [0xd8bc90,0xf0d6a5,0x83a6ac,0xe2a289,0xa1b290],
  [WEATHER.id]: [0xc8bbc4,0xece0ba,0x729ba9,0xcaa7be,0x9bbdb0]
};
const CREAM=0xffecd4, SHADE=0x6d8489;
const blockGeometry=new T.BoxGeometry(1,1,1);
const ovalGeometry=new T.IcosahedronGeometry(1,1);
const gableShape=new T.Shape();
gableShape.moveTo(-.5,0);
gableShape.lineTo(0,1);
gableShape.lineTo(.5,0);
gableShape.closePath();
const gableGeometry=new T.ExtrudeGeometry(gableShape,{depth:1,bevelEnabled:false});
gableGeometry.translate(0,0,-.5);

const surface=new T.MeshStandardMaterial({roughness:.92});

function setBuilder(root){
  const groups=new Map();
  const floorNames=new Set(['Floor finishes',...Object.values(FLOOR_SIGNATURES),'Woodland boardwalk']);
  const pose=new T.Object3D();
  function add(name,geometry,color,x,y,z,w,h,d,turn=0,roll=0){
    if(w<=0||h<=0||d<=0)return;
    const key=name+geometry.id;
    if(!groups.has(key))groups.set(key,{name,geometry,instances:[]});
    pose.position.set(x,y,z);
    pose.scale.set(w,h,d);
    pose.rotation.set(0,turn,roll);
    pose.updateMatrix();
    groups.get(key).instances.push([pose.matrix.clone(),new T.Color(color)]);
  }
  return {
    box:(name,...args)=>add(name,blockGeometry,...args),
    oval:(name,...args)=>add(name,ovalGeometry,...args),
    triangle:(name,...args)=>add(name,gableGeometry,...args),
    finish(){
      for(const {name,geometry,instances} of groups.values()){
        const mesh=new T.InstancedMesh(geometry,surface,instances.length);
        mesh.name=name;mesh.receiveShadow=true;mesh.castShadow=!floorNames.has(name);
        mesh.userData.sceneryOnly=true;mesh.userData.sharedStorySet=true;
        instances.forEach(([matrix,color],index)=>{
          mesh.setMatrixAt(index,matrix);
          mesh.setColorAt(index,color);
        });
        mesh.computeBoundingSphere();root.add(mesh);
      }
    }
  };
}

function floorZone(box,x,z,w,d,y,colors,finish){
  const name='Floor finishes';
  const [trim,base]=colors;
  box(name,trim,x,y,z,w,.012,d);
  box(name,base,x,y+.007,z,w-.19,.010,d-.19);
  const tileSize=finish==='tile'?1.43:finish==='mat'?2.29:2.70;
  const count=Math.floor(w/tileSize);
  if(!count)return;
  for(let i=1;i<count;i++){
    const line=x-w/2+w*i/count;
    box(name,trim,line,y+.013,z,finish==='mat'?.069:.022,.005,d-.20);
    const seam=z-d/2+d*((i%3)+1)/4;
    if(finish!=='mat')box(name,trim,line+w/count*.49,y+.013,seam,w/count*.95,.005,.028);
  }
  if(finish==='tile'){
    for(let i=1;i<Math.floor(d/tileSize);i++)box(name,trim,x,y+.013,z-d/2+i*tileSize,w-.19,.005,.027);
  }
}

function interiorZoning(b,id,bounds,y,p){
  const {min,max}=bounds,w=max.x-min.x,d=max.z-min.z,cx=(min.x+max.x)/2,cz=(min.z+max.z)/2;
  if(id==='cat'||id==='wants'){
    // Loose visual rooms sit beneath the existing furniture and cross-wall openings.
    const [seam,wood,blue,warm,green]=p,across=2.9,split=-9.84;
    const zones=id==='cat'?[wood,green,warm,blue]:[warm,green,blue,wood];
    for(const [i,[side,front]] of [[-1,1],[-1,-1],[1,-1],[1,1]].entries()){
      const edge=side<0?min.x:max.x,far=front<0?min.z:max.z;
      const width=Math.abs(edge)-across-1.6,depth=Math.abs(far-split)-1.4;
      floorZone(b.box,side*(across+width/2+.24),(far+split)/2,width,depth,y,
        [seam,zones[i]],id==='cat'&&i===3||id==='wants'&&i===2?'tile':i===1?'mat':'wood');
    }
    floorZone(b.box,cx,cz,4.35,d-1.1,y-.004,[CREAM,0xebca9d],'wood');
  }else if(id==='comparison'){
    const front=max.z-1.2;
    floorZone(b.box,cx,(front-7)/2,w*.23,front+7,y,[0xb78d9e,0xcba7b7],'mat');
    for(const side of [-1,1])floorZone(b.box,cx+side*w*.34,cz,w*.15,d-.9,y,[p[0],p[1]],'wood');
  }else if(id==='mac-e5ffd6e65424dd64'){
    const axisLength=d-2.2;
    floorZone(b.box,cx,cz,w*.20,axisLength,y,[p[0],p[1]],'tile');
    for(const side of [-1,1])for(const end of [-1,1]){
      const x=cx+side*w*.32,z=cz+end*d*.23;
      const tint=side===end?p[3]:p[4];
      b.box('Floor finishes',tint,x,y+.008,z,w*.26,.012,.16);
      b.box('Floor finishes',tint,x,y+.008,z-2.9,.16,.012,5.8);
    }
  }else{
    floorZone(b.box,cx,cz,w*.21,d-1.4,y,[p[0],p[1]],'wood');
    for(const side of [-1,1])floorZone(b.box,cx+side*w*.315,cz,w*.28,d*.81,y,
      [p[0],side<0?p[4]:p[3]],'tile');
  }
}

function windowBay(box,x,z,w,h,y,accent,{screen=false}={}){
  const name=screen?'Sliding partitions':'Recessed windows';
  box(name,SHADE,x,y,z,w+.19,h+.17,.115);
  box(name,screen?0xe5e8ca:0x9fcad8,x,y,z+.064,w-.12,h-.14,.036);
  box(name,screen?0xf9eed2:0xc2e0e5,x,y+h*.29,z+.089,w-.18,h*.19,.018);
  box(name,accent,x,y,z+.123,.061,h,.075);
  if(screen)for(const dy of [-.24,0,.24])box(name,accent,x,y+dy*h,z+.123,w-.065,.054,.072);
  for(const dy of [-.50,.50])box(name,CREAM,x,y+dy*h,z+.116,w+.20,.115,.20);
}

function indoorArchitecture(b,id,bounds,p){
  const {min,max}=bounds,w=max.x-min.x,d=max.z-min.z,cx=(min.x+max.x)/2,cz=(min.z+max.z)/2;
  const theatre=id==='comparison', museum=id==='mac-e5ffd6e65424dd64', domestic=id==='cat'||id==='wants';
  const y=theatre?5.3:museum?4.8:domestic?3.5:4.7;
  const z=min.z+.48, width=Math.min(w*.18,6.6);
  for(const side of [-1,1]){
    const x=cx+side*w*(domestic?.28:.34);
    windowBay(b.box,x,z,width,theatre?1.27:1.93,y,p[0],{screen:domestic||theatre});
    b.box('Wall rails and valances',p[2],x,y+1.07,z+.21,width+.40,.17,.28);
    if(domestic){
      b.box('Wall rails and valances',p[0],x,y-1.08,z+.23,width+.22,.15,.37);
      for(const offset of [-.48,.48])b.box('Wall rails and valances',p[2],x+offset*width,y,z+.118,.06,2.01,.10);
      // Narrow side frames and lower wood panelling give the rooms visible depth.
      const wallX=cx+side*(w/2-.23);
      b.box('Wall rails and valances',p[0],wallX,1.14,cz,.18,.16,d-.7);
      b.box('Wall rails and valances',CREAM,wallX,2.77,cz,.23,.090,d-.7);
      const partitionZ=-9.84;
      const columnX=cx+side*2.88;
      // These frames sit on the existing cross-wall ends and leave the middle aisle open.
      b.box('Room divider frames',p[0],columnX,1.25,partitionZ,.16,2.50,.245);
      b.box('Room divider frames',CREAM,columnX,2.51,partitionZ,.23,.099,.31);
      const panelX=cx+side*w*.32;
      for(const row of [-1,1]){
        const face=partitionZ+row*.126;
        b.box('Room divider frames',p[0],panelX,.29,face,w*.27,.088,.052);
        b.box('Room divider frames',p[4],panelX,.54,face,w*.27,.32,.052);
        for(let i=0;i<5;i++)b.box('Room divider frames',CREAM,panelX+(i-2)*w*.051,.54,face+row*.032,.035,.329,.035);
      }
    }
  }
  if(theatre){
    for(const side of [-1,1]){
      const x=cx+side*w*.37;
      b.box('Wall rails and valances',p[2],x,2.85,z+.40,.27,5.62,.31);
      b.box('Wall rails and valances',CREAM,x,5.72,z+.41,.58,.21,.49);
    }
    return;
  }
  // An inset centre panel reads as a connecting opening in the houses and a noticeboard elsewhere.
  const panelW=domestic?4.2:museum?7.4:5.8;
  b.box('Recessed back panels',p[2],cx,domestic?1.91:3.88,z+.044,panelW+.29,domestic?3.79:1.68,.112);
  b.box('Recessed back panels',domestic?0xc0ad8e:p[4],cx,domestic?1.91:3.88,z+.123,panelW,domestic?3.62:1.48,.051);
  for(const side of [-1,1]){
    const x=cx+side*panelW*.48;
    b.box('Wall rails and valances',CREAM,x,domestic?1.91:3.88,z+.183,.14,domestic?3.79:1.66,.111);
  }
}

function outdoorZoning(b,id,bounds,y,p){
  const {min,max}=bounds,w=max.x-min.x,d=max.z-min.z,cx=(min.x+max.x)/2;
  const apronZ=max.z-Math.min(2.4,d*.10);
  floorZone(b.box,cx,apronZ,w*.74,Math.min(3.35,d*.138),y,[p[0],p[1]],'tile');
  // Interrupt the paving between zones so it never looks like a new mandatory trail.
  if(id==='letters'||id==='ball'){
    for(const side of [-1,1]){
      for(let i=0;i<9;i++){
        const s=(i+1)/11,z=max.z-d*s,x=cx+side*(w*.22+Math.sin(s*Math.PI)*w*.05);
        b.box('Floor finishes',i%3?p[1]:p[0],x,y-.004,z,1.03,.024,1.10,side*.11);
      }
    }
  }else{
    for(const side of [-1,1]){
      const x=cx+side*(w/2-.75);
      b.box('Floor finishes',p[0],x,y-.004,(max.z+min.z)/2,.14,.012,d-1.4);
      for(let z=min.z+2;z<max.z-1;z+=2.6)b.box('Floor finishes',p[1],x-side*.29,y,z,.42,.012,.16);
    }
  }
}

function gable(b,x,z,width,depth,y,wall,roof){
  b.box('Layered background architecture',wall,x,y*.5,z,width,y,depth);
  const rise=width*.17,span=Math.hypot(width*.5,rise),pitch=Math.atan2(rise,width*.5);
  for(const side of [-1,1]){
    b.box('Layered background roof',roof,x+side*width*.247,y+rise*.50,z,span+.27,.14,depth+.57,0,-side*pitch);
    b.box('Layered background roof',CREAM,x+side*width*.247,y-.078+rise*.50,z+depth/2+.28,span+.24,.062,.105,0,-side*pitch);
  }
  b.triangle('Layered background roof',wall,x,y,z,width,rise,depth);
  windowBay(b.box,x,z+depth/2+.025,width*.52,Math.min(1.23,y*.49),y*.55,SHADE);
}

function shelteredBay(b,x,z,w,d,height,post,roof){
  for(const side of [-1,1])for(const end of [-1,1]){
    b.box('Layered background architecture',post,x+side*w*.43,height/2,z+end*d*.43,.21,height,.21);
  }
  b.box('Layered background roof',roof,x,height,z,w+.25,.20,d+.25);
  b.box('Layered background roof',CREAM,x,height-.17,z+d*.52,w+.31,.10,.14);
}

function outdoorArchitecture(b,id,bounds,p){
  const {min,max}=bounds,w=max.x-min.x,cx=(min.x+max.x)/2;
  const z=min.z-2.85,left=cx-w*.28,right=cx+w*.29;
  switch(id){
    case 'ball': {
      // An art-and-toy court with a stepped studio and an open work bay.
      shelteredBay(b,right,z,6.8,3.8,3.5,p[2],p[3]);
      for(let i=0;i<5;i++){
        const x=left+(i-2)*1.17,h=2.3+(i%3)*.51;
        b.box('Layered background architecture',p[i%4],x,h/2,z+.15,1.26,h,3.6);
        b.box('Layered background roof',CREAM,x,h+.13,z+.15,1.35,.17,3.84);
        b.box('Layered background architecture',0xa8d0d7,x,h*.64,z+2, .53,.58,.055);
      }
      break;
    }
    case 'letters': {
      // One glazed conservatory, with an orchard edge lower than the roof.
      const x=right-2.2;
      for(let i=0;i<7;i++){
        const gx=x+(i-3)*.92;
        b.box('Layered background architecture',0xb7d2c4,gx,1.16,z+.95,.85,2.32,.08);
        b.box('Layered background architecture',p[2],gx-.44,1.2,z+1,.063,2.42,.09);
      }
      shelteredBay(b,x,z-.80,6.8,3.45,2.52,p[2],0x8db6a8);
      b.triangle('Layered background roof',0xadcfc2,x,2.62,z+.89,6.84,1.06,.15);
      for(let i=0;i<4;i++){
        const tx=left+(i-1.6)*2.1,dz=(i%2)*1.4;
        b.box('Low garden edges',p[0],tx,.79,z-dz,.19,1.58,.19);
        b.oval('Distant landscape',i%2?0xa9be87:0x82a171,tx,1.81,z-dz,1.11,1.19,1.01);
      }
      break;
    }
    case 'body': {
      // A low roof over an open music pavilion and a separate rhythm screen.
      shelteredBay(b,left+.8,z+.5,8,4.2,3.72,p[2],p[3]);
      for(let i=0;i<9;i++){
        const x=right+(i-4)*.64,height=1.75+Math.sin(i*Math.PI/8)*1.39;
        b.box('Layered background architecture',p[(i%3)+1],x,height/2,z,.33,height,.28);
      }
      break;
    }
    case 'mac-c9e229cf29d0c0d0': {
      // Low farmhouse eaves and one staggered outbuilding beside the fields.
      gable(b,left,z-.45,7.26,4.0,2.8,p[1],p[3]);
      gable(b,left+5.1,z-1.53,3.8,3.25,2.14,p[0],p[2]);
      for(let i=0;i<7;i++){
        b.box('Low garden edges',p[0],right+(i-3)*.91,.57,z+.34,.13,1.14,.20);
      }
      for(const y of [.37,.83])b.box('Low garden edges',p[1],right,y,z+.38,5.75,.12,.17);
      break;
    }
    case 'mac-4b9930fabacb03a0': {
      shelteredBay(b,cx+1.9,z-1.6,13,3.9,3.92,p[2],p[0]);
      for(let i=0;i<5;i++){
        const x=cx+1.8+(i-2)*2.19,cy=2.02+(i%2)*.34;
        b.box('Layered background architecture',p[2],x,cy,z+.1,1.71,2.09,.22);
        b.box('Layered background architecture',CREAM,x,cy,z+.229,1.51,1.89,.051);
        b.box('Layered background architecture',p[i%4],x,cy+.18,z+.262,1.12,1.12,.038);
      }
      break;
    }
    case WEATHER.id: {
      // Instruments, glass and a stepped observation canopy signal the science garden.
      shelteredBay(b,right,z,6.8,3.1,3.22,p[2],p[3]);
      for(let i=0;i<4;i++)b.box('Layered background architecture',p[4],right+(i-1.5)*1.5,1.91,z-.85,1.36,1.06,.095);
      b.box('Layered background architecture',p[2],left,2.06,z,.24,4.12,.24);
      b.box('Layered background architecture',p[3],left,3.84,z,2.84,.113,.18);
      for(const side of [-1,1])b.oval('Layered background roof',p[1],left+side*1.35,3.85,z,.38,.35,.29);
      for(let i=0;i<4;i++)b.oval('Distant landscape',0xe8e5d7,left-1.3+i*.82,2.42+(i%2)*.41,z-2.0,.95,.56,1.04);
      break;
    }
    case KITE_KING.id: {
      // A broad meadow horizon with a pennant colonnade, open behind the play area.
      for(let i=0;i<6;i++){
        const x=cx-7+i*2.7;
        b.box('Layered background architecture',p[0],x,1.65,z,.16,3.3,.19);
        b.triangle('Layered background roof',i%2?p[2]:p[3],x+.79,2.52,z,.78,.62,.074,0,Math.PI);
      }
      b.box('Layered background architecture',p[1],cx-.25,3.29,z,13.54,.085,.085);
      break;
    }
    default:
      shelteredBay(b,right,z,5.7,3.1,3.18,p[0],p[4]);
  }
  for(const side of [-1,1]){
    for(let i=0;i<4;i++){
      const radius=2.6+(i%2)*.9;
      const x=cx+side*(w*.24+i*2.1);
      b.oval('Distant landscape',i%2?0xa9bbc0:0xa2b9ae,x,.35,z-7.9-i*.58,radius,2.3+(i%3)*.65,radius*.75);
    }
  }
}

const FLOOR_SIGNATURES={
  ball:'inlaid toy blocks',
  letters:'orchard stepping stones',
  phonics:'woodland boardwalk',
  body:'rhythm inlays',
  cat:'woven room borders',
  wants:'kitchen and nursery thresholds',
  comparison:'theatre runner and aisle lights',
  'mac-02e90911c657d5ac':'classroom mosaic',
  'mac-e5ffd6e65424dd64':'parallel exhibit lanes',
  'mac-4b9930fabacb03a0':'framed gallery pavement',
  'mac-c9e229cf29d0c0d0':'farmyard brick bands',
  [KITE_KING.id]:'meadow kite motif',
  [WEATHER.id]:'weather compass mosaic'
};

function floorSignature(b,id,bounds,y,p){
  const name=FLOOR_SIGNATURES[id]??FLOOR_SIGNATURES.ball;
  const z=bounds.max.z-4.27,x=(bounds.min.x+bounds.max.x)/2;
  const box=(color,dx,dz,w,d,yaw=0)=>b.box(name,color,x+dx,y+.022,z+dz,w,.006,d,yaw);
  switch(id){
    case 'ball':
      for(let i=0;i<8;i++)box(p[(i%3)+2],(i-3.5)*.81,i%2*.48,.59,.56,(i%3-1)*.18);
      break;
    case 'letters':
      for(let i=0;i<9;i++)b.oval(name,i%3?p[1]:p[2],-5.8+i*1.43,y+.022,z+Math.sin(i*.8)*.46,.69,.006,.42);
      break;
    case 'body':
      for(let i=0;i<9;i++)box(p[i%2?2:3],(i-4)*.63,(i%3)*.22,.19+i*.019,.65);
      break;
    case 'cat':
      for(const side of [-1,1])for(let i=0;i<7;i++)box(p[2],side*(3.25+i*.61),-.08,.092,.73,.11*side);
      break;
    case 'wants':
      for(const side of [-1,1])for(let i=0;i<6;i++){
        box(side>0?p[3]:p[4],side*(3.8+i*.49),-.03,.27,.25,Math.PI/4);
        box(CREAM,side*(3.8+i*.49),.42,.27,.22,Math.PI/4);
      }
      break;
    case 'comparison':
      for(const side of [-1,1])for(let i=0;i<7;i++)box(CREAM,side*3.42,-i*.71,.28,.16);
      break;
    case 'mac-02e90911c657d5ac':
      for(let i=0;i<8;i++)for(let row=0;row<2;row++)box(p[2+(i+row)%3],(i-3.5)*.45,(row-.5)*.44,.36,.33);
      break;
    case 'mac-e5ffd6e65424dd64':
      for(const side of [-1,1]){
        box(p[2],side*3.5,0,.12,3.45);
        for(let i=0;i<7;i++)box(p[3],side*3.72,(i-3)*.49,.18,.061);
      }
      break;
    case 'mac-4b9930fabacb03a0':
      for(const side of [-1,1]){
        box(p[2],side*1.39,0,.091,1.62);box(p[2],0,side*.77,2.8,.091);
        box(p[3],side*.69,0,.078,.82);box(p[3],0,side*.37,1.46,.078);
      }
      break;
    case 'mac-c9e229cf29d0c0d0':
      for(let i=0;i<9;i++)for(let j=0;j<2;j++)box(j?p[3]:p[0],(i-4)*.71+j*.27,(j-.5)*.27,.64,.19);
      break;
    case KITE_KING.id:
      for(let i=0;i<4;i++){
        const yaw=(i+.5)*Math.PI/2;
        box(i%2?p[2]:p[3],Math.sin(yaw)*1.25,Math.cos(yaw)*1.25,.16,2.08,yaw);
      }
      break;
    case WEATHER.id:
      for(let i=0;i<12;i++){
        const yaw=i*Math.PI/6;
        box(p[i%2?2:3],Math.sin(yaw)*1.19,Math.cos(yaw)*1.19,.079,i%3?.26:.48,yaw);
      }
      break;
  }
}

function indoorSignature(b,id,bounds,p){
  const z=bounds.min.z+.74;
  const side=Math.min(9.6,(bounds.max.x-bounds.min.x)*.28);
  if(id==='cat'){
    // A soft timber screen and side asides suit the quiet hideaway.
    for(let i=0;i<8;i++)b.box('Hideaway timber lattice',p[0],-side+(i-3.5)*.43,3.06,z,.074,1.3,.09);
    for(const y of [2.41,3.71])b.box('Hideaway timber lattice',CREAM,-side,y,z,3.46,.11,.14);
  }else if(id==='wants'){
    for(let i=0;i<5;i++){
      const x=(i-2)*.65;
      b.box('Playhouse kitchen cubbies',p[1],x,3.04,z,.59,.61,.18);
      b.box('Playhouse kitchen cubbies',p[i%3+2],x,3.07,z+.13,.53,.42,.074);
    }
  }else if(id==='comparison'){
    for(let i=0;i<7;i++){
      const x=(i-3)*1.19;
      b.oval('Theatre proscenium beads',i%2?p[3]:CREAM,x,6.29+Math.sin(i*Math.PI/6)*.52,z,.26,.23,.112);
    }
  }else if(id==='mac-e5ffd6e65424dd64'){
    for(const sign of [-1,1])for(let i=0;i<5;i++){
      b.box('Museum concourse transom',i%2?p[2]:p[4],sign*(2.5+i*1.13),5.52,z,1.06,.22,.11);
    }
  }else{
    for(let i=0;i<4;i++){
      b.box('Classroom colour pinboards',p[2+i%3],(i-1.5)*1.05,4.02,z,.93,1.24,.15);
      b.box('Classroom colour pinboards',CREAM,(i-1.5)*1.05,4.16,z+.084,.63,.61,.035);
    }
  }
}

export function buildStorySet(venue,id,data){
  const p=COLOR_SETS[id]??COLOR_SETS.ball;
  const root=new T.Group();
  root.name='Story floor plan and layered scenery';
  root.userData.storySet=id;
  root.userData.floorSignature=FLOOR_SIGNATURES[id]??FLOOR_SIGNATURES.ball;
  venue.add(root);
  const b=setBuilder(root),floorY=new T.Box3().setFromObject(data.floor).max.y+.016;
  if(data.inside){
    interiorZoning(b,id,data.bounds,floorY,p);
    indoorArchitecture(b,id,data.bounds,p);
    indoorSignature(b,id,data.bounds,p);
  }else{
    outdoorZoning(b,id,data.bounds,floorY,p);
    outdoorArchitecture(b,id,data.bounds,p);
  }
  floorSignature(b,id,data.bounds,floorY,p);
  b.finish();
  return root;
}

export function buildSafariScenery(root){
  const p=COLOR_SETS.phonics;
  const set=new T.Group();set.name='Safari pavilion approach and landscape';
  set.userData.floorSignature=FLOOR_SIGNATURES.phonics;
  root.add(set);
  const layout=setBuilder(set);
  for(const side of [-1,1]){
    const x=side*7.7;
    shelteredBay(layout,x,-10.7,3.42,3.05,2.79,p[0],side<0?p[2]:p[3]);
    layout.box('Low garden edges',p[0],side*5.31,.37,-6.15,.16,.74,2.58);
    layout.box('Low garden edges',CREAM,side*5.31,.77,-6.15,.21,.097,2.68);
    for(let i=0;i<3;i++)layout.oval('Distant landscape',0x9eb5aa,x+side*i*2.7,.58,-14.5-i*.71,3.1,2.5+i*.39,2.45);
  }
  floorZone(layout.box,0,6.05,6.33,4.05,.013,[p[0],p[1]],'wood');
  for(let i=0;i<8;i++){
    const z=4.48+i*.46;
    layout.box('Woodland boardwalk',i%2?p[0]:p[1],0,.036,z,5.94,.007,.21);
  }
  layout.finish();
  return set;
}
