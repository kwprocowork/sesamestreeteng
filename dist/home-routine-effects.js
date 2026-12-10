import * as T from './assets/three.module.js';
import {schoolBox,schoolMaterial as M} from './schoolbus/core.js?v=104';

export class HomeRoutineEffects{
  constructor(rooms){
    this.nap=new T.Group();this.bath=new T.Group();
    this.nap.name='Quilt and sleepy stars';this.bath.name='Bubble bath ripples and splashes';
    rooms.bedroom.add(this.nap);rooms.wash.add(this.bath);
    const bubble=new T.SphereGeometry(1,12,8);
    const splashColors=[0xd4f8ff,0x88d8e9,0xbce7ec,0xfffaec];
    this.drops=Array.from({length:20},(_,i)=>{
      const m=new T.Mesh(bubble,new T.MeshPhysicalMaterial({color:splashColors[i%4],transparent:true,opacity:.72,roughness:.17,clearcoat:.8,depthWrite:false}));
      this.bath.add(m);return m;
    });
    this.ripples=Array.from({length:3},()=>{
      const m=new T.Mesh(new T.RingGeometry(.84,.94,36),new T.MeshBasicMaterial({color:0xc0f8fc,transparent:true,side:T.DoubleSide,depthWrite:false}));
      m.rotation.x=-Math.PI/2;m.position.set(-15.2,1.72,-7.88);this.bath.add(m);return m;
    });
    this.quilt=new T.Group();this.nap.add(this.quilt);
    this.quilt.position.set(15.45,1.03,-9.30);
    for(let i=0;i<7;i++)for(let j=0;j<3;j++){
      const p=new T.Mesh(schoolBox(.76,.103,.303),M([0x87bfae,0xaad5c2,0xe8daba,0xa5c3dd][(i+j*2)%4]));
      p.position.set((j-1)*.748,.24*(1-Math.abs(j-1)*.58),(i-3)*.29);
      p.castShadow=p.receiveShadow=true;this.quilt.add(p);
    }
    this.stars=Array.from({length:5},()=>{
      const shape=new T.Shape();
      for(let j=0;j<10;j++){
        const angle=j*Math.PI/5, r=j%2?.045:.135;
        const x=Math.cos(angle)*r,y=Math.sin(angle)*r;
        if(j===0)shape.moveTo(x,y);else shape.lineTo(x,y);
      }
      shape.closePath();
      const star=new T.Mesh(new T.ShapeGeometry(shape),new T.MeshBasicMaterial({color:0xffe1a4,transparent:true,side:T.DoubleSide,depthWrite:false}));
      this.nap.add(star);return star;
    });
    this.hide();
  }
  hide(){this.nap.visible=this.bath.visible=false;}
  bubbles(time,amount,reduced){
    this.bath.visible=amount>.02;
    for(const [i,m] of this.drops.entries()){
      const phase=(time*(reduced?.26:.65)+i*.163)%1,angle=i*2.4;
      const rising=i%4===0;
      const height=rising?phase*(reduced?.34:1.52):4*phase*(1-phase)*(reduced?.14:.55+i%4*.12);
      m.position.set(-15.2+Math.cos(angle)*(.65+phase*.58),1.65+height,-7.91+Math.sin(angle)*(.38+phase*.52));
      m.scale.setScalar((.058+i%4*.032)*amount*(1+phase*.25));
      m.material.opacity=amount*(1-phase)*.85;
    }
    for(const [i,m] of this.ripples.entries()){
      const spread=(time*.63+i/3)%1;
      m.scale.set(1.2*spread,.78*spread,1);
      m.material.opacity=amount*(1-spread)*.7;
    }
  }
  sleepy(time,tucked,reduced,camera){
    this.nap.visible=tucked>.01;
    this.quilt.scale.z=Math.max(.035,tucked);
    this.quilt.position.y=1.04+.09*tucked+(reduced?0:Math.sin(time*3.2)*.028*tucked);
    for(const [i,star] of this.stars.entries()){
      const phase=(time*.43+i*.20)%1;
      star.position.set(16.34+i*.12,1.52+phase*(reduced?.33:1.29),-11.44+phase*.38);
      star.quaternion.copy(camera.quaternion);
      star.scale.setScalar(.5+phase*.8);
      star.material.opacity=tucked*Math.sin(Math.PI*phase);
    }
  }
}
