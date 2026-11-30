import assert from 'node:assert/strict';import fs from 'node:fs';
import {SchoolTHREE as T} from './dist/schoolbus/core.js';
import {constrainActivityGoal} from './dist/schoolbus/activity-bounds.js';
const bounds=new T.Box3(new T.Vector3(-18,0,-26),new T.Vector3(18,8,8));
for(const aspect of[.56,.75,1.78,2.2]){
 const camera=new T.PerspectiveCamera(55,aspect,.1,600),player=new T.Group();player.position.set(-14,0,-22);let prev=null;
 for(let i=0;i<80;i++){
  const look=player.position.clone().add(new T.Vector3(0,1.4,-.3)),pos=look.clone().add(new T.Vector3(3,7.2,12));
  constrainActivityGoal(camera,pos,look,bounds,player);
  if(prev)assert(pos.distanceTo(prev)<1e-8,'fixed input must not alternate between camera candidates');
  prev=pos.clone();camera.position.lerp(pos,.12);camera.lookAt(look);
 }
}
const html=fs.readFileSync('dist/index.html','utf8'),js=fs.readFileSync('dist/game.js','utf8'),css=fs.readFileSync('dist/style.css','utf8');
for(const id of ['storyMenuButton','storyWalkButton','storyOptions','nearbyApprove','repeatButton','resetPlayTime'])assert(html.includes('id="'+id+'"'));
assert(js.indexOf('constrainActivityGoal(camera,cameraGoal,lookGoal')<js.indexOf('camera.position.lerp(cameraGoal'));
assert(!js.includes('containActivityView(camera,lookCurrent'));
assert(css.includes('#storyOptions{position:absolute'));
assert(css.includes('body.playing:not(.in-town) #world{min-height:120px!important;flex:1 1 0!important}'));
console.log('PASS: stable camera goal across 320 frames; compact menu preserves controls and leaves the scene flexible.');
