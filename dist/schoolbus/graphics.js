import {SchoolTHREE as THREE,SCHOOL_RENDER} from './core.js?v=104';
import {lightingProfile} from './light-profiles.js?v=152';
import {createSchoolFX} from './post.js?v=162';
// Values come from the Schoolbus v223 rig. r187 needs a photometric conversion.
export class SchoolGraphics{
 constructor(scene,renderer,camera){this.scene=scene;this.renderer=renderer;this.camera=camera;this.sourceLights=[];this.shadowSpan=30;this.originalRender=renderer.render.bind(renderer);this.inPass=false;
  const hemi=new THREE.HemisphereLight(0xdcecff,0xcadbb8,.62*Math.PI),key=new THREE.DirectionalLight(0xfff0dc,.55*Math.PI),sun=new THREE.DirectionalLight(0xfff1d6,1.25*Math.PI);
  key.position.set(-20,30,26);sun.position.set(34,50,22);sun.target.position.set(0,0,-8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=3;sun.shadow.normalBias=.02;sun.shadow.bias=-.0006;Object.assign(sun.shadow.camera,{left:-34,bottom:-34,right:34,top:34,near:.1,far:220});
  key.shadow.mapSize.set(1536,1536);key.shadow.normalBias=.035;key.shadow.bias=-.0004;Object.assign(key.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:.1,far:130});this.hemi=hemi;this.key=key;this.sun=sun;this.sourceLights=[hemi,key,sun];scene.add(hemi,key,key.target,sun,sun.target);
  renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=SCHOOL_RENDER.exposureOutdoor;
  try{const pm=new THREE.PMREMGenerator(renderer),env=new THREE.Scene(),geo=new THREE.SphereGeometry(10,32,16),colors=[],c=new THREE.Color(),top=new THREE.Color(0x9cc4ec),horizon=new THREE.Color(0xfff6ea),ground=new THREE.Color(0xb8a68e);for(let i=0;i<geo.attributes.position.count;i++){const y=geo.attributes.position.getY(i)/10;if(y>0)c.copy(horizon).lerp(top,Math.pow(y,.6));else c.copy(horizon).lerp(ground,Math.min(1,-y*3));colors.push(c.r*.43,c.g*.43,c.b*.43);}geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));env.add(new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide})));const sd=new THREE.Mesh(new THREE.SphereGeometry(.9,16,8),new THREE.MeshBasicMaterial());sd.material.color.setRGB(2.6,2.4,2);sd.position.set(34,50,22).normalize().multiplyScalar(8);env.add(sd);this.environment=pm.fromScene(env,.03);scene.environment=this.environment.texture;pm.dispose();}catch(error){console.warn('Schoolbus environment unavailable',error.message);}
  // A broad rim from behind separates fur and clothing from the scenery.
  this.rim=new THREE.DirectionalLight(0xffefcd,.27);
  this.rim.position.set(6,8,-9);
  this.sourceLights.push(this.rim);
  scene.add(this.rim);
  this.fill=new THREE.AmbientLight(0xf5fff1,.08*Math.PI);this.sourceLights.push(this.fill);scene.add(this.fill);this.fx=createSchoolFX(scene,renderer,camera);
  renderer.render=(s,c)=>{if(this.inPass||s!==this.scene||c!==this.camera||!this.fx.ok||!this.fx.on)return this.originalRender(s,c);this.inPass=true;try{this.fx.render();}finally{this.inPass=false;renderer.setRenderTarget(null);}};
 }
 prepare(){
  const limit=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());
  this.scene.traverseVisible(node=>{
   if(!node.isMesh)return;
   const material=node.material;
   for(const map of [material.map,material.normalMap,material.roughnessMap]){
    if(!map||map.isVideoTexture||map.anisotropy>=limit||map.wrapS!==THREE.RepeatWrapping)continue;
    map.anisotropy=limit;
    map.needsUpdate=true;
   }
  });
 }
 update(mode,player,context){
  const profile=lightingProfile(mode,context);
  const indoor=profile?.inside??['house','wants','ball','cat','comparison'].includes(mode);
  const night=mode==='night',town=mode==='town',p=player.position;
  for(const light of this.scene.children)if(light.isLight&&!this.sourceLights.includes(light))light.visible=false;

  const location=context?.homeArea??context?.chapter;
  if(this.lastMode!==mode||this.lastLocation!==location){
   this.prepare();
   this.lastMode=mode;this.lastLocation=location;
  }
  this.rim.intensity=night?.05:indoor?.54:.68;
  this.rim.color.setHex(indoor?0xffe0b5:0xc8ecff);
  this.hemi.color.setHex(profile?.fill??0xdcecff);
  this.hemi.groundColor.setHex(profile?.ground??0xcadbb8);
  this.hemi.intensity=(profile?.ambient??(night?.23:indoor?.61:town?.36:.70))*Math.PI*(night?1:.91);
  this.key.color.setHex(profile?.color??0xfff0dc);
  this.key.intensity=(profile?(indoor?profile.key:.19):(night?.3:indoor?.66:town?.24:.62))*Math.PI;
  this.key.castShadow=indoor&&(Boolean(profile)||mode!=='house')&&!night;
  this.key.position.set(p.x+(profile?.side[0]??-20),p.y+(profile&&indoor?6.5:30),p.z+(profile?.side[1]??26));
  this.key.target.position.copy(p);
  if(context?.homeBounds&&profile&&indoor){
    const [left,right,back,front]=context.homeBounds;
    this.key.position.x=THREE.MathUtils.clamp(this.key.position.x,left+.60,right-.60);
    this.key.position.z=THREE.MathUtils.clamp(this.key.position.z,back+.60,front-.60);
    this.key.position.y=6.55;
    this.key.target.position.y=Math.min(1.7,p.y+.45);
  }
  this.key.target.updateMatrixWorld();
  const span=profile?.span??30;
  if(this.shadowSpan!==span){
    this.shadowSpan=span;
    Object.assign(this.key.shadow.camera,{left:-span,right:span,bottom:-span,top:span});
    this.key.shadow.camera.updateProjectionMatrix();
  }
  this.key.shadow.normalBias=profile?.span ? .016 : .035;
  this.key.shadow.radius=profile?.inside?2:3;

  this.sun.visible=!indoor&&!night;
  this.sun.intensity=(town?1.24:profile?.key??.85)*Math.PI;
  this.sun.color.setHex(town?0xffdfad:profile?.color??0xfff1d6);
  this.sun.shadow.normalBias=(town||profile?.inside===false) ? .014 : .02;
  // Keep the shadow frustum steady through each walking stride.
  const extent=town?27:24;
  const shadowCamera=this.sun.shadow.camera;
  if(shadowCamera.right!==extent){
    Object.assign(shadowCamera,{left:-extent,right:extent,top:extent,bottom:-extent});
    shadowCamera.updateProjectionMatrix();
  }
  const snap=2*extent/this.sun.shadow.mapSize.x;
  const sx=Math.round(p.x/snap)*snap,sz=Math.round(p.z/snap)*snap;
  const sy=Math.round(p.y*.5)*2;
  this.sun.position.set(sx+(town?-46:profile?.side[0]??34),sy+(town?27:profile?25:50),sz+(profile?.side[1]??22));
  this.sun.target.position.set(sx,sy,sz-8);
  this.sun.target.updateMatrixWorld();
  this.renderer.toneMappingExposure=profile?.exposure??(night?.72:indoor?SCHOOL_RENDER.exposureIndoor:town?.79:SCHOOL_RENDER.exposureOutdoor);
  this.fx.setScene(indoor?'E':'A');
 }
}
