import assert from 'node:assert/strict';
import {ForegroundGuard} from './dist/schoolbus/foreground-guard.js';
import {FamilyPark,PARK_PLAY_SECONDS,parkTimeLeft,chooseParkDay} from './dist/family-park.js';
import {findWorldRoute} from './dist/town-navigation.js';
import {SchoolTHREE as T} from './dist/schoolbus/core.js';

const context=Object.fromEntries(['fillRect','beginPath','ellipse','arc','fill'].map(name=>[name,()=>{}]));
globalThis.document={createElement:()=>({getContext:()=>context})};
const park=new FamilyPark({});
const day={};
assert(chooseParkDay(day,()=>.1999));
assert(chooseParkDay(day,()=>{throw new Error('Do not reroll an existing day');}));
assert.equal(chooseParkDay({},()=>.20),false);
assert.equal(park.stations.length,10);
const bounds={left:-27,right:27,top:-19,bottom:19};
const walk=(x,z)=>park.canWalk(x,z);
const player=new T.Group();
player.userData.arms=[new T.Group(),new T.Group()];
player.userData.legs=[new T.Group(),new T.Group()];
const approaches=park.stations.map(s=>[s.point.x,s.point.z]);
for(const [i,start] of [[0,13.45],...approaches].entries())for(const [j,point] of approaches.entries()){
  assert(findWorldRoute(start,point,bounds,walk),`walkable route from ${i} to ${j}`);
}
for(const reduced of [false,true])for(const station of park.stations){
  player.position.copy(station.point);
  if(station.launch){
    assert(!park.start(station,player),'slide starts only at the top');
    const ramp=park.surfaces.find(s=>Math.abs((s.bounds[0]+s.bounds[1])*.5-station.play.start[0])<.01);
    const x=(ramp.bounds[0]+ramp.bounds[1])*.5;
    player.position.set(x,0,ramp.bounds[3]);
    for(let z=ramp.bounds[3]-.08;z>ramp.bounds[2];z-=.08){
      assert(park.walkableFrom(player.position,x,z),'steps can be climbed at walking speed');
      player.position.set(x,park.heightAt(x,z),z);
    }
    const top=player.position.y;
    assert(top>1.5);
    assert(park.walkableFrom(player.position,x+.3,player.position.z),'the stairs let players move sideways');
    const deckEntry=player.position.clone().setZ(ramp.bounds[2]-.08);
    const steps=Math.ceil(deckEntry.distanceTo(station.launch)/.10);
    for(let i=0;i<=steps;i++){
      const next=deckEntry.clone().lerp(station.launch,i/steps);
      assert(park.walkableFrom(player.position,next.x,next.z),'walk freely from the stairs to the slide launch');
      player.position.set(next.x,park.heightAt(next.x,next.z),next.z);
    }
    assert(!park.walkableFrom(player.position,station.launch.x,station.launch.z-3),'no fall off a raised deck edge');
  }
  assert.equal(park.nearest(player.position),station);
  assert(park.start(station,player));
  assert.equal(park.start(station,player),false);
  const eye=new T.Vector3(),look=new T.Vector3();
  if(station.launch){
    const open=station.play.ride==='open';
    assert.equal(player.visible,open);
    assert.equal(park.exitView(eye,look,false),!open);
    if(!open)assert(eye.distanceTo(new T.Vector3(...station.play.out))<10);
  }
  let done=false, highest=0,sawExit=false;
  for(let frame=0;frame<480&&!done;frame++){
    done=park.tick(1/60,player,reduced);
    if(station.play.ride==='tube'&&frame<70)assert(!player.visible);
    if(station.play.ride==='open')assert(player.visible,'the outdoor spiral ride stays visible');
    if(station.play.ride==='leaf'&&frame<45)assert(!player.visible,'the covered leaf tunnel hides the rider');
    if(station.play.ride==='leaf'&&frame>=60&&!done)assert(player.visible,'the open leaf chute shows the rider');
    if(station.launch&&player.visible&&!done)sawExit=true;
    highest=Math.max(highest,player.position.y);
    assert(player.position.toArray().every(Number.isFinite));
  }
  assert(done,station.label);
  assert.equal(park.active,null);
  assert(walk(player.position.x, player.position.z),`walkable exit for ${station.label}`);
  if(station.launch)assert(sawExit,'the player emerges visibly at the exit');
  if(station.play.kind==='bridge')assert(highest>2);
  if(station.play.kind==='bounce')assert(highest>(reduced?.15:1));
}
console.log('PASS: stable 20% Sunday decision, 110 walking routes and ten playable stations in normal and reduced-motion modes.');

assert.equal(PARK_PLAY_SECONDS,120);
assert.equal(parkTimeLeft(PARK_PLAY_SECONDS,119.5),.5);
assert.equal(parkTimeLeft(.5,1),0);
const tree=park.trees[0],camera=new T.PerspectiveCamera(55,1.5,.1,60);
player.add(new T.Mesh(new T.BoxGeometry(1,2,1)));
player.position.copy(tree.position).add(new T.Vector3(0,1.5,-3));
camera.position.copy(tree.position).add(new T.Vector3(0,1.5,4));
camera.lookAt(player.position);
const guard=new ForegroundGuard();
guard.guard(camera,[tree],[player]);
assert(guard.changed.length>0,'foreground trees are faded when they obscure the player');
guard.restore();
assert.equal(guard.changed.length,0);
console.log('PASS: deck access, explicit slide starts, exterior exit views, clear tree sightlines and the two-minute countdown.');

const actors={
  create(){
    const g=new T.Group();
    return {g,pos:g.position,armR:new T.Group(),armL:new T.Group(),legR:new T.Group(),legL:new T.Group()};
  },
  animate(actor){actor.g.rotation.y=actor.yaw;}
};
park.addChildren(actors,()=>({}));
assert.equal(park.children.length,3);
assert(park.children.every(({actor})=>walk(actor.pos.x,actor.pos.z)));
player.position.set(0,0,13.45);
const played=park.children.map(()=>new Set());
const visitedKinds=new Set();
let checkedOccupied=false;
const speed=1/30;
const random=Math.random;
let seed=713;
Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;};
try{
  for(let frame=0;frame<PARK_PLAY_SECONDS/speed;frame++){
    park.updateChildren(actors,speed,frame*speed,false,player.position);
    const byStation=new Set();
    for(const [i,child] of park.children.entries()){
      if(!child.ride)continue;
      const {station,age}=child.ride;
      assert(!byStation.has(station),'children take individual turns at each facility');
      byStation.add(station);
      if(age<=speed&&station.launch)assert(child.actor.pos.distanceTo(station.launch)<.25,'child reaches the slide deck before riding');
      played[i].add(station);
      visitedKinds.add(station.play.kind);
    }
    if(!checkedOccupied){
      const occupied=park.children.find(child=>child.ride)?.station;
      if(occupied){
        const probe=new T.Group();probe.position.copy(occupied.launch||occupied.point);
        assert(!park.start(occupied,probe),'the player cannot overlap an occupied facility');
        checkedOccupied=true;
      }
    }
  }
}finally{Math.random=random;}
assert(checkedOccupied);
assert(played.every(stations=>stations.size>=4),'each child independently plays several facilities during the visit');
for(const kind of ['slide','bounce','bridge','climb','panel','pods','leaf'])assert(visitedKinds.has(kind),kind);
park.reset(player);
assert(park.children.every(({actor,home,ride})=>!ride&&actor.g.visible&&actor.pos.equals(home)));
console.log('PASS: three children independently walk between park activities, climb and ride slides, share equipment and reset on re-entry.');
