import assert from 'node:assert/strict';
import {FamilyPark,chooseParkDay} from './dist/family-park.js';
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
  assert.equal(park.nearest(player.position),station);
  assert(park.start(station,player));
  assert.equal(park.start(station,player),false);
  let done=false, highest=0;
  for(let frame=0;frame<480&&!done;frame++){
    done=park.tick(1/60,player,reduced);
    highest=Math.max(highest,player.position.y);
    assert(player.position.toArray().every(Number.isFinite));
  }
  assert(done,station.label);
  assert.equal(park.active,null);
  assert(walk(player.position.x, player.position.z),`walkable exit for ${station.label}`);
  if(station.play.kind==='slide'||station.play.kind==='bridge')assert(highest>2);
  if(station.play.kind==='bounce')assert(highest>(reduced?.15:1));
}
console.log('PASS: stable 20% Sunday decision, 110 walking routes and ten playable stations in normal and reduced-motion modes.');
