import {BOOK_END,createSofaBook} from './sofa-picture-book.js?v=153';
import * as THREE from './assets/three.module.js';

export const CAMP = {
  window: {label:'Open the curtain',x:-13.52,z:3.7,approach:[-10.85,4.75],focusY:2.95},
  tent: {label:'Play inside the tent',x:10.55,z:2.4,approach:[7.55,2.4],inside:[9.42,2.4],focusY:1.35},
  bed: {label:'Bounce on the bed',x:11.50,z:7.35,approach:[8.55,7.54],inside:[11.0,7.54],focusY:1.50,top:1.24},
  horse: {label:'Ride the rocking horse',x:7.52,z:4.08,approach:[6.04,4.22],focusY:1.17},
  read: {label:'Read a Sesame Street book',x:12.13,z:-2.85,approach:[9.80,-2.85],focusY:1.95},
};
export const CAMP_HORSE_BLOCK=[6.57,8.47,3.55,4.62];
export const CAMP_SOFA={x:12.53,z:-2.27,block:[11.55,13.65,-4.27,-.27]};

function group(name,parent,x=0,z=0){
  const g=new THREE.Group();
  g.name=name;
  g.position.set(x,0,z);
  parent.add(g);
  return g;
}

function clothPanel(points,color,parent){
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(points.flat(),3));
  geometry.computeVertexNormals();
  const material=new THREE.MeshStandardMaterial({color,roughness:.93,side:THREE.DoubleSide});
  const mesh=new THREE.Mesh(geometry,material);
  mesh.castShadow=mesh.receiveShadow=true;
  parent.add(mesh);
  return mesh;
}

function seam(a,b,r,color,parent){
  const start=new THREE.Vector3(...a),end=new THREE.Vector3(...b);
  const mesh=new THREE.Mesh(
    new THREE.CylinderGeometry(r,r,start.distanceTo(end),10),
    new THREE.MeshStandardMaterial({color,roughness:.76})
  );
  mesh.position.copy(start).lerp(end,.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),end.sub(start).normalize());
  mesh.castShadow=true;
  parent.add(mesh);
}

function rockingHorse(parent,box,orb){
  const {x,z}=CAMP.horse;
  const root=group('Cream rocking horse',parent,x,z);
  root.rotation.y=-Math.PI/2;
  root.scale.setScalar(.73);
  const rocker=group('Rocking horse moving body',root);
  const cream=0xfaf0dd,wood=0xd9b588,tan=0xe7c9a5;
  for(const side of [-1,1]){
    const rail=[];
    for(let i=0;i<=20;i++){
      const z=-1.05+i*.105;
      rail.push(new THREE.Vector3(side*.49,.105+.225*z*z,z));
    }
    const mesh=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rail),24,.080,10,false),
      new THREE.MeshStandardMaterial({color:wood,roughness:.67}));
    mesh.castShadow=mesh.receiveShadow=true;
    rocker.add(mesh);
    for(const z of [-.57,.55]){
      const leg=orb(cream,side*.30,.46,z,.145,.31,.135,rocker);
      leg.rotation.x=z>0?-.16:.20;
      box(tan,side*.31,.24,z,.33,.16,.28,rocker);
    }
    box(tan,side*.52,.43,.04,.32,.11,.29,rocker);
  }
  for(const z of [-.72,.70])box(wood,0,.21,z,1.03,.105,.18,rocker);
  orb(cream,0,.76,-.13,.44,.37,.70,rocker);
  orb(0xd9b189,0,.99,-.22,.40,.115,.49,rocker);
  const neck=orb(cream,0,1.05,.44,.23,.45,.31,rocker);
  neck.rotation.x=.39;
  orb(cream,0,1.43,.66,.32,.36,.45,rocker);
  orb(0xf6e9d4,0,1.26,.91,.28,.22,.27,rocker);
  for(const side of [-1,1]){
    const ear=orb(cream,side*.17,1.72,.52,.105,.19,.09,rocker);
    ear.rotation.z=-side*.28;
    orb(0xd6af8a,side*.179,1.74,.588,.050,.099,.033,rocker);
    orb(0x352822,side*.271,1.49,.779,.045,.066,.065,rocker);
    orb(0xfff8ec,side*.297,1.514,.803,.019,.022,.018,rocker);
    orb(0xb28f70,side*.11,1.29,1.126,.025,.020,.015,rocker);
    orb(tan,side*.40,1.32,.50,.09,.073,.073,rocker);
  }
  seam([-.40,1.32,.5],[.40,1.32,.5],.052,wood,rocker);
  const tail=orb(0xe7d4bd,0,.63,-.86,.128,.22,.16,rocker);
  tail.rotation.x=-.47;
  const saddle=group('Rider anchor',rocker,0,-.21);
  saddle.position.y=1.13;
  return {root,rocker,saddle};
}

function bedCover(parent){
  const columns=32,rows=22;
  const sheet=new THREE.PlaneGeometry(1,1,columns,rows);
  const positions=sheet.attributes.position;
  const fabric=(u,v)=>{
    const ripple=.018*Math.sin(20*u+7*v)+.014*Math.sin(37*u-9*v);
    const falloff=Math.max(0,(Math.abs(u)-.79)/.21);
    const foot=Math.max(0,(v-.87)/.13);
    return [u*2.19,1.239-Math.max(falloff,foot)*.52+ripple,-.74+v*2.70];
  };
  for(let row=0;row<=rows;row++){
    for(let column=0;column<=columns;column++){
      positions.setXYZ(row*(columns+1)+column,...fabric(column/columns*2-1,row/rows));
    }
  }
  sheet.computeVertexNormals();
  const blanket=new THREE.Mesh(sheet,new THREE.MeshStandardMaterial({color:0xfffcf4,
    side:THREE.DoubleSide,roughness:.94}));
  blanket.name='White duvet with draped sides';
  blanket.castShadow=blanket.receiveShadow=true;
  parent.add(blanket);
}

export function furnishCampLivingRoom({house,box,orb},shell){
  const tent=group('Yellow A-frame hideaway',house,CAMP.tent.x,CAMP.tent.z);
  tent.rotation.y=-Math.PI/2;
  const canvas=[0xffb83e,0xffca54],front=1.91,back=-1.91,h=5.05;
  // Slightly inset rear legs and stitched fabric strips give the canvas some shape.
  for(const side of [-1,1]){
    const hem=[side*2.08,.13,front],rear=[side*1.96,.13,back];
    const ridge=[0,h,front],rearRidge=[0,h-.13,back];
    for(let i=0;i<6;i++){
      const u=i/6,v=(i+1)/6;
      const interpolate=(a,b,t)=>a.map((n,j)=>THREE.MathUtils.lerp(n,b[j],t));
      const a=interpolate(hem,rear,u),b=interpolate(hem,rear,v);
      const c=interpolate(ridge,rearRidge,u),d=interpolate(ridge,rearRidge,v);
      const tone=i===0||i===5?canvas[1]:canvas[0];
      clothPanel([a,b,c,b,d,c],tone,tent);
      if(i===0||i===5)seam(a,c,.035,0xffe6a0,tent);
    }
    seam([side*2.14,.10,front+.10],[0,h+.27,front+.10],.067,0xf3d0a0,tent);
    seam([side*2.02,.10,back-.08],[0,h+.14,back-.08],.067,0xf3d0a0,tent);
    // Folded curtains leave the centre clear for the character to crawl through.
    clothPanel([hem,[side*.51,3.52,front],ridge,hem,[side*1.62,.34,front+.08],[side*.51,3.52,front]],0xffd36a,tent);
    orb(0x408bc3,side*1.52,1.05,front+.06,.14,.10,.12,tent);
  }
  seam([0,h+.08,front+.25],[0,h-.03,back-.25],.072,0xf3d0a0,tent);
  clothPanel([[-1.96,.13,back],[1.96,.13,back],[0,h-.13,back]],0xe6a139,tent);
  box(0x3d80b9,0,.065,.22,4.32,.13,4.63,tent);
  box(0xffcb45,0,.14,-.16,3.70,.15,3.22,tent);
  for(const [x,z] of [[-.95,-.95],[.98,-.94]]){
    orb(0x85cfda,x,.23,z,.43,.16,.40,tent);
  }

  orb(0x9bdce2,0,.225,-.89,.52,.13,.48,tent);

  const tentGlow=group('Tent lantern and fireflies',tent,.86,-.66);
  orb(0x594b69,0,.32,0,.24,.12,.24,tentGlow);
  const lantern=orb(0xffcf62,0,.56,0,.17,.25,.17,tentGlow);
  lantern.material=lantern.material.clone();lantern.material.emissive.setHex(0xffaa45);
  lantern.material.emissiveIntensity=.10;
  orb(0x6b5871,0,.79,0,.19,.062,.19,tentGlow);
  const fireflies=Array.from({length:9},(_,i)=>{
    const fly=orb(0xffe49a,0,0,0,.056+i%3*.023,.057,.057,tentGlow);
    fly.material=fly.material.clone();fly.material.emissive.setHex(0xf9aa32);
    fly.visible=false;return fly;
  });
  // A small carpet extension at the tent entrance keeps the horse beside the hideaway path.
  const porch=group('Blue and yellow tent carpet',house,7.6,3.61);
  box(0x3586bc,0,.055,0,3.40,.11,2.78,porch);
  box(0xffcb37,.10,.119,-.06,3.08,.024,2.44,porch);
  for(const [x,z] of [[-1.30,.9],[1.21,.68],[-1.22,-.72]]){
    orb(0xffedaa,x,.132,z,.16,.012,.16,porch);
  }
  const {root:horse,rocker,saddle}=rockingHorse(house,box,orb);
  horse.position.y=.12;

  const bed=group('Living-room bounce bed',house,CAMP.bed.x,CAMP.bed.z);
  bed.rotation.y=-Math.PI/2;
  const cushions=group('Soft mattress and bedding',bed);
  box(0x544d49,0,.39,0,4.16,.67,4.13,bed);
  box(0x6f6866,0,1.23,-2.10,4.50,2.30,.35,bed);
  box(0x7d7673,0,1.36,-1.915,4.22,1.86,.095,bed);
  box(0xf1eee6,0,.93,0,4.20,.48,4.09,cushions);
  for(const x of [-1.04,1.04]){
    const backPillow=box(0xfffdf6,x,1.54,-1.62,1.91,.37,1.06,cushions);
    backPillow.rotation.x=.62;
    const frontPillow=box(0xfffbf2,x*.69,1.32,-1.10,1.58,.30,.74,cushions);
    frontPillow.rotation.x=.25;
  }
  bedCover(cushions);

  const lounge=group('Aqua sofa by the storeroom',house,CAMP_SOFA.x,CAMP_SOFA.z);
  lounge.rotation.y=-Math.PI/2;
  box(0x45587d,0,.37,0,3.77,.65,1.72,lounge);
  box(0x8dbed2,0,.86,-.58,3.55,1.18,.49,lounge);
  for(const x of [-.79,.79]){
    box(0xb6e3eb,x,.78,.20,1.53,.36,1.43,lounge);
    orb(0xffcc61,x*.89,1.26,-.44,.61,.51,.26,lounge);
    const pillow=orb(x<0?0xdc6f94:0xfee4a1,x,1.02,-.15,.32,.24,.20,lounge);
    pillow.rotation.z=x*.36;
  }
  for(const x of [-1.71,1.71]){
    box(0x659cb4,x,.77,.04,.37,.78,1.53,lounge);
    orb(0xa6d6e1,x,1.16,.04,.235,.135,.78,lounge);
  }

  const book=createSofaBook(lounge);

  const wall=group('Sewn cloud wall and camp lights',house);
  for(const side of [-1,1]){
    const x=side*(shell.right-.19);
    for(let i=0;i<4;i++){
      const z=-4.2+i*3.5;
      seam([x,7.35,z],[x,7.29,z+2.8],.035,0xe9aa73,wall);
      for(let j=0;j<4;j++){
        orb([0xffcb79,0xbbe7dd,0xf2b3cb,0xcac1f1][(i+j)%4],x,7.2,z+.3+j*.68,.13,.16,.13,wall);
      }
    }
  }
  for(const x of [-6.8,0,6.8]){
    const cloud=group('Cloud ceiling light',house,x,.7);
    const y=shell.ceiling-.36;
    orb(0xfff5df,0,y,0,1.48,.17,.63,cloud);
    orb(0xfff5df,-.89,y,.17,.75,.18,.48,cloud);
    orb(0xfff5df,.91,y,.15,.70,.18,.41,cloud);
  }
  return {tent,bed,cushions,horse,rocker,saddle,lounge,book,lantern,fireflies};
}

export const isCampPlay=id=>typeof id==='string'&&id.startsWith('camp-')&&Object.hasOwn(CAMP,id.slice(5));

export function tickCampPlay(model,id,player,rig,time,reduced){
  const key=id.slice(5),spot=CAMP[key];
  const [startX,startZ]=spot.approach;
  const smooth=u=>THREE.MathUtils.smoothstep(u,0,1);
  if(key==='window'){
    const opening=smooth((time-.48)/1.45);
    model.window.animate(opening);
    player.position.set(startX,0,startZ);
    player.rotation.y=-Math.PI/2;
    player.userData.arms?.forEach((arm,i)=>{
      arm.rotation.x=-.95*Math.sin(opening*Math.PI);
      arm.rotation.z=(i?1:-1)*(.23+.56*Math.sin(opening*Math.PI));
    });
    return time>=7;
  }
  if(key==='read'){
    const sit=smooth(time/1.10)*(1-smooth((time-(BOOK_END-.82))/.82));
    player.position.set(THREE.MathUtils.lerp(startX,spot.x,sit),.69*sit,startZ);
    player.rotation.set(0,-Math.PI/2,0,'YXZ');
    rig.position.y=.43-.22*sit;
    rig.rotation.x=.095*sit;
    player.userData.legs?.forEach((leg,i)=>{
      leg.rotation.x=-1.25*sit;
      leg.rotation.z=(i?-.12:.12)*sit;
    });
    player.userData.arms?.forEach((arm,i)=>{
      arm.rotation.x=-.81*sit;
      arm.rotation.z=(i?-.31:.31)*sit;
    });
    model.book.update(time,sit,reduced);
    return time>=BOOK_END;
  }
  const duration={tent:6.9,bed:4.35,horse:5.6}[key];
  const climb={tent:1.7,bed:.92,horse:1.0}[key];
  const dismount=duration-.84;
  const travel=smooth(time/climb)*(1-smooth((time-dismount)/.84));
  const side=player.userData.legs||[];
  const arms=player.userData.arms||[];
  player.rotation.y=time>dismount?-Math.PI/2:Math.PI/2;
  if(key==='horse'){
    const amplitude=smooth((time-climb)/.46)*(1-smooth((time-(dismount-.46))/.46));
    const rock=(reduced?.07:.205)*amplitude*Math.sin(2*Math.PI*(time-climb)/1.22);
    model.rocker.rotation.x=rock;
    player.rotation.y=time>dismount?Math.PI/2:-Math.PI/2;
    const saddle=model.saddle.getWorldPosition(player.position);
    saddle.set(THREE.MathUtils.lerp(startX,saddle.x,travel),saddle.y*travel,
      THREE.MathUtils.lerp(startZ,saddle.z,travel));
    rig.rotation.x=rock;
    rig.position.y=.43-.31*travel;
    side.forEach((leg,i)=>{leg.rotation.x=-1.16*travel;leg.rotation.z=(i?-.57:.57)*travel;});
    arms.forEach((arm,i)=>{arm.rotation.x=-.86*travel;arm.rotation.z=(i?-.25:.25)*travel;});
  }else{
    const [endX,endZ]=spot.inside;
    player.position.set(THREE.MathUtils.lerp(startX,endX,travel),0,THREE.MathUtils.lerp(startZ,endZ,travel));
    if(key==='tent'){
      // Settle with the head toward the rear wall, ahead of the back seam.
      const lie=smooth((time-.18)/1.12)*(1-smooth((time-dismount)/.84));
      const wonder=smooth((time-2.0)/.58)*(1-smooth((time-5.55)/.5));
      const reach=smooth((time-1.78)/.55)*(1-smooth((time-3.2)/.4));
      const cheer=reduced?0:Math.sin(time*5.2)*wonder;
      player.position.y=.13+.085*lie;
      rig.position.y=.43-.26*lie;
      player.rotation.order='YXZ';
      const turn=smooth((time-.12)/1.07)*(1-smooth((time-dismount)/.54));
      player.rotation.y=Math.PI/2-Math.PI*turn;
      player.rotation.x=-1.37*lie;
      rig.rotation.x=.22*lie;
      rig.rotation.z=cheer*.054;
      side.forEach((leg,i)=>{
        leg.rotation.x=lie*(i?-.39:-.54)+(i?1:-1)*cheer*.16;
        leg.rotation.z=(i?-1:1)*.11*lie;
      });
      arms.forEach((arm,i)=>{
        arm.rotation.x=-.56*lie-i*.45*reach+(i?1:-1)*cheer*.22;
        arm.rotation.z=(i?1:-1)*(.34*lie+i*.49*reach);
      });
      model.lantern.material.emissiveIntensity=.10+1.2*wonder;
      model.fireflies.forEach((fly,i)=>{
        const phase=(reduced?i*.68:time*(1+i*.09)+i*1.3);
        fly.visible=wonder>.05;
        fly.position.set(-.57+.56*Math.cos(phase),.84+.35*Math.sin(phase*.77)+i*.075,.18+.61*Math.sin(phase));
        const pulse=.55+.45*wonder*(.5+.5*Math.cos(phase));
        fly.scale.set((.056+i%3*.023)*pulse,.057*pulse,.057*pulse);
      });
    }else{
      const cycles=THREE.MathUtils.clamp((time-climb)/.81,0,3);
      const u=cycles%1;
      const bounce=4*u*(1-u);
      const landing=cycles>0&&cycles<3?Math.pow(1-bounce,4):0;
      player.rotation.y=time>dismount?-Math.PI/2:Math.PI*.94;
      player.position.y=spot.top*travel+(reduced?.31:.98)*bounce-.068*landing;
      model.cushions.scale.y=1-.058*landing;
      rig.rotation.x=.13*landing;
      side.forEach(leg=>leg.rotation.x=-.25*landing-.18*bounce);
      arms.forEach((arm,i)=>{arm.rotation.x=-1.42*bounce;arm.rotation.z=(i?-.37:.37)*bounce;});
    }
  }
  return time>=duration;
}
