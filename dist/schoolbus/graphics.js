import {SchoolTHREE as THREE,SCHOOL_RENDER} from './core.js?v=104';
import {createSchoolFX} from './post.js?v=104';
// Values come from the Schoolbus v223 rig. r187 needs a photometric conversion.
export class SchoolGraphics{
 constructor(scene,renderer,camera){this.scene=scene;this.renderer=renderer;this.camera=camera;this.sourceLights=[];this.originalRender=renderer.render.bind(renderer);this.inPass=false;
  const hemi=new THREE.HemisphereLight(0xdcecff,0xcadbb8,.62*Math.PI),key=new THREE.DirectionalLight(0xfff0dc,.55*Math.PI),sun=new THREE.DirectionalLight(0xfff1d6,1.25*Math.PI);
  key.position.set(-20,30,26);sun.position.set(34,50,22);sun.target.position.set(0,0,-8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=3;sun.shadow.normalBias=.02;sun.shadow.bias=-.0006;Object.assign(sun.shadow.camera,{left:-34,bottom:-34,right:34,top:34,near:.1,far:220});
  key.shadow.mapSize.set(1536,1536);key.shadow.normalBias=.035;key.shadow.bias=-.0004;Object.assign(key.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:.1,far:130});this.hemi=hemi;this.key=key;this.sun=sun;this.sourceLights=[hemi,key,sun];scene.add(hemi,key,key.target,sun,sun.target);
  renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=SCHOOL_RENDER.exposureOutdoor;
  try{const pm=new THREE.PMREMGenerator(renderer),env=new THREE.Scene(),geo=new THREE.SphereGeometry(10,32,16),colors=[],c=new THREE.Color(),top=new THREE.Color(0x9cc4ec),horizon=new THREE.Color(0xfff6ea),ground=new THREE.Color(0xb8a68e);for(let i=0;i<geo.attributes.position.count;i++){const y=geo.attributes.position.getY(i)/10;if(y>0)c.copy(horizon).lerp(top,Math.pow(y,.6));else c.copy(horizon).lerp(ground,Math.min(1,-y*3));colors.push(c.r*.43,c.g*.43,c.b*.43);}geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));env.add(new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide})));const sd=new THREE.Mesh(new THREE.SphereGeometry(.9,16,8),new THREE.MeshBasicMaterial());sd.material.color.setRGB(2.6,2.4,2);sd.position.set(34,50,22).normalize().multiplyScalar(8);env.add(sd);this.environment=pm.fromScene(env,.03);scene.environment=this.environment.texture;pm.dispose();}catch(error){console.warn('Schoolbus environment unavailable',error.message);}
  this.fill=new THREE.AmbientLight(0xf5fff1,.08*Math.PI);this.sourceLights.push(this.fill);scene.add(this.fill);this.fx=createSchoolFX(scene,renderer,camera);
  renderer.render=(s,c)=>{if(this.inPass||s!==this.scene||c!==this.camera||!this.fx.ok||!this.fx.on)return this.originalRender(s,c);this.inPass=true;try{this.fx.render();}finally{this.inPass=false;renderer.setRenderTarget(null);}};
 }
 prepare(){}
 update(mode,player){const indoor=['house','wants','ball','cat','comparison'].includes(mode),night=mode==='night',town=mode==='town';for(const n of this.scene.children)if(n.isLight&&!this.sourceLights.includes(n))n.visible=false;
  this.key.castShadow=indoor&&mode!=='house'&&!night;const p=player.position;this.hemi.intensity=(night?.23:indoor?.61:town?.36:.70)*Math.PI;this.key.intensity=(night?.3:indoor?.66:town?.24:.62)*Math.PI;this.key.position.copy(p).add(new THREE.Vector3(-20,30,26));this.key.target.position.copy(p);this.key.target.updateMatrixWorld();this.sun.visible=!indoor&&!night;this.sun.intensity=(town?1.16:.85)*Math.PI;
  this.sun.color.setHex(town?0xffdfad:0xfff1d6);
  this.sun.shadow.normalBias=town?.014:.02;
  this.sun.position.copy(p).add(new THREE.Vector3(town?-46:34,town?27:50,22));this.sun.target.position.copy(p).add(new THREE.Vector3(0,0,-8));this.sun.target.updateMatrixWorld();this.renderer.toneMappingExposure=night?.72:indoor?SCHOOL_RENDER.exposureIndoor:town?.79:SCHOOL_RENDER.exposureOutdoor;this.fx.setScene(indoor?'E':'A');
 }
}
