import {SchoolTHREE as T,schoolBox,schoolMaterial} from './core.js?v=104';
import {stageBeat} from './stage-motion.js?v=104';
export const PERFORMANCE_THEMES={ball:'stars',letters:'petals',phonics:'sound',body:'music',wants:'hearts',cat:'paws',comparison:'magic','mac-c9e229cf29d0c0d0':'leaves','mac-02e90911c657d5ac':'ink','mac-e5ffd6e65424dd64':'travel','mac-4b9930fabacb03a0':'photo'};
const cache=new Map();
function shape(kind){if(cache.has(kind))return cache.get(kind);let g;
 if(['stars','magic'].includes(kind)){const s=new T.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5,r=i%2?.07:.16;i?s.lineTo(Math.sin(a)*r,Math.cos(a)*r):s.moveTo(0,r);}s.closePath();g=new T.ExtrudeGeometry(s,{depth:.055,bevelEnabled:true,bevelSize:.015,bevelThickness:.015,bevelSegments:2,steps:1});}
 else if(['hearts','photo'].includes(kind)){const s=new T.Shape();s.moveTo(0,-.12);s.bezierCurveTo(-.4,.07,-.13,.32,0,.14);s.bezierCurveTo(.13,.32,.4,.07,0,-.12);g=new T.ExtrudeGeometry(s,{depth:.055,bevelEnabled:true,bevelSize:.015,bevelThickness:.015,bevelSegments:2,steps:1});}
 else if(kind==='sound')g=new T.TorusGeometry(.23,.025,8,32);
 else g=new T.SphereGeometry(.1,12,8);cache.set(kind,g);return g;
}
function token(kind,color){const g=new T.Group(),mat=schoolMaterial(color,{transparent:true,opacity:0,depthWrite:false,roughness:.42});const add=(geo,x,y,z,s=[1,1,1])=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(...s);g.add(m);return m;};
 if(kind==='music'){add(shape('dot'),0,0,0,[1.2,.8,.6]);add(schoolBox(.035,.34,.04),.09,.17,0);add(schoolBox(.13,.05,.04),.14,.32,0);}
 else if(kind==='paws'){add(shape('dot'),0,0,0,[1.4,.65,1.2]);for(const x of[-.13,0,.13])add(shape('dot'),x,.025,-.16,[.55,.45,.6]);}
 else{const m=add(shape(kind),0,0,0);if(['petals','leaves'].includes(kind))m.scale.set(.8,1.7,.35);if(kind==='travel')m.scale.set(1.3,.3,.6);}
 return {g,mat};
}
export class ContextEffects{
 constructor(parent){this.parent=parent;this.root=new T.Group();this.root.name='Contextual story performance';this.root.visible=false;parent.add(this.root);this.pools=new Map();this.active=null;}
 start(id,subject,{duration=3.2}={}){this.clear();if(!subject)return false;const kind=id==='cat-search'?'sound':PERFORMANCE_THEMES[id]||'stars';if(!this.pools.has(kind)){const colors=['petals','leaves'].includes(kind)?[0x97bd80,0xe6afc3,0xf3d18b]:kind==='paws'?[0xd1ae83,0xd1ae83,0xd1ae83]:[0xf3ce7d,0xd8abc5,0x9ad3ce];this.pools.set(kind,Array.from({length:8},(_,i)=>token(kind,colors[i%3])));}const bits=this.pools.get(kind);this.root.clear();bits.forEach(e=>{e.mat.opacity=0;this.root.add(e.g);});this.parent.updateWorldMatrix(true,false);subject.updateWorldMatrix(true,false);this.root.position.copy(this.parent.worldToLocal(subject.getWorldPosition(new T.Vector3())));this.active={kind,bits,time:0,duration};this.root.visible=true;return true;}
 tick(dt,{paused=false,reduced=false}={}){if(!this.active||paused)return;if(reduced){this.clear();return;}const a=this.active;a.time=Math.min(a.duration,a.time+Math.max(0,dt));const u=a.time/a.duration;
 a.bits.forEach(({g,mat},i)=>{const t=Math.max(0,Math.min(1,(u-i*.035)/.72)),envelope=stageBeat('return',t),side=i%2?1:-1;mat.opacity=envelope*.8;g.rotation.set(0,0,0);g.scale.setScalar(.8+envelope*.35);
  if(a.kind==='paws'){g.position.set(side*.65,.025,.6+(i>>1)*.38);g.rotation.y=side*.14;}
  else if(a.kind==='travel'){g.position.set(side*.55,.1,.8+(i>>1)*.35);g.scale.z=1+t;}
  else if(a.kind==='sound'){g.position.set(side*(.8+t*.9),.7+(i>>1)*.22,.2);g.scale.setScalar(.35+t*.8);}
  else{g.position.set(side*(1.25+t*.65),.35+(i>>1)*.25+t*.8,Math.sin(i*1.7)*.3);g.rotation.z=side*(.2+stageBeat('sway',t)*.18);g.rotation.y=stageBeat('sway',t)*.25;}
 });if(u===1)this.clear();}
 clear(){this.active=null;this.root.visible=false;for(const bits of this.pools.values())for(const b of bits)b.mat.opacity=0;}
 dispose(){this.clear();for(const bits of this.pools.values())for(const b of bits)b.mat.dispose();this.root.removeFromParent();this.pools.clear();}
}
