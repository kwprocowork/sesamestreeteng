// Pointer events cover touch, pen and mouse. Two fingers can orbit and pinch together.
export function bindSceneGestures(canvas,{enabled=()=>true,manual=()=>{},rotate,zoom,tap,claim=()=>false,claimEvent=()=>{}}){
 const points=new Map();let pinched=false,claimed=null;
 canvas.style.touchAction='none';canvas.style.cursor='grab';
 const metric=()=>{const [a,b]=points.values();return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,span:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};};
 const reset=()=>{points.clear();claimed=null;pinched=false;canvas.style.cursor='grab';};
 canvas.addEventListener('pointerdown',e=>{if(!enabled()||(e.pointerType==='mouse'&&e.button!==0)||points.size>=2)return;e.preventDefault();
  if(!points.size)pinched=false;
  if(claimed!==null){claimEvent('cancel',e);claimed=null;}
  points.set(e.pointerId,{x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,moved:false});
  if(points.size===2){pinched=true;manual();}else if(claim(e))claimed=e.pointerId;
  canvas.setPointerCapture(e.pointerId);canvas.style.cursor='grabbing';
 });
 canvas.addEventListener('pointermove',e=>{const old=points.get(e.pointerId);if(!old)return;e.preventDefault();
  if(claimed===e.pointerId){old.x=e.clientX;old.y=e.clientY;claimEvent('move',e);return;}
  const before=points.size===2?metric():null,dx=e.clientX-old.x,dy=e.clientY-old.y;
  old.x=e.clientX;old.y=e.clientY;old.moved ||=Math.hypot(old.x-old.sx,old.y-old.sy)>=7;
  if(before){const after=metric();manual();rotate(after.x-before.x,after.y-before.y);zoom(before.span/after.span);}
  else if(old.moved){manual();rotate(dx,dy);}
 });
 const release=e=>{const p=points.get(e.pointerId);if(!p)return;
  if(claimed===e.pointerId){claimEvent(e.type==='pointerup'?'up':'cancel',e);claimed=null;p.moved=true;}
  const click=e.type==='pointerup'&&!pinched&&!p.moved&&Math.hypot(e.clientX-p.sx,e.clientY-p.sy)<7;
  points.delete(e.pointerId);if(!points.size)canvas.style.cursor='grab';
  // A remaining finger continues from its own position after a pinch, never jumps.
  if(click&&enabled())tap(e.clientX,e.clientY);
 };
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(ev,release);
 canvas.addEventListener('wheel',e=>{if(!enabled())return;e.preventDefault();manual();zoom(Math.exp(Math.sign(e.deltaY)*.075));},{passive:false});
 return {reset,get active(){return points.size>0;}};
}
