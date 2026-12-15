import * as T from './assets/three.module.js';

// Enamel plaques use the same lettering and trim at door and street scale.
export function plaque(parent,text,x,y,z,width,height,inside=false){
 const home=text==='My House',store=text==='Sunny Day Store';
 const ink=home?'#973d38':store?'#14685b':inside?'#244e66':'#224a4b';
 const accent=home?'#f9bc5e':inside?'#f3ba69':'#ebac56';
 const w=Math.min(1792,Math.round(192*width/height)),h=192;
 if(typeof document==='undefined')return;
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
 const ctx=canvas.getContext('2d');
 if(!ctx)return;
 function pill(inset,fill){
  ctx.fillStyle=fill;
  if(!ctx.roundRect){ctx.fillRect(inset,inset,w-2*inset,h-2*inset);return;}
  ctx.beginPath();
  ctx.roundRect(inset,inset,w-2*inset,h-2*inset,(h-2*inset)*.43);
  ctx.fill();
 }
 pill(0,'#844e2e');pill(4,accent);pill(10,'#fff0c9');pill(14,ink);
 const mark=w/h>3.1&&ctx.arc;
 const offset=mark?126:0;
 if(mark){
  ctx.fillStyle=accent;ctx.beginPath();ctx.arc(95,96,59,0,Math.PI*2);ctx.fill();
  ctx.fillStyle=ink;
  if(home||inside){
   ctx.beginPath();ctx.moveTo(56,96);ctx.lineTo(95,60);ctx.lineTo(134,96);ctx.fill();
   ctx.fillRect(67,93,56,35);ctx.fillStyle=accent;ctx.fillRect(87,104,16,25);
  }else if(store){
   ctx.fillRect(66,85,58,44);ctx.strokeStyle=ink;ctx.lineWidth=7;
   ctx.beginPath();ctx.arc(95,85,16,Math.PI,2*Math.PI);ctx.stroke();
  }else{
   for(let i=0;i<6;i++){
    ctx.beginPath();ctx.arc(95+24*Math.cos(i*Math.PI/3),96+24*Math.sin(i*Math.PI/3),14,0,Math.PI*2);ctx.fill();
   }
   ctx.beginPath();ctx.arc(95,96,13,0,Math.PI*2);ctx.fill();
  }
 }
 const max=w-offset-86;
 let size=108;
 do{ctx.font='900 '+size+'px ui-rounded, "Trebuchet MS", system-ui, sans-serif';size-=2;}
 while(ctx.measureText(text).width>max&&size>22);
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fffae9';
 ctx.fillText(text,(w+offset)/2,93,max);
 const texture=new T.CanvasTexture(canvas);
 texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;
 const shape=new T.Shape(),r=height*.42,l=-width/2,b=-height/2;
 shape.moveTo(l+r,b);shape.lineTo(-l-r,b);shape.quadraticCurveTo(-l,b,-l,b+r);
 shape.lineTo(-l,-b-r);shape.quadraticCurveTo(-l,-b,-l-r,-b);
 shape.lineTo(l+r,-b);shape.quadraticCurveTo(l,-b,l,-b-r);
 shape.lineTo(l,b+r);shape.quadraticCurveTo(l,b,l+r,b);
 const trim=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.075,bevelSegments:2,bevelSize:.015,bevelThickness:.012,curveSegments:5}),
   new T.MeshStandardMaterial({color:0xc1874e,metalness:.26,roughness:.43}));
 trim.position.set(x,y,z-.047);trim.castShadow=true;trim.userData.privateGeometry=true;
 const face=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map:texture,alphaTest:.38,toneMapped:false}));
 face.position.set(x,y,z+.046);face.userData.privateGeometry=true;face.name=text+' enamel sign';
 parent.add(trim,face);
}
