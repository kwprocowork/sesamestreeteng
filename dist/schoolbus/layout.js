// KW Schoolbus v223 source coordinates. Only one uniform transform fits the V69 play zone.
export const PLAYMAT_PLACEMENT={x:0,y:.14,z:2.55,scale:1.48,propScale:1};
export const PLAYMAT_REFERENCE={kitchen:[-1.7,0,-3.8],canopy:[1.65,0,-3.35],tower:[-2.7,0,-1.2],treehouse:[2.25,0,-.35],piano:[2.55,0,1.55],cars:[.74,.012,.12],lego:[1.25,.012,-1.95],fruit:[-2,0,-2.8],castle:[1.62,.012,-2.55]};
export const HOME_ROUTINES={fridge:{x:-13.05,z:-5.83,yaw:Math.PI/2,approach:[-10.15,0,-4.36]},wash:{x:-18.74,z:-3.9,yaw:Math.PI/2,approach:[-16.6,0,-3.9]}};
const t=PLAYMAT_PLACEMENT;
export const playmatRect=([x0,z0,x1,z1])=>[t.x+x0*t.scale,t.x+x1*t.scale,t.z+z0*t.scale,t.z+z1*t.scale];
// One perimeter definition drives the enlarged mat's visuals and collisions.
// Exact v223 mat/fence arrangement, enlarged ONLY by PLAYMAT_PLACEMENT.
export const MAT_EDGE={left:-3.05,right:3.05,back:-4.7,front:2.95,gateLeft:-2,gateRight:-1,sideGapBack:-.05,sideGapFront:.95};
const e=MAT_EDGE;
const fence=[[-3.13,-3.05,-2.97,-.05],[-3.13,.95,-2.97,2.95],[2.97,-2.05,3.13,2.95],[-3.05,2.87,-2,3.03],[-1,2.87,3.05,3.03]];
export const PLAYMAT_LAYOUT=Object.fromEntries(Object.entries(PLAYMAT_REFERENCE).map(([id,p])=>[id,[...p]]));
const bodies=[['kitchen',1.18,.5],['canopy',1.4,1],['tower',.55,.55],['treehouse',.6,.6],['piano',.6,1.15],['cars',.6,.85],['lego',.55,.45],['fruit',.4,.5]];
export const PLAYMAT_BLOCKS=[...fence.map(playmatRect),...bodies.map(([id,w,d])=>{const [x,,z]=PLAYMAT_LAYOUT[id],xx=t.x+x*t.scale,zz=t.z+z*t.scale;return [xx-w,xx+w,zz-d,zz+d];}),[t.x-3.05*t.scale,t.x-3.05*t.scale+.65,t.z-3.4*t.scale,t.z-3.4*t.scale+1.2]];
export const MAT_WORLD={left:e.left*t.scale,right:e.right*t.scale,back:t.z+e.back*t.scale,front:t.z+e.front*t.scale};
export const ROUTINE_BLOCKS=[[-13.78,-12.25,-7.10,-4.56],[-19.49,-17.98,-5.31,-2.49]];
