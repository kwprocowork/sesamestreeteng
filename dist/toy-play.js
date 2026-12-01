import {motionEase} from './schoolbus/motion-curves.js?v=95';
import * as THREE from './assets/three.module.js';
import {homeModel} from './home-models.js?v=95';
import {HOME_ITEM} from './home-goods.js?v=95';
import {SHOP_ITEMS,attachAccessory} from './shop.js?v=95';
import {MAT_WORLD,PLAYMAT_BLOCKS} from './schoolbus/layout.js?v=95';
export const MAT_SLOTS=[[-3.9,6.4],[-1.8,6.4],[.3,6.4],[2.4,6.4],[-3.9,4.2],[-1.8,4.2],[-3.9,2],[-1.8,2]];
const catalog=new Map(SHOP_ITEMS.map(i=>[i.id,i]));
const ownedToy=(s,id)=>s.ownedItems?.includes(id)&&catalog.has(id);
export const ITEM_LINES={carry:'Carry your item to the playmat. Tap a clear place to put it down.',placed:'Your item has a new home! You can pick it up and move it again.',blocked:'That place is busy. Choose a clear space on the playmat.',play:'I like my lovely things. Let us play together!'};
export function normalizeToyPlay(s){s.playmatToys=[...new Set(Array.isArray(s.playmatToys)?s.playmatToys:[])].filter(id=>ownedToy(s,id));if(!ownedToy(s,s.carriedToy)||s.playmatToys.includes(s.carriedToy))s.carriedToy=null;s.playmatPositions=Object.fromEntries(Object.entries(s.playmatPositions||{}).filter(([id,p])=>s.playmatToys.includes(id)&&Number.isFinite(p?.x)&&Number.isFinite(p?.z)).map(([id,p])=>[id,{x:Math.max(MAT_WORLD.left+.7,Math.min(MAT_WORLD.right-.7,p.x)),z:Math.max(MAT_WORLD.back+.7,Math.min(MAT_WORLD.front-.7,p.z)),turn:Number.isFinite(p.turn)?p.turn:0}]));s.playmatToys.forEach((id,i)=>{s.playmatPositions[id]??={x:MAT_SLOTS[i%MAT_SLOTS.length][0],z:MAT_SLOTS[i%MAT_SLOTS.length][1],turn:0};});s.carriedTurn=Number.isFinite(s.carriedTurn)?s.carriedTurn:0;if(!s.originalMatClearance84){s.playmatPositionsBeforeOriginalMat84=structuredClone(s.playmatPositions);for(const id of s.playmatToys){const p=s.playmatPositions[id];if(canPlaceMatItem(s,id,p.x,p.z,p.turn))continue;let found=false;for(let z=-1.2;z<7&&!found;z+=1.2)for(let x=-5;x<6&&!found;x+=1.2)if(canPlaceMatItem(s,id,x,z,p.turn)){s.playmatPositions[id]={x,z,turn:p.turn};found=true;}}s.originalMatClearance84=true;}return s;}
export function takeShelfToy(s,id){normalizeToyPlay(s);if(!ownedToy(s,id)||s.carriedToy||s.playmatToys.includes(id))return false;s.carriedToy=id;s.carriedTurn=0;return true;}
export function pickUpMatItem(s,id){normalizeToyPlay(s);if(s.carriedToy||!s.playmatToys.includes(id))return false;s.carriedTurn=s.playmatPositions[id]?.turn||0;s.playmatToys=s.playmatToys.filter(v=>v!==id);delete s.playmatPositions[id];s.carriedToy=id;return true;}
export function itemFootprint(id,turn=0){const it=catalog.get(id),size=it?.size|| (id==='toy-train'?[2.8,1.1]:id==='toy-bus'?[1.9,1.1]:[1.4,1.25]);return Math.abs(Math.sin(turn))>.7?[size[1],size[0]]:size;}
export function canPlaceMatItem(s,id,x,z,turn=0){if(!ownedToy(s,id)||!Number.isFinite(x)||!Number.isFinite(z))return false;const [w,d]=itemFootprint(id,turn),r=[x-w/2-.12,x+w/2+.12,z-d/2-.12,z+d/2+.12];if(r[0]<MAT_WORLD.left+.15||r[1]>MAT_WORLD.right-.15||r[2]<MAT_WORLD.back+.15||r[3]>MAT_WORLD.front-.15)return false;const blocks=[...PLAYMAT_BLOCKS,...s.playmatToys.filter(v=>v!==id).map((v,i)=>{const p=s.playmatPositions?.[v]||{x:MAT_SLOTS[i%MAT_SLOTS.length][0],z:MAT_SLOTS[i%MAT_SLOTS.length][1],turn:0},[w,d]=itemFootprint(v,p.turn);return[p.x-w/2,p.x+w/2,p.z-d/2,p.z+d/2];})];return !blocks.some(b=>r[0]<b[1]&&r[1]>b[0]&&r[2]<b[3]&&r[3]>b[2]);}
export function placeMatToy(s,point=null){normalizeToyPlay(s);if(!s.carriedToy)return false;let p=point;if(!p){const candidates=MAT_SLOTS.map(([x,z])=>({x,z}));for(let z=MAT_WORLD.front-1;z>MAT_WORLD.back+1;z-=.8)for(let x=MAT_WORLD.left+1;x<MAT_WORLD.right-1;x+=.8)candidates.push({x,z});p=candidates.find(p=>canPlaceMatItem(s,s.carriedToy,p.x,p.z,s.carriedTurn));}if(!p||!canPlaceMatItem(s,s.carriedToy,p.x,p.z,s.carriedTurn))return false;const id=s.carriedToy;s.playmatToys.push(id);s.playmatPositions[id]={x:p.x,z:p.z,turn:s.carriedTurn};delete s.houseLayout?.[id];if(s.houseSheets===id)s.houseSheets=null;if(s.housePlush===id)s.housePlush=null;if(s.equippedItem===id)s.equippedItem=null;s.carriedToy=null;s.carriedTurn=0;return true;}
export function putAwayToy(s,id){normalizeToyPlay(s);if(!ownedToy(s,id))return false;const at=s.playmatToys.indexOf(id);if(at>=0){s.playmatToys.splice(at,1);delete s.playmatPositions[id];}else if(s.carriedToy===id)s.carriedToy=null;else return false;return true;}
export function purchasedModel(id,kit){const it=catalog.get(id);if(!it)return new THREE.Group();if(HOME_ITEM.has(id)){const g=homeModel(id,kit);if(it.kind==='sheet'){for(let i=0;i<3;i++)kit.cube(it.color?new THREE.Color(it.color).getHex():0xb6cbdc,0,.08+i*.09,0,1.1,.09,.8,g);}return g;}const dummy=new THREE.Group();dummy.userData.spec={name:'Elmo'};dummy.userData.arms=[];const accessory=attachAccessory(dummy,id);if(!accessory)return new THREE.Group();accessory.removeFromParent();accessory.position.set(0,0,0);const b=new THREE.Box3().setFromObject(accessory),c=b.getCenter(new THREE.Vector3());accessory.position.set(-c.x,-b.min.y,-c.z);const g=new THREE.Group();g.add(accessory);return g;}
export function poseToy(model,id,u,reduced=false){u=motionEase(u);const wave=reduced?0:Math.sin(u*Math.PI),turn=reduced?0:Math.sin(u*Math.PI*2);model.position.set(0,0,0);model.rotation.set(0,0,0);model.scale.setScalar(1);
 if(id==='toy-train'||id==='toy-bus'){model.position.x=turn*1.15;model.rotation.y=turn*.18;}
 if(id==='toy-rocket'){model.position.y=wave*2;model.rotation.z=turn*.12;}
 if(id==='toy-blocks'){model.children.forEach((o,i)=>{o.userData.playBase??=o.position.clone();o.position.copy(o.userData.playBase);o.position.y+=wave*(i+1)*.15;o.rotation.z=turn*(i%2?.2:-.2);});}
 if(id==='toy-duck'){model.position.y=Math.abs(turn)*.35;model.rotation.z=turn*.18;model.rotation.y=turn*.35;}
 if(id==='toy-drum'){model.scale.y=1-Math.abs(turn)*.13;model.children.slice(-2).forEach((o,i)=>o.rotation.z=turn*(i?1:-1)*.6);}
}
export class ToyPlayWorld{
 constructor(house,kit){this.root=new THREE.Group();this.root.name='Owned playmat toys';house.add(this.root);this.kit=kit;this.toys=new Map();this.signature='';this.effect=null;this.carried=null;}
 sync(state){normalizeToyPlay(state);const signature=JSON.stringify([state.playmatToys,state.playmatPositions,state.carriedToy,state.carriedTurn]);if(signature===this.signature)return;this.signature=signature;this.carriedTurn=state.carriedTurn;this.root.clear();this.toys.clear();this.effect=null;this.carried=null;
 state.playmatToys.forEach((id,i)=>{const anchor=new THREE.Group();const at=state.playmatPositions[id]||{x:MAT_SLOTS[i%MAT_SLOTS.length][0],z:MAT_SLOTS[i%MAT_SLOTS.length][1],turn:0};anchor.position.set(at.x,.19,at.z);anchor.rotation.y=at.turn;this.root.add(anchor);const scale=new THREE.Group();scale.scale.setScalar(HOME_ITEM.get(id)?.kind==='toy'?2.2:1);anchor.add(scale);const model=purchasedModel(id,this.kit);scale.add(model);model.traverse(o=>o.userData.playToy=id);this.toys.set(id,{anchor,model});});
 if(state.carriedToy){this.carried=purchasedModel(state.carriedToy,this.kit);const b=new THREE.Box3().setFromObject(this.carried).getSize(new THREE.Vector3());this.carried.scale.setScalar(Math.min(1.5,1.2/Math.max(b.x,b.y,b.z,.1)));this.root.add(this.carried);for(const [x,z]of MAT_SLOTS)if(canPlaceMatItem(state,state.carriedToy,x,z,state.carriedTurn)){const disc=new THREE.Mesh(new THREE.CircleGeometry(.48,24),new THREE.MeshBasicMaterial({color:0x9ce4c1,transparent:true,opacity:.7,side:THREE.DoubleSide,depthWrite:false}));disc.rotation.x=-Math.PI/2;disc.position.set(x,.21,z);disc.userData.placementSpot={x,z};this.root.add(disc);const ring=new THREE.Mesh(new THREE.TorusGeometry(.5,.035,6,24),new THREE.MeshBasicMaterial({color:0x407e69}));ring.rotation.x=-Math.PI/2;ring.position.copy(disc.position);this.root.add(ring);}
}
 }
 pickPlacement(ray){this.root.updateMatrixWorld(true);const h=ray.intersectObjects(this.root.children.filter(o=>o.userData.placementSpot),true)[0];return h?.object.userData.placementSpot;}
 nearest(position){return [...this.toys.entries()].filter(([,t])=>position.clone().setY(0).distanceTo(t.anchor.position.clone().setY(0))<3).sort((a,b)=>position.distanceTo(a[1].anchor.position)-position.distanceTo(b[1].anchor.position))[0]?.[0];}
 pick(ray){this.root.updateMatrixWorld(true);return ray.intersectObjects([...this.toys.values()].map(t=>t.model),true)[0]?.object.userData.playToy;}
 play(id,position){const t=this.toys.get(id);if(!t||this.effect||position.clone().setY(0).distanceTo(t.anchor.position.clone().setY(0))>=3)return false;this.effect={id,time:0};return true;}
 tick(dt,player,{paused=false,reduced=false}={}){if(paused)return;if(this.carried){this.carried.position.copy(player.position).add(new THREE.Vector3(1.1,.65,.45));this.carried.rotation.y=player.rotation.y+(this.carriedTurn||0);}
 if(this.effect){const e=this.effect;e.time=Math.min(3,e.time+dt);poseToy(this.toys.get(e.id).model,e.id,e.time/3,reduced);if(e.time===3){poseToy(this.toys.get(e.id).model,e.id,0,true);this.effect=null;}}
 }
}

// One-time arrangement of already placed toys; later manual moves remain untouched.
export function arrangeFenceToys(s){
 const ids=s.playmatToys.filter(id=>catalog.get(id)?.kind==='toy'),before=structuredClone(s.playmatPositions||{});
 const candidates=[];for(const x of[-6.6,6.6])for(const z of[-2.3,-.3,5.7,7])candidates.push({x,z});for(const z of[7.1,-2.8])for(const x of[-5.8,-3.9,1.3,3.3,5.5])candidates.push({x,z});
 for(const id of ids){const old=before[id];let best=null;outer:for(const p of candidates)for(const turn of[old?.turn||0,Math.PI/2])if(canPlaceMatItem(s,id,p.x,p.z,turn)){best={...p,turn};break outer;}if(best)s.playmatPositions[id]=best;}return s;
}

// A new home visit starts tidy; ownership and all progress stay intact.
export function tidyHomeToys(s){normalizeToyPlay(s);if(s.playmatToys.length||s.carriedToy){s.lastTidiedToyPositions=structuredClone(s.playmatPositions);s.playmatToys=[];s.playmatPositions={};s.carriedToy=null;s.carriedTurn=0;}return s;}
