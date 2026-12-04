import * as THREE from './assets/three.module.js';

export const STARTER_FURNITURE={
  table:{name:'Play table',size:[2.26,1.48],storage:[10.42,7.25],color:0xf6bd76},
  'mint-chair':{name:'Mint chair',size:[.94,.98],storage:[10.5,9.35],color:0x81cdb9},
  'peach-chair':{name:'Peach chair',size:[.94,.98],storage:[10.5,5.15],color:0xf4a994},
};

export function starterFurnitureState(data){
  const raw=data.starterFurniture||{};
  const placed={};
  for(const id of Object.keys(STARTER_FURNITURE)){
    const p=raw.placed?.[id];
    if(p&&Number.isFinite(p.x)&&Number.isFinite(p.z)&&Math.abs(p.x)<13.5&&Math.abs(p.z)<10){
      placed[id]={x:p.x,z:p.z,turn:((Math.trunc(p.turn)||0)%4+4)%4};
    }
  }
  const held=Object.hasOwn(STARTER_FURNITURE,raw.held)&&!placed[raw.held]?raw.held:null;
  return data.starterFurniture={placed,held,turn:((Math.trunc(raw.turn)||0)%4+4)%4};
}

export function restoreStarterFurniture(data){
  const state=starterFurnitureState(data);
  state.placed={};
  state.held=null;
  state.turn=0;
  return state;
}

export function livingRoomChairs(state){
  return Object.entries(state.placed).flatMap(([id,placement])=>id==='table'?[]:[{
    id,x:placement.x,z:placement.z,yaw:placement.turn*Math.PI/2
  }]);
}

export function starterBox(id,x,z,turn=0){
  const size=STARTER_FURNITURE[id].size;
  const [w,d]=turn%2?[size[1],size[0]]:size;
  return [x-w/2-.23,x+w/2+.23,z-d/2-.23,z+d/2+.23];
}

export function starterFurnitureBlocks(state,storage=false){
  if(!state)return [];
  return Object.entries(STARTER_FURNITURE).flatMap(([id,item])=>{
    if(storage)return state.held!==id&&!state.placed[id]?[starterBox(id,...item.storage)]:[];
    const p=state.placed[id];
    return p?[starterBox(id,p.x,p.z,p.turn)]:[];
  });
}

function makeFurniture(id,box){
  const item=STARTER_FURNITURE[id],model=new THREE.Group();
  model.name=item.name;
  model.userData.starterFurniture=id;
  const table=id==='table',[w,d]=item.size,top=table?1.45:.74;
  for(const x of [-w*.38,w*.38])for(const z of [-d*.36,d*.36]){
    box(0xba8864,x,top*.46,z,.15,top*.94,.15,model);
    box(0xe7a06c,x,.12,z,.18,.22,.18,model);
  }
  box(item.color,0,top,0,w,.16,d,model);
  if(table)box(0xffdca1,0,top+.075,0,w-.15,.06,d-.16,model);
  else{
    for(const x of [-.37,.37])box(0xba8864,x,1.13,-.39,.125,.93,.125,model);
    box(item.color,0,1.56,-.40,w,.39,.15,model);
  }
  return model;
}

export function buildStarterFurniture(house,storage,box){
  const models=new Map(Object.keys(STARTER_FURNITURE).map(id=>[id,makeFurniture(id,box)]));
  const carry=new THREE.Group();
  carry.name='Carried house furniture';
  const forward=new THREE.Vector3();
  let state=null;
  return {
    models,carry,
    sync(next){
      state=next;
      for(const [id,model] of models){
        const placed=state.placed[id],held=state.held===id;
        (placed?house:held?carry:storage).add(model);
        model.scale.setScalar(held?.48:1);
        const [x,z]=placed?[placed.x,placed.z]:held?[0,0]:STARTER_FURNITURE[id].storage;
        model.position.set(x,0,z);
        model.rotation.y=(placed?.turn||0)*Math.PI/2;
      }
    },
    tick(player,atHome){
      const visible=atHome&&!!state?.held&&player.visible;
      carry.visible=visible;
      if(!visible)return;
      if(!carry.parent)player.parent?.add(carry);
      forward.set(Math.sin(player.rotation.y),0,Math.cos(player.rotation.y));
      carry.position.copy(player.position).addScaledVector(forward,.90);
      carry.position.y+=.82;carry.rotation.y=player.rotation.y+state.turn*Math.PI/2;
    },
  };
}
