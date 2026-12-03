import {makeRoomDoors,hallDoors} from './home-rooms.js?v=112';
import {PLAYMAT_BLOCKS,ROUTINE_BLOCKS} from './schoolbus/layout.js?v=109';
import {detailTexture} from './graphics.js?v=104';
import {HOME_ITEM,slotById} from './home-goods.js?v=109';
import {homeModel} from './home-models.js?v=104';
import * as THREE from './assets/three.module.js';

const SHELL={left:-13.9,right:13.9,back:-7.60,front:10.12,ceiling:8.13};
const EDGE={left:-13.52,right:13.52,back:-7.22,front:9.74};
const NOTES={x:12.38,z:1.7,yaw:-Math.PI/2};
const WARDROBE={x:8.65,z:-5.3,width:4.55,depth:2.06,yaw:Math.PI/2};
const LIBRARY={x:.2,z:-11.55,yaw:0};
const TOYS={x:-12.66,z:2.65,yaw:Math.PI/2};
const BED={x:15.45,z:-10.56};
const CABINET_X=0;
const PEN={left:-7.3,right:7.3,back:-3.8,front:7.4,gap:1.52};
const fenceMargin=.29;
export const ROOM = {
  start:[0,8.35], door:[0,9.28], corner:[10.36,-4.2], bed:[BED.x,BED.z+2.7],
  sleepStart:[BED.x,.2], mat:[0,(PEN.back+PEN.front)/2],
};
export const HOUSE_STATIONS = [
  ...hallDoors,
  {area:'wash',id:'toilet',name:'Toilet',action:'Go weewee',point:[-6.4,1.1]},
  {area:'bedroom',id:'nap',name:'Bed',action:'Take a nap',point:ROOM.bed},
  {id:'exit',name:'Main Door',action:'Open the main door',point:ROOM.door},
  {id:'activities',name:'Activity Corner',action:'Choose a story',point:ROOM.corner},
  {id:'computer',name:'Parent Notes',action:'Read parents’ notes',point:[NOTES.x-2.48,NOTES.z]},
  {area:'bedroom',id:'wardrobe',name:'Wardrobe',action:'Change accessories',point:[WARDROBE.x+2.57,WARDROBE.z]},
  {area:'reading',id:'bookshelf',name:'Word Library',action:'Read saved words',point:[LIBRARY.x,LIBRARY.z+2.48]},
  {id:'cabinet',name:'Figure Cabinet',action:'Change character',point:[CABINET_X,-4.91]},
  {id:'playmat',name:'Toy Playmat',action:'Play on the mat',point:ROOM.mat},
  {id:'toy-cupboard',name:'Toy Cupboard',action:'See your toys',point:[TOYS.x+2.55,TOYS.z]},
  {area:'storage',id:'store-room',name:'Store Room',action:'Arrange the house',point:[17.1,3.45]},
];
const PALE=0xfff8e9, INK=0x244963, WOOD=0xffcf85;
export const PLAY_MAT_COLOR=0xeae5d9;
export const HOUSE_DOOR={width:3.4,height:4.4,z:SHELL.front};
const HOUSE_BLOCKS=[
  [11.74,13.72,-7.27,-1.13], [CABINET_X-3.19,CABINET_X+3.19,SHELL.back+.12,SHELL.back+1.99],
  [-13.77,-11.57,TOYS.z-2.86,TOYS.z+2.86],
  ...hallDoors.map(d=>[d.point[0]-1.65,d.point[0]+1.65,SHELL.back+.06,SHELL.back+1.10]),
  [NOTES.x-1.41,NOTES.x+1.41,NOTES.z-2.05,NOTES.z+2.05],
  [NOTES.x-2.87,NOTES.x-1.63,NOTES.z+.36,NOTES.z+1.63],
  [-13.58,-11.12,-3.91,-.59], ...PLAYMAT_BLOCKS,ROUTINE_BLOCKS[0],
];

export const HOUSE_CAMERA_ZOOM=.58;
export function clampHouseCamera(position){
  position.x=THREE.MathUtils.clamp(position.x,SHELL.left+.4,SHELL.right-.4);
  position.y=THREE.MathUtils.clamp(position.y,1.25,SHELL.ceiling-.48);
  position.z=THREE.MathUtils.clamp(position.z,SHELL.back+.41,SHELL.front-.41);
  return position;
}

export function canWalkInHouse(x,z,placed=[]){
  return x>EDGE.left&&x<EDGE.right&&z>EDGE.back&&z<EDGE.front
    && ![...HOUSE_BLOCKS,...placed].some(([left,right,back,front])=>x>left&&x<right&&z>back&&z<front);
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
function posterFrame({house,box,orb},x,y,z,color,mat){
  box(color,x,y,z,5.56,3.45,.23,house);
  for(const dx of [-2.55,2.55])for(const dy of [-1.49,1.49])
    orb(0xffd15a,x+dx,y+dy,z+.15,.17,.17,.09,house);
  let image;
  const panel=canvasPanel(house,{x,y,z:z+.126,w:5.13,h:3.06,pixels:1024,paint(ctx,w,h){
    ctx.fillStyle=mat;ctx.fillRect(0,0,w,h);
    if(!image)return;
    const width=image.naturalWidth,height=image.naturalHeight;
    const scale=Math.min(w*.94/width,h*.93/height);
    ctx.drawImage(image,(w-width*scale)/2,(h-height*scale)/2,width*scale,height*scale);
  }});
  return poster=>{image=poster;panel?.redraw();};
}
function posterWall(kit){
  const frames=[];
  for(const side of [-1,1]){
    for(const [i,z] of [-5.34,.62,6.55].entries()){
      const mount=new THREE.Group();mount.name='Framed story print';
      mount.position.set(side*(SHELL.right-.18),5.98,z);mount.rotation.y=-side*Math.PI/2;
      mount.scale.setScalar(.69);kit.house.add(mount);
      frames.push(posterFrame({...kit,house:mount},0,0,0,[0xf49c7c,0x78cfc0,0xd2a0e3][i],'#fff4dd'));
    }
  }
  let previous=[],revision=0;
  return async()=>{
    const next=pickHousePosters(previous);
    const current=++revision;
    previous=next;
    if(typeof Image==='undefined')return;
    const pictures=await Promise.all(next.map(path=>loadPoster(path).catch(()=>null)));
    if(current===revision)pictures.forEach((picture,i)=>{if(picture)frames[i](picture);});
  };
}

function playArea(){/* Exact Schoolbus playmat surface, fences and props are attached by SchoolWorld. */}

function activityCorner({house:g,box,cyl,orb,board}){
  const x=0,z=0;
  box(0xdf9c76,x,.69,z,5.85,1.35,1.48,g);
  box(0xffd39f,x,1.42,z,6.05,.19,1.6,g);
  for(let i=0;i<5;i++)box([0xea655f,0xffc345,0x69c997,0x63bad7,0xa984d9][i],x-1.76+i*.62,1.82,z,.4,.73,.34,g);
  for(const offset of [-2.56,2.56])box(PALE,x+offset,2.65,z-.54,.115,2.44,.19,g);
  for(let i=0;i<10;i++){
    const s=x-2.48+i*.55;
    box(i%2?0xffdf95:0xfff6da,s,3.49,z-.15,.55,.1,1.48,g).rotation.x=.28;
    cyl(i%2?0xffdf95:0xfff6da,s,3.2,z+.53,.275,.19,g);
  }
  board('Activity Corner',x,2.6,z+.26,4.69,g);
  orb(0xf5a558,x+1.72,1.76,z,.36,.23,.29,g);
}

function displayCabinet({house,box,cyl,orb,board,figure,portrait}){
  const g=new THREE.Group();g.name='Sesame Street figure cabinet';house.add(g);
  const x=CABINET_X,z=SHELL.back+1.10,w=6.05;
  box(0x88db9c,x,2.67,z-.83,w,5.33,.2,g);
  box(0xf2a9bf,x,.31,z,w,.57,1.59,g);
  box(0xffd679,x,5.17,z,w,.34,1.65,g);
  for(const side of [-1,1]){
    box(0x82c9c1,x+side*w/2,2.67,z,.19,5.34,1.65,g);
    box(PALE,x+side*w/2,2.70,z+.84,.09,4.53,.08,g);
    for(let j=0;j<4;j++)orb(0xffdb7d,x+side*(w/2-.11),.8+j*1.16,z+.905,.09,.09,.045,g);
  }
  for(const y of [.68,2.81])box(0xffedb6,x,y,z,w,.14,1.6,g);
  // A little puppet theatre: scalloped valance, stage lights and a ruby proscenium.
  for(let i=0;i<9;i++)orb(i%2?0xffb55e:0xec6684,x+(i-4)*.67,5.11,z+.82,.37,.29,.13,g);
  for(const side of [-1,1])box(0xdb597c,x+side*2.98,2.83,z+.79,.22,4.56,.23,g);
  const glazing=new THREE.Mesh(new THREE.PlaneGeometry(w-.17,4.43),
    new THREE.MeshBasicMaterial({color:0xccf9fa,transparent:true,opacity:.075,depthWrite:false,side:THREE.DoubleSide}));
  glazing.position.set(x,2.83,z+.86);g.add(glazing);
  board('Figure Cabinet',x,5.63,z+.837,4.55,g);
  const display=new THREE.Group();display.name='cabinet collectibles';g.add(display);
  const models=new Map(),pedestals=[];
  const colors=[0xf4a5b3,0x92c9e6,0xf7c969,0xb4a2d6];
  for(let i=0;i<8;i++){
    const px=x+(i%4-1.5)*1.43,py=(i<4?.78:2.91);
    const plinth=i%2?box(colors[i%4],px,py,z+.08,.91,.19,.86,g)
      :cyl(colors[i%4],px,py,z+.08,.49,.19,g);
    plinth.name='collectible display base';
    const tag=canvasPanel(g,{x:px,y:py-.12,z:z+.886,w:1.26,h:.27,pixels:384,paint(ctx,cw,ch){
      ctx.fillStyle='#fff1ca';ctx.fillRect(0,0,cw,ch);
      textLine(ctx,pedestals[i]?.name??'',cw/2,ch*.53,cw*.91,Math.floor(ch*.58),'#305965');
    }});
    pedestals.push({x:px,y:py+.105,tag,name:''});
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
        model.scale.setScalar(name==='Snuffleupagus'?size*.66:size);
        model.position.set(pedestal.x,pedestal.y,z-.09);
        model.rotation.y=(i%4-1.5)*-.13;
        model.userData.collectibleKind=kind;display.add(model);
        return;
      }
      portrait(name).then(art=>{
        if(current!==revision)return;
        const height=kind==='medallion'?size*1.57:size*2.42;
        const width=Math.min(1.14,height*art.aspect);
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
function computerDesk({house,box,orb,board}){
  const g=stationGroup(house,NOTES,'notes desk'),x=0,z=0;
  box(0xffca71,x,1.48,z,3.91,.25,2.65,g);
  for(const dx of [-1.72,1.72])box(0x95cce1,x+dx,.74,z,.43,1.45,2.03,g);
  for(let i=0;i<2;i++){
    box(0xbee0df,x+1.72,.5+i*.54,z+1.05,.45,.42,.08,g);
    orb(0xf5d59e,x+1.72,.5+i*.54,z+1.11,.09,.055,.07,g);
  }
  box(INK,x,2.81,z-.55,3.45,2.04,.19,g);
  box(0x94d9f3,x,2.81,z-.43,3.18,1.78,.075,g);
  box(INK,x,1.82,z-.53,.25,.55,.22,g);
  box(PALE,x,1.63,z-.55,1.35,.11,.68,g);
  box(PALE,x-.23,1.63,z+.53,1.97,.1,.64,g);
  for(let row=0;row<3;row++)for(let i=0;i<10;i++)box(0x526f79,x-1.07+i*.185,1.69,z+.37+row*.15,.13,.045,.101,g);
  orb(PALE,x+1.12,1.65,z+.58,.22,.08,.28,g);
  box(0xd48d78,x+1.68,2.03,z-.27,.54,.91,.61,g);
  box(0xffc993,x+.97,.77,z+2.26,1.18,.17,1.03,g);
  for(const dx of [-.42,.42])for(const dz of [-.33,.33])box(0xb47859,x+.97+dx,.38,z+2.26+dz,.105,.76,.105,g);
  board('Parent Notes',x,4.25,z-.43,3.78,g);
  canvasPanel(g,{x,y:2.81,z:z-.382,w:3.14,h:1.74,paint(ctx,w,h){
    ctx.fillStyle='#153d55';ctx.fillRect(0,0,w,h);
    for(const [i,c] of ['#ffb6c2','#ffd47e','#9ad9c2'].entries()){
      ctx.fillStyle=c;ctx.fillRect(w*.19,h*(.16+i*.12),w*(.62-i*.11),h*.054);
    }
    textLine(ctx,'Read parents’ notes',w/2,h*.7,w*.86,w*.085,'#fff7d7');
  }});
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
  box(0x61c3bd,width/2,height/2,0,width,height,.123,hinge);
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
  const label=new THREE.Group();label.position.set(17.25,3.78,13.75);label.rotation.y=Math.PI;rack.add(label);
  board('Store Room',0,0,0,3.15,label);
  box(0xc69edf,17.26,1.54,14.39,3.33,3.01,.8,rack);
  for(const y of [.3,1.34,2.45])box(0xffd494,17.26,y,14.13,3.43,.13,1.13,rack);
  for(let i=0;i<3;i++)box([0xe79bad,0x94cec7,0xf6c679][i],16.3+i*.94,.59,14.1,.71,.5,.71,rack);
  const pill=cyl(0xffd489,17.1,.065,11.5,1.05,.06,rack);pill.scale.z=.73;
  for(const x of [16.51,17.03,17.55])orb(0xf7aecc,x,2.95,14.06,.2,.14,.15,rack);
  return TOYS;
}
function homeInventoryViews(kit,toysAt,baseSheet,rooms,rack,sofa){
  const {house,box,cyl,orb}=kit;
  const dynamic=new THREE.Group();house.add(dynamic);
  const linens=new THREE.Group(),stock=new THREE.Group();rooms.bedroom.add(linens);rack.add(stock);
  let signature='';
  return state=>{
    const next=JSON.stringify([state.ownedItems,state.houseLayout,state.houseSheets,state.housePlush,state.playmatToys,state.playmatPositions,state.carriedToy]);
    if(next===signature)return;
    signature=next;
    sofa.visible=!Object.values(state.houseLayout||{}).some(item=>item.slot==='reading-left');
    for(const item of [...dynamic.children,...linens.children,...stock.children]){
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
    stored.forEach((id,i)=>{
      const model=homeModel(id,{cube:box,cyl,orb});model.scale.setScalar(.21);
      model.position.set(16+(i%5)*.62,i<5?1.43:2.54,14.03);
      model.rotation.y=Math.PI;stock.add(model);
    });
    const toys=(state.ownedItems||[]).filter(id=>HOME_ITEM.get(id)?.kind==='toy'&&!(state.playmatToys||[]).includes(id)&&state.carriedToy!==id);
    toys.forEach((id,i)=>{
      const toy=homeModel(id,{cube:box,cyl,orb});toy.scale.setScalar(1.12);
      toy.position.set(toysAt.x+.16,i<3?1.59:2.92,toysAt.z-(i%3-1)*1.56);
      toy.rotation.y=toysAt.yaw;
      dynamic.add(toy);
    });
    const sheet=state.carriedToy===state.houseSheets||state.playmatToys?.includes(state.houseSheets)?null:HOME_ITEM.get(state.houseSheets);
    baseSheet.visible=!sheet;
    if(sheet){
      const group=new THREE.Group();linens.add(group);
      const {x,z}=BED;
      const color=new THREE.Color(sheet.color).getHex();
      box(color,x,.87,z+.44,3.32,.19,2.92,group);
      if(sheet.id==='sheets-berry'){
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
  const board=(name,x,y,z,w,g)=>{
    const h=w<1.7?.32:.63;
    box(0xffd68f,x,y,z,w+.13,h+.12,.12,g);
    canvasPanel(g,{x,y,z:z+.067,w,h,paint(ctx,cw,ch){
      ctx.fillStyle='#225878';ctx.fillRect(0,0,cw,ch);
      textLine(ctx,name,cw/2,ch*.52,cw*.91,Math.floor(ch*.63),'#fff4d8');
    }});
  };
  const kit={house,night,box,cyl,orb,board,figure,portrait};
  const {back,front,left,right,ceiling:height}=SHELL;
  const mid=(front+back)/2,depth=front-back,width=right-left;
  const walls={};
  function wall(name){
    const g=new THREE.Group();g.name='house '+name;
    walls[name]=g;house.add(g);return g;
  }
  const backWall=wall('back'),frontWall=wall('front'),leftWall=wall('left'),rightWall=wall('right');
  box(0xf3c69e,0,-.15,mid,width+.32,.30,depth+.32,house);
  box(0xffe9bf,0,height/2,back,width,height,.25,backWall);
  box(0x6fc9bd,0,.69,back+.17,width,1.38,.13,backWall);
  box(PALE,0,1.4,back+.19,width,.12,.15,backWall);
  const gap=HOUSE_DOOR.width+.2,half=(width-gap)/2;
  for(const side of [-1,1]){
    const x=side*(gap/2+half/2);
    box(0xffddb2,x,height/2,front,half,height,.24,frontWall);
    box(0x79cbbf,x,.44,front-.16,half,.88,.08,frontWall);
  }
  const above=height-HOUSE_DOOR.height;
  box(0xffddb2,0,HOUSE_DOOR.height+above/2,front,gap,above,.242,frontWall);
  for(const [x,side] of [[left,leftWall],[right,rightWall]]){
    box(0xffe6be,x,height/2,mid,.24,height,depth,side);
    box(0x77c9bc,x+Math.sign(-x)*.16,.68,mid,.08,1.36,depth,side);
  }
  const ceiling=wall('ceiling');
  box(0xfff4de,0,height,mid,width+.25,.26,depth+.25,ceiling);
  // A daisy pendant repeats the soft rounded forms of the adjoining rooms.
  const lampY=height-.82;
  cyl(0xe7b16c,0,height-.29,.7,.06,.58,ceiling);
  for(let i=0;i<8;i++){
    const angle=i*Math.PI/4;
    const petal=orb(i%2?0xffc678:0xffdc91,Math.cos(angle)*.82,lampY,.7+Math.sin(angle)*.82,.65,.16,.34,ceiling);
    petal.rotation.y=-angle;
  }
  orb(PALE,0,lampY-.13,.7,.64,.24,.64,ceiling);
  const light=new THREE.PointLight(0xffefd3,32,25,2);
  light.position.set(0,lampY-.38,.7);house.add(light);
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
  // A scalloped gallery trim draws the eye along the row of coloured doors.
  for(let i=0;i<24;i++)orb([0xf3c594,0xbadfd1,0xf0ced2][i%3],-13.15+i*1.14,6.9,back+.21,.60,.32,.14,backWall);
  const refreshPosters=posterWall(kit);
  // The scalloped sofa fills an empty furnishing bay at child height.
  const sofa=stationGroup(house,{x:-12.44,z:-2.25,yaw:Math.PI/2},'Apricot sofa');
  box(0xd27860,0,.40,0,3.05,.6,1.5,sofa);
  for(const x of [-.92,0,.92])orb(0xf19c75,x,1.15,-.51,.65,.85,.31,sofa);
  for(const x of [-.69,.69]){
    orb(0xffbd8b,x,.76,.12,.76,.23,.67,sofa);
    const cushion=box(x<0?0x69c5bd:0xf4ca62,x,1.11,-.16,.70,.65,.23,sofa);
    cushion.rotation.z=x*.18;
  }
  for(const x of [-1.47,1.47])orb(0xf19c75,x,.83,0,.25,.43,.81,sofa);
  const suite=makeRoomDoors(kit);
  const activityBay=stationGroup(house,{x:12.72,z:-4.2,yaw:-Math.PI/2},'Story booth');
  activityCorner({...kit,house:activityBay});computerDesk(kit);
  wardrobe({...kit,house:suite.groups.bedroom});
  const refreshCabinet=displayCabinet(kit);
  const rack=new THREE.Group();rack.position.set(34.5,0,15.50);rack.rotation.y=Math.PI;suite.groups.storage.add(rack);
  const baseSheet=bedroom({...kit,house:suite.groups.bedroom}),toysAt=buildStorage(kit,rack);
  // Each threshold carries the colour of the room beyond its door.
  for(const station of hallDoors){
    const key=station.id.slice(5),color=suite.doors.hall.find(d=>d.userData.homeDoorKey===key).userData.trimColor;
    const x=station.point[0],z=SHELL.back+1.37;
    orb(color,x,.030,z,1.58,.027,.79,house);
    orb(PALE,x,.050,z,1.30,.015,.56,house);
    for(let i=-1;i<=1;i++)orb(color,x+i*.38,.067,z,.09,.012,.09,house);
  }
  // A sunrise crest above the display ties the four door colours together.
  for(const [i,c] of [0x26bfc6,0xed7c61,0x9474da,0xe9a44a].entries()){
    const bow=new THREE.Mesh(new THREE.TorusGeometry(1.39-i*.21,.10,10,36,Math.PI),new THREE.MeshStandardMaterial({color:c}));
    bow.position.set(0,6.05,back+.23);house.add(bow);
  }
  const door=mainDoor(kit);
  box(0x61c3bd,0,HOUSE_DOOR.height/2,front+.22,HOUSE_DOOR.width+.2,HOUSE_DOOR.height+.014,.14,frontWall);
  const updateShelf=wordLibrary({...kit,house:suite.groups.reading});
  const updateInventory=homeInventoryViews(kit,toysAt,baseSheet,suite.groups,rack,sofa);
  baseSheet.traverse(node=>{
    if(!node.isMesh)return;
    node.material=node.material.clone();
    node.material.bumpMap=detailTexture('cloth');node.material.bumpScale=.024;node.material.roughness=.91;
  });
  return {suite,window,door,updateShelf,refreshPosters,refreshCabinet,updateInventory};
}
