import * as THREE from './assets/three.module.js';
import {form,oval,line,group} from './garden-opening-models.js?v=127';

function meadowRandom(seed){
  return ()=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  };
}

function instanced(parent,geometry,instances,{side=THREE.FrontSide,wind}={}){
  const material=new THREE.MeshStandardMaterial({side,roughness:.94});
  if(wind)material.onBeforeCompile=shader=>{
    shader.uniforms.meadowTime=wind;
    shader.vertexShader='uniform float meadowTime;\n'+shader.vertexShader;
    shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec2 ground=instanceMatrix[3].xz;
      float gust=.22*sin(meadowTime*1.65+ground.x*.61+ground.y*.33);
      transformed.x+=gust*position.y*position.y;
    `);
  };
  const batch=new THREE.InstancedMesh(geometry,material,instances.length);
  const dummy=new THREE.Object3D();
  const color=new THREE.Color();
  instances.forEach(({x,y,z,sx,sy,sz,yaw,tone},i)=>{
    dummy.position.set(x,y,z);
    dummy.rotation.y=yaw;
    dummy.scale.set(sx,sy,sz);
    dummy.updateMatrix();
    batch.setMatrixAt(i,dummy.matrix);
    batch.setColorAt(i,color.set(tone));
  });
  batch.receiveShadow=true;
  parent.add(batch);
  return batch;
}

export function makeMeadow(scene){
  const rand=meadowRandom(89571);
  const wind={value:0};
  const blade=new THREE.BufferGeometry();
  blade.setAttribute('position',new THREE.Float32BufferAttribute([
    -.065,0,0,.060,0,0,-.042,.38,.035,.043,.38,.035,.092,1,.16
  ],3));
  blade.setIndex([0,1,2,1,3,2,2,3,4]);
  blade.computeVertexNormals();
  const grasses=[],greens=[0x75a84d,0x97bf57,0xa5c96b,0x5e983e,0x7cac43,0xb5c46a];
  for(let i=0;i<10100;i++){
    const x=-20+rand()*40,z=-22+rand()*36;
    if(Math.abs(x-.57)<2.65&&Math.abs(z-.15)<1.73)continue;
    if(x<-.8&&Math.abs(z-(-3+.21*x+Math.sin(x*.38)*1.8))<.77)continue;
    const near=Math.hypot(x*.60,z*.85)<10;
    if(!near&&rand()<.50)continue;
    grasses.push({x,y:0,z,sx:.5+rand()*.9,sy:.12+rand()*.29,sz:.48+rand()*.85,
      yaw:rand()*Math.PI*2,tone:greens[Math.floor(rand()*greens.length)]});
  }
  instanced(scene,blade,grasses,{side:THREE.DoubleSide,wind});

  const base=new THREE.PlaneGeometry(220,170,68,62);
  base.rotateX(-Math.PI/2);
  const tint=new THREE.Color();
  const baseColors=[];
  const positions=base.attributes.position;
  for(let i=0;i<positions.count;i++){
    const x=positions.getX(i),z=positions.getZ(i);
    const patch=(Math.sin(x*.22+z*.14)+Math.sin(z*.39-x*.13))*.043;
    tint.set(0x88b256).multiplyScalar(1+patch);
    baseColors.push(tint.r,tint.g,tint.b);
  }
  base.setAttribute('color',new THREE.Float32BufferAttribute(baseColors,3));
  const ground=form(scene,base,0xffffff,0,-.065,-22);
  ground.material=new THREE.MeshStandardMaterial({vertexColors:true,roughness:1});
  ground.castShadow=false;

  const hills=[[-32,-32,25,6.1,8.7,0xa1c47f],[-8,-39,22,6.5,9,0x91b87a],
    [12,-39,20,7.1,10,0xb4cf88],[33,-45,26,8.5,11,0x9aba82]];
  for(const [x,z,w,h,d,color] of hills){
    const hill=oval(scene,color,x,-.45,z,w,h,d);
    hill.castShadow=false;
  }
  for(let i=0;i<15;i++){
    const x=-2.9-i*.72,z=-1.92-i*.52+Math.sin(i*.66)*1.02;
    const stone=oval(scene,i%3?0xd6cb9f:0xead8ad,x,.014,z,.34+i*.028,.055,.30+rand()*.17);
    stone.rotation.y=rand()*3;
    stone.castShadow=false;
  }

  const leafPositions=[];
  const leafTones=[0x315f36,0x457c40,0x568f46,0x73a34e,0x95b955,0xadc96a];
  const trees=[[-7,-4,1.16],[5.9,-3.7,1.12],[-3.9,-10,1.02],[2.42,-12,.98],[9.6,-11,1.13],[-12.2,-10,1.18],
    [-16,-19,1.25],[-9.4,-21,1.31],[-1.1,-21,1.07],[5.7,-24,1.19],[13,-20,1.19],[17,-15,1.08]];
  for(const [x,z,s] of trees){
    const h=s*(6.5+rand()*2.3),lean=(rand()-.5)*1.32;
    line(scene,0x8b623d,[[x,-.15,z],[x+.08,h*.34,z],[x+lean*.45,h*.65,z-.25],[x+lean,h,z-.37]],s*.28);
    for(let k=0;k<4;k++){
      const yaw=(k/4+rand()*.12)*Math.PI*2;
      const dx=Math.cos(yaw),dz=Math.sin(yaw),spread=1.20+rand()*.80;
      line(scene,0x967049,[[x+lean*.35,h*.51,z],[x+dx*spread*.45,h*.70,z+dz*spread*.45],
        [x+dx*spread,h*(.87+rand()*.13),z+dz*spread]],s*.105);
    }
    for(let k=0;k<38;k++){
      const a=rand()*Math.PI*2,r=Math.sqrt(rand())*s*2.9;
      const y=h*.77+(1-r/(s*3.24))*s*1.75+rand()*s*1.85;
      leafPositions.push({x:x+lean+Math.cos(a)*r,y,z:z+Math.sin(a)*r,
        sx:.56+rand()*1.17,sy:.45+rand()*.97,sz:.62+rand()*.97,yaw:a,
        tone:leafTones[Math.min(5,Math.floor(rand()*5)+(y>h*1.02?1:0))]});
    }
    for(let k=0;k<4;k++){
      const a=k*Math.PI/2+.3;
      line(scene,0x8c6645,[[x,.24,z],[x+.41*Math.cos(a),.10,z+.41*Math.sin(a)],[x+.78*Math.cos(a),.01,z+.78*Math.sin(a)]],s*.091);
    }
  }
  instanced(scene,new THREE.IcosahedronGeometry(1,2),leafPositions).castShadow=true;
  const petals=[],hearts=[],stems=[];
  const blossom=new THREE.SphereGeometry(1,9,6);
  const colors=[0xf5d35e,0xf8eed1,0xf2a0a5,0xb8a6ea,0xffc789];
  for(let n=0;n<300;n++){
    const x=-12+rand()*24,z=-17+rand()*27;
    if(Math.abs(x-.57)<2.60&&Math.abs(z-.15)<1.8)continue;
    const y=.16+rand()*.30,spin=rand()*Math.PI*2,tone=colors[n%5];
    stems.push({x,y:y*.46,z,sx:.026,sy:y*.58,sz:.027,yaw:0,tone:0x51883f});
    hearts.push({x,y:y+.03,z,sx:.048,sy:.029,sz:.045,yaw:0,tone:0xf1b340});
    for(let i=0;i<5;i++){
      const a=spin+2*Math.PI*i/5;
      petals.push({x:x+.066*Math.cos(a),y:y+.02,z:z+.066*Math.sin(a),
        sx:.061,sy:.022,sz:.036,yaw:-a,tone});
    }
  }
  for(const [cx,cz] of [[-3.4,3.1],[4.4,2.2],[-3.9,-1.5],[4.33,-2.8]]){
    for(let n=0;n<12;n++){
      const a=rand()*Math.PI*2,r=rand()*.73;
      const x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r,y=.30+rand()*.33;
      stems.push({x,y:y*.46,z,sx:.028,sy:y*.56,sz:.028,yaw:0,tone:0x51883f});
      hearts.push({x,y:y+.037,z,sx:.058,sy:.036,sz:.052,yaw:0,tone:0xf7bd46});
      for(let i=0;i<5;i++){
        const theta=a+i*Math.PI*2/5;
        petals.push({x:x+.086*Math.cos(theta),y:y+.029,z:z+.086*Math.sin(theta),
          sx:.074,sy:.025,sz:.045,yaw:-theta,tone:colors[n%5]});
      }
    }
  }
  instanced(scene,blossom,petals);
  instanced(scene,blossom,hearts);
  instanced(scene,new THREE.SphereGeometry(1,6,4),stems);

  for(const [x,y,z,s] of [[-15,12,-27,1.2],[-2,13,-38,1.7],[13,12,-35,1.56],[18,11,-27,1]]){
    for(let k=0;k<5;k++){
      const cloud=oval(scene,0xfff5db,x+(k-2)*s*1.25,y+Math.sin(k*.72)*s*.69,z,
        s*1.25,s*(.52+Math.sin(k*.8)*.34),s*.94);
      cloud.castShadow=cloud.receiveShadow=false;
    }
  }
  return wind;
}

const wingGeometry=(()=>{
  const shape=new THREE.Shape();
  shape.moveTo(0,0);
  shape.bezierCurveTo(.12,.32,.45,.31,.42,.13);
  shape.quadraticCurveTo(.45,-.025,.23,-.048);
  shape.bezierCurveTo(.42,-.23,.20,-.29,0,-.09);
  return new THREE.ShapeGeometry(shape,14);
})();
export function makeButterflies(scene){
  return [0xffbd4b,0xb393f3,0xf291ad,0x77c7ec,0xfbbf53,0xeff1ca].map((color,i)=>{
    const root=group(scene);
    root.scale.setScalar(.56+i%3*.13);
    oval(root,0x693c35,0,-.035,.013,.029,.126,.033);
    const wings=[-1,1].map(side=>{
      const pivot=group(root);
      const mesh=new THREE.Mesh(wingGeometry,new THREE.MeshStandardMaterial({color,side:THREE.DoubleSide,roughness:.6}));
      mesh.scale.x=side;
      pivot.add(mesh);
      oval(pivot,0xffecc4,side*.245,.123,.007,.074,.052,.013);
      oval(pivot,0xfaf4d5,side*.17,-.112,.007,.056,.041,.013);
      return pivot;
    });
    return {root,wings};
  });
}
