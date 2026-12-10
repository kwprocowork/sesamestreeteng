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
// Check common spoken English clauses without requiring the authored answer.
const subjectWords=new Set('i you he she it we they this that these those there'.split(' '));
const determiners=new Set('a an the my your his her our their this that these those some two three'.split(' '));
const auxiliary=/^(?:am|is|are|was|were|do|does|did|can|could|should|would|will|have|has|had)$/;
const copula=/^(?:am|is|are|was|were)$/;
const verbs=/^(?:see|saw|sees|find|found|like|likes|love|loves|want|wants|need|needs|use|used|make|made|put|pick|picked|choose|chose|chooses|bring|brought|look|looks|looked|feel|feels|eat|eats|ate|drink|drinks|drank|go|goes|went|give|gives|gave|say|says|said|ask|asked|meet|met|play|plays|played|run|runs|ran|move|moves|moved|fly|flies|flew|float|floats|swim|swims|swam|sing|sings|sang|dance|danced|sit|sits|sat|sleep|sleeps|slept|jump|jumps|jumped|hide|hides|hid|help|helps|helped|open|opened|close|closed|draw|drew|color|colored|colour|coloured|match|matched|take|took|holds?|held|wears?|wore|has|have|had|show|shows|showed|remember|remembered|learn|learned|enjoy|enjoyed|stand|stands|stood|stop|stops|stopped|rolled|rolls?|carry|carries|carried|rode|rides?|tastes?|smells?|sounds?|happens?|happened|fell|falls?|came|comes?|worked|works?|travelled|traveled|travels?|finished)$/;
const needsObject=/^(?:see|saw|find|found|like|likes|love|loves|want|wants|need|use|used|make|made|put|pick|picked|choose|chose|bring|brought|give|gave|have|has|had|take|took|hold|held)$/;
const joiner=/^(?:and|or|but|because|with|the|a|an|my|your|to|for|in|on|at|under|behind|next|over|of|is|are|was|were|not)$/;
function hasSubject(tokens){
  if(!tokens.length||tokens.length>6)return false;
  if(tokens.length===1)return subjectWords.has(tokens[0])||
    !determiners.has(tokens[0])&&!verbs.test(tokens[0])&&!joiner.test(tokens[0])&&!auxiliary.test(tokens[0]);
  return (determiners.has(tokens[0])||subjectWords.has(tokens[0])||tokens.includes('and'))&&
    !joiner.test(tokens.at(-1))&&!tokens.some(token=>auxiliary.test(token));
}
function hasPredicate(tokens){
  let [verb,...rest]=tokens;
  if(['really','just','also','already','still','never','always','sometimes','both'].includes(verb))return hasPredicate(rest);
  if(copula.test(verb))return rest.length>0&&!joiner.test(rest.at(-1));
  if(auxiliary.test(verb)&&!['have','has','had'].includes(verb))return hasPredicate(rest[0]==='not'?rest.slice(1):rest);
  return (verbs.test(verb)||/^[a-z]{3,}ed$/.test(verb))&&(!needsObject.test(verb)||rest.length>0)&&(!rest.length||!joiner.test(rest.at(-1)));
}
export function isCompleteSpokenSentence(transcript){
  if(coachingCue(transcript))return false;
  const tokens=content(words(transcript));
  while(['yes','no','well','oh','please'].includes(tokens[0]))tokens.shift();
  if(tokens.at(-1)==='please')tokens.pop();
  if(tokens.length<2)return false;
  const isQuestion=/^(?:what|where|when|who|why|which|how)$/.test(tokens[0]);
  if(isQuestion&&hasPredicate(tokens.slice(1)))return true;
  const questionAux=tokens.findIndex(token=>auxiliary.test(token));
  if(questionAux===0||isQuestion&&questionAux>0&&questionAux<=3){
    const aux=tokens[questionAux],body=tokens.slice(questionAux+1);
    if(isQuestion&&copula.test(aux)&&hasSubject(body))return true;
    for(let i=1;i<=body.length;i++){
      if(!hasSubject(body.slice(0,i)))continue;
      const rest=body.slice(i);
      if(copula.test(aux)?rest.length>0&&!joiner.test(rest.at(-1)):
        hasPredicate(rest)||(isQuestion&&rest.length===1&&needsObject.test(rest[0])))return true;
    }
    return false;
  }
  for(let i=1;i<tokens.length;i++)if(hasSubject(tokens.slice(0,i))&&hasPredicate(tokens.slice(i)))return true;
  return false;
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
    this.api=api;this.mode='';this.clips=[];this.answers=[];this.attempt=null;this.turn=null;this.retryAt=0;this.automatic=false;this.paused=false;this.armed=null;this.recordAnswers=false;this.retiring=null;this.micCheckPending=false;this.prepared=null;
  }
  get Recognizer(){return this.api.SpeechRecognition||this.api.webkitSpeechRecognition;}
  get canRecord(){return !!(this.api.MediaRecorder&&(this.api.AudioContext||this.api.webkitAudioContext)&&this.api.navigator?.mediaDevices?.getUserMedia);}
  get supported(){return !!this.Recognizer;}
  get usesBrowserMic(){return !this.recordAnswers||!this.canRecord||this.android||this.appleSpeech;}
  get busy(){return !!(this.attempt||this.retiring||this.micCheckPending);}
  get localSupported(){return typeof this.Recognizer?.available==='function'&&typeof this.Recognizer?.install==='function';}
  async checkMicrophone(){
    const devices=this.api.navigator?.mediaDevices;
    if(!devices?.getUserMedia)return 'unavailable';
    if(this.api.document?.permissionsPolicy?.allowsFeature('microphone')===false)return 'embedded';
    if(this.busy)return 'busy';
    this.micCheckPending=true;
    try{
      const stream=await devices.getUserMedia({audio:true,video:false});
      stream.getTracks().forEach(track=>track.stop());
      return 'ready';
    }catch(error){
      if(error.name==='NotAllowedError'||error.name==='SecurityError')return 'permission';
      if(error.name==='NotFoundError')return 'missing';
      if(error.name==='NotReadableError')return 'busy';
      return 'unavailable';
    }finally{this.micCheckPending=false;}
  }
  get appleSpeech(){
    const browser=this.api.navigator;
    return browser?.vendor==='Apple Computer, Inc.'||/iPad|iPhone|iPod/i.test(browser?.userAgent||'');
  }
  get android(){return /Android/i.test(this.api.navigator?.userAgent||'');}
  async inspectLocalPacks(){
    if(!this.localSupported)return [];
    const preferred=this.api.navigator?.language;
    const locales=[...new Set([/^en-[a-z]{2}$/i.test(preferred||'')?preferred:'en-US','en-US','en-GB'])];
    return Promise.all(locales.map(async lang=>{
      const option={langs:[lang],processLocally:true};
      try{return {option,state:await this.Recognizer.available(option)};}
      catch(error){return {option,state:error.name==='NotAllowedError'?'blocked':'error'};}
    }));
  }
  async enable(mode,onStatus=()=>{}){
    if(!this.supported)return false;
    this.setupIssue='';
    if(mode==='local'){
      if(!this.localSupported){this.setupIssue='unsupported';return false;}
      const packs=await this.inspectLocalPacks();
      const options=packs.map(({option})=>option);
      const states=packs.map(({state})=>state);
      let index=states.indexOf('available');
      for(let i=0;index<0&&i<states.length;i++){
        if(!['downloadable','downloading'].includes(states[i]))continue;
        onStatus('Preparing the '+options[i].langs[0]+' speech pack…');
        try{
          if((await this.Recognizer.install(options[i]))||
             (await this.Recognizer.available(options[i]))==='available')index=i;
        }catch{this.setupIssue='download';}
      }
      if(index<0){
        this.setupIssue=states.includes('blocked')?'blocked':states.includes('error')?'error':
          states.some(state=>['downloadable','downloading'].includes(state))?'download':'unsupported';
        return false;
      }
      this.language=options[index].langs[0];
    }else this.language='en-US';
    this.mode=mode;this.retryAt=0;return true;
  }
  async prepareForCue(key){
    if(!this.api.navigator?.mediaDevices?.getUserMedia)return true;
    if(this.usesBrowserMic&&this.inputPrimed)return true;
    this.releasePrepared();
    const prepared={key,stream:null};
    this.prepared=prepared;
    try{
      const stream=await this.api.navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:false});
      if(this.prepared!==prepared){stream.getTracks().forEach(track=>track.stop());return false;}
      this.inputPrimed=true;
      if(this.usesBrowserMic){
        stream.getTracks().forEach(track=>track.stop());
        this.prepared=null;
      }else prepared.stream=stream;
      return true;
    }catch{
      if(this.prepared!==prepared)return false;
      this.prepared=null;
      this.recordAnswers=false;
      return true; // The recognizer can still try its own microphone.
    }
  }
  releasePrepared(){
    this.prepared?.stream?.getTracks().forEach(track=>track.stop());
    this.prepared=null;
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
    if(this.mode&&armed&&!this.busy&&Date.now()>=this.retryAt&&this.failures<2)this.listen(turn);
  }
  requestTurn(){
    if(!this.turn)return;
    this.paused=false;this.armed=this.turn.key;this.retry();
  }
  pause(){
    this.paused=true;this.armed=null;this.releasePrepared();this.cancel();
  }
  retry(){
    this.failures=0;this.retryAt=0;
  }
  async listen(turn){
    const attempt={turn};this.attempt=attempt;turn.status('Starting microphone…');
    try{
      if(!this.usesBrowserMic&&this.canRecord){
        try{
          const ready=this.prepared?.key===turn.key?this.prepared.stream:null;
          if(ready)this.prepared=null;
          const stream=ready??await this.api.navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:false});
          if(this.attempt!==attempt){stream.getTracks().forEach(t=>t.stop());return;}
          attempt.stream=stream;
          const recorder=attempt.recorder=new this.api.MediaRecorder(stream),parts=[];
          attempt.clip=new Promise(resolve=>{
            recorder.ondataavailable=e=>{if(attempt.accepted&&e.data.size)parts.push(e.data);};
            recorder.onstop=()=>resolve(parts.length?new Blob(parts,{type:recorder.mimeType||parts[0].type}):null);
            recorder.onerror=()=>resolve(null);
          });
          recorder.start();
        }catch(error){
          if(this.attempt!==attempt)return;
          this.releaseRecorder(attempt);
          if(this.mode==='local'&&error.name==='NotAllowedError')throw error;
        }
      }
      if(!turn.valid()){this.cancel();return;}
      const recognizer=attempt.recognizer=new this.Recognizer();
      recognizer.lang=this.language||'en-US';recognizer.continuous=!!turn.freeTalk;recognizer.interimResults=false;recognizer.maxAlternatives=3;
      if(this.mode==='local')recognizer.processLocally=true;
      recognizer.onstart=()=>{
        if(this.attempt===attempt&&turn.valid())turn.status('Listening…');
      };
      const accept=()=>{
        if(this.attempt!==attempt||!turn.valid()||!attempt.answers?.length)return;
        attempt.accepted=true;
        this.answers.push(...attempt.answers.map(answer=>answer.text));
        if(attempt.clip)this.clips.push(this.cleanAnswer(attempt.clip));
        this.armed=null;this.cancel();turn.status('Heard you!');turn.accept(attempt.answers[0].choice);
      };
      recognizer.onresult=e=>{
        if(this.attempt!==attempt||!turn.valid())return;
        for(let i=e.resultIndex;i<e.results.length;i++){
          const result=e.results[i];if(!result.isFinal||coachingCue(result[0]?.transcript))continue;
          for(const alt of Array.from(result)){
            const choice=turn.match(alt.transcript);
            if(choice===undefined)continue;
            (attempt.answers??=[]).push({choice,text:alt.transcript.trim()});
            break;
          }
          if(attempt.answers?.length&&!turn.freeTalk){accept();return;}
        }
        if(attempt.answers?.length){
          this.api.clearTimeout(attempt.answerTimer);
          turn.status('Heard you. You can add one more sentence.');
          attempt.answerTimer=this.api.setTimeout(accept,3900);
        }else if(!turn.freeTalk)this.retryLater(turn,'Try saying a whole sentence.');
      };
      recognizer.onend=()=>{
        if(this.attempt!==attempt)return;
        attempt.ended=true;
        if(attempt.answers?.length)accept();
        else this.retryLater(turn,'Ready for another try.');
      };
      recognizer.onerror=e=>{
        if(this.attempt!==attempt)return;
        if(attempt.answers?.length){accept();return;}
        if(e.error==='no-speech'){this.retryLater(turn,'Ready for another try.');return;}
        this.reportFailure(attempt,e.error);
      };
      attempt.timer=this.api.setTimeout(()=>{
        if(this.attempt!==attempt)return;
        if(attempt.answers?.length)accept();
        else this.retryLater(turn,'Ready for another try.');
      },22000);
      // The default recognizer opens its own mic directly within the My turn tap.
      if(attempt.stream)recognizer.start(attempt.stream.getAudioTracks()[0]);
      else recognizer.start();
    }catch(error){
      if(this.attempt!==attempt)return;
      this.reportFailure(attempt,{
        NotAllowedError:'not-allowed',SecurityError:'not-allowed',NotReadableError:'audio-capture',
        NotFoundError:'audio-capture',InvalidStateError:'audio-capture',TypeError:'track-unsupported',
        NotSupportedError:'track-unsupported'
      }[error.name]);
    }
  }
  reportFailure(attempt,code){
    const hadRecorder=!!attempt.stream;
    this.cancel();this.armed=null;this.paused=true;
    if(hadRecorder&&['audio-capture','track-unsupported','aborted'].includes(code)){
      this.recordAnswers=false;
      attempt.turn.status('Voice replay was turned off. Tap My turn again to use the microphone directly.');
      return;
    }
    attempt.turn.status({
      'not-allowed':'Microphone permission was blocked. Check the microphone permission for this game page.',
      'service-not-allowed':'The browser refused the speech service. Open the game in its own browser tab and try again.',
      'network':'The browser speech service could not connect. Try again or choose on-device English in Live voice practice.',
      'audio-capture':'The browser could not start listening. Tap My turn to retry, or test the microphone in Voice settings.',
      'language-not-supported':this.android?'Android Chrome could not start English recognition in this mode.':'This English pack cannot be used by the current recognizer.'
    }[code]||'Speech recognition stopped. Tap My turn to retry.');
  }
  retryLater(turn,message){
    this.cancel();this.failures++;this.retryAt=Date.now()+900;
    turn.status(this.failures>=2?'Tap My turn and try the whole sentence.':message);
  }
  releaseRecorder(attempt){
    if(attempt.recorder?.state==='recording')attempt.recorder.stop();
    attempt.stream?.getTracks().forEach(track=>track.stop());
    attempt.stream=null;attempt.clip=null;
  }
  cancel(){
    const a=this.attempt;if(!a)return;
    this.attempt=null;this.api.clearTimeout(a.timer);this.api.clearTimeout(a.answerTimer);
    this.releaseRecorder(a);
    const recognizer=a.recognizer;
    if(!recognizer)return;
    recognizer.onstart=recognizer.onresult=recognizer.onend=recognizer.onerror=null;
    if(a.ended)return;
    // Chrome can hold its input after abort until the end event arrives.
    // A bounded grace period also handles browsers that omit that event.
    this.retiring=recognizer;
    const release=()=>{
      if(this.retiring!==recognizer)return;
      this.api.clearTimeout(timer);
      recognizer.onend=null;
      this.retiring=null;
    };
    const timer=this.api.setTimeout(release,750);
    recognizer.onend=release;
    try{recognizer.abort();}catch{release();}
  }
  reset(){
    this.releasePrepared();this.cancel();this.stopPlayback();this.clips=[];this.answers=[];this.turn=null;this.armed=null;this.retry();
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
    if(this.playing){this.stopPlayback();button.textContent='Play full replay';status.textContent='';return;}
    const run={};this.playing=run;button.textContent='Stop replay';status.textContent='Preparing your story voice…';
    const end=message=>{
      if(this.playing!==run)return;
      this.stopPlayback();button.textContent='Play full replay';status.textContent=message;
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
