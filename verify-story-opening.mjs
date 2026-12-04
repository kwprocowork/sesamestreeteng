import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';import * as THREE from './dist/assets/three.module.js';
import {CHARACTERS,createCharacterModel} from './dist/character-models.js';
import {ChapterIntro,CHAPTER_INTROS} from './dist/chapter-intros.js';
const scene=new THREE.Scene();function mesh(c,x,y,z,p){const m=new THREE.Mesh(new THREE.SphereGeometry(1,8,6),new THREE.MeshStandardMaterial({color:c}));m.position.set(x,y,z);(p||scene).add(m);return m;}
const kit={cube:(c,x,y,z,w,h,d,p)=>{const m=mesh(c,x,y,z,p);m.scale.set(w,h,d);return m;},orb:(c,x,y,z,a,b=a,d=a,p)=>{const m=mesh(c,x,y,z,p);m.scale.set(a,b,d);return m;},cyl:(c,x,y,z,r,h,p)=>{const m=mesh(c,x,y,z,p);m.scale.set(r,h,r);return m;},rod:(c,a,b,r,p)=>mesh(c,...a,p),labelBoard(){}};
const modelKit={...kit,mesh:(geometry,color,x,y,z,sx,sy,sz,p)=>{
 const model=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({color}));
 model.position.set(x,y,z);model.scale.set(sx,sy,sz);p.add(model);return model;
},fur(){}};
const guestCast=()=>CHARACTERS.slice(0,2).map(spec=>createCharacterModel(spec,modelKit,false));
const intro=new ChapterIntro(scene,{...kit,cameos:guestCast});
for(const key of [...Object.keys(CHAPTER_INTROS),'generated']){
 const fallback={title:'New story',lines:['Hello.','Let us help.'],toy:'toy-blocks',kind:'picture'};
 intro.start(key,fallback);assert.equal(intro.spec.lines.length,2);
 intro.tick(3,{paused:true});assert.equal(intro.elapsed,0);
 const start=new THREE.Vector3(),finish=new THREE.Vector3();
 if(intro.shot)start.copy(intro.shot.clue.position);
 intro.tick(2.6);
 if(key==='ball')assert(intro.ballMotes.some(node=>node.visible));
 else {
  for(const aspect of [.49,.78,1.78,2.1]){
   assert(intro.render({render(world,camera){
    world.updateMatrixWorld(true);camera.updateMatrixWorld(true);
    world.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite)));
    for(const actor of intro.shot.cast){
     const projected=actor.localToWorld(new THREE.Vector3(0,2.4,0)).project(camera);
     assert(Math.abs(projected.x)<.96&&Math.abs(projected.y)<.96);
    }
   }},aspect,false));
  }
  finish.copy(intro.shot.clue.position);
  assert(start.distanceTo(finish)>.2,'the clue prop performs a visible action');
 }
 assert.equal(intro.line,1);
 assert(intro.tick(4));
 assert.equal(intro.elapsed,4.8);
 intro.stop();assert(!intro.root.visible);assert.equal(intro.shot,null);
 intro.start(key,fallback);assert.equal(intro.elapsed,0);
 intro.tick(4.8,{reduced:true});intro.stop();
}
const source=fs.readFileSync('dist/game.js','utf8');function fn(n){const a=source.indexOf('function '+n+'(');let i=source.indexOf('{',a)+1,d=1;for(;d;i++){if(source[i]==='{')d++;if(source[i]==='}')d--;}return source.slice(a,i);}
const els=new Map(),$=id=>{if(!els.has(id))els.set(id,{hidden:true,textContent:''});return els.get(id);};let advances=0;const ctx=vm.createContext({chapterOpeningCast:guestCast,speechActive:false,MUSEUM_ID:"transportation",ADVENTURE_LINES:{rule:'Ten seconds.'},storyFestival:{endOverview(){},overview(u,a,p,l){p.set(0,30,50);l.set(0,2,0);},style:{animationShare:.5}},schoolStartFestival(){},THREE,ChapterIntro,scene,camera:new THREE.PerspectiveCamera(),cameraGoal:new THREE.Vector3(),lookGoal:new THREE.Vector3(),lookCurrent:new THREE.Vector3(),...kit,$,chapterIntro:null,introContinue:null,introSaved:null,introToken:-1,sessionToken:1,phase:'alpha-intro',familyStory:null,RABBIT_STORY:{id:'rabbit'},player:new THREE.Group(),rosita:{visible:true},ball:{visible:false},beacon:{visible:false},reducedTownMotion:{matches:false},document:{hidden:false,body:{classList:{remove(){},add(){}}}},stopSpeech(){},stopInput(){},clearLearningTray(){},dialogue(){},bodyTools(){},speak(){},resize(){},updateCharacter(){},after(){advances++;}});for(const n of ['playChapterIntro','tickChapterIntro','finishChapterIntro'])vm.runInContext(fn(n),ctx);vm.runInContext("playChapterIntro('letters',after)",ctx);$('modalShade').hidden=false;vm.runInContext('tickChapterIntro(10)',ctx);assert.equal(advances,0);$('modalShade').hidden=true;vm.runInContext('finishChapterIntro();finishChapterIntro()',ctx);assert.equal(advances,1);assert.equal(ctx.phase,'alpha-intro');vm.runInContext("playChapterIntro('letters',after);sessionToken++;finishChapterIntro()",ctx);assert.equal(advances,1,'stale skip callback is ignored');
const guestFactory=()=>{const g=new THREE.Group();g.userData.arms=[new THREE.Group(),new THREE.Group()];return g;};
const ballGuide=guestFactory(),basketBall=new THREE.Group(),watcher=new THREE.Group();
const ballTest=vm.createContext({THREE,player:watcher,rosita:ballGuide,ball:basketBall,selected:'Elmo',guideName:'Rosita',
 CHARACTERS:[{name:'Elmo'},{name:'Rosita'},{name:'Grover'}],puppet:guestFactory,
 storyFestival:{root:new THREE.Group(),venue:{bounds:new THREE.Box3(new THREE.Vector3(-23,0,-34),new THREE.Vector3(23,8,10))}},
 camera:{aspect:.7},cameraOrbit:{manual:false},cameraGoal:new THREE.Vector3(),lookGoal:new THREE.Vector3(),reducedTownMotion:{matches:false}});
vm.runInContext(source.slice(source.indexOf('let ballPass=null;'),source.indexOf('function playChapterIntro(')),ballTest);
vm.runInContext('startBallPass();aimBallSearch(null)',ballTest);
assert(basketBall.visible);const beginning=basketBall.position.x;
vm.runInContext('poseBallPass(.8)',ballTest);assert(basketBall.position.x>beginning&&basketBall.position.y>2);
vm.runInContext('poseBallPass(2.4)',ballTest);assert(basketBall.position.y>2);
vm.runInContext('poseBallPass(4.7)',ballTest);assert(basketBall.position.x>4&&basketBall.position.y<.7);
vm.runInContext('clearBallPass()',ballTest);assert(!basketBall.visible);
assert.equal(ballTest.storyFestival.root.children.length,0);
console.log('PASS: two NPC passes, a rolling escape, framing and opening-scene cleanup.');

console.log('PASS: every intro theme, portrait and wide framing, pause, skip, replay, reduced motion and the playroom ball pass.');
