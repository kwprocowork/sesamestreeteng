import {finishSafariPlayObjects} from './schoolbus/play-object-details.js?v=158';
import {buildStoryAmbience} from './schoolbus/story-ambience.js?v=158';
import {buildSafariScenery} from './schoolbus/story-set-layout.js?v=156';
import {SchoolTHREE as T,schoolBox,schoolMaterial} from './schoolbus/core.js?v=104';
import {cc0Model} from './schoolbus/cc0-models.js?v=104';
import {finishGround} from './schoolbus/ground-materials.js?v=104';
import {wordPicture} from './vocabulary.js?v=104';
export class SafariWorld{
 constructor(scene,actors){this.scene=scene;this.saved=scene.children.filter(o=>!o.isLight&&!o.isCamera).map(o=>[o,o.visible]);this.saved.forEach(([o])=>o.visible=false);this.actorStates=actors.map(g=>({g,position:g.position.clone(),rotation:g.rotation.clone(),pose:g.userData.pose}));this.actors=actors;this.root=new T.Group();this.root.name='Safari Letter Lookout';scene.add(this.root);this.background=scene.background;this.fog=scene.fog;scene.background=new T.Color(0xd3ece3);scene.fog=new T.Fog(0xd3ece3,35,85);this.time=0;this.badges=[];this.fireflies=[];this.foliage=[];
 const box=(c,x,y,z,w,h,d)=>{const m=new T.Mesh(schoolBox(w,h,d),schoolMaterial(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;this.root.add(m);return m;};const floor=new T.Mesh(new T.CylinderGeometry(16,16.6,.4,64),schoolMaterial(0xb5cc84));floor.position.y=-.22;floor.receiveShadow=true;this.root.add(floor);finishGround(floor,'grass',32,32);
 const deck=box(0xe5c89f,0,.02,0,10,.12,7);finishGround(deck,'wood',10,7);for(const side of[-1,1]){box(0xdcbf92,side*4.9,.18,0,.15,.24,7);for(const z of[-3.2,3.2]){box(0xa78e68,side*5,2.5,z,.26,5,.26);box(0xf4dfad,side*5,5,z,.6,.18,.6);}}
 const dress=new T.Group();dress.name='Letter Lookout timber, badges and lanterns';this.root.add(dress);
 const trim=(c,x,y,z,w,h,d)=>{
   const m=new T.Mesh(schoolBox(w,h,d),schoolMaterial(c));
   m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;dress.add(m);return m;
 };
 for(const [i,x] of [-3.7,3.7].entries()){
   const color=i?0x599ba8:0xcb8462;
   trim(0x9e7857,x,.98,-2.48,.16,1.81,.21);
   trim(0xd1a270,x,.15,-2.43,.78,.17,.43);
   trim(color,x,1.09,-2.52,1.19,.31,.19);
   trim(0xf4d58e,x,1.29,-2.27,.88,.047,.074);
   for(let k=0;k<5;k++){
     const peg=new T.Mesh(new T.SphereGeometry(.065,10,7),schoolMaterial(k%2?0xffdf96:color));
     peg.position.set(x+(k-2)*.195,1.10,-2.407);dress.add(peg);
   }
   const labelColor=i?0x8fbfc3:0xe0ab70;
   for(let k=0;k<5;k++)trim(k%2?0xf1db9d:labelColor,x+(k-2)*.19,.087,-1.72,.13,.015,.29).rotation.y=.39;
 }
 for(const x of [-4.8,4.8]){
   trim(0x986f54,x,3.33,-2.97,.33,.059,.17);
   trim(0xb29063,x,2.98,-2.94,.35,.10,.25);
   const bulb=new T.Mesh(new T.SphereGeometry(.16,12,9),schoolMaterial(0xfac985,{emissive:0xffb64f,emissiveIntensity:.55}));
   bulb.position.set(x,3.12,-2.92);dress.add(bulb);
 }
 for(const z of [-3.37,3.37]){
   trim(0xc59d70,0,.123,z,9.77,.087,.175);
   trim(0xffe4aa,0,.172,z,9.82,.016,.116);
 }
 for(let i=0;i<8;i++){const x=-5+i*1.43;box(i%2?0xb5d2b2:0xc9dfb9,x,5.08,0,.8,.2,7.4);}
 for(let i=0;i<20;i++){const a=i*Math.PI*2/20,r=10.8+(i%3)*.6,g=cc0Model(i%2?'pottedplant':'grass-leafslarge',i%2?1.5:.7);g.position.set(Math.cos(a)*r,0,Math.sin(a)*r);this.root.add(g);}
 for(let i=0;i<16;i++){const a=i*Math.PI/8,x=Math.cos(a)*13,z=Math.sin(a)*13;box(0xb69b70,x,1.4,z,.35,2.8,.35);const crown=new T.Mesh(new T.SphereGeometry(1,16,12),schoolMaterial(i%2?0x9fc893:0x87bba5));crown.position.set(x,3.3,z);crown.scale.set(2,2.1,1.8);crown.castShadow=true;this.root.add(crown);this.foliage.push(crown);}
 for(const [letter,x,color]of [['A',-3.7,0xc95e47],['B',3.7,0x498aa5]]){const g=new T.Group();g.position.set(x,2.2,-2.3);this.root.add(g);const rim=new T.Mesh(new T.CylinderGeometry(1.05,1.05,.18,48),schoolMaterial(0xefcf89));rim.rotation.x=Math.PI/2;g.add(rim);const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d');ctx.fillStyle='#fff8e1';ctx.fillRect(0,0,256,256);ctx.fillStyle='#'+color.toString(16);ctx.textAlign='center';ctx.font='bold 180px Georgia';ctx.fillText(letter,128,192);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const face=new T.Mesh(new T.CircleGeometry(.94,48),new T.MeshStandardMaterial({map:tx,roughness:.6}));face.position.z=.105;g.add(face);this.badges.push(g);}
 for(let i=0;i<12;i++){const m=new T.Mesh(new T.SphereGeometry(.035,8,6),new T.MeshBasicMaterial({color:0xffe4a3}));m.position.set(Math.sin(i*2.4)*7,2+(i%3)*.4,Math.cos(i*2.4)*5);this.root.add(m);this.fireflies.push({m,home:m.position.clone()});}
 buildSafariScenery(this.root);
 finishSafariPlayObjects(this.root);
 this.ambience=buildStoryAmbience(this.root,'phonics');

 actors.forEach((g,i)=>{g.visible=true;g.position.set(...[[-1.7,0,1.8],[1.7,0,1.4],[0,0,-1.2]][i]);g.rotation.set(0,[.65,-.65,0][i],0);});}
 hold(word){this.card?.removeFromParent();const arm=this.actors[0].userData.arms?.[0]||this.actors[0];const g=new T.Group();arm.add(g);g.position.set(-.1,-.5,.4);const back=new T.Mesh(schoolBox(1.05,.87,.08),schoolMaterial(0xe6c788));g.add(back);
 const lip=new T.Mesh(schoolBox(1.005,.818,.029),schoolMaterial(0xfff1ce));lip.position.z=.032;g.add(lip);const tx=new T.TextureLoader().load('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(wordPicture(word).replace('<svg ', '<svg width="300" height="250" ')));tx.colorSpace=T.SRGBColorSpace;const face=new T.Mesh(new T.PlaneGeometry(.97,.79),new T.MeshBasicMaterial({map:tx,transparent:true}));face.position.z=.047;g.add(face);this.card=g;}
 tick(dt,{paused=false,reduced=false,speaker=-1,camera}={}){if(paused)return;this.ambience.tick(dt,{reduced});this.time+=dt;const t=this.time;this.actors.forEach((g,i)=>{g.userData.arms?.forEach((a,j)=>{a.rotation.x=this.card&&i===0&&j===0?-.7:i===speaker?-.35+(reduced?0:Math.sin(t*3)*.12):0;a.rotation.z=(j?1:-1)*(.22+(i===speaker?.15:0));});});this.badges.forEach((g,i)=>{g.position.y=2.2+(reduced?0:Math.sin(t*1.2+i)*.07);});this.fireflies.forEach(({m,home},i)=>{m.position.copy(home);if(!reduced)m.position.y+=Math.sin(t+i)*.15;});if(camera){const target=this.actors[0].position.clone().add(new T.Vector3(0,1.6,0)),ray=target.clone().sub(camera.position),length=ray.length();ray.normalize();for(const crown of this.foliage){const relative=crown.position.clone().sub(camera.position),along=relative.dot(ray),distance=relative.addScaledVector(ray,-along).length();const blocked=along>0&&along<length&&distance<3.6;crown.material.transparent=blocked;crown.material.opacity=blocked?.06:1;crown.material.depthWrite=!blocked;}}if(this.card&&camera){const q=this.card.parent.getWorldQuaternion(new T.Quaternion()).invert();this.card.quaternion.copy(q.multiply(camera.getWorldQuaternion(new T.Quaternion())));}}
 dispose(){this.root.traverse(o=>{if(o.userData.ambientStorySet)return;if(o.userData.sharedStorySet){o.dispose();return;}if(!o.isMesh)return;for(let p=o;p;p=p.parent)if(p.userData.cc0Model)return;o.geometry.dispose();for(const m of(Array.isArray(o.material)?o.material:[o.material])){for(const key of ['map','normalMap','roughnessMap'])m[key]?.dispose();m.dispose();}});this.card?.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.map?.dispose();o.material.dispose();}});this.card?.removeFromParent();this.root.removeFromParent();for(const [o,v]of this.saved)o.visible=v;for(const s of this.actorStates){s.g.position.copy(s.position);s.g.rotation.copy(s.rotation);s.g.userData.pose=s.pose;s.g.userData.arms?.forEach(a=>a.rotation.set(0,0,0));}this.scene.background=this.background;this.scene.fog=this.fog;}
}
