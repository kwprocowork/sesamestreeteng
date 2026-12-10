import assert from 'node:assert/strict';
import {isCompleteSpokenSentence,LivePractice,voiceMatches,trimVoiceClip} from './dist/live-practice.js';

for(const [heard,model] of [
 ['I pick up the bawl', 'I pick up the ball.'],
 ['Uh, I pick the bawl up.', 'I pick up the ball.'],
 ['I choose the snak', 'I choose the snake.'],
 ['I choose snek', 'I choose snake.'],
 ['The cat isn’t under the bed', 'The cat is not under the bed.'],
 ['Yes, I can find the cat. It is under the bed.', 'Yes, I can find the cat. It is under the bed.'],
 ['It’s a train!', 'It is a train.'],
 ['It has 2 wheels.', 'It has two wheels.'],
 ['This is the noes, noes.', 'This is the nose.'],
 ['I have a rubber', 'I have a rubber.'],
 ['I choose the wabbit', 'I choose the rabbit.'],
 ['I found an aple', 'I found an apple.'],
])assert(voiceMatches(heard,model),heard);
for(const [heard,model] of [
 ['ball','I pick up the ball.'],
 ['Pick up the ball','I pick up the ball.'],
 ['I pick up','I pick up the ball.'],
 ['snek','I choose the snake.'],
 ['I choose a turtle','I choose the snake.'],
 ['under bed','The cat is under the bed.'],
 ['under the bed','The cat is under the bed.'],
 ['The cat under the bed','The cat is under the bed.'],
 ['The cat is on the bed','The cat is under the bed.'],
 ['The cat is under the bed','The cat is not under the bed.'],
 ['I will not pick up the ball','I pick up the ball.'],
 ['Say I choose the snake','I choose the snake.'],
 ['Can you say I pick up the ball?','I pick up the ball.'],
 ['I have a pencil','I have a rubber.'],
 ['This is the right hand','This is the left hand.'],
 ['This is a boat or a train','This is a train.'],
 ['This is', 'This is a train.'],
 ['Where cat?', 'Where is the cat?'],
 ['train','train'],
])assert(!voiceMatches(heard,model),heard);

let recognition,streams=0,stopped=0,advanced=[];
const track={stop(){stopped++;}},stream={getTracks:()=>[track],getAudioTracks:()=>[track]};
class Recognizer{
 static async available(){return 'available';}
 static async install(){throw Error('Already installed');}
 constructor(){recognition=this;}
 start(t){assert.equal(t,track);assert.equal(this.processLocally,true);}
 abort(){this.onend?.();}
 result(transcript){const result=[{transcript}];result.isFinal=true;this.onresult?.({resultIndex:0,results:[result]});}
}
class Recorder{
 start(){this.state='recording';}
 stop(){this.state='inactive';this.ondataavailable({data:new Blob(['clip'],{type:'audio/webm'})});this.onstop();}
}
let played=0,combined;
const speech=new Float32Array(1000);
for(let i=350;i<650;i++)speech[i]=i%2?.2:-.2;
const input={sampleRate:1000,length:1000,numberOfChannels:1,getChannelData:()=>speech};
const trimmed=trimVoiceClip(input);
assert.equal(trimmed.length,490);
assert.equal(trimVoiceClip({...input,getChannelData:()=>new Float32Array(1000)}),null);
class FakeAudioContext{
 sampleRate=1000;
 async resume(){}
 async decodeAudioData(){return input;}
 createBuffer(channels,length){assert.equal(channels,1);combined=new Float32Array(length);return {getChannelData:()=>combined};}
 createBufferSource(){return {connect(){},disconnect(){},stop(){},start(){played++;queueMicrotask(()=>this.onended?.());}};}
}
const p=new LivePractice({SpeechRecognition:Recognizer,MediaRecorder:Recorder,AudioContext:FakeAudioContext,
 navigator:{mediaDevices:{async getUserMedia(){streams++;return stream;}}},setTimeout,clearTimeout});
assert(await p.enable('local'));
p.recordAnswers=true;
const turn=(key,model)=>({key,status(){},valid:()=>true,match:line=>voiceMatches(line,model)?model:undefined,accept:value=>advanced.push(value)});
const ball=turn('1','I pick up the ball.');
p.tick(ball);await Promise.resolve();assert.equal(streams,0,'parents can coach before My turn');
p.requestTurn();p.tick(ball);await Promise.resolve();
recognition.result('bawl');assert.equal(p.clips.length,0);assert.equal(advanced.length,0);
p.retry();p.tick(turn('1','I pick up the ball.'));await Promise.resolve();
recognition.result('I pick up the bawl');recognition.result('I pick up the ball');
assert.equal(p.clips.length,1);
const choose=turn('2','I choose the snake.');
p.tick(choose);assert.equal(streams,2,'new turn starts paused');
p.requestTurn();p.tick(choose);await Promise.resolve();
const overheard=recognition.onresult;
p.pause();
overheard({resultIndex:0,results:[Object.assign([{transcript:'I choose the snake'}],{isFinal:true})]});
assert.equal(advanced.length,1,'a hint after pause never advances');
p.requestTurn();p.tick(choose);await Promise.resolve();
recognition.result('I choose the snek');
assert.deepEqual(advanced,['I pick up the ball.','I choose the snake.']);
assert.equal(p.clips.length,2);assert.equal(stopped,streams);
assert.deepEqual(await Promise.all(p.clips.map(async c=>(await c).length)),[490,490]);
const rubber=turn('3','This is my rubber');p.tick(rubber);p.requestTurn();p.tick(rubber);await Promise.resolve();const stale=recognition.onresult;
p.tick(null);stale({resultIndex:0,results:[Object.assign([{transcript:'This is my rubber'}],{isFinal:true})]});
assert.equal(p.clips.length,2);assert.equal(stopped,streams);
const button={},status={};await p.playback(button,status);await Promise.resolve();
assert.equal(played,1,'the answers play as one recording');
assert.equal(combined.length,1200);
assert.deepEqual(combined.slice(0,490),trimmed);
assert(combined.slice(490,710).every(v=>v===0));
assert.deepEqual(combined.slice(710),trimmed);
assert.equal(status.textContent,'Replay finished.');
p.reset();assert.equal(p.clips.length,0);
p.automatic=true;p.tick(ball);await Promise.resolve();assert(p.attempt);
p.pause();p.tick(ball);assert(!p.attempt);
p.requestTurn();p.tick(ball);await Promise.resolve();
const coached=[{transcript:'Could you say I pick up the ball?'},{transcript:'I pick up the ball'}];coached.isFinal=true;
recognition.onresult({resultIndex:0,results:[coached]});assert.equal(p.clips.length,0);
p.reset();
console.log('PASS: on-device setup, command and sentence matching, mismatch retry, successful clips only, stale recognition cancellation, full ordered replay and reset.');

class LocaleRecognizer extends Recognizer{
 static async available({langs}){return langs[0]==='en-GB'?'downloadable':'unavailable';}
 static async install({langs}){assert.deepEqual(langs,['en-GB']);return true;}
}
const locale=new LivePractice({...p.api,SpeechRecognition:LocaleRecognizer}),messages=[];
assert(await locale.enable('local',message=>messages.push(message)));
assert.equal(locale.language,'en-GB');assert.equal(messages.length,1);
class BlockedRecognizer extends Recognizer{static async available(){throw new DOMException('Blocked by policy','NotAllowedError');}}
const blocked=new LivePractice({...p.api,SpeechRecognition:BlockedRecognizer});
assert.equal(await blocked.enable('local'),false);assert.equal(blocked.setupIssue,'blocked');
assert.equal(blocked.mode,'','browser recognition needs separate consent');
assert(await blocked.enable('browser'));assert.equal(blocked.mode,'browser');

assert.equal(await p.checkMicrophone(),'ready');
const denied=new LivePractice({navigator:{mediaDevices:{async getUserMedia(){throw new DOMException('Blocked','NotAllowedError');}}}});
assert.equal(await denied.checkMicrophone(),'permission');
const embedded=new LivePractice({document:{permissionsPolicy:{allowsFeature:()=>false}},navigator:{mediaDevices:{getUserMedia(){throw Error('must not ask in blocked frame');}}}});
assert.equal(await embedded.checkMicrophone(),'embedded');

let androidTracks=0,androidStarts=0;
class BrowserRecognizer extends Recognizer{
 start(...args){assert.equal(args.length,0);androidStarts++;}
}
const android=new LivePractice({...p.api,SpeechRecognition:BrowserRecognizer,
 navigator:{userAgent:'Chrome Android',mediaDevices:{getUserMedia(){androidTracks++;throw Error('no second stream');}}}
});
assert(await android.enable('browser'));
android.tick(ball);android.requestTurn();android.tick(ball);
assert.equal(androidStarts,1,'browser request starts synchronously with the child’s tap');
recognition.result('I pick up the ball');
assert.equal(androidTracks,0);
assert.equal(android.clips.length,0);
assert.equal(advanced.at(-1),'I pick up the ball.');

const absent=await android.inspectLocalPacks();assert(Array.isArray(absent));

const {SpeechRecognition:unusedRecognizer,...appleAPI}=p.api;
const statuses=[];
const apple=new LivePractice({...appleAPI,webkitSpeechRecognition:BrowserRecognizer,
 navigator:{vendor:'Apple Computer, Inc.',userAgent:'Macintosh Safari',
  mediaDevices:{getUserMedia(){throw Error('Apple recognition must open its own mic');}}}
});
assert(await apple.enable('browser'));
const appleTurn={...ball,status:message=>statuses.push(message)};
apple.tick(appleTurn);apple.requestTurn();apple.tick(appleTurn);
assert.equal(androidStarts,2,'prefixed WebKit recognition starts directly on tap');
assert.deepEqual(statuses,['Starting microphone…']);
recognition.onstart();
assert.equal(statuses.at(-1),'Listening…');
recognition.result('I pick up the ball');
assert.equal(statuses.at(-1),'Heard you!');
assert.equal(apple.clips.length,0);
console.log('PASS: Safari-style voice starts on tap, waits for a real start event, and advances a matched sentence.');

let directStarts=0,captureRequests=0;
class DesktopRecognizer extends Recognizer{
 start(...args){
   if(args.length){this.onerror({error:'audio-capture'});return;}
   directStarts++;
 }
 abort(){/* Emulate Chrome retaining the device until its later end event. */}
}
const chrome=new LivePractice({...p.api,SpeechRecognition:DesktopRecognizer,
 navigator:{userAgent:'Desktop Chrome',mediaDevices:{async getUserMedia(){captureRequests++;return stream;}}}
});
assert(await chrome.enable('browser'));
const chromeMessages=[];
const chromeTurn={...ball,status:message=>chromeMessages.push(message)};
chrome.tick(chromeTurn);chrome.requestTurn();chrome.tick(chromeTurn);
assert.equal(directStarts,1,'desktop Chrome opens the recognizer directly in the tap handler');
assert.equal(captureRequests,0,'default playback path never asks for a separate recorder stream');
recognition.onstart();
recognition.result('I pick up the ball');
assert.equal(chromeMessages.at(-1),'Heard you!');
const closed=recognition;
chrome.requestTurn();chrome.tick(chromeTurn);
assert.equal(directStarts,1,'do not overlap the previous browser session even when retapped');
assert(chrome.busy);
closed.onend();
chrome.tick(chromeTurn);
assert.equal(directStarts,2);
chrome.cancel();recognition.onend();

chrome.recordAnswers=true;
chrome.requestTurn();chrome.tick(chromeTurn);
await Promise.resolve();
assert.equal(captureRequests,1);
assert.equal(chrome.recordAnswers,false,'optional recorder fails open to single-mic mode');
assert.equal(chrome.mode,'browser','consent for the same mode survives a capture conflict');
assert.match(chromeMessages.at(-1),/Voice replay was turned off/);
recognition.onend();
chrome.requestTurn();chrome.tick(chromeTurn);
assert.equal(directStarts,3);
recognition.result('I pick up the ball');
assert.equal(chromeMessages.at(-1),'Heard you!');
recognition.onend();
assert(!chrome.busy);
console.log('PASS: desktop Chrome single-mic start, asynchronous shutdown, recorder conflict recovery, and successful sentence after retry.');

for(const sentence of [
 'I saw it under the chair.', 'There is a red ball.', 'My favourite toy is the rabbit.',
 'Can I see the cat?', 'Where did you find the ball?', 'The cat was not on that chair.',
 'I see two butterflies.', 'It looks like a big bus.', 'The little boat floats.',
 'I used the yellow pencil.', 'These are my shoulders.', 'The baby likes rice.',
 'We delivered the present.', 'His name is Milo.', 'I really enjoyed the show.'
])assert(isCompleteSpokenSentence(sentence),sentence);
for(const fragment of [
 'The yellow pencil', 'a bus', 'inside the basket', 'very big', 'I see the',
 'I want', 'Where cat?', 'The cat is not', 'Two butterflies', 'Say I found the cat.'
])assert(!isCompleteSpokenSentence(fragment),fragment);
chrome.reset();
const free={...chromeTurn,freeTalk:true,match:text=>isCompleteSpokenSentence(text)?true:undefined};
chrome.tick(free);chrome.requestTurn();chrome.tick(free);
assert.equal(recognition.continuous,true);
recognition.result('A red ball');
recognition.result('The ball is red');
recognition.result('I found it under the chair');
assert.equal(chrome.answers.length,0,'wait for the child to finish free talk');
recognition.onend();
assert.deepEqual(chrome.answers,['The ball is red','I found it under the chair']);
console.log('PASS: alternative sentence structures, fragment rejection, and two ordered show-and-tell sentences.');

const {oralGuidance,ORAL_GUIDANCE_LINES}=await import('./dist/oral-guidance.js');
for(const [id,phase,model] of [
 ['ball','ask','Where is the ball?'],['cat','cat-say','I found the cat in a basket.'],
 ['wants','want-say','Do you want juice?'],['body','body-say','This is my arm.'],
 ['comparison','parade-say','The elephant is taller.'],['phonics','phonics-say','This is an apple.'],
 ['letters','alpha-say','I found an ant.'],['mac-e5ffd6e65424dd64','family-say','This is a boat.'],
 ['mac-02e90911c657d5ac','family-say','This is a pencil.'],
 ['mac-4b9930fabacb03a0','family-say','This is my grandma.'],
 ['mac-c9e229cf29d0c0d0','family-say','I found the gift.']
]){
 const cue=oralGuidance(id,phase,model);
 assert(cue.endsWith('?')&&cue.split(' ').length<=11&&!cue.includes(model),id+' uses a brief question');
 assert([ORAL_GUIDANCE_LINES.show,ORAL_GUIDANCE_LINES.picture].includes(oralGuidance(id,'easy-show',model)));
}
console.log('PASS: short question-only guidance and open show-and-tell for all eleven activities.');

// A recorder stream can be armed during setup, but no clip or recognizer starts until the cue hands off.
p.reset();p.automatic=false;p.paused=false;p.recordAnswers=true;
const beforePreflight=streams;
assert(await p.prepareForCue(ball.key));
assert.equal(streams,beforePreflight+1);
assert.equal(p.attempt,null);
p.tick(ball);p.requestTurn();p.tick(ball);
assert.equal(streams,beforePreflight+1,'uses the already-open mic immediately');
assert.equal(p.attempt.recorder.state,'recording');
p.cancel();
const beforeRelease=stopped;
await p.prepareForCue(ball.key);p.pause();
assert.equal(stopped,beforeRelease+1,'pausing releases the prepared stream');
console.log('PASS: microphone prepares before the question, recorder starts on handoff, and pause releases the prepared stream.');

const [{default:fs},{default:vm}]=await Promise.all([import('node:fs'),import('node:vm')]);
const source=fs.readFileSync('dist/game.js','utf8');
const exchangeCode=source.slice(source.indexOf('function voiceKey('),source.indexOf('function openVoiceSetup('));
const dom=new Map(),ui=id=>{
 if(!dom.has(id))dom.set(id,{hidden:true,dataset:{}});
 return dom.get(id);
};
const exchangeEvents=[];
let prepare,finishCue;
const context=vm.createContext({
 $:ui,sessionToken:1,phase:'campus-say',campus:{active:{index:0}},oralExchange:null,oralTap:'',
 document:{hidden:false},speechActive:true,resize(){},voiceStatus(){},
 speakingPhase:()=>true,voiceTurn:()=>({options:[{model:'It is a ball.',value:true}],accept(){}}),
 currentOralCue:()=>'What is it?',voiceMatches:()=>false,isCompleteSpokenSentence:()=>true,
 speak(line,done){exchangeEvents.push(line);context.speechActive=true;finishCue=done;},
 livePractice:{mode:'browser',automatic:true,paused:false,busy:false,usesBrowserMic:false,releasePrepared(){},
  prepareForCue(){exchangeEvents.push('prepare');return new Promise(resolve=>{prepare=resolve;});},
  tick(turn){if(turn)exchangeEvents.push('listen');}
 }
});
vm.runInContext(exchangeCode,context);
context.syncLivePractice();context.syncLivePractice();
assert.deepEqual(exchangeEvents,['prepare'],'prepare the microphone during the preceding line, once');
prepare(true);await Promise.resolve();
assert.deepEqual(exchangeEvents,['prepare'],'a ready mic does not interrupt narration');
context.speechActive=false;context.syncLivePractice();
assert.deepEqual(exchangeEvents,['prepare','What is it?']);
context.syncLivePractice();assert.equal(exchangeEvents.length,2,'recognition stays closed throughout the question');
context.speechActive=false;finishCue();
assert.deepEqual(exchangeEvents,['prepare','What is it?','listen'],'the cue ending itself starts recognition');
context.campus.active.index=1;context.syncLivePractice();
context.campus.active.index=2;context.syncLivePractice();
prepare(false);await Promise.resolve();
assert.equal(exchangeEvents.filter(e=>e==='listen').length,1,'cancelled preparation never starts a stale answer');
console.log('PASS: actual game waits for prior narration and microphone readiness, hands off in the prompt callback, and invalidates stale turns.');

const direct=new LivePractice({...p.api,SpeechRecognition:DesktopRecognizer,
 navigator:{mediaDevices:{async getUserMedia(){return stream;}}}
});
assert(await direct.enable('browser'));
const released=stopped;
assert(await direct.prepareForCue('direct'));
assert.equal(stopped,released+1,'native recognition preflights permission and releases the check stream before narration');
assert.equal(direct.prepared,null);
assert(await direct.prepareForCue('direct next'));
assert.equal(stopped,released+1,'the same session does not repeatedly reopen a permission stream');
console.log('PASS: direct-mic permission is checked before the cue without holding a competing stream.');
