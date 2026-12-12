import {buildVideoGalleryFacade} from './gallery-building.js?v=149';
import * as T from './assets/three.module.js';
import {LivingEnvironment} from './environment.js?v=104';
import {buildTownFacility} from './town-architecture.js?v=149';
import {buildStreetHouse,buildStreetSetting,pavedSurface,buildTownCanal} from './town-streets.js?v=149';

const venues = {
 house: [3, 0xe4ad6c, 0x506e54],
 ball: [3, 0x90ada5, 0x547467],
 letters: [2, 0xe5c077, 0x648258],
 phonics: [2, 0xb1b780, 0x4b705d],
 body: [2, 0xe0a678, 0x467577],
 cat: [3, 0xd98767, 0x4f6d55],
 wants: [3, 0xecca98, 0x5b7964],
 comparison: [4, 0xc97866, 0x53716c],
 cafe: [5, 0xd78555, 0x416951],
 library: [4, 0xe3ad70, 0x5c6d57],
 star: [3, 0xada77d, 0x62786f],
 train: [2, 0xd9986d, 0x42685a]
};

const openFacilities=new Set(['carousel','wheel','bubble']);

function buildVenue(p,g,world,index) {
 const front=p.z+p.depth/2;
 pavedSurface(g,'terrace',p.x,.075,p.z,p.width+1,p.depth+.8);
 pavedSurface(g,'paving',p.x,.081,(front+p.lane)/2,p.id==='house'?5.1:3.7,p.lane-front);
 world.blocks.push([p.x-p.width/2-.08,p.x+p.width/2+.08,p.z-p.depth/2-.08,front+.08]);
 if(p.id==='video-gallery'){
   buildStreetHouse(g,{x:p.x,z:p.z,width:p.width,depth:p.depth,floors:3,color:0x9fb5b1,
     accent:0x566a64,label:p.name,shop:true,seed:73,landmark:true});
   buildVideoGalleryFacade(p,g,world.cube,{marqueeOnly:true});
   return;
 }
 if(openFacilities.has(p.id)){
   buildTownFacility(p,g,world,world.cube);
   return;
 }
 const [floors,color,accent]=venues[p.id]??[2+index%2,index%2?0xe3be90:0xcda26c,0x53736a];
 buildStreetHouse(g,{x:p.x,z:p.z,width:p.width,depth:p.depth,floors,color,accent,label:p.name,
   shop:Boolean(p.action)||['wants','comparison'].includes(p.id),seed:21+index*13,
   landmark:['house','cafe','comparison','library'].includes(p.id)});
 if(p.action)buildTownFacility(p,g,world,world.cube,{withFacade:false});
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
   world.blocks.push([x-.3,x+.3,z-.3,z+.3]);
 };
 for(let z=b.top+4,i=0;z<b.bottom-2;z+=8.5,i++){
   for(const x of [b.left+.72,b.right-.72]){
     if(lanes.some(lane=>Math.abs(z-lane)<4.9))continue;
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
