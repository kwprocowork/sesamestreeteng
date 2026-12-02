import {STAGE_MOTION} from './stage-motion-data.js?v=103';
export function stageBeat(name,u){const a=STAGE_MOTION.curves[name];if(!a)throw Error('Unknown choreography: '+name);const t=Math.max(0,Math.min(1,Number.isFinite(u)?u:0))*(a.length-1),i=Math.floor(t),j=Math.min(i+1,a.length-1);return a[i]+(a[j]-a[i])*(t-i);}
const remembered=new WeakMap();
export function rememberStagePose(g){if(!remembered.has(g))remembered.set(g,{position:g.position.clone(),rotation:g.rotation.clone(),scale:g.scale.clone()});return remembered.get(g);}
export function resetStagePose(g){const b=remembered.get(g);if(b){g.position.copy(b.position);g.rotation.copy(b.rotation);g.scale.copy(b.scale);}}
export function poseFriendlyDance(g,u,reduced=false,{actor=false}={}){const b=rememberStagePose(g),s=reduced?0:stageBeat('sway',u),h=reduced?0:stageBeat('hop',u),r=reduced?0:stageBeat('return',u);if(!actor){g.position.copy(b.position);g.position.y+=h*.14;g.rotation.copy(b.rotation);g.rotation.y+=s*.24;g.rotation.z+=s*.055;}else{g.userData.arms?.forEach((a,i)=>{a.rotation.x=-r*.45+s*.08;a.rotation.z=(i?1:-1)*(.22+r*.65);});g.userData.legs?.forEach((a,i)=>a.rotation.x=(i?1:-1)*s*.12);}}
