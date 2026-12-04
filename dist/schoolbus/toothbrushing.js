import {SchoolTHREE as THREE} from './core.js?v=104';

// The origin is the contact surface of the bristles. The handle projects out past the cheek.
export function makeToothbrush({cube,orb}){
  const brush=new THREE.Group();
  brush.name='Toothbrush with mint toothpaste';
  orb(0xf5658e,.52,0,.062,.43,.074,.067,brush);
  orb(0xfbb7c8,.61,-.01,.115,.24,.044,.018,brush);
  orb(0xc9f5e7,-.015,0,.055,.21,.091,.05,brush);
  for(const x of [-.14,-.07,0,.07,.14]){
    for(const y of [-.04,.04])cube(0xf6fffc,x,y,.011,.04,.035,.075,brush);
  }
  orb(0x73dbc2,-.04,.01,-.035,.158,.060,.040,brush);
  orb(0xe9fffa,.018,.028,-.045,.102,.037,.035,brush);
  const paste=new THREE.Group();
  paste.name='Toothpaste foam at mouth';
  const puffs=[
    [-.15,-.085,.057,.058],[-.08,-.125,.066,.067],[0,-.14,.065,.055],
    [.085,-.125,.062,.065],[.155,-.091,.049,.035],[-.02,-.095,.078,.049],
  ];
  for(const [x,y,z,r] of puffs)orb(0xeafff8,x,y,z,r,r*.82,r*.73,paste);
  brush.visible=false;
  paste.visible=false;
  return {brush,paste};
}

const smooth=THREE.MathUtils.smoothstep;
export function animateToothbrushing(brush,paste,player,time,reduced){
  const lift=smooth(time,.32,.92)*(1-smooth(time,3.7,4.17));
  const contact=time>=.85&&time<3.93;
  const foam=smooth(time,1.12,1.83)*(1-smooth(time,3.98,4.56));
  const scrub=reduced?0:Math.sin((time-.9)*17)*.105*lift;
  const mouth=player.userData.mouth;
  const hasMouth=!!mouth?.children.length;
  if(hasMouth)mouth.scale.y=1+.37*lift;
  player.updateWorldMatrix(true,true);
  const mouthFrame=hasMouth?mouth:player;
  const origin=hasMouth?new THREE.Vector3():new THREE.Vector3(.37,1.34,1.53);
  const local=(x,y,z)=>mouthFrame.localToWorld(origin.clone().add(new THREE.Vector3(x,y,z)));
  const mouthTarget=local(scrub,-.078,.056);
  const arm=player.userData.arms?.[1];
  const hand=arm?.parent?arm:null;
  const rest=hand?hand.localToWorld(new THREE.Vector3(.19,-.54,.06)):local(.4,-.55,.24);
  const brushRotation=mouthFrame.getWorldQuaternion(new THREE.Quaternion());
  brushRotation.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0,-.59,-.14)));
  const handleOffset=new THREE.Vector3(.57,0,.063).applyQuaternion(brushRotation);
  const brushPosition=rest.sub(handleOffset).lerp(mouthTarget,lift);
  brush.position.copy(brush.parent.worldToLocal(brushPosition.clone()));
  const parentRotation=brush.parent.getWorldQuaternion(new THREE.Quaternion());
  brush.quaternion.copy(parentRotation.invert().multiply(brushRotation));
  brush.visible=time<4.17;
  if(hand&&lift>.001){
    const grip=brushPosition.clone().add(handleOffset);
    const target=hand.parent.worldToLocal(grip).sub(hand.position).normalize();
    const palm=new THREE.Vector3(.21,-.55,.035).normalize();
    hand.quaternion.slerp(new THREE.Quaternion().setFromUnitVectors(palm,target),lift);
  }
  paste.visible=foam>.015;
  paste.position.copy(paste.parent.worldToLocal(local(0,0,.013)));
  paste.quaternion.copy(paste.parent.getWorldQuaternion(new THREE.Quaternion()).invert()
    .multiply(mouthFrame.getWorldQuaternion(new THREE.Quaternion())));
  paste.scale.setScalar(.60+foam*.56);
  brush.userData.atMouth=contact;
}
