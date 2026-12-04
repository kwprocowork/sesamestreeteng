import * as THREE from './assets/three.module.js';
import {form,oval,block,line,group} from './garden-opening-models.js?v=127';
import {makeButterflies} from './garden-opening-landscape.js?v=127';

const palettes={
  garden:[0xadd6bc,0x8ac470,0xfaad8e],sound:[0xb7d9ea,0x94c27a,0xecbd6e],
  carrot:[0xb9dfd4,0x9ec780,0xf9aa75],dance:[0xe7cfe5,0xd8afd5,0x8d75aa],
  theatre:[0xe0c6e4,0xe5bb9a,0xbe6796],travel:[0xcee1ee,0xb6cbd7,0x8198bd],
  stationery:[0xdfe8e1,0xe4c990,0x9dcbb7],family:[0xf2dcd0,0xefd2b0,0xc58c91],
  cat:[0xb9ddd2,0xe8c79b,0x85bdb0],food:[0xf4e6c8,0xe4baa2,0x96bfa7],
  picture:[0xd5e5e8,0xdbcaac,0xab9bc2]
};
const outdoor=new Set(['garden','sound','carrot']);
const ease=THREE.MathUtils.smoothstep;
const baseSphere=new THREE.SphereGeometry(1,18,12);
function cylinder(parent,color,radius,height,x,y,z){
  return form(parent,new THREE.CylinderGeometry(radius,radius,height,32),color,x,y,z);
}
function plant(parent,x,z,height,tone){
  cylinder(parent,0xba9270,.24,.34,x,.17,z);
  line(parent,0x6b9d64,[[x,.24,z],[x+.10,height*.68,z],[x+.03,height,z]],.033);
  for(let i=0;i<5;i++){
    const side=i%2?1:-1;
    const leaf=oval(parent,tone,x+side*.19,.38+i*height*.116,z,.22,.092,.117);
    leaf.rotation.z=side*.40;
  }
}
function buildBackdrop(scene,kind){
  const [sky,floor,accent]=palettes[kind]||palettes.picture;
  scene.background=new THREE.Color(sky);
  scene.fog=new THREE.FogExp2(sky,.039);
  const sun=new THREE.DirectionalLight(0xffe3af,2.45);
  sun.position.set(-6,8,7);
  sun.castShadow=true;
  sun.shadow.mapSize.set(1024,1024);
  Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6,far:22});
  sun.shadow.normalBias=.02;sun.shadow.bias=-.0004;
  scene.add(sun,new THREE.HemisphereLight(0xe8f8ff,0xc6a889,2.1));
  const rim=new THREE.DirectionalLight(0xd7eaff,.62);
  rim.position.set(5,4,-4);scene.add(rim);
  const stage=group(scene);
  block(stage,floor,0,-.145,-4,56,.28,50);
  if(outdoor.has(kind)){
    for(let i=0;i<5;i++){
      oval(stage,i%2?0xa5ca8d:0x8fbe8a,i*5-10,-.70,-10-i%2*2,5.8,3.45,3.2);
      const x=i*3.52-7.2,z=-5.1-i%2*2.2;
      line(stage,0x9b6c48,[[x,0,z],[x+.14,1.9,z],[x+.50,4.5,z-.2]],.18);
      for(let n=0;n<7;n++)oval(stage,n%2?0x72a759:0x588f5f,x+Math.sin(n*1.84)*1.08,3.48+Math.cos(n)*.64,z+Math.cos(n*1.84)*.57,.85,.83,.67);
    }
    for(let i=0;i<52;i++){
      const x=Math.sin(i*2.399)*10,z=-1.98-(i%8)*.48;
      const leaf=oval(stage,i%2?0x749e50:0xacc97c,x,.14,z,.033,.17,.034);
      leaf.rotation.z=Math.sin(i)*.24;
      if(i%3===0){
        oval(stage,i%2?0xf8c4b4:0xf9da80,x,.28,z,.096,.059,.088);
        oval(stage,0xfff3c1,x,.32,z,.037,.025,.032);
      }
    }
  }else{
    block(stage,sky,0,4.5,-4.1,34,9,.23);
    block(stage,sky,-14,4.5,0,.22,9,28);
    block(stage,sky,14,4.5,0,.22,9,28);
    block(stage,accent,0,.25,-3.92,32,.50,.16);
    if(kind==='theatre'||kind==='dance'){
      for(const side of [-1,1]){
        for(let i=0;i<11;i++)oval(stage,i%2?accent:0xb9719b,side*(3.3+i*.25),3.05,-3.38,.26,3.25,.12);
        line(stage,0xf5cb81,[[side*3.18,2.24,-3.18],[side*4.55,1.85,-3.15],[side*5.75,2.28,-3.16]],.055);
      }
    }else{
      for(const side of [-1,1]){
        block(stage,0xfff0cd,side*4.10,3.05,-3.80,2.79,2.49,.17);
        block(stage,accent,side*4.10,3.05,-3.69,2.53,2.25,.13);
        for(let i=0;i<4;i++)block(stage,i%2?0xffdb89:0xffebbc,side*4.10-.99+i*.67,3.95,-3.57,.63,.20,.06);
      }
    }
  }
  plant(stage,-3.9,-1.5,1.6,0x70ac80);
  plant(stage,3.9,-1.45,1.85,0x75b88f);
  return accent;
}
function card(parent,ink,height=1.10){
  block(parent,0xfff5df,0,height/2,0,.76,height,.11);
  oval(parent,ink,0,height*.61,.064,.22,.205,.028);
  for(let i=0;i<3;i++)block(parent,0xd5bb9b,0,height*(.24-i*.055),.064,.36-i*.05,.029,.014);
}
function cloudPuff(parent,color,x,y,z){
  return form(parent,baseSphere,color,x,y,z,.067,.067,.067);
}
function buildClue(root,kind,stock,homeProp){
  const clue=group(root);
  let companion=null;
  switch(kind){
    case 'garden':
      card(clue,0xef8e7c);
      oval(clue,0xeb695b,.62,.26,.08,.21,.22,.19);
      line(clue,0x7d954f,[[.61,.43,.11],[.65,.58,.09],[.79,.62,.07]],.032);
      break;
    case 'sound':
      card(clue,0x70bba0);
      if(stock){companion=stock;clue.add(stock);stock.position.set(.85,0,.04);stock.scale.multiplyScalar(.48);}
      break;
    case 'cat':
      block(clue,0xc99864,.34,.42,-.22,.94,.85,.72);
      if(stock){companion=stock;root.add(companion);}
      break;
    case 'carrot': {
      const carrot=form(clue,new THREE.ConeGeometry(.29,1.18,22),0xef884a,0,.32,0);
      carrot.rotation.z=Math.PI*.46;
      for(let i=0;i<3;i++)line(clue,0x78a95d,[[.57,.25,0],[.84,.36+i*.10,.04],[.98,.37+i*.11,.06]],.034);
      if(stock){companion=stock;root.add(stock);stock.position.set(.76,0,-.68);}
      break;
    }
    case 'stationery': {
      block(root,0xb9d8cb,0,.21,-.08,1.36,.42,.71);
      const pen=form(clue,new THREE.CylinderGeometry(.087,.087,.72,14),0xde6b97,0,.49,.10);
      const tip=form(clue,new THREE.ConeGeometry(.087,.19,14),0xe3bc92,0,.94,.10);
      cylinder(clue,0x927dbb,.088,.128,0,.13,.10);
      tip.rotation.z=pen.rotation.z=-.09;
      break;
    }
    case 'travel':
      for(const z of [.48,.73])block(root,0xab8670,0,.035,z,3.68,.067,.039);
      if(homeProp){clue.add(homeProp);homeProp.position.set(0,.09,.26);homeProp.rotation.y=.04;}
      break;
    case 'dance':
      if(homeProp){clue.add(homeProp);homeProp.position.y=.09;}
      for(const x of [-.95,.94])oval(root,0xf9d789,x,.05,.93,.27,.042,.27);
      break;
    case 'theatre':
      if(stock){companion=stock;root.add(stock);stock.scale.multiplyScalar(.72);stock.position.set(.64,.06,.36);stock.visible=true;}
      if(homeProp){clue.add(homeProp);homeProp.position.set(-.24,.11,.09);}
      break;
    case 'food':
      cylinder(clue,0xa0c4bc,.21,.31,.27,.41,.21);
      oval(clue,0xffedbd,.27,.58,.21,.197,.026,.198);
      if(stock){companion=stock;root.add(stock);stock.position.set(.88,0,-.19);}
      break;
    case 'family':
      block(clue,0x8dadc0,0,.54,0,.67,.47,.27);
      oval(clue,0x5d7596,0,.55,.19,.156,.162,.106);
      oval(clue,0xb5dced,0,.55,.27,.088,.099,.037);
      block(clue,0xffe7a7,.20,.76,.015,.17,.11,.13);
      break;
    default:
      card(clue,0xc6adf0,.95);
  }
  return {clue,companion};
}
function poseActor(actor,time,action,reduced){
  if(!actor)return;
  const hand=action==='wave'?1:actor.position.x<0?1:0;
  const amplitude=reduced?0:Math.sin(time*11);
  const start=ease(time,.25,1.1)*(1-ease(time,3.55,4.65));
  actor.userData.arms?.forEach((arm,i)=>{
    const lifted=i===hand;
    arm.rotation.x=-.12-(lifted?start*(action==='wave'?.95:1.25):0);
    arm.rotation.z=(i?1:-1)*(.21+(lifted?start*(.83+amplitude*.22):0));
  });
  if(action==='dance')actor.position.y=reduced?0:Math.abs(Math.sin(time*4.8))*.11;
}

export class StoryOpeningScene{
  constructor(kind,{actors=[],visual=null,homeProp=null}={}){
    this.kind=kind;
    this.scene=new THREE.Scene();
    this.camera=new THREE.PerspectiveCamera(43,1,.07,130);
    this.root=group(this.scene);
    const accent=buildBackdrop(this.scene,kind);
    const rug=cylinder(this.root,accent,2.78,.028,0,.016,.05);
    rug.scale.z=.66;
    for(const x of [-2.1,2.1])oval(this.root,0xffe4a5,x,.042,.38,.18,.021,.18);
    this.cast=actors.filter(Boolean);
    this.cast.forEach((actor,i)=>{
      this.root.add(actor);
      actor.position.set(i?1.56:-1.50,0,i?-.34:.50);
      actor.rotation.y=i?-.26:.37;
      actor.scale.setScalar(.81);
    });
    const {clue,companion}=buildClue(this.root,kind,visual,homeProp);
    this.clue=clue;this.companion=companion;
    this.particles=outdoor.has(kind)?makeButterflies(this.scene):[];
    this.gleams=Array.from({length:8},(_,i)=>cloudPuff(this.root,i%2?0xffe39e:0xc6e8dc,0,.6,0));
    const borrowed=[...(actors||[]),visual,homeProp].filter(Boolean);
    const borrowedGeometries=new Set();
    for(const object of borrowed)object.traverse(node=>{if(node.isMesh)borrowedGeometries.add(node.geometry);});
    this.ownedGeometries=new Set();
    this.scene.traverse(node=>{
      if(node.isMesh&&node.geometry.type!=='SphereGeometry'&&node.geometry.type!=='ShapeGeometry'&&
       !borrowedGeometries.has(node.geometry))this.ownedGeometries.add(node.geometry);
    });
  }
  pose(time,reduced){
    const t=reduced?2.65:time;
    const lift=ease(t,.76,2.22)*(1-ease(t,3.24,4.52));
    poseActor(this.cast[0],t,this.kind==='dance'?'dance':this.kind==='cat'?'wave':'reach',reduced);
    poseActor(this.cast[1],Math.max(0,t-.38),'wave',reduced);
    const o=this.clue;
    o.position.set(['cat','theatre','travel'].includes(this.kind)?0:-.34*lift,.13+lift*.60,.48);
    o.rotation.set(-.09*lift,.14*Math.sin(t*1.5)*lift,.10*lift);
    if(this.kind==='travel'){
      o.position.set(THREE.MathUtils.lerp(-1.4,1.44,ease(t,.64,3.43)),.07,.57);
      o.rotation.y=.18;
    }
    if(this.kind==='cat'&&this.companion){
      const u=ease(t,.56,3.10);
      o.position.y=.02;
      this.companion.position.set(-1.8+u*3.15,reduced?0:Math.abs(Math.sin(t*11))*.125,.89-u*.96);
      this.companion.rotation.y=Math.PI*.49;
      this.companion.visible=t<3.25;
    }
    if(this.kind==='theatre'&&this.companion){
      this.companion.position.y=.06+(reduced?0:.25*lift*Math.abs(Math.sin(t*7)));
      this.companion.rotation.y=-.26+.52*lift;
    }
    if(this.kind==='family'){
      const blink=Math.max(0,1-Math.abs(t-2.5)/.18);
      for(const puff of this.gleams)puff.scale.setScalar(.06+.10*blink);
    }
    for(const [i,puff] of this.gleams.entries()){
      const a=i*Math.PI*.25+t*.53;
      puff.position.set(Math.cos(a)*(1.15-.38*lift),.88+.58*lift+Math.sin(a+i)*.40,-.15+Math.sin(a)*.36);
      puff.visible=reduced?false:lift>.22;
    }
    this.particles.forEach(({root,wings},i)=>{
      const a=i*1.9+t*.74;
      root.position.set(Math.cos(a)*2.64,.76+i*.35+Math.sin(a*1.7)*.27,-.76+Math.sin(a)*.62);
      root.scale.setScalar(.6);
      root.rotation.set(-.28,-a,.04);
      wings.forEach((wing,j)=>{wing.rotation.y=(j?1:-1)*(reduced?.35:Math.sin(t*23+i)*.82);});
    });
  }
  frame(aspect,time,reduced,orbit){
    const camera=this.camera;
    const slide=reduced?.48:ease(time,.7,4.8);
    const portrait=aspect<.85;
    camera.aspect=aspect;
    camera.fov=portrait?47:41;
    camera.zoom=THREE.MathUtils.clamp(1/(orbit?.zoom||1),.91,1.09);
    const distance=portrait?Math.max(10.4,5.3/aspect):8.10-slide*.85;
    const yaw=.24-slide*.21+THREE.MathUtils.clamp(orbit?.yaw||0,-.34,.34);
    camera.position.set(Math.sin(yaw)*distance,3.45-slide*.51+
      THREE.MathUtils.clamp(orbit?.pitch||0,-.26,.26),Math.cos(yaw)*distance);
    camera.lookAt(0,1.22,.16);
    camera.updateProjectionMatrix();
    return camera;
  }
  render(renderer,aspect,time,reduced,orbit){
    this.pose(time,reduced);
    renderer.render(this.scene,this.frame(aspect,time,reduced,orbit));
  }
  dispose(){
    for(const geometry of this.ownedGeometries)geometry.dispose();
    this.scene.clear();
  }
}
