import {SchoolTHREE as T, schoolMaterial as M, schoolBox} from './schoolbus/core.js?v=104';
import {findWorldRoute} from './town-navigation.js?v=104';
import {parkKit} from './schoolbus/park-kit.js?v=104';

export const PARK_LINES={
 sunday:'Today is Sunday! We can go to the park and play together.',
 welcome:'Which way shall we go? Try a slide, the trampoline, or the animal games.',
 home:'That was lovely, my little one. Let us go home together.',
};
export function chooseParkDay(day,random=Math.random){
  return day.parkSunday ??= random()<.20;
}

const green=0x9fc734, orange=0xe36d37, gold=0xf3c746, post=0xe9e5cc, deck=0x4e5148;
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const walkingBounds={left:-27,right:27,top:-19,bottom:19};
const ease=t=>T.MathUtils.smoothstep(t,0,1);
export const PARK_PLAY_SECONDS=120;
const rideTiming={
  tube:{duration:2.85,covered:1.72,exit:1.72},
  open:{duration:3.55,covered:0,exit:2.65},
  leaf:{duration:3.05,covered:.95,exit:2.20}
};
export function parkTimeLeft(remaining,elapsed){
  return Math.max(0,remaining-Math.max(0,elapsed));
}
const palette=[0x9ec743,0xe1b484,0xadd648,0xd4a574];

function rubber(){
  const c=document.createElement('canvas');c.width=c.height=1024;
  const g=c.getContext('2d');
  g.fillStyle='#777d59';g.fillRect(0,0,1024,1024);
  for(const [color,x,y,rx,ry,angle] of [
    ['#9da645',350,601,570,231,-.62],['#718d63',747,363,445,220,-.68],
    ['#e7b63b',685,753,555,136,-.67],['#f1cb53',203,204,282,141,.25],
    ['#aa6650',529,1110,740,250,.08],
  ]){
    g.beginPath();g.ellipse(x,y,rx,ry,angle,0,Math.PI*2);g.fillStyle=color;g.fill();
  }
  for(let i=0;i<25;i++){
    g.fillStyle=i%3?'#d87642':'#f6ca56';
    g.beginPath();g.arc((71+i*137)%1024,(91+i*221)%1024,13+(i*13)%44,0,Math.PI*2);g.fill();
  }
  let seed=23;
  for(let i=0;i<28500;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const x=seed&1023,y=(seed>>>12)&1023;
    g.fillStyle=i%2?'#fef3d944':'#2e322e33';g.fillRect(x,y,1+i%3,1+i%2);
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
  return map;
}

function beam(group,a,b,r,color){
  const d=b.clone().sub(a);
  const mesh=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),8),M(color));
  mesh.position.copy(a).lerp(b,.5);
  mesh.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());
  mesh.castShadow=mesh.receiveShadow=true;group.add(mesh);return mesh;
}
function path(points){return new T.CatmullRomCurve3(points.map(p=>V(...p)),false,'centripetal');}
function slideSection(parent,curve,radius,closed=false){
  // A true hollow shell leaves a visible mouth and a trough that the player can ride.
  for(let strip=0;strip<6;strip++){
    const verts=[],ids=[],u0=strip/6,u1=(strip+1)/6,steps=8,sides=16;
    for(let i=0;i<=steps;i++){
      const u=T.MathUtils.lerp(u0,u1,i/steps),p=curve.getPointAt(u),t=curve.getTangentAt(u);
      const cross=V(t.z,0,-t.x).normalize(),up=t.clone().cross(cross).normalize();
      for(let j=0;j<=sides;j++){
        const a=closed?j/sides*Math.PI*2:-1.20+j/sides*2.4;
        const q=p.clone().addScaledVector(cross,Math.sin(a)*radius).addScaledVector(up,-Math.cos(a)*radius);
        verts.push(...q.toArray());
        if(i&&j){const v=i*(sides+1)+j;ids.push(v,v-1,v-sides-2,v,v-sides-2,v-sides-1);}
      }
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(ids);geo.computeVertexNormals();
    const mesh=new T.Mesh(geo,M(closed?palette[strip%4]:0xc79a68,{side:T.DoubleSide,roughness:.56}));
    mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);
  }
  for(const u of [0,.33,.66,1]){
    const ring=new T.Mesh(new T.TorusGeometry(radius,.077,8,32,closed?Math.PI*2:2.4),M(closed?0xcee285:0xf2d0a2));
    ring.position.copy(curve.getPointAt(u));
    ring.quaternion.setFromUnitVectors(V(0,0,1),curve.getTangentAt(u));
    if(closed)parent.add(ring);
  }
}
function houseTower(k,x,z,height,w=4,roof=true,entry=null){
  k.box(w,.28,w,x,height,z,deck);
  for(const a of [-1,1])for(const b of [-1,1]){
    const px=x+a*w*.46,pz=z+b*w*.46;
    k.box(.22,height+2.58,.22,px,(height+2.58)/2,pz,0x776b51);
    for(const y of [.31,height,height+2.03])k.box(.37,.16,.37,px,y,pz,post);
  }
  for(const side of [-1,1]){
    const railZ=z+side*w*.47;
    const opening=side===1&&entry!==null;
    for(let i=0;i<6;i++){
      const px=x+(i-2.5)*w*.15;
      if(!opening||Math.abs(px-entry)>1.02)k.box(.065,1.56,.065,px,height+.85,railZ,post);
    }
    if(!opening)k.box(w,.095,.14,x,height+1.61,railZ,side<0?orange:post);
    else for(const [left,right] of [[x-w/2,entry-1.04],[entry+1.04,x+w/2]]){
      if(right>left)k.box(right-left,.095,.14,(left+right)/2,height+1.61,railZ,post);
    }
  }
  if(roof)for(const side of [-1,1])for(let i=0;i<6;i++){
    const q=k.box(w*.57,.14,.21,x+side*w*.25,height+2.49,z+(i-2.5)*w*.21,0xd9bb90);q.rotation.z=-side*.37;
  }
}
function stairs(group,k,x,z,height,length){
  for(let i=0;i<12;i++)k.box(2.16,.13,.51,x,(i+1)*height/12,z-i*length/11,deck);
  for(const side of [-1,1]){
    const px=x+side*1.07;
    beam(group,V(px,1.05,z+.38),V(px,height+1.17,z-length-.2),.067,orange);
    for(let i=0;i<12;i+=2)beam(group,V(px,i*height/11,z-i*length/11),V(px,i*height/11+1.10,z-i*length/11),.045,orange);
  }
}
function canopy(k,x,z,height){
  for (const side of [-1,1]){
    k.box(.18,height,.18,x+side*1.34,height/2,z,post);
    const roof=k.box(1.68,.15,1.90,x+side*.72,height,z,gold);
    roof.rotation.z=-side*.27;roof.rotation.y=side*.2;
  }
}

export class FamilyPark{
  constructor(kit){
    this.root=new T.Group();this.root.name='Family Park';this.stations=[];this.blocks=[];this.surfaces=[];this.trees=[];
    this.exitFocus=new T.Mesh(new T.BoxGeometry(.9,1.8,.55));
    this.exitFocus.visible=false;this.root.add(this.exitFocus);
    const k=parkKit(this.root);
    const floor=new T.Mesh(new T.PlaneGeometry(58,42),M(0xffffff,{map:rubber(),roughness:.97}));
    floor.rotation.x=-Math.PI/2;floor.position.y=-.05;floor.receiveShadow=true;this.root.add(floor);
    const station=(label,approach,make,play,block)=>{
      const group=new T.Group();group.name=label;this.root.add(group);
      const point=V(...approach);group.userData.parkStation=this.stations.length;
      const visual=make(group,parkKit(group));
      const marker=new T.Mesh(new T.RingGeometry(.62,.75,28),new T.MeshBasicMaterial({color:0xffd668,side:T.DoubleSide,toneMapped:false}));
      marker.rotation.x=-Math.PI/2;marker.position.copy(point).setY(.02);this.root.add(marker);
      marker.userData.parkStation=this.stations.length;
      this.stations.push({label,point,visual,group,play});this.blocks.push(block);
    };
    const climb=(x,foot,upper,height,deckBounds,launch)=>{
      this.surfaces.push({bounds:[x-1.10,x+1.10,upper,foot],height:z=>height*(foot-z)/(foot-upper)});
      this.surfaces.push({bounds:deckBounds,height:()=>height});
      const s=this.stations.at(-1);
      s.launch=V(...launch);
      s.stairs=[V(x,0,foot),V(x,height,upper),s.launch];
      const marker=new T.Mesh(new T.RingGeometry(.40,.53,28),
        new T.MeshBasicMaterial({color:0xffd668,side:T.DoubleSide,toneMapped:false}));
      marker.rotation.x=-Math.PI/2;marker.position.copy(s.launch).add(V(0,.024,0));
      marker.userData.parkStation=s.group.userData.parkStation;this.root.add(marker);
    };
    // Twin treetop towers, alternating tan and green slide tubes and orange access stairs.
    station('Treetop tube slide',[-13,0,6],(g,q)=>{
      houseTower(q,-13,-5,5.7,4,true,-13);houseTower(q,-17.15,-7.9,4.8,3.6);
      q.box(2.06,.22,3.4,-15,4.95,-6.8,deck).rotation.y=.62;
      q.box(1.5,1.45,.15,-12.25,6.96,-6.91,0xc7494c);
      const porthole=new T.Mesh(new T.TorusGeometry(.48,.095,8,24),M(post));
      porthole.position.set(-12.25,6.96,-6.81);g.add(porthole);
      [-16.75,-16.35,-15.95].forEach(x=>q.box(.20,4.11,.14,x,2.39,-5.99,0xb1976e));
      stairs(g,q,-13,3.90,5.7,6.8);
      const chute=path([[-14.1,5.65,-6.55],[-16.3,4.8,-5.6],[-18.7,3.85,-3.8],[-19.4,2.42,-1.7],[-18.7,1.15,.9],[-17.0,.97,2.8]]);
      slideSection(g,chute,1.33,true);
      return chute;
    },{kind:'slide',ride:'tube',start:[-13,0,3.8],top:[-13,5.7,-3.5],out:[-16.1,0,4.8]},[-20.8,-11.1,-9.45,3.8]);
    climb(-13,4.15,-2.90,5.84,[-14.85,-11.15,-6.83,-2.90],[-13.89,5.84,-5.78]);
    station('Rope bridge',[-4,0,4.6],(g,q)=>{
      for(const x of [-7,1]){houseTower(q,x,-2,2.64,2.35,false);canopy(q,x,-2,5.4);}
      const span=path([[-7,2.73,-2],[-4,2.04,-2],[-1.5,2.13,-2],[1,2.73,-2]]);
      for(let i=0;i<14;i++){
        const p=span.getPoint(i/13);q.box(.49,.13,1.72,p.x,p.y-.11,p.z,0x615444);
        for(const side of [-1,1]){
          beam(g,V(p.x,p.y,p.z+side*.91),V(p.x,p.y+1,p.z+side*.91),.033,orange);
          if(i){const a=span.getPoint((i-1)/13);beam(g,V(a.x,a.y+1,p.z+side*.91),V(p.x,p.y+1,p.z+side*.91),.045,orange);}
        }
      }
      return span;
    },{kind:'bridge',start:[-7,0,.6],top:[-7,2.73,-2],out:[1,0,.30]},[-8.4,2.1,-3.4,.2]);
    station('Hanging stepping pods',[-4,0,1.9],(g,q)=>{
      const pods=[];
      for(let i=0;i<5;i++){
        const x=-6.2+i*1.38,pivot=new T.Group();pivot.position.set(x,1.9,.36);g.add(pivot);
        beam(pivot,V(0,0,0),V(0,-1.35,0),.042,0xe4d9be);
        const bowl=new T.Mesh(new T.CylinderGeometry(.55,.49,.23,16),M(i%2?green:0x53745c));
        bowl.position.y=-1.36;pivot.add(bowl);pods.push(pivot);
      }return pods;
    },{kind:'pods',out:[.1,0,2.3]},[-7.0,.1,-.05,1.02]);
    station('Garden spiral slide',[8.5,0,5.7],(g,q)=>{
      houseTower(q,9,-3,4.3,3.8,false,8);canopy(q,9,-3,6.65);stairs(g,q,8,3.80,4.3,5.05);
      const chute=path([[10.3,4.55,-4.2],[13.2,3.85,-4.4],[15.1,3.12,-1.8],[13.95,2.18,.6],[12.2,1.26,1.6],[12.35,.86,3.4]]);
      slideSection(g,chute,1.04);return chute;
    },{kind:'slide',ride:'open',start:[8,0,3.15],top:[8.5,4.30,-2.1],out:[12.35,0,5.2]},[6.4,16.4,-5.6,3.9]);
    climb(8,4.05,-1.25,4.44,[7.12,10.82,-4.73,-1.25],[9.80,4.44,-3.75]);
    station('Leaf tunnel and little slide',[-15,0,-10.6],(g,q)=>{
      houseTower(q,-15,-16,1.65,2.82,false,-15);canopy(q,-15,-16,3.84);stairs(g,q,-15,-11.14,1.65,3.51);
      houseTower(q,-8.1,-16,1.37,2.47,false);canopy(q,-8.1,-16,3.52);
      const tunnel=path([[-14,2,-16],[-11.4,1.94,-16],[-8.9,1.66,-16]]);
      slideSection(g,tunnel,1.16,true);
      const chute=path([[-8.1,1.64,-15.6],[-7.45,1.41,-14.1],[-6.65,.79,-12.4],[-5.8,.65,-11.15]]);
      slideSection(g,chute,.76);return {tunnel,chute};
    },{kind:'leaf',ride:'leaf',start:[-15,0,-14.3],top:[-15,1.65,-16],out:[-5.4,0,-9.85]},[-16.8,-4.8,-18,-11]);
    climb(-15,-10.89,-14.65,1.79,[-16.32,-13.62,-17.30,-14.65],[-14.31,1.79,-15.88]);
    station('Climbing net',[-23,0,-2.5],(g,q)=>{
      const net=path([[-22.4,.13,-4.7],[-22.4,.83,-6.2],[-22.4,1.7,-7.5],[-22.4,2.29,-8.7]]);
      for(const side of [-1,1]){
        const x=-22.4+side*.94;
        beam(g,V(x,.18,-4.7),V(x,2.29,-8.7),.077,post);
      }
      for(let i=0;i<11;i++){
        const p=net.getPoint(i/10);
        beam(g,V(p.x-.91,p.y,p.z),V(p.x+.91,p.y,p.z),.039,deck);
      }
      for(let i=0;i<5;i++){
        const x=-23.24+i*.42;
        beam(g,V(x,.18,-4.7),V(x,2.29,-8.7),.044,deck);
      }
      q.box(2.1,.17,2.1,-22.4,2.21,-9.68,deck);
      stairs(g,q,-23.65,-11.35,2.3,3.0);
      return net;
    },{kind:'climb',out:[-23,0,-2.5]},[-23.7,-21.2,-10.85,-4.6]);
    station('Climbing grips',[17.85,0,-6.5],(g,q)=>{
      const wall=q.box(2.0,2.7,.24,17.1,1.39,-9.4,0x9c694f);
      wall.rotation.x=.15;
      for(let i=0;i<9;i++){
        const hold=q.orb(.14,17.1+Math.sin(i*2.1)*.65,.35+i*.26,-9.13-.044*i,[gold,post,green][i%3]);
        hold.scale.set(1.3,.62,1);
      }
      return path([[17.45,.1,-8.1],[17.13,.7,-8.49],[16.98,1.45,-8.83],[17.17,2.25,-8.98]]);
    },{kind:'climb',out:[17.85,0,-6.5]},[16.03,18.14,-9.7,-8.15]);
    station('Trampoline',[10,0,12.7],(g,q)=>{
      q.box(5.2,.095,3.82,10,.007,10.1,0x484a41);
      const mat=q.box(4.46,.06,3.12,10,.145,10.1,0x5ba68d);
      for(const x of [7.65,12.35])q.box(.17,.10,3.44,x,.17,10.1,orange);
      for(const z of [8.42,11.78])q.box(4.78,.10,.12,10,.17,z,gold);
      return mat;
    },{kind:'bounce',out:[10,0,12.7]},[7.28,12.73,8.2,12.02]);
    for(const [i,animal] of ['Cat','Dog'].entries()){
      const x=19+i*5.2,z=7;
      station(animal+' picture game',[x,0,z+2.18],(g,q)=>{
        for(const side of [-1,1])q.box(.17,2.64,.17,x+side*1.9,1.32,z,deck);
        q.box(3.76,1.69,.19,x,1.41,z,i?orange:0x74a9aa);
        const tiles=[];
        for(let n=0;n<3;n++){
          const tile=new T.Group();tile.position.set(x+(n-1)*1.12,1.48,z+.23);g.add(tile);
          const p=parkKit(tile);
          p.box(.99,1.04,.16,0,0,0,[0xf5ce65,0xa7c778,0xebb78d][n]);
          for(const side of [-1,1]){
            p.orb(.22,.22*side,.2,.13,i?0x896647:0xe7a960).scale.set(.72,i?1.4:1,.75);
            p.orb(.042,.135*side,.035,.32,deck);
          }
          p.orb(.315,0,-.045,.15,i?0xcd9a6e:0xffdda1);
          p.orb(.074,0,-.139,.43,deck);
          p.orb(.15,0,0,-.106,0xfff3bd);
          tiles.push(tile);
        }
        return tiles;
      },{kind:'panel'},[x-2.1,x+2.1,z-.55,z+.65]);
    }
    const tree=(x,z,scale)=>{
      const group=new T.Group();group.name='Park tree';this.root.add(group);
      parkKit(group).tree(0,0,scale);group.position.set(x,0,z);
      this.trees.push(group);
    };
    for(const x of [-26,-23,23,26])for(const z of [-18,-12,-1,17]){
      tree(x,z,.88+(Math.abs(x)%3)*.19);
      if(z<12)k.planter(x*.91,z+2,.95);
    }
    for(const x of [-23,-10,20]){k.lamp(x,-18);k.lamp(x,17);k.bench(x+2,16,Math.PI);}
    for(const x of [-23,-12,10,23]){
      k.box(9,.4,1.55,x,-.01,-19.85,post);k.box(8.75,.09,1.29,x,.21,-19.85,0x819f66);
      for(let i=0;i<5;i++)k.planter(x+(i-2)*1.46,-19.8,.63);
    }
    // A low civic-park wall and planted backdrop give the park a readable edge.
    k.box(58,2.3,.58,0,.96,-21.45,0xe8debf);
    k.box(58,.17,.73,0,2.14,-21.45,0xcac5ac);
    for(let i=0;i<13;i++){
      const x=-27.5+i*4.58;
      k.box(.25,2.2,.15,x,1,-21.1,0xd4c7a8);
      if(i%2===0)tree(x,-23.8,1.23);
    }
    for(const [i,x] of [-26,-14,3,17,28].entries()){
      const h=6.0+i%3*1.8;
      k.box(9,h,3.1,x,h/2,-27.3,[0xb8a99a,0xc5b5a6,0xbcbbb0][i%3]);
      k.box(9.2,.22,3.35,x,h,-27.3,0xdfd5b6);
      for(let j=0;j<3;j++)for(let col=0;col<4;col++){
        k.box(.81,.52,.08,x+(col-1.5)*1.63,1.72+j*1.35,-25.71,[0x9caeab,0xc8bfa7][(j+col)%2]);
      }
    }
    kit.labelBoard?.('FAMILY PARK',-9.45,2.96,17.9,5.05,this.root);
    this.active=null;
  }
  canWalk(x,z){return Math.abs(x)<27.3&&Math.abs(z)<19.3&&!this.blocks.some(([l,r,t,b])=>x>l&&x<r&&z>t&&z<b);}
  heightAt(x,z){
    for(const s of this.surfaces){
      const [left,right,back,front]=s.bounds;
      if(x>=left&&x<=right&&z>=back&&z<=front)return s.height(z);
    }
    return 0;
  }
  walkableFrom(at,x,z){
    if(Math.abs(x)>=27.3||Math.abs(z)>=19.3)return false;
    const here=this.heightAt(at.x,at.z),next=this.heightAt(x,z);
    if(Math.abs(next-here)>.37)return false;
    if(next>0)return true;
    return this.canWalk(x,z);
  }
  canUse(station,at){
    return station.launch?station.launch.distanceTo(at)<1.56:station.point.distanceTo(at)<2.7;
  }
  nearest(at){
    return this.stations.filter(s=>!this.childOn(s)&&this.canUse(s,at))
      .sort((a,b)=>(a.launch||a.point).distanceToSquared(at)-(b.launch||b.point).distanceToSquared(at))[0];
  }
  childOn(station){
    return this.children?.some(child=>child.ride?.station===station);
  }
  makeRide(station,rider){
    const slide=rideTiming[station.play.ride];
    if(slide?.covered)rider.visible=false;
    return {station,age:0,origin:rider.position.clone(),slide};
  }
  start(station,player){
    if(this.active||!station||this.childOn(station)||!this.canUse(station,player.position))return false;
    this.active=this.makeRide(station,player);
    return true;
  }
  exitView(position,look,portrait){
    if(!this.active?.slide)return false;
    const {station,slide}=this.active;
    if(!slide.covered)return false;
    const chute=station.play.kind==='leaf'?station.visual.chute:station.visual;
    const mouth=chute.getPointAt(1),out=V(...station.play.out);
    const direction=out.clone().sub(mouth).setY(0).normalize();
    look.copy(mouth).lerp(out,.34);look.y=1.31;
    if(station.play.kind==='leaf'){look.lerp(chute.getPointAt(0),.40);look.y=1.6;}this.exitFocus.position.copy(look);
    position.copy(out).addScaledVector(direction,portrait?6.9:6.2);
    position.addScaledVector(V(direction.z,0,-direction.x),station.play.kind==='leaf'?2.9:3.8);
    position.y=3.40;
    return true;
  }
  addChildren(factory,appearance){
    const homes=[V(-10,0,7.3),V(9,0,14.8),V(19,0,11.4)];
    this.children=homes.map((home,index)=>{
      const actor=factory.create({...appearance(index+1),age:0,s:1.46+index*.07});
      actor.g.name='Park child '+(index+1);
      actor.g.userData.arms=[actor.armL,actor.armR];
      actor.g.userData.legs=[actor.legL,actor.legR];
      this.root.add(actor.g);
      return {actor,home,index,visited:new Set()};
    });
    this.resetChildren();
  }
  resetChildren(){
    for(const child of this.children||[]){
      if(child.ride)this.resetStation(child.ride.station,child.actor.g);
      const {actor,home,index}=child;
      actor.pos.copy(home);actor.g.visible=true;actor.g.rotation.set(0,0,0);
      actor.yaw=0;actor.mv=0;
      child.ride=null;child.retreating=false;child.route=[];child.station=null;child.wait=.35+index*.4;child.visited.clear();
    }
  }
  planChildVisit(child,player){
    const {actor,visited}=child;
    const candidates=this.stations.filter(station=>
      station!==this.active?.station&&!this.canUse(station,player)&&
      !this.children.some(other=>other!==child&&other.station===station));
    if(candidates.every(station=>visited.has(station)))visited.clear();
    const choices=candidates.filter(station=>!visited.has(station))
      .sort((a,b)=>actor.pos.distanceToSquared(a.point)-actor.pos.distanceToSquared(b.point));
    const preferred=Math.floor(Math.random()*Math.min(3,choices.length));
    if(preferred){
      const [first]=choices.splice(preferred,1);
      choices.unshift(first);
    }
    for(const station of choices){
      const route=findWorldRoute([actor.pos.x,actor.pos.z],[station.point.x,station.point.z],
        walkingBounds,(x,z)=>this.canWalk(x,z));
      if(!route)continue;
      child.station=station;
      child.route=route.slice(1).map(([x,z])=>V(x,0,z));
      if(station.stairs)child.route.push(...station.stairs);
      return;
    }
    child.wait=.8;
  }
  updateChildren(factory,dt,age,reduced,player){
    for(const child of this.children){
      const {actor}=child;
      if(child.ride){
        actor.yaw=actor.g.rotation.y;
        factory.animate(actor,dt,age);
        if(this.advanceRide(child.ride,dt,actor.g,reduced)){
          child.visited.add(child.station);child.ride=null;child.station=null;
          actor.yaw=actor.g.rotation.y;child.wait=.6+Math.random()*.8;
        }
        continue;
      }
      actor.mv=0;
      if(!child.station){
        child.wait-=dt;
        if(child.wait<=0)this.planChildVisit(child,player);
      }
      const next=child.route[0];
      if(next){
        const delta=next.clone().sub(actor.pos),distance=delta.length();
        const step=Math.min(distance,dt*(next.y||actor.pos.y?2.7:3.8));
        if(distance>.001){
          actor.yaw=Math.atan2(delta.x,delta.z);actor.mv=1;
          actor.pos.addScaledVector(delta,step/distance);
        }
        if(step>=distance){
          child.route.shift();
          if(!child.route.length&&child.retreating){
            child.retreating=false;child.station=null;child.wait=.65;
          }
        }
      }else if(child.station){
        const station=child.station;
        if(station!==this.active?.station&&!this.canUse(station,player)){
          child.ride=this.makeRide(station,actor.g);
        }else if(station.stairs&&actor.pos.y>.1){
          child.retreating=true;
          child.route=[...station.stairs.slice(0,2).reverse(),station.point];
        }else{
          child.station=null;child.wait=.65;
        }
      }
      factory.animate(actor,dt,age);
    }
  }
  resetStation(station,rider){
    rider.visible=true;
    const {kind}=station.play;
    if(kind==='panel')station.visual.forEach(tile=>{tile.rotation.y=0;});
    if(kind==='pods')station.visual.forEach(pod=>{pod.rotation.z=0;});
    if(kind==='bounce')station.visual.position.y=.145;
  }
  reset(player){
    if(this.active&&player)this.resetStation(this.active.station,player);
    this.active=null;
    this.resetChildren();
  }
  tick(dt,player,reduced){
    if(!this.active||!this.advanceRide(this.active,dt,player,reduced))return false;
    this.active=null;
    return true;
  }
  advanceRide(a,dt,player,reduced){
    const {station:s,origin}=a;const {kind,start,top,out}=s.play;
    const duration=a.slide?.duration??({bridge:6.5,bounce:5,pods:5,panel:3.5,climb:5.5})[kind];
    a.age=Math.min(duration,a.age+dt);const time=a.age;
    let finish=out?V(...out):s.point.clone();
    const move=(from,to,u)=>player.position.lerpVectors(from,to,ease(u));
    const leg=(fn)=>player.userData.legs?.forEach((part,i)=>{part.rotation.x=fn(i);});
    const arm=(fn)=>player.userData.arms?.forEach((part,i)=>{part.rotation.x=fn(i);});
    const pulse=reduced?0:Math.sin(time*10);
    const curveRide=(curve,u,y=0)=>{
      const t=T.MathUtils.clamp(u,0,1);
      player.position.copy(curve.getPointAt(t));player.position.y+=y;
      const dir=curve.getTangentAt(t);player.rotation.y=Math.atan2(dir.x,dir.z);
    };
    if(a.slide){
      const trough=kind==='leaf'?s.visual.chute:s.visual;
      const {covered,exit:rideEnd}=a.slide;
      const seat=kind==='leaf'?-.32:-.44;
      player.visible=time>=covered;
      if(time<covered)return false;
      if(!covered&&time<.25){
        const entry=trough.getPointAt(0);entry.y+=seat;
        move(origin,entry,time/.25);
      }else if(time<rideEnd){
        const enter=covered||.25;
        const progress=(time-enter)/(rideEnd-enter);
        curveRide(trough,progress,seat);
      }else{
        const exit=trough.getPointAt(1);exit.y=Math.max(0,exit.y+seat);
        move(exit,finish,(time-rideEnd)/(duration-rideEnd));
        player.rotation.y=Math.atan2(finish.x-exit.x,finish.z-exit.z);
      }
      const seated=1-ease((time-rideEnd)/(duration-rideEnd));
      leg(()=>-1.05*seated);arm(()=>-.76*seated);
    }else if(kind==='bridge'){
      const boarding=.65,landing=1.58,rideEnd=duration-.90;
      if(time<boarding)move(origin,V(...start),time/boarding);
      else if(time<landing)move(V(...start),V(...top),(time-boarding)/(landing-boarding));
      else if(time<rideEnd)curveRide(s.visual,(time-landing)/(rideEnd-landing));
      else move(s.visual.getPointAt(1),finish,(time-rideEnd)/.90);
      leg(i=>pulse*(i?-.55:.55));arm(i=>pulse*(i?-.3:.3));
    }else if(kind==='climb'){
      const first=s.visual.getPointAt(0);
      if(time<.75)move(origin,first,time/.75);
      else if(time>4.75)move(first,finish,(time-4.75)/.75);
      else curveRide(s.visual,ease(time<2.75?(time-.75)/2:(4.75-time)/2));
      player.rotation.y=Math.PI;
      leg(i=>pulse*(i?-.43:.43));arm(i=>-1+pulse*(i?-.56:.56));
    }else if(kind==='bounce'){
      const inMat=ease(time/.66)*(1-ease((time-4.2)/.8));
      const impact=Math.pow(Math.abs(Math.sin(time*2.5)),2)*inMat;
      move(origin,V(10,0,10.1),Math.min(1,time/.66));
      if(time>4.2)move(V(10,0,10.1),finish,(time-4.2)/.8);
      player.position.y=.14*inMat+impact*(reduced?.38:1.53);
      s.visual.position.y=.145-.07*inMat*(1-impact);
      leg(()=>-.4*impact);arm(()=>-.8*impact);
    }else if(kind==='pods'){
      const progress=T.MathUtils.clamp((time-.50)/3.8,0,1)*(s.visual.length-1),index=Math.floor(progress);
      const pick=s.visual[index];
      const next=s.visual[Math.min(index+1,s.visual.length-1)];
      if(time<.5)move(origin,V(-6.2,.66,.36),time/.5);
      else if(time>4.30)move(V(-.68,.66,.36),finish,(time-4.3)/.7);
      else{
        player.position.set(T.MathUtils.lerp(pick.position.x,next.position.x,progress-index),.66+.34*Math.sin(Math.PI*(progress-index)),.36);
        player.rotation.y=Math.PI/2;pick.rotation.z=pulse*.10;
      }
      arm(()=>-.70);leg(()=>-.2);
    }else{
      player.rotation.y=Math.PI;
      s.visual.forEach((tile,i)=>{tile.rotation.y=Math.PI*2*ease((time-.35-i*.52)/.80);});
      arm(i=>i===1?-1.04*Math.sin(Math.PI*ease(time/.9)):0);
      finish=origin;
    }
    if(time<duration)return false;
    player.position.copy(finish);this.resetStation(s,player);return true;
  }
}
