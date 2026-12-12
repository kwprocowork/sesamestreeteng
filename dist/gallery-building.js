import * as T from './assets/three.module.js';
import {townSign} from './town-architecture.js?v=122';
export function buildVideoGalleryFacade(p,g,box,{marqueeOnly=false}={}){const {x,z,width:w,depth:d}=p,front=z+d/2;
 if(marqueeOnly){
   for(const side of [-1,1])townSign(side<0?'ART · MUSIC':'BOOKS · PLAY',x+side*4.1,2.0,front+.35,2.3,g,box,{green:true});
   for(let i=0;i<13;i++){
     const lamp=new T.Mesh(new T.SphereGeometry(.074,8,6),new T.MeshStandardMaterial({
       color:0xffdd9b,emissive:0xffbb64,emissiveIntensity:.30
     }));
     lamp.position.set(x+(i-6)*.40,3.16,front+1.51);
     g.add(lamp);
   }
   return;
 }
 box(0x599ca7,x,3.4,z,w,6.8,d,g);box(0xa7dfdb,x,.35,z,w+.5,.7,d+.5,g);box(0x495b80,x,6.9,z,w+.8,.35,d+.6,g);box(0xe8b3cf,x,5.3,front+.6,w+.8,.35,2,g);box(0xf8d679,x,4.9,front+1.25,w+.6,.5,.28,g);
 for(const sx of[-1,1]){box(0xf4c879,x+sx*(w/2-.45),3.4,front+.15,.45,6.4,.25,g);box(0x314765,x+sx*4.25,2.8,front+.18,2.3,2.9,.14,g);townSign(sx<0?'ART • MUSIC':'BOOKS • PLAY',x+sx*4.25,2.8,front+.29,2,g,box);}
 box(0x30465d,x,1.9,front+.18,3,3.8,.18,g);box(0x83c7cf,x,2.2,front+.3,2.6,2.8,.08,g);box(0xf4d66b,x,1.9,front+.4,.08,3.7,.08,g);box(0xf4d66b,x+.65,1.65,front+.44,.12,.4,.08,g);
 townSign('VIDEO GALLERY',x,6.15,front+.4,w-.8,g,box,{green:true});
 for(let j=0;j<13;j++){const m=new T.Mesh(new T.SphereGeometry(.075,8,6),new T.MeshStandardMaterial({color:0xffe8a0,emissive:0xffb852,emissiveIntensity:.35}));m.position.set(x-w/2+j*w/12,4.87,front+1.42);g.add(m);}
 const reel=new T.Mesh(new T.CylinderGeometry(.95,.95,.22,40),new T.MeshStandardMaterial({color:0xf3d486}));reel.rotation.x=Math.PI/2;reel.position.set(x,8.2,z);g.add(reel);for(let i=0;i<5;i++){const a=i*Math.PI*2/5,m=new T.Mesh(new T.CircleGeometry(.19,16),new T.MeshStandardMaterial({color:0x496482}));m.position.set(x+Math.cos(a)*.55,8.2+Math.sin(a)*.55,z+.12);g.add(m);}
 box(0xe7c99d,x,.05,(front+p.lane)/2,3.2,.15,p.lane-front,g);
}
