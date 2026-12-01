import assert from 'node:assert/strict';
import {DeviceEnglishVoice,TEMPORARY_DEVICE_VOICE} from './dist/device-voice.js';
import {StoryNarrator} from './dist/narrator.js';
assert.equal(TEMPORARY_DEVICE_VOICE,false);
let spoken=0,done=0,missing=0;
const device=new DeviceEnglishVoice({engine:{speak(){spoken++;}},Utterance:class{}});assert(!device.available);assert(!device.say('Hello!',()=>{},()=>{}));
const audio={pause(){},play(){return Promise.resolve();}},n=new StoryNarrator({audio,deviceVoice:{say(){spoken++;},stop(){}},fetcher:async()=>({ok:true,json:async()=>({voice:'af_heart',accent:'en-US',clips:{'hello!':{src:'assets/narration/hello.m4a'}}})}),onUnavailable(){missing++;}});
await n.ready;n.say('Missing.',()=>done++);assert.equal(missing,1);assert.equal(done,1);n.say('Hello!',()=>done++);audio.onerror();assert.equal(missing,2);assert.equal(done,2);n.say('Hello!',()=>done++);audio.onended();assert.equal(done,3);assert.equal(spoken,0);n.stop();
console.log('PASS: af_heart only, missing/failed clips retain captions and retry, device speaker disabled.');
