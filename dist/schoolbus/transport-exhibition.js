import {addReferenceScenery} from './reference-scenery.js?v=87a';
import {buildTownFacade} from '../town-architecture.js?v=87a';
// Transport-specific exhibition. Source Schoolbus bevel/material/park kit,
// with the existing Sesame transport models and factual learning route.
import {SchoolTHREE as T,schoolMaterial as M} from './core.js?v=87a';
import {parkKit} from './park-kit.js?v=87a';
import {placeTexture,PLACE_LINES} from './themed-places.js?v=87a';
export const TRANSPORT_STAFF=[
 {name:'Conductor June',job:'read',point:[-13,0,-8],lines:['Welcome to the railway station! I check the tickets before the train leaves.','Please stand behind the yellow line. The train runs on tracks.']},
 {name:'Driver Milo',job:'read',point:[25,0,-8],lines:['Hello! I drive the school bus. Let us wait safely at the bus stop.','The bus doors are open. The children are going to school.']},
 {name:'Captain Nori',job:'read',point:[-16,0,-33],lines:['Welcome to the harbour! I check the boat before we sail.','The boat floats on water. We wear life jackets on board.']},
 {name:'Pilot Tess',job:'deliver',point:[29,0,-33],lines:['Welcome to the airport! I am getting the airplane ready to fly.','The airplane has wings. Watch it take off along the runway.']}
];
export const TRANSPORT_EXHIBIT_LINES=[...TRANSPORT_STAFF.flatMap(s=>s.lines),'This is the ticket office. Passengers need a ticket to travel.','Wait at the bus stop, behind the kerb. The driver will open the doors.','This is the harbour. The boat ties up beside the wooden dock.','These lights guide the airplane along the runway.','The bicycle has two wheels. We ride along the cycle path.'];
export function buildTransportExhibition(root,kit){
 const k=parkKit(root),interactions=[],features=[],castSpots=[],motions=[],seats=[];
 const slab=(name,w,d,x,z,color,texture=false)=>{const base=name==='Transport exhibition pedestrian concourse',path=/avenue|promenade/.test(name),paint=/marking|line|dash|crossing|wave/.test(name),rail=/track|sleeper/.test(name),water=/water basin|Boat channel/.test(name);const h=paint?.014:rail?.07:.08,y=base?-.25:path?-.16:water?.025:paint?.075:rail?.07:-.06;const m=k.box(w,h,d,x,y,z,color);m.name=name;if(texture)m.material.map=placeTexture('stone',w,d);return m;};
 const floor=slab('Transport exhibition pedestrian concourse',76,74,0,-25,0xb8c9d1,true);
 // A clear continuous concourse links the four real transport sets. No lawn plots.
 slab('Warm central pedestrian avenue',12,70,0,-25,0xc9d6d7,true);
 for(const z of[-6,-29])slab('Cross-exhibition pedestrian promenade',72,6,0,z,0xc9d6d7,true);
 slab('Railway ballast',12,22,-19.2,-18,0xb2bdc5);
 for(const x of[-20.4,-18])slab('Steel railway track',.14,22,x,-18,0x798d9b);
 for(let z=-28;z<-7;z+=1.3)slab('Railway timber sleeper',3.5,.2,-19.2,z,0xbca080);
 slab('Railway platform',6,20,-27.5,-18,0xf2d1a1,true);
 slab('Platform safety line',.25,20,-24.6,-18,0xffcb63);
 slab('School bus road and turning bay',18,22,22,-17,0xa9bbc8);
 for(let z=-26;z<-7;z+=3)slab('Bus lane dash',.18,1.4,28,z,0xfff4d7);
 for(let x=13;x<30;x+=2)slab('Zebra crossing',.9,3,x,-5,0xfff7e1);
 for(let z=-25;z<-8;z+=2)k.box(.4,.35,1.8,32,.12,z,0xffe0a9);
 slab('Harbour water basin',20,20,-24,-43,0x7acbdc);
 const water=root.children.at(-1);water.material.roughness=.23;motions.push({kind:'water',g:water});
 for(let i=0;i<18;i++)slab('Harbour soft wave',1.4,.06,-32+(i%6)*3,-49+Math.floor(i/6)*5,0xc8f0ec);
 slab('Quayside promenade',7,22,-10,-43,0xf0d6b1,true);
 for(let z=-51;z<-31;z+=.65)slab('Wooden boarding dock plank',9,.52,-22.4,z,0xe5bd89);
 // The exhibit boat travels on the adjacent water channel, not across a lawn.
 slab('Boat channel',7,18,-22.4,-43,0x87d3df);
 for(const z of[-49,-43,-37]){kit.cyl(0x739aa6,-17.4,.45,z,.24,.9,root);k.orb(.3,-17.4,.95,z,0xf4d6a0);}
 slab('Airport apron',24,24,23,-43,0xc1cbd0);
 slab('Runway',10,23,22.4,-43,0x8fa7b8);
 for(let z=-52;z<-32;z+=3)slab('Runway centre line',.22,1.5,22.4,z,0xfff8db);
 for(const x of[17.5,27.3])for(let z=-53;z<-31;z+=3){k.orb(.13,x,.12,z,0xffd56d);}
 // Connected bus approach, crossing and traffic island belong to the transport set.
 slab('Bus approach road',18,15,22,1,0xa9bbc8);
 for(let z=-3;z<8;z+=3)slab('Bus approach road marking',.18,1.3,28,z,0xfff6dd);
 for(const x of[14,16,18,20,22,24,26,28,30])slab('Entrance pedestrian crossing',.9,3,x,5,0xfff6dd);
 for(const x of[12,32]){k.box(.14,3,.14,x,1.5,4,0x7d959c);k.box(.6,1.2,.35,x,3.1,4,0x526574);for(let i=0;i<3;i++)k.orb(.13,x,3.45-i*.32,4.21,[0xef9f92,0xffd36f,0x99d7ac][i]);}
 const terminal=new T.Group();root.add(terminal);buildTownFacade({id:'transport-terminal',name:'Airport terminal',x:23,z:-60,width:20,depth:4,color:0xb7d4df,style:'campus'},terminal,kit.cube);features.push(terminal);
 // Source-kit open shelters, information counters and a hangar frame.
 const shelter=(x,z,color,w=9)=>{const g=new T.Group();root.add(g);g.position.set(x,0,z);const q=parkKit(g);for(const xx of[-w/2,w/2])for(const zz of[-1.6,1.6])q.box(.18,4.1,.18,xx,2.05,zz,0xb99e7a);q.box(w+1,.25,4.5,0,4.2,0,color);for(let n=0;n<5;n++)q.box(w+1,.08,.15,0,4.38,-1.7+n*.85,0xffe9bd);features.push(g);return g;};
 const poi=(name,g,line,point)=>{g.name=name;const p={name,g,line,point:new T.Vector3(...point),home:g.position.clone()};g.traverse(o=>o.userData.placePOI=interactions.length);interactions.push(p);};
 const office=shelter(-28,-24,0x9bcbd1,8);parkKit(office).box(5,1.5,1.3,0,.75,0,0xe8c69f);poi('Railway ticket office',office,TRANSPORT_EXHIBIT_LINES[8],[-28,0,-20]);
 const stop=shelter(33,-17,0xf2cc81,5);poi('Covered bus waiting stop',stop,TRANSPORT_EXHIBIT_LINES[9],[33,0,-12]);
 const dock=shelter(-10,-51,0x9cd2d4,5);poi('Harbour boarding gate',dock,TRANSPORT_EXHIBIT_LINES[10],[-10,0,-46]);
 const airport=shelter(30,-54,0xc2c0dc,10);poi('Airport passenger lounge',airport,TRANSPORT_EXHIBIT_LINES[11],[30,0,-49]);
 const cycle=new T.Group();root.add(cycle);cycle.position.set(-8,0,4);const q=parkKit(cycle);q.box(9,.06,2.4,0,-.02,0,0xa4cfbc);for(let i=0;i<5;i++)q.box(.6,.02,.08,-3+i*1.5,.03,0,0xffefb9);poi('Cycle path',cycle,TRANSPORT_EXHIBIT_LINES[12],[-8,0,7]);
 for(const [title,x,z]of[['RAILWAY',-26,-28],['BUS STATION',29,-25],['HARBOUR',-26,-54],['AIRPORT',24,-57]])kit.labelBoard?.(title,x,5,z,8,root);
 kit.labelBoard?.('TRANSPORT EXHIBITION',0,5.5,-57,12,root);
 for(const [x,z]of[[-34,4],[34,4],[-34,-29],[34,-29],[-5,-57],[5,-57]]){k.planter(x,z,1.4);k.lamp(x,z-1.5);}
 for(const [x,z]of[[-10,-2],[10,-2],[-4,-23],[4,-23]])seats.push(k.bench(x,z));
 for(const s of TRANSPORT_STAFF){castSpots.push(new T.Vector3(...s.point));kit.labelBoard?.(s.name,s.point[0],3.7,s.point[2],4.4,root);}
 for(let i=4;i<20;i++)castSpots.push(new T.Vector3(i%2?7:-7,0,2-Math.floor((i-4)/2)*7));
 const reference=addReferenceScenery(root,'mac-e5ffd6e65424dd64',kit,{size:[76,74],centre:-25});for(const p of reference.interactions){p.g.traverse(o=>o.userData.placePOI=interactions.length);interactions.push(p);}features.unshift(...reference.landmarks);return {referenceTheme:reference.theme,floor,grass:null,apron:floor,seats,spinners:[],tourFeatures:features,interactions,motions,castSpots,kind:'transport',inside:false,bounds:new T.Box3(new T.Vector3(-38,-.3,-62),new T.Vector3(38,8,12)),living:[],transportStaff:TRANSPORT_STAFF};
}
