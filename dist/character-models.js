import * as THREE from './assets/three.module.js';
import {addSignatureHair} from './character-design.js?v=104';

export const CHARACTERS=[{name:'Elmo',color:0xd51b2d,nose:0xf18a22},{name:'Cookie Monster',color:0x155fac,nose:null},{name:'Grover',color:0x417eb4,nose:0xe48ca3},{name:'Rosita',color:0x41aea1,nose:0xebb45a},{name:'Zoe',color:0xf6ae32,nose:0xf07bab},{name:'Bert',color:0xe7c962,nose:0xe79a52},{name:'Ernie',color:0xe8a261,nose:0xe86346},{name:'Julia',color:0xf5d43c,nose:0xe8a13d},{name:'Oscar',color:0x7d9760,nose:null},{name:'Snuffleupagus',color:0x947154,nose:0x947154},{name:'Tamir',color:0xbb7a43,nose:0xee779c},{name:'Ji-Young',color:0xe4ae7d,nose:0xe46ba1},{name:'Baby Bear',color:0x995529,nose:0x352820},{name:'Abby Cadabby',color:0xf19ac2,nose:0xe96894}];

export function createCharacterModel(spec,kit,detail=true){
 const {orb,cube,rod,mesh,fur}=kit;
 if(spec.name==='Snuffleupagus')return snuffyModel(spec,kit);
 const g=new THREE.Group(),c=spec.color,cookie=spec.name==='Cookie Monster',bert=spec.name==='Bert',human=['Julia','Tamir','Ji-Young','Ernie','Bert','Gabrielle','Count von Count'].includes(spec.name),headX=bert?.43:cookie?.72:.61;
 orb(c,0,1.02,0,cookie?.57:.49,.65,.39,g);orb(c,0,2.01,.02,headX,bert?.72:.55,.49,g);
 if(detail&&!human){fur(g,c,[0,1.02,0],[cookie?.57:.49,.65,.39],2200);fur(g,c,[0,2.01,.02],[headX,bert?.72:.55,.49],3200)}
 const arms=[],legs=[];for(const side of[-1,1]){
 const arm=new THREE.Group();arm.position.set(side*.46,1.4,0);arm.rotation.z=side*.22;
 orb(c,side*.13,-.25,0,.17,.38,.18,arm);orb(c,side*.21,-.55,.035,.21,.18,.2,arm);
 if(detail&&!human){fur(arm,c,[side*.13,-.25,0],[.17,.38,.18],420);fur(arm,c,[side*.21,-.55,.035],[.21,.18,.2],240)}
 for(let f=0;f<4;f++)orb(c,side*.21+(f-1.5)*.075,-.67,.12,.047,.105,.052,arm);
 g.add(arm);arms.push(arm);
 const leg=new THREE.Group();leg.position.set(side*.23,.43,0);orb(c,0,-.11,0,.19,.32,.18,leg);orb(c,0,-.32,.16,.26,.15,.34,leg);if(detail&&!human)fur(leg,c,[0,-.11,0],[.19,.32,.18],350);g.add(leg);legs.push(leg);
 }
 const mouth=new THREE.Group();mouth.position.set(0,1.94,.6);
 const shape=new THREE.Shape();shape.moveTo(-.37,0);shape.quadraticCurveTo(0,.06,.37,0);shape.bezierCurveTo(.3,-.34,-.3,-.34,-.37,0);
 const abbyMouth=spec.name==='Abby Cadabby';
 if(abbyMouth){mouth.position.set(0,1.875,.511);mouth.scale.x=.84;}
 const rosyMouth=['Abby Cadabby','Julia','Zoe','Ernie','Bert'].includes(spec.name);
 const inside=new THREE.Mesh(new THREE.ShapeGeometry(shape,28),new THREE.MeshStandardMaterial({color:abbyMouth?0xdb5289:rosyMouth?0xa43049:0x30252b,roughness:1,side:THREE.DoubleSide}));mouth.add(inside);orb(abbyMouth?0xff8fb3:rosyMouth?0xed6c87:0xc96c71,0,abbyMouth?-.165:-.2,.016,abbyMouth?.158:rosyMouth?.20:.16,abbyMouth?.067:rosyMouth?.105:.05,.018,mouth);g.add(mouth);
 const eyes=[];
 if(!abbyMouth)for(const side of [-1,1]){
  const socket=new THREE.Group();
  socket.position.set(side*.205,2.3+(cookie&&side===-1?.05:0),.43);
  g.add(socket);eyes.push(socket);
  const eye=orb(0xfffdf2,0,0,0,.215,.24,.185,socket);
  eye.material=new THREE.MeshPhysicalMaterial({color:0xfffdf2,roughness:.23,clearcoat:.35});
  const px=side*(cookie?.03:-.05),py=-.015+(cookie&&side===1?.035:0);
  orb(0x162323,px,py,.177,.072,.091,.025,socket);
  orb(0xffffff,px-.021,py+.035,.20,.023,.027,.009,socket);
 }
 if(!abbyMouth&&spec.nose!==null&&spec.name!=='Baby Bear')orb(spec.nose,0,2.055,.62,spec.name==='Grover'?.22:.18,bert?.28:['Zoe','Abby Cadabby'].includes(spec.name)?.13:.22,.17,g);
 if(spec.name==='Rosita'){for(let i=0;i<6;i++){const a=i*Math.PI/3;orb(0xf4cc59,.48+Math.cos(a)*.105,2.38+Math.sin(a)*.105,.31,.08,.08,.03,g)}orb(0xfff3c0,.48,2.38,.345,.055,.055,.035,g);for(let i=0;i<10;i++){const hair=orb(0x65c6b3,-.45+i*.1,2.49+(i%3)*.065,.015,.07,.19,.09,g);hair.rotation.z=(i-5)*-.13}}
 if(spec.name==='Bert')cube(0x39362b,0,2.47,.44,.5,.06,.08,g);
 if(spec.name==='Snuffleupagus')orb(c,0,1.7,.68,.16,.49,.18,g);

 if(['Bert','Ernie'].includes(spec.name)){const shirt=orb(spec.name==='Bert'?0x80a56a:0xcf4942,0,1.04,.015,.51,.55,.4,g);for(let j=0;j<5;j++){const stripe=mesh(new THREE.TorusGeometry(.46,.035,6,32),j%2?0xf4d56e:0x477b9c,0,.73+j*.14,.02,1,.75,1,g);stripe.rotation.x=Math.PI/2}}
 if(spec.name==='Zoe'){
  const gold=[0xf6ac30,0xfcc354,0xe89826];
  for(const side of [-1,1]){
   for(let i=0;i<19;i++){
    const u=i/18,lock=orb(gold[i%3],side*(.32+.21*u),2.32-.38*u,.14+.13*Math.sin(i),.045,.21,.045,g);
    lock.rotation.z=side*(.55+u*.6);
   }
   for(let i=0;i<8;i++){const tuft=orb(gold[i%3],side*(.08+i*.049),2.54,.02,.036,.16,.038,g);tuft.rotation.z=side*(.3+i*.09);}
   for(let j=0;j<4;j++){const angle=j*Math.PI/2;orb(side===1?0xe95370:0x947dc8,side*.54+Math.cos(angle)*.055,2.24+Math.sin(angle)*.055,.31,.044,.054,.025,g);}
  }
  mouth.scale.set(1.16,1.09,1);
  for(let i=0;i<15;i++){const angle=i*Math.PI*2/15;orb([0xe76790,0xa57cce,0xe98560][i%3],Math.sin(angle)*.38,1.53-.11*Math.cos(angle),Math.cos(angle)*.38,.054,.058,.05,g);}
 }
 if(spec.name==='Oscar'){const can=mesh(new THREE.CylinderGeometry(.55,.49,.95,32),0x929c99,0,.5,0,1,1,1,g);for(let j=0;j<12;j++){const a=j*Math.PI/6;cube(0xb3bcb7,Math.sin(a)*.52,.5,Math.cos(a)*.52,.035,.9,.035,g)}}
 addSignatureHair(g,spec.name,arms,orb,rod);g.userData={arms,legs,mouth,eyes,spec,pose:'file',ready:Promise.resolve()};return g;
}

function snuffyModel(spec,{orb,rod,fur}){const g=new THREE.Group(),legs=[];orb(spec.color,0,1.25,-.1,.92,.73,1.25,g);fur(g,spec.color,[0,1.25,-.1],[.92,.73,1.25],2200);orb(spec.color,0,1.55,.9,.67,.6,.65,g);fur(g,spec.color,[0,1.55,.9],[.67,.6,.65],1300);for(const x of[-.56,.56])for(const z of[-.8,.65]){const leg=new THREE.Group();leg.position.set(x,.47,z);orb(spec.color,0,0,0,.28,.43,.28,leg);g.add(leg);legs.push(leg)}for(const side of[-1,1]){orb(0xf4f0cc,side*.3,1.84,1.4,.19,.23,.12,g);orb(0x29362c,side*.3,1.84,1.51,.07,.11,.02,g);for(let j=0;j<3;j++)rod(0x4a3025,[side*.3+(j-1)*.09,2.02,1.47],[side*.3+(j-1)*.11,2.18,1.5],.025,g)}for(let i=0;i<7;i++)orb(spec.color,0,1.35-i*.13,1.42+i*.075,.2-i*.012,.2,.2,g);const mouth=new THREE.Group();g.add(mouth);g.userData={arms:[],legs,mouth,spec,pose:'file',ready:Promise.resolve()};return g;}
