import {diningBlocks} from './home-dining.js?v=159';
import {townGrade} from './hillside-streets.js?v=156';
import {roomWalk} from './home-rooms.js?v=152';
import {buildCompactTown} from './compact-town.js?v=160';
import {KITE_KING} from './kite-and-king.js?v=148';
import {WEATHER} from './weather.js?v=145';
import {CHAPTER_INTROS} from './chapter-intros.js?v=148';
import {mainRoadRoute,onMainRoad} from './main-roads.js?v=156';
import {starterFurnitureBlocks,starterFurnitureState,livingRoomChairs} from './storage-furniture.js?v=129';
import {placedHouseBlocks} from './home-goods.js?v=160';
import * as THREE from './assets/three.module.js';

import {buildHouseInterior,canWalkInHouse,canPlaceRoomFurniture} from './town-house.js?v=160';
export {ROOM} from './town-house.js?v=160';
import {buildFantasyTown,townWaterBlocked} from './fantasy-town.js?v=160';
import {findWorldRoute} from './town-navigation.js?v=104';

export const TOWN_NAME = 'Sesame Street Town';
export const TOWN_LOOP = [-55,55];
export const HOME = {id:'house',name:'My House',icon:'🏠',swatch:'#ffca60',x:14,z:34,lane:44,
  doorZ:38.8,color:0xe85459,width:10,depth:8.8,district:'Friendship Harbour'};
const districts = [
  ['ball','Discovery Playroom','🔴','#ff995d',-48,-8,0xef654f,'rotunda','Discovery Quarter'],
  ['letters','Letter Garden','🌼','#fadc6c',-76,-65,0x73ae67,'garden','Enchanted Gardens'],
  ['phonics','Sound Safari Park','🎵','#70d59e',-42,-123,0x50a496,'garden','Adventure Heights'],
  ['body','Boogie Bandstand','🥁','#9bd6ff',38,-123,0x4389c9,'stage','Adventure Heights'],
  ['cat','Cat’s Hideaway','🐈','#eba7e9',-87,-8,0xb165aa,'rowhouse','Discovery Quarter'],
  ['wants','Little Playhouse','🍼','#ffb994',31,-8,0xf79353,'rowhouse','Discovery Quarter'],
  ['comparison','Abby’s Toy Theatre','🎠','#f3b0fc',58,-65,0xc852a2,'theatre','Enchanted Gardens'],
  ['mac-c9e229cf29d0c0d0','Rabbit’s Farm','🥕','#fdd26d',88,-123,0xe18a45,'barn','Adventure Heights'],
];
const facilities = [
  ['emporium','Sunny Day Store','🛍️','#e29a64',-27,68,0xdc8052,'store','Friendship Harbour','Shop for treats'],
  ['video-gallery','Video Gallery','🎬','#b5dcd9',-64,68,0x599ca7,'cinema','Friendship Harbour','Enter Video Gallery'],
  ['carousel','Rainbow Carousel','🎠','#ffc667',-62,38,0xe56e71,'carousel','Friendship Harbour','Spin the carousel'],
  ['cafe','Cookie Café','🍪','#ffb266',-29,38,0x427fc2,'cafe','Friendship Harbour','Ring the café bell'],
  ['bubble','Bubble Bay','🫧','#7ae1f5',65,38,0x4bbccc,'bubble','Friendship Harbour','Make bubbles'],
  ['library','Storybook Library','📚','#a9dfaa',82,-8,0x6c9b78,'library','Discovery Quarter','Open the storybook'],
  ['star','Starlight Dome','⭐','#e6bbff',-36,-65,0xa65bc6,'dome','Enchanted Gardens','Light the stars'],
  ['wheel','Skywheel','🎡','#a6e9ff',24,-65,0x4b97bb,'wheel','Enchanted Gardens','Spin the Skywheel'],
  ['train','Rainbow Station','🚂','#ffd88c',-88,-123,0xdd7970,'station','Adventure Heights','Send off the train'],
];
export const TOWN_SPINE = 5;
export const PLAY_LIMIT = 600000;
export const TRAVEL_TIME = 3000;
const dayFormat = new Intl.DateTimeFormat('en-CA',{
  timeZone:'Asia/Hong_Kong',year:'numeric',month:'2-digit',day:'2-digit',
});
export const playDay = (now = Date.now()) => dayFormat.format(now - 6 * 3600000);
export function playBudget(record, now = Date.now()) {
  const day = playDay(now);
  return {
    day,
    used: record?.day === day && Number.isFinite(record.used)
      ? Math.max(0,Math.min(PLAY_LIMIT,record.used)) : 0
  };
}
export function townDestinations(lessons) {
  const fixed = [...districts,...facilities].map(([id,name,icon,swatch,x,z,color,style,district,action])=>{
    x*=.5;z*=.5;const depth=style==='wheel'?7:9.4;
    return {id,name,icon,swatch,x,z,color,style,district,action,width:13.8,depth,lane:z+10,doorZ:z+depth/2+.55};
  });
  const extras = Object.keys(lessons).filter(id=>id.startsWith('mac-') && !fixed.some(place=>place.id===id));
  return [HOME,...fixed.filter(place=>place.action||lessons[place.id]),...extras.map((id,index)=>{
    const x = [-44,-27.5,-12.5,12.5,27.5,44][index%6], z = -90 - 18*Math.floor(index/6);
    const theme=id===WEATHER.id?{icon:'🌦️',swatch:'#a9d6d9',color:0x83bdc4,style:'garden'}:id===KITE_KING.id?{icon:'🪁',swatch:'#f7d989',color:0xdca454,style:'garden'}:{};
    return {id,name:CHAPTER_INTROS[id]?.title||lessons[id].title,icon:'📚',swatch:'#e6b6f8',x,z,lane:z+10,doorZ:z+5.25,
      color:0xaf7ac6,style:'rowhouse',district:'Storybook Village',width:11,depth:9.4,...theme};
  })];
}
export function townBounds(places) {
  return {left:-59,right:59,top:Math.min(-72.5,...places.map(p=>p.z-9)),bottom:52};
}
export function routeTo(start, destination, fromHome = false) {
  const end = [destination.x,destination.doorZ];
  if (!fromHome) return [start,end];
  return [start,[start[0],HOME.lane],[TOWN_SPINE,HOME.lane],
    [TOWN_SPINE,destination.lane],[destination.x,destination.lane],end];
}
export function routePoint(points, fraction) {
  const lengths = points.slice(1).map(([x,z],i)=>Math.hypot(x-points[i][0],z-points[i][1]));
  let remaining = lengths.reduce((a,b)=>a+b,0)*Math.max(0,Math.min(1,fraction));
  for (const [i,length] of lengths.entries()) {
    if (length && remaining <= length) {
      const [x,z] = points[i], [nx,nz] = points[i+1], along = remaining/length;
      return [x+(nx-x)*along,z+(nz-z)*along,Math.atan2(nx-x,nz-z)];
    }
    remaining -= length;
  }
  return [...points.at(-1),Math.PI];
}

export class TownWorld {
  constructor(scene, {cube,cyl,orb,figure,portrait}) {
    Object.assign(this,{cube,cyl,orb,scene,figure,portrait});
    this.house = new THREE.Group();
    this.street = new THREE.Group();
    this.night = new THREE.Group();
    this.route = new THREE.Group();
    this.water = [];
    this.kites = [];
    this.blocks = [];
    this.street.add(this.route);
    this.scene.add(this.house,this.street);
    const {suite,camp,starter,dining,window,door,updateShelf,refreshPosters,refreshCabinet,updateInventory}=buildHouseInterior(this);
    this.suite=suite;this.camp=camp;this.starter=starter;this.dining=dining;this.homeArea='hall';
    for(const group of Object.values(suite.groups)){group.visible=false;scene.add(group);}
    this.window=window;this.mainDoor=door;this.updateShelf=updateShelf;this.paintHouseInventory=updateInventory;
    this.houseObstacles=[];this.refreshPosters=refreshPosters;this.refreshCabinet=refreshCabinet;
    this.dayWindowMaterial=window.material;
    this.nightWindowMaterial=new THREE.MeshBasicMaterial({color:0x393867});
    this.hide();
  }
  syncHomeItems(state){
    const furnishing=starterFurnitureState(state);
    this.starter.sync(furnishing);
    this.storageObstacles=starterFurnitureBlocks(furnishing,true);
    const placed=[...placedHouseBlocks(state.houseLayout),...starterFurnitureBlocks(furnishing)];
    const diningSites=[[-7.5,6.1],[-6.3,5.7],[-8.3,-4.2],[-6,1.4],[-5,6.8]];
    const spot=diningSites.find(([x,z])=>diningBlocks(x,z).every(block=>canPlaceRoomFurniture(block,placed)));
    this.dining.root.visible=!!spot;
    if(spot)this.dining.place(...spot);
    this.livingChairs=[...(spot?this.dining.seats:[]),...livingRoomChairs(furnishing)];
    this.houseObstacles=[...placed,...(spot?this.dining.blocks:[])];
    this.paintHouseInventory(state);
  }
  buildStreet(places) {
    const sig = JSON.stringify(places);
    if(this.streetSignature === sig) return;
    this.streetSignature = sig;
    const s=this.street;
    this.clearGroup(this.route);
    const old=s.children.find(o=>o!==this.route);
    if(old) {this.clearGroup(old);old.removeFromParent();}
    const g=new THREE.Group();s.add(g);
    this.water=[];this.kites=[];this.blocks=[];
    this.facilityEffects=new Map();
    this.communityFixtures=[];
    this.bounds=townBounds(places);this.cameraBounds=new THREE.Box3(new THREE.Vector3(this.bounds.left,0,this.bounds.top),new THREE.Vector3(this.bounds.right,8,this.bounds.bottom));
    this.places=places;this.waterLanes=[...new Set(places.map(p=>p.lane))];this.routeCache=new Map();buildCompactTown(this,places,g,{spine:TOWN_SPINE,loop:TOWN_LOOP});
    this.blockGrid=new Map();
    for(const block of this.blocks)this.indexBlock(block);
  }
  indexBlock(block){
    for(let x=Math.floor(block[0]/12);x<=Math.floor(block[1]/12);x++)for(let z=Math.floor(block[2]/12);z<=Math.floor(block[3]/12);z++){
      const key=x+','+z;
      if(!this.blockGrid.has(key))this.blockGrid.set(key,[]);
      this.blockGrid.get(key).push(block);
    }
  }
  addStreetBlock(block){
    if(this.blocks.includes(block))return;
    this.blocks.push(block);
    if(this.blockGrid)this.indexBlock(block);
    this.routeCache?.clear();
  }
  findRoute(start,destination){const key=start.join(',')+':'+destination.id+':'+destination.x+':'+destination.lane+':'+destination.doorZ;if(this.routeCache?.has(key))return this.routeCache.get(key);const route=mainRoadRoute(start,destination,this.places,this.bounds,(x,z)=>this.canWalk(x,z,'town'));if(this.routeCache){if(this.routeCache.size>=32)this.routeCache.delete(this.routeCache.keys().next().value);this.routeCache.set(key,route);}return route;}
  onRoad(x,z){return onMainRoad(x,z,this.places);}
  useFacility(id, seconds) {
    const effect=this.facilityEffects.get(id);
    if(effect)effect.started=seconds;
  }
  batchStreet(group) {
    const buckets=new Map();
    for(const item of group.children) {
      if(!item.isMesh||item.material.map||item.userData.townAnimated)continue;
      const key=[item.geometry.id,item.material.id,item.castShadow,item.receiveShadow].join(':');
      if(!buckets.has(key))buckets.set(key,[]);
      buckets.get(key).push(item);
    }
    for(const items of buckets.values()) {
      if(items.length<3)continue;
      const first=items[0],batch=new THREE.InstancedMesh(first.geometry,first.material,items.length);
      items.forEach((item,index)=>{
        item.updateMatrix();batch.setMatrixAt(index,item.matrix);item.removeFromParent();
      });
      batch.castShadow=first.castShadow;batch.receiveShadow=first.receiveShadow;
      group.add(batch);
    }
  }
  clearGroup(group) {
    while(group.children.length) {
      const root=group.children.at(-1);
      root.traverse(o=>{
        if(o.isInstancedMesh)o.dispose();
        if(o.userData.privateGeometry)o.geometry.dispose();
        if(o.userData.townOwned) {o.geometry.dispose();o.material.dispose();}
        if(o.material?.map?.isCanvasTexture&&!o.userData.townSharedMaterial) {o.material.map.dispose();o.material.dispose();o.geometry.dispose();}
      });
      group.remove(root);
    }
  }
  showRoute(points) {
    this.clearGroup(this.route);
    if(points.length<2)return;
    const length=points.slice(1).reduce((n,[x,z],i)=>n+Math.hypot(x-points[i][0],z-points[i][1]),0);
    if(!length)return;
    for(let distance=.5;distance<length;distance+=.8){
      const [x,z]=routePoint(points,distance/length);
      this.cyl(0xffc547,x,townGrade(x,z)+.17,z,.13,.036,this.route).castShadow=false;
    }
    const shape=new THREE.Shape();
    shape.moveTo(0,-.55);shape.lineTo(.40,-.12);shape.lineTo(.16,-.12);shape.lineTo(.16,.48);
    shape.lineTo(-.16,.48);shape.lineTo(-.16,-.12);shape.lineTo(-.40,-.12);shape.closePath();
    const geometry=new THREE.ShapeGeometry(shape).rotateX(-Math.PI/2);
    const material=new THREE.MeshBasicMaterial({color:0xffdf24,side:THREE.DoubleSide,
      polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
    for(let distance=.8;distance<length;distance+=3){
      const [x,z,heading]=routePoint(points,distance/length);
      const arrow=new THREE.Mesh(geometry,material);
      arrow.position.set(x,townGrade(x,z)+.166,z);
      const dx=Math.sin(heading)*.4,dz=Math.cos(heading)*.4;
      const slope=townGrade(x+dx,z+dz)-townGrade(x-dx,z-dz);
      arrow.rotation.set(-Math.atan2(slope,.8),heading,0,'YXZ');
      arrow.name='Yellow route direction';
      this.route.add(arrow);
    }
    this.batchStreet(this.route);
    const owner=this.route.children.find(item=>item.geometry===geometry);
    if(owner)owner.userData.townOwned=true;
    else{geometry.dispose();material.dispose();}
  }
  drawWindowView(renderer, time, reduced) {
    const slot=this.camp.window;
    if(!slot.target){
      slot.target=new THREE.WebGLRenderTarget(672,712);
      slot.camera=new THREE.PerspectiveCamera(54,672/712,.3,330);
      slot.sky=new THREE.Color(0xbde5f5);
      slot.fog=new THREE.Fog(slot.sky,81,170);
      slot.daylight=new THREE.Group();
      slot.daylight.name='Curtain-view sky and sunlight';
      const fill=new THREE.HemisphereLight(0xffefd7,0xaac0ca,1.64);
      const sun=new THREE.DirectionalLight(0xffddb5,2.38);
      sun.position.set(-25,42,49);
      sun.target.position.set(13,0,20);
      sun.castShadow=true;
      sun.shadow.mapSize.set(1024,1024);
      Object.assign(sun.shadow.camera,{left:-43,right:43,top:43,bottom:-43,near:.5,far:130});
      sun.shadow.camera.updateProjectionMatrix();
      sun.shadow.bias=-.00015;sun.shadow.normalBias=.09;
      sun.shadow.autoUpdate=false;
      slot.daylight.add(fill,sun,sun.target);
      slot.sun=sun;
      const cloudMaterial=new THREE.MeshBasicMaterial({color:0xfff9ee});
      const cloudPuff=new THREE.SphereGeometry(1,16,10);
      slot.clouds=[[-42,15,-58],[-9,15,-53],[21,21,-79]].map(([x,y,z],i)=>{
        const cloud=new THREE.Group();cloud.position.set(x,y,z);
        cloud.userData.startX=x;
        for(const [dx,dy,w,h] of [[-5,-.4,5.2,1.0],[-1,.1,5.1,1.65],[2.5,.75,3.8,1.48],[6,-.37,5.2,.95]]){
          const puff=new THREE.Mesh(cloudPuff,cloudMaterial);
          puff.position.set(dx,dy,0);puff.scale.set(w*(1+i*.12),h,2.1);
          cloud.add(puff);
        }
        slot.daylight.add(cloud);
        return cloud;
      });
      // Linear scene render, displayed behind the existing framed window.
      const screen=new THREE.Mesh(new THREE.PlaneGeometry(4.98,5.28),
        new THREE.MeshBasicMaterial({map:slot.target.texture}));
      screen.name='Live 3D view of the harbour streets';
      screen.position.set(0,3.02,.116);
      slot.root.add(screen);
    }
    const rebuild=slot.streetSignature!==this.streetSignature;
    if(!rebuild&&slot.lastTime!==undefined&&time>=slot.lastTime&&
       (reduced||time-slot.lastTime<.10))return;
    slot.lastTime=time;
    slot.streetSignature=this.streetSignature;
    const pan=reduced?0:THREE.MathUtils.smoothstep(time,.58,6.6);
    // A diagonal glide gives the near houses, bridge and distant rooftops different parallax.
    slot.camera.position.set(28-6.2*pan,23.5+1.6*pan,55-1.6*pan);
    slot.camera.lookAt(-1.6*pan,7.85,27.5);
    slot.clouds.forEach(cloud=>cloud.position.x=cloud.userData.startX+(reduced?0:pan*2.7));
    const visible=this.scene.children.filter(o=>o!==this.street).map(o=>[o,o.visible]);
    const oldStreet=this.street.visible,oldRoute=this.route.visible;
    const oldBackground=this.scene.background,oldFog=this.scene.fog,target=renderer.getRenderTarget(),tone=renderer.toneMapping;
    const shadowUpdate=renderer.shadowMap?.autoUpdate,shadowDirty=renderer.shadowMap?.needsUpdate;
    try{
      visible.forEach(([object])=>object.visible=false);
      this.scene.add(slot.daylight);
      this.street.visible=true;this.route.visible=false;
      this.scene.background=slot.sky;this.scene.fog=slot.fog;
      renderer.toneMapping=THREE.NoToneMapping;
      if(renderer.shadowMap){
        renderer.shadowMap.autoUpdate=false;
        renderer.shadowMap.needsUpdate=rebuild;
        slot.sun.shadow.needsUpdate=rebuild;
      }
      renderer.setRenderTarget(slot.target);
      renderer.render(this.scene,slot.camera);
    }finally{
      slot.daylight.removeFromParent();
      this.street.visible=oldStreet;this.route.visible=oldRoute;
      for(const [object,wasVisible] of visible)object.visible=wasVisible;
      this.scene.background=oldBackground;this.scene.fog=oldFog;
      renderer.toneMapping=tone;
      if(renderer.shadowMap){
        renderer.shadowMap.autoUpdate=shadowUpdate;
        renderer.shadowMap.needsUpdate=shadowDirty;
      }
      renderer.setRenderTarget(target);
    }
  }
  setHomeArea(key){
    this.homeArea=key;
    this.house.visible=key==='hall';
    for(const [id,group] of Object.entries(this.suite.groups))group.visible=id===key;
  }
  show(view,night=false) {
    this.setHomeArea(view==='house'&&night?'bedroom':'hall');
    this.house.visible=view==='house'&&!night;const ceiling=this.house.getObjectByName('house ceiling');if(ceiling)ceiling.visible=true; // Camera remains inside the complete room shell.

    this.street.visible=view==='town';
    this.night.visible=night;
    this.mainDoor.rotation.y=0;this.mainDoor.userData.reveal?.(0);
    this.window.material=night?this.nightWindowMaterial:this.dayWindowMaterial;
    this.scene.background.set(night?0x414265:view==='house'?0xd4edf4:0xb8d1e0);
    this.scene.fog.color.copy(this.scene.background);
    this.scene.fog.near=view==='house'?38:73;
    this.scene.fog.far=view==='house'?77:276;
  }
  hide() {this.setHomeArea('hall');this.house.visible=false;this.street.visible=false;}
  heightAt(x,z) {return townGrade(x,z);}
  canWalk(x,z,view) {
    if(view==='house'&&this.homeArea&&this.homeArea!=='hall')return roomWalk(this.homeArea,x,z,this.homeArea==='storage'?this.storageObstacles:undefined);
    if(view==='house')return canWalkInHouse(x,z,this.houseObstacles);
    const b=this.bounds,blockers=this.blockGrid?(this.blockGrid.get(Math.floor(x/12)+','+Math.floor(z/12))||[]):this.blocks;
    return x>b.left&&x<b.right&&z>b.top&&z<b.bottom
      && !townWaterBlocked(x,z,this.places||[],this.waterLanes)
      && !blockers.some(([l,r,t,d])=>x>l&&x<r&&z>t&&z<d);
  }
  tick(seconds,reduced) {
    this.townWater?.(seconds,reduced);
    this.fantasyTick?.(seconds,reduced);
    for(const effect of this.facilityEffects.values()){
      const elapsed=seconds-effect.started;
      const progress=Math.min(1,Math.max(0,elapsed/effect.duration));
      effect.update(reduced?(elapsed<=effect.duration?1:0):progress,elapsed,reduced);
    }
    if(reduced)return;
    for(const [i,{dot,x,y,z,radius}] of this.water.entries()) {
      const u=(seconds*.73+i*.163)%1,a=i*2.4;
      dot.position.set(x+Math.cos(a)*u*radius,y+Math.sin(u*Math.PI)*(1.65+radius*.36),z+Math.sin(a)*u*radius);
    }
    this.kites.forEach((kite,i)=>{kite.position.y=kite.userData.baseY+Math.sin(seconds*1.4+i)*.38;});
  }
}


export const TOWN_TURN_DELAY = 1.5;
const wrappedAngle=(angle)=>Math.atan2(Math.sin(angle),Math.cos(angle));

export class TownCameraHeading{
  reset(heading){
    this.heading=heading;
    this.turnAge=0;
  }
  update(facing,elapsed,blend){
    if(this.heading===undefined){this.reset(facing);return;}
    const offset=wrappedAngle(facing-this.heading);
    if(Math.abs(offset)<.015){
      if(this.turnAge>=TOWN_TURN_DELAY)this.heading=facing;
      this.turnAge=0;
      return;
    }
    this.turnAge=Math.min(TOWN_TURN_DELAY,this.turnAge+elapsed);
    if(this.turnAge>=TOWN_TURN_DELAY)this.heading+=offset*blend;
  }
}
