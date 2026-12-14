import {advanceBookTime,bookLineAt} from '../sofa-picture-book.js?v=153';
import {fridgeDetails,sinkDetails} from './play-object-details.js?v=152';
import {makeToothbrush,animateToothbrushing} from './toothbrushing.js?v=125';
import {createBittenMeal,disposeBittenMeal,mealBiteCount} from './meal-bites.js?v=124';
import {createNativeNeighbour,animateActivityActor} from '../native-neighbours.js?v=104';
import {TownLife} from './town-life.js?v=150';
import {HomeFamily} from '../home-family.js?v=159';

import {neighbourIdentity,neighbourAppearance} from '../neighbour-life.js?v=104';
import {giveNeighbourJob,tickNeighbourJob,jobPose} from './neighbour-props.js?v=104';
import {MAT_WORLD,PLAYMAT_PLACEMENT,HOME_ROUTINES} from './layout.js?v=123';
import {ActivityCamera} from './activity-camera.js?v=104';
import {SchoolTHREE as THREE,schoolBox,schoolMaterial,schoolRod} from './core.js?v=104';
import {createSchoolPlaymat} from './playmat.js?v=123';
import {createSchoolBicycle,makeBicycleRack} from './bicycle.js?v=129';
import {createSchoolActor} from './actor.js?v=104';
import {CAMP,isCampPlay,tickCampPlay} from '../camp-living-room.js?v=159';
import {ROOM} from '../town-house.js?v=159';
import {HOME_FOODS} from '../home-meals.js?v=104';
import {WantWorld} from '../wants.js?v=104';
export const BICYCLE_DOCK={x:10.82,z:39.65,yaw:-.18};
const clearBicycleDock=(x,z)=>Math.hypot(x-BICYCLE_DOCK.x,z-BICYCLE_DOCK.z)>6.5;
const WASH_STEP_HEIGHT=.78;
export const SCHOOL_HOME_START=ROOM.start;
// The V69 map owns every destination; Schoolbus contributes rendering and props only.
export const SCHOOL_VENUES=[];
export class SchoolWorld{
 constructor(scene,town,kit){this.scene=scene;this.town=town;this.kit=kit;this.home=createSchoolPlaymat(town.house,{onSound:kit.onPlaymatTone,compact:true});const layout=PLAYMAT_PLACEMENT;this.home.root.position.set(layout.x,layout.y,layout.z);this.home.root.scale.setScalar(layout.scale);this.view=new ActivityCamera();this.home.root.name='Compact kitchen and animal playmat';this.street=new THREE.Group();this.street.name='Town bicycle and neighbours';this.districts=null;this.actorFactory=createSchoolActor(scene);this.activity=null;this.caption='';
 this.actor={g:new THREE.Group(),body:new THREE.Group(),armL:new THREE.Group(),armR:new THREE.Group(),legL:new THREE.Group(),legR:new THREE.Group(),pos:new THREE.Vector3(),yaw:0,pose:null,mv:0,walkT:0,waveT:0};this.actor.g.scale.setScalar(1.6);this.neighbours=[];this.homeDoor=new THREE.Vector3(...[ROOM.door[0],0,ROOM.door[1]]);this.fridgePoint=new THREE.Vector3(...HOME_ROUTINES.fridge.approach);this.washPoint=new THREE.Vector3(...HOME_ROUTINES.wash.approach);this.makeRoutines();this.depth=new THREE.Group();
 if(town.suite){town.suite.groups.wash.add(this.washRoot,this.brush,this.toothpaste);}
if(kit.puppet)this.family=new HomeFamily(town,kit);
 }
 toWorld(v){this.home.root.updateMatrixWorld(true);return this.home.root.localToWorld(v.clone());}
 local(v){this.home.root.updateMatrixWorld(true);return this.home.root.worldToLocal(v.clone());}
 inHome(p){return p.x>MAT_WORLD.left&&p.x<MAT_WORLD.right&&p.z>MAT_WORLD.back&&p.z<MAT_WORLD.front;}
 makeRoutines(){const {cube,orb,cyl,rod,labelBoard}=this.kit,g=new THREE.Group();g.name='Sesame home routines';this.town.house.add(g);const box=(c,x,y,z,w,h,d,p=g)=>cube(c,x,y,z,w,h,d,p);
 // Same hollow fridge, shelves and hinged leaf as Sesame's Little Playhouse.
 const mount=key=>{const cfg=HOME_ROUTINES[key],root=new THREE.Group();root.position.set(cfg.x,0,cfg.z);root.rotation.y=cfg.yaw;root.name='Wall-mounted '+key;g.add(root);return root;};this.routineRoot=g;const fridge=mount('fridge');this.fridgeRoot=fridge;box(0x91b7b9,0,1.8,-.6,2.4,3.6,.12,fridge);for(const x of[-1.2,1.2])box(0x91b7b9,x,1.8,0,.12,3.6,1.1,fridge);for(const y of[.08,1.02,1.97,3.6])box(0xe8f1da,0,y,0,2.4,.1,1.1,fridge);this.fridgeDoor=new THREE.Group();this.fridgeDoor.position.set(-1.25,0,.6);fridge.add(this.fridgeDoor);box(0xc6dbc9,1.25,1.8,0,2.5,3.6,.14,this.fridgeDoor);box(0xe7d194,2.1,1.8,.14,.08,.8,.1,this.fridgeDoor);
 this.food=new THREE.Group();fridge.add(this.food);this.fridgeFoods=new Map();for(const [i,f] of HOME_FOODS.entries()){const model=WantWorld.prototype.makeFood.call({kit:this.kit},f.word);model.position.set(i%2? .55:-.55,i<2?1.12:2.07,.08);model.scale.setScalar(.75);this.food.add(model);this.fridgeFoods.set(f.word,model);}this.meal=new THREE.Group();this.meal.visible=false;g.add(this.meal);labelBoard('Fridge',0,4.1,.8,2.3,fridge);fridgeDetails(fridge,this.fridgeDoor);
 const wash=mount('wash');this.washRoot=wash;box(0x91b7b9,0,1.15,0,2.6,2.3,1.35,wash);box(0xf5f8ef,0,2.33,0,2.8,.18,1.5,wash);const basin=new THREE.Mesh(new THREE.SphereGeometry(.6,24,12,0,Math.PI*2,0,Math.PI/2),schoolMaterial(0xc2e7e7));basin.rotation.x=Math.PI;basin.position.set(0,2.4,0);wash.add(basin);schoolRod(new THREE.Vector3(0,2.5,-.4),new THREE.Vector3(0,3.1,-.4),.07,schoolMaterial(0xced9dc),wash);schoolRod(new THREE.Vector3(0,3.1,-.4),new THREE.Vector3(0,3.1,0),.07,schoolMaterial(0xced9dc),wash);labelBoard('Washroom',0,4.1,.8,2.5,wash);sinkDetails(wash);
 const teeth=makeToothbrush(this.kit);this.brush=teeth.brush;this.toothpaste=teeth.paste;g.add(this.brush,this.toothpaste);this.water=[];for(let i=0;i<10;i++){const drop=orb(0x9ee9ff,0,2.7,0,.055,.09,.055,wash);drop.visible=false;this.water.push(drop);}
 }
 poseRig(player){if(player.userData.schoolBody)return player.userData.schoolBody;const rig=new THREE.Group();rig.name='Schoolbus activity body pose';rig.position.y=.43;for(const child of [...player.children])if(!player.userData.legs?.includes(child)){child.position.y-=.43;rig.add(child);}player.add(rig);player.userData.schoolBody=rig;return rig;}
 cancel(player){
  if(this.diningRest)this.stopDiningRest(player);
  if(this.activity==='camp-read'){
    const [x,z]=CAMP.read.approach;
    player.position.set(x,0,z);
  }
  this.setWashStep(false,player);this.fridgeSelecting=false;this.home.stop();this.activity=null;this.toyView=null;this.caption='';this.fridgeDoor.rotation.y=0;this.brush.visible=false;this.toothpaste.visible=false;this.meal.visible=false;this.food.visible=true;this.water.forEach(d=>d.visible=false);this.finishPose(player);}
 finishPose(player){this.town.camp?.book?.reset();if(player.userData.mouth)player.userData.mouth.scale.y=1;if(this.town.camp){this.town.camp.cushions.scale.y=1;this.town.camp.rocker.rotation.x=0;this.town.camp.lantern.material.emissiveIntensity=.10;this.town.camp.fireflies.forEach(fly=>{fly.visible=false;});}const rig=player.userData.schoolBody;if(rig){rig.rotation.set(0,0,0);rig.position.y=.43;}player.userData.legs?.forEach(l=>l.rotation.set(0,0,0));player.userData.arms?.forEach(a=>a.rotation.set(0,0,0));player.position.y=0;player.rotation.x=0;player.visible=true;this.pointer?.removeFromParent();this.pointer=null;this.view.reset();}

 attachTown(){if(!this.districts){this.districts=new Map();this.bike=createSchoolBicycle();this.bike.scale.multiplyScalar(1.5);this.bike.position.set(BICYCLE_DOCK.x,this.town.heightAt(BICYCLE_DOCK.x,BICYCLE_DOCK.z),BICYCLE_DOCK.z);this.bike.rotation.y=BICYCLE_DOCK.yaw;
 this.bike.name='Town bicycle';const rack=makeBicycleRack(this.kit,BICYCLE_DOCK.x,BICYCLE_DOCK.z);rack.position.y=this.bike.position.y;this.street.add(rack,this.bike);for(let i=0;i<24;i++){const e=this.kit.puppet&&i%6===0?createNativeNeighbour(i,this.kit):this.actorFactory.create(neighbourAppearance(i));const rows=this.town.places?.length?[...new Set(this.town.places.map(p=>p.lane))].sort((a,b)=>a-b):[-51.5,-22.5,6,29,44];let x=i<4?[3,9,30,46][i]:[-46,-30,-14,14,30,46][Math.floor((i-4)/rows.length)%6],z=i<4?44:rows[(i-4)%rows.length];if(!['walk','deliver','sweep'].includes(neighbourIdentity(i).job))z+=4;for(let j=0;j<15&&(!this.town.canWalk(x,z,'town')||!clearBicycleDock(x,z));j++){x+=2;z+=1;}e.identity=neighbourIdentity(i);giveNeighbourJob(e,e.identity.job);e.g.position.set(x,this.town.heightAt(x,z),z);e.pos=e.g.position;e.yaw=i;e.wander=0;e.g.userData.neighbour=i;e.g.name='Walking neighbour '+(i+1);this.street.add(e.g);this.neighbours.push(e);}}
 if(!this.townLife)this.townLife=new TownLife(this.street,(x,z)=>this.town.canWalk(x,z,'town'),[[20,44],[-20,29],[34,6],[-34,-22.5]],(x,z)=>this.town.heightAt(x,z));
 if(this.street.parent!==this.town.street)this.town.street.add(this.street);}
 parkBicycle(){if(!this.bike)this.attachTown();this.bike.position.set(BICYCLE_DOCK.x,this.town.heightAt(BICYCLE_DOCK.x,BICYCLE_DOCK.z),BICYCLE_DOCK.z);this.bike.rotation.set(0,BICYCLE_DOCK.yaw,0);return this.bike;}
 startToyView(id,object){this.toyView={id,object,time:0};this.view.reset();}
 startNeighbour(index,player,kind=null){if(this.neighbourActivity)return false;const n=this.neighbours[index];if(!n)return false;this.neighbourActivity={index,time:0,kind};if(!kind){player.position.copy(n.pos).add(new THREE.Vector3(-2,0,.6));player.rotation.y=Math.PI/2;}return true;}
 campChoices(){
  return this.town.camp?Object.entries(CAMP).map(([key,{label,approach:[x,z]}])=>({
   id:'school-camp-'+key,name:label,action:label,point:new THREE.Vector3(x,0,z)
  })):[];
 }
 nearestHome(position){const choices=[...this.campChoices(),...Object.entries(this.home.activities).map(([id,c])=>({id:'school-'+id,name:c.lab,action:c.lab,point:this.toWorld(new THREE.Vector3(...c.sp))})),{id:'school-fridge',name:'Fridge',action:'Eat some food',point:this.fridgePoint},{id:'school-wash',name:'Washroom',action:'Brush teeth and wash face',point:this.washPoint}];return choices.map(c=>({...c,d:c.point.clone().setY(0).distanceTo(position.clone().setY(0))})).filter(c=>c.d<2).sort((a,b)=>a.d-b.d)[0]||null;}
 setWashStep(visible,player){if(!this.washStep){this.washStep=new THREE.Group();this.washStep.name='Temporary child wash step';for(const [y,h,w,d,z]of [[.17,.34,1.36,.55,.34],[.39,WASH_STEP_HEIGHT,1.36,.82,-.27]]){const m=new THREE.Mesh(schoolBox(w,h,d),schoolMaterial(0xb6d9c7));m.position.set(0,y,z);m.castShadow=m.receiveShadow=true;this.washStep.add(m);}(this.town.suite?.groups.wash||this.town.house).add(this.washStep);}this.washStep.position.copy(this.washPoint);this.washStep.rotation.y=-Math.PI/2;this.washStep.position.x-=.19;this.washStep.visible=visible;if(!visible&&player)player.position.y=0;}
 chooseMeal(word){
  if(!this.fridgeSelecting||!this.fridgeFoods.has(word))return false;
  this.mealChoice=word;this.fridgeSelecting=false;this.activityTime=0;
  disposeBittenMeal(this.bittenMeals||[]);this.meal.clear();this.mealSatisfied=false;
  this.bittenMeals=[];

  const food=this.fridgeFoods.get(word).clone(true);
  food.position.set(0,0,0);food.updateMatrixWorld(true);
  const bounds=new THREE.Box3().setFromObject(food),size=bounds.getSize(new THREE.Vector3());
  food.scale.multiplyScalar(1.13/Math.max(size.x,size.y,size.z,.05));
  bounds.setFromObject(food);food.position.sub(bounds.getCenter(new THREE.Vector3()));
  this.mealRim=bounds.getSize(size).y*.38;
  this.meal.add(food);this.meal.scale.setScalar(1);this.meal.visible=true;
  if(word!=='milk'){
   this.bittenMeals=[createBittenMeal(word,1),createBittenMeal(word,2)].filter(Boolean);
   for(const piece of this.bittenMeals){piece.visible=false;this.meal.add(piece);}
  }
  return true;
 }
 mealMotion(player,time,reduced,dt){
  if(this.fridgeSelecting||!this.mealChoice)return;
  const drink=this.mealChoice==='milk',u=time<2.6?time:time-2.6;
  const ease=THREE.MathUtils.smoothstep;
  const reach=ease(u,.2,.91)*(1-ease(u,1.63,2.42));
  const lowering=ease(time,5.35,5.82);
  const turning=Math.PI/4-player.rotation.y;
  player.rotation.y+=Math.atan2(Math.sin(turning),Math.cos(turning))*Math.min(1,dt*4.5);
  player.updateMatrixWorld(true);
  const yaw=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),player.rotation.y);
  const tilt=drink?new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),.57*reach):new THREE.Quaternion();
  this.meal.quaternion.copy(yaw).multiply(tilt);
  const rest=new THREE.Vector3(-.33,.97,.75).applyQuaternion(yaw).add(player.position);
  const mouth=player.userData.mouth;
  const target=(mouth?.children.length?mouth.localToWorld(new THREE.Vector3(0,-.13,.25)):null)||
    new THREE.Vector3(0,1.51,1.54).applyQuaternion(yaw).add(player.position);
  if(drink)target.sub(new THREE.Vector3(0,this.mealRim,-.29).applyQuaternion(this.meal.quaternion));
  this.meal.position.copy(rest).lerp(target,reach);
  this.meal.visible=time<5.58;
  const bite=drink?0:mealBiteCount(time);
  this.meal.children.forEach((piece,i)=>{piece.visible=i===bite;});
  this.meal.position.y-=lowering*.38;
  const chew=reduced?0:Math.sin(time*21)*.09*ease(u,1.2,1.39)*(1-ease(u,2.0,2.32));
  if(mouth&&!drink)mouth.scale.y=1+chew;
  player.userData.arms?.forEach((arm,i)=>{
    arm.rotation.x=i===0?-.90-1.05*reach:-.20-.72*reach;
    arm.rotation.z=(i===0?-1:1)*(.14+.15*reach);
  });
  if(time>5.53)player.userData.arms?.forEach((arm,i)=>{
   const rub=reduced?0:Math.sin(time*12+i*.45)*.11;
   arm.rotation.x=-.18-.62*ease(time,5.56,6.04)+rub;
   arm.rotation.z=(i?1:-1)*(.14+.21*ease(time,5.60,6.02));
  });
 }
 startDiningRest(seat,approach,player){
  if(this.activity)return false;
  this.activity='dining-rest';
  this.activityTime=0;
  this.diningRest={seat,approach,from:player.position.clone(),yaw:player.rotation.y};
  this.poseRig(player);this.view.reset();
  return true;
 }
 stopDiningRest(player){
  if(!this.diningRest)return;
  const [x,z]=this.diningRest.approach;
  player.position.set(x,0,z);
  this.diningRest=null;
  this.activity=null;
  this.finishPose(player);
 }
 tickDiningRest(player,reduced){
  const {seat,from,yaw}=this.diningRest;
  const weight=reduced?1:THREE.MathUtils.smoothstep(this.activityTime,0,.72);
  player.position.set(THREE.MathUtils.lerp(from.x,seat.x,weight),.60*weight,
    THREE.MathUtils.lerp(from.z,seat.z,weight));
  const turn=seat.yaw-yaw;
  player.rotation.y=yaw+Math.atan2(Math.sin(turn),Math.cos(turn))*weight;
  const rig=this.poseRig(player);
  rig.position.y=.43-.16*weight;
  rig.rotation.x=.06*weight;
  const breath=reduced?0:Math.sin(this.activityTime*2.4)*.03*weight;
  player.userData.legs?.forEach((leg,i)=>{
   leg.rotation.x=-(i?1.12:1.26)*weight;
   leg.rotation.z=(i?-.16:.16)*weight;
  });
  player.userData.arms?.forEach((arm,i)=>{
   arm.rotation.x=-.48*weight+breath;
   arm.rotation.z=(i?1:-1)*.20*weight;
  });
 }
 start(id,player){if(this.activity||isCampPlay(id)&&!this.town.camp)return false;this.setWashStep(id==='wash',player);this.activity=id;this.activityTime=0;if(id==='fridge')this.mealChoice=null;this.caption='';this.poseRig(player);this.view.reset();this.actor.pos.copy(this.local(player.position));this.actor.yaw=player.rotation.y;this.actor.g.visible=true;if(isCampPlay(id)){this.toyView=null;return true;}if(['fridge','wash'].includes(id)){player.position.copy(id==='fridge'?this.fridgePoint:this.washPoint);player.rotation.y=-Math.PI/2;this.fridgeDoor.rotation.y=id==='fridge'?-2.5:0;this.brush.visible=id==='wash';this.meal.visible=false;this.food.visible=true;}else if(!this.home.start(id,this.actor)){this.activity=null;return false;}if(this.home.activities[id]){player.updateWorldMatrix(true,true);const size=new THREE.Box3().setFromObject(player).getSize(new THREE.Vector3()),extra=Math.max(0,Math.max(size.x,size.z)*.5-.45)+.65,c=this.home.activities[id],away=new THREE.Vector3(c.sp[0]-c.face[0],0,c.sp[2]-c.face[1]).normalize();this.actor.pos.addScaledVector(away,extra);}if(id==='teach'&&player.userData.arms?.[1]){this.pointer=new THREE.Mesh(schoolBox(.03,.7,.03),schoolMaterial(0xb5834a));this.pointer.position.set(0,-.8,0);player.userData.arms[1].add(this.pointer);}return true;}
 tick(dt,t,player,{active=true,reduced=false,riding=false,moving=false,talkingIndex=null,readingAudio=false}={}){if(!active)return null;this.townLife?.tick(dt,player,{reduced});this.view.restore();if(this.toyView){this.toyView.time+=dt;if(moving||this.toyView.time>=3){this.toyView=null;this.view.reset();}}let finished=null;const gate=this.home.root.userData.gate;if(gate){const centre=gate.getWorldPosition(new THREE.Vector3()),near=player.position.clone().setY(0).distanceTo(centre.setY(0))<2.8;gate.rotation.y+=( (near?-Math.PI/2:0)-gate.rotation.y)*Math.min(1,dt*5);}if(this.activity){if(!this.fridgeSelecting){
  this.activityTime=this.activity==='camp-read'?advanceBookTime(this.activityTime,dt,readingAudio):this.activityTime+dt;
 }const routine=['fridge','wash'].includes(this.activity);if(this.activity==='dining-rest'){
 this.tickDiningRest(player,reduced);
 }else if(isCampPlay(this.activity)){
 if(tickCampPlay(this.town.camp,this.activity,player,this.poseRig(player),this.activityTime,reduced))finished=this.activity;
 if(this.activity==='camp-read')this.caption=bookLineAt(this.activityTime);
 }else if(routine){
 if(this.activity==='fridge')this.mealMotion(player,this.activityTime,reduced,dt);
 else{
  const time=this.activityTime,ease=THREE.MathUtils.smoothstep;
  player.position.y=WASH_STEP_HEIGHT*ease(time,0,.55)*(1-ease(time,6.4,7));
  this.water.forEach((drop,i)=>{drop.visible=time>4.35;drop.position.y=3.05-((t*1.8+i*.1)%.7);});
  player.userData.arms?.forEach((arm,i)=>{
   const rinse=ease(time,4.27,4.82)*(1-ease(time,6.1,6.64));
   arm.rotation.x=-.25-rinse*(.97+(reduced?0:Math.sin(t*10+i)*.12));
   arm.rotation.z=i?.25:-.25;
  });
  animateToothbrushing(this.brush,this.toothpaste,player,time,reduced);
 }
 if(this.activityTime>=(this.activity==='fridge'?7.35:7))finished=this.activity;
}else{const out=this.home.tick(dt,t,{reduced});this.caption=out.caption;player.position.copy(this.toWorld(this.home.actionPoint(this.activity,this.actor.pos)));player.position.y=PLAYMAT_PLACEMENT.y+(this.actor.sit?-.30:0);player.rotation.y=this.actor.yaw;this.actorFactory.animate(this.actor,reduced?0:dt,t);const rig=this.poseRig(player);rig.rotation.copy(this.actor.body.rotation);rig.position.y=.43+this.actor.body.position.y;player.userData.legs?.forEach((leg,i)=>leg.rotation.x=(i?this.actor.legR:this.actor.legL).rotation.x);player.userData.arms?.forEach((a,i)=>{const src=i?this.actor.armR:this.actor.armL;a.rotation.x=src.rotation.x;a.rotation.z=src.rotation.z;});if(out.done)finished=this.activity;}player.visible=true;if(finished){this.setWashStep(false,player);this.activity=null;this.brush.visible=false;this.toothpaste.visible=false;this.meal.visible=false;this.food.visible=true;this.water.forEach(d=>d.visible=false);this.fridgeDoor.rotation.y=0;player.rotation.z=0;this.finishPose(player);}}
 if(this.neighbourActivity){const a=this.neighbourActivity;a.time+=dt;const n=this.neighbours[a.index];n.yaw=Math.atan2(player.position.x-n.pos.x,player.position.z-n.pos.z);const cap=a.kind?a.kind==='cap':a.index%2===0,part=(!a.kind||['cap','zipper'].includes(a.kind))?n.bagParts?.[cap?8:3]:null;if(part){part.userData.routineBase??=part.position.clone();part.position.copy(part.userData.routineBase);if(cap){part.rotation.y=reduced?0:a.time*5;part.position.y+=Math.min(.4,a.time*.2);}else part.scale.x=1-Math.min(.8,a.time*.3);}n.waveT=.4;player.userData.arms?.forEach(arm=>arm.rotation.x=-.7);if(a.time>=3){if(part){part.position.copy(part.userData.routineBase);part.scale.x=1;part.rotation.y=0;}finished='neighbour-'+a.index;this.neighbourActivity=null;}}
 this.neighbours.forEach((e,i)=>{const busy=this.neighbourActivity?.index===i||talkingIndex===i,near=e.pos.distanceTo(player.position)<5;e.mv=0;if(!busy&&!near&&['walk','deliver','sweep'].includes(e.job)){e.wander-=dt;if(e.wander<=0){e.wander=2+(i%4);e.yaw+=(i%2?1:-1)*(.7+Math.sin(t+i)*.4);}const x=e.pos.x+Math.sin(e.yaw)*dt*1.45,z=e.pos.z+Math.cos(e.yaw)*dt*1.45;if(clearBicycleDock(x,z)&&this.town.canWalk(x,z,'town')&&x>this.town.bounds.left&&x<this.town.bounds.right&&z>this.town.bounds.top&&z<this.town.bounds.bottom){e.pos.set(x,this.town.heightAt(x,z),z);e.mv=1;}else e.yaw+=Math.PI*.7;}e.pose=busy?'give':near?'wave':jobPose(e.job);animateActivityActor(this.actorFactory,e,reduced?0:dt,t+i);tickNeighbourJob(e,t+i,{busy:busy||near,reduced});});if(this.bike&&riding){const {x,z}=player.position,yaw=player.rotation.y;
  const h=this.town.heightAt(x,z),dx=Math.sin(yaw)*.65,dz=Math.cos(yaw)*.65;
  const pitch=-Math.atan2(this.town.heightAt(x+dx,z+dz)-this.town.heightAt(x-dx,z-dz),1.3);
  this.bike.position.set(x,h,z);this.bike.rotation.set(pitch,yaw,0,'YXZ');const b=this.bike.userData;b.wr.rotation.x=t*6;b.wf.rotation.x=t*6;b.cr.rotation.x=t*6;player.position.y=.65;player.userData.legs?.forEach((l,i)=>l.rotation.x=-.9+Math.sin(t*7+i*Math.PI)*.4);}return finished;}
 camera(position,look,player,camera={fov:55,aspect:1.6},force=false,reduced=false){if(this.neighbourActivity){const n=this.neighbours[this.neighbourActivity.index];look.copy(player.position).lerp(n.pos,.5).add(new THREE.Vector3(0,1.4,0));position.copy(look).add(new THREE.Vector3(0,2.4,8));return true;}if(!this.activity&&!this.toyView){this.view.reset();return false;}
 if(this.diningRest){
  const {seat}=this.diningRest;
  const {root,table,chairs}=this.town.dining;
  const chair=chairs.find(node=>node.userData.diningChair===seat.id);
  look.set(seat.x,1.34,seat.z).lerp(new THREE.Vector3(root.position.x,1.39,root.position.z),.38);
  const x=seat.x-root.position.x,z=seat.z-root.position.z;
  position.copy(look).add(new THREE.Vector3(x*.95+(z===0?0:3.85),2.65,z*.78+(x===0?0:4.15)));
  const foreground=this.town.house.children.filter(node=>node!==root&&!node.name.startsWith('house '));
  this.view.prepare([...foreground,...chairs.filter(node=>node!==chair)],player,[table,chair]);
  return true;
 }
 if(isCampPlay(this.activity)){
 const spot=CAMP[this.activity.slice(5)];
 look.set(spot.x-.64,spot.focusY,spot.z);
 if(this.activity==='camp-window'){
  const time=this.activityTime;
  const drift=reduced?0:THREE.MathUtils.smoothstep(time,1.8,4.7)*(1-THREE.MathUtils.smoothstep(time,5.55,7));
  const glass=this.town.camp.window.root;
  look.set(spot.x,2.92+.19*drift,spot.z);
  const tight=camera.aspect>.95?1.32:0;
  position.set(spot.x+8.35-tight-.62*drift,3.28,spot.z-1.43*(1-drift));
  const foreground=this.town.house.children.filter(node=>node!==glass&&node!==this.family?.root&&
    !node.name.startsWith('house '));
  this.view.prepare(foreground,player,[glass]);
  return true;
 }
 if(this.activity==='camp-read'){
  const lounge=this.town.camp.lounge,book=this.town.camp.book.root;
  const large=player.userData.spec?.name==='Snuffleupagus';
  look.set(spot.x-.36,large?2.28:spot.focusY,spot.z+.1);
  position.set(spot.x-(large?7.6:6.4),large?3.33:2.92,spot.z+(camera.aspect<.85?1.35:1.65));
  const foreground=this.town.house.children.filter(node=>node!==lounge&&node!==this.home.root&&!node.name.startsWith('house '));
  this.view.prepare([...foreground,...this.home.root.children],player,[lounge,book]);
  return true;
 }
 const bed=this.activity==='camp-bed';
 position.set(spot.x-(bed?6.3:6.9),bed?4.7:2.08,spot.z+(bed?2.5:.05));
 if(this.activity==='camp-tent'){
  const settle=reduced?1:THREE.MathUtils.smoothstep(this.activityTime,.8,2.7);
  look.set(spot.x+.14,1.12+.11*settle,spot.z);
  position.set(spot.x-6.12+.63*settle,2.77+.89*settle,spot.z+1.02+.1*settle);
  const roots=this.town.house.children
   .filter(node=>node!==this.town.camp.tent&&node!==this.home.root&&!node.name.startsWith('house '))
   .filter(node=>node.isGroup||node.isMesh)
   .flatMap(node=>node.userData.homeDepth?node.children:[node]);
  this.view.prepare([...roots,...this.home.root.children],player,[]);
 }
 return true;
 }
 if(this.activity==='fridge'&&!this.fridgeSelecting&&this.mealChoice){
  const mouth=player.userData.mouth;
  const height=mouth&&mouth.children.length?mouth.getWorldPosition(new THREE.Vector3()).y:player.position.y+1.80;
  look.copy(player.position).add(new THREE.Vector3(.55,Math.max(1.12,height-player.position.y-.22),.38));
  position.copy(look).add(new THREE.Vector3(3.94,1.18,Math.max(3.15,2.53/(camera.aspect||1))));
  const roots=this.town.house.children.filter(node=>node!==this.routineRoot&&node!==this.home.root&&!node.name.startsWith('house '));
  this.view.prepare([...roots,...this.home.root.children,this.fridgeRoot],player,this.meal.visible?[this.meal]:[]);
  return true;
 }
 const routine=['fridge','wash'].includes(this.activity),focus=routine?[this.activity==='fridge'?this.fridgeRoot:this.washRoot,...(this.activity==='fridge'&&this.meal.visible?[this.meal]:[])]:this.toyView?[this.toyView.object]:this.home.focusObjects(this.activity);const roots=[...this.town.house.children.filter(o=>o!==this.home.root&&o!==this.routineRoot).flatMap(o=>(o.userData.homeDepth||['Owned playmat toys','Home family'].includes(o.name))?o.children:[o]),...this.home.root.children,...this.routineRoot.children];this.town.house.updateMatrixWorld(true);this.view.prepare(roots,player,focus);const preferred=this.toyView?player.position.clone().add(new THREE.Vector3(4,5,7)):routine?player.position.clone().add(new THREE.Vector3(5,3,6)):this.toWorld(this.home.actionPoint(this.activity,this.home.camera.pos));this.view.solve(camera,preferred,look,position,{key:(this.activity||this.toyView?.id),force,...(this.activity==='fridge'?{yaws:[0],elevations:[.42,.55],preferredElevation:.42}:{})});return true;}
 clearView(camera,player){if((this.activity&&!isCampPlay(this.activity))||this.activity==='camp-tent'||this.activity==='camp-read'||this.toyView)this.view.guard(camera);else this.view.restore();}
}
