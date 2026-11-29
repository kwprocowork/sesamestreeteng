import {SceneTour} from './scene-tour.js?v=82b';
import {animateActivityActor} from '../native-neighbours.js?v=82b';
import {tickLivingFacilities} from './living-facilities.js?v=82b';
import {createActivityDistrict} from './activity-district.js?v=82b';
import {giveNeighbourJob,tickNeighbourJob,jobPose} from './neighbour-props.js?v=82b';
import {neighbourIdentity,neighbourAppearance} from '../neighbour-life.js?v=82b';
import {SchoolTHREE as THREE,schoolMaterial} from './core.js?v=82b';
import {createSchoolActor} from './actor.js?v=82b';
import {STORY_STYLE,ORAL_ANIMATION_SECONDS} from '../story-pace.js?v=82b';
import {homeModel} from '../home-models.js?v=82b';
import {poseToy} from '../toy-play.js?v=82b';
import {ActivityCamera} from './activity-camera.js?v=82b';
export class StoryFestival{
 constructor(scene,kit){this.scene=scene;this.kit=kit;this.root=new THREE.Group();this.root.name='Schoolbus story district';this.root.visible=false;scene.add(this.root);this.cache=new Map();this.castFactory=createSchoolActor(scene);this.guard=new ActivityCamera();this.time=0;this.reaction=null;this.originals=[];this.hiddenRoots=[];}
 start(id,toy='toy-blocks'){
  this.stop();this.campus=null;this.tour=null;this.id=id;this.style=STORY_STYLE[id]||{venue:'ballet',animationShare:.5,kind:'family'};this.root.visible=true;if(this.prize)this.prize.removeFromParent();
  const kind=id;
  if(!this.cache.has(kind))this.cache.set(kind,createActivityDistrict(this.root,id,this.kit,{title:this.kit.titleFor?.(id)}));
  for(const [key,v]of this.cache)v.root.visible=key===kind;this.venue=this.cache.get(kind);this.obstacles=this.venue.obstacles;this.toyId=toy;
  if(!this.cast){this.cast=[];for(let i=0;i<20;i++){const e=this.kit.originalNPC&&i%4===0?this.kit.originalNPC(i):this.castFactory.create(neighbourAppearance(i+8));e.g.userData.neighbour=i;e.g.userData.storyNeighbour=i;this.root.add(e.g);this.cast.push(e);}}
  this.venue.cast=this.cast;this.cast.forEach((e,i)=>{e.identity=neighbourIdentity(i,this.venue.profile.roles[i%this.venue.profile.roles.length]);const staff=this.venue.data.transportStaff;const host=staff?.[i%4];e.chatLines=host?.lines;if(staff){e.identity={name:i<4?host.name:['Passenger','Ticket helper','Baggage helper','Travel visitor'][i%4]+' '+(i+1),job:i<4?host.job:i%2?'deliver':'read'};}giveNeighbourJob(e,e.identity.job);e.transportHost=!!staff&&i<4;const spots=this.venue.data.castSpots;e.origin=(spots?.[i]||new THREE.Vector3(i%2?18:-18,0,12-Math.floor(i/2)*6)).clone();for(let n=0;n<20&&!this.canWalk(e.origin.x,e.origin.z);n++){e.origin.x+=(i%2?1:-1);e.origin.z+=n%2?1:-1;}e.pos.copy(e.origin);e.g.visible=true;});

  this.prize=new THREE.Group();this.prize.name='Story consequence animation';this.prize.visible=false;this.root.add(this.prize);this.toy=homeModel(toy,this.kit);this.prize.add(this.toy);const toySize=new THREE.Box3().setFromObject(this.toy).getSize(new THREE.Vector3());this.prize.scale.setScalar(2/Math.max(.1,toySize.x,toySize.y,toySize.z));
  this.root.updateMatrixWorld(true);this.overviewBounds=this.venue.bounds.clone();this.obstacles=this.venue.obstacles;
  this.scene.fog=new THREE.Fog(0xcde7e9,75,210);this.scene.background=new THREE.Color(0xcde7e9);
 }
 open(roots){this.learningRoots=roots;for(const root of roots.filter(Boolean))root.traverse(m=>{if(!m.isMesh||!m.visible)return;const b=new THREE.Box3().setFromObject(m),s=b.getSize(new THREE.Vector3());if((s.y<.4&&s.x>14&&s.z>14&&['CircleGeometry','CylinderGeometry'].includes(m.geometry.type))||(b.min.y>3.2&&s.x>7&&s.z>7)||(s.y>3.3&&Math.min(s.x,s.z)<.6&&Math.max(s.x,s.z)>9)){this.originals.push(m);m.visible=false;}});}
 stop(){for(const r of this.hiddenRoots||[])r.visible=true;this.hiddenRoots=[];if(this.inspection)this.inspection.poi.g.position.copy(this.inspection.poi.home);this.inspection=null;this.guard.reset();for(const m of this.originals)m.visible=true;this.originals=[];this.reaction=null;this.root.visible=false;if(this.prize)this.prize.visible=false;}
 canWalk(x,z){if(!this.root.visible)return true;const b=this.venue.bounds;if(x<b.min.x+1||x>b.max.x-1||z<b.min.z+1||z>b.max.z-1)return false;if(Math.abs(x)<12&&z> -11)return true;return ![...this.obstacles,...(this.campus?.obstacles||[])].some(b=>x>b.min.x-.25&&x<b.max.x+.25&&z>b.min.z-.25&&z<b.max.z+.25);}
 overview(u,aspect,position,look,reduced=false){this.scene.fog.near=180;this.scene.fog.far=580;this.tour??=new SceneTour(this.venue,this.cast,this.learningRoots||[]);this.tour.sample(u,aspect,position,look,reduced);}
 endOverview(){this.scene.fog.near=75;this.scene.fog.far=210;}
 celebrate(player){this.reaction={time:0,start:player.position.clone(),rotation:player.rotation.clone()};this.prize.visible=true;this.prize.position.copy(player.position).add(new THREE.Vector3(3.8,0,0));this.toy.position.set(0,0,0);this.toy.rotation.set(0,0,0);this.toy.scale.setScalar(1.6);}
 reactionCamera(player,aspect,position,look){look.copy(player.position).add(new THREE.Vector3(1.85,1.45,0));position.copy(look).add(new THREE.Vector3(0,2.2,Math.max(9,7.5/aspect)));}
 tick(dt,{paused=false,reduced=false,player}={}){if(!this.root.visible||paused)return false;this.guard.restore();this.time+=dt;const t=this.time,d=this.venue.data;for(const m of d.motions||[]){if(m.kind==='vehicle')m.g.position.x=m.home.x+(reduced?0:Math.sin(t*.4)*3);if(m.kind==='animal'){m.g.position.y=m.home.y+(reduced?0:Math.abs(Math.sin(t*1.5))*.06);m.g.rotation.y=reduced?0:Math.sin(t*.3)*.2;}if(m.kind==='water')m.g.material.roughness=.22+(reduced?0:Math.sin(t)*.06);}if(this.inspection){const a=this.inspection;a.time+=dt;a.poi.g.position.y=a.poi.home.y+(reduced?0:Math.sin(Math.min(1,a.time/2.6)*Math.PI)*.12);if(a.time>=2.6&&a.voiceDone){a.poi.g.position.copy(a.poi.home);this.inspection=null;}}tickLivingFacilities(d.living,t,reduced);
  if(!reduced){if(d.car_)d.car_.rotation.y=t*.28;if(d.cups)d.cups.rotation.y=-t*.24;if(d.fw){d.fw.rotation.z=t*.09;d.fwG?.forEach(e=>e.g.rotation.z=-t*.09);}d.horses?.forEach(e=>e.h.position.y=1.6+Math.sin(t*2+e.i)*.3);d.spinners?.forEach(m=>{if(m)m.rotation.y=t*.28;});d.wMats?.forEach(m=>{if(m.map)m.map.offset.x=t*.012;});}
  this.venue.cast.forEach((e,i)=>{const near=player&&e.pos.distanceTo(player.position)<5;e.mv=0;if(!reduced&&!this.reaction&&!near&&['deliver','walk','sweep'].includes(e.job)){const x=e.origin.x+Math.sin(t*.24+i)*2,z=e.origin.z+Math.cos(t*.2+i)*1.4;if(this.canWalk(x,z)){e.yaw=Math.atan2(x-e.pos.x,z-e.pos.z);e.pos.set(x,0,z);e.mv=1;}}e.pose=(this.reaction||this.campus?.result)?(i%2?'clap':'wave'):near?'wave':jobPose(e.job);animateActivityActor(this.castFactory,e,reduced?0:dt,t+i);tickNeighbourJob(e,t+i,{busy:!!this.reaction||near,reduced});});
  if(!this.reaction)return false;const a=this.reaction;a.time=Math.min(ORAL_ANIMATION_SECONDS,a.time+dt);const u=a.time/ORAL_ANIMATION_SECONDS;poseToy(this.toy,this.toyId,u,reduced);
  if(!reduced){const k=this.style.kind;if(['travel','cat','sound'].includes(k)){this.toy.position.x=Math.sin(u*Math.PI*2)*.6/this.prize.scale.x;this.toy.position.y=Math.abs(Math.sin(u*Math.PI*3))*.5/this.prize.scale.y;this.toy.rotation.y=u*Math.PI*2;}else if(['dance','theatre','family'].includes(k)){this.toy.rotation.y=u*Math.PI*2;this.toy.position.y=Math.sin(u*Math.PI)*.8/this.prize.scale.y;}else if(['garden','carrot','stationery'].includes(k)){this.toy.scale.setScalar(1.3+Math.sin(u*Math.PI)*.7);this.toy.rotation.z=Math.sin(u*Math.PI*4)*.16;}else{this.toy.position.y=Math.abs(Math.sin(u*Math.PI*3))*.8/this.prize.scale.y;this.toy.rotation.y=Math.sin(u*Math.PI*2)*.7;}}
  if(a.time<ORAL_ANIMATION_SECONDS)return false;this.reaction=null;this.prize.visible=false;player.position.copy(a.start);player.rotation.copy(a.rotation);return true;
 }
 clearView(camera,player,task=null){if(!this.root.visible)return;const focus=[...(this.reaction?[this.prize]:[]),...(task?.subjects||[])],nearFurniture=(this.campus?.stations||[]).filter(s=>s.g.position.distanceTo(player.position)<18).flatMap(s=>s.g.children.filter(o=>o!==s.prop).flatMap(o=>o.children.length?o.children:[o]));this.guard.prepare([...this.venue.root.children,...nearFurniture],player,focus);if(task?.point)this.guard.targets.push({point:task.point.clone(),owner:task.subjects?.[0]||this.prize});this.guard.guard(camera);}
}
