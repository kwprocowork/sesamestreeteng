import {HomeRoutineEffects} from './dist/home-routine-effects.js';
import {existsSync} from 'node:fs';
import {CAMP} from './dist/camp-living-room.js';
import {HOME_ROUTINES,MAT_WORLD,PLAYMAT_PLACEMENT} from './dist/schoolbus/layout.js';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import * as THREE from './dist/assets/three.module.js';
import {TownWorld, routePoint} from './dist/town.js';
import {
  ROOM, HOUSE_STATIONS, HOUSE_COLLECTION, HOUSE_CAMERA_ZOOM, clampHouseCamera, pickCabinetFigures, HOUSE_DOOR, SHOWCASE, showcaseCameraGoal, entranceCameraGoal, PLAY_MAT_COLOR, canWalkInHouse, houseRoute, SHELF_CAPACITY,
  shelfPageCount, shelfPageWords, POSTER_BANK, pickHousePosters, HOUSE_MURAL_PANELS
} from './dist/town-house.js';
import {HOME_GOODS, HOUSE_SLOTS, canPlaceOnFloor, chooseBedItem, placedHouseBlocks, placeHouseItem} from './dist/home-goods.js';
import {buyItem,equipItem,normalizeShop} from './dist/shop.js';
import {VOCABULARY} from './dist/vocabulary.js';

function assertReachable(from,to,blocks=[]) {
  const path=houseRoute(from,to,blocks);
  assert(path,JSON.stringify({from,to}));
  assert.deepEqual(path[0],from);
  assert.deepEqual(path.at(-1),to);
  for(let i=0;i<=400;i++){
    const [x,z]=routePoint(path,i/400);
    assert(canWalkInHouse(x,z,blocks),'house route clips furniture or a fence');
  }
}
const hallStations=[...HOUSE_STATIONS.filter(s=>!s.area), ...Object.values(CAMP).map(c=>({point:c.approach})),{point:[HOME_ROUTINES.fridge.approach[0],HOME_ROUTINES.fridge.approach[2]]}];
assert(hallStations.every(station=>canWalkInHouse(...station.point)));
for(const from of [ROOM.start,ROOM.mat,...hallStations.map(s=>s.point)]){
  for(const to of hallStations.map(s=>s.point))assertReachable(from,to);
}

const maxBlocks=HOUSE_SLOTS.map(spot=>[spot.x-1.51,spot.x+1.51,spot.z-1.51,spot.z+1.51]);
assert(hallStations.every(station=>canWalkInHouse(...station.point,maxBlocks)));
for(const from of [ROOM.start,ROOM.mat,...hallStations.map(s=>s.point)])
  for(const to of hallStations.map(s=>s.point))assertReachable(from,to,maxBlocks);

for(let i=0;i<HOUSE_SLOTS.length;i++)for(let j=i+1;j<HOUSE_SLOTS.length;j++){
  const a=maxBlocks[i],b=maxBlocks[j];
  assert(a[1]<=b[0]||b[1]<=a[0]||a[3]<=b[2]||b[3]<=a[2],'maximum item footprints do not overlap');
}
const purchase={stickers:100,ownedItems:[],equippedItem:null};
assert(buyItem(purchase,'berry-sofa').ok);
assert(!equipItem(purchase,'berry-sofa'));
assert(buyItem(purchase,'cloud-chair').ok);
assert(placeHouseItem(purchase,'berry-sofa',HOUSE_SLOTS[0].id));
purchase.houseLayout['berry-sofa'].turn=3; // Imported layouts face inward after migration.
assert(!placeHouseItem(purchase,'cloud-chair',HOUSE_SLOTS[0].id,2));
assert(placeHouseItem(purchase,'cloud-chair',HOUSE_SLOTS[1].id,0));
assert(placeHouseItem(purchase,'cloud-chair','storage'));
assert(!placeHouseItem(purchase,'moon-bookcase',HOUSE_SLOTS[2].id));
assert(buyItem(purchase,'sheets-stars').ok&&buyItem(purchase,'bed-bunny').ok);
assert(chooseBedItem(purchase,'sheets-stars')&&chooseBedItem(purchase,'bed-bunny'));
const reload=normalizeShop(JSON.parse(JSON.stringify(purchase)));
assert.equal(reload.houseLayout['berry-sofa'].turn,1);
assert.equal(reload.houseSheets,'sheets-stars');
assert.equal(reload.housePlush,'bed-bunny');
assert(placedHouseBlocks(reload.houseLayout).length===1);
assert(chooseBedItem(reload,'bed-bunny'));
assert.equal(reload.housePlush,null);
assert(!canWalkInHouse(PLAYMAT_PLACEMENT.x-2.5,MAT_WORLD.front),'padded-mat fence blocks movement');
assert(canWalkInHouse(PLAYMAT_PLACEMENT.x-1.5*PLAYMAT_PLACEMENT.scale,MAT_WORLD.front),'padded-mat gate permits movement');
assert(!canWalkInHouse(10,14.87),'the front return wall stops movement');
assert.deepEqual(ROOM.door,[0,9.28]);
assert(HOUSE_STATIONS.some(station=>station.id==='exit'&&station.point[0]===0&&station.point[1]>9),'main door is centred on the front wall');

assert(HOUSE_STATIONS.find(station=>station.id==='cabinet').action==='Look at the showcase');
const testCamera=new THREE.PerspectiveCamera(55,1,.1,100);
for(const aspect of [.49,.73,1.3,1.78,2.1]){
  const eye=new THREE.Vector3(),look=new THREE.Vector3();
  showcaseCameraGoal(eye,look,aspect,55,{yaw:0,pitch:0,zoom:1});
  Object.assign(testCamera,{aspect});testCamera.position.copy(eye);testCamera.lookAt(look);
  testCamera.updateProjectionMatrix();testCamera.updateMatrixWorld(true);
  for(const x of [-SHOWCASE.width/2,SHOWCASE.width/2])for(const y of [.21,SHOWCASE.height]){
    const point=new THREE.Vector3(x,y,SHOWCASE.z+.57).project(testCamera);
    assert(Math.abs(point.x)<.96&&Math.abs(point.y)<.96,'close-up keeps the complete display in frame');
  }
}
for(let i=0;i<=20;i++){
  const eye=new THREE.Vector3(0,5.12,9.65),look=new THREE.Vector3(0,.70,-3.37);
  entranceCameraGoal(eye,look,i/20);
  assert(Math.hypot(look.x-eye.x,look.z-eye.z)>5.9,'entrance camera turns without crossing its target');
}
const words=Object.keys(VOCABULARY);
assert(words.length>SHELF_CAPACITY);
assert.deepEqual(Array.from({length:shelfPageCount(words)},(_,i)=>shelfPageWords(words,i)).flat(),words);
assert.equal(shelfPageCount([]),1);

assert.equal(POSTER_BANK.length,10);
for(const asset of POSTER_BANK)assert(fs.readFileSync('dist/'+asset).subarray(8,12).toString()==='WEBP');
const firstPair=pickHousePosters([],()=>0);
const nextPair=pickHousePosters(firstPair,()=>0);
assert.equal(new Set(firstPair).size,6);
assert.notDeepEqual(nextPair,firstPair);

const renderedWords=[];
const posters=[];
globalThis.document={createElement:()=>({getContext:()=>({
  fillRect(){},clearRect(){},drawImage(image){posters.push(image.src);},
  measureText:t=>({width:t.length*27}),
  fillText:text=>renderedWords.push(text),
})})};
const scene=new THREE.Scene();scene.background=new THREE.Color(0xffffff);scene.fog=new THREE.Fog(0xffffff,30,60);
function model(geometry,color,x,y,z,group){
  const mesh=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({color}));
  mesh.position.set(x,y,z);group.add(mesh);return mesh;
}
const figurines=[];
const firstDisplay=pickCabinetFigures([],()=>0);
const nextDisplay=pickCabinetFigures(firstDisplay.map(entry=>entry.name),()=>0);
assert.equal(new Set(firstDisplay.map(entry=>entry.name)).size,8);
assert.equal(new Set(firstDisplay.map(entry=>entry.kind)).size,3);
assert(new Set(firstDisplay.map(entry=>entry.size)).size>3);
assert.notDeepEqual(nextDisplay.map(entry=>entry.name),firstDisplay.map(entry=>entry.name));
globalThis.Image=class {
  naturalWidth=250;naturalHeight=360;
  set src(value){this.path=value;if(value.includes('house-mural'))posters.push(value);queueMicrotask(()=>this.onload());}
  get src(){return this.path;}
};
const world=new TownWorld(scene,{
  cube:(c,x,y,z,w,h,d,g)=>model(new THREE.BoxGeometry(w,h,d),c,x,y,z,g),
  cyl:(c,x,y,z,r,h,g)=>model(new THREE.CylinderGeometry(r,r,h,8),c,x,y,z,g),
  orb:(c,x,y,z,w,h,d,g)=>{
    const mesh=model(new THREE.SphereGeometry(1,8,6),c,x,y,z,g);
    mesh.scale.set(w,h,d);return mesh;
  },
  figure:name=>{figurines.push(name);return new THREE.Group();},
  portrait:async()=>({aspect:.72,texture:new THREE.Texture()}),

});
await world.refreshPosters();
const displayed=world.refreshCabinet();
await Promise.resolve();
const collection=world.house.getObjectByName('cabinet collectibles');
const caseGlass=world.house.getObjectByName('Showcase glass');
assert(caseGlass.material.transparent&&caseGlass.material.opacity<.25&&!caseGlass.material.depthWrite);
assert(new THREE.Box3().setFromObject(collection.parent).getSize(new THREE.Vector3()).x<4,'smaller showcase cabinet');
const doorLeaf=world.mainDoor.getObjectByName('Main door leaf');
const initialDoorMaterial=doorLeaf.material;
world.mainDoor.userData.reveal(1);
assert(doorLeaf.material.transparent&&doorLeaf.material.opacity>.5&&doorLeaf.material.opacity<1);
world.mainDoor.userData.reveal(0);
assert.equal(doorLeaf.material,initialDoorMaterial);
for(const node of world.suite.doors.hall){
 const tone=new THREE.Color(node.userData.trimColor).getHSL({});
 assert(tone.s<.34&&tone.l>.52,'door palette remains muted');
}
assert.equal(collection.children.filter(obj=>obj.userData.collectibleKind).length,8);
assert(figurines.every(name=>HOUSE_COLLECTION.includes(name)));
const freshDisplay=world.refreshCabinet();
await Promise.resolve();
assert.notDeepEqual([...freshDisplay.map(entry=>entry.name)].sort(),[...displayed.map(entry=>entry.name)].sort());
assert.deepEqual(posters,HOUSE_MURAL_PANELS.map(({file})=>'assets/house-mural/'+file+'.webp'));
for(const {file} of HOUSE_MURAL_PANELS){
  const panel=world.house.getObjectByName('Video wall art: '+file);
  assert(panel.visible&&panel.material.map);
  assert(existsSync('dist/assets/house-mural/'+file+'.webp'));
}
await world.refreshPosters();
assert.equal(posters.length,HOUSE_MURAL_PANELS.length);
for(const label of ['Wardrobe','Word Library','Bedroom','Figure Cabinet','Toy Cupboard','Furniture shelves'])
  assert(renderedWords.includes(label),label);
for(let i=0;i<shelfPageCount(words);i++)world.updateShelf(shelfPageWords(words,i));
assert(words.every(word=>renderedWords.includes(word)),'every saved word can appear on the shelf');
assert(!renderedWords.includes('Play Mat'));
assert(!renderedWords.includes('Main Door'),'no sign is painted above the door');
const wardrobe=world.suite.groups.bedroom.getObjectByName('right-facing wardrobe');
const facing=new THREE.Vector3(0,0,1).applyEuler(wardrobe.rotation);
assert(facing.x>.999&&Math.abs(facing.z)<.001&&wardrobe.position.x<9);
const mat=world.house.children.filter(o=>o.isMesh&&o.material.color.getHex()===PLAY_MAT_COLOR);
assert.equal(mat.length,0,'SchoolWorld owns the original reference mat surface');
const complete={ownedItems:HOME_GOODS.map(item=>item.id),houseLayout:{},houseSheets:'sheets-ocean',housePlush:'bed-bear'};
const floorItems=HOME_GOODS.filter(canPlaceOnFloor);
HOUSE_SLOTS.forEach((spot,i)=>assert(placeHouseItem(complete,floorItems[i].id,spot.id)));
world.syncHomeItems(complete);
const toyModels=HOME_GOODS.filter(item=>item.kind==='toy').map(item=>world.suite.groups.reading.getObjectByName(item.id));
assert(toyModels.every(toy=>toy?.parent.name==='Toys on the reading cupboard'),'owned toys appear on the cupboard shelves');
assert(world.suite.groups.bedroom.getObjectByName('bed-bear')?.position.y>0);
for(const item of floorItems)assert(scene.getObjectByName(item.id),'placed and stored goods have models');
assert.equal(world.houseObstacles.length,HOUSE_SLOTS.length);
world.show('house');
scene.updateMatrixWorld(true);
const shell=['left','right','front','back','ceiling'].map(face=>world.house.getObjectByName('house '+face));
assert(shell.filter(face=>face.name!=='house ceiling').every(face=>face.visible));assert(world.house.getObjectByName('house ceiling').visible,'enclosed ceiling contains freely adjusted interior views');
assert.equal(HOUSE_CAMERA_ZOOM,.58);
const clamped=clampHouseCamera(new THREE.Vector3(100,50,100));
assert(clamped.x<19.65&&clamped.y<10.75&&clamped.z<14.88);
const inside=new THREE.Vector3(0,1.8,0);
for(const direction of [[0,0,1],[0,0,-1],[1,0,0],[-1,0,0],[0,1,0]]){
  const ray=new THREE.Raycaster(inside,new THREE.Vector3(...direction),0,75);
  assert(ray.intersectObjects([...shell,world.mainDoor],true).length>0,'no opening to the outside');
}
for(const [name,expected] of [['toy cupboard',-1]]){
  const station=world.suite.groups.reading.getObjectByName(name);
  const facing=new THREE.Vector3(0,0,1).applyEuler(station.rotation);
  assert(Math.abs(facing.x-expected)<.01&&station.position.x>7);
}
assert(!world.house.getObjectByName('notes desk'));
assert(!world.house.getObjectByName('Story booth'));
const bed=world.camp.bed;
assert.equal(bed.rotation.y,-Math.PI/2);
world.house.updateMatrixWorld(true);
const bedBounds=new THREE.Box3().setFromObject(bed);
assert(bedBounds.max.x>13.6&&bedBounds.max.x<13.80,'bed headboard sits just inside right wall');
assert(bed.getObjectByName('White duvet with draped sides'));
assert(world.camp.horse.getObjectByName('Rocking horse moving body'));
assert(!HOUSE_STATIONS.some(s=>s.id==='computer'));
const {rooms,roomClamp,roomWalk}=await import('./dist/home-rooms.js');
for(let i=0;i<=100;i++)assert(roomWalk('bedroom',ROOM.bed[0],ROOM.sleepStart[1]+(ROOM.bed[1]-ROOM.sleepStart[1])*i/100),'bedtime aisle');
for(const name of ['Yellow A-frame hideaway','Living-room bounce bed','Aqua sofa by the storeroom','Cloud ceiling light','Pleated window alcove','Musical wall relief','Rainbow floor and ceiling tracks']){
 assert(world.house.getObjectByName(name),name+' is visible room geometry');
}
const cupboard=HOUSE_STATIONS.find(station=>station.id==='toy-cupboard');
assert(cupboard.area==='reading'&&cupboard.point[0]>4,'cupboard is inside the reading room');
assert(!world.house.getObjectByName('toy cupboard'));
const rack=world.suite.groups.storage.getObjectByName('Tall six-level furniture shelf');
assert(rack&&rack.children.length>25);
const rackBounds=new THREE.Box3().setFromObject(rack);
assert(rackBounds.max.x>24.5&&rackBounds.max.x<25&&rackBounds.min.x>22.9,'shelf stands against the storeroom side wall');
assert(!roomWalk('storage',24,9)&&roomWalk('storage',16,9),'shelf collision follows the furniture and leaves the centre open');
assert(world.camp.lounge.position.z<CAMP.tent.z&&world.camp.lounge.position.x>12);
const wallSize=world.house.getObjectByName('house back').children[0].geometry.parameters;
assert.equal(wallSize.width,27.8);assert.equal(wallSize.height,8.13);
assert(!canWalkInHouse(14,0)&&!canWalkInHouse(0,12.1));
assert.equal(world.house.getObjectByName('Aqua sofa by the storeroom').visible,true);
world.syncHomeItems({...complete,houseLayout:{}});
assert.equal(world.house.getObjectByName('Aqua sofa by the storeroom').visible,true);
for(const [key,r] of Object.entries(rooms)){
  world.setHomeArea(key);
  assert(!world.house.visible);
  for(const [id,group] of Object.entries(world.suite.groups))assert.equal(group.visible,id===key);
  assert(roomWalk(key,...r.spawn));
  const approach=[r.doorX,r.bounds[2]+2.1];
  const goals=[approach,...HOUSE_STATIONS.filter(s=>s.area===key).map(s=>s.point)];
  if(key==='wash')goals.push([-16.6,-3.9]);
  if(key==='bedroom')goals.push(ROOM.bed);
  // Walk a grid with the actual active-room collision predicate.
  const seen=new Set(),queue=[r.spawn];
  for(let i=0;i<queue.length;i++){
    const [x,z]=queue[i];
    for(const [dx,dz] of [[.5,0],[-.5,0],[0,.5],[0,-.5]]){
      const nx=x+dx,nz=z+dz,id=nx.toFixed(2)+','+nz.toFixed(2);
      if(!seen.has(id)&&world.canWalk(nx,nz,'house')){seen.add(id);queue.push([nx,nz]);}
    }
  }
  for(const [x,z] of goals)assert(queue.some(([a,b])=>Math.hypot(a-x,b-z)<.5),key+' reaches station/return');
  const g=world.suite.groups[key],p=new THREE.Vector3(...[r.spawn[0],2,r.spawn[1]]);
  g.updateMatrixWorld(true);
  for(const direction of [[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0],[0,-1,0]]){
    const ray=new THREE.Raycaster(p,new THREE.Vector3(...direction));
    assert(ray.intersectObject(g,true).length,key+' camera is enclosed');
  }
  assert(world.suite.doors[key][0].userData.homeDoorKey==='hall');
  assert(roomClamp(key,new THREE.Vector3(100,100,100)).y<8);
}
world.setHomeArea('hall');
assert(world.house.visible&&Object.values(world.suite.groups).every(g=>!g.visible));
const washroom=world.suite.groups.wash;
const curtain=washroom.getObjectByName('Toilet privacy curtain');
assert(washroom.getObjectByName('Toilet fixture').visible);
assert(!washroom.getObjectByName('Opaque toilet stall'));
assert(!curtain.visible);
assert.equal(curtain.children.length,7); // four walls, roof and two rails
curtain.visible=true;
scene.updateMatrixWorld(true);
for(const [x,z] of [[1,0],[-1,0],[0,1],[0,-1]]){
 const ray=new THREE.Raycaster(new THREE.Vector3(-6.4,2.6,-1.3),new THREE.Vector3(x,0,z));
 assert(ray.intersectObject(curtain,true).some(({object})=>object.material.opacity===1),'curtain is opaque on all four sides');
}
curtain.visible=false;
assert(washroom.getObjectByName('Whale bathtub'));
assert(!washroom.getObjectByName('Bubble bath foam').visible);
const [fx,,fz]=HOME_ROUTINES.fridge.approach;
assertReachable(ROOM.start,[fx,fz],maxBlocks);
assert.equal(HOME_ROUTINES.fridge.z,.15,'fridge takes the old cupboard bay');
assert(Math.hypot(fx+10.65,fz+5.65)>4,'the fridge and washroom have separate approaches');
const [sx,sz]=ROOM.start;
const cameraStart=clampHouseCamera(new THREE.Vector3(sx*.69+2.05,8.9,sz*.63+13)),
  playerHead=new THREE.Vector3(sx,2.6,sz);
const sight=new THREE.Raycaster(cameraStart,playerHead.clone().sub(cameraStart).normalize(),0,cameraStart.distanceTo(playerHead));
assert.equal(sight.intersectObject(world.mainDoor,true).length,0,'the foreground door does not cover the player');
assert(HOUSE_DOOR.height>=4.4&&HOUSE_DOOR.width>=3.4,'entrance clears tall friends and their accessories');
assert.equal(world.mainDoor.rotation.y,0);
world.show('house',true);
assert(world.night.visible);
delete globalThis.document;delete globalThis.Image;

const source=fs.readFileSync('dist/game.js','utf8');
const start=source.indexOf('function interactTown()');
const calls=[];
const state=vm.createContext({
  schoolWorld:null,townView:'house',startQuietRoutine:kind=>calls.push(kind),data:{carriedToy:null},toast(){},HOME:{id:'house'},$(){return {hidden:true};},
  exploreStreet:()=>calls.push('exit'),openTownActivities:()=>calls.push('stories'),
  openShowcase:()=>calls.push('showcase'),openShop:view=>calls.push(view),
  vocabularyBank:source=>calls.push(source),journal:()=>calls.push('notes'),
  openHouseCollection:(view='storage')=>calls.push(view),
});
vm.runInContext(source.slice(start,source.indexOf('function markTownDestination(',start)),state);
for(const townNear of HOUSE_STATIONS.filter(s=>!s.id.startsWith('door-'))){state.townNear=townNear;vm.runInContext('interactTown()',state);}
assert.deepEqual(calls,['bath','toilet','nap','exit','wardrobe','house-shelf','showcase','toys','storage']);
const controls=new Map(),inspectionOrbit={yaw:1.1,pitch:.25,zoom:.85,manual:true};
const cabinetCtx=vm.createContext({
 THREE,ROOM,SHOWCASE,townView:'house',phase:'town-free',townWorld:world,player:new THREE.Group(),
 npcTalk:null,schoolWorld:null,reducedTownMotion:{matches:true},insideHomeRoom:()=>false,
 stopInput(){},display:{},cameraOrbit:inspectionOrbit,
 document:{body:{classList:{add(){},remove(){}}}},
 $:id=>{if(!controls.has(id))controls.set(id,{hidden:true,focus(){}});return controls.get(id);}
});
const featureStart=source.indexOf('let showcaseOrbit=null,');
vm.runInContext(source.slice(featureStart,source.indexOf('function homeStations()',featureStart)),cabinetCtx);
cabinetCtx.player.position.set(...[0,0,4.95]);
vm.runInContext('setDoorPreview(1)',cabinetCtx);
assert.equal(doorLeaf.material,initialDoorMaterial,'the entrance cue stays off at the default spawn');
cabinetCtx.player.position.set(...[0,0,8.7]);
vm.runInContext('setDoorPreview(1)',cabinetCtx);
assert(doorLeaf.material.opacity<.95);
vm.runInContext('resetDoorPreview();openShowcase()',cabinetCtx);
assert.equal(cabinetCtx.phase,'house-showcase');
assert(controls.get('playControls').hidden&&!controls.get('showcaseDone').hidden);
vm.runInContext('closeShowcase()',cabinetCtx);
assert.equal(cabinetCtx.phase,'town-free');
assert.deepEqual(inspectionOrbit,{yaw:1.1,pitch:.25,zoom:.85,manual:true});
// Use the real game input functions to tap every 3D door and its return on two screen shapes.
for(const [width,height] of [[390,844],[1280,720]]){
 const camera=new THREE.PerspectiveCamera(55,width/height,.1,100);
 const el={hidden:true,animate(){}},player=new THREE.Group(),ctx=vm.createContext({
   townView:'house',phase:'town-free',townWorld:world,homeRooms:rooms,HOUSE_STATIONS,THREE,player,camera,
   renderer:{domElement:{getBoundingClientRect:()=>({left:0,top:0,width,height})}},
   $:()=>el,document:{body:{classList:{toggle(){}}}},npcTalk:null,schoolWorld:{},schoolMove:null,
   stopInput(){},resetDoorPreview(){},beacon:{},houseDoorGuide:false,houseOverview:false,matArrangeMode:false,data:{},
   cameraOrbit:{},townLandmark:'',townNear:null,reducedTownMotion:{matches:true},
   aimTownCamera(){},updateHouseWayfinding(){},schoolLifeUI(){}
 });
 vm.runInContext(source.slice(source.indexOf('function openHomeDoor('),source.indexOf('function homeStations(')),ctx);
 world.show('house');
 for(const [key,r] of Object.entries(rooms)){
   for(const [from,to,door] of [['hall',key,world.suite.doors.hall.find(g=>g.userData.homeDoorKey===key)],[key,'hall',world.suite.doors[key][0]]]){
     assert.equal(world.homeArea,from);
     const p=door.position.clone().add(new THREE.Vector3(0,2,0));
     camera.position.copy(p).add(new THREE.Vector3(0,.5,6));camera.lookAt(p);camera.updateMatrixWorld(true);
     scene.updateMatrixWorld(true);
     assert(vm.runInContext('tapRoomDoor('+width/2+','+height/2+')',ctx));
     assert.equal(world.homeArea,to);
     assert(world.canWalk(player.position.x,player.position.z,'house'));
   }
 }
}
const pickerCalls=[];
const picker=vm.createContext({
  showNarrationNote:()=>{},startWelcomeMusic:()=>pickerCalls.push('music'),friends:options=>pickerCalls.push(options.startAtHouse),
});
const pickerStart=source.indexOf('function startTownPicker()');
vm.runInContext(source.slice(pickerStart,source.indexOf('function getTownWorld()',pickerStart)),picker);
vm.runInContext('startTownPicker()',picker);
assert.deepEqual(pickerCalls,['music',true]);
assert(source.includes("$('frontStart').onclick=startTownPicker"));
const html=fs.readFileSync('dist/index.html','utf8');
assert(html.includes('id="frontStart">START</button>'));
assert(html.indexOf('id="houseControls"')<html.indexOf('id="world"'));
assert(html.indexOf('id="narrationNote"')<html.indexOf('id="world"'));
assert(/id="townMap"[^>]*>[^<]*<\/button><button id="parentsCorner"/.test(html));
assert(html.includes('id="lifeActions" hidden'));
assert(!html.includes('id="townActivities"'));
const ui={narrationNote:{hidden:true},narrationLine:{textContent:''}};
const caption=vm.createContext({renderer:null,$:id=>ui[id]});
vm.runInContext(source.slice(source.indexOf('function showNarrationNote('),source.indexOf('function speak(')),caption);
vm.runInContext('showNarrationNote("Where is the ball?")',caption);
assert.equal(ui.narrationNote.hidden,false);
assert.equal(ui.narrationLine.textContent,'Where is the ball?');
vm.runInContext('showNarrationNote()',caption);
assert.equal(ui.narrationNote.hidden,true);
assert.match(fs.readFileSync('dist/town.css','utf8'),/#frontStart\{justify-content:center/);
const moves=[];
const elements=Object.fromEntries(['houseControls','world','townHud','townToolbar','targetLabel','topNotices'].map(id=>[id,{id,prepend(...children){moves.push([id,...children.map(child=>child.id)]);},append(...children){moves.push([id,...children.map(child=>child.id)]);}}]));
const hud=vm.createContext({townView:'town',$:id=>elements[id],document:{body:{classList:{toggle(){}}}}});
const controlsStart=source.indexOf('function setHouseControls(');
vm.runInContext(source.slice(controlsStart,source.indexOf('function syncTownToolbar(',controlsStart)),hud);
vm.runInContext('setHouseControls(true);setHouseControls(false)',hud);
assert.deepEqual(moves,[
 ['houseControls','townHud','townToolbar'],['topNotices','targetLabel'],
 ['houseControls','townHud','townToolbar'],['topNotices','targetLabel']
]);
console.log('PASS: furniture and gate collision, all house station routes, exterior-wall door, posters, rotating Sesame Street collectibles, all word shelf pages, bedtime route, enclosed shell, shop purchases, rotation, storage, and bedding persistence.');

// An interior camera must see actual house geometry in every viewport corner.
world.show('house');
const roomCamera=new THREE.PerspectiveCamera(55,1.78,.1,600),roomRay=new THREE.Raycaster();
roomCamera.zoom=HOUSE_CAMERA_ZOOM;roomCamera.updateProjectionMatrix();
for(const yaw of[-1.2,-.6,0,.6,1.2])for(const pitch of[-.3,0,.3])for(const zoom of[.65,1,1.4]){
 const target=new THREE.Vector3(0,2.5,0),sphere=new THREE.Spherical().setFromVector3(new THREE.Vector3(2.05,6.4,14.12));sphere.theta+=yaw;sphere.phi+=pitch;sphere.radius*=zoom;roomCamera.position.copy(clampHouseCamera(target.clone().add(new THREE.Vector3().setFromSpherical(sphere))));roomCamera.lookAt(target);roomCamera.updateMatrixWorld(true);for(const x of[-1,1])for(const y of[-1,1]){roomRay.setFromCamera(new THREE.Vector2(x,y),roomCamera);assert(roomRay.intersectObject(world.house,true).some(h=>{for(let n=h.object;n;n=n.parent)if(!n.visible)return false;return true;}),'enclosed house fills the viewport');}
}
console.log('PASS: all viewport corners hit real house geometry across 45 interior camera poses.');

const foam=washroom.getObjectByName('Bubble bath foam');
const actor=new THREE.Group(),gains=[],classes=new Set();
const routine=vm.createContext({HomeRoutineEffects,camera:roomCamera,townView:'house',phase:'town-free',townWorld:world,schoolWorld:{poseRig:()=>new THREE.Group()},schoolMove:null,
 player:actor,THREE,stopInput(){},stopSpeech(){},toast(){},$:()=>({}),
 document:{body:{classList:{add:name=>classes.add(name),remove:name=>classes.delete(name)}}},
 dailyLife:{nap:()=>gains.push('nap'),toilet:()=>gains.push('toilet'),wash:()=>gains.push('bath')},
 happyFeedback:{burst:()=>gains.push('celebration')},setCharacterPose(){},saveSchoolDay(){},schoolLifeUI(){},
 reducedTownMotion:{matches:false}
});
vm.runInContext(source.slice(source.indexOf('let quietRoutine='),source.indexOf('function insideHomeRoom')),routine);
for(const [kind,room] of [['toilet','wash'],['nap','bedroom'],['bath','wash']]){
 world.homeArea=room;actor.position.set(-15.2,0,-5.58);
 vm.runInContext("startQuietRoutine('"+kind+"');tickQuietRoutine(2.3);",routine);
 if(kind==='toilet'){
   assert(!actor.visible&&curtain.visible&&classes.has('private-toilet'));
 }else if(kind==='nap')assert.equal(actor.rotation.x,-Math.PI/2);
 else{
   assert(actor.visible&&foam.visible);
   assert(Math.abs(actor.position.z+7.87)<.01,'player enters the tub');
   foam.updateWorldMatrix(true,true);
   assert(new THREE.Box3().setFromObject(foam).max.y<2.1,'foam keeps the face clear');
 }
 vm.runInContext('tickQuietRoutine(5.3)',routine);
 assert(actor.visible&&!curtain.visible&&!foam.visible&&!classes.has('private-toilet'));
 assert.deepEqual(actor.position.toArray(),[-15.2,0,-5.58]);
}
assert.deepEqual(gains,['toilet','nap','bath','celebration']);

world.show('house');
scene.updateMatrixWorld(true);
const campCamera=new THREE.PerspectiveCamera(55,.72,.1,100);
const viewWidth=390,viewHeight=844,started=[];
const shade={hidden:true};
const playContext=vm.createContext({
  THREE,townView:'house',phase:'town-free',townWorld:world,insideHomeRoom:()=>false,
  schoolWorld:{fridgeRoot:new THREE.Group(),activity:null},npcTalk:null,$:()=>shade,
  renderer:{domElement:{getBoundingClientRect:()=>({left:0,top:0,width:viewWidth,height:viewHeight})}},
  camera:campCamera,schoolPlay:id=>started.push(id),
});
vm.runInContext(source.slice(source.indexOf('function tapCampPlay('),source.indexOf('function schoolTap(')),playContext);
for(const [key,x,y,z] of [
 ['bed',9.58,1.0,7.35],['tent',10.55,2.6,3.35],['horse',7.70,.83,4.08]
]){
  campCamera.position.set(x-4.2,3.3,z+3.1);
  campCamera.lookAt(x,y,z);campCamera.updateMatrixWorld(true);
  assert(vm.runInContext(`tapCampPlay(${viewWidth/2},${viewHeight/2})`,playContext),key+' can be tapped on its visible model');
  assert.equal(started.at(-1),'camp-'+key);
}
assert(source.includes("['exit','cabinet'].includes(townNear?.id)||townNear?.id?.startsWith('school-camp-')"));
assert(source.includes("atHomeFeature||townNear?.civic||townCommunityPlay||townCommunityMove||townNear?.id==='emporium'||townNear?.id==='school-bike'||!talkToNearbyFriend()"));
assert(source.includes("if(end.playCamp||end.dining)player.position.copy(end.to)"));
console.log('PASS: visible campground props can be tapped in the real room geometry, with clear and collision-checked activity approaches.');

const {starterFurnitureState,STARTER_FURNITURE,starterBox,restoreStarterFurniture}=await import('./dist/storage-furniture.js');
const {canPlaceRoomFurniture}=await import('./dist/town-house.js');
const basics={ownedItems:[],houseLayout:{}};
world.syncHomeItems(basics);
world.show('house');
assert.equal(world.starter.models.size,3);
for(const model of world.starter.models.values())assert.equal(model.parent,world.suite.groups.storage);
assert.equal(world.storageObstacles.length,3);
const furniturePlayer=new THREE.Group();scene.add(furniturePlayer);
const uiNodes=new Map(),furnitureNode=id=>{
 if(!uiNodes.has(id))uiNodes.set(id,{hidden:true,onclick:null});
 return uiNodes.get(id);
};
const furnitureUI=vm.createContext({
 THREE,townWorld:world,townView:'house',phase:'town-free',data:basics,schoolWorld:{},player:furniturePlayer,scene,
 STARTER_FURNITURE,starterFurnitureState,starterBox,canPlaceRoomFurniture,
 $:furnitureNode,stopInput(){},save(){},syncToyPlay(){world.syncHomeItems(basics);},
 updateHouseWayfinding(){},refillNeed(){},toast(){},npcTalk:null,
});
vm.runInContext(source.slice(source.indexOf('function starterStations('),source.indexOf('function tapHouseToy(')),furnitureUI);
world.setHomeArea('storage');
furniturePlayer.position.set(12.2,0,7.25);
vm.runInContext("takeStarterFurniture('table')",furnitureUI);
assert.equal(basics.starterFurniture.held,'table');
assert.equal(world.storageObstacles.length,2);
assert.equal(world.starter.models.get('table').parent,world.starter.carry);
world.starter.tick(furniturePlayer,true);
assert(world.starter.carry.visible&&world.starter.carry.parent===scene);
world.setHomeArea('hall');
furniturePlayer.position.set(ROOM.start[0],0,ROOM.start[1]);
assert.equal(vm.runInContext('placeStarterFurniture(0,9.28)',furnitureUI),false,'door remains clear');
assert.equal(vm.runInContext('placeStarterFurniture(4.7,3.9)',furnitureUI),false,'playmat stays available');
furnitureNode('rotateFurniture').onclick();
assert.equal(vm.runInContext('placeStarterFurniture(-11,8)',furnitureUI),true);
assert.deepEqual(basics.starterFurniture.placed.table,{x:-11,z:8,turn:1});
assert.equal(world.starter.models.get('table').parent,world.house);
assert(!world.canWalk(-11,8,'house'));
world.syncHomeItems(JSON.parse(JSON.stringify(basics)));
assert.equal(world.starter.models.get('table').rotation.y,Math.PI/2);
for(const door of HOUSE_STATIONS.filter(x=>x.id.startsWith('door-')))assertReachable(ROOM.start,door.point,world.houseObstacles);
console.log('PASS: free table and both chairs, storage collision, carry between rooms, protected floor placement, rotation, and reload.');

world.setHomeArea('hall');
furniturePlayer.position.set(-10.5,0,7.9);
vm.runInContext("takeStarterFurniture('table')",furnitureUI);
assert.equal(basics.starterFurniture.held,'table');
world.setHomeArea('storage');
furniturePlayer.position.set(14,0,9);
vm.runInContext('returnHeldFurniture()',furnitureUI);
assert.equal(basics.starterFurniture.held,null);
assert.equal(world.starter.models.get('table').parent,world.suite.groups.storage);
assert.deepEqual(world.starter.models.get('table').position.toArray(),[10.42,0,7.25]);
const exitData={ownedItems:['cloud-chair'],houseLayout:{'cloud-chair':{x:2,z:1}},starterFurniture:{held:'peach-chair',turn:1,placed:{'mint-chair':{x:-4,z:0,turn:0}}}};
const exitFixture=vm.createContext({
 data:exitData,restoreStarterFurniture,tidyHomeToys(data){data.playmatToys=[];data.carriedToy=null;},
 matArrangeMode:true,schoolWorld:null,syncToyPlay(){},save(){},
});
vm.runInContext(source.slice(source.indexOf('function tidyHouseItems('),source.indexOf('function syncToyPlay(')),exitFixture);
vm.runInContext('tidyHouseItems()',exitFixture);
assert.equal(exitFixture.matArrangeMode,false);
assert.equal(exitData.starterFurniture.held,null);
assert.equal(Object.keys(exitData.starterFurniture.placed).length,0);
assert.equal(Object.keys(exitData.houseLayout).length,0);
assert.deepEqual(exitData.ownedItems,['cloud-chair']);
assert(source.includes("if(view!=='house'&&townView==='house')tidyHouseItems()"));
console.log('PASS: repaired furniture can be returned within the storeroom, and leaving resets arrangements while keeping ownership.');
