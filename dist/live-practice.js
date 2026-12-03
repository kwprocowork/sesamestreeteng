// Speech recognition advances a live turn. MediaRecorder keeps only its accepted attempt.
const hesitations=new Set(['um','uh','erm','er']);
const aliases=new Map([
  ['bawl','ball'],['snak','snake'],['snek','snake'],['aple','apple'],['rab it','rabbit'],['wabbit','rabbit'],
  ['noes','nose'],['bannana','banana'],['pencel','pencil'],['pensil','pencil'],['cwayon','crayon'],
  ['twain','train'],
  ['air plane','airplane'],['bye cycle','bicycle']
]);
function words(value){
  return (String(value??'').toLowerCase().replace(/[’']/g,"'")
    .replace(/\b(can|do|is|are|was|were|did|does|could|would|should)n't\b/g,'$1 not')
    .replace(/\bwon't\b/g,'will not')
    .replace(/\b(it|that|this|what|where|here|there|he|she)'s\b/g,'$1 is')
    .replace(/\b(i)'m\b/g,'$1 am').replace(/\b(you|we|they)'re\b/g,'$1 are')
    .replace(/\b(i|you|he|she|we|they)'ll\b/g,'$1 will').match(/[a-z]+|[0-9]+/g)||[]);
}
export function coachingCue(transcript){
  const line=words(transcript).join(' ');
  return /^(?:please )?(?:say|repeat|try saying)\b/.test(line)||/\b(?:can you (?:say|tell|try|ask)|could you (?:say|tell)|say (?:it|that|this|the words|the sentence|where|i|this is)|just say|please say|try saying|repeat after|what (?:do you|should you) say|you (?:need to|have to|can) say|your turn to say)\b/.test(line);
}
function content(tokens){
  // Collapse recognizer stutters, and normalise a small set of known spellings.
  const out=[];
  for(let i=0;i<tokens.length;i++){
    const pair=tokens[i]+' '+tokens[i+1];
    const word=aliases.has(pair)?aliases.get(pair):aliases.get(tokens[i])??tokens[i];
    if(aliases.has(pair))i++;
    if(!hesitations.has(word)&&out.at(-1)!==word)out.push(word==='2'?'two':word);
  }
  return out;
}
export function voiceMatches(transcript,model){
  if(coachingCue(transcript))return false;
  const expected=content(words(model)), actual=content(words(transcript));
  if(expected.length<2||actual.length<2)return false;
  if(actual[0]==='yes'&&expected[0]!=='yes')actual.shift();
  if(actual[0]==='please'&&expected[0]!=='please')actual.shift();
  if(actual.at(-1)==='please'&&expected.at(-1)!=='please')actual.pop();
  const same=target=>actual.length===target.length&&actual.every((word,i)=>word===target[i]);
  if(same(expected))return true;
  // With the subject and verb intact, allow both natural positions of “up”.
  return expected[0]==='i'&&expected[1]==='pick'&&expected[2]==='up'&&expected.length>3
    &&same(['i','pick',...expected.slice(3),'up']);
}
export function trimVoiceClip(buffer){
  const {sampleRate,length,numberOfChannels}=buffer;
  const mono=new Float32Array(length);
  for(let channel=0;channel<numberOfChannels;channel++){
    const samples=buffer.getChannelData(channel);
    for(let i=0;i<length;i++)mono[i]+=samples[i]/numberOfChannels;
  }
  const frame=Math.max(1,Math.round(sampleRate*.01)),levels=[];
  for(let i=0;i<length;i+=frame){
    const end=Math.min(length,i+frame);
    let energy=0;
    for(let j=i;j<end;j++)energy+=mono[j]*mono[j];
    levels.push(Math.sqrt(energy/(end-i)));
  }
  const quietness=[...levels].sort((a,b)=>a-b);
  const floor=quietness[Math.floor(quietness.length*.18)]||0;
  const peak=quietness.at(-1)||0;
  const threshold=Math.max(.0035,peak*.055,Math.min(.025,floor*2.1));
  const first=levels.findIndex(level=>level>=threshold);
  const last=levels.findLastIndex(level=>level>=threshold);
  if(first<0)return null;
  return mono.slice(Math.max(0,first-8)*frame,Math.min(length,(last+12)*frame));
}

export class LivePractice{
  constructor(api=globalThis){
    this.api=api;this.mode='';this.clips=[];this.attempt=null;this.turn=null;this.retryAt=0;this.automatic=false;this.paused=false;this.armed=null;
  }
  get Recognizer(){return this.api.SpeechRecognition||this.api.webkitSpeechRecognition;}
  get supported(){return !!(this.Recognizer&&this.api.MediaRecorder&&(this.api.AudioContext||this.api.webkitAudioContext)&&this.api.navigator?.mediaDevices?.getUserMedia);}
  get localSupported(){return typeof this.Recognizer?.available==='function'&&typeof this.Recognizer?.install==='function';}
  async enable(mode){
    if(!this.supported)return false;
    if(mode==='local'){
      if(!this.localSupported)return false;
      const options={langs:['en-US'],processLocally:true};
      const status=await this.Recognizer.available(options);
      if(status!=='available'&&(status==='unavailable'||!await this.Recognizer.install(options)))return false;
    }
    this.mode=mode;this.retryAt=0;return true;
  }
  tick(turn){
    if(!turn){
      this.armed=null;this.cancel();
      return;
    }
    if(this.turn?.key!==turn.key){
      this.armed=null;this.cancel();this.turn=turn;this.retryAt=0;this.failures=0;
    }
    const armed=this.armed===turn.key||this.automatic&&!this.paused;
    if(this.mode&&armed&&!this.attempt&&Date.now()>=this.retryAt&&this.failures<2)this.listen(turn);
  }
  requestTurn(){
    if(!this.turn)return;
    this.paused=false;this.armed=this.turn.key;this.retry();
  }
  pause(){
    this.paused=true;this.armed=null;this.cancel();
  }
  retry(){
    this.failures=0;this.retryAt=0;
  }
  async listen(turn){
    const attempt={turn};this.attempt=attempt;turn.status('Starting microphone…');
    try{
      const stream=await this.api.navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:false});
      if(this.attempt!==attempt){stream.getTracks().forEach(t=>t.stop());return;}
      attempt.stream=stream;
      if(!turn.valid()){this.cancel();return;}
      const recorder=attempt.recorder=new this.api.MediaRecorder(stream),parts=[];
      attempt.clip=new Promise(resolve=>{
        recorder.ondataavailable=e=>{if(attempt.accepted&&e.data.size)parts.push(e.data);};
        recorder.onstop=()=>resolve(parts.length?new Blob(parts,{type:recorder.mimeType||parts[0].type}):null);
        recorder.onerror=()=>resolve(null);
      });
      recorder.start();
      const recognizer=attempt.recognizer=new this.Recognizer();
      recognizer.lang='en-US';recognizer.continuous=false;recognizer.interimResults=false;recognizer.maxAlternatives=3;
      if(this.mode==='local')recognizer.processLocally=true;
      recognizer.onresult=e=>{
        if(this.attempt!==attempt||!turn.valid())return;
        for(let i=e.resultIndex;i<e.results.length;i++){
          const result=e.results[i];if(!result.isFinal||coachingCue(result[0]?.transcript))continue;
          for(const alt of Array.from(result)){
            const choice=turn.match(alt.transcript);
            if(choice===undefined)continue;
            attempt.accepted=true;
            this.clips.push(this.cleanAnswer(attempt.clip));
            this.armed=null;this.cancel();turn.status('Heard you!');turn.accept(choice);return;
          }
        }
        this.retryLater(turn,'Try saying the whole sentence.');
      };
      recognizer.onend=()=>{if(this.attempt===attempt)this.retryLater(turn,'Ready for another try.');};
      recognizer.onerror=e=>{
        if(this.attempt!==attempt)return;
        if(e.error==='no-speech'){this.retryLater(turn,'Ready for another try.');return;}
        this.cancel();this.mode='';turn.status('Microphone unavailable. You can use the button below.');
      };
      attempt.timer=this.api.setTimeout(()=>{if(this.attempt===attempt)this.retryLater(turn,'Ready for another try.');},22000);
      // The local recognizer can use exactly the track being recorded.
      if(this.mode==='local')recognizer.start(stream.getAudioTracks()[0]);else recognizer.start();
      turn.status('Listening…');
    }catch{
      if(this.attempt!==attempt)return;
      this.cancel();this.mode='';turn.status('Microphone unavailable. You can use the button below.');
    }
  }
  retryLater(turn,message){
    this.cancel();this.failures++;this.retryAt=Date.now()+900;
    turn.status(this.failures>=2?'Tap My turn and try the whole sentence.':message);
  }
  cancel(){
    const a=this.attempt;if(!a)return;
    this.attempt=null;this.api.clearTimeout(a.timer);
    if(a.recorder&&a.recorder.state!=='inactive')a.recorder.stop();
    if(a.recognizer){a.recognizer.onresult=a.recognizer.onend=a.recognizer.onerror=null;try{a.recognizer.abort();}catch{}}
    a.stream?.getTracks().forEach(track=>track.stop());
  }
  reset(){
    this.cancel();this.stopPlayback();this.clips=[];this.turn=null;this.armed=null;this.retry();
  }
  audioContext(){
    this.audio??=new (this.api.AudioContext||this.api.webkitAudioContext)();
    return this.audio;
  }
  async cleanAnswer(recorded){
    try{
      const blob=await recorded;
      if(!blob)return null;
      const context=this.audioContext();
      return trimVoiceClip(await context.decodeAudioData(await blob.arrayBuffer()));
    }catch{return null;}
  }
  stopPlayback(){
    const source=this.playing?.source;
    this.playing=null;
    if(source){source.onended=null;source.stop();source.disconnect();}
  }
  async playback(button,status){
    if(this.playing){this.stopPlayback();button.textContent='Play my story voice';status.textContent='';return;}
    const run={};this.playing=run;button.textContent='Stop replay';status.textContent='Preparing your story voice…';
    const end=message=>{
      if(this.playing!==run)return;
      this.stopPlayback();button.textContent='Play my story voice';status.textContent=message;
    };
    try{
      const context=this.audioContext();
      await context.resume();
      const answers=(await Promise.all(this.clips)).filter(Boolean);
      if(this.playing!==run)return;
      if(!answers.length){end('No clear answer recording is available.');return;}
      const pause=Math.round(context.sampleRate*.22);
      const length=answers.reduce((total,answer)=>total+answer.length,0)+pause*(answers.length-1);
      const buffer=context.createBuffer(1,length,context.sampleRate),samples=buffer.getChannelData(0);
      let offset=0;
      for(const answer of answers){samples.set(answer,offset);offset+=answer.length+pause;}
      const source=context.createBufferSource();source.buffer=buffer;source.connect(context.destination);
      source.onended=()=>{
        source.disconnect();run.source=null;end('Replay finished.');
      };
      source.start();run.source=source;
      status.textContent='Playing your answers in story order.';
    }catch{end('Replay unavailable on this device.');}
  }
}
