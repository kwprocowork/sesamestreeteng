import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
import {townGrade} from './dist/hillside-streets.js';
import {HOME} from './dist/town.js';
import {bindSceneGestures} from './dist/scene-gestures.js';
import {SchoolTHREE as T} from './dist/schoolbus/core.js';
import {clampHouseCamera,HOUSE_CAMERA_ZOOM,ROOM} from './dist/town-house.js';
import {constrainActivityGoal} from './dist/schoolbus/activity-bounds.js';
const source=fs.readFileSync('dist/game.js','utf8'),listeners=new Map(),canvas={style:{},addEventListener:(name,f)=>listeners.set(name,f),setPointerCapture(){}};
let taps=0;const orbit={yaw:0,pitch:0,zoom:1},camera=new T.PerspectiveCamera(55,1.78,.1,600),ctx={bindSceneGestures,THREE:T,renderer:{domElement:canvas},cameraOrbit:orbit,phase:'town-free',townView:'house',lesson:'letters',npcTalk:null,campusPointer:()=>false,miniPointer(){},taskCamera:{manual(){}},autoCamera:{manual(){}},$:()=>({hidden:true}),window:{addEventListener(){}},tapHallFeature:()=>false,tapRoomDoor:()=>false,insideHomeRoom:()=>false,tapNeighbour:()=>{taps++;return true;},cameraDrag:null};vm.createContext(ctx);vm.runInContext(source.slice(source.indexOf('function setupCameraDrag(){'),source.indexOf("$('resetCamera').onclick")),ctx);vm.runInContext('setupCameraDrag()',ctx);
const event=(id,x,y)=>({pointerId:id,pointerType:'touch',button:0,clientX:x,clientY:y,preventDefault(){}}),send=(kind,id,x,y)=>listeners.get(kind)({...event(id,x,y),type:kind});
for(const phase of ['town-free','explore','campus-say','campus-action','campus-task','show-act','chapter-intro']){ctx.phase=phase;const prior=orbit.yaw;send('pointerdown',1,200,200);send('pointermove',1,260,230);send('pointerup',1,260,230);assert.notEqual(orbit.yaw,prior,phase+' rotates');}
assert.equal(taps,0,'drag never selects or walks');assert(orbit.manual);
const prior=orbit.zoom;send('pointerdown',1,100,100);send('pointerdown',2,200,100);send('pointermove',2,300,100);assert(orbit.zoom<prior,'pinch apart zooms in');const angle=orbit.yaw;send('pointermove',1,150,120);assert.notEqual(orbit.yaw,angle,'two finger centroid orbits');send('pointerup',2,300,100);const remaining=orbit.yaw;send('pointermove',1,175,120);assert(Math.abs(orbit.yaw-remaining)<.2,'remaining finger continues without jump');send('pointerup',1,175,120);assert.equal(taps,0);
send('pointerdown',1,200,200);send('pointerup',1,200,200);assert.equal(taps,1,'single tap still selects');
assert(!source.slice(source.indexOf('function boundHomeView()'),source.indexOf('\n',source.indexOf('function boundHomeView()'))).includes('constrainActivityGoal'),'home never uses outdoor floor fitting');
Object.assign(ctx,{player:{position:new T.Vector3(0,0,8)},camera,cameraGoal:new T.Vector3(),lookGoal:new T.Vector3(),lookCurrent:new T.Vector3(),schoolHomeCamera:()=>false,houseOverview:false,homeAnimationShot:null,showcaseTransition:false,doorReveal:0,ROOM,HOUSE_CAMERA_ZOOM,clampHouseCamera,boundHomeView:()=>{clampHouseCamera(ctx.cameraGoal);clampHouseCamera(ctx.lookGoal);},applyCameraOrbit:null});
vm.runInContext(source.slice(source.indexOf('function applyCameraOrbit('),source.indexOf('\n',source.indexOf('function applyCameraOrbit(')))+';'+source.slice(source.indexOf('function aimTownCamera('),source.indexOf('function animateTown(')),ctx);
Object.assign(orbit,{yaw:0,pitch:0,zoom:1});vm.runInContext("aimTownCamera('house',false,1)",ctx);const defaultAngle=camera.position.clone().sub(ctx.lookCurrent);assert(defaultAngle.z>0&&Math.abs(defaultAngle.x/defaultAngle.z)<.3,'original front-to-back orientation');assert(defaultAngle.y/Math.hypot(defaultAngle.x,defaultAngle.z)<.8,'no forced overhead');
for(const yaw of [-1.2,-.6,0,.6,1.2])for(const pitch of[-.3,0,.3])for(const zoom of[.65,1,1.4]){Object.assign(orbit,{yaw,pitch,zoom});vm.runInContext("aimTownCamera('house',false,1)",ctx);assert(camera.position.x>-13.9&&camera.position.x<13.9);assert(camera.position.z>-7.60&&camera.position.z<10.12);assert(camera.position.y<8.13&&camera.position.y>0);}
const bounds=new T.Box3(new T.Vector3(-40,0,-40),new T.Vector3(40,9,40));
for(const yaw of [-1.2,-.6,0,.6,1.2]){const look=new T.Vector3(0,1.4,0),pos=look.clone().add(new T.Vector3(Math.sin(yaw)*12,9,Math.cos(yaw)*12));constrainActivityGoal(camera,pos,look,bounds,{position:new T.Vector3()});assert(Math.abs(Math.atan2(pos.x-look.x,pos.z-look.z)-yaw)<.01,'safe manual heading retained');}
const townOrbit={yaw:0,pitch:0,zoom:1,manual:false},heading=Math.PI;
Object.assign(ctx,{townView:'town',townPanorama:false,TOWN_FOLLOW_HEADING:heading,townOrbit,
  townWorld:{heightAt:townGrade},HOME,constrainActivityGoal,
  schoolWheel:null,wheelEye:new T.Vector3(),wheelTarget:new T.Vector3()});
ctx.player.userData={};
const forward=new T.Vector3(Math.sin(heading),0,Math.cos(heading));
for(const aspect of [.74,1.78]){
  camera.aspect=aspect;camera.updateProjectionMatrix();
  const arrivalZ=HOME.doorZ+2;
  const arrivalX=HOME.x+Number(source.match(/const TOWN_ARRIVAL_OFFSET=([\d.]+)/)[1]);
  ctx.player.position.set(arrivalX,townGrade(arrivalX,arrivalZ),arrivalZ);
  const entrance=new T.Vector3(HOME.x,townGrade(HOME.x,HOME.doorZ)+1.6,HOME.doorZ);
  vm.runInContext("aimTownCamera('town',false,1)",ctx);
  camera.updateMatrixWorld(true);
  const doorway=entrance.project(camera);
  assert(Math.abs(doorway.x)<.36&&Math.abs(doorway.x)>.08&&Math.abs(doorway.y)<.72,'house entrance fits the initial wide shot');
  const original=camera.position.clone(),zoom=camera.zoom;
  const position=new T.Vector3(23.5,townGrade(23.5,38.1),38.1);
  ctx.schoolWheel={root:{visible:true,position},focus:1,cameraSide:-1};
  vm.runInContext("aimTownCamera('town',false,1)",ctx);
  camera.updateMatrixWorld(true);
  for(const x of [-1.92,1.92])for(const y of [.5,4.4]){
    const point=position.clone().add(new T.Vector3(x,y,.4)).project(camera);
    assert(Math.abs(point.x)<1&&Math.abs(point.y)<1,'wheel fits during spin');
  }
  ctx.schoolWheel.focus=0;
  vm.runInContext("aimTownCamera('town',false,1)",ctx);
  assert(camera.position.distanceTo(original)<.001&&camera.zoom===zoom,'wheel restores town view');
  ctx.player.position.set(0,townGrade(0,0),0);
  for(const avatarHeading of [0,Math.PI/2,Math.PI,-Math.PI/2]){
    ctx.player.rotation={y:avatarHeading};
    vm.runInContext("aimTownCamera('town',false,1)",ctx);
    camera.updateMatrixWorld(true);
    assert(-camera.position.dot(forward)>9.2);
    assert(camera.getWorldDirection(new T.Vector3()).dot(forward)>.90,'town camera ignores avatar heading');
    for(const y of [0,2.75]){
      const screen=new T.Vector3(0,y+ctx.player.position.y,0).project(camera);
      assert(Math.abs(screen.x)<.02&&Math.abs(screen.y)<.94);
    }
  }
}
Object.assign(townOrbit,{yaw:.48,pitch:-.21,zoom:1.32,manual:true});
const view=()=>{
  vm.runInContext("aimTownCamera('town',false,1)",ctx);
  return camera.position.clone().sub(ctx.lookCurrent);
};
const start=view();
ctx.player.position.set(29,townGrade(29,14),14);
ctx.player.rotation.y=-Math.PI/2;
assert(view().distanceTo(start)<1e-7,'movement translates the town camera without adjusting its angle or zoom');
assert(camera.position.y>=townGrade(camera.position.x,camera.position.z)+.799,'hillside orbit stays above the road');
console.log('PASS: actual touch gestures, 45 enclosed house camera poses, and movement-only town following with fixed orbit.');
