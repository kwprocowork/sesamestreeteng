import {SchoolTHREE as THREE,schoolBox as B,schoolMaterial as M} from './core.js?v=79r';
import {parkKit} from './park-kit.js?v=79r';
import {createSchoolPlaymat} from './playmat.js?v=79r';
import {WantWorld,WANT_ITEMS} from '../wants.js?v=79r';
import {homeModel} from '../home-models.js?v=79r';
const COLORS={ball:[0x83bfc7,0xe7c27e],letters:[0x95bf83,0xf2cf88],phonics:[0x82b5ad,0xdac792],body:[0xc3a5d1,0xefbdce],comparison:[0xdca9c0,0xe4c087],wants:[0xe9b68e,0x9bbdb3],cat:[0xb7a6cb,0xe9cd9d]};
let nativeKitchen;
function tileTexture(w,d){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#cfcac2';x.fillRect(0,0,256,256);for(let j=0;j<4;j++)for(let i=0;i<4;i++){x.fillStyle=['#d4cfc7','#c9c3ba','#d8d3cc'][(i+j*3)%3];x.fillRect(i*64+1,j*64+1,62,62);}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(w/3,d/3);return t;}
export function dressCampusStation(g,id,i,kit){const [accent,warm]=COLORS[id]||COLORS.letters,k=parkKit(g),floor=new THREE.Mesh(new THREE.PlaneGeometry(10.5,9),M(0xffffff,{map:tileTexture(10.5,9),roughness:.9}));floor.rotation.x=-Math.PI/2;floor.position.y=.012;floor.receiveShadow=true;floor.name='Schoolbus studio paving';g.add(floor);
 // Open pergola copied from the existing Schoolbus living-facility post/beam/slat kit.
 const pergola=new THREE.Group();pergola.name='Open Schoolbus learning pavilion';g.add(pergola);for(const x of[-4.9,4.9])for(const z of[-3.9,3.8])k.box(.18,4.7,.18,x,2.35,z,0xc8ae89,pergola);for(const z of[-4,3.9])k.box(10.4,.23,.16,0,4.65,z,accent,pergola);for(let n=-5;n<=5;n++)k.box(.12,.12,8.2,n*.94,4.8,0,0xb8d2bf,pergola);
 // Low planting borders leave both entrances and all camera sightlines open.
 for(const x of[-4.4,4.4])for(const z of[-3.3,2.5]){k.planter(x,z,.85);for(let n=0;n<3;n++){const a=n*2.1,flower=k.orb(.11,x+Math.cos(a)*.18,1.25,z+Math.sin(a)*.18,[0xf5bd83,0xe6a8bd,0xf6dc8d][n]);flower.name='Campus flowers';}}
 if(id==='letters'){for(const x of[-3.5,3.5]){const bed=new THREE.Group();bed.position.set(x,0,-1);g.add(bed);const planting=parkKit(bed);planting.box(1.2,.35,3.5,0,.16,0,0xcab18c);for(let n=0;n<4;n++){planting.planter(0,n*.7-1.1,.55);kit.labelBoard(String.fromCharCode(65+(i*4+n)%26),x,1.7,n*.7-2.1,.55,g);}}}
 else if(id==='body'){for(const x of[-3.6,3.6]){const drum=homeModel('toy-drum',kit);drum.position.set(x,.02,-2.6);drum.scale.setScalar(1.9);g.add(drum);}for(let n=0;n<8;n++)k.box(.42,.025,.35,-2.5+n*.72,.035,2.1,n%2?accent:warm);}
 else if(id==='comparison'){for(const x of[-3.8,3.8]){k.box(.15,3.3,.15,x,1.65,-3,0xb89571);k.box(.58,3,.09,x,1.85,-3,accent);}k.box(8,.28,.2,0,3.55,-3,0xd4b37e);}
 else if(id==='wants'&&i===0){const fridge=campusFridge(kit);fridge.position.set(-2.5,0,-2.2);g.add(fridge);g.campusFoodDoor=fridge.door;g.campusFridge=fridge;}
 else if(id==='wants'){if(!nativeKitchen)nativeKitchen=createSchoolPlaymat(new THREE.Group()).referenceItems.kitchen;const kitchen=nativeKitchen.clone(true);kitchen.position.set(-2.5,0,-2.2);kitchen.scale.multiplyScalar(1.35);g.add(kitchen);for(let n=0;n<5;n++)k.box(1,.08,2.3,-2.5+(n-2)*.9,3.7,-2,n%2?0xfff2d5:accent);}
 else if(id==='phonics'){const perch=k.box(3.8,.1,.7,0,.65,-3.4,0xc3ab82);perch.name='Animal garden perch';for(const x of[-2.5,2.5])k.planter(x,-2.8,1.3);}
 else if(id==='cat'){const cushion=homeModel('puff-ottoman',kit);cushion.position.set(-3.6,0,1.6);g.add(cushion);k.lamp(4.8,-4);}
 else{const books=homeModel('moon-bookcase',kit);books.position.set(-3.6,0,-2.9);books.scale.setScalar(.8);g.add(books);}
 return {floor,pergola};}
export function connectCampus(campus,walk,pathfinder){const root=new THREE.Group();root.name='Walkable Schoolbus campus paths';campus.root.add(root);const used=new Set(),mat=M(0xe6d7bd,{roughness:.88});for(const s of campus.stations){const route=pathfinder(new THREE.Vector3(0,0,-10),s.point,walk)||[];for(const p of route){const x=Math.round(p.x/2)*2,z=Math.round(p.z/2)*2,key=x+','+z;if(used.has(key)||!walk(x,z))continue;used.add(key);const tile=new THREE.Mesh(B(1.97,.07,1.97),mat);tile.position.set(x,-.13,z);tile.receiveShadow=true;root.add(tile);}}return root;}

// Hollow shelves and hinged leaf use the existing Sesame home/Little Playhouse dimensions.
function campusFridge(kit){const g=new THREE.Group(),k=parkKit(g);k.box(2.4,3.6,.12,0,1.8,-.6,0x91b7b9);for(const x of[-1.2,1.2])k.box(.12,3.6,1.1,x,1.8,0,0x91b7b9);for(const y of[.08,1.02,1.97,3.6])k.box(2.4,.1,1.1,0,y,0,0xe8f1da);const door=new THREE.Group();door.position.set(-1.25,0,.6);g.add(door);k.box(2.5,3.6,.14,1.25,1.8,0,0xc6dbc9,door);k.box(.08,.8,.1,2.1,1.8,.14,0xe7d194,door);g.door=door;WANT_ITEMS.forEach((word,i)=>{const food=WantWorld.prototype.makeFood.call({kit},word);food.position.set(i%2?.5:-.5,.2+Math.floor(i/2)*1.02,0);food.scale.setScalar(.42);g.add(food);});return g;}
