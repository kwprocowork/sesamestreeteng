import {SchoolTHREE as THREE} from './core.js?v=104';

const RECIPES={
  egg:{color:0xfff5df,inside:0xfffbeb,width:.44,height:.61,depth:.43,power:1},
  bread:{color:0xc17a39,inside:0xffe9b4,width:.56,height:.53,depth:.26,power:.57},
  apple:{color:0xcc4849,inside:0xffebc1,width:.55,height:.54,depth:.54,power:.85},
};

function silhouette(recipe,bites,inset=1){
  const contour=new THREE.Shape();
  for(let i=0;i<=120;i++){
    const angle=2*Math.PI*i/120,cos=Math.cos(angle),sin=Math.sin(angle);
    let edge=1;
    for(const [centre,width,depth] of [[.72,.42,.49],[1.52,.47,.57],[2.32,.42,.50]].slice(0,bites)){
      const across=(angle-centre)/width;
      if(Math.abs(across)<1)edge=Math.min(edge,1-depth*Math.sqrt(1-across*across));
    }
    const shape=n=>Math.sign(n)*Math.pow(Math.abs(n),recipe.power);
    const x=shape(cos)*recipe.width*edge*inset,y=shape(sin)*recipe.height*edge*inset;
    if(i===0)contour.moveTo(x,y);else contour.lineTo(x,y);
  }
  contour.closePath();
  return contour;
}

export function createBittenMeal(word,bites){
  const recipe=RECIPES[word];
  if(!recipe)return null;
  const group=new THREE.Group();
  group.name=word+' with '+bites+' bite marks';
  const solid=new THREE.ExtrudeGeometry(silhouette(recipe,bites),{
    depth:recipe.depth,bevelEnabled:true,bevelSegments:2,bevelSize:.025,bevelThickness:.029,
  });
  solid.translate(0,0,-recipe.depth/2);
  const skin=new THREE.Mesh(solid,new THREE.MeshStandardMaterial({color:recipe.color,roughness:.68}));
  skin.castShadow=skin.receiveShadow=true;group.add(skin);
  for(const side of [-1,1]){
    const face=new THREE.Mesh(new THREE.ShapeGeometry(silhouette(recipe,bites,word==='bread'?.88:.94)),
      new THREE.MeshStandardMaterial({color:recipe.inside,roughness:.81,side:THREE.DoubleSide}));
    face.position.z=side*(recipe.depth/2+.035);group.add(face);
    if(word==='egg'){
      const yolk=new THREE.Mesh(new THREE.CircleGeometry(.19,28),
        new THREE.MeshStandardMaterial({color:0xffc247,roughness:.78,side:THREE.DoubleSide}));
      yolk.position.set(-.055,-.12,side*(recipe.depth/2+.041));yolk.scale.y=.86;group.add(yolk);
    }
  }
  return group;
}

export const mealBiteCount=time=>Number(time>=1.38)+Number(time>=3.98);
export function disposeBittenMeal(models){
  for(const model of models)model.traverse(node=>{
    if(node.isMesh){node.geometry.dispose();node.material.dispose();}
  });
}
