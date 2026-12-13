import {communityApproach,communityPath,CommunityPlay,nearCommunity} from './dist/community-play.js';
import assert from 'node:assert/strict';
import {streetLeg,townGrade,townRoadX,townRoadZ} from './dist/hillside-streets.js';import * as THREE from './dist/assets/three.module.js';import {TownWorld,HOME,routePoint,townDestinations,townBounds} from './dist/town.js';import {LESSONS} from './dist/learning.js';import {RABBIT_STORY} from './dist/rabbit-delivery.js';import {atlasSVG,atlasProject} from './dist/town-atlas.js';import {townWaterBlocked} from './dist/fantasy-town.js';
const scene=new THREE.Scene();scene.background=new THREE.Color();scene.fog=new THREE.Fog(0xffffff,20,100);const cubeGeo=new THREE.BoxGeometry(1,1,1),sphereGeo=new THREE.SphereGeometry(1,10,8),cylGeo=new THREE.CylinderGeometry(1,1,1,10),materials=new Map();function add(geo,c,x,y,z,sx,sy,sz,parent){if(!materials.has(c))materials.set(c,new THREE.MeshStandardMaterial({color:c}));const m=new THREE.Mesh(geo,materials.get(c));m.position.set(x,y,z);m.scale.set(sx,sy,sz);parent.add(m);return m;}const kit={cube:(c,x,y,z,w,h,d,p)=>add(cubeGeo,c,x,y,z,w,h,d,p),orb:(c,x,y,z,a,b=a,d=a,p)=>add(sphereGeo,c,x,y,z,a,b,d,p),cyl:(c,x,y,z,r,h,p)=>add(cylGeo,c,x,y,z,r,h,r,p)};
const world=new TownWorld(scene,kit),places=townDestinations({...LESSONS,[RABBIT_STORY.id]:RABBIT_STORY,'mac-transport':{title:'Transportation'},'mac-gallery':{title:"What's your name?"}});world.buildStreet(places);const b=townBounds(places);assert.equal(b.right-b.left,118);assert((b.right-b.left)*(b.bottom-b.top)<25000);assert(townWaterBlocked(-4,20,places));assert(!townWaterBlocked(-4,places[1].lane,places));
assert(!world.canWalk(30,77,'town'),'old departure point is outside compact map');assert(world.canWalk(HOME.x,HOME.doorZ+2,'town'),'new departure is on rendered walkable ground');
let checks=0;for(const p of places){const route=world.findRoute([HOME.x,HOME.doorZ+.6],p);assert(route,'route to '+p.name);for(let i=0;i<=300;i++){assert(world.canWalk(...routePoint(route,i/300).slice(0,2),'town'),p.name+' collision-free route '+JSON.stringify({route,point:routePoint(route,i/300)}));checks++;}}
// Cross-district paths also avoid the canal, tower, fountain and windmill.
for(const from of places.filter((p,i)=>i%3===0))for(const to of places.filter((p,i)=>i%4===0)){const route=world.findRoute([from.x,from.doorZ],to);assert(route,from.name+' to '+to.name);for(let i=0;i<=200;i++)assert(world.canWalk(...routePoint(route,i/200).slice(0,2),'town'));}
world.showRoute(world.findRoute([HOME.x,HOME.doorZ],places.find(p=>p.id==='letters')));assert(world.route.children.length<10,'walking trail uses instancing');
const svg=atlasSVG(places,b,{x:HOME.x,z:HOME.doorZ},places[1].id,world.findRoute([HOME.x,HOME.doorZ],places[1]));assert.equal((svg.match(/data-atlas-pin=/g)||[]).length,places.length);assert(svg.includes('Your')===false);for(const p of places){const [x,y]=atlasProject(b,p.x,p.z);assert(x>=0&&x<=800&&y>=0&&y<=790);}
world.tick(5,false);world.tick(5,true);world.street.updateMatrixWorld(true);let meshes=0,instances=0,triangles=0;world.street.traverse(o=>{if(o.isMesh){meshes++;const count=o.geometry.index?o.geometry.index.count/3:o.geometry.attributes.position?.count/3||0;triangles+=count*(o.isInstancedMesh?o.count:1);if(o.isInstancedMesh)instances+=o.count;assert(o.matrixWorld.elements.every(Number.isFinite));}});assert(instances>500);assert(meshes<1100,'bounded draw submissions '+meshes+' triangles '+triangles);assert(triangles<2200000,'bounded triangle budget');const signature=world.streetSignature;world.buildStreet(places);assert.equal(world.streetSignature,signature);assert(world.facilityEffects.size===7);console.log('PASS: half-width compact world, bridge-only water crossing, all home routes and cross-district navigation, instanced trail, atlas pins, finite animated geometry, cached rebuild and bounded scenery.',{area:(b.right-b.left)*(b.bottom-b.top),routeChecks:checks,meshes,instances,triangles:Math.round(triangles)});

// Real atlas UI: DOM button events, accent-insensitive search and typing focus.
const fs=await import('node:fs'),vm=await import('node:vm');const src=fs.readFileSync('dist/game.js','utf8');const start=src.indexOf('function openTownMap(');let at=src.indexOf('{',start)+1,depth=1;for(;depth;at++){if(src[at]==='{')depth++;if(src[at]==='}')depth--;}
const els=new Map(),frames=[];let html='';const $=id=>{if(!els.has(id))els.set(id,{querySelectorAll:()=>[],focus(){this.focused=true;},setSelectionRange(a,b){this.selection=[a,b];}});return els.get(id);};const mapCtx=vm.createContext({$,closeHTML:'',phase:'town-free',townView:'house',townPlaces:places,HOME,player:{position:new THREE.Vector3()},townFocus:null,townWorld:world,townBounds,atlasSVG,canChooseStoryDestination:()=>true,schoolMission:null,escapeHTML:s=>String(s),refreshTownPlaces(){},wireClose(){},showModal(kind,content){html=content;},requestAnimationFrame:cb=>frames.push(cb)});vm.runInContext(src.slice(start,at),mapCtx);vm.runInContext('openTownMap({type:"click"})',mapCtx);assert.equal((html.match(/data-atlas-list=/g)||[]).length,places.length);$('atlasSearch').oninput({target:{value:'cafe'}});assert.equal((html.match(/data-atlas-list=/g)||[]).length,1);assert(html.includes('Cookie Café'));frames.forEach(fn=>fn());assert($('atlasSearch').focused);assert.deepEqual($('atlasSearch').selection,[4,4]);console.log('PASS: atlas opens from a button event; search handles accents and preserves typing focus/caret.');
// Guidance must stay on the painted main-road graph between the two venue approaches.
const lanes=[...new Set(places.map(p=>p.lane))].sort((a,b)=>a-b),columns=[-55,5,55];
const beach=lanes.at(-1), next=lanes.at(-2);
const cross=streetLeg([5,beach],[55,beach],lanes,columns);
const hill=streetLeg([5,next],[5,beach],lanes,columns);
assert(cross.some(([x,z])=>z-beach>1.5&&z===townRoadZ(beach,x)),'transverse streets visibly bend');
assert(hill.some(([x,z])=>Math.abs(x-5)>1.8&&x===townRoadX(5,z,lanes)),'long streets visibly bend');
for(const p of [cross[0],cross.at(-1),hill[0],hill.at(-1)])assert(world.onRoad(...p),'curves meet their cross streets');
const harbourRise=townGrade(29,14)-townGrade(-4,14);
assert(harbourRise>1.3&&harbourRise<2.1,'the road rises gently from the level canal');
assert.equal(world.heightAt(-4,14),0,'the canal reach stays level');
let mainRoadSegments=0;
for(const destination of places){
  const path=world.findRoute([HOME.x,HOME.doorZ],destination);
  assert(path);
  for(let i=1;i<path.length-2;i++){
    const a=path[i],b=path[i+1];
    for(let j=0;j<=20;j++){
      const u=j/20,x=a[0]+(b[0]-a[0])*u,z=a[1]+(b[1]-a[1])*u;
      assert(world.onRoad(x,z),'trail remains on curved streets for '+destination.id);
      assert(world.canWalk(x,z,'town'));
    }
    mainRoadSegments++;
  }
}
console.log('PASS: '+mainRoadSegments+' guided street segments, curves in both directions, and a shared terrain grade.');


// Every new playable fixture sits on a walkable spur and leaves the road and house approach intact.
const forms=new Set();
world.street.traverse(item=>{if(item.userData.buildingForm)forms.add(item.userData.buildingForm);});
assert.deepEqual([...forms].sort(),['asymmetric','courtyard','duplex','gable','layered','shed','terrace']);
assert.equal(world.street.getObjectByName('My House street frontage').userData.buildingForm,'layered');
assert(world.street.getObjectByName('Low breeze-block walls and open house entry'));
for(let dz=.2;dz<4.2;dz+=.2)for(let dx=-1.52;dx<=1.52;dx+=.19){
 assert(world.canWalk(HOME.x+dx,HOME.doorZ+dz,'town'),'the central forecourt stays walkable');
}
assert(world.canWalk(10.82,39.65,'town'),'the bicycle dock stays walkable');
const fixtures=world.communityFixtures;
assert.deepEqual([...new Set(fixtures.map(item=>item.userData.communityKind))].sort(),['bench','bin','post']);
const actor=new THREE.Group(),body=new THREE.Group();
const arms=[new THREE.Group(),new THREE.Group()],legs=[new THREE.Group(),new THREE.Group()];
actor.add(body,...legs);body.add(...arms);
actor.userData={schoolBody:body,arms,legs,spec:{name:'Elmo'}};
for(const prop of fixtures){
 const kind=prop.userData.communityKind;
 for(const name of ['Elmo','Snuffleupagus']){
  actor.userData.spec.name=name;
  const approach=communityApproach(prop,actor);
  assert(world.canWalk(approach.x,approach.z,'town'),name+' can reach '+kind+' at '+prop.position.toArray());
  assert(Math.abs(approach.x-HOME.x)>6.3||approach.z<HOME.doorZ);
  const lane=lanes.reduce((a,z)=>Math.abs(z-prop.position.z)<Math.abs(a-prop.position.z)?z:a);
  actor.position.set(approach.x,0,townRoadZ(lane,approach.x));
  const path=communityPath(world,actor,prop);
  assert(path,kind+' connects to its main street');
  for(let i=0;i<=40;i++)assert(world.canWalk(...routePoint(path,i/40),'town'));
  actor.position.copy(approach);
  assert.equal(nearCommunity(fixtures,actor),prop);
 }
 actor.userData.spec.name='Elmo';
 actor.position.copy(communityApproach(prop,actor)).setY(0);
 // Check the typical default wide view to both the interaction position and the bench seat.
 const targets=[actor.position];
 if(kind==='bench')targets.push(new THREE.Vector3(prop.position.x,0,prop.position.z));
 for(const target of targets)for(const distance of [9.45,10.35]){
  const ground=world.heightAt(target.x,target.z);
  const position=new THREE.Vector3(target.x,Math.max(ground+4.3,world.heightAt(target.x,target.z+distance)+.8),target.z+distance);
  const center=target.clone().setY(ground+1.6);
  const direction=center.sub(position),reach=direction.length();
  const ray=new THREE.Raycaster(position,direction.normalize(),.05,reach-.08);
  assert(!ray.intersectObject(world.street,true).length,kind+' default sightline leaves the player visible');
 }
 const before=prop.children.length;
 const play=new CommunityPlay(prop,actor);
 const seatGround=world.heightAt(play.seat.x,play.seat.z);
 const ground=world.heightAt(play.approach.x,play.approach.z);
 play.tick(30,actor,{paused:true,seatGround,ground});
 assert.equal(play.elapsed,0);
 if(kind==='bench'){
  const result=play.tick(1.25,actor,{seatGround,ground});
  assert(result.line);
  assert.equal(actor.position.x,play.seat.x);
  assert(actor.userData.legs[0].rotation.x<-1);
  play.stand();
  assert(play.tick(.65,actor,{seatGround,ground}).done);
 }else{
  play.tick(1,actor,{seatGround,ground});
  assert(play.movingPart.rotation.x<-.5&&play.item.visible,kind+' opens with the object in hand');
  const result=play.tick(1,actor,{seatGround,ground});
  assert(result.line&&!play.item.visible&&play.shines.visible,kind+' visibly receives the object');
  assert(!play.tick(.03,actor,{seatGround,ground}).line,'one narration per action');
  assert(play.tick(2,actor,{reduced:true,seatGround,ground}).done);
  assert(!play.shines.visible);
 }
 play.stop(actor);
 assert.equal(prop.children.length,before,'replay keeps no extra objects');
 assert(world.canWalk(actor.position.x,actor.position.z,'town'),'returns to clear paving');
 if(play.movingPart)assert.equal(play.movingPart.rotation.x,0);
}
console.log('PASS: '+fixtures.length+' community fixtures, clear approaches for standard and large characters, physical deposits, seated rest, pause, reduced motion and cleanup.');
