import * as THREE from './assets/three.module.js';
import {oval,block,line,group,makeGardenGirl,reachFor,makePouch,makeCharacterPlush,plushFace} from './garden-opening-models.js?v=127';
import {makeMeadow,makeButterflies} from './garden-opening-landscape.js?v=127';

export const OPENING_REVEAL_SECONDS=6.7;
const ease=THREE.MathUtils.smoothstep;
export function gardenStoryBeats(t){
  return {
    hold:ease(t,1.15,2.74)*(1-ease(t,4.75,5.82)),
    reach:ease(t,.42,1.3)*(1-ease(t,5.7,6.32)),
    wave:ease(t,5.88,6.61)*(1-ease(t,7.4,8.25)),
    camera:ease(t,0,OPENING_REVEAL_SECONDS+.4)
  };
}
const up=new THREE.Vector3(0,1,0);
const restingToy=new THREE.Vector3(0,.15,1.15);
const huggingToy=new THREE.Vector3(0,.78,.60);
export function createGardenScene(){
  const scene=new THREE.Scene();
  scene.background=new THREE.Color(0xc9e8e8);
  scene.fog=new THREE.FogExp2(0xcce7e1,.029);
  scene.add(new THREE.HemisphereLight(0xe4f8ff,0xbd965d,2.35));
  const sun=new THREE.DirectionalLight(0xffe1a2,3.0);
  sun.position.set(-8,13,5);
  sun.castShadow=true;
  sun.shadow.camera.left=-13;sun.shadow.camera.right=13;
  sun.shadow.camera.top=13;sun.shadow.camera.bottom=-13;
  sun.shadow.camera.near=.5;sun.shadow.camera.far=38;
  sun.shadow.mapSize.set(1536,1536);
  sun.shadow.normalBias=.024;sun.shadow.bias=-.00025;sun.shadow.radius=2.3;
  scene.add(sun);
  const bounce=new THREE.DirectionalLight(0xcaecff,.62);
  bounce.position.set(7,5,-7);scene.add(bounce);
  const wind=makeMeadow(scene);
  const butterflies=makeButterflies(scene);
  const picnic=group(scene,.70,0,.4);
  const blanket=block(picnic,0x8ebcad,.08,.042,0,4.42,.068,3.03);
  blanket.rotation.y=-.06;
  for(let row=0;row<9;row++){
    const stripe=block(picnic,row%2?0xc2d5b7:0xb0cdb4,.08,.079,-1.34+row*.325,4.22,.010,.155);
    stripe.rotation.y=-.06;
  }
  for(const side of [-1,1])for(let n=0;n<32;n++){
    const x=(n-15.5)*.131;
    line(picnic,n%2?0xffe9bd:0xb3d4b7,[[x,.069,side*1.48],[x+.02,.066,side*1.54],[x+.031,.036,side*1.614]],.010);
  }
  const girl=makeGardenGirl(picnic);
  girl.root.position.set(.13,.07,-.31);
  const toy=makeCharacterPlush(girl.root,'Elmo',.68,0,.15,1.15);
  makeCharacterPlush(picnic,'Cookie Monster',1.04,1.33,.09,-.27,-.19);
  makeCharacterPlush(picnic,'Abby Cadabby',.66,-1.40,.09,-.32,.18);
  makeCharacterPlush(picnic,'Zoe',.84,-1.86,.09,-.64,.26);
  makeCharacterPlush(picnic,'Rosita',.64,.87,.09,.49,-.23);
  makeCharacterPlush(picnic,'Ji-Young',.37,1.96,.09,.59,-.30);
  makeCharacterPlush(picnic,'Oscar',.39,1.46,.09,.88,.14);
  makeCharacterPlush(picnic,'Grover',.34,-.84,.09,.46,-.13);
  makeCharacterPlush(picnic,'Bert',.38,-1.64,.09,.53,.25);
  makeCharacterPlush(picnic,'Julia',.32,1.86,.09,1.01,.11);
  makeCharacterPlush(picnic,'Ernie',.37,-1.90,.09,.08,.29);
  makeCharacterPlush(picnic,'Snuffleupagus',.29,-.61,.09,-1.10,.22);
  makeCharacterPlush(picnic,'Baby Bear',.31,1.00,.09,-1.09,-.15);
  makeCharacterPlush(picnic,'Tamir',.30,.30,.09,1.35,-.10);
  makePouch(picnic,0xeee1fb,0x9479c0,-1.45,1.05,-.20,plushFace('Abby Cadabby'));
  makePouch(picnic,0xffefbe,0xf2ba6d,-.66,1.24,.16,plushFace('Bert'));
  makePouch(picnic,0xfae0d8,0xea9787,.91,1.28,-.16,plushFace('Elmo'));
  const tray=group(picnic,2.06,.08,-.52);
  oval(tray,0xbd8751,0,.21,0,.48,.23,.34);
  oval(tray,0xf1c890,0,.366,0,.47,.045,.33);
  const weave=[];
  for(let i=0;i<=16;i++){const a=i/16*Math.PI*2;weave.push([Math.cos(a)*.461,.36,Math.sin(a)*.328]);}
  line(tray,0xf6ce93,weave,.031);
  line(tray,0xd6a36b,[[-.41,.34,0],[-.30,.65,0],[0,.79,0],[.31,.65,0],[.41,.34,0]],.041);
  const miniatures=['Count von Count','Gabrielle','Gonger','Telly Monster','Rudy','Tango'];
  miniatures.forEach((name,i)=>{
    makeCharacterPlush(tray,name,.23+(i%3)*.013,(i%3-1)*.245,.407,i<3?-.134:.145,(i%3-1)*.26);
  });
  line(picnic,0xb27d99,[[-1.85,.115,.79],[-1.98,.12,.87],[-2.02,.144,1.015]],.019);
  for(let i=0;i<5;i++){
    const a=i*2*Math.PI/5;
    oval(picnic,0xf7b586,-1.86+Math.cos(a)*.061,.139,.79+Math.sin(a)*.061,.055,.023,.051);
  }
  oval(picnic,0xffd25d,-1.86,.148,.79,.042,.023,.043);
  const cap=group(picnic,1.64,.10,-1.03);
  oval(cap,0xf07668,0,.108,0,.32,.20,.27);
  oval(cap,0xf5bd7c,0,.065,.22,.25,.045,.207);
  oval(cap,0xffdeb1,0,.303,0,.044,.040,.045);
  return {scene,wind,butterflies,girl,toy};
}

export function poseGarden(model,time,ambient){
  const {girl,toy,butterflies,wind}=model;
  const {hold,reach,wave}=gardenStoryBeats(time);
  wind.value=ambient;
  const breath=Math.sin(ambient*2.35)*.023;
  const cuddle=Math.sin(time*4)*.086*hold;
  girl.body.rotation.set(.16*reach-.12*hold,Math.sin(time*.9)*.13-.13*hold,.04*Math.sin(time*2));
  girl.body.position.y=.49+breath;
  girl.head.rotation.set((reach-hold)*.20-.11*wave,.23*hold-.19*wave,.15*hold+.07*Math.sin(ambient*2.25));
  toy.position.lerpVectors(restingToy,huggingToy,hold);
  toy.position.y+=breath*hold;
  toy.rotation.set(.09+hold*.18,.10-.28*hold,cuddle);
  girl.root.updateWorldMatrix(true,true);
  for(let i=0;i<2;i++){
    const side=i?1:-1;
    const hand=new THREE.Vector3(side*.49,.14,.38).lerp(
      girl.body.worldToLocal(toy.localToWorld(new THREE.Vector3(side*.32,.53,.13))),reach);
    const elbow=new THREE.Vector3(side*(.42+.09*hold),.30,.20+.18*reach);
    if(i===1&&wave>0){
      hand.lerp(new THREE.Vector3(.54+.16*Math.sin(time*14),1.13,.33),wave);
      elbow.lerp(new THREE.Vector3(.67,.51,.20),wave);
    }
    reachFor(girl,i,hand,elbow);
    girl.ties[i].rotation.z=side*.11*Math.sin(ambient*2.7+i)+cuddle*.32;
    const blink=Math.pow(Math.max(0,Math.sin(ambient*1.76+i*.035+.15)),44);
    girl.eyes[i].scale.y=1-.94*blink;
  }
  butterflies.forEach(({root,wings},i)=>{
    const phase=ambient*(.50+i*.06)+i*1.34;
    const near=i<3;
    root.position.set(.70+Math.cos(phase)*(near?2.45:5.3),1.26+i*.35+Math.sin(phase*2)*.43,
      (near?.9:-3)+Math.sin(phase)*(near?1.35:2.65));
    root.rotation.set(-.44,-phase,.18*Math.sin(phase));
    wings.forEach((wing,k)=>{wing.rotation.y=(k?1:-1)*(.89*Math.sin(ambient*(18+i*1.3))+.12);});
  });
}

export function frameGarden(camera,aspect,seconds){
  const {camera:progress}=gardenStoryBeats(seconds);
  camera.aspect=aspect;
  const portrait=aspect<.86;
  camera.position.set(portrait?2.74:2.53-progress*.62,portrait?3.22:2.98-progress*.40,
    portrait?8.20:8.25-progress*1.65);
  camera.fov=portrait?45:38;
  camera.up.copy(up);
  camera.lookAt(portrait?.74:-.78,portrait?.59:1.27,portrait?.08:.02);
  camera.updateProjectionMatrix();
}

export class GardenOpening{
  constructor(container){
    this.container=container;
    this.renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});
    this.renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,1.55));
    this.renderer.outputColorSpace=THREE.SRGBColorSpace;
    this.renderer.toneMapping=THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure=1.01;
    this.renderer.shadowMap.enabled=true;
    this.renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    this.renderer.shadowMap.autoUpdate=false;
    this.model=createGardenScene();
    this.camera=new THREE.PerspectiveCamera(38,1,.10,120);
    container.append(this.renderer.domElement);
    this.renderer.domElement.addEventListener('webglcontextlost',()=>container.classList.remove('garden-rendering'));
    this.renderer.domElement.addEventListener('webglcontextrestored',()=>{this.width=0;this.render(this.time,this.ambient);});
  }
  render(time,ambient){
    this.time=time;this.ambient=ambient;
    if(this.renderer.getContext().isContextLost())return;
    const {clientWidth:width,clientHeight:height}=this.container;
    if(!width||!height)return;
    const resize=width!==this.width||height!==this.height;
    if(resize){
      this.width=width;this.height=height;
      this.renderer.setSize(width,height,false);
    }
    frameGarden(this.camera,width/height,time);
    poseGarden(this.model,time,ambient);
    const shadowFrame=Math.floor(time*13);
    if(resize||shadowFrame!==this.shadowFrame){
      this.shadowFrame=shadowFrame;
      this.renderer.shadowMap.needsUpdate=true;
    }
    this.renderer.render(this.model.scene,this.camera);
    this.container.classList.add('garden-rendering');
  }
}
