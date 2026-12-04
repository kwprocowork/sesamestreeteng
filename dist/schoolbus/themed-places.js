import {decorateBandstand} from './bandstand-design.js?v=104';
import {addReferenceScenery} from './reference-scenery.js?v=104';
import {episodeGround} from './episode-ground.js?v=104';
import {campusFridge} from './campus-scenery.js?v=104';
import {episodePlan,EPISODE_SCALE} from './episode-plan.js?v=104';
import {RabbitDeliveryWorld} from '../rabbit-delivery.js?v=104';
import {PORTRAITS} from '../family-gallery.js?v=104';
import {createGalleryPerson} from '../gallery-people.js?v=104';
import {createSchoolBicycle} from './bicycle.js?v=104';
import {PhonicsWorld} from '../phonics-world.js?v=104';
import {buildTownFacade} from '../town-architecture.js?v=122';
import {campusBed} from './interior-furniture.js?v=104';
// Invented supporting environments; factual story props and routes remain intact.
// Architecture uses the inspected v223 bevel/material kit, ballet floor treatment,
// source park furnishings and the existing Sesame furniture/toy meshes.
import {SchoolTHREE as T,schoolMaterial as M} from './core.js?v=104';
import {parkKit} from './park-kit.js?v=104';
import {homeModel} from '../home-models.js?v=123';
import {createSchoolPlaymat} from './playmat.js?v=123';
export const PLACE_LINES={catHelp:'Let us look carefully. Where shall we look for our little cat?',babyHelp:'Baby needs our help. Look around and choose what to try.',welcome:'Make yourself at home! Explore the things around you. When you are ready, walk to your story friend.',guide:'Would you like to help? We can play together and practise our sentence.',ready:'Our adventure is ready. Choose something to try, or keep exploring.',books:'These books have pictures and stories. We can read together.',sofa:'This is a cosy place to sit and rest.',kitchen:'This is the kitchen. We prepare tasty food here.',table:'This is the dining table. We share our food here.',wash:'We wash our hands before we eat.',toys:'These toys are ready for play. Let us put them away afterwards.',flowers:'The flowers need sunshine and water. Watch them sway.',tree:'Trees give us shade. Listen to the birds.',pond:'The pond is a home for little animals. Look at the water.',music:'Music makes us move. Listen and dance along.',stage:'This is the stage. The performers are getting ready.',paint:'We use colours to make a picture. Look at the bright paint.',farm:'Vegetables grow in these beds. The farmer takes care of them.',travel:'People travel in different ways. Watch the wheels turn.',bicycle:'The bicycle has two wheels. I can pedal it.',family:'Families can look different. We help and care for each other.'};
export const GALLERY_SCENERY_LINES=Object.fromEntries(Object.entries(PORTRAITS).map(([id,p])=>[id,p.pronoun+' is Milo’s '+p.role+'. '+p.description]));
export const PLACE_KIND={wants:'house',ball:'adventure',cat:'hideaway',letters:'garden',phonics:'safari',body:'music',comparison:'theatre','mac-c9e229cf29d0c0d0':'farm','mac-02e90911c657d5ac':'studio','mac-e5ffd6e65424dd64':'transport','mac-4b9930fabacb03a0':'gallery'};
export function placeTexture(kind,w,d){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle=kind==='wood'?'#ecd7b7':kind==='sand'?'#eddfb8':'#d5dce0';g.fillRect(0,0,256,256);if(kind==='wood'){for(let i=0;i<12;i++){g.fillStyle=['#ead7b9','#e0cba7','#f1dec2'][i%3];g.fillRect(0,i*22+1,256,20);g.fillStyle='#c8b38f';g.fillRect((i%3)*84,i*22,1,22);}}else if(kind==='sand'){g.fillStyle='#e6d5b7';g.fillRect(0,0,256,256);for(let i=0;i<1800;i++){g.fillStyle=['#d6c6a5','#f0e3ca','#c8ba9e'][i%3];g.fillRect(i*53%256,i*97%256,1+i%3,1+i%2);}}else if(kind==='rug'){g.fillStyle='#c8b79b';g.fillRect(0,0,256,256);g.fillStyle='#a7bba5';g.fillRect(9,9,238,238);g.fillStyle='#d9c9aa';g.fillRect(18,18,220,220);for(let i=0;i<8;i++){g.fillStyle=i%2?'#b9c9bb':'#dac5ad';g.fillRect(20,25+i*27,216,12);}for(let i=0;i<700;i++){g.fillStyle=i%2?'#dfd1b7':'#adbaa7';g.fillRect(i*53%256,i*97%256,1,2);}}else{g.fillStyle=kind==='sand'?'#eddfbf':'#ded8c8';g.fillRect(0,0,256,256);for(let j=0;j<8;j++)for(let i=0;i<4;i++){g.fillStyle=['#e3dac7','#d1cebe','#e8dfce','#d9d5c8'][(i+j)%4];g.fillRect((i*64+(j%2)*32)%256+1,j*32+1,62,30);}for(let i=0;i<620;i++){g.fillStyle=['#f6edda','#c6c7b5','#e1d5be'][i%3];g.fillRect(i*53%256,i*97%256,1+i%2,1);}}const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(kind==='rug'?1:w/8,kind==='rug'?1:d/8);return tx;}
let referenceProps;
export function buildThemedPlace(root,id,kit,profile){
 const kind=PLACE_KIND[id]||'garden',plan=episodePlan(id,true)||episodePlan('letters',true),inside=!!plan.inside,[w,d]=plan.size,cz=plan.centre,k=parkKit(root),interactions=[],features=[],seats=[],castSpots=[],motions=[],hosts=[];
 const floor=new T.Mesh(new T.PlaneGeometry(w,d),M(0xffffff,{map:!inside&&!['music','gallery'].includes(kind)?episodeGround(kind,plan):placeTexture(kind==='gallery'?'stone':'wood',w,d),roughness:.92}));floor.rotation.x=-Math.PI/2;floor.position.set(0,-.14,cz);floor.receiveShadow=true;floor.name='Single continuous '+kind+' floor';root.add(floor);
 const poi=(name,g,line,x,z)=>{g.name=name;const p={name,g,line:PLACE_LINES[line]||line,point:new T.Vector3(x,0,z),home:g.position.clone()};g.traverse(o=>o.userData.placePOI=interactions.length);interactions.push(p);features.push(g);return g;};
 const item=(model,name,x,z,line,scale=1.6,yaw=0)=>{const g=homeModel(model,kit);g.position.set(x,0,z);g.scale.setScalar(scale);g.rotation.y=yaw;root.add(g);return poi(name,g,line,x,z+3);};
 const plant=(x,z)=>{const g=new T.Group();root.add(g);g.position.set(x,0,z);parkKit(g).planter(0,0,1.3);return poi('Growing plants',g,'flowers',x+2,z);};
 const tree=(x,z)=>{const g=new T.Group();root.add(g);g.position.set(x,0,z);parkKit(g).tree(0,0,1.2);return poi('Shady tree',g,'tree',x+2.5,z+1);};
 const bed=(x,z)=>{const g=campusBed(kit);g.position.set(x,0,z);root.add(g);poi('Cosy bed',g,'sofa',x,z+3);};
 const ref=(id,x,z,scale=1.6)=>{referenceProps??=createSchoolPlaymat(new T.Group()).referenceItems;const g=referenceProps[id].clone(true);g.position.set(x,0,z);g.scale.multiplyScalar(scale);g.visible=true;root.add(g);return g;};
 const windowAt=(x,z)=>{k.box(4.4,2.4,.12,x,3,z,0xb9e1e7);for(const dx of[-2.3,0,2.3])k.box(.1,2.6,.2,x+dx,3,z+.1,0xfff8e9);for(const y of[1.7,3,4.3])k.box(4.7,.1,.2,x,y,z+.1,0xfff8e9);k.box(5,.16,.5,x,1.6,z+.1,0xe8ccab);};
 if(inside){
  const back=cz-d/2;k.box(w,5.6,.24,0,2.7,back,0xfff2dd);k.box(w,.12,.34,0,1.3,back+.12,profile.accent);k.box(w,.16,.3,0,.08,back+.16,0xcdb18e);
  for(const x of[-w/2,w/2]){k.box(.22,2.8,d,x,1.3,cz,0xf0e4d1);k.box(.3,.14,d,x,2.75,cz,profile.accent);}
  if(kind!=='theatre')for(const x of[-w*.34,-w*.11,w*.11,w*.34])windowAt(x,back+.18);
  // One short cross-wall defines real rooms, with a broad central archway.
  if(['house','hideaway','playroom'].includes(kind)){
   for(const side of[-1,1]){const x=side*(w/4+2);k.box(w/2-4,2.5,.22,x,1.15,-12,0xf7ebd9);k.box(w/2-4,.12,.3,x,2.4,-12,profile.accent);}
   // Open doorways and a low bathroom screen define real usable rooms.
   k.box(.2,2.6,13,0,1.2,-26,0xf1e5d3);k.box(.28,.1,13,0,2.55,-26,profile.accent);
   k.box(.2,1.5,8,5.5,.65,-3,0xdbe8df);k.box(.32,.12,8,5.5,1.45,-3,0xf6ecda);
   if(kind==='hideaway'){const fridge=campusFridge(kit);fridge.position.set(9,0,-29);root.add(fridge);poi('Kitchen fridge',fridge,'kitchen',9,-25);}
   const living=id==='wants'?[-15,-1]:[-15,1];item('berry-sofa','Living-room sofa',...living,'sofa',1.8,Math.PI/2);item('puzzle-table','Family table',15,-27,'table',1.6);item('cloud-chair','Kitchen chair',18,-25,'table',1.4);item('moon-bookcase','Family books',-18,kind==='house'?-6:-28,'books',1.8);item('floor-lamp','Reading lamp',-17,kind==='house'?2:-24,'books',1.3);item('bed-bear','Bedtime teddy',kind==='house'?17:-16,kind==='house'?2:-29,'toys',1.4);
   if(kind!=='playroom'){const x=kind==='house'?-16:16,kitchen=ref('kitchen',x,-29,2);poi('Family kitchen',kitchen,'kitchen',x,-25);}else{const chalk=k.box(5,2,.12,16,2.6,-29,0xb6d3ca);poi('Art display',chalk,'paint',16,-25);}if(kind==='house')bed(17,0);else if(kind==='hideaway')bed(-15,-22);else item('cloud-chair','Reading chair',-15,-22,'books',1.8);
   // Bathroom is a real small room: basin, mirror, toilet and folded towels.
   if(kind==='hideaway'){const bath=new T.Group();bath.position.set(18,0,-4);root.add(bath);const q=parkKit(bath);q.box(2,1.7,1.1,0,.85,0,0xb8d9d8);kit.cyl(0xf5f2e8,0,1.75,0,.58,.12,bath);q.box(.12,.8,.12,0,2.15,-.35,0x9cadb6);q.box(1.7,1.5,.1,0,3.1,-.65,0xd1e8ee);q.box(1.4,.8,.8,0,.4,2.8,0xf3efe5);kit.cyl(0xffffff,0,.85,2.8,.65,.16,bath);q.box(1.2,1.8,.45,0,1,3.4,0xece7dc);poi('Bathroom sink and toilet',bath,'wash',15,-3);
   const towels=new T.Group();root.add(towels);towels.position.set(19,0,-9);const tq=parkKit(towels);for(const y of[.4,1.3,2.2]){tq.box(2.2,.1,1.1,0,y,0,0xd8bd9c);for(let j=0;j<3;j++)tq.box(.55,.2,.75,-.7+j*.7,y+.15,0,[0xc7dbdc,0xe7c4cf,0xf3dfb6][j]);}poi('Clean towels',towels,'wash',16,-8);}
   // Plates, cups, a fruit bowl and wall pictures make the house lived in.
   if(kind!=='playroom'){for(const x of[14,16]){kit.cyl(0xfff6df,x,1.42,-27,.45,.05,root);kit.cyl(0xa9d4dc,x,1.65,-27.8,.18,.35,root);}for(let i=0;i<3;i++)k.orb(.2,15+i*.25,1.7,-27.1,0xf0bd83);}
   for(const [x,z]of[[-15,-11.8],[15,-11.8]]){k.box(3,1.5,.12,x,1.9,z,0xd4b59b);k.box(2.7,1.2,.1,x,1.9,z+.1,0xd3e3df);for(let i=0;i<4;i++)k.orb(.17,x-1+i*.65,1.8+(i%2)*.2,z+.2,[0xf2c8a0,0xc4badc,0xa4cdbb][i%3]);}

   item('puff-ottoman','Soft footstool',-17,-3,'sofa',1.4);item('daisy-pot','Kitchen flowers',18,-16,'flowers',1.2);
   if(kind==='house'){item('cloud-chair','Baby’s comfortable chair',14,4,'family',1.5);item('toy-duck','Baby’s bath duck',18,2,'toys',1.4);}
   if(kind==='playroom'){const blocks=ref('lego',-15,-17,2.2);poi('Building corner',blocks,'toys',-12,-17);item('toy-train','Train play shelf',17,-28,'toys',2);item('rainbow-stand','Rainbow play shelf',17,4,'toys',1.6);}
  }else if(kind==='theatre'){
   // One continuous performance hall and one shared parade stage for all four acts.
   const stage=k.box(32,.22,14,0,-.03,-22,0xdac3a5);stage.name='Shared parade stage';stage.material.map=placeTexture('wood',32,14);stage.material.color.set(0xc8c4b8);
   for(const x of[-19,19]){k.box(.25,5,.25,x,2.5,-29,0xbba080);k.box(2,4.5,.15,x,2.8,-29,0xd5a6be);}k.box(w-8,.3,.35,0,5.2,-29,0xe2c59b);
   for(const x of[-18,-13,13,18])for(const z of[-15,-21])seats.push(k.bench(x,z));item('toy-drum','Theatre drum',18,-30,'music',2);item('moon-bookcase','Toy workshop shelf',-19,-30,'stage',1.7);item('rainbow-stand','Theatre entrance',-18,4,'stage',2);
  }else{
   // A single classroom/gallery with perimeter workstations and an open middle.
   for(const x of[-18,18]){item('moon-bookcase',kind==='gallery'?'Gallery library':'Class supplies',x,-31,'books',1.6);item('puzzle-table',kind==='gallery'?'Frame workbench':'Creative table',x,-19,'paint',1.5);}
   for(const x of[-16,-5,5,16]){const art=k.box(5,2.1,.12,x,3,-35.65,profile.accent);poi(kind==='gallery'?'Family portrait':'Class artwork',art,kind==='gallery'?'family':'paint',x,-32);for(let n=0;n<3;n++)k.orb(.24,x-1+n,3+(n%2)*.3,-35.5,[0xb8d9d9,0xefc6b0,0xd3c3dc][n]);}
  }
 }else{
  // Connected perimeter planting: the learning props occupy this same park/farm,
  // never isolated floating lawns or rectangular stage carpets.
  const edge=cz-d/2;for(const x of[-w/2+1,w/2-1])for(let z=edge+2;z<cz+d/2;z+=6){k.box(.14,1.2,.14,x,.6,z,0xdcc5a4);k.box(.1,.12,6,x,.9,z+3,0xdcc5a4);}
  for(const x of[-w/2+3,w/2-3])for(const z of[edge+3,cz,cz+d/2-4])tree(x,z);
  for(const [x,z]of[[-5,4],[5,4],[-5,-19],[5,-19]]){seats.push(k.bench(x,z));}
  if(kind==='garden'||kind==='farm'){
   for(const x of[-18,18])for(const z of[-4,-15,-29]){const g=new T.Group();root.add(g);g.position.set(x,0,z);const q=parkKit(g);q.box(4,.35,5,0,.12,0,0xd7b99a);q.box(3.7,.04,4.7,0,.32,0,0xa68b67);for(let n=0;n<6;n++){if(kind==='farm'){const c=RabbitDeliveryWorld.prototype.carrot.call({kit},false);c.scale.setScalar(.35);c.rotation.z=-Math.PI/2;c.position.set(n%2?1:-1,.33,Math.floor(n/2)*1.3-1.3);g.add(c);}else{q.planter(n%2?1:-1,Math.floor(n/2)*1.3-1.3,.6);q.orb(.2,n%2?1:-1,.9,Math.floor(n/2)*1.3-1.3,[0xf1b8c8,0xf9d68f,0xc8b4df][n%3]);}}poi(kind==='farm'?'Vegetable bed':'Flower border',g,kind==='farm'?'farm':'flowers',x-Math.sign(x)*3,z);}
   const facade=new T.Group();root.add(facade);buildTownFacade({id:'episode-house',name:kind==='farm'?'Family farm':'Garden conservatory',x:0,z:edge+2,width:12,depth:4,color:kind==='farm'?0xe1bc9e:0xb8d9c3,style:kind==='farm'?'barn':'rowhouse'},facade,kit.cube);features.unshift(facade);
   if(kind==='garden'){const fountain=new T.Group();root.add(fountain);fountain.position.set(0,0,-16);kit.cyl(0xd4c4aa,0,.3,0,2.1,.6,fountain);kit.cyl(0x9fd8df,0,.62,0,1.9,.04,fountain);kit.orb(0x9bd9df,0,1.2,0,.25,.7,.25,fountain);poi('Garden fountain',fountain,'pond',0,-12);motions.push({g:fountain,kind:'animal',home:fountain.position.clone()});}
  }else if(kind==='safari'){
   const shelter=new T.Group();root.add(shelter);shelter.position.set(15,0,-4);const sk=parkKit(shelter);for(const x of[-3,3])for(const z of[-2,2])sk.box(.18,3.8,.18,x,1.9,z,0xc7b08d);sk.box(6.8,.18,4.8,0,3.9,0,0xb6cbb9);for(let i=0;i<8;i++)sk.box(.3,.1,4.8,-2.9+i*.82,4.06,0,0xe7d9b8);sk.bench(0,-1);poi('Ranger shelter',shelter,'tree',11,-2);
   const lookout=new T.Group();root.add(lookout);lookout.position.set(-16,0,-32);const lk=parkKit(lookout);lk.box(6,.3,3,0,.12,0,0xd6bc94);for(const x of[-2.8,2.8]){lk.box(.12,1.2,.12,x,.6,-1.4,0xc5ad88);lk.box(.12,.12,3,x,1.1,0,0xc5ad88);}lk.box(5.8,.12,.12,0,1.1,-1.4,0xc5ad88);poi('Animal lookout',lookout,'tree',-13,-29);
   const pond=new T.Mesh(new T.CircleGeometry(3.6,48),M(0x9bd5df,{roughness:.2}));pond.rotation.x=-Math.PI/2;pond.position.set(0,.01,-21);root.add(pond);poi('Wildlife pond',pond,'pond',0,-16);motions.push({g:pond,kind:'water'});
   for(const [i,word]of['elephant','bear','goose'].entries()){const a=PhonicsWorld.prototype.model.call({kit,animations:[]},word);a.position.set([-18,0,18][i],0,-33);a.scale.setScalar(1.3);root.add(a);poi('Animal habitat',a,'tree',a.position.x,-29);motions.push({g:a,kind:'animal',home:a.position.clone()});}
  }else if(kind==='music'){
   const deck=k.box(34,.2,26,0,-.04,-22,0xe6cfac);deck.name='Shared bandstand performance deck';deck.material.map=placeTexture('wood',34,26);deck.material.color.set(0xfff1dc);const piano=ref('piano',0,-31,2);poi('Bandstand piano',piano,'music',0,-27);for(const x of[-18,18])item('toy-drum','Rhythm instruments',x,-18,'music',2);for(const x of[-17,17])k.box(.2,5,.2,x,2.5,-33,0xbda580);k.box(w-10,.25,4,0,5,-33,0xe5c9df);for(let i=0;i<16;i++)k.box(.5,.02,.12,-14+i*1.8,.01,-12,0xe7c5c7);decorateBandstand(root);
  }
 }
 if(kind==='gallery')Object.keys(PORTRAITS).forEach((pid,i)=>{const person=createGalleryPerson(kit,root,pid),x=[-19,-6,6,19][i%4],z=i<4?-32:4;person.position.set(x,0,z);poi('Meet Milo’s '+PORTRAITS[pid].role,person,GALLERY_SCENERY_LINES[pid],x,z+2.5);});
 for(let i=0;i<4;i++){const [x,z]=plan.stations[i],hp=plan.hostPoints?.[i]||[x+4.5,z+2];kit.labelBoard?.(plan.rooms[i],plan.hostPoints?hp[0]:x,3.6,(plan.hostPoints?hp[1]:z)-3,5,root);const p=new T.Vector3(hp[0],0,hp[1]);hosts.push({name:plan.hosts[i],job:plan.jobs[i],point:p.toArray(),lines:[kind==='hideaway'?PLACE_LINES.catHelp:kind==='house'?PLACE_LINES.babyHelp:PLACE_LINES[kind==='music'?'music':kind==='garden'?'flowers':kind==='farm'?'farm':kind==='theatre'?'stage':kind==='studio'?'paint':kind==='gallery'?'family':kind==='safari'?'tree':'toys']]});castSpots.push(p);}
 for(let i=4;i<20;i++)castSpots.push(new T.Vector3((i%2?-1:1)*(inside?7:10+(i%3)),0,-3-Math.floor((i-4)/2)*5));
 for(const [x,z]of[[-w/2+2,4],[w/2-2,4]])plant(x,z);
 const reference=addReferenceScenery(root,id,kit,plan);for(const p of reference.interactions){p.g.traverse(o=>o.userData.placePOI=interactions.length);interactions.push(p);}features.unshift(...reference.landmarks);motions.push(...reference.motions);
 for(const o of [...root.children]){o.position.x*=EPISODE_SCALE;o.position.z*=EPISODE_SCALE;if(o===floor){o.scale.x*=EPISODE_SCALE;o.scale.y*=EPISODE_SCALE;}else if(o.isMesh){const b=o.geometry.parameters||{};if(b.width>8)o.scale.x*=EPISODE_SCALE;if(b.depth>8)o.scale.z*=EPISODE_SCALE;}}
 for(const p of interactions){p.point.x*=EPISODE_SCALE;p.point.z*=EPISODE_SCALE;p.home.copy(p.g.position);}for(const v of castSpots){v.x*=EPISODE_SCALE;v.z*=EPISODE_SCALE;}for(const h of hosts){h.point[0]*=EPISODE_SCALE;h.point[2]*=EPISODE_SCALE;}for(const m of motions)if(m.home)m.home.copy(m.g.position);
 root.updateMatrixWorld(true);return {floor,grass:null,apron:floor,seats,spinners:[],tourFeatures:features.slice(0,8),interactions,motions,castSpots,kind,inside,bounds:new T.Box3(new T.Vector3(-w/2*EPISODE_SCALE,-.3,(cz-d/2)*EPISODE_SCALE),new T.Vector3(w/2*EPISODE_SCALE,7,(cz+d/2)*EPISODE_SCALE)),living:[],episodeHosts:hosts,plan,referenceTheme:reference.theme,noWalk:reference.noWalk.map(b=>b.map(n=>n*EPISODE_SCALE))};
}
