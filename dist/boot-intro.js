export const BOOT_INTRO_MS=6600;
export function startBootIntro(doc=document,clock=globalThis){const overlay=doc.getElementById('bootIntro'),front=doc.getElementById('frontPage');if(!overlay)return;let done=false,timer,hideTimer;front.inert=true;
 const finish=()=>{if(done)return;done=true;clock.clearTimeout(timer);overlay.classList.add('boot-finish');doc.body.classList.remove('boot-intro');front.inert=false;hideTimer=clock.setTimeout(()=>{overlay.hidden=true;if(!doc.getElementById('gardenTitle')?.inert)doc.getElementById('frontStart')?.focus();},360);};
 doc.getElementById('skipBoot').onclick=finish;timer=clock.setTimeout(finish,clock.matchMedia?.('(prefers-reduced-motion: reduce)').matches?500:BOOT_INTRO_MS);return {finish,dispose(){clock.clearTimeout(timer);clock.clearTimeout(hideTimer);}};
}
if(typeof document!=='undefined')startBootIntro();
