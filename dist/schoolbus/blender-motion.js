import {BLENDER_MOTION} from './blender-motion-data.js?v=103';
// Blender evaluates the Bezier curves on the Mac. The browser only interpolates
// compact baked samples, without a runtime service, video or model download.
const states=new WeakMap();
export function sampleBlenderMotion(name,u,out=new Float64Array(14)){
 const frames=BLENDER_MOTION.clips[name];if(!frames)return null;
 const t=Math.max(0,Math.min(1,Number.isFinite(u)?u:0))*(frames.length-1),a=Math.floor(t),b=Math.min(a+1,frames.length-1),f=t-a;
 for(let i=0;i<14;i++)out[i]=frames[a][i]+(frames[b][i]-frames[a][i])*f;return out;
}
function state(model){let s=states.get(model);if(!s){s={values:new Float64Array(14),parts:model.children.map(o=>({o,position:o.position.clone(),rotation:o.rotation.clone(),scale:o.scale.clone()})),wheels:[]};model.traverse(o=>{if(o.userData.blenderWheel)s.wheels.push({o,rotation:o.rotation.clone()});});states.set(model,s);}return s;}
function apply(model,v){model.position.set(v[0],v[1],v[2]);model.rotation.set(v[3],v[4],v[5]);model.scale.set(v[6],v[7],v[8]);}
export function poseBlenderToy(model,id,u,reduced=false){
 const s=state(model),v=sampleBlenderMotion(id,reduced?0:u,s.values);if(!v)return false;apply(model,v);
 if(id==='toy-blocks')s.parts.forEach(({o,position,rotation,scale},i)=>{o.position.copy(position);o.rotation.copy(rotation);o.scale.copy(scale);o.position.y+=v[9]*(i+1);o.rotation.z+=v[10]*(i%2?1:-1);});
 if(id==='toy-drum')s.parts.slice(-2).forEach(({o,position,rotation},i)=>{o.position.copy(position);o.rotation.copy(rotation);o.rotation.z+=v[11+i];});
 for(const {o,rotation}of s.wheels){o.rotation.copy(rotation);o.rotation.z+=v[13];}return true;
}
export function poseBlenderResponse(model,kind,u,reduced=false){
 const name=['travel','cat','sound'].includes(kind)?'response-travel':['dance','theatre','family'].includes(kind)?'response-dance':['garden','carrot','stationery'].includes(kind)?'response-grow':'response-reveal';
 const s=state(model),v=sampleBlenderMotion(name,reduced?0:u,s.values);apply(model,v);
}
