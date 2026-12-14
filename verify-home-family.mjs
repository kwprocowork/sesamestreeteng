import {CHARACTERS,createCharacterModel} from './dist/character-models.js';
import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';import * as THREE from './dist/assets/three.module.js';import {HomeFamily,FAMILY_CHATS} from './dist/home-family.js';import {canWalkInHouse,HOUSE_DOOR,ROOM} from './dist/town-house.js';import {schoolBox} from './dist/schoolbus/core.js';import {addSignatureHair} from './dist/character-design.js';
const source=fs.readFileSync('dist/game.js','utf8');function fn(name){let a=source.indexOf('function '+name+'('),i=source.indexOf('{',a)+1,d=1;for(;d;i++){if(source[i]==='{')d++;if(source[i]==='}')d--;}return source.slice(a,i);}
const ctx=vm.createContext({THREE,schoolBox,addSignatureHair,createCharacterModel,phase:'test'});vm.runInContext(`const sphereGeo=new THREE.SphereGeometry(1,40,28),mats=new Map(),furCache=new Map(),boxCache=new Map();const scene=new THREE.Scene();`,ctx);for(const n of ['mat','mesh','cube','orb','cyl','rod','fur','puppet'])vm.runInContext(fn(n),ctx);const specs=CHARACTERS,puppet=vm.runInContext('puppet',ctx);const house=new THREE.Group(),town={house,canWalk:(x,z)=>canWalkInHouse(x,z)},family=new HomeFamily(town,{puppet});let models=0;
for(const spec of specs){assert(family.setCharacter(spec));assert.equal(family.parents.length,2);assert.equal(family.root.children.length,2);assert(!family.setCharacter(spec),'unchanged choice keeps the same pair');for(const e of family.parents){assert.equal(e.g.userData.spec.name,spec.name);assert(family.safe(e.pos.x,e.pos.z),spec.name+' safe initial parent footprint');assert(e.radius>=.8);assert(e.g.userData.adultVariant);assert.equal(e.g.userData.adultFeatures,e.parentRole);assert(e.g.getObjectByName(e.parentRole+' adult facial features'));if(spec.name!=='Snuffleupagus')assert(e.g.getObjectByName('Adult head proportions'));const box=new THREE.Box3().setFromObject(e.g),height=box.getSize(new THREE.Vector3()).y;assert(height>2.5);assert(height<HOUSE_DOOR.height,spec.name+' parent fits beneath doorway');e.g.updateMatrixWorld(true);e.g.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite)));models++;}}
family.setCharacter(specs[0]);const player=puppet(specs[0]);player.position.set(ROOM.start[0],0,ROOM.start[1]);const starts=family.parents.map(e=>e.pos.clone());let wandered=false;for(let i=0;i<1000;i++){family.tick(.05,i*.05,player);for(const e of family.parents)assert(family.safe(e.pos.x,e.pos.z),'adult footprint avoids furniture and routines');wandered||=family.parents.some((e,i)=>e.pos.distanceTo(starts[i])>1);}assert(wandered,'parents really wander');const before=family.parents.map(e=>e.pos.clone());family.tick(1,51,player,{paused:true});family.parents.forEach((e,i)=>assert(e.pos.equals(before[i])));const e=family.parents[0],chatBefore=e.pos.clone();family.tick(.1,52,player,{talking:e});assert(e.pos.clone().setY(0).equals(chatBefore.clone().setY(0)),'speaking parent stays still');assert(family.approach(player.position,0),'assisted path to Mama exists');
for(const role of ['mama','papa']){const e=family.parents.find(e=>e.parentRole===role),seen=new Set();for(let i=0;i<5;i++){const line=family.nextChat(e,()=>0);seen.add(line.model);assert(line.reply&&line.model);}assert.equal(seen.size,FAMILY_CHATS[role].length);}
e.pos.set(-10,0,8.8);player.position.set(-7,0,8.8);for(const aspect of [.75,1.78]){const camera=new THREE.PerspectiveCamera(55,aspect,.1,600),pos=new THREE.Vector3(),look=new THREE.Vector3();family.view.reset();family.camera(camera,player,e,pos,look);camera.position.copy(pos);camera.lookAt(look);camera.updateMatrixWorld(true);for(const o of [player,e.g]){assert(o.visible);const b=new THREE.Box3().setFromObject(o);for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z]){const p=new THREE.Vector3(x,y,z).project(camera);assert(Math.abs(p.x)<.98&&Math.abs(p.y)<.98,'both full family silhouettes fit');}}}
assert(source.includes("b.textContent='Talk to '+role"));assert(source.includes("if(townView==='house'&&!insideHomeRoom())schoolWorld.family?.tick"));assert(source.includes("talk.e.parentRole?schoolWorld.family.nextChat"));assert(source.includes("classList.add('social-open','street-chat')"));console.log('PASS: '+models+' actual character-derived adult parent models, doorway fit, identity swap without duplicates, collision-aware roaming, pause/chat freeze, assisted approach, varied optional family conversations and portrait/landscape visible-player composition.');

const {livingRoomChairs,starterFurnitureBlocks,restoreStarterFurniture}=await import('./dist/storage-furniture.js');
const arranged={starterFurniture:{held:null,placed:{'mint-chair':{x:-4.85,z:.35,turn:0}}},ownedItems:['cloud-chair']};
let furniture=arranged.starterFurniture;
town.canWalk=(x,z)=>canWalkInHouse(x,z,starterFurnitureBlocks(furniture));
town.livingChairs=livingRoomChairs(furniture);
family.setCharacter(specs[1]);family.setCharacter(specs[0]);
player.position.set(-.5,0,7.4);
const sitting=()=>family.parents.filter(parent=>parent.chair?.sitAge>=.57);
const advanceSeats=()=>{for(let i=0;i<380;i++)family.tick(.05,i*.05,player);};
advanceSeats();
assert.equal(sitting().length,1,'one chair seats one parent');
furniture.placed['peach-chair']={x:-5.9,z:5.3,turn:0};
town.livingChairs=livingRoomChairs(furniture);
advanceSeats();
assert.equal(sitting().length,2,'two chairs seat two parents');
assert.equal(new Set(sitting().map(parent=>parent.chair.seat.id)).size,2);
const sitter=sitting().find(parent=>parent.chair.seat.id==='mint-chair');
delete furniture.placed['mint-chair'];
furniture.held='mint-chair';
town.livingChairs=livingRoomChairs(furniture);
family.syncChairs();
assert(!sitter.chair,'picking up an occupied chair lets the parent stand');
assert.equal(sitter.g.userData.legs[0].rotation.x,0);
furniture=restoreStarterFurniture(arranged);
town.livingChairs=livingRoomChairs(furniture);
family.resetSeating();
assert.equal(sitting().length,0);
assert.equal(starterFurnitureBlocks(furniture,true).length,3);
assert.deepEqual(arranged.ownedItems,['cloud-chair'],'reset preserves purchases');
console.log('PASS: parents walk to one or two chairs, use distinct seats, and stand when a chair is returned.');

town.canWalk=(x,z)=>canWalkInHouse(x,z,[]);
family.resetSeating();
town.livingChairs=[];
family.departure=null;
family.parents[0].pos.set(-4,0,5);
family.parents[1].pos.set(-5,0,1);
player.position.set(.1,0,5.7);
let parent=null;
const departureStart=family.parents[0].pos.clone();
for(let i=0;i<180&&!parent;i++)parent=family.approachForDeparture(player,.05,false);
assert.equal(parent,family.parents[0],'closer parent handles the departure');
assert(parent.pos.distanceTo(departureStart)>.15,'the parent walks toward the child');
assert(parent.pos.distanceTo(player.position)<3.85);
assert(family.safe(parent.pos.x,parent.pos.z,parent.radius));
console.log('PASS: departure parent walks to conversation distance on safe floor.');

const {buildHomeDining,diningApproaches}=await import('./dist/home-dining.js');
const {houseRoute}=await import('./dist/town-house.js');
const {HOME_ROUTINES}=await import('./dist/schoolbus/layout.js');
const dining=buildHomeDining(house);
dining.place(-7.5,6.1);
assert.equal(dining.chairs.length,4);
assert.equal(new Set(dining.seats.map(seat=>seat.id)).size,4);
for(const seat of dining.seats){
  assert(!canWalkInHouse(seat.x,seat.z,dining.blocks),'a dining chair has a physical footprint');
  assert(diningApproaches(seat,1.21).some(([x,z])=>
    canWalkInHouse(x,z,dining.blocks)&&houseRoute(ROOM.start,[x,z],dining.blocks)
  ),seat.id+' has a walkable approach');
}
for(const point of [[HOME_ROUTINES.fridge.approach[0],HOME_ROUTINES.fridge.approach[2]],ROOM.door,ROOM.mat]){
  assert(houseRoute(ROOM.start,point,dining.blocks),'dining preserves fridge, door, and mat access');
}
family.departure=null;
family.resetSeating();
town.livingChairs=dining.seats;
town.playerDiningSeat=dining.seats[0].id;
town.canWalk=(x,z)=>canWalkInHouse(x,z,dining.blocks);
player.position.set(0,0,7.8);
const used=new Set();
let standingAfterDining=false;
for(let i=0;i<800;i++){
  family.tick(.05,i*.05,player);
  for(const parent of family.parents){
    assert.notEqual(parent.chair?.seat.id,town.playerDiningSeat,'parents leave the child’s chair free');
    if(parent.chair?.sitAge>=.57)used.add(parent);
    if(used.has(parent)&&!parent.chair)standingAfterDining=true;
  }
}
assert(used.size&&standingAfterDining,'a parent sits in the dining nook, then returns to roaming');
console.log('PASS: four dining chairs have walkable approaches, reserve an occupied seat, and leave the fridge, mat and exit accessible.');
