import {SchoolTHREE as T,schoolMaterial as M} from './core.js?v=104';
import {parkKit} from './park-kit.js?v=104';
// A single musical stage, with decorations behind the teaching area.
export function decorateBandstand(root){const g=new T.Group();g.name='Boogie music pavilion';root.add(g);const k=parkKit(g),landmarks=[];
 const tube=(points,r,c)=>{const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),m=new T.Mesh(new T.TubeGeometry(curve,40,r,8,false),M(c));m.castShadow=true;g.add(m);return m;};
 for(const [i,color]of [0xf4c777,0xe8a5b8,0x9bcfc5].entries()){const width=15-i*.55,height=7.6-i*.5,z=-31+i*.15;landmarks.push(tube([[-width,.12,z],[-width,4.7,z],[-width*.72,height,z],[0,height+.9,z],[width*.72,height,z],[width,4.7,z],[width,.12,z]],.16,color));}
 for(const side of[-1,1]){const x=side*16;k.box(2.4,3.5,1.3,x,1.8,-27,0x548d9a);k.box(2.16,3.18,.1,x,1.8,-26.29,0x325b6a);for(const y of[1.1,2.5]){const cone=new T.Mesh(new T.CylinderGeometry(.53,.53,.13,32),M(0xe7c58e));cone.rotation.x=Math.PI/2;cone.position.set(x,y,-26.18);g.add(cone);const centre=new T.Mesh(new T.SphereGeometry(.18,12,8),M(0x66899a));centre.position.set(x,y,-26.06);g.add(centre);}k.planter(side*18,-30,2);}
 for(let i=0;i<15;i++){const x=-13+i*26/14,y=6.7+.8*Math.pow(x/13,2),bulb=k.orb(.16,x,y,-30.6,i%2?0xffd77c:0xffedbc);bulb.material=bulb.material.clone();bulb.material.emissive.set(0xffb74b);bulb.material.emissiveIntensity=.35;}
 tube([[-13,7.5,-30.6],[-6.5,6.9,-30.6],[0,6.7,-30.6],[6.5,6.9,-30.6],[13,7.5,-30.6]],.025,0xbca77c);
 for(const [x,y,z,c]of[[-9,4.1,-30,0x659ead],[8,4.5,-30,0xd789a8]]){const note=new T.Group();note.name='Sculpted musical note';note.position.set(x,y,z);g.add(note);const nk=parkKit(note);const head=nk.orb(.5,0,0,0,c);head.scale.set(1.3,.7,.5);nk.box(.12,1.9,.13,.49,.9,0,c);nk.box(.85,.14,.13,.84,1.8,0,c);note.rotation.z=x<0?-.15:.15;landmarks.push(note);}
 // Inlaid edge keys stay flush, so the player can walk across the whole deck.
 for(let i=0;i<28;i++){const x=-15+i*30/27;k.box(.9,.018,1.25,x,.072,-10.8,0xfff4d6);if(![2,6].includes(i%7))k.box(.38,.035,.65,x+.44,.096,-11.1,0x4d6c70);}
 return {landmarks};}
