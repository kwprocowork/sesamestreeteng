import {SchoolTHREE as T, schoolMaterial as material} from './core.js?v=104';
import {parkKit} from './park-kit.js?v=104';

const THEMES = {
  cat: {name:'Cottage rooms', wall:0x738e76, frame:0xad8456, fabric:0xc68474, sky:'#c3dee0', flora:'#7f9e63', panels:['Hills', 'Quilt', 'Herbs'], floor:0xffeed6},
  wants: {name:'Family house', wall:0x98babb, frame:0xc5986c, fabric:0xe29c79, sky:'#c8e3dc', flora:'#90a974', panels:['Orchard', 'Kitchen', 'Nursery'], floor:0xffedcf},
  comparison: {name:'Magic theatre', wall:0x796393, frame:0xd5a75e, fabric:0x9d5886, sky:'#7b81b0', flora:'#a799c4', panels:['Stars', 'Moon', 'Stars'], floor:0xf6e3d6},
  'mac-02e90911c657d5ac': {name:'Art classroom', wall:0x74a7a3, frame:0xb58a58, fabric:0xe4ab6d, sky:'#bce1e0', flora:'#86ad85', panels:['Hills', 'Artwork', 'Hills'], floor:0xf7edda},
  'mac-e5ffd6e65424dd64': {name:'Transport museum', wall:0x6c9eaa, frame:0xc6a564, fabric:0x587b9a, sky:'#bddce2', flora:'#8aa2b1', panels:['Harbour', 'Map', 'Harbour'], floor:0xf2ebdc},
  ball: {name:'Storybook playground', backdrop:0xc1dce5, frame:0x81afb4, fabric:0xe7ad72, flora:'#87b797', edge:'play', floor:0xfff3dc},
  letters: {name:'Orchard garden', backdrop:0xd4e5c9, frame:0x85a77f, fabric:0xe2bc83, flora:'#83ac71', edge:'orchard', floor:0xe2f2c6},
  phonics: {name:'Riverside nature reserve', backdrop:0xc1dce1, frame:0x719982, fabric:0xc8ab79, flora:'#709a73', edge:'reserve', floor:0xf4efd8},
  body: {name:'Music pavilion', backdrop:0xe4d9e9, frame:0x9489ae, fabric:0xe3ac82, flora:'#92a887', edge:'music', floor:0xffefd8},
  'mac-c9e229cf29d0c0d0': {name:'Village farm lane', backdrop:0xdde6c4, frame:0xa98462, fabric:0xbf785f, flora:'#8aab70', edge:'farm', floor:0xffedcf},
  'mac-4b9930fabacb03a0': {name:'Family gallery courtyard', backdrop:0xdce7df, frame:0xa99b87, fabric:0xbc8e9a, flora:'#8fa88b', edge:'gallery', floor:0xffeed9},
};

const cream = 0xf7edda;
const brass = 0xcfad72;

function canvasTexture(width, height, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext('2d'), width, height);
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function mural(theme, subject) {
  return canvasTexture(384, 256, (g, w, h) => {
    const landscape = ['Hills', 'Orchard', 'Harbour'].includes(subject);
    const night = ['Stars', 'Moon'].includes(subject);
    const gradient = g.createLinearGradient(0, 0, w, h);
    gradient.addColorStop(0, landscape || night ? theme.sky : '#fbedd2');
    gradient.addColorStop(1, night ? '#353952' : '#f6dfad');
    g.fillStyle = gradient;
    g.fillRect(0, 0, w, h);
    const disc = (x, y, radius, color) => {
      g.beginPath();
      g.arc(x, y, radius, 0, Math.PI * 2);
      g.fillStyle = color;
      g.fill();
    };
    if (landscape) {
      disc(275, 54, 29, '#ffedbb');
      for (let i=0; i<3; i++) {
        g.fillStyle = [theme.flora, '#acc39b', '#779c83'][i];
        g.beginPath();
        g.moveTo(0, 135+i*28);
        for (let x=0; x<=w; x+=8) g.lineTo(x, 135+i*28+Math.sin(x/50+i*2)*23);
        g.lineTo(w,h);
        g.lineTo(0,h);
        g.fill();
      }
      if (subject==='Harbour') {
        g.fillStyle='#81acb7';
        g.fillRect(0,180,w,76);
        for (let i=0; i<12; i++) {
          g.fillStyle=i%2?'#bdd4ce':'#9ac2c5';
          g.fillRect(i*59%w,185+i*6,27,2);
        }
      } else {
        for (let i=0; i<12; i++) {
          const x=(i*79+21)%w, y=158+i*7%63;
          g.fillStyle='#947252';
          g.fillRect(x-2,y,5,22);
          disc(x,y,11+i%5, i%2?'#668c70':'#8daa6d');
          if(subject==='Orchard') disc(x+3,y-4,2.5,'#d47c57');
        }
      }
    } else if (night) {
      for (let i=0; i<34; i++) disc(12+i*71%(w-22),14+i*59%(h-23),1+i%3,'#ffe39f');
      if (subject==='Moon') {
        disc(w/2,h/2,57,'#f8d894');
        disc(w/2+22,h/2-15,51,'#666f99');
      }
    } else {
      const colors=[theme.flora,'#dea77f','#b9a4c4','#87aca9'];
      for (let i=0; i<9; i++) {
        g.strokeStyle=colors[i%4];
        g.lineWidth=subject==='Map'?3:6;
        g.beginPath();
        g.moveTo(35+i*35,202);
        g.quadraticCurveTo(85+i*19,100,50+i*35,46+i%3*30);
        g.stroke();
        disc(50+i*35,46+i%3*30,subject==='Quilt'?15:9,colors[i%4]);
      }
    }
    g.strokeStyle='#fff3ce88';
    g.lineWidth=3;
    g.strokeRect(10,10,w-20,h-20);
  });
}

function addWallDetails(k, bounds, theme, id) {
  const {min,max} = bounds;
  const width = max.x-min.x;
  // Match the asymmetric window positions and the face of each existing rear wall.
  const cottage = id==='cat' || id==='wants';
  const z = min.z + (cottage ? .47 : .64);
  const railY = id==='comparison'?1.34:1.28;
  k.box(width-.6,.12,.2,0,.14,z,theme.frame);
  k.box(width-.6,.1,.22,0,railY,z,theme.frame);
  k.box(width-.65,railY-.3,.08,0,railY/2,z-.02,theme.wall);
  for (let i=1;i<18;i++) {
    k.box(.04,railY-.28,.12,min.x+i*width/18,railY/2,z+.04,theme.frame);
  }
  const theatre = id==='comparison';
  for (const [i,subject] of theme.panels.entries()) {
    const x=(i-1)*width*(theatre?.31:.28), y=theatre?5.25:3.18;
    const wallWidth=theatre?4.4:Math.min(4.6,width*.14), wallHeight=theatre?2.35:2.55;
    k.box(wallWidth+.26,wallHeight+.24,.22,x,y,z,theme.frame);
    const image = new T.Mesh(new T.PlaneGeometry(wallWidth,wallHeight),material(0xffffff,{map:mural(theme,subject),roughness:.93}));
    image.position.set(x,y,z+.121);
    image.receiveShadow=true;
    k.root.add(image);
    if (['Hills','Orchard','Harbour'].includes(subject)) {
      k.box(wallWidth+.42,.14,.39,x,y-wallHeight/2,z+.13,cream);
      k.box(.085,wallHeight,.1,x,y,z+.16,cream);
      k.box(wallWidth,.08,.1,x,y,z+.16,cream);
      for (const side of [-1,1]) {
        for (let fold=0;fold<4;fold++) {
          k.box(.16,wallHeight+.36,.17,x+side*(wallWidth/2+fold*.125),y+.05,z+.24,
            fold%2?theme.fabric:theme.frame);
        }
      }
    }
  }
  for (const side of [-1,1]) {
    const x=side*width*.43;
    const y=theatre?4.9:4.35;
    k.box(.1,.06,.42,x,y,z+.28,brass);
    const shade = new T.Mesh(new T.CylinderGeometry(.12,.39,.34,16),material(theme.fabric));
    shade.position.set(x,y-.2,z+.45);
    shade.castShadow=true;
    k.root.add(shade);
    k.orb(.106,x,y-.4,z+.45,0xffe5a5).material.emissive.setHex(0x68481e);
  }
}

function furnishInterior(k, bounds, theme, id) {
  const {min,max}=bounds;
  const z=min.z+.45;
  // Shallow built-in furniture adds close-range detail without claiming floor space.
  for (const side of [-1,1]) {
    const x=side*(max.x-1.42);
    const counter=id==='mac-e5ffd6e65424dd64';
    const theatre=id==='comparison';
    const classroom=id==='mac-02e90911c657d5ac';
    const shelfWidth=counter?2.4:2.0;
    const finish=counter?0x84acb2:theme.frame;
    k.box(shelfWidth,1.38,.42,x,.69,z,finish);
    k.box(shelfWidth+.16,.12,.58,x,1.43,z,cream);
    k.box(shelfWidth-.24,1.03,.035,x,.71,z+.218,theme.wall);
    for (const dx of [-.45,.45]) {
      k.box(.73,.83,.035,x+dx,.7,z+.245,finish);
      k.orb(.05,x+dx*.35,.69,z+.28,brass);
    }
    for (let i=0;i<5;i++) {
      const color=[theme.fabric,0x8ab0a3,0xe7c98f,0xa999bd,0x91bac4][i];
      const dx=(i-2)*.27;
      if (theatre) {
        const star=k.orb(.15,x+dx,1.6+i%2*.10,z+.06,color);
        star.scale.set(1,.7,.8);
      } else if (counter) {
        k.box(.21,.24+i%3*.07,.22,x+dx,1.6+i%3*.035,z,color);
        k.box(.18,.025,.20,x+dx,1.72+i%3*.07,z,cream);
      } else {
        const book=k.box(.14,.29+i%3*.09,.28,x+dx,1.65+i%3*.045,z,color);
        book.rotation.z=i%2?.12:0;
        if (classroom) k.box(.10,.04,.016,x+dx,1.66,z+.147,cream);
      }
    }
  }
  if (id==='cat'||id==='wants') {
    // Panel the cutaway room dividers and give the living and service rooms different finishes.
    for (const side of [-1,1]) {
      const x=side*10.3, front=-9.63;
      const tint=side<0?theme.wall:id==='wants'?0xd6a075:0x97b5b1;
      k.box(10.8,.72,.07,x,.49,front,tint);
      k.box(10.8,.085,.13,x,.90,front+.02,theme.frame);
      for(let i=-4;i<=4;i++) k.box(.04,.67,.09,x+i*1.12,.49,front+.03,cream);
    }
  }
}

function addLandscape(k, bounds, theme) {
  const {min,max} = bounds;
  const rear=min.z+.45;
  const xEdge=max.x-.68;
  // A dressed perimeter leaves the existing interior paths and stations at their full widths.
  for (const side of [-1,1]) {
    const x=side*xEdge;
    for (let i=0;i<4;i++) {
      const z=min.z+3+(max.z-min.z-6)*i/3;
      k.box(.65,.28,1.6,x,.14,z,theme.frame);
      k.box(.69,.07,1.64,x,.31,z,cream);
      for (let p=0;p<3;p++) {
        const leaf=k.orb(.24,x,.52+p%2*.10,z+(p-1)*.43,theme.edge==='orchard'?0x87ac64:0x709875);
        leaf.scale.set(.85,1.3,1.12);
        if(theme.edge!=='reserve') k.orb(.11,x-side*.08,.76,z+(p-1)*.43,p%2?theme.fabric:0xf5d790);
      }
    }
  }
  const build = (x,z,w,h,d,y,color) => k.box(w,h,d,x,y,z,color);
  if (theme.edge==='orchard') {
    // Low espalier supports and flowering fruit branches behind the garden.
    for (const x of [-12,12]) {
      build(x,rear,7,.13,.16,2.6,theme.frame);
      for (let i=0;i<5;i++) {
        const branch=x+(i-2)*1.5;
        build(branch,rear,.10,2.7,.13,1.35,theme.frame);
        k.orb(.56,branch,1.86+i%2*.38,rear+.09,0x7fad70);
        k.orb(.16,branch+.14,2.10,rear+.55,i%2?0xf2c496:0xe1916c);
      }
    }
  } else if (theme.edge==='reserve') {
    for (const x of [-14,14]) {
      for (let i=0;i<7;i++) {
        const rock=k.orb(.61,x+(i-3)*.74,.33+i%2*.19,rear, i%2?0xbec6b3:0x9ea998);
        rock.scale.set(1,.65,1.12);
      }
      for (let i=0;i<4;i++) {
        build(x+i*.48,rear-.28,.05,1.04,.05,.52,0x7f9767);
        k.orb(.10,x+i*.48,1.03,rear-.28,0xa0815f).scale.y=1.7;
      }
    }
  } else if (theme.edge==='farm') {
    for (const x of [-13,13]) {
      for (let row=0;row<2;row++) {
        build(x,rear+row*.7,5,.21,.61,.12,0xbc9872);
        for(let i=0;i<6;i++) k.orb(.28,x+(i-2.5)*.76,.35,rear+row*.7,i%2?0x7da05d:0x9fb56f);
      }
      for(const end of [-1,1]) build(x+end*2.4,rear,.15,1.5,.15,.75,theme.frame);
      build(x,rear,4.8,.12,.14,1.21,theme.frame);
    }
  } else {
    // Different low-relief installations for the playground, bandstand and gallery.
    for (const x of [-12,12]) {
      const music=theme.edge==='music', play=theme.edge==='play';
      build(x,rear,5.8,.19,1.12,.12,theme.frame);
      for(let i=0;i<5;i++) {
        const px=x+(i-2)*1.03, h=music?1.8+i*.32:play?1.4+i%3*.32:2.1;
        build(px,rear,.81,h,.3,h/2,i%2?theme.frame:theme.fabric);
        if(music||play) k.orb(.33,px,h+.23,rear, i%2?0xecd6a1:0xa8cec1);
        else build(px,rear+.21,.60,1.12,.10,1.32,i%2?0xd49d8d:0x9cbbb0);
      }
    }
  }
}

function textile(theme, style) {
  return canvasTexture(512, 384, (g,w,h) => {
    g.fillStyle = '#fff1d5';
    g.fillRect(0,0,w,h);
    const ink = '#'+theme.fabric.toString(16).padStart(6,'0');
    g.fillStyle = ink;
    g.fillRect(7,7,w-14,h-14);
    for (let i=0; i<2800; i++) {
      g.fillStyle=i%2?'#fff5d92c':'#55443115';
      g.fillRect(i*59%w,i*101%h,1+i%7,1);
    }
    for (const [inset,stroke] of [[17,4],[25,1],[37,2],[49,1]]) {
      g.lineWidth=stroke;
      g.strokeStyle='#fff1d7';
      g.strokeRect(inset,inset,w-2*inset,h-2*inset);
    }
    for(let row=0;row<3;row++) for(let col=0;col<5;col++){
      const x=83+col*86, y=92+row*100;
      g.fillStyle='#ffe4be99';
      g.beginPath();
      if(style==='star'){
        for(let i=0;i<10;i++){
          const a=i*Math.PI/5-Math.PI/2, r=i%2?8:17;
          g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);
        }
      } else if (style==='weave') {
        g.moveTo(x,y-14);g.lineTo(x+22,y);g.lineTo(x,y+14);g.lineTo(x-22,y);
      } else {
        g.arc(x,y,style==='dots'?8:13,0,Math.PI*2);
      }
      g.closePath();
      g.fill();
    }
  });
}

function addInteriorFlooring(detail, data, theme, id) {
  const {min,max}=data.bounds;
  const width=max.x-min.x, depth=max.z-min.z;
  const surface=new T.Box3().setFromObject(data.floor).max.y;
  const museum=id==='mac-e5ffd6e65424dd64';
  if(museum){
    // The reception has a continuous stone-and-brass inlay, separate from exhibits.
    const k=parkKit(detail);
    for(const side of [-1,1]) for(const offset of [0,.16]){
      const rail=k.box(.055,.012,depth-2,side*(width/2-1.4-offset),surface+.012,(min.z+max.z)/2,offset?brass:theme.frame);
      rail.castShadow=false;
    }
    return;
  }
  // The textile is flat and stays below the existing interactive furniture and markers.
  const layout=id==='cat'?[[-.24,.79,.29,.17],[.23,.29,.26,.15]]:
    id==='wants'?[[-.27,.76,.29,.17],[.29,.75,.26,.16]]:
    id==='comparison'?[[0,.70,.6,.17]]:
    [[0,.80,.38,.15]];
  const map=textile(theme,id==='comparison'?'star':id==='wants'?'dots':'weave');
  for(const [x,z,w,d] of layout){
    const rug=new T.Mesh(new T.PlaneGeometry(width*w,depth*d),material(0xffffff,{map,roughness:1}));
    rug.name='Woven '+theme.name.toLowerCase()+' rug';
    rug.rotation.x=-Math.PI/2;
    rug.position.set(x*width,surface+.014,min.z+z*depth);
    rug.receiveShadow=true;
    detail.add(rug);
  }
}

export function artDirectEpisode(root, id, data) {
  const theme=THEMES[id];
  if(!theme) return;
  const detail=new T.Group();
  detail.name=theme.name+' architecture and landscape details';
  root.add(detail);
  const k={...parkKit(detail),root:detail};
  if(data.inside) {
    addWallDetails(k,data.bounds,theme,id);
    furnishInterior(k,data.bounds,theme,id);
    addInteriorFlooring(detail,data,theme,id);
  } else addLandscape(k,data.bounds,theme);

  if(id!=='letters') data.floor.material.color.setHex(theme.floor);
  data.referenceTheme={...data.referenceTheme,sky:theme.backdrop||0xe7e1d2};
  // These are trim on existing walls and planting at the excluded perimeter.
  detail.traverse(object=>{object.userData.sceneryOnly=true;});
}
