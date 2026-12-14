import {SchoolTHREE as T,schoolBox,schoolMaterial} from './core.js?v=104';
import {detailTexture} from '../graphics.js?v=104';

const linen=0xf9e9cb, brass=0xd4ac72;
const themes={
  ball:{colors:[0x62a0ab,0xd47e55,0xe6b759],motif:'blocks',grain:'wood'},
  letters:{colors:[0x73976b,0xc47758,0xe5bd70],motif:'petals',grain:'paint'},
  phonics:{colors:[0x608e84,0xc2835c,0xc6a47b],motif:'stones',grain:'wood'},
  body:{colors:[0x8c75ab,0xd48f90,0xe7bf6a],motif:'keys',grain:'wood'},
  cat:{colors:[0x9b7393,0x668e7d,0xd6a071],motif:'weave',grain:'cloth'},
  wants:{colors:[0x76a8a4,0xe29a76,0xe7bb6b],motif:'tile',grain:'wood'},
  comparison:{colors:[0x996398,0x715383,0xe3b65f],motif:'stars',grain:'cloth'},
  'mac-c9e229cf29d0c0d0':{colors:[0xb47b4f,0x789068,0xd6a461],motif:'garden',grain:'wood'},
  'mac-02e90911c657d5ac':{colors:[0x629fab,0xd68577,0xe7b96a],motif:'pencils',grain:'cloth'},
  'mac-e5ffd6e65424dd64':{colors:[0x588ca7,0xb77d66,0xd9b65d],motif:'tracks',grain:'paint'},
  'mac-4b9930fabacb03a0':{colors:[0x9373a2,0x76a0ad,0xddad69],motif:'frames',grain:'wood'},
  'mac-a0bba63812466406':{colors:[0x71a6bb,0x9a8abb,0xdcb967],motif:'rain',grain:'paint'},
  'mac-ad1d65c2e45a5329':{colors:[0x9984b8,0xd58977,0xe0b469],motif:'kites',grain:'wood'}
};
const extraTheme={colors:[0x81aba0,0xc28c77,0xe1b16c],motif:'frames',grain:'wood'};
const mats=new Map(), treated=new WeakMap();
const circle=new T.CircleGeometry(1,22);
const strip=new T.BoxGeometry(1,1,1);
const sphere=new T.SphereGeometry(1,13,9);
const contactGeo=new T.PlaneGeometry(2,2).rotateX(-Math.PI/2);
const noRay=()=>{};
let shadowMap;

function material(color){
  if(!mats.has(color))mats.set(color,schoolMaterial(color,{roughness:.78}));
  return mats.get(color);
}
function detail(group,color,x,y,z,w,h,d,geometry=strip,shadow=true){
  const m=new T.Mesh(geometry,material(color));
  m.position.set(x,y,z);m.scale.set(w,h,d);
  m.castShadow=shadow;m.receiveShadow=true;
  m.raycast=noRay;
  m.userData.sceneryOnly=true;
  group.add(m);
  return m;
}

function contactMaterial(){
  if(shadowMap)return shadowMap;
  const n=48,pixels=new Uint8Array(n*n*4);
  for(let row=0;row<n;row++)for(let col=0;col<n;col++){
    const i=(row*n+col)*4;
    const x=(col+.5-n/2)/(n/2),z=(row+.5-n/2)/(n/2);
    const r=Math.max(0,1-Math.hypot(x,z));
    pixels[i]=53;pixels[i+1]=37;pixels[i+2]=31;pixels[i+3]=Math.round(r*r*175);
  }
  const tex=new T.DataTexture(pixels,n,n);
  tex.colorSpace=T.SRGBColorSpace;tex.magFilter=T.LinearFilter;tex.needsUpdate=true;
  shadowMap=new T.MeshBasicMaterial({map:tex,transparent:true,opacity:.58,depthWrite:false,
    polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  return shadowMap;
}

function contact(root,x,z,y,width,depth){
  const m=new T.Mesh(contactGeo,contactMaterial());
  m.position.set(x,y,z);m.scale.set(width,1,depth);
  m.raycast=noRay;
  m.userData.sceneryOnly=true;
  root.add(m);
}

function grain(root,kind){
  const visit=o=>{
    if(o.userData.spec||o.userData.arms||o.userData.neighbour!==undefined)return;
    const m=o.material;
    if(o.isMesh&&m?.isMeshStandardMaterial&&!m.transparent&&!m.map&&!m.bumpMap&&!m.normalMap
      &&!m.vertexColors&&m.emissiveIntensity<=1&&m.emissive.getHex()===0){
      if(!treated.has(m))treated.set(m,new Map());
      const cached=treated.get(m);
      if(!cached.has(kind)){
        const next=m.clone();
        next.bumpMap=detailTexture(kind);
        next.bumpScale=kind==='cloth'?.024:kind==='wood'?.023:.014;
        cached.set(kind,next);
      }
      o.material=cached.get(kind);
      o.receiveShadow=true;
    }
    for(const child of o.children)visit(child);
  };
  visit(root);
}

function flat(root,color,x,y,z,w,d,angle=0){
  const disc=detail(root,color,x,y,z,w,d,1,circle,false);
  disc.rotation.set(-Math.PI/2,0,angle);
}
function slab(root,color,x,y,z,w,d,angle=0){
  detail(root,color,x,y,z,w,.009,d,strip,false).rotation.y=angle;
}

function motif(root,style,x,z,y,index){
  const [base,accent,gold]=style.colors;
  const first=index%2?accent:base;
  switch(style.motif){
    case 'blocks':
      for(let i=0;i<3;i++)slab(root,[first,gold,accent][i],x+(i-1)*.26,y,z+i%2*.17,.18,.18,Math.PI/4);
      break;
    case 'petals':
      for(let i=0;i<5;i++){
        const a=i*Math.PI*2/5;
        flat(root,i%2?first:gold,x+Math.cos(a)*.15,y,z+Math.sin(a)*.15,.066,.123,a);
      }
      flat(root,gold,x,y+.002,z,.069,.069);
      break;
    case 'stones':
      for(let i=0;i<4;i++)flat(root,i%2?first:gold,x+(i-1.5)*.19,y,z+(i%2)*.12,.083,.058,i*.39);
      break;
    case 'keys':
      for(let i=0;i<4;i++)slab(root,i%2?first:gold,x+(i-1.5)*.19,y,z,.106,.42-i*.042);
      break;
    case 'weave':
      for(let i=0;i<3;i++)slab(root,i%2?first:gold,x+(i-1)*.16,y,z,.078,.43,Math.PI/4);
      break;
    case 'tile':
      for(let row=0;row<2;row++)for(let col=0;col<3;col++)
        slab(root,(row+col)%2?accent:base,x+(col-1)*.18,y,z+(row-.5)*.18,.151,.151,Math.PI/4);
      break;
    case 'stars':
      for(let i=0;i<5;i++)slab(root,i%2?first:gold,x,y,z,.093,.49,Math.PI*i/5);
      flat(root,linen,x,y+.007,z,.055,.055);
      break;
    case 'garden':
      for(let i=0;i<3;i++){
        flat(root,gold,x+(i-1)*.24,y,z,.09,.12,.23);
        flat(root,base,x+(i-1)*.24+.039,y,z-.12,.08,.053,.58);
      }
      break;
    case 'pencils':
      for(let i=0;i<3;i++){
        slab(root,[base,gold,accent][i],x+(i-1)*.16,y,z,.08,.43-i*.07,-.22);
        flat(root,linen,x+(i-1)*.16+.04,y+.005,z+.198-i*.031,.035,.040);
      }
      break;
    case 'tracks':
      for(const side of [-1,1])slab(root,base,x+side*.17,y,z,.072,.60);
      for(let i=0;i<4;i++)slab(root,i%2?gold:accent,x,y-.002,z+(i-1.5)*.145,.46,.048);
      break;
    case 'rain':
      for(let i=0;i<3;i++)flat(root,i%2?base:accent,x+(i-1)*.20,y,z+(i%2)*.12,.06,.128,.28);
      break;
    case 'kites':
      slab(root,accent,x,y,z,.26,.32,Math.PI/4);
      slab(root,gold,x,y+.004,z,.041,.33,Math.PI/4);
      slab(root,base,x+.015,y,z+.245,.043,.15,-.25);
      break;
    case 'frames':
      for(const side of [-1,1]){
        slab(root,base,x+side*.22,y,z,.056,.39);
        slab(root,gold,x,y,z+side*.18,.42,.056);
      }
      break;
  }
}

const fittings={
  ball:['Workshop tray and paint samples',(g,p)=>{
    detail(g,p[0],0,.055,0,.81,.11,.46);
    for(let i=0;i<3;i++)detail(g,[p[1],p[2],linen][i],(i-1)*.208,.134,0,.149,.106,.183);
    detail(g,brass,.083,.15,.123,.36,.038,.045).rotation.y=-.23;
  }],
  letters:['Ribbed garden edging',(g,p)=>{
    for(let i=0;i<5;i++){
      const stone=detail(g,i%2?p[0]:linen,(i-2)*.14,.047,i%2*.036,.145,.076,.113,sphere);
      stone.rotation.y=i*.4;
    }
  }],
  phonics:['Woodland field notes and brass fittings',(g,p)=>{
    detail(g,p[0],0,.041,0,.59,.082,.42);
    detail(g,linen,0,.094,0,.53,.031,.36);
    for(let i=0;i<3;i++)detail(g,p[1],.018,.116,i*.071-.073,.31,.009,.018);
    detail(g,brass,-.174,.132,-.087,.13,.047,.11,sphere);
  }],
  body:['Bandstand cable cover and jack panel',(g,p)=>{
    detail(g,p[0],0,.071,0,.74,.142,.38);
    detail(g,linen,0,.148,.046,.53,.032,.18);
    for(let i=0;i<4;i++)detail(g,i%2?p[1]:p[2],(i-1.5)*.11,.172,.07,.078,.050,.073,sphere);
    detail(g,p[0],.25,.04,-.16,.093,.076,.39);
  }],
  cat:['Stitched cushion edge and welt',(g,p)=>{
    detail(g,p[0],0,.085,0,.71,.17,.48,schoolBox(1,1,1));
    detail(g,p[1],0,.151,0,.64,.06,.403,schoolBox(1,1,1));
    for(let i=0;i<6;i++)detail(g,linen,(i-2.5)*.081,.162,.178,.044,.017,.024);
  }],
  wants:['Woven placemat and folded linen',(g,p)=>{
    detail(g,p[0],0,.018,0,.84,.036,.51);
    for(let i=0;i<5;i++)detail(g,linen,(i-2)*.12,.042,.016,.045,.009,.413);
    detail(g,p[1],.182,.087,-.048,.275,.101,.21,schoolBox(1,1,1)).rotation.y=-.18;
  }],
  comparison:['Recessed stage-edge footlights',(g,p)=>{
    detail(g,p[1],0,.065,0,.89,.13,.21);
    for(let i=0;i<5;i++){
      detail(g,p[0],(i-2)*.16,.119,0,.113,.070,.139);
      detail(g,linen,(i-2)*.16,.149,0,.071,.036,.081,sphere);
    }
  }],
  'mac-c9e229cf29d0c0d0':['Woven basket ties and garden twine',(g,p)=>{
    detail(g,p[0],0,.08,0,.69,.16,.34);
    for(let i=0;i<6;i++)detail(g,p[2],(i-2.5)*.096,.161,0,.065,.028,.35).rotation.y=.15;
    for(let i=0;i<3;i++)detail(g,linen,-.12+i*.04,.191,0,.19,.085,.19,sphere);
  }],
  'mac-02e90911c657d5ac':['Pencil-case corner stitching and zipper pull',(g,p)=>{
    detail(g,p[0],0,.021,0,.48,.042,.23);
    for(let i=0;i<5;i++)detail(g,linen,(i-2)*.076,.046,0,.044,.018,.036);
    detail(g,brass,.217,.053,.045,.13,.044,.084,schoolBox(1,1,1));
  }],
  'mac-e5ffd6e65424dd64':['Exhibit base hardware and ventilation grille',(g,p)=>{
    detail(g,p[0],0,.074,0,.82,.148,.28);
    detail(g,p[1],0,.144,0,.66,.041,.211);
    for(let i=0;i<6;i++)detail(g,linen,(i-2.5)*.079,.17,0,.032,.012,.129);
    for(const side of [-1,1])detail(g,brass,side*.356,.145,0,.046,.027,.049,sphere);
  }],
  'mac-4b9930fabacb03a0':['Photo-mount corner pieces and backing board',(g,p)=>{
    detail(g,p[0],0,.028,0,.73,.056,.53);
    detail(g,linen,0,.073,0,.57,.047,.36);
    for(const side of [-1,1])for(const end of [-1,1]){
      detail(g,p[1],side*.246,.112,end*.135,.107,.04,.097).rotation.y=Math.PI/4;
    }
  }],
  'mac-a0bba63812466406':['Rubber edging and drainage insets',(g,p)=>{
    detail(g,p[0],0,.055,0,.80,.11,.37);
    for(let i=0;i<5;i++)detail(g,linen,(i-2)*.135,.121,0,.057,.024,.237);
    detail(g,p[1],0,.048,.215,.78,.083,.055);
  }],
  'mac-ad1d65c2e45a5329':['Canvas pouch, tie and stitched edge',(g,p)=>{
    detail(g,p[1],0,.084,0,.64,.168,.427,schoolBox(1,1,1));
    detail(g,p[0],0,.145,0,.548,.069,.343,schoolBox(1,1,1));
    detail(g,linen,0,.186,-.014,.429,.026,.057);
    detail(g,p[2],.196,.191,.076,.104,.051,.089,sphere);
  }]
};

function addFitting(parent,id,x,y,z,yaw=0){
  const pair=fittings[id];
  if(!pair)return;
  const [name,build]=pair;
  const g=new T.Group();
  g.name=name;g.position.set(x,y,z);g.rotation.y=yaw;
  build(g,(themes[id]??extraTheme).colors);
  parent.add(g);
}

export function finishSafariPlayObjects(parent){
  const detailsRoot=new T.Group();
  detailsRoot.name='Woodland work surfaces and fittings';
  parent.add(detailsRoot);
  for(const side of [-1,1]){
    const x=side*4.55,z=-1.98;
    detail(detailsRoot,0xa77b59,x,.35,z,.68,.64,.56,schoolBox(1,1,1));
    detail(detailsRoot,0xe5ca9d,x,.711,z,.79,.092,.62,schoolBox(1,1,1));
    addFitting(detailsRoot,'phonics',x,.765,z,side*.14);
  }
  detailsRoot.traverse(node=>{node.userData.ambientStorySet=true;});
}

function floorTop(mesh){return new T.Box3().setFromObject(mesh).max.y;}

export function finishLearningObjects(venue,campus){
  const theme=themes[campus.id]??extraTheme;
  const y=floorTop(venue.floor)+.027;
  const art=new T.Group();
  art.name=theme.motif+' details at the learning objects';
  campus.root.add(art);
  const drawn=new Set();
  if(campus.isCircle&&venue.cases?.length){
    for(const [i,pc] of venue.cases.entries()){
      const origin=pc.g.getWorldPosition(new T.Vector3());
      grain(pc.g,'cloth');
      motif(art,theme,origin.x,origin.z+.55,origin.y+.17,i);
      addFitting(art,campus.id,origin.x+.82,origin.y+.13,origin.z+.41);
    }
    return;
  }
  if(campus.id==='letters'){
    const cards=[...campus.stations.map(s=>s.g.pairCard),...(campus.distractors??[])];
    for(const card of cards){
      if(!card)continue;
      const pos=card.getWorldPosition(new T.Vector3());
      // Target and distractor cards use the same frame finish and floor treatment.
      grain(card,'wood');
      contact(art,pos.x,pos.z,y-.012,1.47,.65);
    }
    for(const [i,station] of campus.stations.entries()){
      const pos=station.model.getWorldPosition(new T.Vector3());
      grain(station.prop,theme.grain);
      contact(art,pos.x,pos.z,y-.012,.99,.75);
      motif(art,theme,pos.x-.76,pos.z+.48,y,i);
      addFitting(art,campus.id,pos.x+.43,y,pos.z-.36);
    }
    return;
  }
  for(const station of campus.stations){
    if(campus.id!=='body')grain(station.prop,theme.grain);
    const {x,z}=station.g.position;
    const tile=Math.round(x*2)+':'+Math.round(z*2);
    if(drawn.has(tile))continue;
    drawn.add(tile);
    const platformY=campus.id==='comparison'&&venue.stage?floorTop(venue.stage)+.021:y;
    contact(art,x,z,platformY-.011,campus.id==='comparison'?2.8:1.65,1.28);
    if(campus.id==='comparison'){
      for(const side of [-1,1])addFitting(art,campus.id,side*6.28,platformY,-7.31);
      continue;
    }
    // Position the fittings on the far shoulder of the object, clear of the
    // child's approach. These meshes share the existing non-pickable art layer.
    const facing=station.point.clone().sub(station.g.position).setY(0);
    if(facing.lengthSq()<.1)facing.set(0,0,1);
    facing.normalize();
    const yaw=Math.atan2(facing.x,facing.z),wide=1.52;
    const sign=station.index%2?-1:1;
    addFitting(art,campus.id,x+facing.z*wide*sign-facing.x*.48,platformY,
      z-facing.x*wide*sign-facing.z*.48,yaw);
    for(const side of [-1,1]){
      const inset=campus.id==='comparison'?3.0:1.76;
      motif(art,theme,x+side*inset,z+.64,platformY,station.index);
    }
  }
}

export function fridgeDetails(root,door){
  const g=new T.Group();g.name='Fridge shell depth and enamel';root.add(g);
  for(const x of [-1.10,1.10]){
    detail(g,0x649598,x,1.84,.535,.068,3.44,.067);
    detail(g,0xcbd4b7,x,.075,.34,.20,.14,.22);
  }
  for(const y of [1.02,1.97])
    detail(g,0xb3cfbf,0,y,.554,2.16,.047,.056);
  const visibleDoor=new T.Group(); visibleDoor.name='Inlaid door detail and magnets';door.add(visibleDoor);
  for(const x of [.24,2.27])detail(visibleDoor,0xf0e7ca,x,1.75,.079,.036,3.08,.018);
  detail(visibleDoor,0xf0e7ca,1.27,2.82,.084,1.89,.077,.02);
  for(const [i,x] of [1.03,1.37,1.63].entries()){
    const m=detail(visibleDoor,[0xec9a70,0x8ab9c3,0xe5bb71][i],x,2.44+i%2*.11,.089,.119,.126,.031,sphere);
    m.rotation.z=(i-1)*.2;
  }
  contact(g,0,.02,.018,1.48,.75);
}

export function sinkDetails(root){
  const g=new T.Group();g.name='Ceramic wash counter and fixture trim';root.add(g);
  for(const side of [-1,1]){
    const x=side*.64;
    detail(g,0x6c999b,x,1.25,.696,1.13,1.41,.060);
    detail(g,0xb9d5cb,x,1.25,.729,.97,1.21,.037);
    detail(g,brass,x*.60,1.38,.760,.15,.054,.044);
  }
  detail(g,0x99c0b5,0,2.35,.753,2.54,.065,.065);
  detail(g,0xf1d4a9,.91,2.46,.18,.44,.065,.28);
  detail(g,0xd99782,.91,2.51,.18,.28,.062,.18,sphere);
  contact(g,0,.03,.017,1.54,.90);
}

export function homeObjectDetails(root,key){
  const g=new T.Group();g.name='Details around the home activity objects';root.add(g);
  const settings={
    hall:[[-12.66,.15,1.60,.96], [7.9,3.95,2.35,1.95]],
    wash:[[-15.2,-7.9,2.76,1.44],[-6.4,-1.3,1.06,1.35]],
    reading:[[-6.35,-7.76,1.72,1.20],[0.2,-11.55,2.46,1.21]],
    bedroom:[[15.45,-10.56,2.08,2.45],[18.29,-11.99,1.00,.98]],
    storage:[[10.08,1.65,2.17,1.37],[23.93,10.28,1.19,4.63]]
  };
  for(const [x,z,w,d] of settings[key])contact(g,x,z,.022,w,d);
  if(key==='reading'){
    for(const [i,x] of [-.8,-.4,0,.4,.8].entries())
      detail(g,i%2?linen:0xc9896f,x,.031,-9.96,.11,.013,.24).rotation.y=.55;
  }
  if(key==='bedroom'){
    for(const x of [14.01,16.89])for(const z of [-8.70,-12.12]){
      const leg=detail(g,0x8094bb,x,.15,z,.186,.25,.186);
      leg.geometry=schoolBox(1,1,1);
    }
    for(let i=0;i<12;i++)
      detail(g,linen,13.94+i*.274,.978,-8.63,.08,.013,.04,strip,false);
  }
  if(key==='storage'){
    for(const [i,x] of [9.13,9.78,10.41].entries()){
      detail(g,linen,x,2.06,2.58,.33,.14,.034);
      detail(g,[0xc57168,0x5e9aa5,0xb28855][i],x,2.06,2.602,.11,.052,.018);
    }
  }
  return g;
}
