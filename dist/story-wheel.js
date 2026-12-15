import * as T from './assets/three.module.js';

export const WHEEL_STOP=[23.5,38.1];
export const WHEEL_APPROACH=[23.5,41.2];
export const WHEEL_FOOTPRINT=[21.18,25.82,37.3,38.87];
export const WHEEL_LINES={
 invite:'Hello, friend! Spin the wheel to find your first story.',
 result:'You found your first story! Follow the yellow arrows.'
};
export function wheelSample(items,random=Math.random){
  const pool=[...items],result=[];
  while(pool.length&&result.length<6)result.push(pool.splice(Math.floor(random()*pool.length),1)[0]);
  return result;
}

function wheelChoices(choices, winnerId) {
  const preset = choices.find(choice => choice.id === winnerId);
  if (!preset) return wheelSample(choices);
  const others = wheelSample(choices.filter(choice => choice !== preset)).slice(0, 5);
  return wheelSample([preset, ...others]);
}
const colors=[0xff4867,0x02bda5,0xffb51e,0x975eea,0x239bea,0xff733b];
const tau=2*Math.PI;
const ease=t=>T.MathUtils.smoothstep(t,0,1);
function star(radius){
  const shape=new T.Shape();
  shape.moveTo(0,radius);
  for(let i=1;i<10;i++){
    const a=i*tau/10,r=i%2?radius*.54:radius;
    shape.lineTo(r*Math.sin(a),r*Math.cos(a));
  }
  shape.closePath();
  return new T.ExtrudeGeometry(shape,{depth:radius*.19,bevelSize:radius*.055,bevelThickness:radius*.06,bevelSegments:3});
}

export class StoryWheel{
  constructor(town,kit){
    this.town=town;
    this.root=new T.Group();
    this.root.name='Story wheel beside My House';
    this.root.position.set(WHEEL_STOP[0],0,WHEEL_STOP[1]);
    this.approach=new T.Vector3(WHEEL_APPROACH[0],0,WHEEL_APPROACH[1]);
    const {cube,orb,labelBoard}=kit,root=this.root;
    cube(0x6aac9a,0,.14,0,4.65,.28,1.55,root);
    cube(0xffe0a5,0,.32,.08,4.45,.12,1.47,root);
    for(const x of [-2.13,2.13]){
      cube(0x597ca4,x,2.14,-.19,.24,3.88,.32,root);
      cube(0xf9cf78,x,2.05,-.007,.14,3.3,.06,root);
      orb(0xffd770,x,4.11,-.14,.24,.24,.24,root);
    }
    cube(0x427d77,0,4.62,-.14,4.6,.72,.26,root);
    labelBoard('Story Wheel',0,4.64,.025,4.05,root);
    const hub=new T.Group();hub.position.set(0,2.44,.15);root.add(hub);
    this.face=hub;
    const rim=new T.Mesh(new T.TorusGeometry(1.72,.087,12,72),new T.MeshStandardMaterial({color:0xe0a641,metalness:.33,roughness:.38}));
    rim.position.z=.15;hub.add(rim);
    const backing=new T.Mesh(new T.CylinderGeometry(1.75,1.75,.24,64),new T.MeshStandardMaterial({color:0x844b58}));
    backing.rotation.x=Math.PI/2;hub.add(backing);
    const gold=new T.MeshStandardMaterial({color:0xffbc36,metalness:.62,roughness:.22});
    const enamel=new T.MeshStandardMaterial({color:0x143765,roughness:.26});
    function ring(radius,tube,z,material){
      const mesh=new T.Mesh(new T.TorusGeometry(radius,tube,16,96),material);
      mesh.position.z=z;hub.add(mesh);
    }
    ring(1.8,.114,.12,enamel);
    ring(1.89,.032,.19,gold);
    ring(1.64,.033,.207,gold);
    ring(.31,.05,.265,gold);
    orb(0x193766,0,0,.25,.31,.31,.11,hub);
    const jewel=new T.Mesh(star(.24),gold);
    jewel.position.z=.37;hub.add(jewel);
    const finial=star(.18);
    for(const side of [-1,1]){
      const crest=new T.Mesh(finial,gold);
      crest.position.set(side*2.05,4.62,.1);root.add(crest);
      for(const y of [.51,.73,3.93])cube(0xffbf43,side*2.13,y,-.16,.35,.1,.42,root);
    }
    this.sparkles=new T.Group();root.add(this.sparkles);
    const spark=star(.09);
    for(let i=0;i<36;i++){
      const piece=new T.Mesh(spark,new T.MeshStandardMaterial({color:colors[i%6],emissive:colors[i%6],emissiveIntensity:.4}));
      this.sparkles.add(piece);
    }
    this.sparkles.visible=false;
    const pointer=new T.Shape();pointer.moveTo(-.22,.22);pointer.lineTo(.22,.22);pointer.lineTo(0,-.24);pointer.closePath();
    const m=new T.Mesh(new T.ExtrudeGeometry(pointer,{depth:.09,bevelEnabled:true,bevelSize:.035,bevelThickness:.035,bevelSegments:2}),new T.MeshStandardMaterial({color:0xc24165}));
    m.position.set(0,4.19,.49);m.scale.setScalar(.89);root.add(m);
    orb(0xffdf68,0,.11,.145,.086,.086,.05,m);
    this.pointer=m;
    this.bulbs=[];
    const glowGeometry=new T.PlaneGeometry(.38,.38);
    const glow=new T.ShaderMaterial({
      transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      uniforms:{power:{value:0}},
      vertexShader:'varying vec2 point;void main(){point=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:'varying vec2 point;uniform float power;void main(){float light=max(0.,1.-length(point)*2.);gl_FragColor=vec4(1.,.63,.15,power*light*light);}'
    });
    const bulb=new T.SphereGeometry(.068,12,8);
    for(let i=0;i<36;i++){
      const a=i*tau/36;
      const lamp=new T.Mesh(bulb,new T.MeshStandardMaterial({color:0xfff3ce,emissive:0xffad36,emissiveIntensity:.3,roughness:.16}));
      lamp.position.set(1.777*Math.sin(a),1.777*Math.cos(a),.246);
      const halo=new T.Mesh(glowGeometry,glow.clone());
      halo.position.z=.07;lamp.add(halo);
      hub.add(lamp);this.bulbs.push(lamp);
    }
    this.clock=0;this.focus=0;
    root.traverse(node=>{if(node.isMesh&&node.material.isMeshStandardMaterial)node.castShadow=node.receiveShadow=true;});
    this.sectors=new T.Group();hub.add(this.sectors);
    this.root.visible=false;
  }
  mount(){
    this.root.position.y=this.town.heightAt?.(WHEEL_STOP[0],WHEEL_STOP[1])??0;
    this.approach.y=this.town.heightAt?.(WHEEL_APPROACH[0],WHEEL_APPROACH[1])??0;
    if(this.root.parent!==this.town.street)this.town.street.add(this.root);
    this.town.addStreetBlock(WHEEL_FOOTPRINT);
  }
  prepare(choices,portraits,winnerId){
    this.focus=0;this.sparkles.visible=false;this.pointer.rotation.z=0;
    for(const sector of [...this.sectors.children]){
      sector.traverse(mesh=>{if(mesh.isMesh){mesh.geometry.dispose();mesh.material.map?.dispose();mesh.material.dispose();}});
      sector.removeFromParent();
    }
    this.choices=wheelChoices(choices,winnerId);this.winnerId=winnerId;this.stage='ready';this.face.rotation.z=0;
    this.root.visible=true;
    const characters=wheelSample(portraits),step=tau/this.choices.length;
    this.choices.forEach((choice,i)=>{
      const sector=new T.Group();sector.rotation.z=-i*step;
      this.sectors.add(sector);
      const shape=new T.Shape();shape.moveTo(0,0);
      for(let j=0;j<=20;j++){
        const a=-step/2+j*step/20;shape.lineTo(1.68*Math.sin(a),1.68*Math.cos(a));
      }
      shape.closePath();
      const wedge=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.055,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:3}),new T.MeshStandardMaterial({color:colors[i],roughness:.32}));
      wedge.scale.set(.965,.965,1);wedge.receiveShadow=true;
      wedge.position.z=.122;sector.add(wedge);
      const canvas=document.createElement('canvas');canvas.width=320;canvas.height=290;
      const ctx=canvas.getContext('2d'),texture=new T.CanvasTexture(canvas);
      texture.colorSpace=T.SRGBColorSpace;
      const badge=new T.Mesh(new T.PlaneGeometry(.95,.86),new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false}));
      badge.position.set(0,1.03,.236);sector.add(badge);
      const frame=new T.Mesh(new T.TorusGeometry(.283,.025,8,48),new T.MeshStandardMaterial({color:0xffce67,metalness:.42,roughness:.22}));
      frame.position.set(0,.115,.006);badge.add(frame);
      const draw=picture=>{
        ctx.clearRect(0,0,320,290);ctx.fillStyle='#fff6df';
        ctx.beginPath();ctx.arc(160,101,93,0,tau);ctx.fill();
        if(picture){
          ctx.save();ctx.clip();const size=175/Math.max(picture.naturalWidth,picture.naturalHeight);
          const w=picture.naturalWidth*size,h=picture.naturalHeight*size;
          ctx.drawImage(picture,160-w/2,101-h/2,w,h);ctx.restore();
        }
        ctx.fillStyle='#fff6df';ctx.beginPath();ctx.roundRect(16,200,288,72,20);ctx.fill();
        ctx.fillStyle='#26334d';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 37px system-ui';
        if(!picture)ctx.fillText(characters[i]?.name.split(' ')[0]||'★',160,100,175);
        ctx.fillText(choice.topic,160,237,260);texture.needsUpdate=true;
      };
      draw(null);
      if(characters[i]?.src){
        const image=new Image();image.onload=()=>{if(sector.parent)draw(image);};image.src=characters[i].src;
      }
      badge.rotation.z=i*step;
    });
  }
  near(player,range=3.5){return this.approach.distanceTo(player.position)<range;}
  spin(random=Math.random){
    if(this.stage!=='ready'||!this.choices.length)return false;
    const preset=this.choices.findIndex(choice=>choice.id===this.winnerId);
    this.winner=preset>=0?preset:Math.floor(random()*this.choices.length);
    this.spinTime=0;this.stage='spinning';return true;
  }
  tick(dt,reduced){
    if(!reduced)this.clock+=dt;
    for(const [i,lamp] of this.bulbs.entries()){
      const speed=this.stage==='spinning'?13:3;
      lamp.material.emissiveIntensity=reduced?.4:.22+2.6*Math.pow(.5+.5*Math.cos(i*tau/6-this.clock*speed),4);
      lamp.children[0].material.uniforms.power.value=lamp.material.emissiveIntensity*.58;
    }
    if(this.stage==='complete'){
      this.reveal+=dt;
      this.focus=reduced?0:1-ease((this.reveal-1.1)/.85);
      this.sparkles.visible=!reduced&&this.reveal<1.5;
      if(this.sparkles.visible)for(const [i,piece] of this.sparkles.children.entries()){
        const t=this.reveal/1.5,a=i*2.4,r=(1-(1-t)**3)*(1.1+i%7*.32);
        piece.position.set(Math.cos(a)*r,3.65+Math.sin(a)*r+2*t-4*t*t,.61+t*.55);
        piece.rotation.set(t*7,a+t*4,t*8);
        piece.scale.setScalar(1-ease((t-.5)*2));
      }
      return null;
    }
    if(this.stage!=='spinning')return null;
    this.spinTime=Math.min(3,this.spinTime+dt);
    const u=reduced?1:this.spinTime/3;
    this.focus=reduced?0:ease(this.spinTime/.85);
    const angle=(tau*4+this.winner*tau/this.choices.length)*(1-(1-u)**4*(1+4*u));
    this.face.rotation.z=angle;
    this.pointer.rotation.z=reduced?0:.1*Math.sin(angle*6)*(1-u);
    for(const [i,sector] of this.sectors.children.entries()){
      sector.children[1].rotation.z=-(angle+sector.rotation.z);
      sector.children[0].material.emissive?.setHex(u===1&&i===this.winner?0x7b4a16:0x000000);
    }
    if(u<1)return null;
    this.reveal=0;this.stage='complete';return this.choices[this.winner];
  }
}
