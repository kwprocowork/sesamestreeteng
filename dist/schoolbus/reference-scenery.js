import {cc0Model,cc0Motion} from './cc0-models.js?v=102';
// Original procedural scenery inspired by privately reviewed reference motifs.
// No reference photographs, stock textures, watermarks or OCR are published.
import {SchoolTHREE as T,schoolMaterial as M,schoolBox} from './core.js?v=102';
import {parkKit} from './park-kit.js?v=102';
import {createSchoolPlaymat} from './playmat.js?v=102';
import {buildTownFacade} from '../town-architecture.js?v=102';
export const REFERENCE_THEMES={ball:{name:'Starlight Adventure Playground',refs:[1,2,12],sky:0xc9dce5},cat:{name:'Cosy Country Cottage',refs:[12,13]},wants:{name:'Sunny Family Playhouse',refs:[14,12]},letters:{name:'Secret Apple Orchard',refs:[16]},phonics:{name:'Woodland River Camp',refs:[6,15]},body:{name:'Rainbow Music Festival',refs:[9,10]},comparison:{name:'Cloud and Starlight Puppet Theatre',refs:[4]},'mac-c9e229cf29d0c0d0':{name:'Riverside Delivery Farm',refs:[11,13]},'mac-02e90911c657d5ac':{name:'Forest Art Classroom',refs:[5,6]},'mac-e5ffd6e65424dd64':{name:'Hilltop Transport Discovery Fair',refs:[3,7,8]},'mac-4b9930fabacb03a0':{name:'Storybook Family Museum',refs:[9,10]}};
let native;
function starGeometry(){const s=new T.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,r=i%2?.42:1;const x=Math.cos(a)*r,y=Math.sin(a)*r;i?s.lineTo(x,y):s.moveTo(x,y);}s.closePath();return new T.ExtrudeGeometry(s,{depth:.12,bevelEnabled:true,bevelSize:.035,bevelThickness:.035,bevelSegments:2,steps:1});}
const stars=starGeometry();
export function addReferenceScenery(root,id,kit,plan){const theme=REFERENCE_THEMES[id]||REFERENCE_THEMES.letters,k=parkKit(root),landmarks=[],motions=[],interactions=[],noWalk=[];
 const group=(name,x,z)=>{const g=new T.Group();g.name=name;g.position.set(x,0,z);g.userData.referenceLandmark=true;root.add(g);landmarks.push(g);return g;};
 const poi=(g,line,x,z,effect)=>{const p={g,name:g.name,line,point:new T.Vector3(x,0,z),home:g.position.clone(),effect};interactions.push(p);return p;};
 const original=(key,parent,x,y,z,scale=1)=>{native??=createSchoolPlaymat(new T.Group()).referenceItems;const g=native[key].clone(true);g.position.set(x,y,z);g.scale.multiplyScalar(scale);g.visible=true;parent.add(g);return g;};
 const sparkle=(g,x,y,z,s=.3,c=0xffd574)=>{const m=new T.Mesh(stars,M(c,{emissive:c,emissiveIntensity:.12,roughness:.65}));m.position.set(x,y,z);m.scale.setScalar(s);g.add(m);m.castShadow=true;return m;};
 const roof=(g,x,y,z,w,d,color)=>{const q=parkKit(g);for(const side of[-1,1]){const m=q.box(w*.54,.18,d,x+side*w*.24,y,z,color);m.rotation.z=-side*.08;}q.box(.16,.18,d+.15,x,y+w*.08,z,0xffe9c9);};
 const flowers=(g,x,z,n=8)=>{const q=parkKit(g);for(let i=0;i<n;i++){const a=i*2.399,r=.4+Math.sqrt(i)*.3,xx=x+Math.cos(a)*r,zz=z+Math.sin(a)*r;q.box(.035,.4,.035,xx,.3,zz,0x7f9b62);for(let j=0;j<5;j++)q.orb(.1,xx+Math.cos(j*1.257)*.12,.55,zz+Math.sin(j*1.257)*.12,[0xe6a9c7,0xf3d083,0xb9b2de][i%3]);q.orb(.065,xx,.59,zz,0xffedb5);}};
 const orchard=(x,z,color=0x9ac889)=>{const g=group('Fruit tree and flower border',x,z);parkKit(g).tree(0,0,1.1);const fruit=[];for(let i=0;i<7;i++){const a=i*2.399,m=parkKit(g).orb(.18,Math.cos(a)*1.15,3.4+(i%3)*.38,Math.sin(a)*1.1,0xe99a7b);fruit.push({m,y:m.position.y});}flowers(g,0,0,7);poi(g,'The flowers need sunshine and water. Watch them sway.',x-Math.sign(x)*2.8,z,u=>{for(const {m,y}of fruit)m.position.y=y-Math.sin(u*Math.PI)*.7;});return g;};
 const cloud=(g,x,y,z,s=1)=>{const q=parkKit(g);for(let i=0;i<3;i++){const m=q.orb(.45*s,x+(i-1)*.5*s,y+(i%2)*.22*s,z,0xf8f4e8);m.scale.set(1.25,.68,.45);}return g;};
 const cottage=(sunny=false)=>{const g=group(sunny?'Sunny nursery cottage details':'Country cottage roof and window boxes',0,plan.centre-plan.size[1]/2);const q=parkKit(g),width=plan.size[0];g.scale.x=.82;roof(g,0,6.1,0,width,2,sunny?0x95c4c2:0xb7adca);q.box(1.6,3,1.6,width*.32,6.4,-.6,0xe6ccb1);for(let i=0;i<6;i++)q.box(1.7,.09,1.7,width*.32,5.2+i*.4,-.6,0xf2e3cc);for(const x of[-width*.33,-width*.11,width*.11,width*.33]){q.box(5,.35,.9,x,1.45,.55,0xd9b794);flowers(g,x,.6,5);for(const side of[-1,1]){const cloth=new T.PlaneGeometry(.8,2.6,8,8),a=cloth.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,Math.sin(a.getX(i)*18)*.09);cloth.computeVertexNormals();const m=new T.Mesh(cloth,M(sunny?0xe8c69b:0xcdbbd4,{side:T.DoubleSide,roughness:1}));m.position.set(x+side*2,3,.3);g.add(m);}}poi(g,'This is a cosy place to sit and rest.',0,plan.centre-plan.size[1]/2+4);};
 const stream=(z=-35)=>{const g=group('Riverbank and stepping stones',0,z),q=parkKit(g);const shape=new T.Shape();shape.moveTo(-19,-1.4);shape.bezierCurveTo(-8,-3,7,1.5,19,-1);shape.lineTo(19,1.4);shape.bezierCurveTo(6,4,-8,0,-19,1.3);shape.closePath();const water=new T.Mesh(new T.ShapeGeometry(shape,40),M(0x97d8df,{roughness:.22,metalness:.05}));water.rotation.x=-Math.PI/2;water.position.y=.015;g.add(water);motions.push({g:water,kind:'water'});for(let i=0;i<12;i++){const m=q.orb(.32,-18+i*3.2,.16,i%2?-1.8:2.5,0xc8c6b4);m.scale.set(1.7,.5,1);}for(const x of[-20,20])flowers(g,x,0,9);poi(g,'The pond is a home for little animals. Look at the water.',0,z+4);noWalk.push([-19,19,z-2.5,z+2.5]);};
 const city=(g,z,heights=[8,10,7,12,8])=>{const q=parkKit(g);heights.forEach((h,i)=>{const x=(i-2)*7;q.box(5,h,3,x,h/2,z,[0xbccfda,0xe4c298,0xc7b4d5,0xc1d5bf,0xe5b9b5][i]);q.box(5.3,.25,3.3,x,h,z,0xffedcd);for(let y=1.2;y<h-.5;y+=1.7)for(const dx of[-1.3,1.3])q.box(.95,1.1,.06,x+dx,y,z+1.55,0xeaf4e7);});};
 if(id==='ball'){
  const back=group('Starlight climbing village',0,-31);original('treehouse',back,-12,0,0,4.5);original('canopy',back,12,0,0,3.8);original('tower',back,-19,0,4,3);for(let i=0;i<11;i++)sparkle(back,-19+i*3.8,6+(i%3)*.55,-2,.3);const moon=new T.Mesh(new T.TorusGeometry(1.4,.38,14,36,Math.PI*1.45),M(0xffdf91,{emissive:0xffd588,emissiveIntensity:.3}));moon.position.set(0,7.3,-2);moon.rotation.z=.6;back.add(moon);cloud(back,-5,7,-1,1.4);cloud(back,5,8,-1,1.5);
  const seesaw=group('Little balancing seesaw',-18,-12),q=parkKit(seesaw);q.box(1,.8,1,0,.4,0,0xa4bab8);const board=q.box(6,.2,.7,0,.9,0,0xf0c78d);for(const x of[-2.5,2.5])parkKit(board).box(.12,.65,.12,x,.35,0,0xa8cbd3);poi(seesaw,'These toys are ready for play. Let us put them away afterwards.',-14,-12,u=>board.rotation.z=Math.sin(u*Math.PI*4)*.16);const slide=group('Spiral slide garden',18,-19);original('treehouse',slide,0,0,0,3.7);flowers(slide,0,0,10);poi(slide,'These toys are ready for play. Let us put them away afterwards.',14,-16);
 }else if(id==='cat'||id==='wants'){cottage(id==='wants');const g=group(id==='cat'?'Cottage front porch':'Nursery cloud mobile',0,id==='cat'?6:1),q=parkKit(g);if(id==='cat'){for(const x of[-16,16]){q.box(.22,3.4,.22,x,1.7,0,0xd5b999);q.box(5,.25,2,x,3.5,0,0xc7d4c1);flowers(g,x,0,10);}poi(g,'Make yourself at home! Explore the things around you. When you are ready, walk to your story friend.',0,5);}else{cloud(g,13,4.2,0,1);for(let i=0;i<4;i++){q.box(.025,1,.025,12+i*.65,3.6,0,0xd8c6b1);sparkle(g,12+i*.65,3.05,0,.2,[0xf1d083,0xc7bcdb,0xa7d2ca][i%3]);}poi(g,'Families can look different. We help and care for each other.',10,1);}}
 else if(id==='letters'){for(const [x,z]of[[-19,-8],[19,-8],[-19,-23],[19,-23],[-11,-35],[11,-35]])orchard(x,z);const arch=group('Flower arch and orchard gate',0,7),q=parkKit(arch);for(const x of[-6,6]){q.box(.2,4.4,.2,x,2.2,0,0xd5ba94);flowers(arch,x,0,8);}const hoop=new T.Mesh(new T.TorusGeometry(6,.18,10,48,Math.PI),M(0x9abd89));hoop.position.y=4.3;arch.add(hoop);for(let i=0;i<12;i++)q.orb(.2,Math.cos(i*Math.PI/11)*6,4.3+Math.sin(i*Math.PI/11)*6,0,[0xe5afc7,0xf3d290,0xc3b2dc][i%3]);poi(arch,'The flowers need sunshine and water. Watch them sway.',0,4);}
 else if(id==='phonics'){stream();const nest=group('Woodland observation treehouse',-19,-24);original('treehouse',nest,0,0,0,2.2);flowers(nest,0,0,9);poi(nest,'Trees give us shade. Listen to the birds.',-15,-22);for(const x of[-21,21])for(const z of[-9,-29]){const b=group('Woodland fern border',x,z);flowers(b,0,0,12);parkKit(b).orb(1.2,0,.6,0,0xa4be8a).scale.set(1.5,.5,1);}}
 else if(id==='comparison'){
  const g=group('Velvet curtains and starry stage',0,-34),q=parkKit(g);q.box(39,7,.16,0,3.4,0,0x39395f);q.box(40,.35,.5,0,7.2,.2,0xd4b47c);for(const side of[-1,1])for(let i=0;i<8;i++){const curtain=q.orb(.7,side*(15+i*.5),3.4,.65,0xb9647a);curtain.scale.set(.8,5,.5);}for(let i=0;i<17;i++){const valance=q.orb(.8,-18+i*2.25,6.6,.9,0xc36c7b);valance.scale.set(1.65,.8,.55);q.orb(.12,-18+i*2.25,6.1,1.25,0xffe0a1);}for(let i=0;i<16;i++)sparkle(g,-14+(i%8)*4,2.2+Math.floor(i/8)*2.3,.2,.14);for(const x of[-8,0,8]){q.box(.025,2,.025,x,5.7,.5,0xcfc8bb);cloud(g,x,4.4,.6,1.2);}poi(g,'This is the stage. The performers are getting ready.',0,-29);for(const x of[-15,15]){const beam=new T.Mesh(new T.ConeGeometry(2.1,7,24,1,true),M(0xfff1cb,{transparent:true,opacity:.045,side:T.DoubleSide,depthWrite:false}));beam.position.set(x,3.6,-1);g.add(beam);} }
 else if(id==='body'){const g=group('Rainbow music pavilion',0,-34),q=parkKit(g);for(const x of[-17,17])q.box(.25,6,.25,x,3,0,0x99bfc6);for(let i=0;i<13;i++){const m=q.box(2.7,.2,7,-16+i*2.7,6.2,0,[0xd9b4cf,0xa9d5cc,0xefcf91,0xaac8df][i%4]);m.rotation.z=Math.sin(i*.5)*.04;}for(let i=0;i<18;i++){const flag=q.box(.65,.75,.1,-16+i*1.9,5.3,3.4,[0xe7b9be,0xd9ce94,0xa8c6d7][i%3]);flag.rotation.z=(i%2?.15:-.15);}for(const x of[-12,12]){cloud(g,x,7.5,0,1.5);sparkle(g,x,6.8,1,.4);}poi(g,'Music makes us move. Listen and dance along.',0,-29);}
 else if(id==='mac-c9e229cf29d0c0d0'){stream(-38);for(const x of[-21,21])for(const z of[-12,-29])orchard(x,z);const g=group('Farm gazebo and delivery baskets',0,-39),q=parkKit(g);for(const x of[-5,5])for(const z of[-2,2])q.box(.18,3.8,.18,x,1.9,z,0xc7aa83);roof(g,0,4,0,11,5,0xcab196);for(const x of[-3,3]){q.box(1.4,.8,1.2,x,.4,0,0xcba775);for(let i=0;i<5;i++)q.orb(.17,x+(i%2)*.3,.95,i*.14-.3,0xe8ad77);}poi(g,'Vegetables grow in these beds. The farmer takes care of them.',0,-34);}
 else if(id==='mac-02e90911c657d5ac'){
  const g=group('Great oak outdoor classroom',0,-32),q=parkKit(g);for(const x of[-19,19]){q.tree(x,0,1.7);q.box(.25,5,.25,x,2.5,1,0xc0a37c);}q.box(38,.2,6,0,5.2,0,0xa5c7ac);for(let i=0;i<13;i++)q.box(.6,.08,6,-18+i*3,5.36,0,0xd9c49b);q.box(11,3.5,.25,0,2.6,.8,0xc6ab83);q.box(10.5,3,.1,0,2.6,1,0x587969);for(let i=0;i<7;i++)q.orb(.16,-3+i,2.5+Math.sin(i)*.5,1.1,[0xe9dbaa,0xcbded0,0xe2bdce][i%3]);for(const x of[-15,-8,8,15]){q.bench(x,5);flowers(g,x,7,7);}poi(g,'We use colours to make a picture. Look at the bright paint.',0,-27);}
 else if(id==='mac-4b9930fabacb03a0'){
  const g=group('Storybook museum and colourful town',0,-35);city(g,0);const q=parkKit(g);for(const x of[-12,0,12]){q.box(7,4,.2,x,2,2,0xe8d6b7);q.box(6.4,3.4,.1,x,2,2.15,[0xc4d9d3,0xe5bdc7,0xbdcde0][x===0?1:x<0?0:2]);for(const side of[-1,1])q.box(.35,4.5,.5,x+side*3.8,2.25,2,0xffe8c3);}poi(g,'Families can look different. We help and care for each other.',0,-29);}
 else if(id==='mac-e5ffd6e65424dd64'){
  const g=group('Hilltop school bus campus',30,0);buildTownFacade({id:'school-bus-campus',name:'School bus campus',x:0,z:0,width:10,depth:4,color:0xe6c890,style:'rowhouse'},g,kit.cube);for(const x of[-8,8]){parkKit(g).tree(x,-1,1.1);flowers(g,x,1,8);}poi(g,'People travel in different ways. Watch the wheels turn.',30,5);
 }
 // Finished CC0 meshes complement the inspected Schoolbus architecture.
 const model=(asset,x,z,height=1,parent=root,y=0)=>{const g=cc0Model(asset,height),spacing=id==='mac-e5ffd6e65424dd64'?1:.82;g.position.set(x*spacing,y,z*spacing);parent.add(g);if(/flower-|plant|grass-/.test(asset))motions.push({kind:'foliage',g,base:g.rotation.z,phase:x+z});return g;};
 if(['cat','wants'].includes(id)){
  const g=group('Fitted kitchen and family entry details',0,0);
  for(const [asset,x]of[['kitchenstove',11],['kitchensink',14],['kitchencabinetupper',17]])model(asset,x,-33,asset==='kitchencabinetupper'?1.2:2.1,g,asset==='kitchencabinetupper'?2.9:0);
  model('pottedplant',-21,4,2.2,g);model('coatrackstanding',21,4,2.6,g);model('plantsmall2',-20,-10,1.1,g,1.25);
 }else if(id==='letters'){
  const g=group('Flowering orchard borders',0,0);for(const side of[-1,1])for(let n=0;n<9;n++){model(n%2?'flower-purplea':'flower-yellowa',side*(20+(n%2)*.8),-1-n*3.5,.7+n%3*.12,g);if(n%3===0)model('plant-bushdetailed',side*21,-3-n*3.5,1.2,g);}
 }else if(id==='phonics'||id==='mac-c9e229cf29d0c0d0'){
  const g=group('Detailed woodland riverbank',0,0);for(const side of[-1,1])for(let n=0;n<5;n++){model('grass-leafslarge',side*(18+n%2),-7-n*6,1.0,g);model(n%2?'mushroom-redgroup':'rock-largea',side*21,-9-n*6,n%2?.65:1.2,g);}
 }else if(id==='mac-02e90911c657d5ac'){
  const g=group('Outdoor learners reading tables',0,-29);for(const x of[-10,10]){model('tablecloth',x,0,1.35,g);model('books',x,0,.4,g,1.4);model('pottedplant',x+3,-1,1.6,g);}
 }else if(id==='mac-4b9930fabacb03a0'){
  const g=group('Museum reading and welcome details',0,-5);for(const x of[-20,20]){model('pottedplant',x,0,2.3,g);model('coatrackstanding',x,-8,2.4,g);}
 }else if(id==='comparison'||id==='body'){
  const g=group('Performance wing planters',0,-30);for(const x of[-20,20])model('pottedplant',x,0,2.5,g);
 }else if(id==='ball'){
  const g=group('Playground sensory planting',0,0);for(const side of[-1,1])for(let n=0;n<5;n++){model('plant-bushdetailed',side*21,-4-n*5,1.0,g);model('flower-yellowa',side*20,-3-n*5,.7,g);}
 }else if(id==='mac-e5ffd6e65424dd64'){
  const g=group('Terminal passenger comfort',30,-48);for(const x of[-5,5])model('pottedplant',x,0,2,g);model('coatrackstanding',5,5,2.4,g);
 }
 // Finished, palette-coloured native pets keep their authored node animations.
 if(['letters','phonics','mac-c9e229cf29d0c0d0'].includes(id)){
  const g=group('Little garden companions',0,0);
  const pet=model(id==='letters'?'animal-bee':id==='phonics'?'animal-bunny':'animal-chick',id==='letters'?-17:17,-20,id==='letters'?.65:.85,g,id==='letters'?2.4:0);
  const motion=cc0Motion(pet,id==='letters'?'walk':'eat');motion.home=pet.position.clone();motion.flying=id==='letters';motions.push(motion);
 }
 if(['wants','cat'].includes(id)){
  const g=group('Family snack presentation',0,0);model('food-plate',10,-32,.09,g,2.15);model('food-banana',10,-32,.35,g,2.25);model('food-apple',11,-32,.38,g,2.18);
 }
 return {theme,landmarks,motions,interactions,noWalk};
}
