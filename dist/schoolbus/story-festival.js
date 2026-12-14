import {ContextEffects} from './context-effects.js?v=135';
import {tickGardenMotion} from './garden-design.js?v=104';
import {poseBlenderResponse} from './blender-motion.js?v=104';
import {campusPath} from './campus-navigation.js?v=104';
import {VISIT_LINES} from './activity-visit.js?v=104';
import {SceneTour} from './scene-tour.js?v=104';
import {animateActivityActor} from '../native-neighbours.js?v=104';
import {tickLivingFacilities} from './living-facilities.js?v=104';
import {createActivityDistrict} from './activity-district.js?v=158';
import {giveNeighbourJob,tickNeighbourJob,jobPose} from './neighbour-props.js?v=104';
import {neighbourIdentity,neighbourAppearance} from '../neighbour-life.js?v=104';
import {SchoolTHREE as THREE,schoolMaterial} from './core.js?v=104';
import {createSchoolActor} from './actor.js?v=104';
import {STORY_STYLE,ORAL_ANIMATION_SECONDS} from '../story-pace.js?v=132';
import {homeModel} from '../home-models.js?v=123';
import {ForegroundGuard} from './foreground-guard.js?v=104';
import {ActivityCamera} from './activity-camera.js?v=104';
export class StoryFestival{
 constructor(scene,kit){this.scene=scene;this.kit=kit;this.root=new THREE.Group();this.root.name='Schoolbus story district';this.root.visible=false;scene.add(this.root);this.effects=new ContextEffects(this.root);this.cache=new Map();this.castFactory=createSchoolActor(scene);this.guard=new ActivityCamera();this.foreground=new ForegroundGuard();this.time=0;this.reaction=null;this.originals=[];this.hiddenRoots=[];}
 start(id,toy='toy-blocks'){
  this.stop();this.ballGuardAt=-Infinity;this.campus=null;this.tour=null;this.overviewFit=null;this.clearanceSample=null;this.id=id;this.style=STORY_STYLE[id]||{venue:'ballet',animationShare:.5,kind:'family'};this.root.visible=true;if(this.prize)this.prize.removeFromParent();
  const kind=id;
  if(!this.cache.has(kind))this.cache.set(kind,createActivityDistrict(this.root,id,this.kit,{title:this.kit.titleFor?.(id)}));
  for(const [key,v]of this.cache)v.root.visible=key===kind;this.venue=this.cache.get(kind);this.obstacles=this.venue.obstacles;this.toyId=toy;
  if(!this.cast){this.cast=[];for(let i=0;i<8;i++){const e=this.kit.originalNPC&&i%4===0?this.kit.originalNPC(i):this.castFactory.create({...neighbourAppearance(i+8),...(i===7?{age:1,s:2.05,bun:1}:i>=4?{age:0,s:1.65}:{})});e.g.userData.neighbour=i;e.g.userData.storyNeighbour=i;this.root.add(e.g);this.cast.push(e);}}
  this.venue.cast=this.cast;this.cast.forEach((e,i)=>{e.identity=neighbourIdentity(i,this.venue.profile.roles[i%this.venue.profile.roles.length]);const staff=this.venue.data.transportStaff||this.venue.data.episodeHosts;const host=staff?.[i%4];e.chatLines=i<4?host?.lines:[i===7?VISIT_LINES.parent:VISIT_LINES.learner];e.learner=i>=4;e.learnerRole=i===7?'parent':'child';e.g.userData.learner=e.learner;if(!e.originalScale)e.originalScale=e.g.scale.clone();e.g.scale.copy(e.originalScale).multiplyScalar(i<4?1:i===7?1.08:.82);if(staff){e.identity={name:i<4?host.name:i===7?'Learning parent':'Classmate '+(i-3),job:i<4?host.job:'learn'};}giveNeighbourJob(e,e.identity.job);e.transportHost=!!this.venue.data.transportStaff&&i<4;e.lessonStation=staff&&i<4?i:null;const spots=this.venue.data.castSpots;e.origin=(spots?.[i]||new THREE.Vector3(i%2?18:-18,0,12-Math.floor(i/2)*6)).clone();for(let n=0;n<20&&!this.canWalk(e.origin.x,e.origin.z);n++){e.origin.x+=(i%2?1:-1);e.origin.z+=n%2?1:-1;}e.pos.copy(e.origin);e.g.visible=id!=='cat';e.g.userData.gameplayRole=e.g.visible?(e.learner?'learner':host?.job):null;e.followStage=null;e.learningRoute=null;});

  if(['ball','mac-e5ffd6e65424dd64','mac-02e90911c657d5ac','comparison','body','letters'].includes(id))this.cast.forEach(e=>e.g.visible=false);
  this.prize=new THREE.Group();this.prize.name='Story consequence animation';this.prize.visible=false;this.root.add(this.prize);this.toy=homeModel(toy,this.kit);this.prize.add(this.toy);const toySize=new THREE.Box3().setFromObject(this.toy).getSize(new THREE.Vector3());this.prize.scale.setScalar(2/Math.max(.1,toySize.x,toySize.y,toySize.z));
  this.root.updateMatrixWorld(true);this.overviewBounds=this.venue.bounds.clone();this.obstacles=this.venue.obstacles;
  this.scene.fog=new THREE.Fog(0xcde7e9,75,210);this.scene.background=new THREE.Color(this.venue.data.referenceTheme?.sky||0xcde7e9);this.scene.fog.color.copy(this.scene.background);
 }
 open(roots){this.learningRoots=roots;for(const root of roots.filter(Boolean))root.traverse(m=>{if(!m.isMesh||!m.visible)return;const b=new THREE.Box3().setFromObject(m),s=b.getSize(new THREE.Vector3());if((s.y<.4&&s.x>14&&s.z>14&&['CircleGeometry','CylinderGeometry'].includes(m.geometry.type))||(b.min.y>3.2&&s.x>7&&s.z>7)||(s.y>3.3&&Math.min(s.x,s.z)<.6&&Math.max(s.x,s.z)>9)){this.originals.push(m);m.visible=false;}});}
 cue(id,subject){return this.effects.start(id,subject);}
 stop(){this.effects.clear();this.venue?.data.ambience?.reset();for(const r of this.hiddenRoots||[])r.visible=true;this.hiddenRoots=[];if(this.inspection){this.inspection.poi.effect?.(1);this.inspection.poi.g.position.copy(this.inspection.poi.home);}this.inspection=null;this.guard.reset();this.foreground.restore();this.clearanceSample=null;for(const m of this.originals)m.visible=true;this.originals=[];this.reaction=null;this.root.visible=false;if(this.prize)this.prize.visible=false;}
 canWalk(x,z){if(!this.root.visible)return true;const b=this.venue.bounds;if(x<b.min.x+1||x>b.max.x-1||z<b.min.z+1||z>b.max.z-1)return false;return ![...this.obstacles,...(this.campus?.obstacles||[])].some(b=>x>b.min.x-.25&&x<b.max.x+.25&&z>b.min.z-.25&&z<b.max.z+.25);}
 overview(u,aspect,position,look,reduced=false){
  // One wide establishing shot of the complete activity, with a gentle dolly.
  let fit=this.overviewFit;
  if(!fit||fit.aspect!==aspect){
   const bounds=this.venue.bounds.clone();
   // Only the establishing shot includes the outer scenery. Walking still uses the original bounds.
   if(!this.venue.data.inside){bounds.min.z-=7;bounds.min.x-=2;bounds.max.x+=2;}
   const size=bounds.getSize(new THREE.Vector3());
   bounds.max.y=Math.max(bounds.max.y,6);
   const centre=bounds.getCenter(new THREE.Vector3());
   const direction=new THREE.Vector3(.30,.54,1).normalize();
   const probe=new THREE.PerspectiveCamera(60,aspect,.1,1000);
   let distance=Math.max(size.x,size.z,15);
   for(let i=0;i<35;i++){
    probe.position.copy(centre).addScaledVector(direction,distance);
    probe.lookAt(centre);probe.updateMatrixWorld(true);
    let fits=true;
    for(const x of[bounds.min.x,bounds.max.x])for(const y of[bounds.min.y,bounds.max.y])for(const z of[bounds.min.z,bounds.max.z]){
     const p=new THREE.Vector3(x,y,z).project(probe);
     if(Math.abs(p.x)>.88||Math.abs(p.y)>.88)fits=false;
    }
    if(fits)break;
    distance*=1.08;
   }
   fit=this.overviewFit={aspect,centre,direction,distance};
  }
  look.copy(fit.centre);
  position.copy(look).addScaledVector(fit.direction,fit.distance*(reduced?1:1.04-.04*Math.min(1,u)));
 }

 endOverview(){this.scene.fog.near=75;this.scene.fog.far=210;}
 celebrate(player){this.effects.start(this.id,player,{duration:ORAL_ANIMATION_SECONDS});this.reaction={time:0,start:player.position.clone(),rotation:player.rotation.clone()};this.prize.visible=true;this.prize.position.copy(player.position).add(new THREE.Vector3(3.8,0,0));this.toy.position.set(0,0,0);this.toy.rotation.set(0,0,0);this.toy.scale.setScalar(1.6);}
 reactionCamera(player,aspect,position,look){look.copy(player.position).add(new THREE.Vector3(1.85,1.45,0));position.copy(look).add(new THREE.Vector3(0,2.2,Math.max(9,7.5/aspect)));}
 tick(dt,{paused=false,reduced=false,player}={}){if(!this.root.visible||paused)return false;this.time+=dt;this.effects.tick(dt,{reduced});const t=this.time,d=this.venue.data;d.ambience?.tick(dt,{reduced});for(const m of d.motions||[]){if(tickGardenMotion(m,t,reduced))continue;if(m.kind==='cc0'){m.mixer.update(reduced?0:dt);if(m.flying){m.g.position.x=m.home.x+(reduced?0:Math.sin(t*.55)*.45);m.g.position.y=m.home.y+(reduced?0:Math.sin(t*2)*.12);}}if(m.kind==='foliage')m.g.rotation.z=m.base+(reduced?0:Math.sin(t*.9+m.phase)*.035);if(m.kind==='vehicle')m.g.position.x=m.home.x+(reduced?0:Math.sin(t*.4)*3);if(m.kind==='animal'){m.g.position.y=m.home.y+(reduced?0:Math.abs(Math.sin(t*1.5))*.06);m.g.rotation.y=reduced?0:Math.sin(t*.3)*.2;}if(m.kind==='water')m.g.material.roughness=.22+(reduced?0:Math.sin(t)*.06);}if(this.inspection){const a=this.inspection;a.time+=dt;a.poi.effect?.(reduced?1:Math.min(1,a.time/2.6));a.poi.g.position.y=a.poi.home.y+(reduced?0:Math.sin(Math.min(1,a.time/2.6)*Math.PI)*.12);if(a.time>=2.6&&a.voiceDone){a.poi.g.position.copy(a.poi.home);this.inspection=null;}}tickLivingFacilities(d.living,t,reduced);
  if(!reduced){if(d.car_)d.car_.rotation.y=t*.28;if(d.cups)d.cups.rotation.y=-t*.24;if(d.fw){d.fw.rotation.z=t*.09;d.fwG?.forEach(e=>e.g.rotation.z=-t*.09);}d.horses?.forEach(e=>e.h.position.y=1.6+Math.sin(t*2+e.i)*.3);d.spinners?.forEach(m=>{if(m)m.rotation.y=t*.28;});d.wMats?.forEach(m=>{if(m.map)m.map.offset.x=t*.012;});}
  this.venue.cast.forEach((e,i)=>{if(!e.g.visible)return;const near=player&&e.pos.distanceTo(player.position)<5;e.mv=0;if(e.learner&&!d.keepLearnersAtHome&&this.campus?.guided){const station=this.campus.active||this.campus.pending||this.campus.next();if(station&&e.followStage!==station.index){e.followStage=station.index;const goal=station.point.clone().add(new THREE.Vector3((i-5.5)*1.8,0,4+(i%2)));e.learningRoute=this.canWalk(goal.x,goal.z)?campusPath(e.pos,goal,(x,z)=>this.canWalk(x,z)):null;}if(!reduced&&e.learningRoute?.length&&!near){const target=e.learningRoute[0],delta=target.clone().sub(e.pos);delta.y=0;if(delta.length()<.25)e.learningRoute.shift();else{const next=e.pos.clone().addScaledVector(delta.normalize(),Math.min(dt*1.7,e.pos.distanceTo(target)));if(this.canWalk(next.x,next.z)){e.yaw=Math.atan2(delta.x,delta.z);e.pos.copy(next);e.mv=1;}else e.learningRoute=null;}}}e.pose=(this.reaction||this.campus?.result)?(i%2?'clap':'wave'):e.learner?(this.campus?.active?'clap':'type'):near?'wave':jobPose(e.job);if(e.learner&&this.campus?.active)e.yaw=Math.atan2(this.campus.active.g.position.x-e.pos.x,this.campus.active.g.position.z-e.pos.z);animateActivityActor(this.castFactory,e,reduced?0:dt,t+i);tickNeighbourJob(e,t+i,{busy:!!this.reaction||near,reduced});});
  if(!this.reaction)return false;const a=this.reaction;a.time=Math.min(ORAL_ANIMATION_SECONDS,a.time+dt);const u=a.time/ORAL_ANIMATION_SECONDS;poseBlenderResponse(this.toy,this.style.kind,u,reduced);
  if(a.time<ORAL_ANIMATION_SECONDS)return false;this.reaction=null;this.prize.visible=false;player.position.copy(a.start);player.rotation.copy(a.rotation);return true;
 }
 clearView(camera,player,task=null){
  if(!this.root.visible)return;
  const focus=[...(this.reaction?[this.prize]:[]),...(task?.subjects||[])];
  const last=this.clearanceSample,key=task?.key||'';
  camera.updateMatrixWorld(true);
  if(last&&last.player===player&&last.key===key&&last.reaction===this.reaction
      &&this.time-last.time<.09&&last.camera.distanceToSquared(camera.position)<.25
      &&last.rotation.angleTo(camera.quaternion)<.04
      &&last.playerPosition.distanceToSquared(player.position)<.16)return;
  this.clearanceSample={time:this.time,player,key,reaction:this.reaction,
   camera:camera.position.clone(),rotation:camera.quaternion.clone(),playerPosition:player.position.clone()};
  const nearFurniture=(this.campus?.stations||[]).filter(s=>s.g.position.distanceTo(player.position)<18)
   .flatMap(s=>s.g.children.filter(o=>o!==s.prop).flatMap(o=>o.children.length?o.children:[o]));
  if(this.id==='ball'){
   this.guard.prepare(nearFurniture,player,focus);this.guard.guard(camera);return;
  }
  this.foreground.guard(camera,[this.venue.root,...nearFurniture],[player,...focus]);
 }
}
