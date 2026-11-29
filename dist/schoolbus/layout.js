// KW Schoolbus v223 source coordinates. Only one uniform transform fits the V69 play zone.
export const PLAYMAT_PLACEMENT={x:0,y:.14,z:2.55,scale:1.35};
export const PLAYMAT_REFERENCE={kitchen:[-1.7,0,-3.8],canopy:[1.65,0,-3.35],tower:[-2.7,0,-1.2],treehouse:[2.25,0,-.35],piano:[2.55,0,1.55],cars:[.74,.012,.12],lego:[1.25,.012,-1.95],fruit:[-2,0,-2.8],castle:[1.62,.012,-2.55]};
export const HOME_ROUTINES={fridge:{x:-18.8,z:-7.6,yaw:Math.PI/2,approach:[-16.6,0,-7.6]},wash:{x:-18.74,z:-3.9,yaw:Math.PI/2,approach:[-16.6,0,-3.9]}};
const t=PLAYMAT_PLACEMENT;
export const playmatRect=([x0,z0,x1,z1])=>[t.x+x0*t.scale,t.x+x1*t.scale,t.z+z0*t.scale,t.z+z1*t.scale];
// One perimeter definition drives the enlarged mat's visuals and collisions.
export const MAT_EDGE={left:-6,right:6,back:-4.7,front:4.3,gateLeft:-2,gateRight:0,sideGapBack:-.8,sideGapFront:1.3};
const e=MAT_EDGE;
const fence=[[-6.08,-4.7,-5.92,-.8],[-6.08,1.3,-5.92,4.3],[5.92,-4.7,6.08,-.8],[5.92,1.3,6.08,4.3],[-6,4.22,-2,4.38],[0,4.22,6,4.38],[-6,-4.78,6,-4.62]];
// The nine source prop positions and all seven native routines remain unchanged.
// Original Schoolbus meshes now live beside the enlarged fence, leaving the centre open.
export const PLAYMAT_LAYOUT={kitchen:[-4.5,0,-4],canopy:[3.9,0,-3.6],tower:[-5,0,-1.8],treehouse:[-4.8,0,3.2],piano:[4.5,0,2.8],cars:[4.8,.012,-.3],lego:[.2,.012,-3.7],fruit:[2.3,0,3.5],castle:[3.87,.012,-2.8]};
const bodies=[['kitchen',1.18,.5],['canopy',1.4,1],['tower',.55,.55],['treehouse',.6,.6],['piano',.6,1.15],['cars',.6,.85],['lego',.55,.45],['fruit',.4,.5]];
export const PLAYMAT_BLOCKS=[...fence.map(playmatRect),...bodies.map(([id,w,d])=>{const [x,,z]=PLAYMAT_LAYOUT[id];return playmatRect([x-w,z-d,x+w,z+d]);}),playmatRect([.95,3,2,4.05]),playmatRect([-4.35,-.8,-3.5,2.4])];
export const MAT_WORLD={left:e.left*t.scale,right:e.right*t.scale,back:t.z+e.back*t.scale,front:t.z+e.front*t.scale};
export const ROUTINE_BLOCKS=[[-19.48,-18.1,-8.86,-6.34],[-19.49,-17.98,-5.31,-2.49]];
