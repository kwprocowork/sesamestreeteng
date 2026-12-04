import {buildVideoGalleryFacade} from './gallery-building.js?v=104';
import * as T from './assets/three.module.js';
import {LivingEnvironment,surfaceTexture} from './environment.js?v=104';
import {buildTownFacade,buildTownFacility,townSign} from './town-architecture.js?v=122';
// Half the former town's linear footprint; full-size buildings, actors and props.
export function buildCompactTown(world,places,g,{spine,loop}){
 const box=world.cube,b=world.bounds,lanes=[...new Set(places.map(p=>p.lane))].sort((a,b)=>a-b),mid=(b.top+b.bottom)/2,depth=b.bottom-b.top;
 const grass=new T.MeshStandardMaterial({color:0x9fc878,map:typeof document==='undefined'?null:surfaceTexture('grass'),roughness:.95});
 if(grass.map){grass.map=grass.map.clone();grass.map.repeat.set(32,40);}
 const ground=new T.Mesh(new T.BoxGeometry(b.right-b.left+100,.3,depth+100),grass);ground.position.set(0,-.2,mid);ground.receiveShadow=true;g.add(ground);
 for(const x of[spine,...loop]){box(0xe8dab7,x,.015,mid,10.6,.13,depth-3,g);box(0x889caa,x,.09,mid,6.4,.045,depth-3,g);}
 for(const z of lanes){box(0xe8dab7,0,.025,z,b.right-b.left-2,.14,9.8,g);box(0x8f9faa,0,.11,z,b.right-b.left-2,.045,6.4,g);
  for(const x of[spine,...loop])for(let i=-3;i<=3;i++)box(0xfff7dc,x+i*.78,.15,z+3.6,.45,.025,1,g);
  // One continuous crossing over the narrow canal, with rails outside the route.
  box(0xf4d99b,-4,.17,z,10,.16,9.6,g);for(const side of[-1,1])box(0x568e87,-4,.9,z+side*4.5,10,.15,.16,g);
 }
 box(0x62c5d7,-4,.005,(lanes[0]+lanes.at(-1))/2,5,.05,lanes.at(-1)-lanes[0]+12,g);
 // Bridge decks sit above the water rather than being covered by it.
 for(const z of lanes)box(0xf4d99b,-4,.175,z,10,.16,8.6,g);
 const grove={root:new T.Group(),sways:[]};grove.root.name='Layered source foliage and flower borders';g.add(grove.root);
 const tree=(x,z,seed)=>{LivingEnvironment.prototype.tree.call({},grove,x,z,.86,seed);world.blocks.push([x-.3,x+.3,z-.3,z+.3]);};
 for(let z=b.top+4;z<b.bottom-2;z+=8)for(const x of[b.left+.6,b.right-.6])tree(x,z,Math.round(z));
 // A layered skyline frames low, street-level camera angles at the ends of the roads.
 for(const x of [b.left-8,b.right+8]){
  for(let i=0;i<Math.ceil(depth/14);i++){
   const z=b.top+2+i*14,height=[7.0,10.6,14.0,8.6,12.2][i%5];
   const color=[0xb8b9d6,0x9abfc5,0xe4bf95,0xc2b5ce,0x9fafcf][i%5];
   box(color,x,height/2,z,6,height,10,g);
   box(0xe6dccd,x,height+.13,z,6.4,.40,10.5,g);
   for(const side of [-1,1])for(let y=2.15;y<height-1;y+=2.5){
    box(0x658391,x+side*3.02,y,z,.11,1.07,6.35,g);
   }
  }
 }
 for(const z of [b.top-12,b.bottom+12])for(let i=-3;i<=3;i++){
  const x=i*18;
  const hill=new T.Mesh(new T.SphereGeometry(1,12,8),new T.MeshStandardMaterial({color:i%2?0xa6c58c:0x8caf81,roughness:1}));
  hill.position.set(x,-1,z);hill.scale.set(17,8+(i*i%3)*3,8);g.add(hill);
 }
 const lamp=(x,z)=>{box(0x356b61,x,1.5,z,.1,3,.1,g);const orb=new T.Mesh(new T.SphereGeometry(.25,12,8),new T.MeshStandardMaterial({color:0xffe3a0,emissive:0xffc65b,emissiveIntensity:.18}));orb.position.set(x,3.05,z);g.add(orb);};
 for(const p of places){const front=p.z+p.depth/2;
  box(0xebdfbf,p.x,.015,p.z,p.width+1,.1,p.depth+.8,g);
  box(0xf0dfbb,p.x,.04,(front+p.lane)/2,3.4,.14,p.lane-front,g);
  world.blocks.push([p.x-p.width/2-.08,p.x+p.width/2+.08,p.z-p.depth/2-.08,front+.08]);
  if(p.id==='video-gallery')buildVideoGalleryFacade(p,g,world.cube);else if(p.action)buildTownFacility(p,g,world,world.cube);else buildTownFacade(p,g,world.cube);
  for(const side of[-1,1]){const x=p.x+side*(p.width/2+.8);lamp(x,p.lane-4.3);}
 }
 // Small planted benches between rows replace the former huge empty districts.
 for(let i=1;i<lanes.length;i++){
  const z=(lanes[i]+lanes[i-1])/2;
  for(const x of[-18,32]){if(places.some(p=>Math.abs(p.x-x)<10&&Math.abs(p.z-z)<8))continue;
   tree(x-4,z,20+i);box(0xe8b86b,x,.65,z,2.8,.18,.8,g);box(0x6caa77,x,1.15,z-.3,2.8,.75,.12,g);for(const side of[-1,1])box(0x496f64,x+side,.3,z,.15,.6,.65,g);
   for(let n=0;n<6;n++){const flower=new T.Mesh(new T.SphereGeometry(.16,8,6),new T.MeshStandardMaterial({color:[0xf7adca,0xffd45f,0xa99ae0][n%3]}));flower.position.set(x-2.1+n*.8,.5,z+1.4);g.add(flower);}
  }
 }
 const gate=new T.Group();gate.position.set(5,0,lanes.at(-1)-6);g.add(gate);
 for(const side of[-1,1])box(0xeacb83,side*3.5,2.8,0,.25,5.6,.25,gate);
 const arch=new T.Mesh(new T.TorusGeometry(3.5,.16,8,40,Math.PI),new T.MeshStandardMaterial({color:0xeacb83}));arch.position.y=5.6;gate.add(arch);
 townSign('Sesame Street Town',0,5.1,.15,6.6,gate,world.cube,{green:true});
 // Share one tapered-branch draw across the detailed source trees.
 grove.root.updateMatrixWorld(true);const branches=[];grove.root.traverse(m=>{if(m.isMesh&&m.geometry.type==='CylinderGeometry')branches.push(m);});
 if(branches.length){const batch=new T.InstancedMesh(new T.CylinderGeometry(.65,1,1,7),branches[0].material,branches.length);const scale=new T.Matrix4();branches.forEach((m,i)=>{const p=m.geometry.parameters;batch.setMatrixAt(i,m.matrixWorld.clone().multiply(scale.makeScale(p.radiusBottom,p.height,p.radiusBottom)));m.removeFromParent();m.geometry.dispose();});batch.castShadow=batch.receiveShadow=true;grove.root.add(batch);}
 world.batchStreet(g);world.batchStreet(grove.root);world.grove=grove;
}
