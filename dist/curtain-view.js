import * as THREE from './assets/three.module.js';

function paintLandscape(){
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const c = canvas.getContext('2d');
  const sky = c.createLinearGradient(0, 0, 0, 640);
  sky.addColorStop(0, '#80cfe6');
  sky.addColorStop(.68, '#fff0c6');
  sky.addColorStop(1, '#f8c981');
  c.fillStyle = sky;
  c.fillRect(0, 0, 1024, 640);
  const oval = (x,y,w,h,colour) => {
    c.fillStyle = colour;
    c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill();
  };
  const timeSun = c.createRadialGradient(792,132,35,792,132,145);
  timeSun.addColorStop(0, '#fff6bd');
  timeSun.addColorStop(1, '#fff8d000');
  oval(792,132,145,145,timeSun);
  oval(792,132,58,58,'#fff0a1');
  for (const [x,y] of [[190,105],[375,192],[894,241]]) {
    oval(x,y,88,19,'#fff8e7');
    oval(x-19,y-14,38,24,'#fff8e7');
    oval(x+22,y-8,26,20,'#fff8e7');
  }
  oval(230,505,500,216,'#9dccad');
  oval(853,498,440,207,'#8fbcad');
  oval(576,582,540,223,'#67a995');
  oval(83,615,475,191,'#97bf76');
  oval(966,655,474,237,'#80af70');
  c.fillStyle = '#7fc9d0';
  c.beginPath();c.moveTo(594,442);c.bezierCurveTo(770,476,394,520,668,640);
  c.lineTo(357,640);c.bezierCurveTo(271,535,725,475,586,446);c.fill();
  for(let i=0;i<38;i++){
    const x=(i*157+49)%1024,y=462+(i*71)%176;
    if(x>330&&x<683)continue;
    const size= .44+(y-462)/190;
    c.fillStyle='#8a6451';c.fillRect(x-3*size,y-17*size,6*size,24*size);
    oval(x,y-26*size,16*size,23*size,['#4c9478','#579d73','#70ad76'][i%3]);
    oval(x-4*size,y-32*size,8*size,10*size,'#92be83');
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function buildCurtainView(house, box, spot) {
  const root = new THREE.Group();
  root.name = 'Living room scenery window';
  root.position.set(spot.x, 2.92, spot.z);
  root.rotation.y = Math.PI;
  house.add(root);
  const view = new THREE.Mesh(new THREE.PlaneGeometry(5.7,3.55),new THREE.MeshBasicMaterial({color:0xd5eef2}));
  root.add(view);
  // Frame, sill and the two fabric panels sit in front of the picture plane.
  for(const x of [-2.94,2.94])box(0xffe9bf,x,0,.14,.20,3.9,.27,root);
  for(const y of [-1.88,1.88])box(0xffe9bf,0,y,.14,6.08,.19,.27,root);
  box(0xeead70,0,-1.94,.31,6.25,.19,.64,root);
  box(0xbc9271,0,2.02,.45,6.4,.10,.12,root);
  const panels=[-1,1].map(side=>{
    const panel = new THREE.Group();
    root.add(panel);
    for(let i=0;i<12;i++){
      const fold=box(i%2?0xd984a2:0xee9fb3,side*(i+.5)*.245,0,.43+(i%2)*.036,.26,3.69,.13,panel);
      fold.castShadow=false;
    }
    return panel;
  });
  const birds=Array.from({length:4},(_,i)=>{
    const bird=new THREE.Group();root.add(bird);
    const wings=[-1,1].map(side=>{
      const wing=box(0x45596b,side*.065,0,.04,.15,.035,.025,bird);
      return wing;
    });
    return {bird,wings,i};
  });
  const animate = (opening=0,time=0,reduced=false) => {
    if(opening>0&&!view.material.map){
      view.material.map=paintLandscape();
      view.material.color.set(0xffffff);
      view.material.needsUpdate=true;
    }
    panels.forEach((panel,i)=>{
      panel.position.x=(i?1:-1)*2.15*opening;
      panel.scale.x=1-.73*opening;
    });
    birds.forEach(({bird,wings,i})=>{
      const x=-2.3+((time*.72+i*.67)%4.6);
      bird.position.set(x,.65+i*.12+(reduced?0:Math.sin(time*1.4+i)*.13),.10);
      wings.forEach((wing,j)=>wing.rotation.z=(j?1:-1)*(.35+(reduced?0:Math.sin(time*14+i)*.55)));
    });
  };
  animate();
  return {root,animate};
}
