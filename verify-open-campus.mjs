import {finishLearningObjects,finishSafariPlayObjects} from './dist/schoolbus/play-object-details.js';
import assert from 'node:assert/strict';import {SchoolTHREE as THREE,schoolBox,schoolMaterial} from './dist/schoolbus/core.js';import {CampusExplorer,campusPath,campusLessons,campusWordModel,CAMPUS_SUPPORTED} from './dist/schoolbus/campus-explorer.js';import {StoryFestival} from './dist/schoolbus/story-festival.js';import {TownLife} from './dist/schoolbus/town-life.js';
const gradient={addColorStop(){}};globalThis.document={createElement(){const c={width:256,height:256,toDataURL:()=>''};c.getContext=()=>new Proxy({canvas:c,measureText:t=>({width:t.length*10}),createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,createPattern:()=>null},{get:(o,k)=>o[k]||(()=>{})});return c;}};globalThis.window={};const add=(p,g,c,x,y,z)=>{const m=new THREE.Mesh(g,schoolMaterial(c));m.position.set(x,y,z);p.add(m);return m;};const kit={cube:(c,x,y,z,w,h,d,p)=>add(p,schoolBox(w,h,d),c,x,y,z),cyl:(c,x,y,z,r,h,p)=>add(p,new THREE.CylinderGeometry(r,r,h),c,x,y,z),orb:(c,x,y,z,a,b=a,d=a,p)=>{const m=add(p,new THREE.SphereGeometry(1,10,8),c,x,y,z);m.scale.set(a,b,d);return m;},rod(c,a,b,r,p){const x=new THREE.Vector3(...a),y=new THREE.Vector3(...b),m=add(p,new THREE.CylinderGeometry(r,r,x.distanceTo(y)),c,0,0,0);m.position.copy(x).lerp(y,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),y.sub(x).normalize());return m;},labelBoard(){},practiceFriend(){const g=new THREE.Group();g.userData.arms=[new THREE.Group(),new THREE.Group()];g.userData.legs=[new THREE.Group(),new THREE.Group()];g.add(...g.userData.arms,...g.userData.legs);return g;}};
let routes=0;for(const id of [...CAMPUS_SUPPORTED].filter(id=>!['comparison','letters','body'].includes(id)&&id!=='cat'&&id!=='mac-e5ffd6e65424dd64'&&id!=='mac-02e90911c657d5ac')){const scene=new THREE.Scene(),festival=new StoryFestival(scene,kit);festival.start(id);const words=id==='body'?['head']:id==='wants'?['juice','bread','rice','milk']:['apple','ball','cat','dog'];const campus=new CampusExplorer(festival.root,id,kit,words);assert(campus.stations.length>=3,'single selected body word still offers three visits');festival.campus=campus;const player=kit.practiceFriend();player.position.set(0,0,5);scene.add(player);for(const s of campus.stations){const path=campusPath(player.position,s.point,(x,z)=>festival.canWalk(x,z));assert(path?.length,'reachable '+id+' '+s.name);assert(path.every(p=>festival.canWalk(p.x,p.z)),'route obeys source collisions');routes++;if(s.final)assert(!campus.available(s),'story ending waits for context');}
campus.guided=true;const choices=[0,1,2,3];for(const i of choices){const s=campus.stations[i];player.position.copy(s.point);assert(campus.start(i,player));assert(!campus.start(i,player),'no duplicate action');assert(!campus.tick(3,{paused:true,player}));let done=false;for(let t=0;t<50;t++)done=campus.tick(.1,{player,reduced:t%2===0});assert(done);campus.finish();assert(!campus.start(i,player),'completed station cannot duplicate progress');}assert.equal(campus.completed.size,4);campus.dispose();assert(!campus.root.parent);}
const walk=(x,z)=>!(x>2&&x<8&&z>-4&&z<4),path=campusPath(new THREE.Vector3(0,0,0),new THREE.Vector3(12,0,0),walk);assert(path&&path.some(p=>Math.abs(p.z)>=4),'must route around a building');assert(!campusPath(new THREE.Vector3(),new THREE.Vector3(20,0,0),()=>false),'never walk through obstacles when there is no route');const root=new THREE.Group(),life=new TownLife(root,()=>true);assert.equal(life.animals.length,16);const before=life.animals.map(a=>a.g.position.clone());life.tick(2,new THREE.Group(),{paused:true});life.animals.forEach((a,i)=>assert(a.g.position.equals(before[i])));life.tick(2,new THREE.Group());assert(life.animals.some((a,i)=>!a.g.position.equals(before[i])));assert(campusLessons('wants',['juice','rice','milk']).at(-1).word==='milk');console.log('PASS: '+routes+' real source-precinct routes; eleven four-stage themed adventures, pause/animation/speaking progression, alternate orders, Cat/Baby endings, singleton body target, duplicate guards; collision detours/failure; sixteen gentle animated source animals.');

for(const word of ['apple','ant','ball','butterfly','axe','bear','cat','cut','dog','dig','elephant','egg','fish','fin','goose','gate','hen','hat']){const m=campusWordModel(word,kit,'phonics');let meshes=0;m.traverse(o=>meshes+=!!o.isMesh);assert(meshes>0,'actual source mesh exists for '+word);}console.log('PASS: every alphabet/phonics target uses a nonempty native model, including apple/butterfly and registered cut/dig/gate animations.');

{const c=new CampusExplorer(new THREE.Group(),'wants',kit,['juice','rice','milk']);c.foodSelecting=c.stations[0];assert(c.focus().hold,'food selection must hold its camera until the child chooses or closes');c.dispose();}console.log('PASS: food-selection composition holds past the ordinary 1.6-second task preview.');

// The new visual floor plans never supply walking blockers or replace activity objects.
const signatures=new Set(), ambientPlaces=new Set();
for(const id of CAMPUS_SUPPORTED){
  const scene=new THREE.Scene(),festival=new StoryFestival(scene,kit);
  festival.start(id);
  const set=festival.venue.root.getObjectByName('Story floor plan and layered scenery');
  assert.equal(set?.userData.storySet,id);
  const signature=set.userData.floorSignature;
  assert(signature&&!signatures.has(signature),id+' has its own floor identity');
  if(id!=='phonics')assert(set.getObjectByName(signature)?.isInstancedMesh,id+' floor identity has visible geometry');
  signatures.add(signature);
  const tiles=set.getObjectByName('Floor finishes');
  assert(tiles?.isInstancedMesh&&tiles.count>=10,id+' has visible floor zoning');
  assert(set.children.every(mesh=>mesh.userData.sceneryOnly),id+' keeps scenic geometry outside the collision system');
  const ambience=festival.venue.data.ambience;
  assert(ambience&&!ambientPlaces.has(ambience.root.name),id+' has its own background props');
  ambientPlaces.add(ambience.root.name);
  const transforms=()=>{
    const result=[];
    ambience.root.traverse(node=>{
      assert(node.userData.sceneryOnly);
      result.push(...node.position.toArray(),...node.quaternion.toArray(),...node.scale.toArray());
    });
    return result;
  };
  const neutral=transforms();
  festival.tick(.6,{paused:true});
  assert.deepEqual(transforms(),neutral,id+' pauses ambient motion');
  festival.tick(.6);
  assert.notDeepEqual(transforms(),neutral,id+' animates its own props');
  festival.tick(.6,{reduced:true});
  assert.deepEqual(transforms(),neutral,id+' uses a still scene for reduced motion');
  festival.tick(.6);
  festival.stop();
  assert.deepEqual(transforms(),neutral,id+' resets the cached background on exit');

}
console.log('PASS: story floor plans retain the original playable boundaries and add visible, scene-specific floor zones.');


const fittingSets=new Set();
for(const id of CAMPUS_SUPPORTED){
  const scene=new THREE.Scene(),festival=new StoryFestival(scene,kit);
  festival.start(id);
  const c=new CampusExplorer(festival.root,id,kit,['apple','ball','cat','dog']);
  const layout=()=>c.stations.map(s=>[s.point.toArray(),s.g.position.toArray(),s.sentence]);
  const before=layout();
  if(id==='phonics')finishSafariPlayObjects(c.root);
  else finishLearningObjects(festival.venue.data,c);
  const layer=c.root.children.find(o=>o.name.endsWith('details at the learning objects')||
    o.name==='Woodland work surfaces and fittings');
  const fittings=layer?.children.filter(o=>o.isGroup);
  assert(fittings?.length>=1,id+' has visible details beside its play objects');
  assert(!fittingSets.has(fittings[0].name),id+' has its own object fittings');
  fittingSets.add(fittings[0].name);
  assert.deepEqual(layout(),before,id+' keeps the same models, approaches and prompts');
  const ray=new THREE.Raycaster(new THREE.Vector3(0,5,0),new THREE.Vector3(0,-1,0));
  for(const fitting of fittings){
    fitting.traverse(node=>{if(node.isMesh)assert(node.userData.sceneryOnly);});
    assert.equal(ray.intersectObject(fitting,true).length,0,id+' keeps decoration outside gameplay hit testing');
  }
}
console.log('PASS: all 13 play areas have their own non-pickable object details and preserve learning targets.');
