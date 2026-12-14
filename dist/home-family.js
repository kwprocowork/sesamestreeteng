import {diningApproaches} from './home-dining.js?v=159';
import {sculptAdultParent} from './adult-parent-features.js?v=104';
import * as THREE from './assets/three.module.js';
import {ActivityCamera} from './schoolbus/activity-camera.js?v=104';
import {schoolBox} from './schoolbus/core.js?v=104';
import {detailTexture} from './graphics.js?v=104';
import {findWorldRoute} from './town-navigation.js?v=104';
export const FAMILY_CHATS={
 mama:[{model:'Hello, Mama! How are you?',reply:'Hello, my little one! I am happy to see you. How are you feeling today?'},{model:'Mama, what are you doing?',reply:'I am looking after our lovely home. Would you like to play with me?'},{model:'Mama, may I have some milk, please?',reply:'Yes, of course. You can choose milk from our fridge. Remember to say thank you!'},{model:'Mama, I like this toy.',reply:'What a lovely toy! Tell me what it can do.'},{model:'Mama, can we read a book?',reply:'Yes! Let us look at a story together. What can you see in the pictures?'}],
 papa:[{model:'Hello, Papa! How are you?',reply:'Hello, my little one! I am glad to see you. Tell me about your day.'},{model:'Papa, what are you doing?',reply:'I am taking a little walk around our home. Shall we play together?'},{model:'Papa, look at my toy!',reply:'That looks fun! What colour is it? Show me how you play with it.'},{model:'Papa, can you help me, please?',reply:'Of course I can help. We can try together. What would you like to do?'},{model:'Papa, I am ready for an adventure.',reply:'Wonderful! Enjoy your adventure, and tell us about it when you come home.'}]
};
export const FAMILY_LINES={near:'Walk over to Mama or Papa, or tap their name above the scene. You can have a little chat together.',waiting:'Let us finish this activity first. Mama and Papa will be happy to chat in a moment.',encourage:'Your turn. Say the sentence out loud, or tell your parent something of your own.',walking:'Let us walk over and say hello.'};
const stops=[[-4.35,2.3],[-.4,-2.2],[-5.65,-1.8],[-3.40,-3.50],[0,-4.75],[2.6,-3.2],[0,5.8],[-5.4,3.6],[-2.4,6.8],[.1,6.9]];
const bounds={left:-13.4,right:13.4,top:-7.10,bottom:9.62};
// Invented, playful grown-up variants for this game; they are not claims about canonical families.
export class HomeFamily{
 constructor(town,kit){this.town=town;this.kit=kit;this.root=new THREE.Group();this.root.name='Home family';this.root.userData.homeFamily=true;town.house.add(this.root);this.view=new ActivityCamera();this.parents=[];this.character='';this.approaching=null;this.time=0;}
 setCharacter(spec){if(!spec||this.character===spec.name)return false;for(const e of this.parents){e.g.removeFromParent();for(const m of e.owned)m.dispose();}this.parents=[];this.departure=null;this.clearance=.8;this.character=spec.name;this.approaching=null;
  for(const [i,role]of ['mama','papa'].entries()){const g=this.kit.puppet(spec);sculptAdultParent(g,spec,role);const owned=new Set(g.userData.familyOwnedMaterials||[]);g.traverse(o=>{if(o.isMesh&&o.material){if(o.material.vertexColors||o.material.isMeshPhysicalMaterial)owned.add(o.material);}});g.name=(i?'Papa':'Mama')+' · '+spec.name+' family';g.userData.neighbour=i;g.userData.homeParent=role;g.userData.adultVariant=true;g.scale.setScalar(i?1.25:1.19);const outfit=new THREE.Group();outfit.name=i?'Papa cardigan':'Mama apron';g.add(outfit);const material=new THREE.MeshStandardMaterial({color:i?0x759aab:0xeab6a4,roughness:.88,bumpMap:detailTexture('cloth'),bumpScale:.015});owned.add(material);const box=(w,h,d,x,y,z,m=material)=>{const q=new THREE.Mesh(schoolBox(w,h,d),m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;outfit.add(q);return q;};const trunk=spec.name==='Snuffleupagus';if(trunk){outfit.position.set(0,.1,-.3);box(1.2,.6,1.6,0,1.6,0);}
  else{const garment=new THREE.Mesh(i?new THREE.SphereGeometry(1,24,16):new THREE.CylinderGeometry(.42,.61,1.05,24),material);garment.position.set(0,i?1.02:.93,0);if(i)garment.scale.set(.58,.66,.43);garment.castShadow=garment.receiveShadow=true;outfit.add(garment);if(i){box(.13,.9,.04,0,1.04,.49);for(const side of [-1,1])box(.27,.24,.07,side*.27,.77,.49);}else{box(.16,.47,.065,-.23,1.52,.35);box(.16,.47,.065,.23,1.52,.35);box(.48,.28,.07,0,.83,.49);}const trim=new THREE.MeshStandardMaterial({color:0xffe7c1,roughness:.7});owned.add(trim);for(let j=0;j<3;j++)box(.055,.055,.025,0,.9+j*.18,.49,trim);}
  // Familiar facial identity is retained. Adult clothes and a softer, broader silhouette distinguish the parents.
  const envelope=new THREE.Box3().setFromObject(g),radius=Math.max(.8,Math.abs(envelope.min.x),Math.abs(envelope.max.x),Math.abs(envelope.min.z),Math.abs(envelope.max.z))+.08;const e={radius,g,pos:g.position,yaw:i?-1:1,parentRole:role,identity:{name:i?'Papa':'Mama'},owned,wait:2+i*3,route:null,step:0,walkT:0,talkIndex:-1};e.pos.set(...[stops[i][0],0,stops[i][1]]);g.rotation.y=e.yaw;this.root.add(g);this.parents.push(e);this.clearance=Math.max(this.clearance,radius);
  }return true;
 }
 safe(x,z,clearance=this.clearance||.8){if(x<-10.7&&z<-1.8)return false;const walk=(a,b)=>this.town.canWalk(a,b,'house');for(let i=0;i<8;i++){const a=i*Math.PI/4;if(!walk(x+Math.sin(a)*clearance,z+Math.cos(a)*clearance))return false;}return walk(x,z);}
 route(start,end){return findWorldRoute([start.x,start.z],[end.x,end.z],bounds,(x,z)=>this.safe(x,z));}
 approach(player,index){const e=this.parents[index];if(!e)return null;const delta=player.clone().sub(e.pos).setY(0).normalize();for(const r of [Math.max(2.8,e.radius+1.2),Math.max(3.3,e.radius+1.7),Math.max(3.8,e.radius+2.2)])for(const turn of [0,.6,-.6,1.2,-1.2]){const dir=delta.clone().applyAxisAngle(new THREE.Vector3(0,1,0),turn),end=e.pos.clone().addScaledVector(dir,r);const path=findWorldRoute([player.x,player.z],[end.x,end.z],bounds,(x,z)=>this.town.canWalk(x,z,'house'));if(path)return path;}return null;}
 releaseChair(e){
  const chair=e.chair;
  if(!chair)return;
  if(chair.sitAge!==null)e.pos.copy(chair.approach);
  e.chair=null;
  e.route=null;
  e.wait=1;
  for(const [i,leg] of (e.g.userData.legs||[]).entries()){
    const base=chair.legHeights?.[i];
    if(base!==undefined)leg.position.y=base;
    leg.rotation.x=0;
  }
  e.pos.y=0;
 }
 chairApproach(e,seat,player){
  const centre=new THREE.Vector3(seat.x,0,seat.z);
  const distance=e.radius+.99;
  const start=e.pos.clone();
  const squeezed=!this.safe(start.x,start.z);
  const passable=(x,z)=>this.safe(x,z,squeezed&&Math.hypot(x-start.x,z-start.z)<1.85?.39:undefined);
  const playerPosition=player?.position.clone();
  const radius=e.radius+1.03;
  const routeable=(x,z)=>passable(x,z)&&(!playerPosition||Math.hypot(x-playerPosition.x,z-playerPosition.z)>radius);
  const targets=seat.dining?diningApproaches(seat,distance):
    [0,.77,-.77,Math.PI/2,-Math.PI/2,Math.PI].map(offset=>[
      centre.x+Math.sin(seat.yaw+offset)*distance,centre.z+Math.cos(seat.yaw+offset)*distance
    ]);
  for(const [x,z] of targets){
    const approach=new THREE.Vector3(x,0,z);
    if(!this.safe(approach.x,approach.z))continue;
    const route=findWorldRoute([start.x,start.z],[approach.x,approach.z],bounds,routeable);
    if(route)return {seat,route,approach,passable,step:1,sitAge:null,arrive:null,blockedTime:0};
  }
  return null;
 }
 syncChairs(player){
  const seats=this.town.livingChairs||[];
  for(const e of this.parents){
    const chair=e.chair;
    if(chair&&!seats.some(s=>s.id===chair.seat.id&&s.x===chair.seat.x&&s.z===chair.seat.z&&s.yaw===chair.seat.yaw)){
      this.releaseChair(e);
    }
  }
  if(!seats.length||this.time<(this.nextSeatCheck??0))return;
  this.nextSeatCheck=this.time+.75;
  for(const seat of seats){
    if(seat.id===this.town.playerDiningSeat||this.parents.some(parent=>parent.chair?.seat.id===seat.id))continue;
    const waiting=this.parents.filter(parent=>!parent.chair&&parent!==this.departure?.parent&&(!seat.dining||this.time>=(parent.diningUntil??(parent.parentRole==='mama'?4:9))))
      .sort((a,b)=>Math.hypot(a.pos.x-seat.x,a.pos.z-seat.z)-Math.hypot(b.pos.x-seat.x,b.pos.z-seat.z));
    for(const parent of waiting){
      const chair=this.chairApproach(parent,seat,player);
      if(!chair)continue;
      parent.chair=chair;
      parent.route=null;
      break;
    }
  }
 }
 approachForDeparture(player,dt,reduced){
  if(!this.departure){
   const ordered=[...this.parents].sort((a,b)=>a.pos.distanceToSquared(player.position)-b.pos.distanceToSquared(player.position));
   if(!ordered.length)return null;
   const parent=ordered[0];this.releaseChair(parent);parent.route=null;
   this.departure={parent,route:null,previous:null,refresh:0,elapsed:0};
  }
  const d=this.departure,e=d.parent,other=this.parents.find(p=>p!==e);
  const distance=e.pos.distanceTo(player.position);
  e.g.rotation.y=e.yaw=Math.atan2(player.position.x-e.pos.x,player.position.z-e.pos.z);
  d.elapsed+=dt;
  if(distance<3.85||d.elapsed>=9){
   e.g.userData.legs?.forEach(leg=>leg.rotation.x=0);
   return e;
  }
  d.refresh-=dt;
  if(d.refresh<=0&&(!d.route||!d.previous||d.previous.distanceToSquared(player.position)>2)){
   d.previous=player.position.clone();d.refresh=.65;
   const facing=Math.atan2(e.pos.x-player.position.x,e.pos.z-player.position.z);
   const safe=(x,z)=>this.safe(x,z,e.radius)&&
    (!other||Math.hypot(x-other.pos.x,z-other.pos.z)>e.radius+.7)&&
    Math.hypot(x-player.position.x,z-player.position.z)>2.45;
   d.route=null;
   for(const angle of [0,.70,-.70,1.45,-1.45,Math.PI]){
    const yaw=facing+angle,x=player.position.x+3.35*Math.sin(yaw),z=player.position.z+3.35*Math.cos(yaw);
    if(!safe(x,z))continue;
    const route=findWorldRoute([e.pos.x,e.pos.z],[x,z],bounds,safe);
    if(route?.length>1){d.route=route.slice(1);break;}
   }
  }
  const next=d.route?.[0];
  if(next){
   const dx=next[0]-e.pos.x,dz=next[1]-e.pos.z,length=Math.hypot(dx,dz);
   if(length<.12)d.route.shift();
   else{
    const movement=Math.min(length,dt*2.6)/length,x=e.pos.x+dx*movement,z=e.pos.z+dz*movement;
    if(this.safe(x,z,e.radius)&&Math.hypot(x-player.position.x,z-player.position.z)>2.45&&
       (!other||Math.hypot(x-other.pos.x,z-other.pos.z)>e.radius+.7)){
     e.pos.set(x,0,z);e.g.rotation.y=e.yaw=Math.atan2(dx,dz);e.walkT+=dt*8;
     e.g.userData.legs?.forEach((leg,i)=>leg.rotation.x=reduced?0:Math.sin(e.walkT+i*Math.PI)*.24);
    }else d.route=null;
   }
  }
  if(!d.route?.length)d.route=null;
  return null;
 }
 resetSeating(){
  for(const e of this.parents)this.releaseChair(e);
  this.nextSeatCheck=0;
 }
 tickChair(e,dt,t,player,{reduced,talking,speaking,activeProp,approaching}){
  const chair=e.chair;
  if(chair.seat.dining&&chair.sitAge!==null&&this.time>=chair.leaveAt&&!talking&&!approaching&&
     chair.approach.distanceTo(player.position)>e.radius+1){
    this.releaseChair(e);
    e.diningUntil=this.time+10+Math.random()*8;
    e.wait=1;
    return;
  }
  if(chair.sitAge===null){
    if(talking===e||approaching||activeProp)return;
    const nextPoint=chair.route[chair.step];
    if(nextPoint){
      const delta=new THREE.Vector3(nextPoint[0]-e.pos.x,0,nextPoint[1]-e.pos.z);
      const distance=delta.length();
      if(distance>.12){
        const move=e.pos.clone().addScaledVector(delta,Math.min(distance,dt*1.85)/distance);
        if(move.distanceTo(player.position)<e.radius+1.03){
          chair.blockedTime+=dt;
          if(chair.blockedTime>.55)this.releaseChair(e);
          return;
        }
        chair.blockedTime=0;
        const neighbour=this.parents.find(parent=>parent!==e);
        if(neighbour?.chair?.sitAge===null&&move.distanceTo(neighbour.pos)<Math.max(.9,e.radius*.75)){
          if(neighbour.chair.seat.id<chair.seat.id){this.releaseChair(e);return;}
        }
        if(!chair.passable(move.x,move.z)){this.releaseChair(e);return;}
        e.pos.copy(move);e.yaw=Math.atan2(delta.x,delta.z);e.g.rotation.y=e.yaw;
        e.walkT+=dt*6;
        e.g.userData.legs?.forEach((leg,i)=>{leg.rotation.x=reduced?0:Math.sin(e.walkT+i*Math.PI)*.27;});
        e.g.userData.arms?.forEach((arm,i)=>{arm.rotation.x=reduced?0:-.14+Math.sin(e.walkT+i*Math.PI)*.31;});
        return;
      }
      chair.step++;
      if(chair.step<chair.route.length)return;
    }
    chair.sitAge=0;
    chair.leaveAt=this.time+6+Math.random()*6;
    chair.arrive=e.pos.clone();
    chair.yaw=e.yaw;
    chair.legHeights=(e.g.userData.legs||[]).map(leg=>leg.position.y);
  }
  chair.sitAge=Math.min(.57,chair.sitAge+dt);
  const weight=reduced?1:THREE.MathUtils.smoothstep(chair.sitAge,0,.57);
  const {x,z,yaw}=chair.seat;
  e.pos.set(THREE.MathUtils.lerp(chair.arrive.x,x,weight),-.055*weight,
    THREE.MathUtils.lerp(chair.arrive.z,z,weight));
  const turn=yaw-chair.yaw;
  e.yaw=chair.yaw+Math.atan2(Math.sin(turn),Math.cos(turn))*weight;
  e.g.rotation.y=e.yaw;
  const snuffy=e.g.userData.spec?.name==='Snuffleupagus';
  e.g.userData.legs?.forEach((leg,i)=>{
    leg.position.y=chair.legHeights[i]+(snuffy?.13:.29)*weight;
    leg.rotation.x=-(snuffy?.66:1.37)*weight;
  });
  e.g.userData.arms?.forEach((arm,i)=>{
    arm.rotation.x=-.49*weight;
    arm.rotation.z=(i?1:-1)*(.16+.12*weight);
  });
  const mouth=e.g.userData.mouth;
  if(mouth)mouth.scale.y=talking===e&&speaking&&!reduced?.8+Math.abs(Math.sin(t*10))*.3:1;
 }
 tick(dt,t,player,{paused=false,reduced=false,talking=null,speaking=false,activeProp=false}={}){if(paused)return;this.time+=dt;this.syncChairs(player);for(const [i,e]of this.parents.entries()){
   if(e===this.departure?.parent&&e!==talking)continue;
   if(e.chair){this.tickChair(e,dt,t,player,{reduced,talking,speaking,activeProp,approaching:this.approaching===i});continue;}
   let moving=false;const near=e.pos.distanceTo(player.position)<3.6,busy=talking===e||this.approaching===i||activeProp&&e.pos.distanceTo(player.position)<6;
   if(!busy&&!near){e.wait-=dt;if(!e.route&&e.wait<=0){const target=stops[Math.floor(Math.random()*stops.length)],route=this.route(e.pos,new THREE.Vector3(target[0],0,target[1]));e.wait=3+Math.random()*5;if(route&&route.length>1){e.route=route;e.step=1;}}if(e.route){const [x,z]=e.route[e.step],delta=new THREE.Vector3(x-e.pos.x,0,z-e.pos.z),distance=delta.length();if(distance<.12){e.step++;if(e.step>=e.route.length)e.route=null;}else{const next=e.pos.clone().addScaledVector(delta,Math.min(distance,dt*.95)/distance),other=this.parents[1-i];if(this.safe(next.x,next.z)&&next.distanceTo(player.position)>Math.max(2.6,e.radius+1)&&(!other||next.distanceTo(other.pos)>e.radius+other.radius+.15)){e.pos.copy(next);const yaw=Math.atan2(delta.x,delta.z);e.yaw+=Math.atan2(Math.sin(yaw-e.yaw),Math.cos(yaw-e.yaw))*Math.min(1,dt*5);moving=true;}else{e.route=null;e.wait=2;}}}}
   if(busy||near){const yaw=Math.atan2(player.position.x-e.pos.x,player.position.z-e.pos.z);e.yaw+=Math.atan2(Math.sin(yaw-e.yaw),Math.cos(yaw-e.yaw))*Math.min(1,dt*4);}e.g.rotation.y=e.yaw;e.walkT+=moving?dt*5:0;const arms=e.g.userData.arms||[],legs=e.g.userData.legs||[];for(const [j,a]of arms.entries()){a.rotation.x=moving&&!reduced?Math.sin(e.walkT+j*Math.PI)*.35:Math.sin(t*1.3+j)*.025;a.rotation.z=talking===e&&j===1?-.65:(j===0?-.22:.22);}for(const [j,l]of legs.entries())l.rotation.x=moving&&!reduced?Math.sin(e.walkT+j*Math.PI)*.24:0;const mouth=e.g.userData.mouth;if(mouth)mouth.scale.y=talking===e&&speaking&&!reduced?.8+Math.abs(Math.sin(t*10))*.3:1;e.pos.y=moving&&!reduced?Math.abs(Math.sin(e.walkT))*.025:0;
  }}
 camera(camera,player,e,position,look){const roots=this.town.house.children.filter(o=>o!==this.root).flatMap(o=>o.userData.homeDepth?o.children:[o]);roots.push(...this.parents.map(p=>p.g));this.town.house.updateMatrixWorld(true);this.view.prepare(roots,player,[e.g]);const preferred=player.position.clone().lerp(e.pos,.5).add(new THREE.Vector3(3,3,8));this.view.solve(camera,preferred,look,position,{key:e.parentRole,elevations:[.14,.24,.36,.48],preferredElevation:.2});}
 nextChat(e,random=Math.random){const lines=FAMILY_CHATS[e.parentRole];if(!e.chatBag?.length)e.chatBag=lines.map((_,i)=>i);let n=Math.min(e.chatBag.length-1,Math.floor(random()*e.chatBag.length));if(e.chatBag[n]===e.talkIndex&&e.chatBag.length>1)n=(n+1)%e.chatBag.length;e.talkIndex=e.chatBag.splice(n,1)[0];return lines[e.talkIndex];}
}
