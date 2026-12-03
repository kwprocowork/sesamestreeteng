import {stageBeat} from './stage-motion.js?v=104';
import {SchoolTHREE as T,schoolMaterial,schoolBox} from './core.js?v=104';
import {TransportationWorld} from '../transportation.js?v=104';
export const MUSEUM_ID='mac-e5ffd6e65424dd64';
export const MUSEUM_WELCOME='Little child. Welcome to our transportation museum. Explore freely to learn more about transportation.';
export const MUSEUM_TRANSPORTS=[
 {word:'train',source:0,clue:'Listen to the whistle. It has many wheels and runs on tracks. What is it?',description:'It is fast.',sound:'whistle'},
 {word:'bus',source:1,clue:'Listen to the engine. It has big wheels and carries many people on the road. What is it?',description:'It is yellow.',sound:'engine'},
 {word:'bicycle',source:2,clue:'Listen to the bell. It has two wheels. You push its pedals with your feet. What is it?',description:'It has two wheels.',sound:'bell'},
 {word:'boat',source:3,clue:'Listen to the horn and water. It floats and carries people across the water. What is it?',description:'It goes on water.',sound:'horn'},
 {word:'airplane',source:4,clue:'Listen to the rushing air. It has wings and travels high in the sky. What is it?',description:'It can fly.',sound:'air'}
];
export const MUSEUM_LINES=[MUSEUM_WELCOME,'Listen carefully. What could be under this cloth?','The cloth is lifting. Watch it move!','What can you tell me about it? Say one thing.','Lovely describing! Choose another yellow spot.','You explored four exhibits. Tell your grown-up about your favourite.',...MUSEUM_TRANSPORTS.flatMap(t=>[t.clue,'This is a '+t.word+'.',t.description])];
let previous='';
export function museumLessons(random=Math.random){const pool=[...MUSEUM_TRANSPORTS];for(let i=pool.length-1;i>0;i--){const j=Math.min(i,Math.floor(random()*(i+1)));[pool[i],pool[j]]=[pool[j],pool[i]];}let choice=pool.slice(0,4);if(choice.map(t=>t.word).join()===previous)choice=[choice[1],choice[2],choice[3],choice[0]];previous=choice.map(t=>t.word).join();return choice.map((t,i)=>({...t,kind:'museum',name:'Mystery exhibit '+String.fromCharCode(65+i),sentence:'This is a '+t.word+'.',action:'Listen and guess',narration:t.clue}));}
let source;
export function museumExhibit(data,kit){source??=new TransportationWorld(new T.Group(),kit);const g=new T.Group();g.name=data.name;const vehicle=source.routes[data.source].toy.clone(true);vehicle.position.set(0,.35,0);vehicle.scale.setScalar(data.source===0?1.55:2.5);vehicle.visible=false;g.add(vehicle);
 const base=new T.Mesh(schoolBox(6,.35,6),schoolMaterial(0xd8b773));base.position.y=.18;base.receiveShadow=true;g.add(base);
 const clothGeo=new T.SphereGeometry(1,32,16,0,Math.PI*2,0,Math.PI/2),pos=clothGeo.attributes.position;
 for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),fold=1+.045*Math.sin(Math.atan2(z,x)*16);pos.setXYZ(i,x*2.8*fold,y*2.5+.35,z*2.8*fold);}clothGeo.computeVertexNormals();
 const cloth=new T.Mesh(clothGeo,new T.MeshStandardMaterial({color:0x171b2c,roughness:.96,side:T.DoubleSide}));cloth.castShadow=cloth.receiveShadow=true;g.add(cloth);g.museum={vehicle,cloth,clothRest:new Float32Array(clothGeo.attributes.position.array),home:vehicle.position.clone(),revealed:false,data};return g;}
export function animateMuseum(model,u,{reduced=false,result=false}={}){const m=model.museum;if(!m)return;const {vehicle,cloth,home,data}=m;vehicle.position.copy(home);vehicle.rotation.set(0,0,0);
 if(result){cloth.visible=false;vehicle.visible=true;vehicle.position.y+=reduced?0:stageBeat('nod',u)*.035;return;}
 const lift=reduced?1:stageBeat('open',Math.min(1,u*1.5));cloth.visible=lift<.98;cloth.position.y=lift*3.8;cloth.scale.set(1-lift*.12,1,1-lift*.12);cloth.rotation.z=reduced?0:stageBeat('sway',u)*.06;const positions=cloth.geometry.attributes.position;for(let i=0;i<positions.count;i++){const j=i*3,x=m.clothRest[j],y=m.clothRest[j+1],z=m.clothRest[j+2],flutter=reduced?0:Math.sin(Math.atan2(z,x)*8+u*9)*Math.sin(lift*Math.PI)*.09;positions.setXYZ(i,x*(1+flutter),y+flutter*.4,z*(1+flutter));}positions.needsUpdate=true;cloth.geometry.computeVertexNormals();vehicle.visible=lift>=.45;const t=Math.max(0,(u-.3)/.7),s=reduced?0:stageBeat('return',t);
 if(data.word==='airplane'){vehicle.position.y+=reduced?.6:s*1.8;vehicle.position.z-=reduced?0:s*1.5;vehicle.rotation.z=reduced?0:stageBeat('sway',t)*.07;}
 else if(data.word==='boat'){vehicle.position.x+=reduced?0:s*1.4;vehicle.rotation.z=reduced?0:stageBeat('sway',t)*.045;}
 else{vehicle.position.z-=reduced?0:s*2;vehicle.rotation.y=reduced?0:stageBeat('sway',t)*.025;}
 if(u>=1){cloth.visible=false;vehicle.visible=true;vehicle.position.copy(home);vehicle.rotation.set(0,0,0);m.revealed=true;}
}
// Original synthesized museum effects; speech remains in the shared narrator.
export class MuseumSounds{
 constructor(){this.nodes=[];}
 stop(){for(const n of this.nodes){try{n.stop();}catch{}}this.nodes=[];}
 play(kind,enabled=true){this.stop();if(!enabled)return;const C=globalThis.AudioContext||globalThis.webkitAudioContext;if(!C)return;try{this.ctx??=new C();this.ctx.resume()?.catch(()=>{});const ctx=this.ctx,now=ctx.currentTime;
  const tone=(frequency,start,length,gain=.09,type='sine')=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=frequency;g.gain.setValueAtTime(.001,now+start);g.gain.exponentialRampToValueAtTime(gain,now+start+.035);g.gain.exponentialRampToValueAtTime(.001,now+start+length);o.connect(g);g.connect(ctx.destination);o.start(now+start);o.stop(now+start+length+.02);o.onended=()=>{o.disconnect();g.disconnect();};this.nodes.push(o);};
  if(kind==='bell'){tone(1450,0,.65);tone(1900,.12,.6);tone(1450,.8,.65);}
  else if(kind==='whistle'){for(const f of[540,675,810])tone(f,0,.7,.035);for(const f of[540,675,810])tone(f,1,.6,.035);}
  else if(kind==='horn'){tone(150,0,1.7,.08);tone(225,0,1.7,.035);}
  else if(kind==='engine'){for(let i=0;i<14;i++)tone(65+i*3,i*.1,.17,.07,'triangle');}
  else{const length=ctx.sampleRate*1.8,b=ctx.createBuffer(1,length,ctx.sampleRate),v=b.getChannelData(0);for(let i=0;i<length;i++)v[i]=(Math.random()*2-1)*Math.sin(i/length*Math.PI)*.07;const n=ctx.createBufferSource();n.buffer=b;n.connect(ctx.destination);n.onended=()=>n.disconnect();n.start();this.nodes.push(n);}
 }catch{/* Captions and repeat remain available if device audio is blocked. */}}
}
