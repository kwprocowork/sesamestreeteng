import assert from 'node:assert/strict';
import {DeviceEnglishVoice} from './dist/device-voice.js';
import {StoryNarrator} from './dist/narrator.js';
const spoken=[],engine={getVoices:()=>[{lang:'zh-HK',default:true},{lang:'en-US',name:'English'}],speak:u=>spoken.push(u),cancel(){this.cancels=(this.cancels||0)+1;}};
class Utterance{constructor(text){this.text=text;}}
const device=new DeviceEnglishVoice({engine,Utterance});
const timers=new Map();let seq=0,done=0,errors=0;
const audio={play:()=>Promise.resolve(),pause(){},duration:1};
const narrator=new StoryNarrator({audio,deviceVoice:device,fetcher:async()=>({ok:true,json:async()=>({voice:'af_heart',accent:'en-US',clips:{'hello!':{src:'assets/narration/hello.m4a'}}})}),delay:fn=>{timers.set(++seq,fn);return seq;},clearDelay:id=>timers.delete(id),onUnavailable:()=>errors++});
await narrator.ready;
narrator.say('Hello! Where is the cat?',()=>done++);assert.equal(spoken.length,0,'existing recording preferred');audio.onended();assert.equal(spoken.at(-1).text,'Where is the cat?');assert.equal(spoken.at(-1).voice.lang,'en-US');const end=spoken.at(-1).onend;end();end();assert.equal(done,1);
narrator.say('New narration.',()=>done++);const old=spoken.at(-1).onend;narrator.stop();old();assert.equal(done,1,'cancel cannot advance a story');assert(engine.cancels>0);
narrator.say('Hello!',()=>done++);audio.onerror();assert.equal(spoken.at(-1).text,'Hello!','failed clip falls back');spoken.at(-1).onend();assert.equal(done,2);
narrator.say('New question?',()=>done++);spoken.at(-1).onerror();assert.equal(done,3);assert.equal(errors,1);assert.equal(timers.size,0);
assert(!new DeviceEnglishVoice({engine:null,Utterance:null}).available);
console.log('PASS: recording priority, missing/failed-clip English fallback, voice choice, cancellation, duplicate events, errors, and timer cleanup.');
