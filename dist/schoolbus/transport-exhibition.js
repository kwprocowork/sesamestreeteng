import {surfaceTexture} from '../environment.js?v=104';
import {SchoolTHREE as T,schoolMaterial} from './core.js?v=104';
import {parkKit} from './park-kit.js?v=104';
import {episodePlan} from './episode-plan.js?v=104';
export const TRANSPORT_EXHIBIT_LINES=['Welcome to our transportation museum. Explore freely to learn more about transportation.','Four covered exhibits have sounds and clues. What could they be?'];
export const TRANSPORT_STAFF=Array.from({length:4},(_,i)=>({name:i?'Exhibit guide':'Museum tour guide',job:'read',point:[0,0,-6],lines:TRANSPORT_EXHIBIT_LINES}));
export function buildTransportExhibition(root,kit){
 const p=episodePlan('mac-e5ffd6e65424dd64'),[w,d]=p.size,z=p.centre,k=parkKit(root),features=[],interactions=[];
 const floor=k.box(w,.22,d,0,-.12,z,0xf1dfbd);floor.name='Transportation museum warm stone floor';if(typeof document!=='undefined'){floor.material=floor.material.clone();floor.material.map=surfaceTexture('stone').clone();floor.material.map.repeat.set(12,12);}
 // Open-front museum architecture keeps the whole interior legible from above.
 for(const side of[-1,1]){k.box(.35,5.5,d,side*w/2,2.75,z,0x8fc5c5);k.box(.5,.35,d+.2,side*w/2,5.5,z,0xffdb8d);}
 k.box(w,6,.35,0,3,z-d/2,0x82bfc8);k.box(w+.6,.35,.7,0,6,z-d/2,0xffdc9c);
 for(let i=-2;i<=2;i++){const x=i*w/6;k.box(3.8,2.5,.15,x,3.3,z-d/2+.2,0xd1edf0);k.box(.1,2.7,.22,x,3.3,z-d/2+.31,0xffe8c0);}
 kit.labelBoard?.('TRANSPORTATION MUSEUM',0,5.4,z-d/2+.5,12,root);
 for(let i=0;i<4;i++){const [x,sz]=p.stations[i];const sector=new T.Group();sector.position.set(x,0,sz);root.add(sector);const q=parkKit(sector);q.box(9,.08,9,0,.02,0,[0xe8cca1,0xd8e5c6,0xc5dfe4,0xe5d4e9][i]);
  for(const side of[-1,1]){q.box(.12,1,.12,side*3.8,.5,-3.6,0xc6a66f);q.box(.12,1,.12,side*3.8,.5,3.6,0xc6a66f);q.box(.1,.1,7.2,side*3.8,.95,0,0xe2bf77);}
  kit.labelBoard?.('EXHIBIT '+String.fromCharCode(65+i),0,3.9,-3.6,4.4,sector);features.push(sector);
 }
 // Reception and planted seating offer detail without exposing an answer early.
 const desk=k.box(4,1.2,1.3,0,.6,-8,0xb2d3c0);features.push(desk);
 for(const x of[-6,6]){k.planter(x,6,1);k.bench(x,8);}
 return {floor,grass:null,apron:floor,seats:[],spinners:[],tourFeatures:features,interactions,motions:[],castSpots:[],kind:'museum',inside:true,bounds:new T.Box3(new T.Vector3(-w/2,-.3,z-d/2),new T.Vector3(w/2,6.5,z+d/2)),living:[],transportStaff:TRANSPORT_STAFF};
}
