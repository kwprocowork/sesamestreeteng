import {buildVideoGalleryFacade} from './gallery-building.js?v=149';
import * as T from './assets/three.module.js';
import {LivingEnvironment} from './environment.js?v=104';
import {buildTownFacility} from './town-architecture.js?v=160';
import {townGrade} from './hillside-streets.js?v=156';
import {buildStreetHouse,buildStreetSetting,pavedSurface,buildTownCanal} from './town-streets.js?v=162';

const venues = {
 emporium: [3,0xf7c991,0x348b81],
 house: [2, 0xf2cc91, 0x508487],
 ball: [3, 0x86c7be, 0x417e84],
 letters: [2, 0xeccb70, 0x658f76],
 phonics: [1, 0xaab9d7, 0x735c9c],
 body: [2, 0xe8a88c, 0x4c8194],
 cat: [2, 0xce9dc7, 0x7964a8],
 wants: [3, 0xf0bf73, 0x6c8d93],
 comparison: [4, 0xdf93b4, 0x795da0],
 cafe: [5, 0xe79061, 0x65857c],
 library: [4, 0x8abcca, 0x566999],
 star: [3, 0xb2a8dc, 0x6f70a7],
 train: [2, 0xe8a783, 0x4b7e93]
};

const openFacilities=new Set(['carousel','wheel','bubble']);

function buildVenue(p,g,world,index) {
 const front=p.z+p.depth/2;
 pavedSurface(g,'terrace',p.x,.075,p.z,p.width+1,p.depth+.8);
 pavedSurface(g,'paving',p.x,.081,(front+p.lane)/2,p.id==='house'?5.1:3.7,p.lane-front);
 world.blocks.push([p.x-p.width/2-.08,p.x+p.width/2+.08,p.z-p.depth/2-.08,front+.08]);
 const venue=new T.Group();
 const elevation=townGrade(p.x,p.doorZ);
 if(p.id==='video-gallery'){
   buildStreetHouse(g,{x:p.x,z:p.z,width:p.width,depth:p.depth,floors:3,color:0x90c3c7,elevation,
     accent:0x55778d,label:p.name,shop:true,seed:73,style:'terrace'});
   venue.position.y=elevation;g.add(venue);
   buildVideoGalleryFacade(p,venue,world.cube,{marqueeOnly:true});
   return;
 }
 if(openFacilities.has(p.id)){
   venue.position.y=townGrade(p.x,p.z);g.add(venue);
   buildTownFacility(p,venue,world,world.cube);
   world.batchStreet(venue);
   return;
 }
 const [floors,color,accent]=venues[p.id]??[[2,3,1,3][index%4],
   [0xdd91a0,0xe8b96f,0x92bab5,0xb7abd1][index%4],[0x577b72,0x56758d,0x6e65a0][index%3]];
 buildStreetHouse(g,{x:p.x,z:p.z,width:p.width,depth:p.depth,floors,color,accent,label:p.name,elevation,
   shop:Boolean(p.action)||['wants','comparison'].includes(p.id),seed:21+index*13,
   style:{cafe:'courtyard',comparison:'duplex',library:'terrace',train:'shed'}[p.id]});
 if(p.id==='emporium'){
   venue.position.y=elevation;
   g.add(venue);
   for(let i=-8;i<=8;i++){
     const x=p.x+i*.65,color=i%2?0xfff2d6:0xe56847;
     world.cube(color,x,2.79,front+.68,.65,.12,1.04,venue).rotation.x=.17;
     world.cube(color,x,2.61,front+1.18,.649,.21,.12,venue);
   }
   return;
 }
 if(p.action){venue.position.y=elevation;g.add(venue);buildTownFacility(p,venue,world,world.cube,{withFacade:false});}
}

export function buildCompactTown(world,places,g,{spine,loop}){
 const b=world.bounds, mid=(b.top+b.bottom)/2, depth=b.bottom-b.top;
 const earth=new T.MeshStandardMaterial({color:0xa9a089,roughness:.95});
 const ground=new T.Mesh(new T.BoxGeometry(b.right-b.left+155,.3,depth+150),earth);
 ground.name='Valley foundation below the town and canal';
 ground.position.set(0,-1.12,mid);
 ground.receiveShadow=true;
 g.add(ground);

 const lanes=[...new Set(places.map(p=>p.lane))].sort((a,b)=>a-b);
 buildTownCanal(g,b,lanes,world);
 const grove={root:new T.Group(),sways:[]};
 grove.root.name='Trees framing the terracotta streets';
 g.add(grove.root);
 const tree=(x,z,seed,scale)=>{
   LivingEnvironment.prototype.tree.call({},grove,x,z,scale,seed);
   grove.root.children.at(-1).position.y=townGrade(x,z);
   world.blocks.push([x-.3,x+.3,z-.3,z+.3]);
 };
 for(let z=b.top+4,i=0;z<b.bottom-2;z+=8.5,i++){
   for(const x of [b.left+.72,b.right-.72]){
     if((i+Number(x>0))%4!==0||lanes.some(lane=>Math.abs(z-lane)<4.9))continue;
     tree(x,z,i*3+2,i%3===1?1.18:.96);
   }
 }
 places.forEach((p,i)=>buildVenue(p,g,world,i));
 for(const [x,z,seed] of [[-19,39.3,13],[30.2,48.3,30],[43.5,10.25,54],[-40.2,-23.8,64],[19.7,-40,37]]){
   if(lanes.some(lane=>Math.abs(z-lane)<3.7)||places.some(p=>Math.abs(p.x-x)<p.width/2+1.3&&Math.abs(p.z-z)<p.depth/2+1.3))continue;
   tree(x,z,seed,1.38);
   pavedSurface(g,'terrace',x,.088,z,2.75,2.75);
 }
 buildStreetSetting(world,places,g,spine,loop);
 // Share one tapered-branch draw across the detailed source trees.
 grove.root.updateMatrixWorld(true);
 const branches=[];
 grove.root.traverse(m=>{if(m.isMesh&&m.geometry.type==='CylinderGeometry')branches.push(m);});
 if(branches.length){
   const batch=new T.InstancedMesh(new T.CylinderGeometry(.65,1,1,7),branches[0].material,branches.length);
   const scale=new T.Matrix4();
   branches.forEach((m,i)=>{
     const p=m.geometry.parameters;
     batch.setMatrixAt(i,m.matrixWorld.clone().multiply(scale.makeScale(p.radiusBottom,p.height,p.radiusBottom)));
     m.removeFromParent();
     m.geometry.dispose();
   });
   batch.castShadow=batch.receiveShadow=true;
   batch.userData.privateGeometry=true;
   grove.root.add(batch);
 }
 world.batchStreet(g);
 world.batchStreet(grove.root);
 world.grove=grove;
}
