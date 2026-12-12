import assert from 'node:assert/strict';import {SchoolTHREE as THREE,schoolBox,schoolMaterial} from './dist/schoolbus/core.js';import {SchoolWorld} from './dist/schoolbus/world.js';import {DailyLife,lifeDay,easySubset} from './dist/daily-life.js';
const gradient={addColorStop(){}};globalThis.document={createElement(){const c={width:256,height:256,toDataURL:()=>''};c.getContext=()=>new Proxy({canvas:c,measureText:t=>({width:t.length*10}),createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,createPattern:()=>null},{get:(o,k)=>o[k]||(()=>{})});return c;}};globalThis.window={};globalThis.localStorage={getItem:()=>null};
const scene=new THREE.Scene(),house=new THREE.Group(),street=new THREE.Group();scene.add(house,street);const town={house,street,canWalk:()=>true,bounds:{left:-120,right:120,top:-160,bottom:130}};const originalBounds={...town.bounds};const add=(geometry,c,x,y,z,p)=>{const m=new THREE.Mesh(geometry,schoolMaterial(c));m.position.set(x,y,z);p.add(m);return m;};const kit={cube:(c,x,y,z,w,h,d,p)=>add(schoolBox(w,h,d),c,x,y,z,p),cyl:(c,x,y,z,r,h,p)=>add(new THREE.CylinderGeometry(r,r,h),c,x,y,z,p),orb:(c,x,y,z,a,b,d,p)=>{const m=add(new THREE.SphereGeometry(1),c,x,y,z,p);m.scale.set(a,b,d);return m;},labelBoard(){}};
const world=new SchoolWorld(scene,town,kit);assert.equal(world.home.root.position.x,4.7);assert(!house.getObjectByName('Schoolbus home and playmat'));assert.deepEqual(Object.keys(world.home.activities).sort(),['kitchen','zoo']);world.attachTown();assert(world.neighbours.every(n=>n.pos.distanceTo(world.bike.position)>6.5),'bicycle dock starts clear');assert.deepEqual(town.bounds,originalBounds,'V69 town bounds retained');assert.equal(world.neighbours.length,24,'compact town retains its 24 functional neighbours');

// Real source-built foreground props and wall geometry surround differently sized players.
for(const [x,y,z,w,h,d]of [[-19.65,5.35,0,.24,10.7,28],[19.65,5.35,0,.24,10.7,28],[0,5.35,-13.42,39.3,10.7,.24],[0,10.75,0,39.3,.2,28]])kit.cube(0xbbccbb,x,y,z,w,h,d,house);
let frames=0,faded=0;const camera=new THREE.PerspectiveCamera(55,1.6,.1,600);
for(const [width,height]of [[1.5,2.7],[3.4,3.7]])for(const aspect of [.75,1.33,1.78])for(const id of [...Object.keys(world.home.activities),'fridge','wash']){const player=new THREE.Group(),body=new THREE.Mesh(new THREE.BoxGeometry(width,height,1.3),schoolMaterial(0xef7056));body.position.y=height/2;player.add(body);player.userData.arms=[new THREE.Group(),new THREE.Group()];player.userData.legs=[new THREE.Group(),new THREE.Group()];scene.add(player);camera.aspect=aspect;camera.updateProjectionMatrix();assert(world.start(id,player));
 for(const at of [.2,1.8,4.5,8.2]){while(world.activity&&world.activityTime<at)world.tick(.1,world.activityTime,player);if(!world.activity)break;const position=new THREE.Vector3(),look=new THREE.Vector3();world.camera(position,look,player,camera,true);camera.position.copy(position);camera.lookAt(look);camera.updateMatrixWorld(true);const originals=new Map();for(const o of (world.home.activities[id]?world.home.focusObjects(id):[]).filter(Boolean))o.traverse(m=>{if(m.isMesh)originals.set(m,m.material);});world.clearView(camera,player);assert(player.visible);if(world.view.avatarBlocks(camera))console.log({id,at,width,aspect,avatar:world.view.playerBox,pose:player.position.toArray(),camera:position.toArray(),cost:world.view.cache,targets:world.view.targets.filter(t=>t.owner!==player&&world.view.blocks(camera.position,t).some(e=>e.node===player)).map(t=>t.point.toArray())});assert(!world.view.avatarBlocks(camera),id+' avatar blocks task '+aspect+' '+width);for(const target of world.view.targets){const p=target.point.clone().project(camera);assert(Math.abs(p.x)<.94&&Math.abs(p.y)<.94,id+' task/player fits '+aspect);}for(const o of (world.home.activities[id]?world.home.focusObjects(id):[]).filter(Boolean))o.traverse(m=>{if(m.isMesh)assert.equal(m.material,originals.get(m),'active prop keeps its original material/opacity');});faded+=world.view.changed.length;frames++;}
 world.cancel(player);assert(world.view.changed.length===0);assert(player.visible);scene.remove(player);
}
console.log('PASS: '+frames+' clear activity/routine compositions across portrait, landscape and large avatars; selected players/props stay opaque; foreground-only fading restores after play. Faded samples: '+faded);

const {CAMP,furnishCampLivingRoom}=await import('./dist/camp-living-room.js');
const {decorateMusicRoom}=await import('./dist/music-living-room.js');
const shell={left:-13.9,right:13.9,back:-7.6,front:10.12,ceiling:8.13};
town.camp=furnishCampLivingRoom({house,box:kit.cube,orb:kit.orb},shell);
town.camp.window=decorateMusicRoom({...kit,house,box:kit.cube},shell);
assert.equal(world.home.root.getObjectByName('Compact plain playmat').material.map,null);
for(const [id,model] of Object.entries(world.home.frames))assert.equal(model.visible,['kitchen','castle'].includes(id));
const child=new THREE.Group();
scene.add(child);
child.userData.arms=[new THREE.Group(),new THREE.Group()];
child.userData.legs=[new THREE.Group(),new THREE.Group()];
child.add(...child.userData.arms,...child.userData.legs);
for(const [key,id] of [['tent','camp-tent'],['bed','camp-bed'],['horse','camp-horse']]){
 const spot=CAMP[key];
 child.position.set(spot.approach[0],0,spot.approach[1]);
 assert.equal(world.nearestHome(child.position).id,'school-'+id);
 assert(world.start(id,child));
 for(let i=0;i<34;i++)world.tick(.05,i*.05,child);
 if(spot.inside)assert(Math.abs(child.position.x-spot.inside[0])<.1);
 if(key==='tent'){assert(!town.camp.tent.getObjectByName('Roll-down tent door'));assert(child.rotation.x<-1.3);assert(new THREE.Vector3(0,1,0).applyQuaternion(child.quaternion).x<-.95,'head toward the open entrance');assert(new THREE.Vector3(0,0,1).applyQuaternion(child.quaternion).y>.95,'face toward the ceiling');}
 else if(key==='horse'){
  assert(Math.abs(town.camp.rocker.rotation.x)>.07);
  assert(child.position.distanceTo(town.camp.saddle.getWorldPosition(new THREE.Vector3()))<.01);
  assert(town.camp.horse.scale.x<.8);
  assert.equal(town.camp.horse.rotation.y,-Math.PI/2);
 }else assert(child.position.y>=spot.top);
 let result,maxY=child.position.y,rockMin=0,rockMax=0;
 const horseBase=town.camp.horse.position.clone();
 for(let i=0;i<150&&world.activity;i++){
  result=world.tick(.05,i*.05,child);
  maxY=Math.max(maxY,child.position.y);
  rockMin=Math.min(rockMin,town.camp.rocker.rotation.x);
  rockMax=Math.max(rockMax,town.camp.rocker.rotation.x);
 }
 if(key==='bed')assert(maxY>spot.top+.85,'the child actually leaves the mattress');
 if(key==='horse'){
  assert(rockMin<-.13&&rockMax>.13,'the horse swings both ways');
  assert(town.camp.horse.position.equals(horseBase),'the horse stays on its carpet');
 }
 assert.equal(result,id);
 assert.equal(world.activity,null);
 assert.equal(child.position.y,0);
 assert(child.position.distanceTo(new THREE.Vector3(spot.approach[0],0,spot.approach[1]))<.01);
 assert.equal(town.camp.cushions.scale.y,1);
 assert.equal(town.camp.rocker.rotation.x,0);
 assert.equal(child.rotation.x,0);
}
console.log('PASS: compact playmat, reachable tent, bed and horse interactions, open tent floor play, bounce, rocking, safe return and reset.');

const windowSpot=CAMP.window;
child.position.set(...[windowSpot.approach[0],0,windowSpot.approach[1]]);
assert.equal(world.nearestHome(child.position).id,'school-camp-window');
assert(world.start('camp-window',child));
for(let i=0;i<57;i++)world.tick(.05,i*.05,child);
const framedView=town.camp.window.root;
assert(framedView.children.some(part=>part.isGroup&&part.scale.x<.4),'curtains gather to reveal the view');
const shotPosition=new THREE.Vector3(),shotLook=new THREE.Vector3();
world.camera(shotPosition,shotLook,child,camera);
assert(shotPosition.x>windowSpot.x&&Math.abs(shotLook.z-framedView.position.z)<.1);
for(let i=57;i<142;i++)world.tick(.05,i*.05,child);
assert.equal(world.activity,null);
assert.equal(child.position.y,0);

world.start('wash',child);
for(let i=0;i<20;i++)world.tick(.05,i*.05,child);
assert(child.position.y>.7,'player stands on the taller step while brushing');
world.cancel(child);
assert.equal(child.position.y,0);

const {TownCameraHeading}=await import('./dist/town.js');
const chase=new TownCameraHeading();
chase.reset(Math.PI);
for(let i=0;i<600;i++)chase.update(Math.PI,1/60,.12);
assert.equal(chase.heading,Math.PI,'steady facing keeps the same street angle');
chase.update(Math.PI/2,1.49,.2);
assert.equal(chase.heading,Math.PI,'hold the previous heading for the first 1.5 seconds');
chase.update(Math.PI/2,.01,.2);
assert(chase.heading<Math.PI&&chase.heading>Math.PI/2,'begin easing at 1.5 seconds');
for(let i=0;i<60;i++)chase.update(Math.PI/2,1/60,.2);
assert(Math.abs(chase.heading-Math.PI/2)<1e-5);
chase.reset(Math.PI-.02);
chase.update(-Math.PI+.20,1.5,.5);
assert(chase.heading>Math.PI,'rotation takes the short turn across the wrap');
for(const word of ['apple','bread','egg','milk']){
 world.fridgeSelecting=true;
 assert(world.start('fridge',child)&&world.chooseMeal(word));
 const stages=[];
 for(const time of [1,1.6,4.2]){
  world.mealMotion(child,time,false,.05);
  const visible=world.meal.children.filter(child=>child.visible);
  assert.equal(visible.length,1);
  assert.equal(world.meal.scale.x,1);
  stages.push(visible[0]);
 }
 assert.equal(new Set(stages).size,word==='milk'?1:3);
 world.cancel(child);
}
child.userData.mouth=new THREE.Group();
child.userData.mouth.position.set(0,1.94,.60);
child.userData.mouth.add(new THREE.Object3D());
child.userData.schoolBody.add(child.userData.mouth);
assert(world.start('wash',child));
while(world.activityTime<1.85)world.tick(.05,world.activityTime,child);
const contact=()=>child.userData.mouth.localToWorld(new THREE.Vector3(0,-.078,.056));
const brushHead=world.brush.getWorldPosition(new THREE.Vector3());
assert(world.brush.visible&&world.toothpaste.visible);
assert(brushHead.distanceTo(contact())<.115,'bristles scrub across actual mouth coordinates as the child stands on the step');
world.tick(.05,world.activityTime,child);
assert(brushHead.distanceTo(world.brush.getWorldPosition(new THREE.Vector3()))>.015,'brush head visibly moves side to side');
while(world.activityTime<4.6)world.tick(.05,world.activityTime,child);
assert(!world.brush.visible&&!world.toothpaste.visible&&world.water.every(drop=>drop.visible),'toothpaste clears as the rinse starts');
world.cancel(child);
assert.equal(child.userData.mouth.scale.y,1);
console.log('PASS: 1.5-second town follow, low tent pose, scrub and rinse, and two bite stages per solid food.');

const {BICYCLE_DOCK}=await import('./dist/schoolbus/world.js');
const {TownWorld,HOME,townDestinations}=await import('./dist/town.js');
const {findWorldRoute}=await import('./dist/town-navigation.js');
const city=new TownWorld(scene,kit);
city.buildStreet(townDestinations({}));
const background=scene.background;
let renderTarget=null,windowFrames=0;
const windowRenderer={
 toneMapping:THREE.ACESFilmicToneMapping,
 getRenderTarget:()=>renderTarget,
 setRenderTarget(target){renderTarget=target;},
 render(view,camera){
  assert.equal(view,scene);
  assert(city.street.visible&&!city.house.visible&&!city.route.visible);
  assert.equal(renderTarget,city.camp.window.target);
  assert(camera.isPerspectiveCamera);
  windowFrames++;
 }
};
city.drawWindowView(windowRenderer,2,false);
city.drawWindowView(windowRenderer,2.02,false);
assert.equal(windowFrames,1,'window captures the live town with bounded render frequency');
assert.equal(renderTarget,null);
assert.equal(scene.background,background);
assert(!city.street.visible);
assert(city.canWalk(...CAMP.window.approach,'house'),'curtain approach is walkable beside the fridge');
assert(city.canWalk(BICYCLE_DOCK.x,BICYCLE_DOCK.z,'town'));
const path=findWorldRoute([HOME.x,HOME.doorZ+2],[BICYCLE_DOCK.x,BICYCLE_DOCK.z],city.bounds,
 (x,z)=>city.canWalk(x,z,'town'));
assert(path,'players can walk from the house door to the new bike rack');
const parked=new SchoolWorld(scene,city,kit);
parked.attachTown();
const rack=parked.street.getObjectByName('Bicycle rack by My House');
assert(rack&&rack.children.length>5);
assert(parked.neighbours.every(e=>Math.hypot(e.pos.x-BICYCLE_DOCK.x,e.pos.z-BICYCLE_DOCK.z)>6.5));
parked.bike.position.set(30,0,30);parked.parkBicycle();
assert.deepEqual(parked.bike.position.toArray(),rack.position.toArray());
assert.equal(parked.bike.rotation.y,BICYCLE_DOCK.yaw);
console.log('PASS: bicycle is easy to reach from the home doorstep and returns to its marked rack.');

const [{default:fs},{default:vm}]=await Promise.all([import('node:fs'),import('node:vm')]);
const game=fs.readFileSync(new URL('./dist/game.js',import.meta.url),'utf8');
const first={id:'cat',name:'Cat’s Hideaway'},second={id:'letters',name:'Letter Garden'};
const events=[],nodes=new Map();
const node=id=>{
 if(!nodes.has(id))nodes.set(id,{style:{},appendChild(){},animate(){return {}; }});
 return nodes.get(id);
};
const {StoryWheel,WHEEL_STOP,WHEEL_APPROACH}=await import('./dist/story-wheel.js');
const wheel=new StoryWheel(city,kit);wheel.mount();wheel.mount();
assert(!city.canWalk(...WHEEL_STOP,'town'),'wheel has a collision footprint');
assert(city.canWalk(...WHEEL_APPROACH,'town'));
assert(findWorldRoute([HOME.x,HOME.doorZ+2],WHEEL_APPROACH,city.bounds,(x,z)=>city.canWalk(x,z,'town')),
 'from the house door to the wheel approach');
const options=Array.from({length:11},(_,i)=>({id:String(i),topic:'Topic '+i}));
wheel.prepare(options,options.map(({topic})=>({name:topic})));
assert.equal(new Set(wheel.choices).size,6);
assert.equal(wheel.sectors.children.length,6);
assert(wheel.spin(()=>.7));assert(!wheel.spin());
for(let i=0;i<20;i++)assert.equal(wheel.tick(.1,false),null);
const outcome=wheel.tick(1.05,false);
assert.equal(outcome,wheel.choices[4]);
const pointerAngle=wheel.face.rotation.z+wheel.sectors.children[4].rotation.z;
assert(Math.abs(Math.sin(pointerAngle))<1e-6&&Math.cos(pointerAngle)>.99);
assert(!wheel.tick(1,false));
wheel.prepare(options,[]);
assert(wheel.spin(()=>.3));assert.ok(wheel.tick(.01,true));
const {normalizeStoryPlan,storyJourneyOptions,resolveStoryJourney}=await import('./dist/story-settings.js');
assert.deepEqual(normalizeStoryPlan(['cat','cat'],{cat:{}}),['cat',null]);
assert.deepEqual(normalizeStoryPlan(['retired','letters'],{letters:{}}),[null,'letters']);
wheel.prepare(options,[],options[10].id);
assert.equal(wheel.choices.length,6);
assert.ok(wheel.choices.includes(options[10]));
assert(wheel.spin(()=>{throw Error('A preset has no random winner');}));
assert.equal(wheel.tick(3,false),options[10]);
const fixedAngle=wheel.face.rotation.z+wheel.sectors.children[wheel.winner].rotation.z;
assert(Math.abs(Math.sin(fixedAngle))<1e-6&&Math.cos(fixedAngle)>.99);

const context=vm.createContext({
 data:{},LESSONS:{cat:{},letters:{}},normalizeStoryPlan,resolveStoryJourney,
 dailyLife:{healthy:true,state:{stage:'home',completed:[]},leaveHome(){this.state.stage='journey';return true;}},
 schoolRiding:false,HOME:{x:0,doorZ:0},showTownView(){events.push('outside');},
 townWorld:{showRoute(points){assert.equal(points.length,0);}},beacon:{visible:true},
 schoolMission:null,townFocus:null,townNear:null,
 schoolWorld:{attachTown(){}},saveSchoolDay(){},schoolMissionChoices:()=>[first,second],
 randomPick:choices=>choices.at(-1),schoolChooseMission:venue=>events.push(venue.id),
 schoolWheel:null,schoolSpinWheel:(choices,preset)=>events.push(preset||'physical wheel'),
 parkChoice:()=>false,enterFamilyPark:preview=>events.push(preview?'park preview':'Sunday park')
});
const depart=game.slice(game.indexOf('function schoolDepart()'),game.indexOf('function schoolMissionChoices()'));
vm.runInContext(depart+'\nschoolDepart()',context);
assert.deepEqual(events,['outside','physical wheel']);
events.length=0;
context.dailyLife.state.completed=[first.id];
vm.runInContext('schoolDepart()',context);
assert.deepEqual(events,['outside','letters']);
events.length=0;
context.dailyLife.state.completed=[];
context.parkChoice=()=>true;
vm.runInContext('schoolDepart()',context);
assert.deepEqual(events,['Sunday park'],'Sunday departure bypasses the wheel and goes to the park');
events.length=0;
context.data.storyPlan=['letters','cat'];
delete context.dailyLife.state.journeyPreset;
vm.runInContext('schoolDepart()',context);
assert.deepEqual(events,['outside','letters'],'explicit plan takes priority over a park day and still uses the wheel');
events.length=0;
context.dailyLife.state.journeyDestination='letters';
context.schoolMission=second;
context.data.storyPlan=['cat','letters'];
vm.runInContext('applySchoolJourney()',context);
assert.deepEqual(events,['cat'],'changed first pick starts a fresh spin');
assert.equal(context.dailyLife.state.journeyDestination,null);
assert.equal(context.schoolMission,null);
assert.equal(context.beacon.visible,false);
events.length=0;
context.data.storyPlan=['letters','cat'];
events.length=0;
context.dailyLife.state.completed=['letters'];
delete context.dailyLife.state.journeyPreset;
vm.runInContext('schoolDepart()',context);
assert.deepEqual(events,['outside','cat'],'optional second journey goes straight to its planned activity');
assert.deepEqual(storyJourneyOptions([first,second],[null,second.id],0).choices,[first],'reserve the second pick from a random first spin');
assert.equal(resolveStoryJourney([first,second],[null,second.id],{completed:[],journeyDestination:second.id}).saved,undefined);
assert.equal(resolveStoryJourney([first,second],[null,null],{completed:[],journeyDestination:first.id,journeyPreset:first.id}).saved,undefined,'switching to Surprise me cancels a preset result');
assert.equal(resolveStoryJourney([first,second],[first.id,second.id],{completed:[],journeyDestination:first.id,journeyPreset:first.id}).saved,first);
assert.equal(resolveStoryJourney([first],[second.id,first.id],{completed:[second.id],journeyDestination:second.id}).planned,first);
const destinationGate=game.slice(game.indexOf('function canChooseStoryDestination('),game.indexOf('function schoolTravelAllowed('));
const gate=vm.createContext({townView:'town',dailyLife:{state:{stage:'journey'}},schoolMission:first,schoolWheel:null,HOME:{id:'house'},toast(){}});
vm.runInContext(destinationGate,gate);
assert(vm.runInContext("canChooseStoryDestination({id:'cat'})",gate));
assert(!vm.runInContext("canChooseStoryDestination({id:'letters'})",gate),'atlas or arrival cannot replace the wheel result');
const mark=game.slice(game.indexOf('function markTownDestination('),game.indexOf('function markMainDoor('));
const choose=game.slice(game.indexOf('function schoolChooseMission('),game.indexOf('function wheelTopic('));
const pathChecks=[];
Object.assign(gate,{
 player:{position:new THREE.Vector3(0,0,0)},beacon:{position:new THREE.Vector3()},
 townFocus:null,townFacilityMessage:'',townFacilityUntil:0,saveSchoolDay(){},schoolLifeUI(){},
 townWorld:{findRoute(_start,place){pathChecks.push(place.id);return [[place.x,place.doorZ]];},showRoute(points){pathChecks.push(points);}}
});
vm.runInContext(mark+choose+"\nschoolChooseMission({id:'letters',x:4,doorZ:7},{narrate:false});markTownDestination({id:'cat'});",gate);
assert.equal(gate.dailyLife.state.journeyDestination,'letters');
assert.equal(gate.townFocus.id,'letters');
assert.deepEqual(gate.beacon.position.toArray(),[4,0,7]);
assert.deepEqual(pathChecks,['letters',[[4,7]]],'the wheel result is the only destination passed to the path finder');

console.log('PASS: contact-safe story wheel with six unique choices, deterministic presets, random fallback and no second spin.');
const enter=game.slice(game.indexOf('function travelToStory('),game.indexOf('function arriveAtTownStory('));
const entered=[];
const arrival=vm.createContext({
 LESSONS:{cat:{}},HOME:{id:'house'},phase:'town-free',townView:'town',
 schoolTravelAllowed:()=>true,tickTownBudget(){},closeModal(){},stopInput(){},
 beacon:{visible:true},townFocus:first,townNear:first,
 $:node,arriveAtTownStory:place=>entered.push(place.id)
});
vm.runInContext(enter+"\ntravelToStory({id:'cat'})",arrival);
assert.deepEqual(entered,['cat'],'a reached story entrance opens directly');
assert.equal(node('activityFade').hidden,true);

const {LESSONS}=await import('./dist/learning.js');
city.buildStreet(townDestinations(LESSONS));wheel.mount();
for(const venue of city.places.filter(place=>LESSONS[place.id])){
 assert(city.findRoute(WHEEL_APPROACH,venue),'wheel leads to '+venue.name+' along the road network');
}
const departText=game.slice(game.indexOf('function tickHomeDeparture('),game.indexOf('function schoolNearest()'));
const notices=[];
const parentState={stage:'home',homeSeconds:119.99};
const parentFlow=vm.createContext({
 player:{},townView:'house',dailyLife:{state:parentState},HOME_SECONDS:120,PARENT_DEPARTURE:'Story time',
 insideHomeRoom:()=>false,speechActive:false,schoolWorld:{activity:null,family:{approachForDeparture:()=>({identity:{name:'Mama'}})}},
 schoolMove:null,npcTalk:null,quietRoutine:null,reducedTownMotion:{matches:false},saveSchoolDay(){},
 shouldVisitFamilyPark:()=>false,PARK_LINES:{sunday:'Sunday at the park'},
 markMainDoor(){notices.push('door');},setStreetSpeech(name){notices.push(name);},speak(line){notices.push(line);}
});
vm.runInContext(departText+'\ntickHomeDeparture(.05)',parentFlow);
assert(!notices.length,'parent waits until two active minutes');
parentState.homeSeconds=120;
vm.runInContext('tickHomeDeparture(.05);tickHomeDeparture(.05)',parentFlow);
assert.deepEqual(notices,['door','Mama','Story time'],'the parent guides the player to the door once');

notices.length=0;
parentState.homeInvited=false;
parentFlow.shouldVisitFamilyPark=()=>true;
vm.runInContext('tickHomeDeparture(.05);tickHomeDeparture(.05)',parentFlow);
assert.deepEqual(notices,['door','Mama','Sunday at the park']);
const stall=city.suite.groups.wash.getObjectByName('Toilet privacy curtain');
const hood=stall.getObjectByName('Opaque toilet privacy canopy');
assert(hood&&!hood.material.transparent&&hood.material.opacity===1);
stall.updateWorldMatrix(true,true);
const roofBounds=new THREE.Box3().setFromObject(hood);
assert(roofBounds.max.x-roofBounds.min.x>3.5&&roofBounds.max.z-roofBounds.min.z>3.5);
const ray=new THREE.Raycaster(new THREE.Vector3(-6.40,7.45,-1.3),new THREE.Vector3(0,-1,0));
assert.equal(ray.intersectObject(hood)[0]?.object,hood,'looking down meets the opaque privacy cover');
console.log('PASS: Sunday invitation and no-wheel departure, with an opaque bathroom privacy cover from above.');
