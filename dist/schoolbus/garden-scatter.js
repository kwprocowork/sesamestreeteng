import {wordPicture} from '../vocabulary.js?v=94';
import {SchoolTHREE as T,schoolBox,schoolMaterial} from './core.js?v=94';
const DISTRACTORS=['cat','dog','egg','fish','goat','hat','kite','lion','moon','nest','orange','pig','sun','train','umbrella','van','whale','zebra'];
export function gardenScatter(words,random=Math.random){
 const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 const starts=new Set(words.map(w=>w[0].toLowerCase()));
 const decoys=shuffle(DISTRACTORS.filter(w=>!starts.has(w[0])&&!words.includes(w))).slice(0,2);
 const slots=shuffle([-15,-7.5,0,7.5,15].flatMap(x=>[-22,-14,-6,3].filter(z=>!(x===0&&z>=-6)).map(z=>[x+(random()-.5)*1.1,z+(random()-.5)*1.1])));
 const pairs=words.map(word=>{const card=slots.pop();let i=slots.findIndex(p=>Math.hypot(p[0]-card[0],p[1]-card[1])>9);if(i<0)i=0;const object=slots.splice(i,1)[0];return {word,card,object};});
 return {pairs,decoys:decoys.map(word=>({word,position:slots.pop(),angle:(random()-.5)*.45}))};
}
export function gardenCard(word,kit){const g=new T.Group();g.name='Illustrated word card · '+word;g.userData.pairWord=word;g.userData.pairKind='card';const panel=new T.Mesh(schoolBox(4.8,2.3,.12),schoolMaterial(0xfff5da));panel.castShadow=true;g.add(panel);const stripe=new T.Mesh(schoolBox(4.55,.13,.14),schoolMaterial(0x83bba0));stripe.position.set(0,.98,0);g.add(stripe);const canvas=document.createElement('canvas');canvas.width=512;canvas.height=256;const ctx=canvas.getContext('2d'),texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;const draw=image=>{ctx.fillStyle='#fff5da';ctx.fillRect(0,0,512,256);ctx.fillStyle='#a7cfb5';ctx.fillRect(0,0,512,18);ctx.fillStyle='#294f50';ctx.textAlign='left';ctx.font='bold 42px sans-serif';ctx.fillText(word[0].toUpperCase(),24,68);ctx.textAlign='center';let size=62;while(size>38&&ctx.measureText(word).width>328){size-=2;ctx.font='bold '+size+'px sans-serif';}ctx.font='bold '+size+'px sans-serif';ctx.fillText(word,334,166);if(image)ctx.drawImage(image,20,91,138,138);texture.needsUpdate=true;};draw();if(typeof Image!=='undefined'){const image=new Image();image.onload=()=>draw(image);image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(wordPicture(word));}const face=new T.Mesh(new T.PlaneGeometry(4.6,2.16),new T.MeshBasicMaterial({map:texture}));face.position.z=.075;g.add(face);g.traverse(m=>{m.userData.pairWord=word;m.userData.pairKind='card';});return g;}
export function faceGardenCards(c,camera){for(const card of [...c.stations.filter(s=>s.g.pairCard.parent===s.prop).map(s=>s.g.pairCard),...(c.distractors||[])]){const p=card.getWorldPosition(new T.Vector3());card.lookAt(camera.position.x,p.y,camera.position.z);}}
export function scatterGarden(campus,kit){
 const plan=gardenScatter(campus.stations.map(s=>s.word));campus.gardenPlan=plan;
 campus.stations.forEach((s,i)=>{const p=plan.pairs[i];s.g.position.set(0,0,0);s.prop.position.set(0,0,0);const old=s.g.pairCard;old.removeFromParent();s.g.pairCard=gardenCard(s.word,kit);s.prop.add(s.g.pairCard);s.g.pairCard.position.set(p.card[0],1.2,p.card[1]);s.g.pairCard.rotation.y=(Math.random()-.5)*.4;s.model.position.set(p.object[0],0,p.object[1]);s.home.copy(s.model.position);s.point.set(p.card[0],0,p.card[1]+1.5);});
 campus.distractors=plan.decoys.map(d=>{const g=gardenCard(d.word,kit);g.position.set(d.position[0],1.2,d.position[1]);g.rotation.y=d.angle;g.userData.distractor=true;campus.root.add(g);return g;});
}
