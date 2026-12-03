// Original room designs inspired by the private theatre/classroom/meadow references.
import {SchoolTHREE as T,schoolBox,schoolMaterial} from './core.js?v=104';
import {cc0Model} from './cc0-models.js?v=104';
function box(p,c,x,y,z,w,h,d){const m=new T.Mesh(schoolBox(w,h,d),schoolMaterial(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m;}
function star(p,x,y,z,r=.3){const shape=new T.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5,rr=i%2?r*.44:r;i?shape.lineTo(Math.sin(a)*rr,Math.cos(a)*rr):shape.moveTo(0,r);}shape.closePath();const m=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.07,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:2}),schoolMaterial(0xf4cb69));m.position.set(x,y,z);p.add(m);return m;}
export function decorateMagic(root,kit){const g=new T.Group();g.name='Abby’s moonlit storybook classroom';root.add(g);const landmarks=[],motions=[];
 for(const x of[-16,16]){box(g,0xd9c6a7,x,1.1,-8,1,.25,34);for(const z of[-25,-15,-5,5]){box(g,0xe5d1ae,x,3.4,z,.55,6.8,.55);box(g,0xffdf91,x,6.65,z,.85,.25,.85);}}
 // One deep proscenium, layered curtains and a star-filled sky backdrop.
 box(g,0x606caa,0,3.5,-27.65,27,6.7,.15);for(let i=0;i<30;i++)star(g,-12+(i*37%240)/10,1.3+(i*23%48)/10,-27.48,.09+i%3*.045);
 for(const side of[-1,1]){const curtain=new T.Group();curtain.name='Scalloped velvet curtain';curtain.position.set(side*12.7,0,-25);g.add(curtain);for(let i=0;i<7;i++){const m=box(curtain,i%2?0xc58ebc:0xd5a3ca,side*(i-3)*.38,3.25,Math.sin(i)*.1,.47,6.5,.34);m.rotation.z=side*.025;}box(curtain,0xf0cb7c,0,2.4,.3,2.7,.22,.25);}
 for(let i=0;i<9;i++){box(g,0xc4a0ce,(i-4)*2.7,6.8,-24.9,2.85,.65,.55);star(g,(i-4)*2.7,6.8,-24.55,.23);}
 box(g,0xdbc5a0,0,.42,-7.1,20,.22,1.2);box(g,0xf3dab1,0,.2,-6.2,22,.18,1.0);
 // Continuous aisle and upholstered individual chairs, including the player's seat.
 box(g,0xcfc4dc,0,-.005,6,2.6,.03,19);for(const x of[-1.25,1.25])box(g,0xf0d190,x,.015,6,.055,.035,19);
 for(const [x,z]of[[-6,4],[-3,4],[3,4],[6,4],[-6,8],[-3,8],[3,8],[6,8],[7,11],[0,8]]){for(const dx of[-.52,.52])for(const dz of[-.35,.35])box(g,0xc59b73,x+dx,.35,z+dz,.11,.7,.11);box(g,0xb3a0cb,x,.8,z,1.35,.24,1.25);box(g,0xc8b8dc,x,1.42,z+.55,1.35,1.05,.19);box(g,0xffe1a0,x,1.95,z+.55,1.4,.1,.22);}
 for(const x of[-15,15]){const p=cc0Model('pottedplant',2.3);p.position.set(x,0,-23);g.add(p);landmarks.push(p);}
 for(const [x,z]of[[-12,10],[12,10]]){const shelf=new T.Group();shelf.position.set(x,0,z);g.add(shelf);for(const y of[.3,1.4,2.5])box(shelf,0xe4c39e,0,y,0,4,.16,1);for(const side of[-1,1])box(shelf,0xe4c39e,side*2,1.3,0,.18,2.7,1);const books=cc0Model('books',.7);books.position.set(0,1.5,0);shelf.add(books);}
 landmarks.push(g.getObjectByName('Scalloped velvet curtain'));return {landmarks,motions};}
export function decorateStationery(root,kit){const g=new T.Group();g.name='Woodland art and stationery atelier';root.add(g);const features=[];
 for(const x of[-15.7,15.7]){box(g,0xf4e5c9,x,.5,-3,.2,1,33);box(g,0xc5a17d,x,1,-3,.3,.12,33);}
 for(const x of[-10,0,10]){box(g,0xffe9bf,x,1.45,-19.25,5.5,.18,.8);const pot=cc0Model('plantsmall2',.8);pot.position.set(x,1.55,-19.1);g.add(pot);}
 for(const side of[-1,1]){const shelf=new T.Group();shelf.position.set(side*12,0,-13);g.add(shelf);box(shelf,0xc59d76,0,1.25,0,5,2.5,1.8);for(const y of[.65,1.55,2.45])box(shelf,0xf4dfb8,0,y,1,5.2,.12,.3);for(let i=0;i<3;i++){const books=cc0Model('books',.55);books.position.set(-1.7+i*1.7,i%2?.75:1.7,1.05);shelf.add(books);}features.push(shelf);}
 box(g,0x5b8a80,0,3.5,-19.2,7,2.8,.18);box(g,0xeacb9a,0,2.05,-19,7.4,.15,.5);kit.labelBoard?.('MAKE · SHARE · CREATE',0,3.7,-18.98,5.8,g);
 for(const x of[-10,10]){const plant=cc0Model('pottedplant',2.0);plant.position.set(x,0,9);g.add(plant);features.push(plant);}
 for(let i=0;i<8;i++){const x=-12+i*3.4;box(g,[0xe5adbd,0xa8c6cf,0xf2cf8d][i%3],x,5.8,-19.1,.9,.7,.07);star(g,x,5.82,-19,.15);}
 return {features};}
