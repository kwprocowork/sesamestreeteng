import {SchoolTHREE as T,schoolBox,schoolMaterial} from './core.js?v=104';
import {stageBeat} from './stage-motion.js?v=104';
export const PERFORMANCE_THEMES={ball:'stars',letters:'petals',phonics:'sound',body:'music',wants:'hearts',cat:'paws',comparison:'magic','mac-c9e229cf29d0c0d0':'leaves','mac-02e90911c657d5ac':'ink','mac-e5ffd6e65424dd64':'travel','mac-4b9930fabacb03a0':'photo'};
const cache=new Map();
const palettes={
 stars:[0xffcd70,0x9ddfe3,0xf29cab],petals:[0xf7a8b9,0xe2b4df,0xf7d785],
 sound:[0x92cfed,0xd5b8ee,0xf5d072],music:[0xc6ade6,0xf6afce,0xffd38e],
 hearts:[0xef8eaa,0xf7ba9d,0xffda8b],paws:[0xffda90,0xe9a982,0xa6dcd0],
 magic:[0xbfa9eb,0xf5acd6,0xffe099],leaves:[0x8dcc8a,0xb2df95,0xffc675],
 ink:[0x8cbddf,0xe5a6cd,0xf9cf7c],travel:[0x9fe1ed,0xb6c9ee,0xffc47e],
 photo:[0xe9abc3,0xf9d39c,0xc2dacf]
};
function shape(kind){if(cache.has(kind))return cache.get(kind);let g;
 if(['stars','magic'].includes(kind)){const s=new T.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5,r=i%2?.07:.16;i?s.lineTo(Math.sin(a)*r,Math.cos(a)*r):s.moveTo(0,r);}s.closePath();g=new T.ExtrudeGeometry(s,{depth:.055,bevelEnabled:true,bevelSize:.015,bevelThickness:.015,bevelSegments:2,steps:1});}
 else if(['hearts','photo'].includes(kind)){const s=new T.Shape();s.moveTo(0,-.12);s.bezierCurveTo(-.4,.07,-.13,.32,0,.14);s.bezierCurveTo(.13,.32,.4,.07,0,-.12);g=new T.ExtrudeGeometry(s,{depth:.055,bevelEnabled:true,bevelSize:.015,bevelThickness:.015,bevelSegments:2,steps:1});}
 else if(kind==='sound')g=new T.TorusGeometry(.23,.025,10,36);
 else if(['petals','leaves','travel','ink'].includes(kind)){
  const s=new T.Shape();s.moveTo(0,-.13);
  s.bezierCurveTo(-.13,-.05,-.12,.10,0,.17);s.bezierCurveTo(.12,.10,.13,-.05,0,-.13);
  g=new T.ExtrudeGeometry(s,{depth:.027,bevelEnabled:true,bevelSize:.013,bevelThickness:.015,bevelSegments:2,curveSegments:10,steps:1});
 }
 else g=new T.SphereGeometry(.1,12,8);cache.set(kind,g);return g;
}
function token(kind,color){const g=new T.Group(),mat=schoolMaterial(color,{transparent:true,opacity:0,depthWrite:false,roughness:.32,metalness:.10});const add=(geo,x,y,z,s=[1,1,1])=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(...s);g.add(m);return m;};
 if(kind==='music'){add(shape('dot'),0,0,0,[1.2,.8,.6]);add(schoolBox(.035,.34,.04),.09,.17,0);add(schoolBox(.13,.05,.04),.14,.32,0);}
 else if(kind==='paws'){add(shape('dot'),0,0,0,[1.4,.65,1.2]);for(const x of[-.13,0,.13])add(shape('dot'),x,.025,-.16,[.55,.45,.6]);}
 else{const m=add(shape(kind),0,0,0);if(['petals','leaves'].includes(kind))m.scale.set(.8,1.7,.35);if(kind==='travel')m.scale.set(1.3,.3,.6);}
 return {g,mat};
}
export class ContextEffects{
 constructor(parent){
  this.parent=parent;this.root=new T.Group();this.root.name='Contextual story performance';
  this.root.visible=false;parent.add(this.root);this.pools=new Map();this.active=null;
  // Two pooled ground ripples echo the intro highlights without covering the actor.
  const ringGeometry=new T.RingGeometry(.93,1,64);
  this.ripples=[0,1].map(()=>{
   const material=new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide});
   const mesh=new T.Mesh(ringGeometry,material);mesh.rotation.x=-Math.PI/2;mesh.position.y=.11;return mesh;
  });
 }
 start(id,subject,{duration=3.2}={}){
  this.clear();if(!subject)return false;
  const kind=id==='cat-search'?'sound':PERFORMANCE_THEMES[id]||'stars';
  const colors=palettes[kind];
  if(!this.pools.has(kind))this.pools.set(kind,Array.from({length:12},(_,i)=>token(kind,colors[i%3])));
  const bits=this.pools.get(kind);this.root.clear();
  bits.forEach(e=>{e.mat.opacity=0;this.root.add(e.g);});
  this.ripples.forEach((r,i)=>{r.material.color.setHex(colors[i]);r.material.opacity=0;this.root.add(r);});
  this.parent.updateWorldMatrix(true,false);subject.updateWorldMatrix(true,false);
  this.root.position.copy(this.parent.worldToLocal(subject.getWorldPosition(new T.Vector3())));
  this.ripples.forEach(ring=>ring.position.y=.11-this.root.position.y);
  this.active={kind,bits,time:0,duration};this.root.visible=true;return true;
 }
 tick(dt,{paused=false,reduced=false}={}){
  if(!this.active||paused)return;
  if(reduced){this.clear();return;}
  const a=this.active;a.time=Math.min(a.duration,a.time+Math.max(0,dt));
  const progress=a.time/a.duration;
  this.ripples.forEach((ring,i)=>{
   const t=T.MathUtils.clamp((progress-.10*i)/.58,0,1);
   ring.scale.setScalar(.78+2.15*T.MathUtils.smoothstep(t,0,1));
   ring.material.opacity=.36*stageBeat('return',t);
  });
  a.bits.forEach(({g,mat},i)=>{
   const t=T.MathUtils.clamp((progress-i*.021)/.72,0,1);
   const fade=stageBeat('return',t),side=i%2?1:-1,layer=i>>1;
   mat.opacity=fade*.92;
   g.rotation.set(0,0,0);g.scale.setScalar(.79+fade*.63);
   if(a.kind==='paws'){
    g.position.set(side*(.62+layer*.06),.075,.6+layer*.32);g.rotation.y=side*.23;
   }else if(a.kind==='travel'){
    g.position.set(side*(.58+t*.30),.18+layer*.08,.7+layer*.35+t*.55);
    g.rotation.set(-.8,side*.32,-side*.32);
   }else if(a.kind==='sound'){
    g.position.set(side*(1.02+t*1.05),.68+layer*.21,.23);g.scale.setScalar(.36+t);
   }else{
    const bloom=Math.sin(t*Math.PI*.85);
    const depth=(layer%3-1)*.4;
    g.position.set(side*(1.13+1.05*bloom+layer*.055),.4+layer*.22+1.2*bloom,depth);
    g.rotation.set(.34*Math.sin(t*5+i),side*.6*bloom,side*(.26+t*.92+layer*.09));
   }
  });
  if(progress===1)this.clear();
 }
 clear(){
  this.active=null;this.root.visible=false;
  for(const bits of this.pools.values())for(const bit of bits)bit.mat.opacity=0;
  this.ripples.forEach(r=>r.material.opacity=0);
 }
 dispose(){
  this.clear();for(const bits of this.pools.values())for(const bit of bits)bit.mat.dispose();
  this.ripples[0].geometry.dispose();this.ripples.forEach(r=>r.material.dispose());
  this.root.removeFromParent();this.pools.clear();
 }
}
