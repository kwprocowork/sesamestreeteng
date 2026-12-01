// Retired compatibility adapter. af_heart-only narration does not import or call it.
export const TEMPORARY_DEVICE_VOICE=false;
export class DeviceEnglishVoice{
 constructor({engine=globalThis.speechSynthesis,Utterance=globalThis.SpeechSynthesisUtterance}={}){this.engine=engine;this.Utterance=Utterance;this.serial=0;}
 get available(){return TEMPORARY_DEVICE_VOICE&&!!this.engine&&!!this.Utterance;}
 stop(){++this.serial;if(this.active){this.active.onend=this.active.onerror=null;this.active=null;this.engine?.cancel();}}
 say(text,done,failed){
  if(!this.available)return false;
  this.stop();const token=this.serial,u=new this.Utterance(text),voices=this.engine.getVoices?.()||[];
  const english=voices.filter(v=>/^en([-_]|$)/i.test(v.lang));
  const voice=english.find(v=>v.default&&/^en[-_]US$/i.test(v.lang))||english.find(v=>/^en[-_]US$/i.test(v.lang))||english.find(v=>v.default)||english[0];
  if(voice)u.voice=voice;u.lang=voice?.lang||'en-US';u.rate=.9;u.pitch=1;
  let settled=false;const finish=fn=>{if(settled||token!==this.serial)return;settled=true;this.active=null;fn();};
  u.onend=()=>finish(done);u.onerror=()=>finish(failed);this.active=u;
  try{this.engine.speak(u);}catch{finish(failed);}return true;
 }
}
