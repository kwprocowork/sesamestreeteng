import {physicalStreetPoint,streetLeg,townRoadX,townRoadZ} from './hillside-streets.js?v=150';
import {findWorldRoute} from './town-navigation.js?v=104';
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
export function onMainRoad(x,z,places,{spine=5,loop=[-55,55],margin=3.15}={}){const rows=[...new Set(places.map(p=>p.lane))].sort((a,b)=>a-b),lo=Math.min(...rows),hi=Math.max(...rows);return rows.some(row=>Math.abs(z-townRoadZ(row,x))<=margin)||z>=lo&&z<=hi&&[spine,...loop].some(col=>Math.abs(x-townRoadX(col,z,rows))<=margin);}
// Route edges use the same curved centreline as the painted street.
export function mainRoadRoute(start,destination,places,bounds,walk,{spine=5,loop=[-55,55]}={}){
 const rows=[...new Set(places.map(p=>p.lane))].sort((a,b)=>a-b),cols=[...loop,spine].sort((a,b)=>a-b);if(!rows.length||!Number.isFinite(destination.lane))return null;
 const clear=(a,b)=>{const n=Math.max(1,Math.ceil(distance(a,b)/.25));for(let i=0;i<=n;i++){const u=i/n;if(!walk(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u))return false;}return true;};
 const nodes=[],links=[],node=(p)=>{const old=nodes.findIndex(q=>distance(p,q)<.001);if(old>=0)return old;nodes.push(p);links.push([]);return nodes.length-1;},connect=(a,b)=>{
  if(a===b)return;
  const path=streetLeg(nodes[a],nodes[b],rows,cols);
  if(!path.slice(1).every((p,i)=>clear(path[i],p)))return;
  const length=path.slice(1).reduce((n,p,i)=>n+distance(path[i],p),0);
  links[a].push([b,length,path]);links[b].push([a,length,[...path].reverse()]);
 };
 for(const x of cols)for(const z of rows)node([x,z]);const end=[destination.x,destination.doorZ],door=node([destination.x,destination.lane]);
 const approachZ=Math.max(rows[0],Math.min(rows.at(-1),start[1]));
 const candidates=[...rows.map(z=>[start[0],z]),...cols.map(x=>[x,approachZ])]
   .map(p=>({p,physical:physicalStreetPoint(p,rows)}))
   .sort((a,b)=>distance(start,a.physical)-distance(start,b.physical)).slice(0,5),approaches=[];
 for(const {p,physical} of candidates){
  const local=clear(start,physical)?[start,physical]:distance(start,physical)<28?findWorldRoute(start,physical,bounds,walk):null;
  if(local)approaches.push({index:node(p),path:local,length:local.slice(1).reduce((n,q,i)=>n+distance(q,local[i]),0)});
 }
 for(const z of rows){const ids=nodes.map((p,i)=>({p,i})).filter(e=>Math.abs(e.p[1]-z)<.001).sort((a,b)=>a.p[0]-b.p[0]);for(let i=1;i<ids.length;i++)connect(ids[i-1].i,ids[i].i);}
 for(const x of cols){const ids=nodes.map((p,i)=>({p,i})).filter(e=>Math.abs(e.p[0]-x)<.001).sort((a,b)=>a.p[1]-b.p[1]);for(let i=1;i<ids.length;i++)connect(ids[i-1].i,ids[i].i);}
 let best=null;approaches.sort((a,b)=>a.length-b.length);for(const entry of approaches.slice(0,1)){const costs=new Map([[entry.index,entry.length]]),previous=new Map(),open=new Set([entry.index]);while(open.size){let at=[...open].sort((a,b)=>costs.get(a)-costs.get(b))[0];open.delete(at);if(at===door)break;for(const [next,cost,leg]of links[at]){const sum=costs.get(at)+cost;if(sum<(costs.get(next)??Infinity)){costs.set(next,sum);previous.set(next,{at,leg});open.add(next);}}}if(!costs.has(door))continue;const last=physicalStreetPoint(nodes[door],rows),tail=clear(last,end)?[last,end]:findWorldRoute(last,end,bounds,walk);if(!tail)continue;const score=costs.get(door)+tail.slice(1).reduce((n,q,i)=>n+distance(q,tail[i]),0);if(best&&score>=best.score)continue;const legs=[];let at=door;while(at!==entry.index){const step=previous.get(at);legs.push(step.leg.slice(1));at=step.at;}best={score,path:[...entry.path,...legs.reverse().flat(),...tail.slice(1)]};}
 if(!best)return null;return best.path.filter((p,i,a)=>!i||distance(p,a[i-1])>.001);
}
