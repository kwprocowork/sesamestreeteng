import * as THREE from './assets/three.module.js';

const rainbow=[0xffd356,0xf59b45,0xdf5479,0x6b62aa];
function ribbon(parent,color,centre,side,width){
  const vertices=[],indices=[];
  for(let i=0;i<=64;i++){
    const point=centre(i/64),delta=side.clone().multiplyScalar(width/2);
    vertices.push(...point.clone().sub(delta).toArray(),...point.add(delta).toArray());
    if(i){const a=i*2-2;indices.push(a,a+1,a+2,a+1,a+3,a+2);}
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geo.setIndex(indices);geo.computeVertexNormals();
  const mesh=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color,roughness:.86,side:THREE.DoubleSide}));
  mesh.receiveShadow=true;parent.add(mesh);
}
function note(kit,parent,x,y,z,color,scale=1,double=false){
  const {box,orb}=kit,group=new THREE.Group();parent.add(group);group.position.set(x,y,z);
  group.scale.setScalar(scale);
  for(const dx of double?[-.43,.43]:[0]){
    const head=orb(color,dx,-.42,.015,.29,.19,.062,group);
    head.rotation.z=.29;
    box(color,dx+.20,.09,.016,.11,1,.08,group);
  }
  if(double)box(color,.20,.53,.02,.94,.16,.08,group).rotation.z=.14;
  else orb(color,.31,.48,.02,.22,.10,.058,group).rotation.z=-.37;
  return group;
}
export function decorateMusicRoom(kit,shell){
  const {house,box,orb,cyl}=kit,{back,front,left,ceiling}=shell;
  const trim=new THREE.Group();trim.name='Rainbow floor and ceiling tracks';house.add(trim);
  for(const [i,color] of rainbow.entries()){
    ribbon(trim,color,t=>new THREE.Vector3(-4.25+.52*i-1.98*Math.sin(t*Math.PI*1.52),.017,front-.42-(front-back-.92)*t),new THREE.Vector3(1,0,0),.52);
    ribbon(trim,color,t=>new THREE.Vector3(-5.1+.60*i-1.63*Math.sin(t*Math.PI*1.52),ceiling-.153,front-.4-(front-back-.83)*t),new THREE.Vector3(1,0,0),.60);
    ribbon(trim,color,t=>new THREE.Vector3(-13.3+26.6*t,5.73+i*.30+.55*Math.sin(t*Math.PI*2),back+.164),new THREE.Vector3(0,1,0),.30);
  }
  const header=new THREE.Group();header.name='Musical wall relief';house.add(header);
  for(const [i,x] of [-11.3,-8.8,-5.7,-2.4,1.9,4.9,8.1,11.4].entries()){
    const n=note(kit,header,x,7.35+(i%2)*.08,back+.23,i%2?0xf2849a:0x67599e,.52+i%3*.07,i%3===1);
    n.rotation.z=(i%3-1)*.18;
  }
  const side=new THREE.Group();side.position.set(shell.right-.168,0,-.65);
  side.rotation.y=-Math.PI/2;header.add(side);
  const staff=t=>5.57+.40*Math.sin(t*Math.PI*2);
  ribbon(side,0xffdd83,t=>new THREE.Vector3(-6.55+13.1*t,staff(t),.002),new THREE.Vector3(0,1,0),1.22);
  for(let i=-2;i<=2;i++){
    ribbon(side,0xe27c9d,t=>new THREE.Vector3(-6.55+13.1*t,staff(t)+i*.20,.013),new THREE.Vector3(0,1,0),.043);
  }
  for(const [i,x] of [-5.8,-3.6,-.56,2.1,5.2].entries()){
    const stamp=note(kit,side,x,staff((x+6.55)/13.1)+.14,.037,i%2?0x655895:0xe85885,.88,i%2===0);
    stamp.rotation.z=.12*Math.sin(i);
  }
  const horn=new THREE.Group();horn.name='Brass horn relief';horn.position.set(.05,7.19,back+.26);
  horn.rotation.z=.19;header.add(horn);
  const brass=new THREE.MeshStandardMaterial({color:0xeeb556,metalness:.2,roughness:.49});
  const loop=new THREE.Mesh(new THREE.TorusGeometry(.30,.069,9,28),brass);
  loop.scale.x=1.55;horn.add(loop);
  box(0xf6c35c,-.10,.20,0,1.08,.13,.09,horn);
  const bell=new THREE.Mesh(new THREE.CylinderGeometry(.28,.09,.46,24,1,true),brass);
  bell.rotation.z=-Math.PI/2;bell.position.set(.62,.20,0);horn.add(bell);
  for(let i=0;i<3;i++){
    box(0xca8d48,-.34+i*.16,.33,0,.057,.24,.063,horn);
    orb(0xffdc78,-.34+i*.16,.477,0,.067,.04,.061,horn);
  }
  const alcove=new THREE.Group();alcove.name='Pleated window alcove';house.add(alcove);
  alcove.position.set(left+.19,0,3.7);alcove.rotation.y=Math.PI/2;
  box(0x334164,0,3.12,-.06,5.45,5.75,.14,alcove);
  const view=box(0x9ac9dd,0,3.02,.06,4.98,5.28,.10,alcove);
  view.name='View of Sesame Street Town';
  const panels=[-1,1].map(side=>{
    const panel=new THREE.Group();
    alcove.add(panel);
    for(let i=0;i<13;i++){
      const x=side*(i+.45)*.185;
      orb(i%2?0xf8e8d6:0xe4d2c9,x,2.95,.15,.126,2.57,.085,panel);
    }
    return panel;
  });
  const animate=opening=>{
    panels.forEach((panel,i)=>{
      panel.position.x=(i?1:-1)*1.88*opening;
      panel.scale.x=1-.78*opening;
    });
  };
  for(const x of [-2.55,2.55]){
    for(let i=0;i<5;i++)orb(i%2?0x524879:0x39365d,x+(i-2)*.10,2.95,.24,.09,2.65,.15,alcove);
    box(0xe6bd83,x,2.25,.42,.55,.12,.06,alcove);
  }
  box(0x37375d,0,5.77,.24,5.63,.35,.31,alcove);
  for(let i=0;i<14;i++)orb(i%2?0x4b426d:0x3d355e,(i-6.5)*.399,5.65,.33,.21,.25,.09,alcove);
  for(const [x,z] of [[-4.85,-3.55],[-5.69,4.1],[7.4,-3.55],[7.4,4.1]]){
    cyl(0xe7b98a,x,ceiling-.35,z,.34,.18,trim);
    orb(0xfff4d4,x,ceiling-.47,z,.27,.082,.27,trim);
  }
  return {root:alcove,view,animate};
}
