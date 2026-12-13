import {COMMUNITY_PROPS,makeCommunityProp} from './community-street.js?v=153';
import * as T from './assets/three.module.js';
import {townGrade,townRoadX,townRoadZ} from './hillside-streets.js?v=150';

const stone = 0xbeaf9c;
const iron = 0x3c4140;
const cream = 0xe1caaa;
const walls = [0xf29a78, 0xf6bc58, 0xc9a4db, 0x76c7bf, 0xf4a1a9, 0x9fbde6, 0xf1d37b];
const shutters = [0x4f766b, 0x4d7484, 0x5c805f, 0x9e615e, 0x697da5];
const plants = [0x496933, 0x6a8b3d, 0x879d47, 0x537237];
const flowers = [0xc47ab8, 0xe08e79, 0xf1be54, 0xe3a4ca, 0xffebc8];
const boxGeometry = new T.BoxGeometry(1, 1, 1);
const leaf = new T.IcosahedronGeometry(1, 0);
const cylinder = new T.CylinderGeometry(.82, 1, 1, 9);
const tile = new T.CylinderGeometry(1, 1, 1, 8, 1, false, 0, Math.PI);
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

function plaster() {
  return canvasMap('lime plaster', 256, (ctx, size) => {
    const next = random(91);
    ctx.fillStyle = '#f3e9da';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 78; i++) {
      const x = next()*size, y = next()*size, radius = 5+next()*32;
      const wash = ctx.createRadialGradient(x,y,0,x,y,radius);
      wash.addColorStop(0, i%3 ? '#9d76652a' : '#fffcf6bc');
      wash.addColorStop(1, '#92796200');
      ctx.fillStyle = wash;
      ctx.fillRect(x-radius,y-radius,2*radius,2*radius);
    }
    for (let i = 0; i < 7800; i++) {
      ctx.fillStyle = i%3 ? '#725f4b19' : '#ffffff76';
      ctx.fillRect(next()*size, next()*size, 1+next()*1.8, 1);
    }
  });
}

function material(color, kind) {
  const key = color + ':' + kind;
  if (!materials.has(key)) {
    const options = {color, roughness: .91};
    if (kind === 'stucco') {
      options.map = plaster();
      options.bumpMap = options.map;
      options.bumpScale = .057;
    }
    if (kind === 'foundation') {
      options.map=canvasMap('russet stone footing',256,(ctx,size)=>{
        const next=random(729),w=size/8,h=size/3;
        ctx.fillStyle='#a28b77';ctx.fillRect(0,0,size,size);
        for(let row=0;row<3;row++)for(let col=-1;col<8;col++){
          const x=(col+(row%2)*.5)*w,y=row*h;
          ctx.fillStyle=['#d7c5ad','#c4ad94','#d4baa0','#cbb29a'][Math.floor(next()*4)];
          ctx.fillRect(x+1.1,y+2.1,w-2,h-3.4);
          ctx.fillStyle='#eddfc560';ctx.fillRect(x+1.1,y+2.1,w-2,1.2);
        }
      });
      options.bumpMap=options.map;
      options.bumpScale=.021;
    }
    if (kind === 'glass') {
      options.roughness = .36;
      options.emissive = 0x3c5556;
      options.emissiveIntensity = .09;
    }
    if (kind === 'light') {
      options.emissive = 0xffb354;
      options.emissiveIntensity = .64;
    }
    if (kind === 'roof') options.side = T.DoubleSide;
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
    roofTile: (...args) => add(tile,...args),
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

function window(kit, next, x,y,z,w,h, shutter, variant) {
  const {box}=kit;
  box(0x88735d,x,y,z,w+.27,h+.24,.21);
  box(0x403d36,x,y,z+.119,w,h,.09);
  box(0x647f82,x,y,z+.168,w-.18,h-.19,.04,0,0,0,'glass');
  box(0x88a0a0,x-w*.15,y+h*.1,z+.193,w*.18,h*.62,.012,0,0,0,'glass');
  box(shutter,x,y,z+.203,.065,h,.044);
  box(shutter,x,y+h*.13,z+.21,w,.061,.054);
  box(cream,x,y+h/2+.12,z+.095,w+.36,.113,.29);
  box(stone,x,y-h/2-.08,z+.15,w+.46,.12,.42);
  if(variant%4!==2) for (const side of [-1,1]) {
    const sx=x+side*(w*.73+.08), half=w*.22;
    box(shutter,sx,y,z+.105,w*.44,h+.02,.1,0,side*.11);
    for(let slat=0;slat<8;slat++) box(shutter,sx,y+h*(slat/9-.39),z+.17,half*1.67,.034,.075,.2,side*.11);
    for(const yOffset of [-h*.39,h*.39])box(0x303a35,sx-side*.11,y+yOffset,z+.203,.14,.056,.047);
  }
  if(variant%5===0) planter(kit,next,x,y-h/2-.13,z+.32,w+.12,flowers);
}

function balcony(kit, next, x,y,z,w) {
  const {box}=kit;
  box(stone,x,y,z+.49,w,.17,1.04);
  box(cream,x,y+.102,z+.49,w+.13,.079,1.07);
  for(const side of [-1,1]){
    box(stone,x+side*w*.34,y-.14,z+.30,.24,.27,.67);
    box(iron,x+side*w*.5,y+.64,z+.53,.052,.06,.97);
  }
  box(iron,x,y+.65,z+.99,w+.06,.061,.074);
  box(iron,x,y+.23,z+.99,w,.038,.052);
  for(let i=0;i<=Math.ceil(w/.23);i++){
    const px=x-w/2+i*w/Math.ceil(w/.23);
    box(iron,px,y+.4,z+.99,.035,.55,.042,0,0,(i%2?.12:-.12));
  }
  if(next()<.61)planter(kit,next,x+w*.12,y+.43,z+.97,w*.48,flowers);
}

function roofSurface(width,length) {
  const key='clay:'+width+':'+length;
  if(materials.has(key))return materials.get(key);
  const base=canvasMap('terracotta roof',512,(ctx,n)=>{
    const next=random(441),w=n/6,h=n/9;
    ctx.fillStyle='#704638';ctx.fillRect(0,0,n,n);
    for(let row=0;row<9;row++)for(let col=-1;col<6;col++){
      const x=(col+(row%2)*.5)*w, y=row*h;
      const variation=Math.floor(next()*21);
      const grad=ctx.createLinearGradient(x,y,x+w,y);
      grad.addColorStop(0,'#714436');
      grad.addColorStop(.28,'#ab6851');
      grad.addColorStop(.53,'rgb('+(169+variation)+','+(92+variation)+','+(69+variation)+')');
      grad.addColorStop(.82,'#b67255');
      grad.addColorStop(1,'#784838');
      ctx.fillStyle=grad;ctx.beginPath();ctx.roundRect(x+1,y+1,w-2,h-3,[12,12,5,5]);ctx.fill();
      ctx.fillStyle='#ffd7a358';ctx.fillRect(x+w*.23,y+3,w*.44,2);
    }
  });
  const map=base?.clone()??null;
  if(map){map.repeat.set(width/2.64,length/4.05);map.needsUpdate=true;}
  const m=new T.MeshStandardMaterial({color:map?0xffffff:0xb26a50,map,bumpMap:map,bumpScale:.045,roughness:.91,side:T.DoubleSide});
  materials.set(key,m);
  return m;
}

function roof(group, kit, next, w, h, d, style) {
  const {box,roofTile,round} = kit;
  const run=d/2+.38, width=w+.75, pitch=.34+(style%3)*.064;
  const rise=Math.tan(pitch)*run, length=Math.hypot(run,rise);
  const tones=[0x9f503d,0xb6674e,0xbc6e52,0xa95744,0xc57958];
  box(stone,0,h+.01,0,w+.37,.215,d+.31);
  box(0x805c46,0,h+.20,0,width,.19,d+.55);
  const positions=[],uv=[];
  const push=(point,u,v)=>{positions.push(...point);uv.push(u,v);};
  const ridge=h+.355+rise,eave=h+.355;
  for(const sign of [-1,1]){
    const a=[-width/2,ridge,0], b=[width/2,ridge,0];
    const c=[-width/2,eave,sign*run], e=[width/2,eave,sign*run];
    push(a,0,1);push(b,1,1);push(c,0,0);
    push(b,1,1);push(e,1,0);push(c,0,0);
    const cols=Math.ceil(width/.43), rows=Math.ceil(length/.45);
    for(let col=0;col<cols;col++)for(const row of [0,rows-1]){
      const offset=(row+.45)*run/rows;
      const shade=tones[Math.floor(next()*tones.length)];
      roofTile(shade,(col+.5)*width/cols-width/2,h+.37+Math.tan(pitch)*(run-offset),
        sign*offset,.14,.55,.14,Math.PI/2+sign*pitch,0,(sign<0?Math.PI:0),'roof');
    }
    for(let x=-w/2+.19;x<w/2;x+=.67)box(0x93755a,x,h-.13,sign*(d/2+.12),.13,.26,.32);
  }
  for(const side of [-1,1]){
    const x=side*(w/2-.01);
    push([x,eave-.16,-run],.44,.41);
    push([x,ridge-.02,0],.44,.41);
    push([x,eave-.16,run],.44,.41);
  }
  const shell=new T.BufferGeometry();
  shell.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  shell.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  shell.computeVertexNormals();
  const roofMesh=new T.Mesh(shell,roofSurface(width,length));
  roofMesh.castShadow=roofMesh.receiveShadow=true;
  roofMesh.userData.privateGeometry=roofMesh.userData.townSharedMaterial=true;
  group.add(roofMesh);
  for(let x=-width/2+.16;x<width/2;x+=.43)
    round(0xb96d50,x,h+rise+.31,0,.17,.47,.17,0,0,Math.PI/2);
  const chimney=w*(style%2?-.29:.28);
  box(0xab7457,chimney,h+rise-.22,-d*.18,.72,1.9,.65);
  box(stone,chimney,h+rise+.71,-d*.18,.91,.15,.82);
  box(0xaf5541,chimney,h+rise+.83,-d*.18,.83,.1,.74);
}

function doorway(kit,next,w,z,shutter,shop,index) {
  const {box,round}=kit;
  const door = Math.min(w*.28,2.8);
  box(stone,0,1.47,z,door+.30,2.87,.30);
  box(0x534534,0,1.42,z+.16,door,2.62,.085);
  for(const side of [-1,1]){
    box(shutter,side*door*.235,1.42,z+.22,door*.45,2.57,.067);
    box(0x575344,side*door*.235,1.88,z+.26,door*.31,1.29,.04);
    box(0x537573,side*door*.235,1.9,z+.285,door*.25,1.14,.038,0,0,0,'glass');
    box(shutter,side*door*.235,2.05,z+.32,door*.29,.068,.049);
    box(shutter,side*door*.235,.71,z+.27,door*.34,.55,.067);
    round(0xe2b574,side*.13,1.31,z+.33,.053,.046,.053,Math.PI/2);
  }
  box(stone,0,.13,z+.36,door+.34,.15,.72);
  box(cream,0,2.94,z+.16,door+.47,.15,.39);
  if(shop && index%3===1){
    const r=door*.54;
    for(let i=0;i<9;i++){
      const a=Math.PI*(i+.5)/9;
      box(i===4?cream:stone,r*Math.cos(a),2.58+r*.39*Math.sin(a),z+.253,.22,.18,.23,0,0,a-Math.PI/2);
    }
  }
  if(index%4===0){
    const x=-Math.min(w*.36,3.05);
    round(0xb16c4c,x,.25,z+.37,.31,.43,.29);
    round(0xc58e65,x,.455,z+.37,.34,.08,.33);
    planter(kit,next,x,.49,z+.39,.47,flowers);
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

function nameplate(name,group,x,y,z,w) {
  const map=canvasMap('sign '+w+' '+name,512,(ctx,n)=>{
    ctx.scale(1,n/128);
    ctx.fillStyle='#32584a';ctx.fillRect(0,0,n,128);
    ctx.strokeStyle='#c8b68e';ctx.lineWidth=2;ctx.strokeRect(9,10,n-18,108);
    ctx.fillStyle='#fff1ce';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font='bold 60px Georgia, serif';
    ctx.fillText(name,n/2,64,n-41);
  });
  mesh(group,boxGeometry,0x5d533d,x,y,z,w+.12,.61,.10);
  if(!map)return;
  const sign=new T.Mesh(new T.PlaneGeometry(w,.53),new T.MeshBasicMaterial({map}));
  sign.position.set(x,y,z+.054);
  sign.userData.privateGeometry=true;
  sign.userData.townSharedMaterial=true;
  group.add(sign);
}

function cafeCorner(group,kit,next,w,front,shutter) {
  const {box,round}=kit;
  const x=-w*.31, z=front-.40;
  const drum=new T.CylinderGeometry(1,1,1,24);
  const curve=mesh(group,drum,0xd7a057,x,2.48,z,1.57,4.97,1.02,'stucco');
  curve.userData.privateGeometry=true;
  for(const [y,w,h,d,c] of [[.26,1.63,.46,1.06,stone],[3.33,1.64,.15,1.07,cream],[4.93,1.67,.27,1.11,stone],[5.10,1.64,.09,1.09,cream]]){
    const ledge=mesh(group,drum,c,x,y,z,w,h,d);
    ledge.receiveShadow=true;
  }
  for(const a of [-.65,0,.65]){
    const px=x+Math.sin(a)*1.55, pz=z+Math.cos(a)*1.035;
    box(0x544c3f,px,2,pz,.63,1.47,.10,0,a);
    box(0x496c68,px+Math.sin(a)*.07,2,pz+Math.cos(a)*.07,.49,1.29,.06,0,a,0,'glass');
    box(shutter,px+Math.sin(a)*.105,2.18,pz+Math.cos(a)*.105,.54,.075,.051,0,a);
    box(stone,px+Math.sin(a)*.13,1.23,pz+Math.cos(a)*.13,.76,.108,.32,0,a);
  }
  for(let i=0;i<=14;i++){
    const a=(i-7)*.15;
    box(iron,x+Math.sin(a)*1.68,5.39,z+Math.cos(a)*1.14,.034,.52,.041,0,a);
    const b=a+.15;
    if(i<14)beam(box,iron,[x+Math.sin(a)*1.68,5.68,z+Math.cos(a)*1.14],
      [x+Math.sin(b)*1.68,5.68,z+Math.cos(b)*1.14],.052);
  }
  planter(kit,next,x,5.37,z+1.13,1.35,flowers);
  round(0xb87853,x-1.2,.27,z+1.10,.23,.46,.22);
}

function roofBadge(kit,label,x,y,z) {
  const {box,round,oval}=kit;
  if(label==='Storybook Library'){
    // An open book set into the pediment, above the regular destination sign.
    box(0x50758a,x,y,z,1.75,1.50,.29);
    for(const side of [-1,1]){
      box(0xeaa659,x+side*.46,y,z+.16,.88,.90,.09,0,0,side*.18);
      box(0xf4ddb3,x+side*.45,y+.06,z+.215,.78,.74,.075,0,0,side*.18);
      for(let row=0;row<3;row++)box(0xb18e76,x+side*.45,y+(row-1)*.14,z+.26,.52,.024,.021,0,0,side*.18);
    }
    return;
  }
  if(label==='Abby’s Toy Theatre'){
    round(0x694f84,x,y,z,.8,.19,.8,Math.PI/2);
    round(0xe2a95a,x,y,z+.13,.66,.12,.66,Math.PI/2);
    for(let i=0;i<5;i++){
      const a=i*Math.PI*2/5,px=x+Math.sin(a)*.41,py=y+Math.cos(a)*.41;
      box(0xf9e5a9,px,py,z+.21,.18,.65,.11,0,0,-a);
    }
    return;
  }
  if(label==='Rainbow Station'){
    round(0x5b657b,x,y,z,.67,.20,.67,Math.PI/2);
    round(0xf2dcc0,x,y,z+.15,.54,.035,.54,Math.PI/2);
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6;
      oval(0x775f64,x+Math.sin(a)*.43,y+Math.cos(a)*.43,z+.187,.026,.026,.018);
    }
    box(0x775f64,x+.08,y+.16,z+.215,.048,.40,.035,0,0,-.48);
    box(0x775f64,x-.13,y+.03,z+.215,.048,.31,.035,0,0,1.27);
  }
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

const shopLooks={
  'Cookie Café': {color:0xe08867,light:0xf8c476,shape:'scallop'},
  'Storybook Library': {color:0x568faf,light:0xf6cc74,shape:'step'},
  'Video Gallery': {color:0x55799f,light:0xeba6bb,shape:'fan'},
  'Abby’s Toy Theatre': {color:0xb971aa,light:0xffca7e,shape:'button'},
  'Starlight Dome': {color:0x7777bf,light:0xe9c684,shape:'fan'},
  'Rainbow Station': {color:0x609aa0,light:0xf7c75e,shape:'gable'},
  'Little Playhouse': {color:0xef987d,light:0xffdb89,shape:'sail'}
};

function shopFront(group,kit,w,z,look,seed) {
  const {box,round,oval}=kit;
  const half=Math.min(w*.31,3.55), depth=look.shape==='fan'?.66:.53;
  const shape=new T.Shape();
  shape.moveTo(-half,0);shape.lineTo(half,0);
  if(look.shape==='step'){
    shape.lineTo(half,.20);shape.lineTo(half*.66,.20);shape.lineTo(half*.66,.47);
    shape.lineTo(half*.32,.47);shape.lineTo(half*.32,.81);shape.lineTo(-half*.32,.81);
    shape.lineTo(-half*.32,.47);shape.lineTo(-half*.66,.47);shape.lineTo(-half*.66,.2);shape.lineTo(-half,.2);
  }else if(look.shape==='gable'){
    shape.lineTo(half,.16);shape.lineTo(0,1.00);shape.lineTo(-half,.16);
  }else if(look.shape==='sail'){
    shape.lineTo(half,.23);shape.bezierCurveTo(half*.55,1.04,-half*.40,.47,-half,1.04);
  }else if(look.shape==='fan'||look.shape==='button'){
    shape.lineTo(half,.20);shape.quadraticCurveTo(0,look.shape==='fan'?1.68:1.05,-half,.20);
  }else{
    shape.lineTo(half,.26);
    for(let i=0;i<5;i++){
      const right=half-2*half*i/5,left=right-2*half/5;
      shape.quadraticCurveTo((left+right)/2,.91,left,.26);
    }
  }
  shape.closePath();
  const crown=new T.ExtrudeGeometry(shape,{depth,bevelSize:.055,bevelThickness:.045,bevelSegments:1});
  mesh(group,crown,look.color,0,3.57,z+.16,1,1,1).userData.privateGeometry=true;
  box(look.light,0,3.58,z+.83,2*half+.16,.112,.14);
  if(look.shape==='fan'||look.shape==='button'){
    for(let i=0;i<=8;i++){
      const x=(i-4)*half/4.5;
      oval(i%2?cream:look.light,x,3.74+(.29*(1-Math.abs(i-4)/4)),z+.86,.085,.085,.045,0,0,0,'light');
    }
  }
  for(const side of [-1,1]){
    const x=side*(half+.05);
    box(look.color,x,1.59,z+.18,.28,3.17,.36);
    box(look.light,x,.32,z+.39,.42,.22,.40);
    round(look.light,x,3.34,z+.41,.17,.21,.17);
    if(w<8)continue;
    const px=side*(half*.67+.86), ww=Math.min(w*.24,2.52),cy=1.95;
    box(0x685e57,px,cy,z+.14,ww+.2,1.28,.28);
    box(0x54767a,px,cy,z+.30,ww,1.10,.06,0,0,0,'glass');
    box(cream,px,cy-.64,z+.33,ww+.25,.11,.41);
    for(let i=0;i<3;i++){
      const sizes=[.13,.17,.12],nx=px+(i-1)*ww*.23;
      oval([look.light,look.color,0xf4d6a0][i],nx,cy-.37,z+.397,sizes[i],.16+i*.018,.058);
    }
  }
  if(seed%3!==1){
    const x=half+.46;
    beam(box,iron,[x,3.15,z+.13],[x,3.23,z+1.08],.071);
    round(look.light,x,2.92,z+.96,.34,.075,.34,Math.PI/2);
    round(look.color,x,2.92,z+1.01,.25,.065,.25,Math.PI/2);
  }
}

function ovalEmblem({oval},x,y,z){
  oval(0x90b3a5,x,y-.055*Math.abs(x),z,.119,.109,.064);
  oval(0xf4da96,x,y+.027-.055*Math.abs(x),z+.045,.050,.049,.025);
}

export function buildStreetHouse(parent,{x,z,width:w,depth:d,color,accent,floors,label,shop=false,angle=0,seed=1,landmark=false,perimeter=false,elevation=null,street=null}) {
  const group=new T.Group();
  group.name=label ? label+' street frontage' : 'Terracotta terrace house';
  const y=elevation??townGrade(x+Math.sin(angle)*d/2,z+Math.cos(angle)*d/2);
  group.position.set(x,y,z);
  group.rotation.y=angle;
  parent.add(group);
  const next=random(seed), kit=details(group), {box}=kit;
  const h=3.12+(floors-1)*2.39, shutter=accent??shutters[seed%shutters.length], front=d/2;
  const palette=color??walls[seed%walls.length];
  const cafe=label==='Cookie Café';
  const look=shop?(shopLooks[label]??street??streets[seed%streets.length]):null;
  if(cafe){
    mesh(group,boxGeometry,0xd7a057,0,2.48,0,w,4.96,d,'stucco');
    mesh(group,boxGeometry,0xcc7458,0,(h+4.96)/2,0,w,h-4.96,d,'stucco');
  }else mesh(group,boxGeometry,palette,0,h/2,0,w,h,d,'stucco');
  let low=y;
  for(const lx of [-w/2,w/2])for(const lz of [-d/2,d/2]){
    low=Math.min(low,townGrade(x+lx*Math.cos(angle)+lz*Math.sin(angle),z-lx*Math.sin(angle)+lz*Math.cos(angle)));
  }
  const skirt=.42+y-low;
  mesh(group,boxGeometry,0xe0ccae,0,.24-skirt/2,0,w+.12,skirt+.18,d+.12,'foundation');
  mesh(group,boxGeometry,stone,0,.34,0,w+.12,.28,d+.12);
  roof(group,kit,next,w,h,d,seed);
  roofBadge(kit,label,0,h-.87,front+.36);
  // Each face has actual trim and depth, so the street remains composed when orbiting.
  for(const [rotation,length,offset] of [[0,w,front],[Math.PI,w,front],[Math.PI/2,d,w/2],[-Math.PI/2,d,w/2]]){
    kit.turn(rotation);
    if(perimeter&&rotation===Math.PI)continue;
    const facade=kit, face=kit.box;
    const isFront=rotation===0;
    const positions=isFront&&w>9?[-length*.26,length*.26]:[0];
    const spacing=length/(positions.length+1);
    for(let row=0;row<floors;row++){
      const cy=row===0?1.79:1.79+row*2.39+.14;
      if(row>0&&row===floors-1&&(landmark||seed%4===0)){
        face(stone,0,cy-1.25,offset+.052,length+.16,.13,.185);
        face(cream,0,cy-1.18,offset+.112,length+.19,.05,.14);
      }
      if(isFront&&row===0&&look)continue;
      if(!isFront&&(row===0||row%2===0&&row!==floors-1))continue;
      for(const [col,wx] of positions.entries()){
        if(isFront&&row===0&&Math.abs(wx)<1.6)continue;
        if(isFront&&Math.abs(wx)<1&&row===floors-1&&['Storybook Library','Abby’s Toy Theatre','Rainbow Station'].includes(label))continue;
        if(cafe&&isFront&&row<2&&Math.abs(wx+w*.31)<1.83)continue;
        const v=seed+row+col;
        if(isFront&&positions.length===2&&row>=2&&v%3===0)continue;
        const ww=Math.min(spacing*.68,isFront?1.46:1.29);
        window(facade,next,wx,cy,offset,ww,isFront?1.40:1.21,shutter,v);
        if(row===1&&isFront&&landmark&&col===positions.length-1)
          balcony(facade,next,wx,cy-.78,offset,Math.min(2.21,spacing*.88));
      }
    }
    for(const side of [-1,1]){
      for(let y=.79,i=0;y<h-.36;y+=.4,i++){
        if(!landmark&&y>1.60&&y<h-.95)continue;
        const qw=i%2?.34:.49;
        face(i%3?stone:0xbba68e,side*(length/2-qw*.47),y,offset+.045,qw,.31,.119);
      }
      if(isFront){
        const px=side*Math.min(length*.27,3.77);
        lantern(facade,px,2.75,offset+.23);
      }
    }
  }
  kit.turn(0);
  doorway(kit,next,w,front,shutter,shop,seed);
  if(look)shopFront(group,kit,w,front,look,seed);
  if(label==='My House'){
    const bezel=new T.TorusGeometry(1.55,.105,9,36,Math.PI);
    mesh(group,bezel,0xf5d59b,0,2.74,front+.29,1,.72,1).userData.privateGeometry=true;
    for(const x of [-1.55,1.55]){
      box(0xe4bf82,x,1.43,front+.22,.25,2.68,.25);
      box(cream,x,.23,front+.31,.36,.26,.37);
    }
    for(const x of [-.95,0,.95])ovalEmblem(kit,x,3.58,front+.32);
  }
  if(cafe)cafeCorner(group,kit,next,w,front,shutter);
  if(label==='My House')nameplate(label,group,0,3.81,front+.47,2.54);
  else if(label)nameplate(label,group,0,shop?3.25:3.28,front+(shop?.53:.26),Math.min(w*(shop?.56:.78),7));
  if(landmark) {
    const corner=w*.39;
    box(0x927862,corner,h*.48,front+.09,.10,h*.88,.095);
    box(stone,corner,h*.60,front+.135,.14,.065,.075);
    box(stone,corner,h*.36,front+.135,.14,.065,.075);
    for(let i=0;i<8;i++)box(0xbf9c77,w/2+.21+i*.27,.12+i*.085,front-.59,.37,.22+i*.17,1.06);
  }
  if(seed%3===1) box(0x725e4c,-w*.42,h*.46,front+.095,.082,h*.84,.10);
  kit.finish();
  return group;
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

function stoneArch(parent,kit,x,z) {
  const {box}=kit;
  const span=6.8, spring=3.2, radius=span/2, depth=1.22;
  for(const side of [-1,1]){
    const px=x+side*(radius+.44);
    for(let i=0;i<9;i++)box(i%3===0?0xc1ac95:stone,px,(i+.5)*spring/9,z,.88,spring/9-.022,depth);
    box(stone,px,-.20,z,1.03,1.04,depth+.13);
    box(cream,px,.15,z,1.03,.23,depth+.13);
    box(cream,px,spring-.043,z,1.03,.16,depth+.17);
  }
  for(let i=0;i<17;i++){
    const start=Math.PI*i/17+.004, end=Math.PI*(i+1)/17-.004;
    const shape=new T.Shape(), outer=radius+(i===8?.58:.49);
    for(let j=0;j<=4;j++){
      const angle=T.MathUtils.lerp(start,end,j/4),px=Math.cos(angle)*radius,py=Math.sin(angle)*radius;
      if(j===0)shape.moveTo(px,py);
      else shape.lineTo(px,py);
    }
    for(let j=4;j>=0;j--){
      const angle=T.MathUtils.lerp(start,end,j/4);
      shape.lineTo(Math.cos(angle)*outer,Math.sin(angle)*outer);
    }
    shape.closePath();
    const stonework=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSize:.024,bevelThickness:.02,bevelSegments:1});
    mesh(parent,stonework,i===8?cream:i%3?stone:0xb4a493,x,spring,z-depth/2,1,1,1).userData.privateGeometry=true;
  }
  const spandrel=new T.Shape();
  const edge=radius+.43, crown=spring+radius+.59;
  spandrel.moveTo(-edge,spring);
  for(let i=0;i<=24;i++){
    const a=Math.PI-i*Math.PI/24;
    spandrel.lineTo(edge*Math.cos(a),spring+edge*Math.sin(a));
  }
  spandrel.lineTo(edge,crown);
  spandrel.lineTo(-edge,crown);
  spandrel.closePath();
  const wall=new T.ExtrudeGeometry(spandrel,{depth:.89,bevelEnabled:false});
  mesh(parent,wall,0xd38c69,x,0,z-.445,1,1,1,'stucco').userData.privateGeometry=true;
  const geo=new T.BoxGeometry(8.9,.35,1.56);
  const cap=mesh(parent,geo,0xa25440,x,spring+radius+.8,z,1,1,1,'roof');
  cap.userData.privateGeometry=true;
  for(let i=-9;i<=9;i++)box(0xaf634a,x+i*.46,spring+radius+1.04,z,.4,.12,1.54);
  lantern(kit,x-3.85,2.64,z+.74);
  lantern(kit,x+3.85,2.64,z+.74);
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
  const root=new T.Group();root.name='Old town streets and squares';parent.add(root);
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
  if(home)pavedSurface(root,'paving',home.x,.088,home.doorZ+2.7,13,4.45);
  const streetside=(x,z,w,d) => {
    const area=[x-w/2-.12,x+w/2+.12,z-d/2-.12,z+d/2+.12];
    if(area[0]<=bounds.left||area[1]>=bounds.right||area[2]<=bounds.top||area[3]>=bounds.bottom)return false;
    if(home&&area[0]<home.x+6.3&&area[1]>home.x-6.3&&area[3]>home.doorZ-.05)return false;
    if(lanes.some(lane=>Math.abs(z-lane)<d/2+5.08))return false;
    if([spine,...loop,-4].some(col=>Math.abs(x-col)<w/2+5.4))return false;
    if(places.some(p=>Math.abs(p.x-x)<(p.width+w)/2+.85
      && area[2]<p.lane+.2&&area[3]>p.z-p.depth/2-.82))return false;
    return !world.blocks.some(([l,r,t,b])=>area[0]<r+.42&&area[1]>l-.42&&area[2]<b+.42&&area[3]>t-.42);
  };
  const civic=new T.Group();civic.name='Community fixtures and wayside shelters';root.add(civic);
  for(const [i,lane] of lanes.entries()){
    const sequence=[['bench','post'],['hose','bin'],['shelter','post'],['bench','bin'],['shelter','hose']];
    const pair=sequence[(lanes.length-1-i)%sequence.length];
    for(const [index,kind] of pair.entries()){
      const {size:[w,d]}=COMMUNITY_PROPS[kind];
      const columns=index===0?[-22,-36,-46,24,40]:[32,44,22,-38,-18];
      for(const x of columns){
        const z=lane+6.7;
        if(!streetside(x,z,w,d))continue;
        makeCommunityProp(civic,kind,x,z,Math.PI);
        pavedSurface(root,'terrace',x,.10,z,w+1.20,d+1.08);
        world.blocks.push([x-w/2-.08,x+w/2+.08,z-d/2-.08,z+d/2+.08]);
        break;
      }
    }
  }
  for(const [i,lane] of lanes.entries()){
    for(const [j,x] of (i%2?[-43,-18,33]:[-32,17,44]).entries()){
      const z=lane+8.05+(j%3)*.35,w=7.6+(j%3)*.5,d=5.46;
      if(!streetside(x,z,w,d))continue;
      world.blocks.push([x-w/2-.13,x+w/2+.13,z-d/2-.13,z+d/2+.16]);
      pavedSurface(root,'terrace',x,.105,z-1.04,w+1.25,d+2.5);
      buildStreetHouse(root,{x,z,width:w,depth:d,floors:[2,1,3,2,4,2,1][(i+j)%7],color:walls[(i+j+2)%walls.length],
        angle:Math.PI,seed:i*31+j*7+11,shop:j%3===1,landmark:(i+j)%5===0,street:streets[(lanes.length-1-i)%streets.length]});
    }
  }
  for(const [i,z] of mids.entries()){
    for(const x of [-18,27]){
      if(!streetside(x,z,4.2,2.2))continue;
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
    if(p.id==='house'||p.id==='cafe'||p.id==='library'||p.id==='comparison'){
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
  stoneArch(archRoot,masonry,0,0);
  masonry.finish();
  world.blocks.push([gateX-4.34,gateX-3.4,gateway-.62,gateway+.62],[gateX+3.4,gateX+4.34,gateway-.62,gateway+.62]);
  nameplate('Sesame Street Town',archRoot,0,6.92,.82,5.08);
  // The outer terraces are outside the playable footprint and close the side vistas.
  for(const side of [-1,1]){
    for(let z=bounds.top+10+(side>0?8:0),i=0;z<bounds.bottom;z+=24.8,i++){
      buildStreetHouse(root,{x:side*(widths/2+6.2),z,width:11.5,depth:8.8,
        floors:[2,3,1,4,2,3][(i+side+6)%6],angle:-side*Math.PI/2,seed:i*3+4+side,shop:i%3===0,perimeter:true});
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
      const floors=index===3&&side===1?3:[2,3,1,2][(index+(side+1))%4];
      buildStreetHouse(root,{x,z,width:w,depth:d,floors,angle:side>0?Math.PI:0,
        seed:28+index*11+(side+1)*9,shop:index%3===1,landmark:index===3,perimeter:true});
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
