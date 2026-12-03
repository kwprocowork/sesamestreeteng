// OpenArt-assisted composition, rebuilt as real Schoolbus-style game meshes.
// The private concept image is a design reference, never a flat gameplay backdrop.
import {SchoolTHREE as T,schoolBox,schoolMaterial} from './core.js?v=104';
import {cc0Model} from './cc0-models.js?v=104';
import {makeClassmate} from '../stationery.js?v=104';
import {parkKit} from './park-kit.js?v=104';
import {finishGround} from './ground-materials.js?v=104';
const V=(x,y,z)=>new T.Vector3(x,y,z);
function box(p,c,x,y,z,w,h,d){const m=new T.Mesh(schoolBox(w,h,d),schoolMaterial(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m;}
function cylinder(p,c,r,h,x,y,z){const m=new T.Mesh(new T.CylinderGeometry(r,r,h,32),schoolMaterial(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m;}
function rod(p,c,a,b,r){const d=b.clone().sub(a),m=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),12),schoolMaterial(c));m.position.copy(a).lerp(b,.5);m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());m.castShadow=true;p.add(m);return m;}
export function gardenWalkway(parent,points,width=3.1){
 const curve=new T.CatmullRomCurve3(points.map(([x,z])=>V(x,.035,z))),count=96,pos=[],uv=[],indices=[],bricks=[];
 for(let i=0;i<=count;i++){const t=i/count,p=curve.getPoint(t),d=curve.getTangent(t),side=V(-d.z,0,d.x).normalize();for(const k of[-1,1]){const q=p.clone().addScaledVector(side,k*width/2);pos.push(q.x,q.y,q.z);uv.push((k+1)/2,t*12);}if(i%2===0)for(const k of[-1,1]){const q=p.clone().addScaledVector(side,k*(width/2+.14));bricks.push({q,yaw:Math.atan2(d.x,d.z)});}if(i<count){const j=i*2;indices.push(j,j+1,j+2,j+1,j+3,j+2);}}
 const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geometry.setIndex(indices);geometry.computeVertexNormals();
 const mesh=new T.Mesh(geometry,schoolMaterial(0xf0d6a4));mesh.name='Continuous curved sandstone path';mesh.userData.sceneryOnly=true;mesh.userData.pathWidth=width;parent.add(mesh);finishGround(mesh,'paving',3.1,4,{keepColor:true});
 const edge=new T.InstancedMesh(schoolBox(.36,.12,.7),schoolMaterial(0xd69d83),bricks.length),dummy=new T.Object3D();edge.name='Warm inset brick path edging';edge.userData.sceneryOnly=true;bricks.forEach(({q,yaw},i)=>{dummy.position.copy(q).setY(.045);dummy.rotation.set(0,yaw,0);dummy.updateMatrix();edge.setMatrixAt(i,dummy.matrix);});edge.instanceMatrix.needsUpdate=true;edge.receiveShadow=true;parent.add(edge);return mesh;
}
function flowers(parent,positions,id){
 const source=cc0Model(id,1);source.updateMatrixWorld(true);source.traverse(o=>{if(!o.isMesh)return;const batch=new T.InstancedMesh(o.geometry,o.material,positions.length),dummy=new T.Object3D();batch.name='Instanced garden flowers';batch.userData.sceneryOnly=true;positions.forEach(([x,y,z,s,a],i)=>{dummy.position.set(x,y,z);dummy.scale.setScalar(s);dummy.rotation.set(0,a,0);dummy.updateMatrix();batch.setMatrixAt(i,dummy.matrix.clone().multiply(o.matrixWorld));});if(id==='grass-leafslarge'){batch.material=o.material.clone();batch.material.vertexColors=false;batch.material.color.set(0x81a94d);batch.material.roughness=1;}batch.instanceMatrix.needsUpdate=true;batch.receiveShadow=true;parent.add(batch);});
}
export function decorateGarden(root){
 const g=new T.Group();g.name='OpenArt-inspired connected conservatory garden';root.add(g);const landmarks=[],motions=[],noWalk=[];
 gardenWalkway(g,[[0,13],[-3,6],[3,0],[5,-8],[3,-16],[0,-24.5]]);
 gardenWalkway(g,[[-19,9],[-10,6],[-4,5],[3,0],[12,-1],[19,-3]],2.2);
 gardenWalkway(g,[[-18,-24],[-10,-25],[0,-24.5],[10,-25],[18,-24]],2.2);
 // Fountain ring and layered basin share the same continuous lawn and path.
 const fountain=new T.Group();fountain.name='Layered garden fountain';fountain.position.set(0,0,-8);g.add(fountain);landmarks.push(fountain);noWalk.push([-2.35,2.35,-10.35,-5.65]);
 cylinder(fountain,0xd8c7a7,2.2,.18,0,.1,0);cylinder(fountain,0xf2e1c3,2,.4,0,.32,0);cylinder(fountain,0x7ebfc7,1.78,.035,0,.54,0);
 const rim=new T.Mesh(new T.TorusGeometry(1.91,.14,12,48),schoolMaterial(0xffeccd));rim.rotation.x=Math.PI/2;rim.position.y=.57;fountain.add(rim);
 cylinder(fountain,0xe6d4b4,.3,.85,0,.8,0);cylinder(fountain,0xf5e5c6,.9,.16,0,1.22,0);cylinder(fountain,0x90d5db,.73,.025,0,1.315,0);
 const droplets=new T.Group();droplets.name='Animated fountain droplets';fountain.add(droplets);for(let i=0;i<16;i++){const a=i*Math.PI/8,m=new T.Mesh(new T.SphereGeometry(.045,8,6),schoolMaterial(0xc5eff0,{roughness:.2}));m.position.set(Math.cos(a)*.7,.7+Math.sin(i*2)*.12,Math.sin(a)*.7);droplets.add(m);}motions.push({kind:'garden-fountain',g:droplets});
 // Glass conservatory: framed roof, individual panes, open front entrance.
 const house=new T.Group();house.name='Mint glass conservatory with open entrance';house.position.set(0,0,-27);g.add(house);landmarks.push(house);
 const pane=new T.MeshStandardMaterial({color:0xc4eee6,transparent:true,opacity:.2,roughness:.25,depthWrite:false,side:T.DoubleSide});
 for(const side of[-1,1]){for(const z of[-2,0,2]){box(house,0xe8ddbe,side*8,2,z,.18,4,.18);}box(house,0xd7c9a8,side*8,.35,0,.3,.7,4.3);const glass=new T.Mesh(new T.PlaneGeometry(4,3.2),pane);glass.rotation.y=Math.PI/2;glass.position.set(side*8,2.1,0);house.add(glass);}
 for(const z of[-2,2]){box(house,0xf4e8c8,0,3.9,z,16.2,.22,.2);for(const x of[-8,-5,-2,2,5,8]){if(z===2&&Math.abs(x)===2)box(house,0xdbe5bf,x,2,z,.2,4,.24);else box(house,0xe6d9b9,x,2,z,.16,4,.2);}for(const side of[-1,1]){rod(house,0xe8ddbe,V(side*8,3.9,z),V(0,6.1,z),.11);} }
 rod(house,0xf2e7c8,V(0,6.1,-2.2),V(0,6.1,2.2),.12);
 for(let x=-7;x<=7;x+=2){const y=6.1-Math.abs(x)*.275;rod(house,0xd6dbb8,V(x,y,-2),V(x,y,2),.065);}
 for(const side of[-1,1]){const roof=new T.Mesh(new T.PlaneGeometry(8.3,4),pane);roof.rotation.set(-Math.PI/2,side*.268,0);roof.position.set(side*4,5,0);house.add(roof);}
 for(const x of[-6,-3,3,6]){box(house,0xb4c99f,x,.8,0,2.3,.12,1.1);for(const dx of[-.8,.8])box(house,0xc8b18a,x+dx,.4,0,.1,.8,.7);const plant=cc0Model('pottedplant',.85);plant.position.set(x,.87,0);house.add(plant);}
 noWalk.push([-8.25,-7.75,-29,-25],[7.75,8.25,-29,-25]);
 // Raised planting ribbons live at the perimeter, outside randomized learning slots.
 const yellow=[],purple=[];for(const side of[-1,1])for(const z of[-19,-10,0]){const x=side*19.5;box(g,0xd1ab84,x,.25,z,2.4,.5,5.2);box(g,0x8e7159,x,.51,z,2.1,.06,4.9);for(let i=0;i<18;i++){const point=[x+((i*37%17)/17-.5)*1.6,.55,z+((i*23%31)/31-.5)*4.2,.36+(i%3)*.055,i*1.7];(i%2?purple:yellow).push(point);}noWalk.push([x-1.25,x+1.25,z-2.65,z+2.65]);}
 // Light, low path-side planting connects the whole composition.
 const path=g.children.find(o=>o.name==='Continuous curved sandstone path'),vertices=path.geometry.attributes.position;
 for(let i=0;i<vertices.count;i+=4){const x=vertices.getX(i),z=vertices.getZ(i),clear=[-15,-7.5,0,7.5,15].every(a=>[-22,-14,-6,3].every(b=>Math.hypot(x-a,z-b)>2.8));if(clear)for(const side of[-1,1]){const p=[x+side*.3,.08,z,.28+(i%3)*.03,i];(i%2?purple:yellow).push(p);}}
 flowers(g,yellow,'flower-yellowa');flowers(g,purple,'flower-purplea');
 const tufts=[];let seed=1539;const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
 const paths=g.children.filter(o=>o.name==='Continuous curved sandstone path');for(let i=0;i<1250;i++){const x=rand()*40-20,z=rand()*40-28;let away=true;for(const path of paths){const a=path.geometry.attributes.position;for(let k=0;k<a.count;k+=2)if(Math.hypot(x-(a.getX(k)+a.getX(k+1))/2,z-(a.getZ(k)+a.getZ(k+1))/2)<path.userData.pathWidth/2+.45){away=false;break;}if(!away)break;}if(away&&Math.hypot(x,z+8)>2.7&&!(Math.abs(x)<8.6&&z< -24))tufts.push([x,.012,z,.12+rand()*.09,rand()*6.28]);}
 flowers(g,tufts,'grass-leafslarge');
 const pickets=[];for(let z=-29;z<=13;z+=.8)for(const side of[-1,1])pickets.push([side*21.8,z,Math.PI/2]);for(let x=-21.6;x<=21.6;x+=.8)pickets.push([x,-29.8,0]);
 const fence=new T.InstancedMesh(schoolBox(.4,1.65,.12),schoolMaterial(0xa6c6a5),pickets.length),fd=new T.Object3D();fence.name='Layered mint picket garden boundary';fence.userData.sceneryOnly=true;pickets.forEach(([x,z,yaw],i)=>{fd.position.set(x,.85,z);fd.rotation.set(0,yaw,0);fd.updateMatrix();fence.setMatrixAt(i,fd.matrix);});fence.instanceMatrix.needsUpdate=true;fence.castShadow=true;g.add(fence);
 for(const side of[-1,1]){box(g,0xd9d9b5,side*21.8,.45,-8,.16,.12,44);box(g,0xd9d9b5,side*21.8,1.25,-8,.16,.12,44);}for(const y of[.45,1.25])box(g,0xd9d9b5,0,y,-29.8,44,.12,.16);
 
 const k=parkKit(g);for(const side of[-1,1]){const b=k.bench(side*17.5,9,side*Math.PI/2);landmarks.push(b);k.lamp(side*19,12);}
 // A welcoming low trellis provides depth without putting a wall across the view.
 for(const x of[-3.5,3.5]){box(g,0xe8d6ad,x,1.8,13,.2,3.6,.2);box(g,0xc5d8a3,x,3.65,13,.42,.15,.42);}box(g,0xe8d6ad,0,3.6,13,7.4,.2,.2);
 for(const [i,x]of [-12,12].entries()){const e=makeClassmate(g,false,{cube:(c,x,y,z,w,h,d,p)=>box(p,c,x,y,z,w,h,d),orb:(c,x,y,z,a,b,d,p)=>{const m=new T.Mesh(new T.SphereGeometry(1,16,12),schoolMaterial(c));m.position.set(x,y,z);m.scale.set(a,b,d);m.castShadow=true;p.add(m);return m;}},{coat:i?0xe6b079:0x8fc9b7,name:'Garden learner '+(i+1),hat:i?0xe7c68b:null});e.node.position.set(x,0,9);e.node.rotation.y=i?-.4:.4;e.node.userData.gameplayRole='learner';e.node.scale.setScalar(.9);landmarks.push(e.node);motions.push({kind:'garden-learner',arms:e.arms});}
 return {landmarks,motions,noWalk};
}
export function tickGardenMotion(m,t,reduced){if(m.kind==='garden-learner'){m.arms.forEach((a,i)=>{a.rotation.x=i?-.65:0;a.rotation.z=(i?1:-1)*(.12+(reduced?0:Math.sin(t*1.2)*.04));});return true;}if(m.kind!=='garden-fountain')return false;m.g.children.forEach((o,i)=>{o.position.y=.8+(reduced?0:Math.sin(t*2.4+i*.8)*.16);});return true;}
