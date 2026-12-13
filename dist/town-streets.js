import {COMMUNITY_PROPS,makeCommunityProp} from './community-street.js?v=154';
import * as T from './assets/three.module.js';
import {townGrade,townRoadX,townRoadZ} from './hillside-streets.js?v=150';

const stone = 0xbeaf9c;
const iron = 0x3c4140;
const cream = 0xe1caaa;
const walls = [0xf29a78, 0xf6bc58, 0xc9a4db, 0x76c7bf, 0xf4a1a9, 0x9fbde6, 0xf1d37b];
const plants = [0x496933, 0x6a8b3d, 0x879d47, 0x537237];
const flowers = [0xc47ab8, 0xe08e79, 0xf1be54, 0xe3a4ca, 0xffebc8];
const boxGeometry = new T.BoxGeometry(1, 1, 1);
const leaf = new T.IcosahedronGeometry(1, 0);
const cylinder = new T.CylinderGeometry(.82, 1, 1, 9);
const materials = new Map();
const maps = new Map();

function random(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function canvasMap(key, size, draw) {
  if (typeof document === 'undefined') return null;
  if (maps.has(key)) return maps.get(key);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  draw(ctx, size);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.anisotropy = 4;
  maps.set(key, map);
  return map;
}

function material(color, kind) {
  const key = color + ':' + kind;
  if (!materials.has(key)) {
    const options = {color, roughness: .91};
    if (kind === 'glass') {
      options.roughness = .36;
      options.emissive = 0x3c5556;
      options.emissiveIntensity = .09;
    }
    if (kind === 'light') {
      options.emissive = 0xffb354;
      options.emissiveIntensity = .64;
    }
    materials.set(key, new T.MeshStandardMaterial(options));
  }
  return materials.get(key);
}

function mesh(group, geometry, color, x, y, z, w, h, d, kind = '') {
  const object = new T.Mesh(geometry, material(color, kind));
  object.position.set(x,y,z);
  object.scale.set(w,h,d);
  object.userData.townSharedMaterial = true;
  object.castShadow = kind !== 'glass' && kind !== 'light';
  object.receiveShadow = true;
  group.add(object);
  return object;
}

function details(group, grade = null) {
  const batches = new Map();
  const dummy = new T.Object3D();
  let angle=0;
  const baseRotation = new T.Matrix4();
  function add(geometry, color, x,y,z,w,h,d, rx=0,ry=0,rz=0,kind='') {
    const mat = material(0xffffff,kind), key = geometry.id + ':' + mat.id;
    if (!batches.has(key)) batches.set(key,{geometry,mat,transforms:[],colors:[]});
    dummy.position.set(x,y+(grade?.(x,z)??0),z);
    dummy.scale.set(w,h,d);
    dummy.rotation.set(rx,ry,rz);
    dummy.updateMatrix();
    if(angle) dummy.matrix.premultiply(baseRotation);
    const batch=batches.get(key);
    batch.transforms.push(dummy.matrix.clone());
    batch.colors.push(new T.Color(color));
  }
  return {
    turn: radians => { angle=radians;baseRotation.makeRotationY(radians); },
    box: (...args) => add(boxGeometry,...args),
    oval: (...args) => add(leaf,...args),
    round: (...args) => add(cylinder,...args),
    finish() {
      for (const {geometry,mat,transforms,colors} of batches.values()) {
        const batch = new T.InstancedMesh(geometry,mat,transforms.length);
        batch.castShadow = batch.receiveShadow = true;
        transforms.forEach((m,i)=>{batch.setMatrixAt(i,m);batch.setColorAt(i,colors[i]);});
        batch.userData.townSharedMaterial = true;
        batch.computeBoundingSphere();
        group.add(batch);
      }
    }
  };
}

function beam(box, color, a, b, width) {
  const dx = b[0]-a[0], dy = b[1]-a[1], dz = b[2]-a[2];
  const length = Math.hypot(dx,dy,dz);
  const rotation = new T.Euler().setFromQuaternion(
    new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(dx,dy,dz).divideScalar(length)));
  box(color,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,width,length,width,rotation.x,rotation.y,rotation.z);
}

function planter(kit, next, x,y,z,w,palette=flowers) {
  const {box,oval} = kit;
  box(0x9a6041,x,y,z,w,.24,.43);
  box(0xbe865d,x,y+.12,z,w+.06,.075,.46);
  for (let i = 0; i < Math.ceil(w*10); i++) {
    const px=x+(next()-.5)*w, py=y+.19+next()*.22, pz=z+(next()-.5)*.32;
    oval(plants[i%plants.length],px,py,pz,.15,.12+next()*.17,.15);
    if(i%2===0) oval(palette[i%palette.length],px,py+.16,pz+.04,.095,.094,.09);
  }
}

function lantern(kit,x,y,z) {
  const {box,round}=kit;
  beam(box,iron,[x,y+.55,z-.30],[x,y+.54,z+.04],.06);
  beam(box,iron,[x,y+.54,z+.04],[x,y+.23,z+.10],.055);
  box(0xffd797,x,y,z+.10,.21,.31,.198,0,0,0,'light');
  round(iron,x,y+.205,z+.10,.18,.122,.18);
  round(iron,x,y-.185,z+.10,.15,.08,.145);
  for(const a of [-1,1])for(const b of [-1,1])box(iron,x+a*.105,y,z+.1+b*.099,.025,.33,.024);
}

function nameplate(name,group,x,y,z,w,modern=false) {
  const map=canvasMap('sign '+w+' '+modern+' '+name,512,(ctx,n)=>{
    ctx.scale(1,n/128);
    ctx.fillStyle=modern?'#345a73':'#32584a';ctx.fillRect(0,0,n,128);
    if(!modern){ctx.strokeStyle='#c8b68e';ctx.lineWidth=2;ctx.strokeRect(9,10,n-18,108);}
    ctx.fillStyle='#fff1ce';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font=modern?'bold 57px system-ui, sans-serif':'bold 60px Georgia, serif';
    ctx.fillText(name,n/2,64,n-41);
  });
  mesh(group,boxGeometry,modern?0x92b5c3:0x5d533d,x,y,z,w+.12,.61,.10);
  if(!map)return;
  const sign=new T.Mesh(new T.PlaneGeometry(w,.53),new T.MeshBasicMaterial({map}));
  sign.position.set(x,y,z+.054);
  sign.userData.privateGeometry=true;
  sign.userData.townSharedMaterial=true;
  group.add(sign);
}

const streets = [
  {name:'Harbour Walk',color:0x5eabae,light:0xf0ca78,shape:'wave'},
  {name:'Ribbon Row',color:0xd575a1,light:0xf5bd74,shape:'scallop'},
  {name:'Puzzle Lane',color:0x609bcf,light:0xf5cc5e,shape:'step'},
  {name:'Festival Bend',color:0xb47dcf,light:0xeeb36f,shape:'fan'},
  {name:'Station Rise',color:0xce7e57,light:0xf3ce7e,shape:'gable'},
  {name:'Storybook Lane',color:0x779dbe,light:0xf0a5a0,shape:'button'},
  {name:'Kite Terrace',color:0x6ba9a8,light:0xf0aa61,shape:'sail'}
];

const neighbourhoodRoofs=[0xad5653,0xb96557,0x4f7587,0xb95e61,0x9e565c,0x68728c];
const pearl=0xfff0d7, graphite=0x304550, glass=0x8ac9df;

function modernWindow(kit,x,y,z,w,h,panes=2){
  const {box}=kit;
  box(0xe6e1d3,x,y,z+.034,w+.14,h+.14,.12);
  box(graphite,x,y,z+.107,w,h,.112);
  box(glass,x,y,z+.176,w-.105,h-.11,.034,0,0,0,'glass');
  box(0xbde4ec,x,y+h*.32,z+.201,w-.16,h*.15,.021);
  for(let pane=1;pane<panes;pane++){
    box(graphite,x-w/2+w*pane/panes,y,z+.219,.048,h,.046);
  }
  box(pearl,x,y-h/2-.052,z+.18,w+.16,.071,.32);
}

function roofProfile(group,kit,x,y,z,w,d,color,style,{rise=.26,wall=pearl}={}){
  const shape=new T.Shape();
  const over=.26,left=-w/2,right=w/2;
  const points=style==='shed'?[[left,0],[right,w*.22]]:
    style==='asymmetric'?[[left,0],[-w*.15,w*(rise+.04)],[right,.16]]:
    [[left,0],[0,w*rise],[right,0]];
  shape.moveTo(left,0);
  for(const [px,py] of points.slice(1))shape.lineTo(px,py);
  shape.lineTo(right,0);shape.closePath();
  const infill=mesh(group,new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false}),wall,x,y,z-d/2,1,1,1);
  infill.userData.privateGeometry=true;
  const {box}=kit;
  for(let i=1;i<points.length;i++){
    const [a,ay]=points[i-1],[b,by]=points[i];
    const slope=Math.atan2(by-ay,b-a),length=Math.hypot(b-a,by-ay);
    const mid=x+(a+b)/2,high=y+(ay+by)/2;
    box(color,mid,high+.11,z,length+over,.18,d+.70,0,0,slope);
    box(0x637079,mid,high-.012,z+d/2+.284,length+over,.092,.17,0,0,slope);
    box(pearl,mid,high+.025,z+d/2+.379,length+over,.061,.078,0,0,slope);
    const strips=Math.floor((d+.65)/.49);
    for(let ridge=0;ridge<strips;ridge++){
      box(color,mid,high+.22,z-d/2-.25+(ridge+.5)*(d+.49)/strips,length+over,.055,.048,0,0,slope);
    }
  }
}

function flatCanopy({box},color,x,y,z,w,d){
  box(color,x,y,z,w,.18,d);
  box(pearl,x,y-.107,z+d/2-.025,w,.055,.075);
}

function panelRail({box},x,y,z,w,color){
  box(pearl,x,y-.47,z-.10,w+.28,.17,.79);
  box(color,x,y+.03,z,w,.68,.06,0,0,0,'glass');
  box(graphite,x,y+.39,z,w+.14,.072,.10);
  for(const side of [-1,0,1])box(graphite,x+side*w*.49,y+.015,z,.065,.75,.098);
}

function modernEntry(kit,front,w,color,shop,{canopy=true,transom=false}={}){
  const {box}=kit;
  const doorW=shop?2.36:1.55,doorH=2.34;
  box(0xdcd9d0,0,.105,front-.05,Math.min(w-.48,doorW+1.15),.19,.88);
  box(pearl,0,1.30,front+.02,doorW+.24,doorH+.25,.13);
  box(graphite,0,1.29,front+.108,doorW,doorH,.093);
  box(color,0,1.29,front+.161,doorW-.12,doorH-.10,.045);
  if(shop){
    box(0x9bd5de,0,1.55,front+.194,doorW-.25,1.59,.036,0,0,0,'glass');
    box(graphite,0,1.29,front+.232,.065,doorH-.08,.063);
    for(const side of [-1,1])box(pearl,side*.18,1.26,front+.268,.069,.40,.077);
  }else{
    for(let band=0;band<3;band++)box(0xb2d9e3,-doorW*.202,1.64-band*.36,front+.205,.29,.135,.038,0,0,0,'glass');
    box(pearl,doorW*.31,1.31,front+.236,.065,.33,.083);
  }
  box(0xffe6b2,-doorW/2-.28,2.24,front+.21,.16,.29,.14,0,0,0,'light');
  if(transom){
    box(graphite,0,2.56,front+.149,doorW+.118,.23,.104);
    box(0xb9e3eb,0,2.56,front+.211,doorW-.04,.133,.029,0,0,0,'glass');
  }
  if(canopy)flatCanopy(kit,color,0,2.78,front+.24,doorW+(shop?1.13:.77),.79);
}

function slattedPanel({box},x,y,z,w,h,color){
  box(0x9c7d61,x,y,z,w+.09,h+.08,.09);
  box(color,x,y,z+.055,w,h,.032);
  const rows=Math.floor(h/.13);
  for(let i=0;i<rows;i++){
    box(0xe4c89d,x,y-h/2+(i+.50)*h/rows,z+.083,w-.055,.035,.047);
  }
  for(const side of [-1,1])box(color,x+side*(w/2-.029),y,z+.111,.048,h,.040);
}

function buildLayeredHome(group,kit,w,d){
  const {box}=kit,front=d/2;
  const plaster=0xffebc5,shade=0xe6cf9e,roof=0xb65350;
  const base=2.78;
  box(shade,0,base/2+.052,0,w,base-.104,d);
  box(plaster,0,1.52,front+.012,w-.08,2.33,.038);

  // The upstairs rooms are separate volumes, set back from the single-storey front rooms.
  const main={x:-w*.139,z:-d*.070,w:w*.625,d:d*.729,h:5.12};
  const wing={x:w*.312,z:-d*.153,w:w*.361,d:d*.72,h:4.71};
  for(const volume of [main,wing]){
    const {x,z,w,d,h}=volume;
    box(volume===main?plaster:shade,x,(h+base)/2,z,w,h-base,d);
    roofProfile(group,kit,x,h,z,w,d,volume===main?roof:0xbf6860,'gable',{rise:.254,wall:plaster});
  }
  const mainFront=main.z+main.d/2,wingFront=wing.z+wing.d/2;
  modernWindow(kit,main.x+.34,4.14,mainFront,2.36,1.29);
  slattedPanel(kit,main.x-1.23,4.14,mainFront+.12,.71,1.29,0xc49b70);
  modernWindow(kit,wing.x+.29,3.98,wingFront,1.19,1.02);
  flatCanopy(kit,roof,main.x-.11,4.94,mainFront+.22,3.48,.61);
  flatCanopy(kit,0xb96459,wing.x+.25,4.55,wingFront+.14,1.49,.47);

  roofProfile(group,kit,-w*.266,base-.055,d*.265,w*.469,d*.485,roof,'gable',{rise:.235,wall:plaster});
  roofProfile(group,kit,w*.317,base-.13,d*.235,w*.361,d*.57,0xc66a60,'shed',{wall:shade});
  modernWindow(kit,-w*.275,1.70,front,1.82,1.26);
  slattedPanel(kit,-w*.420,1.70,front+.10,.63,1.26,0xc49b70);
  modernWindow(kit,w*.327,1.64,front,1.67,1.07);
  modernEntry(kit,front,w,0xb95553,false,{canopy:false,transom:true});
  flatCanopy(kit,0xbb5c55,0,2.83,front+.26,2.17,.82);
  nameplate('My House',group,0,3.15,front+.30,1.98,true);

  for(const side of [-1,1]){
    kit.turn(side*Math.PI/2);
    modernWindow(kit,-d*.115,1.55,w/2,1.95,1.09);
    modernWindow(kit,d*.267,1.66,w/2,1.22,1.04);
  }
  kit.turn(Math.PI);
  modernWindow(kit,0,1.65,front,2.68,1.14);
  kit.turn(0);
}

const houseStyles=['shed','gable','terrace','asymmetric','duplex','courtyard'];

export function buildStreetHouse(parent,{x,z,width:w,depth:d,color,accent,floors,label,shop=false,angle=0,seed=1,elevation=null,style=null}){
  const group=new T.Group();
  const home=label==='My House';
  const form=home?'layered':style??houseStyles[seed%houseStyles.length];
  group.name=label?label+' street frontage':'Modern Japanese-style house';
  group.userData.buildingForm=form;
  const y=elevation??townGrade(x+Math.sin(angle)*d/2,z+Math.cos(angle)*d/2);
  group.position.set(x,y,z);group.rotation.y=angle;parent.add(group);

  const kit=details(group),{box}=kit,front=d/2;
  const body=color??walls[seed%walls.length];
  const door=accent??neighbourhoodRoofs[(seed+2)%neighbourhoodRoofs.length];
  const roofColor=neighbourhoodRoofs[seed%neighbourhoodRoofs.length];
  const storeys=Math.min(floors,shop?3:2);
  const baseHeight=shop?3.29:2.96, storey=2.31;
  let low=y;
  for(const lx of [-w/2,w/2])for(const lz of [-d/2,d/2]){
    low=Math.min(low,townGrade(x+lx*Math.cos(angle)+lz*Math.sin(angle),z-lx*Math.sin(angle)+lz*Math.cos(angle)));
  }
  const plinth=y-low+.32;
  box(0xc8cbc8,0,.14-plinth/2,0,w+.09,plinth,d+.09);
  if(home){
    buildLayeredHome(group,kit,w,d);
    kit.finish();
    return group;
  }
  box(body,0,baseHeight/2+.05,0,w,baseHeight-.10,d);

  const wing=form==='courtyard'||form==='terrace'||form==='shed';
  const upperW=wing?w*.70:w;
  const offset=form==='courtyard'?w*.15:form==='shed'?-w*.15:0;
  const upperD=wing?d*.81:d, upperFront=upperD/2-.15*(d-upperD);
  const upperH=baseHeight+(storeys-1)*storey;
  const hasUpper=storeys>1;
  if(hasUpper){
    box(seed%3?0xffedcf:0xf4ddaa,offset,(baseHeight+upperH)/2,upperFront-upperD/2,upperW,upperH-baseHeight,upperD);
    box(door,offset,(baseHeight+upperH)/2,upperFront+.012,upperW*.26,upperH-baseHeight-.074,.056);
    if(wing){
      const eave=wing&&form==='terrace'?w*.55:w*.65;
      roofProfile(group,kit,-Math.sign(offset||1)*(w-eave)*.36,baseHeight-.075,front*.51,eave,d*.49,
        roofColor,form==='terrace'?'shed':'gable',{rise:.18,wall:body});
    }
  }

  const highW=hasUpper?upperW:w,highD=hasUpper?upperD:d;
  const highX=hasUpper?offset:0,highZ=hasUpper?upperFront-upperD/2:0;
  if(form==='terrace'||form==='courtyard'){
    flatCanopy(kit,roofColor,highX,upperH,highZ,highW+.42,highD+.42);
    panelRail(kit,highX,upperH+.55,highZ+highD*.28,highW*.70,0x93bdcb);
  }else if(form==='duplex'){
    for(const side of [-1,1])roofProfile(group,kit,side*highW*.247,
      upperH,highZ,highW*.494,highD,side<0?roofColor:door,'gable');
  }else roofProfile(group,kit,highX,upperH,highZ,highW,highD,roofColor,form);

  modernEntry(kit,front,w,door,shop,{transom:shop||form==='duplex'});
  for(const side of [-1,1]){
    const center=side*w*.30;
    let ww=Math.min(w*.24,shop?2.45:1.83),hh=shop?1.91:1.11,cy=1.68;
    if(!shop&&side<0&&(form==='gable'||form==='shed')){ww=Math.min(w*.22,1.08);hh=1.48;}
    if(!shop&&side>0&&form==='terrace'){ww=Math.min(w*.31,2.4);hh=.79;cy=1.88;}
    if(form==='courtyard'&&side<0){ww*=.72;hh*=.85;}
    modernWindow(kit,center,cy,front,ww,hh,shop||form==='terrace'?3:2);
  }
  if(shop&&form==='courtyard')flatCanopy(kit,door,-w*.16,2.84,front+.32,w*.61,.99);
  for(let f=1;f<storeys;f++){
    const yWindow=baseHeight+(f-.48)*storey;
    const longWindow=offset-upperW*.23;
    modernWindow(kit,longWindow,yWindow,upperFront,upperW*.26,1.12);
    if(f===1&&(form==='gable'||form==='asymmetric'||form==='duplex')){
      slattedPanel(kit,longWindow-upperW*.181,yWindow,upperFront+.075,Math.min(.58,upperW*.10),1.10,0xc89671);
      flatCanopy(kit,roofColor,longWindow,yWindow+.77,upperFront+.15,upperW*.36,.49);
    }
    if(form!=='courtyard')modernWindow(kit,offset+upperW*.24,yWindow,upperFront,upperW*.24,1.12,form==='terrace'?3:2);
    if(f===1&&(form==='terrace'||form==='courtyard'))panelRail(kit,offset,yWindow-.28,upperFront+.43,upperW*.59,0x8cb5c3);
  }
  for(const side of [-1,1]){
    kit.turn(side*Math.PI/2);
    modernWindow(kit,d*.15,1.58,w/2,Math.min(d*.34,1.95),1.04);
    if(hasUpper&&!wing)modernWindow(kit,-d*.20,baseHeight+1.10,w/2,1.24,.94);
  }
  kit.turn(Math.PI);
  modernWindow(kit,w*.19,1.53,front,Math.min(w*.34,2.41),1.11);
  kit.turn(0);
  if(hasUpper&&(form==='shed'||form==='gable')){
    const utilityX=offset+upperW*.26;
    box(0xe4e7e2,utilityX,baseHeight+.36,upperFront+.20,.62,.40,.32);
    box(0x788b91,utilityX,baseHeight+.36,upperFront+.37,.37,.25,.034);
    for(let i=0;i<4;i++)box(0xb9c7c7,utilityX,baseHeight+.271+i*.056,upperFront+.392,.34,.018,.014);
  }
  if(form==='courtyard'){
    const screenX=-w*.42;
    for(let slat=0;slat<6;slat++)box(0xc59769,screenX+slat*.166,1.29,front+.21,.081,2.39,.12);
  }
  if(label)nameplate(label,group,0,shop?3.40:3.11,front+.34,Math.min(w*.64,6.3),true);
  kit.finish();
  return group;
}

function buildHomeGardenEdge(root,home,world){
  const edge=new T.Group();
  edge.name='Low breeze-block walls and open house entry';
  root.add(edge);
  const {box,oval,finish}=details(edge,townGrade);
  const gray=0xa7b0b9,cap=0xcad3d7,teal=0x456372;
  const front=home.doorZ+.98;
  // The west wing stops short of the bicycle dock and the entry stays open across the centre.
  for(const [offset,width,count] of [[-4.48,1.18,3],[3.77,2.37,6]]){
    const x=home.x+offset,cell=width/count;
    box(gray,x,.20,front,width,.40,.245);
    for(let i=0;i<count;i++){
      const cx=x-width/2+(i+.5)*cell;
      box(gray,cx-cell*.34,.505,front,cell*.30,.22,.245);
      box(gray,cx+cell*.34,.505,front,cell*.30,.22,.245);
      box(cap,cx,.505,front,.161,.059,.207,0,0,Math.PI/4);
      box(cap,cx,.505,front,.161,.059,.207,0,0,-Math.PI/4);
    }
    box(gray,x,.668,front,width,.111,.245);
    box(cap,x,.754,front,width+.09,.073,.29);
    world.blocks.push([x-width/2-.08,x+width/2+.08,front-.16,front+.16]);
  }
  const hinge=home.x+2.55;
  box(teal,hinge,.513,front-.037,.094,1.03,.095);
  for(let i=0;i<5;i++)box(teal,hinge,.47,front-.16-i*.123,.045,.80,.045);
  for(const y of [.098,.87])box(teal,hinge,y,front-.415,.061,.051,.63);
  world.blocks.push([hinge-.10,hinge+.10,front-.78,front+.05]);
  const bed=home.x+4.32,z=front-.64;
  box(0x7d8d76,bed,.15,z,1.25,.25,.58);
  for(let i=0;i<5;i++)oval(plants[i%plants.length],bed+(i-2)*.178,.32+(i%3)*.10,z,.32,.32,.29);
  finish();
}

const groundMaps = new Map();
function pavedMap(kind) {
  const asphalt = kind==='cobble', brick = kind==='terrace';
  return canvasMap(kind,512,(ctx,n)=>{
    const next=random(asphalt?193:brick?33:112);
    ctx.fillStyle=asphalt?'#5b5555':'#8d7d6d';
    ctx.fillRect(0,0,n,n);
    const rows=asphalt?12:6, cols=asphalt?10:5;
    const w=n/cols, h=n/rows;
    const colors=asphalt?['#a49b8e','#929393','#9a9089','#b1a89c','#a29b96','#98918b']:
      brick?['#c49779','#bb927c','#b98a73','#bda28a','#c8a184']:
      ['#c6b5a0','#d4c2ab','#cab9a4','#b7a693','#dfc9af'];
    for(let row=0;row<rows;row++)for(let col=-1;col<=cols;col++){
      const x=(col+(row%2)*.5)*w+next()*2, y=row*h+next()*2;
      const gap=asphalt?3.1:2.6;
      ctx.fillStyle=colors[Math.floor(next()*colors.length)];
      ctx.beginPath();
      ctx.roundRect(x+gap,y+gap,w-gap*1.6,h-gap*1.5,asphalt?8:4);
      ctx.fill();
      ctx.fillStyle='#ffffff28';ctx.fillRect(x+gap+4,y+gap+1,w-gap*2-8,1.7);
      ctx.fillStyle='#2d242536';ctx.fillRect(x+gap+4,y+h-gap-2,w-gap*2-8,1.9);
      for(let i=0;i<45;i++){
        ctx.fillStyle=i%2?'#55443530':'#fff3e12a';
        ctx.fillRect(x+gap+2+next()*(w-gap*2-4),y+gap+2+next()*(h-gap*2-4),1+next()*2,1+next());
      }
    }
  });
}

export function pavedSurface(parent, kind, x,y,z,w,d,{bendX=null,bendZ=null}={}) {
  const key=[kind,w,d].join(':');
  if(!groundMaps.has(key)){
    const base=pavedMap(kind), map=base?.clone()??null;
    if(map){
      const repeat=kind==='cobble'?2.75:3.55;
      map.repeat.set(w/repeat,d/repeat);
      map.needsUpdate=true;
    }
    groundMaps.set(key,new T.MeshStandardMaterial({
      color:map?0xffffff:kind==='cobble'?0x969191:0xc8b49c,
      map, bumpMap:map, bumpScale:kind==='cobble'?.026:.012,roughness:.97
    }));
  }
  const spacing=kind==='cobble'?1.0:1.45;
  const geometry=new T.PlaneGeometry(w,d,Math.ceil(w/spacing),Math.ceil(d/spacing));
  geometry.rotateX(-Math.PI/2);
  const attr=geometry.attributes.position;
  for(let i=0;i<attr.count;i++){
    const ax=attr.getX(i)+x,az=attr.getZ(i)+z;
    const px=ax+(bendX?bendX(az)-x:0),pz=az+(bendZ?bendZ(ax)-z:0);
    attr.setXYZ(i,px-x,townGrade(px,pz),pz-z);
  }
  geometry.computeVertexNormals();
  const p=new T.Mesh(geometry,groundMaps.get(key));
  p.position.set(x,y,z);
  p.name=kind==='cobble'?'Coursed cobblestone carriageway':'Jointed stone pavement';
  p.receiveShadow=true;
  p.userData.privateGeometry=true;
  p.userData.townSharedMaterial=true;
  parent.add(p);
  return p;
}

function stand(kit, x,z,seed) {
  const {box,round,oval}=kit;
  box(0x80513a,x,.91,z,1.68,.16,.70);
  box(0xb77b51,x,1.02,z,1.72,.08,.74);
  for(const side of [-1,1]){
    box(0x806142,x+side*.69,1.22,z-.32,.07,2.09,.065);
    box(0x806142,x+side*.69,1.13,z+.29,.07,1.89,.065);
    round(iron,x+side*.49,.29,z+.34,.28,.065,.28,Math.PI/2);
    round(0xcaae7a,x+side*.49,.29,z+.385,.176,.035,.176,Math.PI/2);
    box(0xb0784c,x+side*.46,1.14,z,.48,.16,.32);
    for(let i=0;i<6;i++)oval(flowers[(i+seed)%flowers.length],x+side*.46+(i%3-1)*.11,1.27,z+(i>2?.08:-.04),.076,.07,.076);
  }
  for(let i=0;i<8;i++)box(i%2?cream:0xb96750,x+(i-3.5)*.243,2.18,z,.245,.073,.85,.23);
}

function streetLamp(kit,x,z) {
  const {box,round}=kit;
  round(0x536052,x,.18,z,.17,.36,.17);
  round(iron,x,1.48,z,.059,2.81,.059);
  beam(box,iron,[x,2.82,z],[x+.13,3.13,z],.05);
  beam(box,iron,[x+.13,3.13,z],[x+.40,3.13,z],.05);
  lantern(kit,x+.38,2.61,z+.27);
}

function bench(kit,x,z) {
  const {box}=kit;
  for(let i=0;i<4;i++)box(i%2?0xa2714e:0xbc855c,x,.52,z+(i-1.5)*.13,1.91,.07,.10);
  for(let i=0;i<3;i++)box(0xaa7550,x,.68+i*.12,z-.28,1.92,.091,.073);
  for(const side of [-1,1]){
    const sx=x+side*.65;
    box(iron,sx,.24,z,.104,.48,.47);
    box(iron,sx,.73,z-.26,.075,.55,.09);
    box(iron,sx,.69,z+.005,.079,.061,.52);
  }
}

function neighbourhoodGate(kit){
  const {box}=kit;
  for(const side of [-1,1]){
    const x=side*3.86;
    box(0x547b8a,x,2.46,0,.49,5.08,.56);
    box(0xb3d3d5,x,.32,0,.66,.68,.73);
    box(0xf0bf66,x,3.54,.30,.18,.94,.13,0,0,0,'light');
  }
  box(0x689eac,0,5.07,0,8.52,.40,.59);
  box(0xece9d9,0,5.29,0,8.58,.073,.68);
}

function hills(parent,b) {
  const mountain=new T.Group();
  mountain.name='Layered limestone ridge outside town';
  parent.add(mountain);
  const light=new T.Color(), forest=new T.Color(0x6f8362), limestone=new T.Color(0xa4a69d);
  const rock=new T.MeshStandardMaterial({vertexColors:true,roughness:1});
  for(const direction of [-1,1])for(let row=0;row<2;row++){
    const vertices=[], colors=[], triangles=[], cols=57, depth=18;
    const origin=direction<0?b.top:b.bottom;
    for(let iz=0;iz<=depth;iz++)for(let ix=0;ix<=cols;ix++){
      const u=ix/cols,v=iz/depth;
      const x=(u-.5)*366;
      const ridge=Math.exp(-(((u-.58)*5.4)**2))*18+Math.exp(-(((u-.69)*10)**2))*16
        +Math.exp(-(((u-.31)*5.9)**2))*9;
      const folds=Math.sin(u*95+v*7)*2.6+Math.sin(u*233-v*13)*1.22+Math.sin(u*444+v*23)*.72;
      const elevation=Math.sin(v*Math.PI)**1.32;
      const y=elevation*(ridge*(row===0?.43:1.06)+folds+6)-1;
      const z=origin+direction*(54+row*36+v*(45+row*9));
      vertices.push(x,y,z);
      const band=Math.sin(y*1.38+x*.08)*.045;
      light.copy(forest).lerp(limestone,T.MathUtils.clamp((y-6+folds)/14,0,.94));
      light.multiplyScalar(.92+folds*.024+band+(row===1?.09:0));
      colors.push(light.r,light.g,light.b);
      if(iz&&ix){
        const d=iz*(cols+1)+ix,c=d-1,b=d-cols-1,a=c-cols-1;
        if(direction>0)triangles.push(a,c,b,b,c,d);
        else triangles.push(a,b,c,b,d,c);
      }
    }
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
    geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    geometry.setIndex(triangles);
    geometry.computeVertexNormals();
    const m=new T.Mesh(geometry,rock);
    m.userData.privateGeometry=true;
    mountain.add(m);
  }
  mountain.children[0].userData.privateGeometry=false;
  mountain.children[0].userData.townOwned=true;
}

function summerSky(parent, bounds) {
  const sky=new T.Mesh(new T.SphereGeometry(399,36,22),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,toneMapped:false,
    uniforms:{horizon:{value:new T.Color(0xc5dbe7)},zenith:{value:new T.Color(0x3e79af)},
      cloudTint:{value:new T.Color(0xfff6e7)},cloudShade:{value:new T.Color(0xbccbd9)}},
    vertexShader:`
      varying vec3 worldPoint;
      void main(){
        worldPoint=(modelMatrix*vec4(position,1.0)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
      }`,
    fragmentShader:`
      varying vec3 worldPoint;
      uniform vec3 horizon,zenith,cloudTint,cloudShade;
      float cell(vec2 p){
        p=fract(p*vec2(.31831,.36787)+vec2(.21,.36))*23.0;
        return fract(p.x*p.y*(p.x+p.y));
      }
      float noise(vec2 p){
        vec2 a=floor(p),t=fract(p); t=t*t*(3.0-2.0*t);
        return mix(mix(cell(a),cell(a+vec2(1,0)),t.x),mix(cell(a+vec2(0,1)),cell(a+1.0),t.x),t.y);
      }
      float cloud(vec2 p){
        return noise(p)*.52 + noise(p*2.04+2.1)*.26 + noise(p*4.18+7.0)*.137
          + noise(p*8.27+3.3)*.057 + noise(p*16.1+8.2)*.026;
      }
      void main(){
        vec3 direction=normalize(worldPoint-cameraPosition);
        float altitude=max(direction.y,0.0);
        vec3 light=normalize(vec3(-.51,.48,.57));
        float sun=pow(max(dot(direction,light),0.0),12.0);
        vec3 color=mix(horizon,zenith,smoothstep(-.018,.46,direction.y));
        color=mix(color,cloudTint,sun*.22);
        vec2 samplePoint=direction.xz/(altitude+.22)*3.3+vec2(17.6,8.3);
        float shape=cloud(samplePoint);
        float cover=smoothstep(.56,.73,shape)*smoothstep(.015,.18,altitude);
        float edge=clamp(.47+(shape-cloud(samplePoint+vec2(-.16,.09)))*5.5,0.0,1.0);
        color=mix(color,mix(cloudShade,cloudTint,edge),cover*.93);
        gl_FragColor=vec4(color,1);
        #include <colorspace_fragment>
      }`
  }));
  sky.name='Gradient summer sky with procedural clouds';
  sky.position.z=(bounds.top+bounds.bottom)/2;
  sky.frustumCulled=false;
  sky.renderOrder=-20;
  sky.userData.townOwned=true;
  parent.add(sky);
}

export function buildStreetSetting(world,places,parent,spine,loop) {
  const bounds=world.bounds;
  const lanes=[...new Set(places.map(p=>p.lane))].sort((a,b)=>a-b);
  const root=new T.Group();root.name='Neighbourhood streets and squares';parent.add(root);
  const kit=details(root,townGrade), {box,round,oval}=kit;
  const terra=details(root,townGrade);
  const planterRandom=random(964);
  const mids=lanes.slice(1).map((z,i)=>(z+lanes[i])/2);
  const widths=bounds.right-bounds.left;
  const height=bounds.bottom-bounds.top;
  const center=(bounds.top+bounds.bottom)/2;
  for(const x of [spine,...loop]){
    const bend=z=>townRoadX(x,z,lanes);
    pavedSurface(root,'terrace',x,.041,center,10.6,height-1,{bendX:bend});
    pavedSurface(root,'cobble',x,.108,center,6.4,height-1,{bendX:bend});
    for(const side of [-1,1])for(let z=bounds.top+1.4;z<bounds.bottom-1;z+=1.18){
      if(lanes.some(lane=>Math.abs(z-lane)<5.13))continue;
      const yaw=Math.atan2(bend(z+.52)-bend(z-.52),1.04);
      box(stone,bend(z)+side*3.27,.126,z,.21,.19,1.15,0,yaw);

    }
  }
  for(const [i,z] of lanes.entries()){
    const bend=x=>townRoadZ(z,x);
    pavedSurface(root,'paving',0,.067,z,widths-1,9.8,{bendZ:bend});
    pavedSurface(root,'cobble',0,.14,z,widths-1,6.4,{bendZ:bend});
    pavedSurface(root,'cobble',-4,.179,z,7.5,6.35);
    for(let x=-49;x<=49;x+=15.5){
      if(Math.abs(x+4)<6||Math.abs(x-spine)<5)continue;
      for(let mark=0;mark<5;mark++)box(0xe1d0b5,x+(mark-2)*.31,.151,bend(x),.14,.009,1.42);
    }
    for(const side of [-1,1]){
      for(let x=bounds.left+1.1;x<bounds.right-1;x+=1.18){
        if([spine,...loop].some(col=>Math.abs(x-col)<4.1))continue;
        const yaw=-Math.atan2(bend(x+.52)-bend(x-.52),1.04);
        box(stone,x,.167,bend(x)+side*3.27,1.15,.19,.23,0,yaw);
      }
      for(let x=-49;x<51;x+=16){
        if(Math.abs(x-spine)>5&&Math.abs(x+4)>6){
          const sx=x+(i%2)*1.6;
          streetLamp(kit,sx,bend(sx)+side*4.38);
        }
      }
      for(let x=-7.4;x<-.45;x+=.84){
        box(0x69635a,x,.48,z+side*4.31,.11,.96,.14);
        box(stone,x,.99,z+side*4.31,.22,.11,.25);
      }
      box(iron,-4,.76,z+side*4.31,7.1,.07,.10);
      box(iron,-4,.36,z+side*4.31,7.1,.061,.093);
    }
  }
  for(const [i,lane] of lanes.entries()){
    const style=streets[(lanes.length-1-i)%streets.length];
    for(const x of [-44,-30,-16,16,30,44]){
      const z=townRoadZ(lane,x)+3.97;
      for(let j=0;j<5;j++){
        const size=j===2?.34:.19;
        box(j%2?style.light:style.color,x+(j-2)*.43,.090,z,size,.017,size,0,Math.PI/4);
      }
    }
    for(const side of [i%2===0?-1:1]){
      const x=side<0?-49.2:49.2,z=townRoadZ(lane,x)+4.38;
      if(places.some(p=>Math.abs(p.x-x)<p.width/2+.55&&Math.abs(p.z-z)<p.depth/2+.42))continue;
      box(0x555c5a,x,1.01,z,.085,2.02,.095);
      box(style.color,x,1.96,z,.14,.24,.14);
      nameplate(style.name,root,x,townGrade(x,z)+1.96,z+.084,2.45);
    }
  }
  const home=places.find(place=>place.id==='house');
  if(home){
    pavedSurface(root,'paving',home.x,.088,home.doorZ+2.7,13,4.45);
    buildHomeGardenEdge(root,home,world);
  }
  const civicClearances=[],civicSightlines=[];
  const overlaps=(area,[l,r,t,b],margin=0)=>
    area[0]<r+margin&&area[1]>l-margin&&area[2]<b+margin&&area[3]>t-margin;
  const sightline=(x,z,facing)=>[Math.min(x,x+facing*1.52)-.88,Math.max(x,x+facing*1.52)+.88,z+.53,z+12.15];
  const blocksView=(area)=>world.blocks.some(block=>block[1]-block[0]>3.1&&block[3]-block[2]>2.8&&overlaps(area,block));
  const streetside=(x,z,w,d) => {
    const area=[x-w/2-.12,x+w/2+.12,z-d/2-.12,z+d/2+.12];
    if(area[0]<=bounds.left||area[1]>=bounds.right||area[2]<=bounds.top||area[3]>=bounds.bottom)return false;
    if(home&&area[0]<home.x+6.3&&area[1]>home.x-6.3&&area[3]>home.doorZ-.05)return false;
    if(lanes.some(lane=>Math.abs(z-lane)<d/2+5.08))return false;
    if([spine,...loop,-4].some(col=>Math.abs(x-col)<w/2+5.4))return false;
    if(places.some(p=>Math.abs(p.x-x)<(p.width+w)/2+.85
      && area[2]<p.lane+.2&&area[3]>p.z-p.depth/2-.82))return false;
    return ![...world.blocks,...civicClearances].some(block=>overlaps(area,block,.42));
  };
  const civic=new T.Group();civic.name='Community fixtures and wayside shelters';root.add(civic);
  for(const [i,lane] of lanes.entries()){
    const sequence=[['bench','post'],['hose','bin'],['shelter','post'],['bench','bin'],['shelter','hose']];
    const pair=sequence[(lanes.length-1-i)%sequence.length];
    for(const [index,kind] of pair.entries()){
      const fixture=COMMUNITY_PROPS[kind];
      const playable=['bench','post','bin'].includes(kind);
      const [w,d]=playable?[fixture.size[1],fixture.size[0]]:fixture.size;
      const columns=index===0?[-22,-36,-46,40,27,24,-29,-41]:[32,44,22,-38,-18,27,37];
      for(const x of columns){
        const z=lane+6.7, preferred=x<0?1:-1;
        const clearWidth=w+3.25,clearDepth=Math.max(d,2.24);
        const facing=playable?[preferred,-preferred].find(sign=>streetside(x+sign*1.42,z,clearWidth,clearDepth)&&!blocksView(sightline(x,z,sign))):0;
        if(playable?!facing:!streetside(x,z,w,d))continue;
        const prop=makeCommunityProp(civic,kind,x,z,playable?facing*Math.PI/2:Math.PI);
        const padX=x+(playable?facing*.97:0);
        pavedSurface(root,'terrace',padX,.10,z,w+(playable?3.1:1.20),d+1.08);
        world.blocks.push([x-w/2-.08,x+w/2+.08,z-d/2-.08,z+d/2+.08]);
        if(playable){
          const center=x+facing*1.42;
          civicClearances.push([center-clearWidth/2,center+clearWidth/2,z-clearDepth/2,z+clearDepth/2]);
          civicSightlines.push(sightline(x,z,facing));
          world.communityFixtures.push(prop);
        }
        break;
      }
    }
  }
  for(const [i,lane] of lanes.entries()){
    for(const [j,x] of (i%2?[-43,-18,33]:[-32,17,44]).entries()){
      const z=lane+8.05+(j%3)*.35,w=7.6+(j%3)*.5,d=5.46;
      if(!streetside(x,z,w,d)||civicSightlines.some(area=>overlaps(area,[x-w/2,x+w/2,z-d/2,z+d/2],.42)))continue;
      world.blocks.push([x-w/2-.13,x+w/2+.13,z-d/2-.13,z+d/2+.16]);
      pavedSurface(root,'terrace',x,.105,z-1.04,w+1.25,d+2.5);
      buildStreetHouse(root,{x,z,width:w,depth:d,floors:[2,1,3,2,4,2,1][(i+j)%7],color:walls[(i+j+2)%walls.length],
        angle:Math.PI,seed:i*31+j*7+11,shop:j%3===1});
    }
  }
  for(const [i,z] of mids.entries()){
    for(const x of [-18,27]){
      if(!streetside(x,z,4.2,2.2)||civicSightlines.some(area=>overlaps(area,[x-2.1,x+2.1,z-1.1,z+1.1])))continue;
      pavedSurface(root,'terrace',x,.085,z,7.4,3.1);
      stand(kit,x-1.0,z,i);
      bench(kit,x+1.39,z);
      round(0xb27555,x+2.6,.28,z+.12,.34,.54,.35);
      planter(kit,random(i+12),x+2.6,.58,z,.52,flowers);
      world.blocks.push([x-1.90,x-.09,z-.55,z+.54],[x+.42,x+2.98,z-.49,z+.49]);
    }
  }
  for(const [i,lane] of lanes.entries()){
    const style=streets[(lanes.length-1-i)%streets.length];
    const variants=['harbour','ribbon','puzzle','festival','station','books','kites'];
    const variant=variants[(lanes.length-1-i)%variants.length];
    for(const x of [-22,34,-38,22]){
      const z=lane+6.54;
      if(!streetside(x,z,1.52,.94))continue;
      curbDetail(kit,x,z,style,variant);
      world.blocks.push([x-.79,x+.79,z-.53,z+.53]);
      break;
    }
  }
  for (const [i,z] of lanes.entries()) {
    for (const x of [-7.9,-.11]) {
      if(i<lanes.length-1){
        const nextZ=lanes[i+1], start=z+4.85, end=nextZ-4.85;
        if(end>start){
          pavedSurface(root,'terrace',x,.074,(start+end)/2,1.5,end-start);
          terra.box(0x9e9183,x+(x<0?.69:-.68),.045,(start+end)/2,.23,.19,end-start);
        }
      }
    }
    const x=i%2===0?11.65:-12.5, py=z+3.87;
    round(0xb55c46,x,.20,py,.19,.32,.19);
    round(0xc3644b,x,.43,py,.13,.31,.13);
    round(0xd28763,x,.65,py,.16,.12,.16);
    box(0xa85c47,x,.43,py,.42,.12,.12);
    if(i%2===0){
      const far=-16.4, near=12;
      for(const pole of [far,near]){
        box(0x79644e,pole,2.82,z+4.61,.132,5.64,.13);
        box(0x927a5e,pole,5.29,z+4.61,.76,.095,.095);
      }
      for(let segment=0;segment<16;segment++){
        const point=u=>[far+(near-far)*u,5.45-Math.sin(Math.PI*u)*.78,z+4.61];
        beam(box,0x4d4942,point(segment/16),point((segment+1)/16),.024);
      }
    }
    for(const x of [-48,48]){
      if(places.some(p=>Math.abs(p.x-x)<p.width/2+.7&&Math.abs(p.z-(z+4.54))<p.depth/2+.7))continue;
      const pz=z+4.54;
      terra.round(0x9d6045,x,.27,pz,.46,.49,.46);
      terra.round(0xb78158,x,.54,pz,.51,.12,.51);
      for(let n=0;n<15;n++){
        const y=.7+n*.132, taper=.34-n*.014, phase=n*2.4;
        terra.oval(plants[n%4],x+Math.cos(phase)*.12,y,pz+Math.sin(phase)*.12,taper,.28,taper);
      }
      world.blocks.push([x-.45,x+.45,pz-.45,pz+.45]);
    }
  }
  for(const p of places){
    if(p.id==='cafe'||p.id==='library'||p.id==='comparison'){
      const z=p.doorZ+.48;
      for(const side of [-1,1]){
        const x=p.x+side*(p.width*.36+1.80);
        if(world.blocks.some(([l,r,t,b])=>x+.56>l&&x-.56<r&&z+.56>t&&z-.56<b))continue;
        terra.round(0xab7655,x,.31,z,.44,.57,.44);
        terra.round(0xc48d62,x,.61,z,.48,.11,.48);
        planter(terra,planterRandom,x,.63,z,.56,side<0?flowers:[...flowers].reverse());
        for(let j=0;j<15;j++){
          const a=j*2.4, r=.29-j*.010;
          oval(plants[j%4],x+Math.cos(a)*.13,.79+j*.11,z+Math.sin(a)*.13,r,.24,r);
        }
        world.blocks.push([x-.48,x+.48,z-.48,z+.48]);
      }
    }
  }
  terra.finish();
  publicSquares(world,places,root,kit,lanes);
  for(const [i,z] of lanes.entries()){
    if(i%2!==0)continue;
    const x=townRoadX(spine,z-5.2,lanes);
    hangFlags(root,x-4.75,x+4.75,z-5.2,i);
  }
  const gateway=lanes.at(-1)-2.95;
  const gateX=townRoadX(spine,gateway,lanes);
  const archRoot=new T.Group();
  archRoot.position.set(gateX,townGrade(gateX,gateway),gateway);
  root.add(archRoot);
  const masonry=details(archRoot);
  neighbourhoodGate(masonry);
  masonry.finish();
  world.blocks.push([gateX-4.34,gateX-3.4,gateway-.62,gateway+.62],[gateX+3.4,gateX+4.34,gateway-.62,gateway+.62]);
  nameplate('Sesame Street Town',archRoot,0,5.05,.34,5.08,true);
  // The outer terraces are outside the playable footprint and close the side vistas.
  for(const side of [-1,1]){
    for(let z=bounds.top+10+(side>0?8:0),i=0;z<bounds.bottom;z+=24.8,i++){
      buildStreetHouse(root,{x:side*(widths/2+6.2),z,width:11.5,depth:8.8,
        floors:[2,3,1,4,2,3][(i+side+6)%6],angle:-side*Math.PI/2,seed:i*3+4+side,shop:i%3===0});
    }
  }
  // Short blocks across the ends of town close the walkable squares from a street-level camera.
  for(const side of [-1,1]){
    const edge=side<0?bounds.top:bounds.bottom;
    for(const [index,x] of [-45,-19,16,43].entries()){
      const w=9.1+index%3, d=7.5+(index%2)*1.2;
      const z=edge+side*(d/2+2.8+(index%3)*1.35);
      if(places.some(p=>Math.abs(p.x-x)<(p.width+w)/2+.8
        && Math.abs(p.z-z)<(p.depth+d)/2+.8))continue;
      if(civicSightlines.some(area=>overlaps(area,[x-w/2,x+w/2,z-d/2,z+d/2],.42)))continue;
      const floors=index===3&&side===1?3:[2,3,1,2][(index+(side+1))%4];
      buildStreetHouse(root,{x,z,width:w,depth:d,floors,angle:side>0?Math.PI:0,
        seed:28+index*11+(side+1)*9,shop:index%3===1});
    }
  }
  kit.finish();
  hills(root,bounds);
  summerSky(root,bounds);
}

function curbDetail(kit,x,z,style,variant) {
  const {box,round,oval}=kit;
  box(0xad987d,x,.11,z,1.49,.18,.89);
  if(variant==='harbour'){
    box(style.color,x,.57,z,1.34,.78,.77);
    for(const side of [-1,1]){
      round(style.light,x+side*.43,.90,z,.18,.16,.18);
      box(style.light,x+side*.43,.54,z+.4,.11,.45,.035);
    }
  }else if(variant==='station'){
    for(let i=0;i<3;i++){
      const y=.34+i*.27,w=1.33-i*.24;
      box(i%2?style.color:style.light,x,y,z,w,.26,.61-i*.1);
      box(cream,x,y-.06,z+.32-i*.05,w*.95,.026,.026);
      box(iron,x,y+.049,z+.33-i*.05,.17,.07,.055);
    }
  }else if(variant==='puzzle'||variant==='festival'||variant==='kites'){
    for(let i=0;i<3;i++){
      const px=x+(i-1)*.43;
      round(style.color,px,.45,z,.14,.64,.14);
      if(variant==='puzzle')box(style.light,px,.90,z,.29,.25,.29,0,0,i%2?.34:-.29);
      else oval(i%2?style.light:style.color,px,1.01,z,.2,.25,.18);
    }
  }else{
    box(style.color,x,.75,z,1.25,1.15,.69);
    box(style.light,x,1.33,z,1.38,.17,.80);
    box(0x5c6660,x,1.06,z+.36,.53,.10,.046);
    for(let i=0;i<3;i++)box(i%2?cream:style.light,x+(i-1)*.26,.66,z+.36,.12,.28,.047,0,0,(i-1)*.15);
  }
}

function hangFlags(parent,left,right,z,seed) {
  const arch=new T.Group();
  arch.name='Colourful paper pennants over the street';
  parent.add(arch);
  const props=details(arch);
  const {box}=props;
  const base=Math.max(townGrade(left,z),townGrade(right,z));
  for(const x of [left,right]){
    const ground=townGrade(x,z);
    box(0x68605d,x,(base+ground+6.1)/2,z,.13,base-ground+6.1,.13);
    box(0xc9a16a,x,base+6.11,z,.19,.16,.19);
  }
  const point=t=>[T.MathUtils.lerp(left,right,t),base+6.05-Math.sin(Math.PI*t)*.71,z];
  for(let i=0;i<14;i++)beam(box,0x6b5144,point(i/14),point((i+1)/14),.025);
  const verts=[],colors=[],color=new T.Color();
  const palette=[0xe3818f,0x6db1ba,0xf5bd57,0xac8bc4,0x7ab09a];
  for(let i=0;i<13;i++){
    const [x,y]=point((i+1)/14);
    verts.push(x-.24,y,z,x+.24,y,z,x+.045,y-.52,z+.10);
    color.setHex(palette[(i+seed)%palette.length]);
    for(let k=0;k<3;k++)colors.push(color.r,color.g,color.b);
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  geo.computeVertexNormals();
  const cloth=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.94}));
  cloth.name='Paper party flags';
  cloth.castShadow=true;
  cloth.userData.townOwned=true;
  arch.add(cloth);
  props.finish();
}

function stoneBasin(kit, x,z) {
  const {round,box}=kit;
  round(0x9d907e,x,.20,z,1.30,.34,1.30);
  round(0xc6b59d,x,.43,z,1.19,.15,1.19);
  round(0x759e9c,x,.516,z,1.026,.026,1.026);
  for(let i=0;i<20;i++){
    const a=i*Math.PI/10;
    box(i%3?stone:cream,x+Math.cos(a)*1.12,.584,z+Math.sin(a)*1.12,.38,.13,.18,0,-a-Math.PI/2);
  }
  round(stone,x,.76,z,.24,.46,.24);
  round(cream,x,.99,z,.51,.14,.51);
  round(0x8fa9a1,x,1.073,z,.40,.024,.40);
  round(stone,x,1.22,z,.11,.29,.11);
}

function publicSquares(world,places,g,kit,lanes) {
  const {box,round}=kit;
  const south=lanes.at(-1);
  const squares=[
    {x:-17.2,z:south-5.65,w:8.1,d:4.0,kind:'terrace'},
    {x:27.4,z:south+3.98,w:12.7,d:7.2,kind:'paving'},
    {x:31.8,z:11.1,w:17,d:5.5,kind:'terrace'},
    {x:-20.7,z:-21.3,w:13.9,d:5.4,kind:'paving'},
    {x:20.5,z:-64.8,w:11.7,d:5.8,kind:'terrace'}
  ];
  const free=(x,z,r)=>!world.blocks.some(([l,a,t,b])=>x+r>l&&x-r<a&&z+r>t&&z-r<b)
    &&!lanes.some(lane=>Math.abs(lane-z)<3.55+r)
    &&Math.abs(x-5)>3.55+r&&Math.abs(x+4)>2.65+r
    &&!places.some(p=>Math.abs(p.x-x)<2.15+r&&z+r>=p.doorZ&&z-r<=p.lane);
  for(const [index,{x,z,w,d,kind}] of squares.entries()){
    // All surface and inset heights stay walkable and visually level around the doors.
    pavedSurface(g,kind,x,.058+index*.001,z,w,d);
    for(const side of [-1,1]){
      for(let i=0;i<9;i++){
        const px=x+(i-4)*w/9,pz=z+side*d*.47;
        box(i%2===0?0xaa9681:0xbca890,px,.064,pz,w/9*.97,.018,.14);
      }
    }
    const rx=x+(index%2?1.7:-1.7),rz=z+(index===1?.72:0);
    if(free(rx,rz,1.31)){
      stoneBasin(kit,rx,rz);
      world.blocks.push([rx-1.28,rx+1.28,rz-1.28,rz+1.28]);
      for (const dx of [-2.8,2.8]){
        const px=rx+dx;
        if(!free(px,rz,.65))continue;
        round(0xa5664d,px,.24,rz,.36,.48,.36);
        planter(kit,random(index*17+3),px,.48,rz,.52,flowers);
        world.blocks.push([px-.4,px+.4,rz-.4,rz+.4]);
      }
    }
  }
  // The harbourside square ties together the market, cinema, carousel and café.
  const west=-43.6,z=south+5.9;
  if(free(west,z,1.17)){
    pavedSurface(g,'terrace',west,.071,z,6.4,2.95);
    stand(kit,west,z,7);
    world.blocks.push([west-.94,west+.94,z-.49,z+.49]);
  }
}

export function buildTownCanal(parent,bounds,lanes,world) {
  const root=new T.Group();
  root.name='Stone-lined canal with arched bridge crossings';
  parent.add(root);
  const kit=details(root),{box}=kit;
  const z0=lanes[0]-6,z1=lanes.at(-1)+5,length=z1-z0,mid=(z0+z1)/2;
  const left=-6.52,right=-1.48;
  const center=(bounds.top+bounds.bottom)/2;
  const depth=bounds.bottom-bounds.top;
  const pad=22;
  for(const [l,r] of [[bounds.left-pad,left],[right,bounds.right+pad]]){
    const width=r-l;
    pavedSurface(root,'paving',(l+r)/2,.006,center,width,depth+pad);
    box(0x968779,(l+r)/2,-.51,center,width,.99,depth+pad);
  }
  // Join both banks beyond the visible canal endpoints.
  for(const [start,end] of [[bounds.top-pad*.5,z0],[z1,bounds.bottom+pad*.5]]){
    if(end-start<.08)continue;
    pavedSurface(root,'paving',-4,.007,(start+end)/2,right-left,end-start);
    box(0x968779,-4,-.51,(start+end)/2,right-left,.99,end-start);
  }
  const base=canvasMap('canal ripples',256,(ctx,n)=>{
    const next=random(89);
    ctx.fillStyle='#5b8b8c';ctx.fillRect(0,0,n,n);
    for(let i=0;i<1100;i++){
      const x=next()*n,y=next()*n,w=3+next()*25,h=.4+next()*1.2;
      ctx.fillStyle=i%5===0?'#b3ccba5e':i%2?'#35677268':'#8ab1aa64';
      ctx.fillRect(x,y,w,h);
    }
  });
  const map=base?.clone()??null;
  if(map){map.repeat.set(2,length/5);map.needsUpdate=true;}
  const surface=new T.Mesh(new T.PlaneGeometry(right-left+.05,length),
    new T.MeshStandardMaterial({color:map?0xffffff:0x608a89,map,bumpMap:map,bumpScale:.021,
      roughness:.38,metalness:.09,envMapIntensity:.45}));
  surface.name='Canal water below the quay';
  surface.rotation.x=-Math.PI/2;surface.position.set(-4,-.52,mid);
  surface.receiveShadow=true;surface.userData.townOwned=true;
  root.add(surface);
  world.townWater=(seconds,reduced)=>{if(map)map.offset.set(reduced?0:seconds*.019,reduced?0:seconds*.007);};

  for(const x of [left,right]){
    const bank=x+(x< -4?-.15:.15);
    for(let z=z0+.48;z<z1;z+=.96){
      box(0xa39887,bank,-.33,z,.36,.63,.92);
      box(stone,bank,.038,z,.55,.18,.94);
    }
    for(const lane of lanes){
      if(lane===lanes.at(-1))continue;
      const railZ=lane-6.09;
      box(0x9e876f,bank,.31,railZ,.38,.59,1.49);
      box(stone,bank,.63,railZ,.52,.13,1.61);
    }
  }
  // The masonry sides sit under the road deck and leave a visible water opening.
  for(const z of lanes){
    for(const side of [-1,1]){
      for(let i=0;i<15;i++){
        const a=Math.PI*(i+.5)/15;
        box(i===7?cream:stone,-4+Math.cos(a)*2.25,-.58+Math.sin(a)*.48,z+side*3.89,
          .44,.16,.25,0,0,(a-Math.PI/2)*.41);
      }
      box(0xa59683,-4,.035,z+side*3.90,5.54,.21,.32);
    }
    pavedSurface(root,'paving',-4,.153,z,7.5,8.12);
  }
  kit.finish();
}
