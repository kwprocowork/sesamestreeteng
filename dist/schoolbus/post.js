// Original Schoolbus v223 bloom/grading with canvas-size and color-space compatibility.
import {SchoolTHREE as THREE,SCHOOL_RENDER} from './core.js?v=104';
export function createSchoolFX(S,R,cam){let scene='A';
const FX=(()=>{const F={on:true,q:2,ok:false};try{const gl2=R.capabilities.isWebGL2;const mk=(w,h,ms)=>{const o={minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,type:THREE.HalfFloatType};const t=(ms&&gl2&&THREE.WebGLMultisampleRenderTarget)?new THREE.WebGLMultisampleRenderTarget(w,h,o):new THREE.WebGLRenderTarget(w,h,o);if(ms&&t.samples!==undefined)t.samples=4;t.texture.colorSpace=THREE.LinearSRGBColorSpace;return t};
 const cam2=new THREE.OrthographicCamera(-1,1,1,-1,0,1),geo=new THREE.PlaneGeometry(2,2),scn=new THREE.Scene(),quad=new THREE.Mesh(geo);quad.frustumCulled=false;scn.add(quad);
 const V='varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}';
 const bright=new THREE.ShaderMaterial({uniforms:{t:{value:null}},vertexShader:V,fragmentShader:'uniform sampler2D t;varying vec2 vU;void main(){vec3 c=texture2D(t,vU).rgb;float l=dot(c,vec3(.299,.587,.114));gl_FragColor=vec4(c*smoothstep(.93,1.,l)*1.4,1.);}',depthTest:false,depthWrite:false});
 const blur=new THREE.ShaderMaterial({uniforms:{t:{value:null},dir:{value:new THREE.Vector2()}},vertexShader:V,fragmentShader:'uniform sampler2D t;uniform vec2 dir;varying vec2 vU;void main(){vec3 c=texture2D(t,vU).rgb*.227;c+=(texture2D(t,vU+dir*1.385).rgb+texture2D(t,vU-dir*1.385).rgb)*.316;c+=(texture2D(t,vU+dir*3.231).rgb+texture2D(t,vU-dir*3.231).rgb)*.07;gl_FragColor=vec4(c,1.);}',depthTest:false,depthWrite:false});
 const comp=new THREE.ShaderMaterial({
  uniforms:{t:{value:null},b:{value:null},depthMap:{value:null},bs:{value:0},
   toWorld:{value:new THREE.Matrix4()},
   planes:{value:new THREE.Vector2()},pixel:{value:new THREE.Vector2()},projection:{value:1},indoor:{value:0}},
  vertexShader:V,depthTest:false,depthWrite:false,
  fragmentShader:`
   uniform sampler2D t,b,depthMap;
   uniform mat4 toWorld;
   // Project a fine, stationary grain onto solid scenery. Fade below pixel scale.
   float grain(vec2 point){
    vec2 cell=floor(point),f=fract(point);
    f=f*f*(3.-2.*f);
    vec4 keys=dot(cell,vec2(13.37,71.17))+vec4(0.,13.37,71.17,84.54);
    vec4 samples=fract(sin(keys)*4375.13);
    return mix(mix(samples.x,samples.y,f.x),mix(samples.z,samples.w,f.x),f.y)-.5;
   }
   uniform vec2 planes,pixel;
   uniform float bs,projection,indoor;
   varying vec2 vU;
   float distanceAt(vec2 uv){
    float z=texture2D(depthMap,uv).x;
    return planes.x*planes.y/mix(planes.y,planes.x,z);
   }
   // Opposing samples cancel the apparent slope of a flat floor or wall.
   float crease(vec2 offset,float center){
    vec2 gap=center-vec2(distanceAt(vU+offset),distanceAt(vU-offset));
    float weight=1.-smoothstep(.12,.46,max(abs(gap.x),abs(gap.y)));
    return weight*smoothstep(.012,.12,gap.x+gap.y);
   }
   void main(){
    vec3 c=max(texture2D(t,vU).rgb,vec3(0.));
    if(bs>0.){
     float d=distanceAt(vU);
     if(d<36.){
      vec2 r=pixel*clamp(.105*projection/d,1.5,14.);
      float shade=crease(vec2(r.x,0.),d)+crease(vec2(0.,r.y),d)
                 +crease(r*.47,d)+crease(r*vec2(.47,-.47),d);
      vec4 world=toWorld*vec4(vU*2.-1.,texture2D(depthMap,vU).x*2.-1.,1.);
      vec3 p=world.xyz/world.w;
      vec2 surface=p.xz+p.y*vec2(.63,.82);
      float detail=.052*grain(surface*5.)+.083*grain(surface*31.)*(1.-smoothstep(.009,.027,d/projection));
      c*=1.+detail*(1.-smoothstep(7.,20.,d))-.079*shade*(1.-smoothstep(18.,36.,d));
     }
     c+=max(texture2D(b,vU).rgb,vec3(0.))*bs*.12;
    }
    float light=dot(c,vec3(.2126,.7152,.0722));
    vec3 shadeTint=vec3(.965,.995,1.045);
    vec3 sunTint=mix(vec3(1.045,1.012,.98),vec3(1.025,1.01,.99),indoor);
    c*=mix(shadeTint,sunTint,smoothstep(.05,.8,light));
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 });
 let main=null,bA=null,bB=null,W=0,H=0;
 F.size=()=>{
  const pr=R.getPixelRatio();
  const w=Math.max(1,Math.floor(R.domElement.clientWidth*pr));
  const h=Math.max(1,Math.floor(R.domElement.clientHeight*pr));
  if(w===W&&h===H&&main)return;
  W=w;H=h;
  for(const target of [main,bA,bB])target?.dispose();
  main=mk(w,h,true);
  main.depthTexture=new THREE.DepthTexture(w,h,THREE.UnsignedIntType);
  comp.uniforms.depthMap.value=main.depthTexture;
  comp.uniforms.pixel.value.set(1/w,1/h);
  const bw=Math.max(1,w>>2),bh=Math.max(1,h>>2);
  bA=mk(bw,bh);bB=mk(bw,bh);
 };
 const pass=(m,tgt)=>{quad.material=m;R.setRenderTarget(tgt);R.render(scn,cam2)};
 F.render=()=>{F.size();R.setRenderTarget(main);R.render(S,cam);
  comp.uniforms.planes.value.set(cam.near,cam.far);
  comp.uniforms.toWorld.value.multiplyMatrices(cam.matrixWorld,cam.projectionMatrixInverse);
  comp.uniforms.projection.value=H*cam.projectionMatrix.elements[5]*.5;
  comp.uniforms.indoor.value=scene==='E'?1:0;
  if(F.q>=2){bright.uniforms.t.value=main.texture;pass(bright,bA);blur.uniforms.t.value=bA.texture;blur.uniforms.dir.value.set(1/bA.width,0);pass(blur,bB);blur.uniforms.t.value=bB.texture;blur.uniforms.dir.value.set(0,1/bA.height);pass(blur,bA);comp.uniforms.bs.value=(scene==='A'||scene==='C'||scene==='L')?.14:.10}else comp.uniforms.bs.value=0;
  comp.uniforms.t.value=main.texture;comp.uniforms.b.value=bA.texture;pass(comp,null)};
 F.ok=true}catch(e){console.log('FX',e);F.ok=false}
 // Adapt after sustained load. A longer recovery window avoids oscillation.
 const nativeRatio=R.getPixelRatio();
 let seconds=0,frames=0,spare=0;
 F.tick=dt=>{
  if(F.forced||!F.ok||dt<=0||dt>.25)return;
  seconds+=dt;frames++;
  if(seconds<2.5)return;
  const average=seconds/frames;
  seconds=0;frames=0;
  const ratio=R.getPixelRatio();
  let next=ratio;
  if(average>.034){
   spare=0;
   if(ratio>1.05)next=Math.max(1,ratio-.25);
   else if(F.q>0)F.q--;
  }else if(average<.020){
   if(++spare>=4){
    spare=0;
    if(F.q<2)F.q++;
    else next=Math.min(nativeRatio,ratio+.125);
   }
  }else spare=0;
  F.on=F.q>0;
  if(Math.abs(next-ratio)>.01)R.setPixelRatio(next);
 };
 try{const v=localStorage.getItem('sesame.schoolbus.graphicsQ');if(v!==null){F.q=+v;F.on=F.q>0;F.forced=1}}catch(e){}
 return F})();
FX.setScene=key=>{scene=key;};return FX;}
