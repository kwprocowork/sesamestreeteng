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
Object.assign(ctx,{townView:'town',townPanorama:false,townCameraHeading:{heading:0},
  townWorld:{bounds:{left:-40,right:40,top:-40,bottom:40},cameraBounds:bounds,heightAt:townGrade},HOME,constrainActivityGoal});
ctx.player.userData={};
ctx.player.position.set(0,townGrade(0,0),0);
for(const aspect of [.74,1.78]){
  camera.aspect=aspect;camera.updateProjectionMatrix();
  for(const heading of [0,Math.PI/2,Math.PI,-Math.PI/2]){
    ctx.townCameraHeading.heading=heading;
    Object.assign(orbit,{yaw:0,pitch:0,zoom:1});
    vm.runInContext("aimTownCamera('town',false,1)",ctx);
    camera.updateMatrixWorld(true);
    const forward=new T.Vector3(Math.sin(heading),0,Math.cos(heading));
    const back=-camera.position.dot(forward);
    assert(back>6.5&&Math.abs(camera.position.y-3.1-townGrade(0,0))<1e-6,'lower eye level with a wider follow distance');
    assert(camera.getWorldDirection(new T.Vector3()).dot(forward)>.90,'street view follows the character heading');
    for(const y of [0,2.75]){
      const onScreen=new T.Vector3(0,y+ctx.player.position.y,0).project(camera);
      assert(Math.abs(onScreen.x)<.02&&Math.abs(onScreen.y)<.94,JSON.stringify({aspect,heading,y,onScreen,camera:camera.position.toArray(),look:ctx.lookCurrent.toArray()}));
    }
  }
}
ctx.player.position.set(29,townGrade(29,14),14);
ctx.townCameraHeading.heading=Math.PI/2;
Object.assign(orbit,{yaw:.2,pitch:-.60,zoom:1.25,manual:true});
vm.runInContext("aimTownCamera('town',false,1)",ctx);
assert(camera.position.y>=townGrade(camera.position.x,camera.position.z)+.799,'hillside orbit stays above the road');
console.log('PASS: actual touch handlers orbit in seven gameplay phases, pinch/centroid/remaining finger, no drag taps; original house angle and 45 enclosed poses; requested outdoor headings retained.');
