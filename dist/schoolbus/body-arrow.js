import {SchoolTHREE as T} from './core.js?v=104';
let texture;
// Screen-facing arrow: its tip stays exactly on the anatomical landmark.
function arrowTexture(){if(texture)return texture;const w=256,h=128,data=new Uint8Array(w*h*4),points=[[12,44],[136,44],[136,14],[244,64],[136,114],[136,84],[12,84]];
 const inside=(x,y)=>{let hit=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const a=points[i],b=points[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;};
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(!inside(x,y))continue;const edge=![[4,0],[-4,0],[0,4],[0,-4]].every(([dx,dy])=>inside(x+dx,y+dy)),i=(y*w+x)*4;data.set(edge?[255,255,245,255]:[237,42,61,255],i);}
 texture=new T.DataTexture(data,w,h);texture.flipY=true;texture.colorSpace=T.SRGBColorSpace;texture.magFilter=T.LinearFilter;texture.minFilter=T.LinearFilter;texture.needsUpdate=true;return texture;}
export function showBodyArrow(actor,target){let arrow=actor.userData.bodyArrow;if(!arrow){arrow=new T.Sprite(new T.SpriteMaterial({map:arrowTexture(),transparent:true,depthTest:false,depthWrite:false,toneMapped:false}));arrow.name='Clear red body-part arrow';arrow.center.set(244/256,.5);arrow.scale.set(1.65,.825,1);arrow.renderOrder=80;arrow.frustumCulled=false;actor.add(arrow);actor.userData.bodyArrow=arrow;}
 actor.userData.arms?.forEach(a=>{a.visible=true;a.rotation.set(0,0,0);});actor.updateWorldMatrix(true,true);arrow.position.copy(actor.worldToLocal(target.getWorldPosition(new T.Vector3())));arrow.visible=true;return arrow;}
export function hideBodyArrow(actor){if(actor.userData.bodyArrow)actor.userData.bodyArrow.visible=false;actor.userData.arms?.forEach(a=>{a.visible=true;a.rotation.set(0,0,0);});}
