import {SchoolTHREE as T, schoolMaterial as material, schoolRod} from './core.js?v=104';
import {parkKit} from './park-kit.js?v=104';
import {episodeGround} from './episode-ground.js?v=104';
import {episodePlan} from './episode-plan.js?v=104';
import {stageBeat} from './stage-motion.js?v=104';
import {WEATHER, WEATHER_HOSTS, WEATHER_PICTURES} from '../weather.js?v=145';

const C = {wood:0xc38e5e, cream:0xffe9ba, blue:0x6fa7b6, gold:0xffcc52, red:0xe66b60, water:0x75bdcd};
const bands = [0xe66f70, 0xf7aa59, 0xf5d76d, 0x8bcf9b, 0x7cc4de, 0xa695ce];
const point = (x,y,z) => new T.Vector3(x,y,z);
const clamp = T.MathUtils.clamp;

function group(parent, x=0, y=0, z=0) {
  const g = new T.Group();
  g.position.set(x,y,z);
  parent.add(g);
  return g;
}

function disk(parent, color, radius, x, y, z, depth=.1) {
  const mesh = new T.Mesh(new T.CylinderGeometry(radius,radius,depth,36),material(color));
  mesh.position.set(x,y,z);
  parent.add(mesh);
  return mesh;
}

function rainbow(parent, radius, y, z) {
  const g = group(parent,0,y,z);
  bands.forEach((color,i)=>{
    const arc = new T.Mesh(new T.TorusGeometry(radius-i*radius*.09,radius*.048,10,40,Math.PI),material(color));
    g.add(arc);
  });
  return g;
}

function cloud(parent, x, y, z, size=1) {
  const g = group(parent,x,y,z), k = parkKit(g);
  [[-.76,-.02,.6],[0,.29,.94],[.75,.04,.65],[.12,-.22,.78]].forEach(([dx,dy,r])=>{
    const puff=k.orb(r,dx,dy,0,0xd0e0ec);
    puff.scale.z=.52;
  });
  g.scale.setScalar(size);
  return g;
}

function sun(parent, x, y, z, size=1) {
  const g=group(parent,x,y,z), k=parkKit(g);
  const centre=disk(g,C.gold,.78,0,0,.08,.26);
  centre.rotation.x=Math.PI/2;
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6;
    const ray=k.box(.17,.42,.13,Math.sin(a)*1.04,Math.cos(a)*1.04,0,0xffbd49);
    ray.rotation.z=-a;
  }
  for(const x of [-.25,.25])k.orb(.065,x,.11,.23,0x46363a);
  const smile=new T.Mesh(new T.TorusGeometry(.18,.032,8,20,Math.PI),material(0xa45e3a));
  smile.rotation.z=Math.PI;
  smile.position.set(0,-.05,.23);
  g.add(smile);
  g.scale.setScalar(size);
  return g;
}

function shower(parent, count=18) {
  const g=group(parent), k=parkKit(g);
  const drops=Array.from({length:count},(_,i)=>{
    const drop=k.orb(.071,0,0,0,0x619dc7);
    drop.scale.set(.7,2,.7);
    drop.castShadow=false;
    return drop;
  });
  return {g,drops};
}

function rainAt(rain,u,spread=2.2,height=2.3) {
  rain.drops.forEach((drop,i)=>{
    const cycle=(i*.381966+u*3)%1;
    drop.position.set(((i*13)%19/18-.5)*spread+cycle*.22,height*(1-cycle),((i*7)%11/10-.5)*.7);
  });
}

function duck(parent, raincoat=true) {
  const node=group(parent), body=group(node), k=parkKit(body);
  node.name='Pip the weather duck';
  const chest=k.orb(.6,0,.72,0,raincoat?0xf0bc3f:0xffd266);
  chest.scale.set(1,1.06,.88);
  k.orb(.46,0,1.37,.23,0xffd47c);
  const bill=k.orb(.25,0,1.26,.66,0xee9845);
  bill.scale.set(1,.48,.74);
  for(const x of [-.16,.16]){
    k.orb(.052,x,1.49,.617,0x383443);
    k.orb(.018,x-.01,1.509,.658,0xffffff);
    const boot=k.orb(.26,x*1.8,.16,.23,raincoat?0x719fbc:0xf3a653);
    boot.scale.set(1,.57,1.36);
  }
  const wings=[-1,1].map(side=>{
    const arm=group(body,side*.52,.94,.03);
    const wing=k.orb(.18,side*.06,-.19,.04,raincoat?0xffca4c:0xffdf88,arm);
    wing.scale.set(.8,1.68,1.08);
    return arm;
  });
  if(raincoat){
    const hood=k.orb(.41,0,1.54,-.03,0xf9c74b);
    hood.scale.set(1.16,1.04,.87);
    k.box(.71,.13,.36,0,1.73,.29,0xf7ba3f);
    for(const y of [.61,.84])k.orb(.046,0,y,.53,0xe77e59);
  }
  node.userData.actor=true;
  node.userData.arms=wings;
  node.weatherBody=body;
  return node;
}

function umbrella(parent) {
  const g=group(parent), k=parkKit(g);
  const shaft=material(0x557988);
  schoolRod(point(0,.04,0),point(0,2.14,0),.05,shaft,g);
  const handle=new T.Mesh(new T.TorusGeometry(.13,.042,8,16,Math.PI),material(C.gold));
  handle.rotation.z=Math.PI;
  handle.position.set(.12,.06,0);
  g.add(handle);
  const canopy=group(g,0,1.83,0);
  for(let i=0;i<8;i++){
    const panel=new T.Mesh(new T.SphereGeometry(1.02,8,9,i*Math.PI/4,Math.PI/4,0,Math.PI/2),
      material(i%2?0xf08872:C.red,{side:T.DoubleSide}));
    panel.scale.y=.46;
    panel.castShadow=true;
    canopy.add(panel);
  }
  k.orb(.07,0,.53,0,C.gold,canopy);
  return {g,canopy};
}

function benchGear(parent, k) {
  for(const x of [-.55,.15]){
    k.box(.38,.59,.44,x,1.38,.02,0x679cbb,parent);
    k.box(.38,.21,.68,x,1.18,.15,0x679cbb,parent);
    k.box(.41,.09,.71,x,1.08,.14,0xffcf77,parent);
    k.box(.43,.11,.49,x,1.68,0,0x98c9da,parent);
  }
  const coat=group(parent,-1.8,2.05,-.55);
  k.box(.78,.94,.28,0,0,0,C.gold,coat);
  for(const side of [-1,1])k.box(.24,.84,.3,side*.46,0,0,C.gold,coat).rotation.z=side*.29;
  for(const y of [-.22,.02,.24])k.orb(.05,0,y,.17,C.red,coat);
  k.orb(.28,0,.55,-.02,0xf6b845,coat).scale.set(1.29,1,.8);
  return {coat};
}

export function weatherGuide(parent) {
  const rig=duck(parent,false);
  parent.name='Pip';
  rig.rotation.y=-.18;
  return parent;
}

export function weatherProp(data, kit) {
  const root=new T.Group(), k=parkKit(root);
  root.name=data.name;
  const fx=root.weatherFX={effect:data.effect};
  if(data.effect==='weather-window'){
    k.box(5.5,.36,2.2,0,.17,0,0xe3c399);
    k.box(5.6,3.65,.25,0,2.05,-.55,C.cream);
    k.box(4.14,2.56,.14,0,2.18,-.35,0x9ec7df);
    k.box(4.64,.22,.48,0,.95,-.12,C.wood);
    fx.cloud=cloud(root,0,2.91,.02,.79);
    fx.rain=shower(root);
    fx.rain.g.position.set(0,1.04,.04);
    const shutter=fx.shutter=group(root,-2.08,2.2,.15);
    k.box(4.13,2.5,.16,2.065,0,0,C.blue,shutter);
    for(let i=0;i<6;i++)k.box(3.99,.045,.055,2.065,-.95+i*.37,.105,0x92c3c8,shutter);
    k.box(.1,.47,.17,3.86,0,.13,C.gold,shutter);
    kit.labelBoard('Look outside',0,4.19,-.36,3.1,root);
    fx.targets=[shutter];
  }else if(data.effect==='weather-gear'){
    k.box(3.81,.21,1.68,-.7,1.0,-.1,0xe9bd84);
    for(const x of [-2.4,.95])for(const z of [-.72,.52])k.box(.19,1,.18,x,.51,z,C.wood);
    k.box(4.4,.19,.15,-.6,2.75,-.78,C.wood);
    for(const x of [-2.65,1.44])k.box(.18,2.8,.18,x,1.4,-.78,C.wood);
    benchGear(root,k);
    const pip=fx.duck=duck(root);
    pip.position.set(1.83,0,.07);
    pip.rotation.y=-.43;
    fx.umbrella=umbrella(root);
    fx.umbrella.g.position.set(.75,.22,.62);
    kit.labelBoard('Rain gear',-.7,3.13,-.81,2.7,root);
    fx.targets=[fx.umbrella.g];
  }else if(data.effect==='weather-splash'){
    const slate=disk(root,0xc0b39d,2.85,0,.012,0,.10);
    slate.scale.z=.69;
    fx.puddle=disk(root,C.water,2.68,0,.06,0,.025);
    fx.puddle.scale.z=.66;
    fx.duck=duck(root);
    fx.duck.position.set(-1.53,0,-.7);
    fx.ripples=Array.from({length:4},()=>new T.Mesh(
      new T.TorusGeometry(1,.025,8,36),material(0xc0e8e6,{transparent:true})));
    fx.ripples.forEach(r=>{r.rotation.x=-Math.PI/2;r.position.y=.092;root.add(r);});
    fx.splashes=Array.from({length:13},()=>k.orb(.087,0,0,0,0x9edced));
    fx.targets=[fx.puddle];
  }else{
    const stream=disk(root,0x86c5d0,3.22,0,.023,-2.51,.025);
    stream.scale.z=.50;
    k.box(5.8,.14,2.5,0,.06,-2.4,0xe0b779);
    for(let i=0;i<18;i++)k.box(.035,.017,2.46,-2.71+i*.32,.139,-2.4,0xcda477);
    fx.skySun=sun(root,-2.05,2.06,-2.50,.78);
    fx.skySun.visible=false;
    for(const x of [-2.64,2.64]){
      k.box(.17,.96,.17,x,.57,-3.43,C.wood);
      k.box(.17,.96,.17,x,.57,-1.42,C.wood);
      k.box(.15,.12,2.17,x,1.02,-2.42,C.wood);
    }
    fx.arc=rainbow(root,2.62,1.43,-2.55);
    fx.cloud=cloud(root,0,2.72,-2.18,1.12);
    k.box(.27,1.36,.31,0,.68,.2,0x6e9caa);
    fx.sun=sun(root,0,1.57,.29,.66);
    fx.targets=[fx.sun];
    kit.labelBoard('Rainbow bridge',0,4.56,-2.61,3.5,root);
  }
  poseWeather(root,0);
  return root;
}

export function poseWeather(root,u,{result=false,reduced=false}={}) {
  const fx=root.weatherFX;
  const settle=clamp(u*2,0,1);
  const progress=reduced?(u>0?1:0):settle*settle*(3-2*settle);
  const bounce=reduced?0:stageBeat('return',u);
  switch(fx.effect){
    case 'weather-window':
      fx.shutter.rotation.y=-2.58*(result?1:progress);
      rainAt(fx.rain,reduced?0:u);
      break;
    case 'weather-gear': {
      const p=result?1:progress;
      fx.umbrella.canopy.scale.set(.20+.80*p,1+.15*(1-p),.20+.80*p);
      fx.umbrella.g.position.set(.75+.88*p,.22+.72*p,.62-.32*p);
      fx.duck.userData.arms[0].rotation.z=-.85*p;
      fx.duck.weatherBody.rotation.z=.1*bounce;
      break;
    }
    case 'weather-splash': {
      const hop=u>0&&!reduced?Math.abs(Math.sin(u*Math.PI*3)):0;
      fx.duck.position.set(-1.53+progress*1.53,hop*.49,-.7+progress*.7);
      fx.duck.userData.arms.forEach((wing,i)=>{wing.rotation.z=(i?1:-1)*(.12+hop*.81);});
      fx.ripples.forEach((r,i)=>{
        const v=reduced?.24+i*.14:(u*2+i*.23)%1;
        r.visible=u>0;
        r.scale.set(.21+v*2.36,.15+v*1.56,1);
        r.material.opacity=(1-v)*.78;
      });
      fx.splashes.forEach((m,i)=>{
        const a=i*Math.PI*2/fx.splashes.length;
        m.visible=u>0&&!reduced&&hop>.12;
        m.position.set(Math.cos(a)*hop*1.30,.14+hop*(.35+(i%4)*.16),Math.sin(a)*hop*.87);
      });
      break;
    }
    case 'weather-rainbow': {
      const p=result?1:progress;
      fx.cloud.position.x=p*3.3;
      fx.skySun.visible=p>.04;
      fx.skySun.position.y=2.06+p*2.32;
      fx.arc.visible=p>.02;
      fx.arc.scale.setScalar(Math.max(.01,p));
      fx.sun.rotation.z=-p*Math.PI/2;
      break;
    }
  }
}

function picture(root, kit, type, x, z) {
  const g=group(root,x,0,z), k=parkKit(g);
  const spec=WEATHER_PICTURES[type];
  g.name=spec.name+' relief picture';
  k.box(4.3,.27,1.5,0,.37,0,C.wood);
  k.box(4.18,3.34,.22,0,2.01,-.25,C.cream);
  k.box(3.8,2.86,.13,0,2.02,-.08,type==='rainy'?0x91afc5:0x9ed3e4);
  k.box(3.8,.64,.16,0,1.03,.01,type==='snowy'?0xe9f4f6:0xa2bc83);
  kit.labelBoard(spec.name,0,3.92,-.20,2.65,g);
  let effect;
  if(type==='rainy'){
    cloud(g,-.45,2.79,.12,.6);
    const rain=shower(g,10);
    rain.g.position.set(-.37,1.25,.27);
    const puddle=disk(g,0x82bdd0,.88,0,.72,.46,.06);
    puddle.scale.z=.48;
    const red=umbrella(g);
    red.g.position.set(.86,.78,.25);
    red.g.scale.setScalar(.72);
    effect=(u,reduced)=>rainAt(rain,reduced?0:u,1.55,1.37);
    effect(0);
  }else if(type==='sunny'){
    const sunny=sun(g,-.7,2.47,.24,.67);
    cloud(g,1.20,2.84,.1,.34);
    rainbow(g,.62,1.17,.32);
    effect=(u,reduced)=>{sunny.position.y=2.47+(reduced?0:.21*Math.sin(u*Math.PI));};
  }else{
    const snowman=group(g,.36,.85,.32);
    for(const [r,y] of [[.54,.37],[.39,.94],[.28,1.38]])k.orb(r,0,y,0,0xf9f8ef,snowman);
    for(const x of [-.1,.1])k.orb(.034,x,1.43,.247,0x435465,snowman);
    k.orb(.077,0,1.35,.27,0xf09356,snowman).scale.z=1.65;
    k.box(.55,.11,.51,0,1.61,0,0x679eb1,snowman);
    k.box(.37,.23,.37,0,1.75,0,0x679eb1,snowman);
    for(const [x,scale] of [[-1.27,1],[-.72,.65],[1.32,.85]]){
      const tree=group(g,x,.77,.18);
      for(let i=0;i<3;i++){
        const cone=new T.Mesh(new T.ConeGeometry(.48-i*.09,.73,9),material(i===2?0xf4f6f2:0x6a9b95));
        cone.position.y=.5+i*.32;
        tree.add(cone);
      }
      tree.scale.setScalar(scale);
    }
    const snow=Array.from({length:12},(_,i)=>k.orb(.036+(i%3)*.012,-1.7+(i*11%19)*.185,1.24+(i*5%13)*.15,.36,0xfffcf1));
    effect=(u,reduced)=>snow.forEach((m,i)=>{m.position.y=1.24+((i*5/13+(reduced?0:1-u))%1)*1.95;});
  }
  return {g,name:spec.name,line:spec.line,model:spec.sentence,point:point(x,0,z+2.3),home:g.position.clone(),effect};
}

export function buildWeatherGarden(root, kit) {
  const plan=episodePlan(WEATHER.id), [w,d]=plan.size, cz=plan.centre, k=parkKit(root);
  const floor=new T.Mesh(new T.PlaneGeometry(w,d),material(0xffffff,{map:episodeGround('weather',plan),roughness:.93}));
  floor.rotation.x=-Math.PI/2;
  floor.position.set(0,-.14,cz);
  floor.receiveShadow=true;
  floor.name='Single continuous weather garden floor';
  root.add(floor);
  const interactions=[
    picture(root,kit,'rainy',-16,-4),
    picture(root,kit,'sunny',16,-12.4),
    picture(root,kit,'snowy',2.9,-24.8)
  ];
  interactions.forEach((p,i)=>p.g.traverse(o=>{o.userData.placePOI=i;}));
  const tourFeatures=interactions.map(p=>p.g);
  // One open-sided classroom along the path, with a single continuous outdoor play garden.
  const classroom=group(root,-10,0,-5), walls=parkKit(classroom);
  walls.box(8.0,.18,2.35,0,.02,1.65,0xdcbb95);
  walls.box(8.0,1.3,.24,0,.56,0,0xefcda1);
  walls.box(8.45,.21,.36,0,1.24,0,0xf8e8c9);
  for(const x of [-3.8,3.8]){
    walls.box(.21,4.38,.23,x,2.19,.07,0xbc8c65);
    walls.box(.21,4.38,.23,x,2.19,2.66,0xbc8c65);
    walls.box(.25,.26,3.39,x,4.39,1.26,0xc5a07c);
  }
  for(let i=0;i<12;i++)walls.box(.26,.16,3.41,-3.85+i*.70,4.57,1.27,i%2?0x8ebdc1:0xf5ddac);
  for(const x of [-2.58,2.58]){
    walls.box(1.52,1.12,.13,x,2.64,.06,0xffeaca);
    walls.box(1.34,.94,.09,x,2.64,.14,0x8fc7d1);
    walls.box(.042,.97,.05,x,2.64,.20,0xffe4ba);
  }
  kit.labelBoard('Weather Garden',0,4.02,2.73,4.6,classroom);
  tourFeatures.push(classroom);
  // Planted perimeter and low bridge-side flowers keep the central route open.
  for(const [x,z,scale] of [[-17.9,4,1.1],[17.5,4,1],[-17.8,-15,.88],[-17.7,-22.5,1.1],[17.9,-22,1.19],[-9,-25.6,.95],[12,-25.8,.95]]){
    k.tree(x,z,scale);
    for(let i=0;i<3;i++)k.planter(x+(i-1)*.78,z+.9+(i%2)*.6,.82);
  }
  for(const [x,z] of [[-6,5.1],[6,5.1],[.7,-11.4],[-4,-23],[14.8,-17.5]])k.lamp(x,z);
  k.bench(6.5,3.5,Math.PI);
  k.bench(-15.5,-8.3,Math.PI/2);
  for(const [x,z] of [[5,-5.5],[14,-6.5],[-3.1,-17.6],[13,-17]]){
    k.box(2,.34,.96,x,.15,z,0xccb487);
    for(let i=0;i<4;i++){
      const dx=(i-1.5)*.40;
      k.orb(.27,x+dx,.47,z,0x8fc18e);
      k.orb(.141,x+dx,.66,z+.08,bands[i]);
    }
  }
  const castSpots=[[-6,1],[-6,-8],[12,-17],[13,1],[2,3],[-4,-7],[2,-19],[6,-9]].map(([x,z])=>point(x,0,z));
  return {floor,inside:false,kind:'weather',tourFeatures,interactions,castSpots,episodeHosts:WEATHER_HOSTS,
    bounds:new T.Box3(point(-w/2,-.3,cz-d/2),point(w/2,5,cz+d/2))};
}
