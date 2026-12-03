import * as T from './assets/three.module.js';
import {createParkActor,PARK_ROSTER,animateParkActor} from './park-trailer.js?v=104';
export const SCHOOL_FILM_DURATION=24;
export const SCHOOL_FILM_SOURCE='https://www.youtube.com/watch?v=Sabpxv77cfY';
export const SCHOOL_FILM_SHOTS=[
 {start:0,end:3,title:'A bright little school day',caption:'Elmo, Abby and Cookie Monster are ready!',kind:'hello'},
 {start:3,end:8,title:'Colours and little creations',caption:'Draw a rainbow, one colour at a time.',kind:'art'},
 {start:8,end:12,title:'Make a little music',caption:'Shake, tap and chime together.',kind:'music'},
 {start:12,end:16,title:'A quiet reading moment',caption:'Turn the page. Our rainbow pops up!',kind:'library'},
 {start:16,end:22,title:'Ready, aim, hooray!',caption:'Try a basket. Cheer for your friends.',kind:'gym'},
 {start:22,end:24,title:'See you on Sesame Street',caption:'A day full of learning and friendship.',kind:'goodbye'}
];
export function schoolFilmShot(time){const t=Math.max(0,Math.min(SCHOOL_FILM_DURATION-.0001,time));const index=SCHOOL_FILM_SHOTS.findIndex(s=>t>=s.start&&t<s.end),shot=SCHOOL_FILM_SHOTS[index];return {...shot,index,local:t-shot.start,u:(t-shot.start)/(shot.end-shot.start)};}
// Original engine-native reconstruction of the school themes in the supplied reference.
// No source footage, soundtrack, private imagery or external runtime fetches.
export class SchoolFilm{
 constructor(kit){this.kit=kit;this.scene=new T.Scene();this.scene.background=new T.Color(0xf6e5b8);this.camera=new T.PerspectiveCamera(40,16/9,.1,90);this.sets=[];this.owned=[];
 this.scene.add(new T.HemisphereLight(0xfff4da,0x8b9d9e,1.7));const sun=new T.DirectionalLight(0xfff0dc,2.4);sun.position.set(-5,10,8);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12});sun.shadow.normalBias=.035;this.scene.add(sun);
 this.cast=['Elmo','Abby Cadabby','Cookie Monster'].map(name=>PARK_ROSTER.find(s=>s.name===name));this.actors=this.cast.map(s=>{const a=createParkActor(s,kit);this.scene.add(a);return a;});
 this.buildSchool();this.buildArt();this.buildMusic();this.buildLibrary();this.buildGym();this.buildPaperMagic();
 this.confetti=Array.from({length:24},(_,i)=>{const m=this.box([0xffca55,0xee7ca3,0x7bc9c5][i%3],0,0,0,.06,.14,.02,this.scene);m.visible=false;return m;});
 this.fade=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({color:0x302f51,transparent:true,opacity:0,depthTest:false,depthWrite:false,toneMapped:false}));this.fade.position.z=-.21;this.fade.renderOrder=1000;this.camera.add(this.fade);this.scene.add(this.camera);this.owned.push(this.fade.geometry,this.fade.material);this.pose(0);
 }
 box(c,x,y,z,w,h,d,parent){return this.kit.cube(c,x,y,z,w,h,d,parent);}
 orb(c,x,y,z,a,b=a,d=a,parent){return this.kit.orb(c,x,y,z,a,b,d,parent);}
 set(name,color){const g=new T.Group();g.name=name;this.scene.add(g);this.sets.push(g);this.box(color,0,-.17,0,40,.3,36,g);this.box(0xf5e8cc,0,4.4,-6,28,9,.3,g);for(const x of[-8,8])this.box(0x8dcfca,x,4.4,0,.3,9,14,g);for(const x of[-7,-3.5,0,3.5,7])this.box(0xf6c65c,x,.12,-5.7,.12,.28,.18,g);return g;}
 sign(text,x,y,z,width,parent,color='#255750'){const c=document.createElement('canvas');c.width=1024;c.height=192;const a=c.getContext('2d');a.fillStyle='#fff7db';a.fillRect(0,0,1024,192);a.fillStyle=color;a.textAlign='center';a.textBaseline='middle';let size=90;a.font=`900 ${size}px Trebuchet MS`;while(size>16&&a.measureText(text).width>950){size-=2;a.font=`900 ${size}px Trebuchet MS`;}a.fillText(text,512,99);const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(width,width*192/1024),new T.MeshStandardMaterial({map:texture,roughness:.8}));m.position.set(x,y,z);parent.add(m);this.owned.push(texture,m.geometry,m.material);return m;}
 window(x,parent){this.box(0xf8d377,x,3.7,-5.76,2.5,3.5,.15,parent);this.box(0x9edce3,x,3.7,-5.65,2.1,3.1,.08,parent);this.box(0xfffcdf,x,3.7,-5.55,.1,3.1,.08,parent);this.box(0xfffcdf,x,3.7,-5.5,2.1,.1,.08,parent);}
 buildSchool(){const g=this.set('Welcome to school',0xddc59c);this.school=g;this.window(-5.4,g);this.window(5.4,g);this.box(0x69bbae,0,2.2,-5.6,3.4,4.4,.22,g);this.box(0x3f9298,0,2.1,-5.4,2.7,4,.18,g);this.orb(0xffd164,.85,1.8,-5.2,.1,.1,.1,g);this.sign('OUR LITTLE SCHOOL',0,5.8,-5.3,7,g);for(const x of[-6.5,6.5]){this.kit.cyl(0xf0ae73,x,.4,1,.5,.8,g);this.orb(0x73b57d,x,1.1,1,.7,.7,.6,g);for(let j=0;j<5;j++)this.orb(0xf6bc5a,x+Math.sin(j*2.4)*.6,1.5+Math.cos(j)*.3,1,.13,.13,.13,g);}this.bell=this.orb(0xedbf4d,0,4.8,-5.1,.32,.4,.28,g);}
 desk(x,g){this.box(0xefbc72,x,1.05,.55,2.65,.19,1.7,g);for(const dx of[-1,1])for(const z of[-.05,1.15])this.box(0x6e9db3,x+dx,.48,z,.12,1,.12,g);this.box(0x8bbccc,x,.4,-.8,1.15,.16,.95,g);this.box(0x79b6be,x,.85,-1.2,1.15,.8,.14,g);}
 buildArt(){const g=this.set('Classroom art studio',0xd9c7a7);this.art=g;this.window(-5.7,g);this.window(5.7,g);this.sign('CREATE • COLOUR • PLAY',0,5.3,-5.5,8,g);this.crayons=[];this.papers=[];this.marks=[];for(const [i,x]of[-3.1,0,3.1].entries()){this.desk(x,g);const paper=this.box(0xfff9ed,x,1.16,.65,1.55,.025,1.1,g);this.papers.push(paper);const crayon=new T.Group();g.add(crayon);this.kit.cyl([0xef705e,0xad86d4,0x5dacc0][i],0,0,0,.065,.5,crayon);this.kit.cyl(0xf5d580,0,.29,0,.035,.09,crayon);this.crayons.push(crayon);const marks=new T.Group();g.add(marks);for(let j=0;j<5;j++){const line=this.box([0xe7766a,0x6bafc0,0xe6b44b][(i+j)%3],x-.52+j*.2,1.18,.65+Math.sin(j)*.18,.13,.015,.25,marks);line.rotation.y=j*.38;}this.marks.push(marks);}this.paperBall=this.orb(0xfff5d8,3.1,1.5,.6,.18,.2,.18,g);this.paperBall.geometry=this.paperBall.geometry.clone();this.owned.push(this.paperBall.geometry);this.kit.cyl(0x75a9a8,5.1,.5,1,.5,1,g);for(let j=0;j<4;j++)this.box([0xeab85d,0x87b7b4,0xc095ba][j%3],-2.8+j*1.8,3.6,-5.5,1.1,1.3,.1,g);}
 buildMusic(){const g=this.set('Little music studio',0xbad9d0);this.music=g;this.sign('SHAKE • TAP • CHIME',0,5.2,-5.5,8,g);this.instruments=[];const tamb=new T.Group();g.add(tamb);const ring=new T.Mesh(new T.TorusGeometry(.37,.05,10,36),new T.MeshStandardMaterial({color:0xf0bd54}));tamb.add(ring);this.owned.push(ring.geometry,ring.material);for(let i=0;i<6;i++){const a=i*Math.PI/3;this.orb(0xc7d4d4,Math.cos(a)*.36,Math.sin(a)*.36,0,.08,.08,.04,tamb);}this.instruments.push(tamb);const tri=new T.Group();g.add(tri);for(const [a,b]of[[[-.35,-.25,0],[.35,-.25,0]],[[.35,-.25,0],[0,.4,0]],[[0,.4,0],[-.35,-.25,0]]])this.kit.rod(0xb9ced4,a,b,.035,tri);this.instruments.push(tri);const drum=new T.Group();g.add(drum);this.kit.cyl(0xe78376,0,0,0,.4,.4,drum);this.kit.cyl(0xffefd6,0,.22,0,.41,.05,drum);this.instruments.push(drum);for(let i=0;i<9;i++)this.orb([0xf7be5a,0xea9cc1,0x83b4d8][i%3],-6+i*1.5,4+Math.sin(i)*.4,-5.4,.16,.16,.05,g);}
 buildLibrary(){const g=this.set('Sunny book nook',0xe0d1b2);this.library=g;this.sign('A LITTLE BOOK. A BIG ADVENTURE.',0,5.4,-5.4,10,g);for(const x of[-5.6,5.6]){this.box(0x80b3a9,x,2,-4.5,3,4,.85,g);for(const y of[.8,1.8,2.8,3.8]){this.box(0xe1bd85,x,y,-4.2,3,.1,.8,g);for(let j=0;j<7;j++)this.box([0xe99885,0xe0bf5d,0x85b7c9,0xb39bc4][j%4],x-1.15+j*.36,y+.37,-4.05,.25,.65,.36,g);}}this.box(0xeabf7b,0,1,.7,8,.18,1.8,g);const book=new T.Group();book.position.set(0,1.15,.8);g.add(book);this.box(0x77a6b8,0,0,0,2.4,.08,1.2,book);for(const x of[-.55,.55]){const page=this.box(0xfff8dc,x,.07,0,1.05,.035,1.05,book);page.rotation.z=x<0?-.08:.08;}this.page=new T.Group();this.page.position.set(0,.11,0);book.add(this.page);this.box(0xfff6de,.55,0,0,1.05,.018,1.04,this.page);}
 buildGym(){const g=this.set('School gym',0xd7b180);this.gym=g;this.sign('KEEP TRYING. CHEER TOGETHER!',0,5.8,-5.4,9,g);for(const x of[-6,6])this.box(0xf9edc3,x,.012,0,.08,.03,9,g);this.box(0xf9edc3,0,.012,-3,12,.03,.08,g);this.box(0x7ea5b3,3,2.4,-3,.18,4.8,.18,g);this.box(0x9fc8cf,3,4.2,-3,2.5,1.65,.16,g);this.box(0xfff1d1,3,4.2,-2.9,1.1,.7,.04,g);const hoop=new T.Mesh(new T.TorusGeometry(.55,.05,10,40),new T.MeshStandardMaterial({color:0xea7754}));hoop.rotation.x=Math.PI/2;hoop.position.set(3,3.75,-2.3);g.add(hoop);this.owned.push(hoop.geometry,hoop.material);for(let i=0;i<10;i++){const a=i*Math.PI/5;this.kit.rod(0xffefce,[3+Math.sin(a)*.5,3.75,-2.3+Math.cos(a)*.5],[3+Math.sin(a+.2)*.3,3.08,-2.3+Math.cos(a+.2)*.3],.015,g);}this.ball=this.orb(0xe48b42,0,1.4,1,.24,.24,.24,g);const stripe=new T.Mesh(new T.TorusGeometry(.244,.012,6,32),new T.MeshStandardMaterial({color:0x5d5545}));this.ball.add(stripe);this.owned.push(stripe.geometry,stripe.material);}
 // A drawn rainbow returns as a fold-out illustration in the reading scene.
 buildPaperMagic(){
   const colours=[0xe97465,0xf4b955,0x71ba96,0x7cadd5];
   this.rainbow=new T.Group();
   this.library.add(this.rainbow);
   this.rainbow.position.set(0,1.29,.82);
   for(const [i,colour] of colours.entries()){
     const geometry=new T.TorusGeometry(.77-i*.12,.061,8,40,Math.PI);
     const material=new T.MeshStandardMaterial({color:colour,roughness:.88});
     this.rainbow.add(new T.Mesh(geometry,material));
     this.owned.push(geometry,material);
   }
   // Joinery and seats give the reading nook a grounded silhouette at child eye level.
   for(const x of [-3.65,3.65]){
     for(const z of [.05,1.35])this.box(0x96754f,x,.48,z,.18,.96,.18,this.library);
   }
   for(const x of [-3.1,0,3.1]){
     this.box(0x84afa4,x,.48,-.12,1.05,.15,.88,this.library);
     for(const dx of [-.39,.39])this.box(0x896e59,x+dx,.23,-.11,.12,.46,.54,this.library);
   }
   // A low oak rail, warm skirting and pennants frame the school entrance.
   for(const room of this.sets){
     this.box(0xceab81,0,.22,-5.75,16,.4,.09,room);
     this.box(0xe0bd90,0,1.75,-5.75,16,.11,.09,room);
   }
   for(let i=0;i<11;i++){
     const x=(i-5)*.71,y=4.35+.026*x*x;
     const flag=new T.Shape();
     flag.moveTo(-.29,0);flag.lineTo(.29,0);flag.lineTo(0,-.42);flag.closePath();
     const geo=new T.ShapeGeometry(flag),mat=new T.MeshStandardMaterial({color:colours[i%4],side:T.DoubleSide});
     const pennant=new T.Mesh(geo,mat);
     pennant.position.set(x,y,-5.2);this.school.add(pennant);this.owned.push(geo,mat);
     if(i<10)this.kit.rod(0xa98758,[x,y,-5.21],[x+.71,4.35+.026*(x+.71)**2,-5.21],.022,this.school);
   }
   this.ink=[];
   for(const [i,x] of [-3.1,0,3.1].entries()){
     const lines=colours.map((colour,j)=>{
       const geometry=new T.TorusGeometry(.46-j*.066,.03,6,32,Math.PI);
       // Order the tube faces along the stroke, so the nib reveals a continuous line.
       const faces=geometry.index.array;
       const strokeFaces=[];
       for(let step=0;step<32;step++){
         for(let side=0;side<6;side++){
           const offset=(side*32+step)*6;
           strokeFaces.push(...faces.subarray(offset,offset+6));
         }
       }
       geometry.setIndex(strokeFaces);
       const material=new T.MeshStandardMaterial({color:colour});
       const arc=new T.Mesh(geometry,material);
       arc.rotation.x=-Math.PI/2;
       arc.position.set(x,1.19,1);
       this.art.add(arc);
       this.owned.push(geometry,material);
       return arc;
     });
     this.ink.push(lines);
     this.marks[i].visible=false;
   }
   this.notes=this.instruments.map((_,i)=>{
     const note=new T.Group();
     this.music.add(note);
     const colour=colours[i];
     this.orb(colour,0,0,0,.14,.095,.065,note);
     this.box(colour,.1,.19,0,.045,.38,.055,note);
     this.box(colour,.18,.36,0,.19,.06,.055,note);
     return note;
   });
 }
 pose(time,{reduced=false,aspect=16/9}={}){const shot=schoolFilmShot(time);this.currentShot=shot;const t=reduced?.8:shot.local,kind=shot.kind;this.sets.forEach(g=>g.visible=false);const set=kind==='hello'||kind==='goodbye'?this.school:this[kind];set.visible=true;
 this.actors.forEach((a,i)=>{animateParkActor(a,kind==='hello'||kind==='goodbye'?'wave':kind==='gym'&&t>3?'clap':'wave',t,i);a.position.x=[0,-3.1,3.1][i];a.position.z=0;a.rotation.y=i===1?.12:i===2?-.12:0;
 if(['art','library'].includes(kind)){a.position.x=[0,-3.1,3.1][i];a.userData.legs.forEach(l=>l.rotation.x=-1.3);a.position.y=.1;a.userData.arms.forEach((arm,j)=>{arm.rotation.x=-1.1+Math.sin(t*5+i)*.12;arm.rotation.z=(j?1:-1)*.28;});a.rotation.x=kind==='library'?.1:0;}
 if(kind==='music'){a.userData.arms.forEach((arm,j)=>{arm.rotation.x=-1+Math.sin(t*8+i+j)*.2;arm.rotation.z=(j?1:-1)*.5;});a.position.y=Math.abs(Math.sin(t*4+i))*.04;}
 if(kind==='gym'&&i===0){a.userData.arms.forEach((arm,j)=>{arm.rotation.x=t<1.4?-1-t*.7:t<3?-2.1:-1;arm.rotation.z=(j?1:-1)*.25;});} });
 if(kind==='art'){this.crayons.forEach((p,i)=>{const x=[-3.1,0,3.1][i];p.position.set(x+.5+Math.sin(t*7+i)*.3,1.4,.5+Math.cos(t*5+i)*.22);p.rotation.set(.7,0,-.7);this.marks[i].scale.setScalar(Math.min(1,t*.6));});this.ink.forEach((lines,i)=>{
   const progress=Math.min(4,Math.max(0,t*1.45-i*.12));
   lines.forEach((arc,j)=>{
     const fraction=T.MathUtils.clamp(progress-j,0,1);
     arc.geometry.setDrawRange(0,Math.floor(32*fraction)*36);
   });
   const stroke=Math.min(3,Math.floor(progress)),angle=Math.PI*Math.min(1,progress-stroke);
   const radius=.46-stroke*.066;
   this.crayons[i].position.set((i-1)*3.1+radius*Math.cos(angle)+.14,1.39,1-radius*Math.sin(angle));
 });const crumple=T.MathUtils.smoothstep(t,2.8,4.5);this.papers[2].scale.set(1-crumple*.85,1,1-crumple*.85);this.paperBall.visible=t>2.8;this.paperBall.position.set(3.1+crumple*.4,1.18+Math.sin(crumple*Math.PI)*.6,.65);this.paperBall.scale.setScalar(.18*crumple);this.ink[2].forEach(arc=>arc.visible=crumple<.2);}
 if(kind==='music')this.instruments.forEach((p,i)=>{p.position.set([-3.1,0,3.1][i],1.4+Math.sin(t*8+i)*.1,.9);p.rotation.z=Math.sin(t*8+i)*.17;});
 if(kind==='library'){
   const turn=T.MathUtils.smoothstep(t,.3,1.6);
   this.page.rotation.z=turn*Math.PI;
   this.rainbow.scale.y=.01+.99*T.MathUtils.smoothstep(t,1.35,2.25);
   this.rainbow.rotation.x=-(1-turn)*1.45;
 }
 if(kind==='music')this.notes.forEach((note,i)=>{
   const beat=(t*.78+i/3)%1;
   note.position.set((i-1)*3.1+.45+beat*.5,1.65+beat*1.45,.9);
   note.rotation.z=.18*Math.sin(beat*Math.PI*2);
   note.scale.setScalar(reduced?0:Math.sin(beat*Math.PI));
 });
 if(kind==='gym'){const u=T.MathUtils.clamp((t-.8)/1.8,0,1);this.ball.position.set(u*3,1.7+u*2.05+Math.sin(u*Math.PI)*2.5,1-u*3.3);if(t>2.6)this.ball.position.y=3.75-Math.min(3.45,(t-2.6)*3.4);this.ball.rotation.x=t*4;}
 this.confetti.forEach((m,i)=>{m.visible=!reduced&&(kind==='goodbye'||kind==='gym'&&t>3.2);m.position.set(Math.sin(i*2.4)*5,5-((t*.8+i*.19)%4.5),Math.cos(i*1.8)*2);m.rotation.set(t+i,t*.5,i);});this.bell.rotation.z=!reduced&&(kind==='hello'||kind==='goodbye')?Math.sin(t*10)*.15:0;
 // Hold each axis through its shot. Tilt down for drawing and lift toward the hoop.
 const travel=reduced?0:T.MathUtils.smoothstep(shot.u,0,1);
 const views={
   hello:[-.8,3.15,11.4,0,1.65,-.4],
   art:[1.1,5.25,9.6,.15,1.12,.35],
   music:[-.65,2.6,9.8,0,1.65,.1],
   library:[.9,3.4,9.8,0,1.45,.5],
   gym:[-2.1,3.7,12.7,.95,2.25,-.8],
   goodbye:[0,2.8,10.7,0,1.65,0]
 };
 const [x,y,z,tx,ty,tz]=views[kind];
 this.camera.aspect=aspect;
 this.camera.position.set(x+travel*.22,y,z-travel*.45);
 this.camera.lookAt(tx,ty,tz);this.camera.updateProjectionMatrix();this.camera.updateMatrixWorld(true);this.fade.material.opacity=reduced?0:Math.max(0,1-shot.local/.2,(shot.local-(shot.end-shot.start-.2))/.2)*.7;return shot;
 }
 dispose(){this.scene.removeFromParent();for(const o of this.owned)o.dispose();this.owned=[];}
}
export class SchoolFilmTrailer{
 constructor(host,kit){this.host=host;this.film=new SchoolFilm(kit);this.cast=this.film.cast;this.renderer=new (kit.Renderer||T.WebGLRenderer)({antialias:true});this.renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,1.5));this.renderer.outputColorSpace=T.SRGBColorSpace;this.renderer.toneMapping=T.ACESFilmicToneMapping;this.renderer.toneMappingExposure=.95;this.renderer.shadowMap.enabled=true;this.renderer.shadowMap.type=T.PCFSoftShadowMap;this.renderer.domElement.setAttribute('aria-hidden','true');host.appendChild(this.renderer.domElement);this.time=0;this.resize();this.observer=typeof ResizeObserver==='undefined'?null:new ResizeObserver(()=>this.resize());this.observer?.observe(host);}
 newCast(){this.time=0;return this.cast.map(s=>s.name);}
 resize(){const r=this.host.getBoundingClientRect();if(!r.width||!r.height)return;this.renderer.setSize(r.width,r.height);this.render(this.time);}
 render(t){this.time=t;this.film.pose(t,{reduced:typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches,aspect:this.film.camera.aspect});this.renderer.render(this.film.scene,this.film.camera);}
}
