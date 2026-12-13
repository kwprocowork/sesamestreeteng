import {fridgeDetails} from './play-object-details.js?v=152';
import {SchoolTHREE as THREE,schoolBox as B,schoolMaterial as M} from './core.js?v=104';
import {parkKit} from './park-kit.js?v=104';
import {createSchoolPlaymat} from './playmat.js?v=123';
import {WantWorld,WANT_ITEMS} from '../wants.js?v=104';
import {homeModel} from '../home-models.js?v=123';
const COLORS={ball:[0x83bfc7,0xe7c27e],letters:[0x95bf83,0xf2cf88],phonics:[0x82b5ad,0xdac792],body:[0xc3a5d1,0xefbdce],comparison:[0xdca9c0,0xe4c087],wants:[0xe9b68e,0x9bbdb3],cat:[0xb7a6cb,0xe9cd9d]};
let nativeKitchen;
export function dressCampusStation(g,id,i,kit){const [accent,warm]=COLORS[id]||COLORS.letters,k=parkKit(g),floor=null,pergola=null;
 if(id==='mac-e5ffd6e65424dd64')return {floor,pergola};
 if(id==='letters'){for(const x of[-3.5,3.5]){const bed=new THREE.Group();bed.position.set(x,0,-1);g.add(bed);const planting=parkKit(bed);planting.box(1.2,.35,3.5,0,.16,0,0xcab18c);for(let n=0;n<4;n++){planting.planter(0,n*.7-1.1,.55);kit.labelBoard(String.fromCharCode(65+(i*4+n)%26),x,1.7,n*.7-2.1,.55,g);}}}
 else if(id==='body'){for(const x of[-3.6,3.6]){const drum=homeModel('toy-drum',kit);drum.position.set(x,.02,-2.6);drum.scale.setScalar(1.9);g.add(drum);}for(let n=0;n<8;n++)k.box(.42,.025,.35,-2.5+n*.72,.035,2.1,n%2?accent:warm);}
 else if(id==='comparison'){for(const x of[-3.8,3.8]){k.box(.15,3.3,.15,x,1.65,-3,0xb89571);k.box(.58,3,.09,x,1.85,-3,accent);}k.box(8,.28,.2,0,3.55,-3,0xd4b37e);}
 else if(id==='wants'&&i===0){const fridge=campusFridge(kit);fridge.position.set(-2.5,0,-2.2);g.add(fridge);g.campusFoodDoor=fridge.door;g.campusFridge=fridge;}
 else if(id==='wants'&&i===2){if(!nativeKitchen)nativeKitchen=createSchoolPlaymat(new THREE.Group()).referenceItems.kitchen;const kitchen=nativeKitchen.clone(true);kitchen.position.set(-2.5,0,-2.2);kitchen.scale.multiplyScalar(1.35);g.add(kitchen);for(let n=0;n<5;n++)k.box(1,.08,2.3,-2.5+(n-2)*.9,3.7,-2,n%2?0xfff2d5:accent);}
 else if(id==='phonics'){const perch=k.box(3.8,.1,.7,0,.65,-3.4,0xc3ab82);perch.name='Animal garden perch';for(const x of[-2.5,2.5])k.planter(x,-2.8,1.3);}
 else if(id==='cat'){const cushion=homeModel('puff-ottoman',kit);cushion.position.set(-3.6,0,1.6);g.add(cushion);k.lamp(4.8,-4);}
 // Supporting furniture belongs to the complete episode plan, never a generic station bookcase.

 return {floor,pergola};}
export function connectCampus(campus,walk,path){const start=new THREE.Vector3(0,0,5);for(const p of campus.venueData?.interactions||[]){if(walk(p.point.x,p.point.z)&&path(start,p.point,walk))continue;const original=p.point.clone();let found=false;for(let r=1;r<=10&&!found;r++)for(let i=0;i<16&&!found;i++){const q=original.clone().add(new THREE.Vector3(Math.sin(i*Math.PI/8)*r,0,Math.cos(i*Math.PI/8)*r));if(walk(q.x,q.z)&&path(start,q,walk)){p.point.copy(q);found=true;}}}return new THREE.Group();}

// Hollow shelves and hinged leaf use the existing Sesame home/Little Playhouse dimensions.
export function campusFridge(kit){const g=new THREE.Group(),k=parkKit(g);k.box(2.4,3.6,.12,0,1.8,-.6,0x91b7b9);for(const x of[-1.2,1.2])k.box(.12,3.6,1.1,x,1.8,0,0x91b7b9);for(const y of[.08,1.02,1.97,3.6])k.box(2.4,.1,1.1,0,y,0,0xe8f1da);const door=new THREE.Group();door.position.set(-1.25,0,.6);g.add(door);k.box(2.5,3.6,.14,1.25,1.8,0,0xc6dbc9,door);k.box(.08,.8,.1,2.1,1.8,.14,0xe7d194,door);g.door=door;fridgeDetails(g,door);WANT_ITEMS.forEach((word,i)=>{const food=WantWorld.prototype.makeFood.call({kit},word);food.position.set(i%2?.5:-.5,.2+Math.floor(i/2)*1.02,0);food.scale.setScalar(.42);g.add(food);});return g;}
