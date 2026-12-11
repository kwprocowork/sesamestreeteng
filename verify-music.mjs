import assert from 'node:assert/strict';import {GardenMusic,MUSIC_LEVELS} from './dist/music.js';
const automation=[];let notes=0;class Gain{constructor(){this.gain={value:0,setTargetAtTime(value){automation.push(value)},setValueAtTime(){},exponentialRampToValueAtTime(){}}}connect(){return this}disconnect(){}}
class Context{constructor(){this.currentTime=0;this.state='suspended';this.destination={}}resume(){this.state='running';return Promise.resolve()}suspend(){this.state='suspended';return Promise.resolve()}createGain(){return new Gain()}createOscillator(){notes++;return {type:'',frequency:{value:0,setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){},start(){},stop(){},disconnect(){}}}}
globalThis.window={AudioContext:Context};let quiet=false;const music=new GardenMusic(()=>quiet);assert.equal(music.ctx,null,'no audio before a user gesture');await music.start('front');const frontNotes=notes;assert(music.active);assert(frontNotes>=4,'front arrangement includes melody, bass, chords and beat');assert.equal(automation.at(-1),MUSIC_LEVELS.front);assert(MUSIC_LEVELS.front>MUSIC_LEVELS.game*3);
quiet=true;music.schedule();assert.equal(automation.at(-1),MUSIC_LEVELS.frontDuck);music.setScene('game');music.schedule();assert.equal(automation.at(-1),MUSIC_LEVELS.gameDuck);quiet=false;music.schedule();assert.equal(automation.at(-1),MUSIC_LEVELS.game);music.setEnabled(false);assert.equal(music.timer,null);music.setScene('front');assert.equal(automation.at(-1),0,'scene changes cannot unmute disabled music');music.setEnabled(true);await new Promise(r=>setTimeout(r,0));assert(music.timer);music.stop();await new Promise(r=>setTimeout(r,260));assert.equal(music.ctx.state,'suspended');
let resolveResume;class DelayedContext extends Context{resume(){return new Promise(resolve=>{resolveResume=resolve})}}globalThis.window={AudioContext:DelayedContext};const delayed=new GardenMusic();const pending=delayed.start('front');delayed.stop();resolveResume();await pending;assert.equal(delayed.timer,null,'a late audio resume cannot restart stopped music');
console.log('PASS: user-gesture audio startup; fuller sing-along welcome mix; louder front and softer game levels; narration/speaking ducking; persistent mute behaviour across scene changes; pause/stop and pending-resume race protection.');

globalThis.window={AudioContext:Context};
const garden=new GardenMusic();
await garden.start('garden');
assert(garden.timer);
assert.equal(garden.gardenStep,1,'the opening plays its own arrangement immediately');
assert.equal(automation.at(-1),MUSIC_LEVELS.garden);
assert(MUSIC_LEVELS.garden<MUSIC_LEVELS.front);
garden.stop();
