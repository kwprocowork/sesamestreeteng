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
const colors=[0xf08e95,0x85c9bc,0xffcd64,0xab9bdf,0x77bedf,0xf3a375];
const tau=2*Math.PI;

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
    orb(0xd37c52,0,0,.27,.20,.20,.15,hub);
    const pointer=new T.Shape();pointer.moveTo(-.22,.22);pointer.lineTo(.22,.22);pointer.lineTo(0,-.24);pointer.closePath();
    const m=new T.Mesh(new T.ExtrudeGeometry(pointer,{depth:.09,bevelEnabled:true,bevelSize:.035,bevelThickness:.035,bevelSegments:2}),new T.MeshStandardMaterial({color:0xc24165}));
    m.position.set(0,4.21,.41);m.scale.setScalar(.89);root.add(m);
    this.pointer=m;
    for(let i=0;i<24;i++){
      const a=i*tau/24;
      orb(i%2?0xffedca:0xff9c71,1.72*Math.sin(a),1.72*Math.cos(a),.212,.04,.04,.029,hub);
    }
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
      const wedge=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.055,bevelEnabled:false}),new T.MeshStandardMaterial({color:colors[i]}));
      wedge.position.z=.122;sector.add(wedge);
      const canvas=document.createElement('canvas');canvas.width=320;canvas.height=290;
      const ctx=canvas.getContext('2d'),texture=new T.CanvasTexture(canvas);
      texture.colorSpace=T.SRGBColorSpace;
      const badge=new T.Mesh(new T.PlaneGeometry(.95,.86),new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false}));
      badge.position.set(0,1.08,.216);sector.add(badge);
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
    if(this.stage!=='spinning')return null;
    this.spinTime=Math.min(3,this.spinTime+dt);
    const u=reduced?1:this.spinTime/3;
    const angle=(tau*4+this.winner*tau/this.choices.length)*(1-(1-u)**4);
    this.face.rotation.z=angle;
    this.pointer.rotation.z=reduced?0:.1*Math.sin(angle*6)*(1-u);
    for(const [i,sector] of this.sectors.children.entries()){
      sector.children[1].rotation.z=-(angle+sector.rotation.z);
      sector.children[0].material.emissive?.setHex(u===1&&i===this.winner?0x7b4a16:0x000000);
    }
    if(u<1)return null;
    this.stage='complete';return this.choices[this.winner];
  }
}
