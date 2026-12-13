import * as T from './assets/three.module.js';

export const BOOK_TITLE='Three Stops on Sesame Street';
export const BOOK_LINES=[
  'Here is our post box. We can send a letter.',
  'Here is our bench. We can sit with a friend.',
  'Here is our bin. We can keep our street clean.'
];
const firstPage=1.30, pageTime=4.45;
export const BOOK_END=firstPage+BOOK_LINES.length*pageTime+.9;
export const bookPageAt=time=>Math.max(0,Math.min(BOOK_LINES.length-1,Math.floor((time-firstPage)/pageTime)));

export const bookLineAt=time=>time<firstPage?'':BOOK_LINES[bookPageAt(time)];

export function advanceBookTime(time,dt,speaking){
  if(!speaking||time<firstPage)return time+dt;
  const edge=firstPage+(bookPageAt(time)+1)*pageTime;
  return time>=edge-.002?time:Math.min(time+dt,edge-.002);
}

function plate(parent,w,h,depth,x,z,color){
  const m=new T.Mesh(new T.BoxGeometry(w,h,depth),new T.MeshStandardMaterial({color,roughness:.82}));
  m.position.set(x,0,z);m.castShadow=m.receiveShadow=true;parent.add(m);
  return m;
}

function drawPicture(ctx,index){
  ctx.fillStyle=['#bfdde8','#e1cfeb','#c5e2d1'][index];
  ctx.fillRect(0,0,384,512);
  ctx.fillStyle='#f2d7a0';ctx.fillRect(0,349,384,163);
  ctx.fillStyle='#ffe69d';ctx.beginPath();ctx.arc(296,108,43,0,Math.PI*2);ctx.fill();
  const block=(color,x,y,w,h,r=10)=>{
    ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();
  };
  if(index===0){
    block('#827064',173,269,35,114,5);
    block('#b0554c',61,154,259,149,39);
    block('#e2785e',73,163,237,124,31);
    block('#573c33',114,208,153,19,6);
    block('#f6d687',93,261,70,17,4);
    ctx.save();ctx.translate(257,165);ctx.rotate(-.24);
    block('#fff1d1',-40,-34,89,61,4);
    ctx.strokeStyle='#c7946d';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-40,-34);ctx.lineTo(6,1);ctx.lineTo(49,-34);ctx.stroke();
    ctx.restore();
  }else if(index===1){
    for(const x of [73,274])block('#48606b',x,278,22,103,5);
    for(const y of [193,227])block('#d18a55',45,y,294,26,8);
    block('#daa46a',31,274,318,32,8);
    for(const x of [66,292])block('#66a2aa',x,234,25,28,7);
    for(const [i,x] of [149,232].entries()){
      ctx.fillStyle=i?'#cb755f':'#7599b2';ctx.beginPath();ctx.arc(x,191,27,0,Math.PI*2);ctx.fill();
      block(i?'#9274bc':'#dfad57',x-24,216,48,58,15);
    }
  }else{
    block('#6e9e8b',105,202,176,171,19);
    block('#4c786d',93,191,199,29,9);
    for(const x of [126,174,222,256])block('#537f73',x,235,12,115,5);
    block('#ecdfbb',137,247,100,51,6);
    ctx.fillStyle='#548778';ctx.font='bold 27px Georgia';ctx.textAlign='center';ctx.fillText('PAPER',187,281);
    ctx.save();ctx.translate(234,143);ctx.rotate(.25);block('#fff1d0',-28,-29,59,65,4);ctx.restore();
  }
  ctx.strokeStyle='#fff0c5';ctx.lineWidth=9;ctx.strokeRect(19,22,346,466);
}

function texture(page,side){
  if(typeof globalThis.document?.createElementNS!=='function')return null;
  const canvas=document.createElement('canvas');
  canvas.width=384;canvas.height=512;
  const ctx=canvas.getContext('2d');
  if(!ctx)return null;
  ctx.fillStyle='#ffefca';ctx.fillRect(0,0,384,512);
  ctx.textAlign='center';
  if(page<0){
    ctx.fillStyle='#327c61';ctx.fillRect(0,0,384,512);
    ctx.strokeStyle='#f7d084';ctx.lineWidth=12;ctx.strokeRect(20,20,344,472);
    ctx.fillStyle='#ffebaf';ctx.font='bold 51px Georgia';
    for(const [i,line] of ['Three Stops','on Sesame','Street'].entries())ctx.fillText(line,192,157+i*61);
    ctx.fillStyle='#ffe097';ctx.beginPath();ctx.arc(192,380,31,0,Math.PI*2);ctx.fill();
  }else if(side===0)drawPicture(ctx,page);
  else{
    ctx.strokeStyle='#daa86e';ctx.lineWidth=5;ctx.strokeRect(24,26,336,460);
    ctx.fillStyle='#4b695a';ctx.font='bold 41px Georgia';
    const words=BOOK_LINES[page].split(' ');
    const rows=[];
    for(const word of words){
      if(rows.length&&ctx.measureText(rows.at(-1)+' '+word).width<298)rows[rows.length-1]+=' '+word;
      else rows.push(word);
    }
    for(const [i,line] of rows.entries())ctx.fillText(line,192,153+i*55);
    ctx.fillStyle='#987952';ctx.font='bold 29px Georgia';
    ctx.fillText(String(page+1),192,447);
  }
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  return map;
}

function surface(parent,x,z,m){
  const mesh=new T.Mesh(new T.PlaneGeometry(.685,.95),m);
  mesh.position.set(x,0,z);mesh.receiveShadow=true;parent.add(mesh);return mesh;
}

export function createSofaBook(sofa){
  const root=new T.Group();root.name='Three Stops on Sesame Street picture book';sofa.add(root);
  const closed=new T.Group(),spread=new T.Group(),turn=new T.Group();
  closed.name='Closed picture book';spread.name='Two open pages';turn.name='Turning leaf';
  root.add(closed,spread);spread.add(turn);
  const ink=0x3c7b61,paper=0xf1dbaa;
  plate(closed,.77,1.03,.085,0,0,ink);
  plate(closed,.70,.94,.032,0,.028,paper);
  const maps=BOOK_LINES.map((_,i)=>[0,1].map(side=>new T.MeshStandardMaterial({
    color:0xffffff,map:texture(i,side),side:T.DoubleSide,roughness:.84
  })));
  surface(closed,0,.057,new T.MeshStandardMaterial({color:0xffffff,map:texture(-1,0),roughness:.76}));
  for(const side of [-1,1]){
    plate(spread,.75,1.035,.041,side*.369,0,ink);
    plate(spread,.698,.958,.032,side*.363,.028,paper);
  }
  plate(spread,.066,1.04,.092,0,0,ink);
  const left=surface(spread,-.36,.052,maps[0][0]),right=surface(spread,.36,.052,maps[0][1]);
  const moving=surface(turn,.36,.064,maps[0][1]);
  const idle=new T.Vector3(.86,1.07,.28),hold=new T.Vector3(-.58,1.66,.93);
  function reset(){
    root.position.copy(idle);root.rotation.set(-1.48,0,-.09);root.scale.setScalar(.88);
    closed.visible=true;spread.visible=false;turn.visible=false;turn.rotation.y=0;
    left.material=maps[0][0];right.material=maps[0][1];
  }
  function update(time,t,reduced=false){
    root.position.copy(idle).lerp(hold,t);
    root.rotation.set(T.MathUtils.lerp(-1.48,-.58,t),0,-.09*(1-t));
    root.scale.setScalar(T.MathUtils.lerp(.88,1.22,t));
    const page=bookPageAt(time),turnTime=time-firstPage-page*pageTime;
    const flipping=!reduced&&page>0&&turnTime>=0&&turnTime<.62&&t>.76;
    closed.visible=t<.76;spread.visible=!closed.visible;
    left.material=maps[flipping&&turnTime<.36?page-1:page][0];
    right.material=maps[page][1];moving.material=maps[page-1>=0?page-1:0][1];
    turn.visible=flipping;
    turn.rotation.y=flipping?-Math.PI*T.MathUtils.smoothstep(turnTime,0,.62):0;
  }
  reset();
  return {root,reset,update};
}
