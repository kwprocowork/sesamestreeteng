import {plaque} from './wayfinding.js';
import {buildHomeDining} from './home-dining.js?v=159';
import {CAMP,CAMP_SOFA,furnishCampLivingRoom} from './camp-living-room.js?v=153';
import {decorateMusicRoom} from './music-living-room.js?v=128';
import {makeRoomDoors,hallDoors} from './home-rooms.js?v=152';
import {finishHomeDepth} from './schoolbus/scene-depth.js?v=152';
import {HOME_ROUTINES,PLAYMAT_BLOCKS,ROUTINE_BLOCKS} from './schoolbus/layout.js?v=153';
import {detailTexture} from './graphics.js?v=104';
import {HOME_ITEM,slotById} from './home-goods.js?v=160';
import {homeModel} from './home-models.js?v=160';
import {buildStarterFurniture} from './storage-furniture.js?v=129';
import * as THREE from './assets/three.module.js';

const SHELL={left:-13.9,right:13.9,back:-7.60,front:10.12,ceiling:8.13};
const EDGE={left:-13.52,right:13.52,back:-7.22,front:9.74};
const WARDROBE={x:8.65,z:-5.3,width:4.55,depth:2.06,yaw:Math.PI/2};
const LIBRARY={x:.2,z:-11.55,yaw:0};
const TOYS={x:7.4,z:-5.38,yaw:-Math.PI/2};
const BED={x:15.45,z:-10.56};
const CABINET_X=0;
export const SHOWCASE={x:CABINET_X,z:SHELL.back+.70,width:3.62,height:3.83,approach:[CABINET_X,-5.10]};
export const ROOM = {
  start:[0,4.95], door:[0,9.28], bed:[BED.x,BED.z+2.7],
  sleepStart:[BED.x,.2], mat:[4.7,3.9],
};
export const HOUSE_STATIONS = [
  ...hallDoors,
  {area:'wash',id:'bath',name:'Bubble bath',action:'Take a bubble bath',point:[-15.2,-5.58]},
  {area:'wash',id:'toilet',name:'Toilet',action:'Go weewee',point:[-6.4,1.43]},
  {area:'bedroom',id:'nap',name:'Bed',action:'Take a nap',point:ROOM.bed},
  {id:'exit',name:'Main Door',action:'Open the main door',point:ROOM.door},
  {area:'bedroom',id:'wardrobe',name:'Wardrobe',action:'Change accessories',point:[WARDROBE.x+2.57,WARDROBE.z]},
  {area:'reading',id:'bookshelf',name:'Word Library',action:'Read saved words',point:[LIBRARY.x,LIBRARY.z+2.48]},
  {id:'cabinet',name:'Figure Cabinet',action:'Look at the showcase',point:SHOWCASE.approach},
  {id:'playmat',name:'Toy Playmat',action:'Play on the mat',point:ROOM.mat},
  {area:'reading',id:'toy-cupboard',name:'Toy Cupboard',action:'See your toys',point:[TOYS.x-2.55,TOYS.z]},
  {area:'storage',id:'store-room',name:'Store Room',action:'Arrange the house',point:[17.1,3.45]},
];
const PALE=0xfff8e9, INK=0x244963, WOOD=0xffcf85;
export const PLAY_MAT_COLOR=0xeae5d9;
export const HOUSE_DOOR={width:3.4,height:4.4,z:SHELL.front};
const HOUSE_BLOCKS=[
  [CABINET_X-1.91,CABINET_X+1.91,SHELL.back+.08,SHELL.back+1.39],
  CAMP_SOFA.block,
  [8.52,12.91,.20,4.62], [9.25,13.82,5.10,9.60],
  ...hallDoors.map(d=>[d.point[0]-1.65,d.point[0]+1.65,SHELL.back+.06,SHELL.back+1.10]),
  ...PLAYMAT_BLOCKS,ROUTINE_BLOCKS[0],
];

export const HOUSE_CAMERA_ZOOM=.58;
export function clampHouseCamera(position,minHeight=1.25){
  position.x=THREE.MathUtils.clamp(position.x,SHELL.left+.4,SHELL.right-.4);
  position.y=THREE.MathUtils.clamp(position.y,minHeight,SHELL.ceiling-.48);
  position.z=THREE.MathUtils.clamp(position.z,SHELL.back+.41,SHELL.front-.41);
  return position;
}

export function canWalkInHouse(x,z,placed=[]){
  return x>EDGE.left&&x<EDGE.right&&z>EDGE.back&&z<EDGE.front
    && ![...HOUSE_BLOCKS,...placed].some(([left,right,back,front])=>x>left&&x<right&&z>back&&z<front);
}

export function canPlaceRoomFurniture(box,placed,player){
  const [left,right,back,front]=box;
  const overlaps=([l,r,b,f])=>left<r&&right>l&&back<f&&front>b;
  if(left<EDGE.left+.12||right>EDGE.right-.12||back<EDGE.back+.12||front>EDGE.front-.12||
     [...HOUSE_BLOCKS,...placed].some(overlaps))return false;
  // A rug stays usable even where its perimeter has no rails.
  if(overlaps([1.5,7.85,-1.43,6.43]))return false;
  const routes=[
    ROOM.start,ROOM.door,ROOM.mat,...hallDoors.flatMap(door=>[door.point,door.returnPoint]),
    ...Object.values(CAMP).map(c=>c.approach),[HOME_ROUTINES.fridge.approach[0],HOME_ROUTINES.fridge.approach[2]],
    SHOWCASE.approach,player,
  ].filter(Boolean);
  const obstacles=[...placed,box];
  return routes.every(point=>canWalkInHouse(...point,obstacles)&&houseRoute(ROOM.start,point,obstacles));
}

// Route the short house-to-town cinematic around the toys and through a gate.
export function houseRoute(start,end,placed=[]){
  const blocks=[...HOUSE_BLOCKS,...placed];
  const points=[start,end,...blocks.flatMap(([left,right,back,front])=>[
    [left-.2,back-.2],[left-.2,front+.2],[right+.2,back-.2],[right+.2,front+.2]
  ]).filter(([x,z])=>canWalkInHouse(x,z,placed))];
  const length=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  const clear=(a,b)=>!blocks.some(([left,right,back,front])=>{
    let enter=0,leave=1;
    for(const [axis,low,high] of [[0,left,right],[1,back,front]]){
      const delta=b[axis]-a[axis];
      if(Math.abs(delta)<1e-9){
        if(a[axis]<=low||a[axis]>=high)return false;
        continue;
      }
      const first=(low-a[axis])/delta,last=(high-a[axis])/delta;
      enter=Math.max(enter,Math.min(first,last));
      leave=Math.min(leave,Math.max(first,last));
      if(enter>=leave)return false;
    }
    return true;
  });
  const costs=points.map(()=>Infinity),previous=points.map(()=>-1),remaining=new Set(points.keys());
  costs[0]=0;
  while(remaining.size){
    const current=[...remaining].reduce((best,i)=>costs[i]<costs[best]?i:best);
    if(!Number.isFinite(costs[current]))break;
    if(current===1){
      const path=[];
      for(let at=1;at>=0;at=previous[at])path.unshift(points[at]);
      return path;
    }
    remaining.delete(current);
    for(const next of remaining){
      const candidate=costs[current]+length(points[current],points[next]);
      if(candidate<costs[next]&&clear(points[current],points[next])){
        costs[next]=candidate;
        previous[next]=current;
      }
    }
  }
  return null;
}

export const SHELF_CAPACITY=24;
export const shelfPageCount=words=>Math.max(1,Math.ceil(words.length/SHELF_CAPACITY));
export const shelfPageWords=(words,page)=>words.slice(page*SHELF_CAPACITY,(page+1)*SHELF_CAPACITY);
export const HOUSE_COLLECTION=[
  'Elmo','Cookie Monster','Grover','Rosita','Zoe','Bert','Ernie','Julia','Oscar',
  'Snuffleupagus','Tamir','Ji-Young','Baby Bear','Abby Cadabby',
];
export function pickCabinetFigures(previous=[],random=Math.random){
  const names=[...HOUSE_COLLECTION];
  for(let i=names.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1));
    [names[i],names[j]]=[names[j],names[i]];
  }
  if(names.slice(0,8).every(name=>previous.includes(name))) [names[7],names[8]]=[names[8],names[7]];
  const silhouettes=['figure','standee','medallion','figure','standee','figure','medallion','figure'];
  return names.slice(0,8).map((name,i)=>({
    name,kind:silhouettes[i],size:[.46,.67,.53,.59,.54,.49,.61,.43][i]+random()*.06,
  }));
}

function canvasPanel(g,{x,y,z,w,h,paint,pixels=768}){
  if(typeof document==='undefined')return null;
  const canvas=document.createElement('canvas');
  canvas.width=pixels;canvas.height=Math.round(canvas.width*h/w);
  const ctx=canvas.getContext('2d');
  const texture=new THREE.CanvasTexture(canvas);
  texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=4;
  const panel=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:texture,toneMapped:false,alphaTest:.15}));
  panel.position.set(x,y,z);g.add(panel);
  const redraw=()=>{paint(ctx,canvas.width,canvas.height);texture.needsUpdate=true;};
  redraw();
  return {redraw,canvas,ctx,texture};
}
function textLine(ctx,text,x,y,maxWidth,size,color,align='center'){
  ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillStyle=color;
  do {ctx.font='900 '+size+'px "Trebuchet MS", Arial, sans-serif';size--;}
  while(ctx.measureText(text).width>maxWidth&&size>12);
  ctx.fillText(text,x,y);
}

export const POSTER_BANK=Array.from({length:10},(_,i)=>'assets/house-posters/poster-'+String(i+1).padStart(2,'0')+'.webp');
export function pickHousePosters(previous=[],random=Math.random,count=6){
  const bank=[...POSTER_BANK];
  for(let i=bank.length-1;i>0;i--){const j=Math.min(i,Math.floor(random()*(i+1)));[bank[i],bank[j]]=[bank[j],bank[i]];}
  const picked=bank.slice(0,count);
  if(picked.every((asset,i)=>asset===previous[i]))[picked[0],picked[1]]=[picked[1],picked[0]];
  return picked;
}
const posterImages=new Map();
function loadPoster(path){
  if(!posterImages.has(path)){
    const promise=new Promise((resolve,reject)=>{
      const image=new Image();
      image.onload=()=>resolve(image);image.onerror=()=>reject(Error('Poster could not be loaded'));image.src=path;
    });
    posterImages.set(path,promise);
    promise.catch(()=>posterImages.delete(path));
  }
  return posterImages.get(path);
}
export const HOUSE_MURAL_PANELS=[
  {file:'notes',side:-1,y:5.92,z:-4.58,height:2.85,width:1.54},
  {file:'trumpet',side:-1,y:6.17,z:-1.71,height:1.60,width:1.68},
  {file:'flute-and-star',side:-1,y:6.43,z:7.64,height:2.40,width:2.10},
  {file:'rainbow-band',side:1,y:5.68,z:-2.4,height:3.78,width:4.46},
  {file:'saxophonist',side:1,y:4.55,z:5.02,height:5.70,width:2.61},
  {file:'rainbow-horn',side:1,y:5.78,z:1.51,height:2.05,width:2.35}
];
function videoMural(house){
  const panels=HOUSE_MURAL_PANELS.map(({file,side,y,z,height,width})=>{
    const material=new THREE.MeshBasicMaterial({transparent:true,alphaTest:.10,depthWrite:false});
    const art=new THREE.Mesh(new THREE.PlaneGeometry(width,height),material);
    art.position.set(side*(SHELL.right-.205),y,z);
    art.rotation.y=-side*Math.PI/2;
    art.name='Video wall art: '+file;
    art.visible=false;
    art.renderOrder=2;
    house.add(art);
    return {art,material,path:'assets/house-mural/'+file+'.webp'};
  });
  return async()=>{
    if(typeof Image==='undefined')return;
    await Promise.all(panels.map(async({art,material,path})=>{
      if(material.map)return;
      const picture=await loadPoster(path).catch(()=>null);
      if(!picture||material.map)return;
      const texture=new THREE.Texture(picture);
      texture.colorSpace=THREE.SRGBColorSpace;
      texture.anisotropy=4;
      texture.needsUpdate=true;
      material.map=texture;
      material.needsUpdate=true;
      art.visible=true;
    }));
  };
}

function displayCabinet({house,box,cyl,orb,board,figure,portrait}){
  const g=new THREE.Group();g.name='Sesame Street figure cabinet';house.add(g);
  const {x,z,width:w}=SHOWCASE;
  const glassZ=z+.577;
  const brass=0xc6a46d,linen=0xe6ddd1,maple=0xb78d62;
  box(linen,x,1.88,z-.48,w,3.51,.15,g);
  box(maple,x,.215,z,w,.42,1.18,g);
  box(maple,x,3.69,z,w,.18,1.19,g);
  for(const side of [-1,1]){
    box(0xc79e71,x+side*(w/2-.055),1.97,z,.11,3.49,1.19,g);
    box(brass,x+side*(w/2-.13),1.97,glassZ,.045,3.43,.055,g);
    orb(brass,x+side*.115,1.88,glassZ+.049,.044,.073,.032,g);
  }
  for(const y of [.48,1.48,2.48]){
    box(0xf1e5d3,x,y,z,w-.21,.065,1.08,g);
    box(brass,x,y,glassZ,w-.21,.031,.035,g);
  }
  box(0xffe6b6,x,3.56,z+.25,w-.33,.043,.051,g);
  const glazing=new THREE.Mesh(new THREE.PlaneGeometry(w-.21,3.10),
    new THREE.MeshStandardMaterial({color:0xcde8e9,roughness:.13,metalness:.20,
      transparent:true,opacity:.14,depthWrite:false,side:THREE.DoubleSide}));
  glazing.name='Showcase glass';glazing.position.set(x,2.02,glassZ);g.add(glazing);
  box(brass,x,2.01,glassZ+.012,.039,3.11,.043,g);
  for(const [px,py,length] of [[-.91,2.92,.67],[1.23,3.05,.47]]){
    const reflection=new THREE.Mesh(new THREE.PlaneGeometry(.034,length),
      new THREE.MeshBasicMaterial({color:0xfffbeb,transparent:true,opacity:.20,depthWrite:false}));
    reflection.position.set(x+px,py,glassZ+.019);reflection.rotation.z=-.62;g.add(reflection);
  }
  board('Figure Cabinet',x,3.96,z+.59,3.02,g);
  const display=new THREE.Group();display.name='cabinet collectibles';g.add(display);
  const models=new Map(),pedestals=[];
  const colors=[0xe5ccb1,0xadc3bb,0xd8be91,0xc9bbca];
  for(let i=0;i<8;i++){
    const row=Math.floor(i/3);
    const px=x+(i%3-(row===2?.5:1))*1.01,py=.55+row;
    const plinth=i%2?box(colors[i%4],px,py,z+.045,.62,.115,.61,g)
      :cyl(colors[i%4],px,py,z+.045,.29,.115,g);
    plinth.name='collectible display base';
    const tag=canvasPanel(g,{x:px,y:py-.07,z:glassZ-.024,w:.88,h:.143,pixels:384,paint(ctx,cw,ch){
      ctx.fillStyle='#f9f0de';ctx.fillRect(0,0,cw,ch);
      textLine(ctx,pedestals[i]?.name??'',cw/2,ch*.53,cw*.91,Math.floor(ch*.66),'#344a4d');
    }});
    pedestals.push({x:px,y:py+.065,tag,name:''});
  }
  let previous=[],revision=0;
  return ()=>{
    const entries=pickCabinetFigures(previous),current=++revision;
    previous=entries.map(entry=>entry.name);
    for(const obj of [...display.children]){
      if(obj.userData.cabinetArt){obj.geometry.dispose();obj.material.dispose();}
      obj.removeFromParent();
    }
    entries.forEach((entry,i)=>{
      const {name,kind,size}=entry,pedestal=pedestals[i];
      pedestal.name=name;pedestal.tag?.redraw();
      if(kind==='figure'||!portrait){
        if(!models.has(name)&&figure)models.set(name,figure(name));
        const model=models.get(name);
        if(!model)return;
        if(!model.userData.showcaseScale){
          model.updateWorldMatrix(true,true);
          const bounds=new THREE.Box3().setFromObject(model);
          const envelope=bounds.getSize(new THREE.Vector3());
          model.userData.showcaseScale=1/Math.max(1,envelope.y,envelope.x*1.22,envelope.z*1.12);
        }
        model.scale.setScalar((.52+size*.27)*model.userData.showcaseScale);
        model.position.set(pedestal.x,pedestal.y,z-.21);
        model.rotation.y=(i%4-1.5)*-.13;
        model.userData.collectibleKind=kind;display.add(model);
        return;
      }
      portrait(name).then(art=>{
        if(current!==revision)return;
        const height=kind==='medallion'?.42+size*.22:.48+size*.27;
        const width=Math.min(.65,height*art.aspect);
        if(kind==='medallion'){
          const disk=new THREE.Mesh(new THREE.CircleGeometry(height*.57,32),
            new THREE.MeshBasicMaterial({color:colors[i%4],side:THREE.DoubleSide}));
          disk.position.set(pedestal.x,pedestal.y+height*.54,z+.16);
          disk.userData.cabinetArt=true;display.add(disk);
        }
        const mesh=new THREE.Mesh(new THREE.PlaneGeometry(width,height),
          new THREE.MeshBasicMaterial({map:art.texture,alphaTest:.25,toneMapped:false,side:THREE.DoubleSide}));
        mesh.position.set(pedestal.x,pedestal.y+height/2,z+.17);
        mesh.rotation.y=kind==='medallion'?-.14:.08;
        mesh.userData.cabinetArt=true;mesh.userData.collectibleKind=kind;display.add(mesh);
      }).catch(()=>{});
    });
    return entries;
  };
}

function stationGroup(house,location,name){
  const group=new THREE.Group();group.position.set(location.x,0,location.z);
  group.rotation.y=location.yaw;group.name=name;house.add(group);return group;
}
function wordLibrary({house,box,board}){
  const g=stationGroup(house,LIBRARY,'word library'),x=0,z=0,bayWidth=7.6;
  box(0x70c9e9,x,2.63,z-.88,bayWidth,5.14,.2,g);
  for(const side of [-1,1])box(0x4eafd4,x+side*bayWidth/2,2.62,z,.21,5.22,1.65,g);
  for(let i=0;i<5;i++)box(0xffefbc,x,.26+i*1.18,z,bayWidth,.15,1.65,g);
  box(0x7ebcd9,x,5.26,z,bayWidth+.25,.29,1.85,g);
  for(const side of [-1,1]){
    const cover=box(side<0?0xe76b8e:0x41acbb,x+side*1.86,5.56,z-.1,3.84,.24,1.65,g);
    cover.rotation.z=side*.13;
  }
  board('Word Library',x,5.63,z+.86,5.8,g);
  const books=new THREE.Group();g.add(books);
  const colors=['#ffcb86','#f9b7b0','#b7e0c0','#b6deed','#d9bfeb','#fee1a3'];
  let displayed=[];
  const volumes=Array.from({length:SHELF_CAPACITY},(_,i)=>{
    const spine=box([0xedaa79,0xd99696,0xa8c694,0x8dbecc,0xb699c8,0xebc67b][i%6],
      x-3.635+((i%6)+.5)*7.27/6,2.63+(1.5-Math.floor(i/6))*1.17,z+.47,1.01,.89,.62,books);
    spine.visible=false;
    return spine;
  });
  const panel=canvasPanel(books,{x,y:2.63,z:z+.86,w:7.27,h:4.68,pixels:1536,paint(ctx,w,h){
    ctx.clearRect(0,0,w,h);
    const cellW=w/6,cellH=h/4;
    displayed.forEach((word,i)=>{
      const cx=(i%6)*cellW,cy=Math.floor(i/6)*cellH;
      ctx.fillStyle='#4b565e';ctx.fillRect(cx+cellW*.08,cy+cellH*.18,cellW*.89,cellH*.77);
      ctx.fillStyle=colors[i%colors.length];ctx.fillRect(cx+cellW*.07,cy+cellH*.14,cellW*.86,cellH*.76);
      ctx.fillStyle='#fff5d9';ctx.fillRect(cx+cellW*.115,cy+cellH*.23,cellW*.76,cellH*.55);
      textLine(ctx,word,cx+cellW*.495,cy+cellH*.5,cellW*.66,Math.floor(cellW*.25),'#21445d');
      ctx.fillStyle='#527586';ctx.fillRect(cx+cellW*.4,cy+cellH*.81,cellW*.19,cellH*.027);
    });
    if(!displayed.length){
      ctx.fillStyle='#f9e1b9';ctx.fillRect(w*.21,h*.4,w*.58,h*.17);
      textLine(ctx,'Your saved words go here',w*.5,h*.49,w*.53,w*.055,'#21445d');
    }
  }});
  let signature=null;
  return words=>{
    const next=JSON.stringify(words);
    if(next===signature)return;
    signature=next;displayed=words;
    volumes.forEach((book,i)=>{book.visible=i<words.length;});
    panel?.redraw();
  };
}

function wardrobe({house,box,orb,board}){
  const {x,z,width:w,depth}=WARDROBE;
  const g=new THREE.Group();
  g.position.set(x,0,z);
  g.rotation.y=WARDROBE.yaw;
  g.name='right-facing wardrobe';
  house.add(g);
  box(0xc598e7,0,2.05,0,w,4.1,depth,g);
  box(0xf9acc7,0,.24,0,w+.21,.41,depth+.16,g);
  box(0xffcc8c,0,4.08,0,w+.21,.26,depth+.16,g);
  for(const side of [-1,1]){
    const panelX=side*1.01;
    box(side<0?0xffa5bd:0xbde6ef,panelX,2.07,1.064,1.9,3.32,.125,g);
    box(side<0?0xffc0cc:0xd3f3f2,panelX,2.22,1.14,1.54,2.48,.049,g);
    orb(0xffcd62,side*.3,1.95,1.25,.13,.14,.085,g);
  }
  for(const side of [-1,1]){
    orb(0xbb82d8,side*1.30,4.38,-.12,.56,.72,.48,g);
    orb(0xf5aacd,side*1.30,4.45,.30,.32,.45,.09,g);
    orb(0x493d69,side*.92,2.91,1.21,.13,.18,.065,g);
    orb(0xff939c,side*1.22,2.65,1.21,.25,.11,.045,g);
  }
  board('Wardrobe',0,4.51,1.04,3.2,g);
}

function bedroom({house:g,night,box,cyl,orb,board}){
  const {x,z}=BED;
  box(0x9bb9ec,x,1.2,z-1.91,3.49,2.4,.27,g);
  for(const [dx,y,r] of [[-1.16,2.37,.58],[-.57,2.58,.71],[.23,2.77,.76],[1.1,2.39,.59]])
    orb(0xc0d9f6,x+dx,y,z-1.83,r,r*.7,.14,g);
  orb(0xffd46b,x+.16,2.78,z-1.65,.22,.23,.09,g);
  box(0xa9bcec,x,.38,z,3.49,.62,4.04,g);
  box(0xfff5dd,x,.72,z,3.31,.22,3.92,g);
  const baseSheet=new THREE.Group();g.add(baseSheet);
  box(0x88cfbc,x,.87,z+.44,3.32,.19,2.92,baseSheet);
  for(let i=0;i<6;i++)box(0xbde0d8,x,.978,z-.7+i*.46,3.22,.018,.1,baseSheet);
  orb(0xffeccc,x,.915,z-1.32,.97,.17,.55,g);
  box(0xf4adba,18.29,.57,-11.99,1.22,1.11,1.36,g);
  cyl(0x8a638d,18.29,1.47,-11.99,.085,.69,g);
  orb(0xffdb89,18.29,1.95,-11.99,.36,.35,.36,g);
  for(let i=0;i<9;i++)orb(0xffed9e,x-1.8+i*.45,3.05+(i%3)*.35,z-.93,.08,.08,.08,night);
  g.add(night);
  board('Bedroom',x,3.56,z-1.73,3.47,g);
  box(0xded5ee,x,.025,z+.5,4.75,.052,4.8,g);
  return baseSheet;
}

function mainDoor({house:g,box,orb}){
  const {width,height,z}=HOUSE_DOOR,x=ROOM.door[0];
  for(const side of [-1,1])box(PALE,x+side*(width/2+.082),height/2,z,.16,height+.09,.23,g);
  box(PALE,x,height+.05,z,width+.33,.15,.25,g);
  box(0xffdb96,x,.04,z+.08,width+.23,.055,.49,g);
  const hinge=new THREE.Group();
  hinge.position.set(x-width/2,0,z+.08);g.add(hinge);
  const leaf=box(0x61c3bd,width/2,height/2,0,width,height,.123,hinge);
  leaf.name='Main door leaf';
  const opaque=leaf.material,ghost=opaque.clone();
  const glow=new THREE.Group();glow.visible=false;g.add(glow);
  for(const side of [-1,1])box(0xffdfa0,x+side*(width/2+.017),height/2,z-.19,.043,height,.037,glow);
  box(0xffdfa0,x,height+.02,z-.19,width+.08,.045,.037,glow);
  hinge.userData.reveal=amount=>{
    leaf.material=amount>.015?ghost:opaque;
    ghost.transparent=true;ghost.opacity=1-.38*amount;ghost.depthWrite=false;
    leaf.castShadow=amount<.17;glow.visible=amount>.38;
  };
  for(const side of [-1,1]){
    orb(0xc9eff6,width/2,height*.70,.073*side,.38,.37,.027,hinge);
    orb(0xffce69,width-.32,height*.43,.095*side,.081,.079,.065,hinge);
  }
  return hinge;
}

function buildStorage({house,box,cyl,orb,board},rack){
  const toyGroup=stationGroup(house,TOYS,'toy cupboard'),toyX=0,toyZ=0;
  box(0xa7d7bd,toyX,2.01,toyZ-.84,5.38,4,.2,toyGroup);
  for(const side of [-1,1])box(0x76b8ac,toyX+side*2.65,2.01,toyZ,.18,4.03,1.76,toyGroup);
  for(const y of [.32,1.5,2.82,4.01])box(0xffd888,toyX,y,toyZ,5.38,.15,1.76,toyGroup);
  for(let i=0;i<3;i++)box([0xf1a3b9,0xa1d6eb,0xc5a7df][i],toyX+(i-1)*1.47,.8,toyZ+.3,1.21,.67,.8,toyGroup);
  board('Toy Cupboard',toyX,4.39,toyZ+.85,4.6,toyGroup);
  // A toy train silhouette frames the cupboard; bins and the two upper shelves remain usable.
  for(const x of [-1.86,1.86]){
    orb(0x405589,x,.38,.97,.41,.41,.13,toyGroup);
    orb(0xffc84c,x,.38,1.09,.20,.20,.06,toyGroup);
  }
  for(let i=0;i<7;i++)orb(i%2?0xffb74e:0xf87791,(i-3)*.80,4.75,-.04,.47,.26,.83,toyGroup);
  const toyStock=new THREE.Group();toyStock.name='Toys on the reading cupboard';toyGroup.add(toyStock);
  const label=new THREE.Group();label.position.set(17.25,6.66,13.75);label.rotation.y=Math.PI;rack.add(label);
  board('Furniture shelves',0,0,0,5.65,label);
  box(0x9a72ac,17.3,3.17,14.66,9.30,6.34,.18,rack);
  for(const x of [12.74,17.3,21.86])box(0xb685bb,x,3.17,14.08,.20,6.34,1.38,rack);
  for(const y of [.25,1.54,2.76,3.98,5.19,6.26]){
    box(0xffd494,17.30,y,14.04,9.32,.16,1.50,rack);
    box(0xedac77,17.30,y-.05,13.31,9.34,.18,.13,rack);
  }
  for(const y of [.64,1.93,5.56])for(let i=0;i<5;i++){
    box([0xefa6a8,0xa3d6c6,0xecca89][i%3],13.5+i*1.12,y,14.04,.74,.61,.78,rack);
    box(0xfff3d5,13.5+i*1.12,y+.07,13.63,.39,.13,.06,rack);
  }
  return toyStock;
}
import {quiltPattern} from './collections.js';
function homeInventoryViews(kit,toyStock,baseSheet,rooms,rack){
  const {house,box,cyl,orb}=kit;
  const dynamic=new THREE.Group();house.add(dynamic);
  const linens=new THREE.Group(),stock=new THREE.Group();rooms.bedroom.add(linens);rack.add(stock);
  let signature='';
  return state=>{
    const next=JSON.stringify([state.ownedItems,state.houseLayout,state.houseSheets,state.housePlush,state.playmatToys,state.playmatPositions,state.carriedToy,state.displayToy,state.displayFurniture]);
    if(next===signature)return;
    signature=next;
    for(const item of [...dynamic.children,...linens.children,...stock.children,...toyStock.children]){
      item.traverse(mesh=>{
        if(mesh.userData.homeDisposable)mesh.geometry.dispose();
        if(mesh.userData.homeMaterial)mesh.material.dispose();
      });
      item.removeFromParent();
    }
    for(const [id,p] of Object.entries(state.houseLayout||{})){
      const spot=slotById.get(p.slot);
      if(!spot||!HOME_ITEM.has(id)||state.playmatToys?.includes(id)||state.carriedToy===id)continue;
      const model=homeModel(id,{cube:box,cyl,orb});
      model.position.set(spot.x,0,spot.z);model.rotation.y=p.turn*Math.PI/2;dynamic.add(model);
    }
    const stored=(state.ownedItems||[]).filter(id=>['furniture','decoration'].includes(HOME_ITEM.get(id)?.kind)&&!state.houseLayout?.[id]&&!state.playmatToys?.includes(id)&&state.carriedToy!==id);
    const shelfPage=(ids,selected,capacity)=>{
      const index=ids.indexOf(selected);
      return Math.max(0,Math.floor((index<0?ids.length-1:index)/capacity));
    };
    const storagePage=shelfPage(stored,state.displayFurniture,36);
    stored.forEach((id,i)=>{
      const model=homeModel(id,{cube:box,cyl,orb});model.scale.setScalar(.21);
      model.position.set(13.28+(i%12)*.70,[2.86,4.10,5.29][Math.floor(i/12)%3],14.13);
      model.visible=Math.floor(i/36)===storagePage;model.rotation.y=Math.PI;stock.add(model);
    });
    const toys=(state.ownedItems||[]).filter(id=>HOME_ITEM.get(id)?.kind==='toy'&&!(state.playmatToys||[]).includes(id)&&state.carriedToy!==id);
    const toyPage=shelfPage(toys,state.displayToy,6);
    toys.forEach((id,i)=>{
      const toy=homeModel(id,{cube:box,cyl,orb});toy.scale.setScalar(1.12);
      toy.visible=Math.floor(i/6)===toyPage;
      toy.position.set((i%3-1)*1.56,i%6<3?1.59:2.92,.16);
      toyStock.add(toy);
    });
    const sheet=state.carriedToy===state.houseSheets||state.playmatToys?.includes(state.houseSheets)?null:HOME_ITEM.get(state.houseSheets);
    baseSheet.visible=!sheet;
    if(sheet){
      const group=new THREE.Group();linens.add(group);
      const {x,z}=BED;
      const color=new THREE.Color(sheet.color).getHex();
      box(color,x,.87,z+.44,3.32,.19,2.92,group);
      if(sheet.design){
        const pattern=new THREE.Group();pattern.position.set(x,.978,z+.44);group.add(pattern);
        quiltPattern(sheet,(...args)=>box(...args,pattern),(...args)=>orb(...args,pattern));
      }else if(sheet.id==='sheets-berry'){
        for(let i=0;i<7;i++)box(0xffe6c9,x,.974,z-.72+i*.36,3.12,.014,.11,group);
      }else for(let i=0;i<16;i++){
        const color=sheet.id==='sheets-stars'?0xffdf87:0xc3eff0;
        const width=sheet.id==='sheets-stars'?.083:.2;
        orb(color,x-1.1+i%4*.73,.974,z-.58+Math.floor(i/4)*.61,width,.011,.065,group);
      }
    }
    if(HOME_ITEM.get(state.housePlush)?.kind==='plush'){
      const toy=homeModel(state.housePlush,{cube:box,cyl,orb});
      toy.position.set(BED.x+1.06,1.01,BED.z-.92);toy.rotation.y=-.24;
      linens.add(toy);
    }
  };
}
export function buildHouseInterior({house,night,cube:box,cyl,orb,figure,portrait}){
  const board=(name,x,y,z,w,g)=>plaque(g,name,x,y,z+.02,w,w<1.7?.32:.65,true);
  const kit={house,night,box,cyl,orb,board,figure,portrait};
  const {back,front,left,right,ceiling:height}=SHELL;
  const mid=(front+back)/2,depth=front-back,width=right-left;
  const walls={};
  function wall(name){
    const g=new THREE.Group();g.name='house '+name;
    walls[name]=g;house.add(g);return g;
  }
  const backWall=wall('back'),frontWall=wall('front'),leftWall=wall('left'),rightWall=wall('right');
  const floor=box(0x3b4169,0,-.15,mid,width+.32,.30,depth+.32,house);
  box(0xc7e3e6,0,height/2,back,width,height,.25,backWall);
  box(0x769ac1,0,.69,back+.17,width,1.38,.13,backWall);
  box(PALE,0,1.4,back+.19,width,.12,.15,backWall);
  const gap=HOUSE_DOOR.width+.2,half=(width-gap)/2;
  for(const side of [-1,1]){
    const x=side*(gap/2+half/2);
    box(0xd3e8e6,x,height/2,front,half,height,.24,frontWall);
    box(0x8585ab,x,.44,front-.16,half,.88,.08,frontWall);
  }
  const above=height-HOUSE_DOOR.height;
  box(0xd3e8e6,0,HOUSE_DOOR.height+above/2,front,gap,above,.242,frontWall);
  for(const [x,side] of [[left,leftWall],[right,rightWall]]){
    box(0xcce1df,x,height/2,mid,.24,height,depth,side);
    box(0x8585ab,x+Math.sign(-x)*.16,.68,mid,.08,1.36,depth,side);
  }
  const ceiling=wall('ceiling');
  // Recessed crown rails and painted beadboard sit inside the existing wall trim.
  for(const [drop,thickness,depthIn,color] of [[.23,.17,.33,PALE],[.37,.09,.28,0xe4af62],[.47,.07,.23,0xffefc6]]){
    box(color,0,height-drop,back+.12,width,thickness,depthIn,backWall);
    box(color,0,height-drop,front-.12,width,thickness,depthIn,frontWall);
    for(const [x,side] of [[left,leftWall],[right,rightWall]]){
      box(color,x-Math.sign(x)*.12,height-drop,mid,depthIn,thickness,depth,side);
    }
  }
  for(const [x,side] of [[left,leftWall],[right,rightWall]]){
    const edge=x-Math.sign(x)*.21;
    for(let z=back+.4;z<front-.2;z+=.65)box(0xaaaacb,edge,.7,z,.035,1.16,.045,side);
    box(PALE,edge,1.34,mid,.12,.1,depth,side);
    box(0xffdfa3,edge,.13,mid,.13,.16,depth,side);
  }
  box(0xeee9d9,0,height,mid,width+.25,.26,depth+.25,ceiling);
  const light=new THREE.PointLight(0xffedd2,48,25,2);
  light.position.set(-4.8,height-.66,1.2);house.add(light);
  for(const [name,surface] of Object.entries(walls)){
    surface.traverse(node=>{if(node.isMesh)node.castShadow=false;});
    if(name==='ceiling')surface.userData.enclosed=true;
  }
  // A round picture window sits over the street door, opposite the four room doors.
  const window=orb(0xa6e2e6,0,5.99,front-.22,.99,.99,.10,frontWall);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(1.03,.12,10,40),new THREE.MeshStandardMaterial({color:0xffba6d}));
  rim.position.set(0,5.99,front-.32);frontWall.add(rim);
  for(const side of [-1,1]){
    box(PALE,side*(right-.17),1.40,mid,.13,.12,depth,side<0?leftWall:rightWall);
    box(0xffdc99,side*(right-.18),.14,mid,.18,.23,depth,side<0?leftWall:rightWall);
  }
  const refreshPosters=videoMural(kit.house);
  const sceneryCurtain=decorateMusicRoom(kit,SHELL);
  const camp=furnishCampLivingRoom(kit,SHELL);
  camp.window=sceneryCurtain;
  const suite=makeRoomDoors(kit);
  finishHomeDepth(house,'hall',SHELL,floor,suite.doors.hall);
  wardrobe({...kit,house:suite.groups.bedroom});
  const refreshCabinet=displayCabinet(kit);
  const rack=new THREE.Group();rack.name='Tall six-level furniture shelf';rack.position.set(10.10,0,27.10);rack.rotation.y=Math.PI/2;suite.groups.storage.add(rack);
  const baseSheet=bedroom({...kit,house:suite.groups.bedroom}),toyStock=buildStorage({...kit,house:suite.groups.reading},rack);
  // Each threshold carries the colour of the room beyond its door.
  for(const station of hallDoors){
    const key=station.id.slice(5),color=suite.doors.hall.find(d=>d.userData.homeDoorKey===key).userData.trimColor;
    const x=station.point[0],z=SHELL.back+1.37;
    orb(color,x,.030,z,1.58,.027,.79,house);
    orb(PALE,x,.050,z,1.30,.015,.56,house);
    for(let i=-1;i<=1;i++)orb(color,x+i*.38,.067,z,.09,.012,.09,house);
  }
  const door=mainDoor(kit);
  box(0xc5e5df,0,HOUSE_DOOR.height/2,front+.22,HOUSE_DOOR.width+.2,HOUSE_DOOR.height+.014,.14,frontWall);
  const updateShelf=wordLibrary({...kit,house:suite.groups.reading});
  const updateInventory=homeInventoryViews(kit,toyStock,baseSheet,suite.groups,rack);
  baseSheet.traverse(node=>{
    if(!node.isMesh)return;
    node.material=node.material.clone();
    node.material.bumpMap=detailTexture('cloth');node.material.bumpScale=.024;node.material.roughness=.91;
  });
  const starter=buildStarterFurniture(house,suite.groups.storage,box);
  const dining=buildHomeDining(house);
  dining.place(-7.5,6.1);
  return {suite,camp,starter,dining,window,door,updateShelf,refreshPosters,refreshCabinet,updateInventory};
}

export function showcaseCameraGoal(position,look,aspect,fov,orbit){
  look.set(SHOWCASE.x,2.11,SHOWCASE.z+.27);
  const halfFov=Math.tan(THREE.MathUtils.degToRad(fov)*.5);
  const fit=Math.max(4.67/(2*halfFov),SHOWCASE.width*1.20/(2*halfFov*aspect));
  const distance=fit*THREE.MathUtils.clamp(orbit.zoom,.91,1.28);
  const yaw=THREE.MathUtils.clamp(orbit.yaw,-.38,.38);
  position.set(look.x+Math.sin(yaw)*distance,2.60+
    THREE.MathUtils.clamp(orbit.pitch,-.23,.23)*distance,look.z+Math.cos(yaw)*distance);
  clampHouseCamera(position);
}

// Turn toward the entrance along the room's open center, without crossing the camera target.
const doorCameraPosition=new THREE.Vector3(-1.22,3.58,3.7);
const doorCameraLook=new THREE.Vector3(0,2.1,HOUSE_DOOR.z-.16);
const forwardScratch=new THREE.Vector3(),entryForward=new THREE.Vector3().subVectors(doorCameraLook,doorCameraPosition);
export function entranceCameraGoal(position,look,progress){
  const original=forwardScratch.subVectors(look,position);
  const startYaw=Math.atan2(original.x,original.z),endYaw=Math.atan2(entryForward.x,entryForward.z);
  const turn=Math.atan2(Math.sin(endYaw-startYaw),Math.cos(endYaw-startYaw));
  const yaw=startYaw+turn*progress;
  const span=THREE.MathUtils.lerp(Math.hypot(original.x,original.z),Math.hypot(entryForward.x,entryForward.z),progress);
  const rise=THREE.MathUtils.lerp(original.y,entryForward.y,progress);
  position.lerp(doorCameraPosition,progress);
  position.x-=Math.sin(Math.PI*progress)*1.45;
  look.set(position.x+span*Math.sin(yaw),position.y+rise,position.z+span*Math.cos(yaw));
}
