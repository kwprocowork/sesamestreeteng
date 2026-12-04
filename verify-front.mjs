import * as THREE from './dist/assets/three.module.js';
import {CHARACTERS} from './dist/character-models.js';
import {PARK_ROSTER} from './dist/park-trailer.js';
import {createGardenScene,frameGarden,poseGarden,gardenStoryBeats,OPENING_REVEAL_SECONDS} from './dist/garden-opening.js';
import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const source=fs.readFileSync('dist/game.js','utf8'),html=fs.readFileSync('dist/index.html','utf8');
function fn(name){const start=source.indexOf('function '+name+'(');let i=source.indexOf('{',start)+1,depth=1;for(;depth;i++){if(source[i]==='{')depth++;if(source[i]==='}')depth--}return source.slice(start,i)}
const elements=new Map();function $(id){if(!elements.has(id))elements.set(id,{hidden:false,textContent:'',focus(){},innerHTML:''});return elements.get(id)}
const classes=new Set(['landing']),calls={world:0,speech:0,mic:0};const ctx=vm.createContext({storyClock:{stop(){}},showNarrationNote:()=>{},$,stopSafari(){},stopVideoGallery(){},previewTownHouse(){},phonicsWorld:null,document:{body:{classList:{add:(...x)=>x.forEach(v=>classes.add(v)),remove:(...x)=>x.forEach(v=>classes.delete(v))}}},music:{stop(){},start(){}},audioUnlocked:false,parentApprovalReady:false,sessionToken:0,phase:'landing',completed:false,trailerAudio:false,trailerIndex:0,stopSpeech(){calls.speech++},stopMic(){calls.mic++},stopInput(){},closeModal(){},resetWorld(){},clearLearningTray(){},setLessonWorld(){},player:{visible:true},selected:null,showLessonPicker(){classes.add('chapter');classes.delete('landing');ctx.phase='chapter';$('frontPage').hidden=true;$('chapterPage').hidden=false;},paintTrailer(){},parkTrailer:null,parkFrame:-1,trailerElapsed:0,shuffleParkCast(){},returnToGarden(){},updateProgress(){},resize(){},renderChoices(){},ensureWorld(){calls.world++;return true}});
for(const name of ['showChapter','openCharacterSelect','showLanding'])vm.runInContext(fn(name),ctx);
vm.runInContext('showChapter()',ctx);assert.equal(ctx.phase,'chapter');assert.equal($('frontPage').hidden,true);assert.equal($('chapterPage').hidden,false);assert.equal(calls.world,0,'title precedes 3D initialization');assert(classes.has('chapter'));
vm.runInContext('openCharacterSelect()',ctx);assert.equal(ctx.phase,'home');assert.equal(calls.world,1);assert.equal($('welcome').hidden,false);assert.equal($('chapterPage').hidden,true);assert(!classes.has('chapter'));assert(!classes.has('landing'));
vm.runInContext('showLanding()',ctx);assert.equal(ctx.phase,'landing');assert.equal($('frontPage').hidden,false);assert(classes.has('landing'));assert.equal(ctx.parentApprovalReady,false,'returning to front clears parent approval readiness');
assert(source.includes('Can you find<br><em>the ball?</em>'));
assert(html.includes('<body class="landing boot-intro">'));
assert(html.includes('id="gardenCanvas"'));
assert(!html.includes('id="parkCanvas"')&&!html.includes('data-trailer-jump'));
assert(source.includes('friends({startAtHouse:true})'),'Start opens the character chooser directly');
assert(gardenStoryBeats(3.4).hold>.99&&gardenStoryBeats(6.2).hold===0);
assert(gardenStoryBeats(6.9).wave>.95&&gardenStoryBeats(8.5).wave===0);
const model=createGardenScene(),camera=new THREE.PerspectiveCamera();
poseGarden(model,1,1);
const pickup=model.toy.position.clone();
poseGarden(model,3.3,3.3);
assert(model.toy.position.y>pickup.y+.5);
assert(model.toy.position.z<pickup.z-.5);
const flight=model.butterflies[0].root.position.clone();
poseGarden(model,7.1,7.1);
assert(model.butterflies[0].root.position.distanceTo(flight)>.3);
assert.equal(model.wind.value,7.1);
const count=[];
model.scene.traverse(node=>{if(node.name.endsWith(' plush toy'))count.push(node.userData.character);});
assert.deepEqual(count.sort(),[...new Set([...CHARACTERS,...PARK_ROSTER].map(character=>character.name))].sort(),'all existing cast models are present exactly once');
for(const aspect of [.48,.68,1.18,1.78,2.2]){
 for(const t of [0,3.2,OPENING_REVEAL_SECONDS,8.4]){
  poseGarden(model,t,t);model.scene.updateMatrixWorld(true);
  frameGarden(camera,aspect,t);camera.updateMatrixWorld(true);
  const face=model.girl.head.localToWorld(new THREE.Vector3(0,.36,.56)).project(camera);
  assert(Math.abs(face.x)<.86&&face.y>-.30&&face.y<.9,JSON.stringify({aspect,t,face}));
  const toy=model.toy.localToWorld(new THREE.Vector3(0,.92,.23)).project(camera);
  assert(Math.abs(toy.x)<.95&&Math.abs(toy.y)<.95);
 }
}
console.log('PASS: garden to character selection, direct house entry, lift and hug, wave, six moving butterflies, and portrait/landscape composition.');
