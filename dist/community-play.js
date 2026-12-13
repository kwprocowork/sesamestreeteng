import * as T from './assets/three.module.js';
import {schoolBox} from './schoolbus/core.js?v=104';
import {findWorldRoute} from './town-navigation.js?v=104';

export const COMMUNITY_ACTIONS={
  post:{label:'Post a letter',line:'Your letter is in the post box.'},
  bin:{label:'Put rubbish in the bin',line:'Thanks for keeping our street clean!'},
  bench:{label:'Sit on the bench',line:"Let's take a little rest."}
};

const smooth=(time,start,end)=>T.MathUtils.smoothstep(time,start,end);
const flatDistance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const kindOf=root=>root.userData.communityKind;
const largeFriend=actor=>actor.userData.spec?.name==='Snuffleupagus';
const fixturePoint=(root,x,y,z)=>root.localToWorld(new T.Vector3(x,y,z));

export function communityApproach(root,actor){
  const bench=kindOf(root)==='bench';
  return fixturePoint(root,bench?0:.57,0,largeFriend(actor)?2.36:bench?1.18:1.38);
}

export function nearCommunity(fixtures,actor){
  let closest=null,best=1.55;
  for(const root of fixtures){
    const distance=flatDistance(actor.position,communityApproach(root,actor));
    if(distance<best){closest=root;best=distance;}
  }
  return closest;
}

export function communityPath(world,actor,root){
  const point=communityApproach(root,actor),start=actor.position;
  if(flatDistance(start,point)>16)return null;
  const bounds={
    left:Math.max(world.bounds.left,Math.min(start.x,point.x)-5),
    right:Math.min(world.bounds.right,Math.max(start.x,point.x)+5),
    top:Math.max(world.bounds.top,Math.min(start.z,point.z)-5),
    bottom:Math.min(world.bounds.bottom,Math.max(start.z,point.z)+5)
  };
  return findWorldRoute([start.x,start.z],[point.x,point.z],bounds,(x,z)=>world.canWalk(x,z,'town'));
}

const paper=new T.MeshStandardMaterial({color:0xffe8b8,roughness:.85});
const trim=new T.MeshStandardMaterial({color:0xc49a75,roughness:.8});
const stamp=new T.MeshStandardMaterial({color:0xc86c85,roughness:.68});
const scraps=[0xffe69c,0xe9bf76,0xf8efda].map(color=>new T.MeshStandardMaterial({color,roughness:.92}));
const scrapGeo=new T.IcosahedronGeometry(.14,0);
const shineGeo=new T.OctahedronGeometry(.096);
const shines=[0xffd36f,0xfb9cb1,0xb4ead4].map(color=>new T.MeshBasicMaterial({color}));

function makeItem(kind){
  const item=new T.Group();
  item.name=kind==='post'?'Letter with a pink stamp':'Crumpled paper';
  const mesh=(geometry,material,x,y,z)=>{
    const part=new T.Mesh(geometry,material);part.position.set(x,y,z);part.castShadow=true;item.add(part);
    return part;
  };
  if(kind==='post'){
    mesh(schoolBox(.28,.018,.195),paper,0,0,0);
    mesh(schoolBox(.064,.008,.05),stamp,.091,.013,-.056);
    for(const z of [-.014,.024,.052])mesh(schoolBox(.115,.006,.01),trim,-.044,.012,z);
  }else{
    for(const [i,material] of scraps.entries()){
      const part=mesh(scrapGeo,material,(i-1)*.051,0,(i%2)*.06);
      part.rotation.set(i*.62,i*1.7,i*.83);
    }
  }
  return item;
}

export class CommunityPlay{
  constructor(root,actor){
    this.root=root;
    this.kind=kindOf(root);
    this.approach=communityApproach(root,actor);
    this.seat=fixturePoint(root,0,.50,.13);
    this.elapsed=0;
    this.spoken=false;
    this.initialYaw=actor.rotation.y;
    this.seated=0;
    this.movingPart=root.getObjectByName(this.kind==='post'?'Letter slot flap':'Rubbish bin hinge');
    this.item=this.kind==='bench'?null:makeItem(this.kind);
    if(this.item)root.add(this.item);
    this.shines=new T.Group();this.shines.name='Community action sparkles';this.shines.visible=false;
    for(let i=0;i<5;i++)this.shines.add(new T.Mesh(shineGeo,shines[i%shines.length]));
    root.add(this.shines);
  }

  stand(){
    if(this.kind==='bench'&&this.standingAt===undefined){
      this.standingAt=this.elapsed;
      this.standingFrom=this.seated;
    }
  }

  tick(dt,actor,{reduced=false,paused=false,ground=0,seatGround=0}={}){
    if(!paused)this.elapsed+=dt;
    const time=this.elapsed,bench=this.kind==='bench',post=this.kind==='post',large=largeFriend(actor);
    const [cue,finish]=bench?[1.1,4.8]:post?[1.85,3.35]:[1.95,3.45];
    const turn=smooth(time,0,.22);
    const settle=smooth(time,.17,.91)*(1-smooth(time,finish-.72,finish));
    const seated=this.standingAt===undefined?(reduced?Number(time>=.6&&time<finish-.52):settle):
      this.standingFrom*(reduced?0:1-smooth(time,this.standingAt,this.standingAt+.52));
    this.seated=seated;
    const reach=smooth(time,.24,1.18)*(1-smooth(time,cue,cue+.5));
    const cheer=reduced?0:Math.sin(smooth(time,cue,cue+.70)*Math.PI);
    const rig=actor.userData.schoolBody;
    rig.rotation.set(bench?(large?-.10:.095)*seated:.10*reach,0,0);
    rig.position.y=.43+(bench?(large?-.31:-.22)*seated:0);
    const yaw=this.root.rotation.y+(bench?0:Math.PI);
    const change=Math.atan2(Math.sin(yaw-this.initialYaw),Math.cos(yaw-this.initialYaw));
    actor.rotation.y=this.initialYaw+change*(reduced?1:turn);
    if(bench){
      const travel=large?0:seated;
      actor.position.x=T.MathUtils.lerp(this.approach.x,this.seat.x,travel);
      actor.position.z=T.MathUtils.lerp(this.approach.z,this.seat.z,travel);
      actor.position.y=(this.seat.y-seatGround)*travel;
      for(const [i,leg] of actor.userData.legs.entries())leg.rotation.x=large?(i%2?-.42:.6)*seated:-1.3*seated*(1+(reduced?0:.095*Math.sin(time*5+i)));
      for(const [i,arm] of actor.userData.arms.entries()){
        arm.rotation.x=(-.66+.49*Math.sin(time*6)*cheer)*seated;
        arm.rotation.z=(i?1:-1)*(.27+(i?1.1*cheer:0))*seated;
      }
    }else{
      actor.position.x=this.approach.x;
      actor.position.z=this.approach.z;
      actor.position.y=0;
      const arm=actor.userData.arms[1];
      if(arm){
        arm.rotation.set(-.28-1.28*reach+.2*cheer,0,.23+.75*cheer);
        const other=actor.userData.arms[0];
        other.rotation.set(-.16-.28*reach,0,-.22-.35*cheer);
      }
      this.updateDeposit(actor,time,ground,post,reduced,turn);
    }
    this.shines.visible=this.standingAt===undefined&&!reduced&&time>=cue&&time<cue+.74;
    if(this.shines.visible){
      const beat=(time-cue)/.74;
      for(const [i,spark] of this.shines.children.entries()){
        const angle=i*Math.PI*2/5;
        spark.position.set(Math.cos(angle)*(.16+beat*.49),(bench?1.25:1.53)+beat*.48,Math.sin(angle)*(.16+beat*.49)+.28);
        spark.scale.setScalar(Math.sin(Math.PI*beat));
        spark.rotation.y=angle+beat*2;
      }
    }
    const line=this.standingAt===undefined&&!paused&&!this.spoken&&time>=cue?COMMUNITY_ACTIONS[this.kind].line:null;
    if(line)this.spoken=true;
    return {line,done:this.standingAt===undefined?time>=finish:seated===0};
  }

  updateDeposit(actor,time,ground,post,reduced,turn){
    const release=post?1.23:1.17,hidden=post?1.82:1.91;
    const fly=smooth(time,release,hidden);
    const open=smooth(time,.48,.92)*(1-smooth(time,hidden,hidden+.48));
    this.movingPart.rotation.x=(post?-.98:-1.43)*(reduced?Number(open>.45):open);
    this.item.visible=time<hidden;
    if(!this.item.visible)return;
    const arm=actor.userData.arms[1];
    const hand=arm?arm.localToWorld(new T.Vector3(.08,-.59,.17)):actor.localToWorld(new T.Vector3(-.31,1.49,1.58));
    hand.y+=ground;
    const local=this.root.worldToLocal(hand);
    if(time<=release)this.launch=local;
    const start=this.launch??local;
    const lip=post?new T.Vector3(0,1.41,.48):new T.Vector3(0,1.38,.035);
    const end=post?new T.Vector3(0,1.41,.29):new T.Vector3(0,.92,.035);
    this.item.position.copy(fly<.77?start.clone().lerp(lip,fly/.77):lip.lerp(end,(fly-.77)/.23));
    if(!post&&!reduced)this.item.position.y+=Math.sin(fly*Math.PI)*.32;
    this.item.rotation.set(post?.21*(1-fly):fly*4,post?-.33*turn*(1-fly):fly*3,post?.25*(1-fly):fly*2);
  }

  stop(actor){
    if(this.movingPart)this.movingPart.rotation.x=0;
    this.item?.removeFromParent();
    this.shines.removeFromParent();
    actor.position.set(this.approach.x,0,this.approach.z);
    const rig=actor.userData.schoolBody;
    rig.position.y=.43;rig.rotation.set(0,0,0);
    for(const limb of [...actor.userData.arms,...actor.userData.legs])limb.rotation.set(0,0,0);
  }
}
