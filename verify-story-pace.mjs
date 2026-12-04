import assert from 'node:assert/strict';import {StepClock,HOME_SECONDS,STORY_STYLE,ORAL_ANIMATION_SECONDS} from './dist/story-pace.js';import {DailyLife} from './dist/daily-life.js';
assert.equal(HOME_SECONDS,120);
const early=new DailyLife();assert(early.leaveHome(),'leave immediately');
const day=new DailyLife();
for(let i=0;i<89;i++)day.tick(1);
assert.equal(day.homeWait(),'');day.tick(1);
assert.equal(day.homeWait(),'warn');assert.equal(day.homeWait(),'');
for(let i=0;i<30;i++)day.tick(1,{paused:true,homePaused:false});
assert.equal(day.homeWait(),'charge');assert.equal(day.homeWait(),'');assert.equal(day.state.stage,'home');assert(day.leaveHome());
const needs=new DailyLife({...day.state,social:62,happiness:60,intelligence:50});
needs.refill('social',20);needs.refill('happiness',15);assert(needs.startStory('ball'));assert(needs.completeStory('ball'));
assert.equal(needs.state.social,82);assert.equal(needs.state.happiness,75);assert.equal(needs.state.intelligence,80);
const clock=new StepClock();let charged=0;for(let i=0;i<100;i++)charged+=clock.tick(.1,{key:'task',paused:true});assert.equal(charged,0);for(let i=0;i<300;i++)charged+=clock.tick(.1,{key:'task'});assert.equal(charged,1);assert(clock.charged);clock.tick(.1,{key:'next',paused:true});assert.equal(clock.elapsed,0);for(let i=0;i<100;i++)charged+=clock.tick(.1,{key:'next'});assert.equal(charged,2);clock.clear();assert.equal(clock.key,'');assert(ORAL_ANIMATION_SECONDS>=2&&ORAL_ANIMATION_SECONDS<=3);for(const s of Object.values(STORY_STYLE))assert(s.animationShare>=.3&&s.animationShare<=.7);console.log('PASS: optional two-minute home countdown, ten active seconds per step, one charge per late step, paused narration/menus, distinct next steps and bounded 2–3-second celebrations.');

const {StoryClock,STORY_SECONDS}=await import('./dist/story-pace.js');
const session=new StoryClock();
assert.equal(STORY_SECONDS,180);
session.start();
for(let i=0;i<90;i++)assert.equal(session.tick(1,false),false);
for(let i=0;i<200;i++)assert.equal(session.tick(1,true),false);
assert.equal(session.remaining,90);
for(let i=0;i<89;i++)assert.equal(session.tick(1,false),false);
assert.equal(session.tick(1,false),true);
assert.equal(session.tick(1,false),false);
session.start();
assert.equal(session.remaining,180);
session.stop();
assert(!session.running);
console.log('PASS: story closes once at 180 active seconds and resets for the next draw.');

const fs=await import('node:fs');
const vm=await import('node:vm');
const source=fs.readFileSync('dist/game.js','utf8');
const starts=[];
const flow=vm.createContext({
 lesson:'ball',places:{chair:{},table:{},box:{}},randomPick:items=>items.at(-1),
 bodyWords:[],BODY_WORDS:['head','nose','hand','foot','mouth'],
 easySubset:(items,count)=>items.slice(-count),PHONICS_LETTERS:['A','B','C'],
 choosePhonicsPair:letters=>letters.slice(-2),data:{phonicsLastPair:[]},
 TRANSPORTATION:{id:'transport'},begin:()=>starts.push('begin'),
 beginTransportation:()=>starts.push('museum')
});
vm.runInContext(source.slice(source.indexOf('function startRandomStory('),source.indexOf('function renderPlan(')),flow);
vm.runInContext("startRandomStory();lesson='body';startRandomStory();lesson='transport';startRandomStory()",flow);
assert.equal(flow.place,'box');
assert.deepEqual(Array.from(flow.bodyWords),['nose','hand','foot','mouth']);
assert.deepEqual(starts,['begin','begin','museum']);
const arrival=source.slice(source.indexOf('function arriveAtTownStory('),source.indexOf('function cancelTownStoryPreview('));
assert(arrival.includes('startRandomStory();')&&!arrival.includes('plan();'));
console.log('PASS: normal story arrival starts without a parent modal and uses a randomised plan.');

const {MovementActions}=await import('./dist/movement-actions.js');
const motion=new MovementActions();
motion.press('arrowup',1000);motion.release('arrowup',1080);
motion.press('arrowup',1220);assert(motion.multiplier>1.6);
motion.release('arrowup',1520);assert.equal(motion.multiplier,1);
motion.press('left',1800);motion.release('left',1860);motion.press('left',2200);
assert.equal(motion.multiplier,1,'slow separate taps stay at walking pace');
motion.clear();
motion.press('arrowup',0);
motion.press('arrowup',135);
assert.equal(motion.multiplier,1,'repeated keydowns during one long hold are ignored');
motion.release('arrowup',650);
motion.press('arrowup',745);
assert.equal(motion.multiplier,1,'a released long hold does not count as the first tap');
motion.release('arrowup',810);
motion.press('arrowup',870);
assert(motion.multiplier>1.6,'the second press runs for as long as it is held');
motion.release('arrowup',2200);
motion.press('arrowup',2230);
assert.equal(motion.multiplier,1,'the end of a run cannot arm another run');
motion.wave();motion.jump();
assert(motion.tick(.21,false).waveWeight>.9);
assert(motion.tick(.13,false).jump>.80);
motion.tick(1,false);
assert.equal(motion.tick(.1,false).jump,0);
assert(source.includes('state[key]<50'));
console.log('PASS: directional double tap, wave and jump playback, and below-half alert threshold.');
