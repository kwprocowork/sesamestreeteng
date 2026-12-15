// Stable design and finish codes keep purchases independent of display order.
const finishes=[
 ['peach','Peach',0xef886b,0xffd58c,0x835240],
 ['lagoon','Lagoon',0x37b8b6,0xa3e5cb,0x24546b],
 ['lilac','Lilac',0x9e83dc,0xffb3ca,0x504475],
 ['honey','Honey',0xefaf34,0xffdd82,0x724327],
 ['bluebell','Bluebell',0x5285de,0xafe1ff,0x273f70],
 ['meadow','Meadow',0x82b45f,0xf4da70,0x305740]
];
const designs={
 furniture:[
  ['dresser','drawer chest',5,'Three drawers with brass pulls.',[2.05,1.12]],
  ['vanity','vanity',6,'An oval mirror and a tiny perfume bottle.',[2,1.12]],
  ['desk','writing desk',5,'A pencil cup and a notebook for drawing.',[2,1.2]],
  ['stool','flower stool',3,'A petal cushion on wooden legs.',[1.44,1.44]],
  ['cabinet','record cabinet',6,'A turntable with a vinyl record.',[2,1.1]],
  ['crib','doll cradle',4,'A little bed with a pillow and blanket.',[1.94,1.2]],
  ['cart','tea trolley',4,'Two shelves, a teapot and a cup.',[1.94,1.1]]
 ],
 toy:[
  ['rover','racing car',3,'A sporty car with a racing stripe.'],
  ['plane','aeroplane',3,'A propeller plane with wide wings.'],
  ['bot','robot',4,'A friendly robot with an antenna.'],
  ['boat','sailboat',2,'A little boat with two sails.'],
  ['piano','piano',4,'A tiny piano with ivory keys.'],
  ['castle','castle',4,'Twin towers and pointed roofs.'],
  ['drone','helicopter',4,'A rescue helicopter with landing skids.'],
  ['stack','ring tower',2,'Stack the rings from big to small.']
 ],
 decoration:[
  ['clock','mantel clock',3,'A round clock with gold hands.',[1.3,.8]],
  ['cactus','cactus',2,'A flowering cactus in a glazed pot.',[1,1]],
  ['shade','reading lamp',3,'A pleated shade on a wooden stand.',[1.1,1.1]],
  ['radio','radio',4,'A vintage speaker and tuning dial.',[1.6,.8]],
  ['globe','snow globe',4,'A snowy tree under a glass dome.',[1.15,1.15]],
  ['bouquet','tulip vase',3,'A bunch of spring tulips.',[1.2,1.2]]
 ],
 plush:[
  ['cat','kitten',3,'Pointed ears and a whiskered face.'],
  ['frog','frog',3,'A wide-eyed pond friend.'],
  ['pup','puppy',3,'A floppy-eared bedtime friend.'],
  ['fox','fox',4,'A woodland friend with cream cheeks.'],
  ['panda','panda',4,'A round bear with dark eye patches.'],
  ['lamb','lamb',4,'A fluffy fleece and drooping ears.']
 ],
 sheet:[
  ['checks','gingham quilt',3,'A patchwork of soft squares.'],
  ['bloom','floral quilt',4,'A field of little flowers.'],
  ['dot','polka quilt',3,'Bright dots on a soft quilt.'],
  ['band','ribbon quilt',3,'Pairs of fine satin stripes.']
 ],
 wear:[
  ['beret','beret',3,'A tilted cap with a little stem.'],
  ['beanie','pom hat',3,'A folded brim and a fluffy pom.'],
  ['tiara','tiara',4,'A slim band with sparkling gems.'],
  ['vest','button vest',4,'A smart vest with gold buttons.'],
  ['jumper','jumper',4,'A cosy jumper with a heart.'],
  ['sailor','sailor top',4,'A sailor collar and knotted tie.'],
  ['overalls','dungarees',4,'Shoulder straps and a front pocket.']
 ],
 carry:[
  ['rattle','maraca',2,'A striped shaker for music time.'],
  ['purse','satchel',3,'A little bag with a curved handle.'],
  ['lolly','ice lolly',2,'An ice lolly with vanilla icing.'],
  ['kite','kite',3,'A diamond kite with a ribbon tail.']
 ]
};
export const collection=[];
for(const [kind,rows] of Object.entries(designs)){
 for(const [design,label,price,description,size] of rows){
  for(const [code,finish,tint,trim,dark] of finishes){
   const category=({toy:'toys',carry:'accessories',wear:['beret','beanie','tiara'].includes(design)?'accessories':'clothes',
    sheet:'bedding',plush:'bedding'})[kind]||kind;
   collection.push({id:design+'-'+code,name:finish+' '+label,kind,category,design,price,description,size,
    color:'#'+tint.toString(16).padStart(6,'0'),tint,trim,dark});
  }
 }
}

export function quiltPattern(item,box,orb){
 const cream=0xfff4db;
 if(item.design==='band'){
  for(let i=-2;i<=2;i++)for(const d of [-.06,.06])box(cream,0,0,i*.53+d,3.24,.014,.045);
  return;
 }
 for(let i=0;i<5;i++)for(let j=0;j<4;j++){
  const x=(i-2)*.61,z=(j-1.5)*.65;
  if(item.design==='checks')box((i+j)%2?item.trim:cream,x,0,z,.595,.012,.635);
  if(item.design==='dot')orb((i+j)%2?item.trim:cream,x,0,z,.134,.016,.134);
  if(item.design==='bloom'){
   for(let n=0;n<5;n++)orb(cream,x+.12*Math.cos(n*1.257),0,z+.12*Math.sin(n*1.257),.085,.012,.085);
   orb(0xffbf38,x,.012,z,.078,.02,.078);
  }
 }
}

export function buildProduct(item,{b,o,cy,cone,ring}){
 const {design:d,tint:c,trim:a,dark:k}=item;
 const milk=0xfff3da,wood=0xba7748,gold=0xf9bd42,ink=0x28334b,glass=0xb1e5ed;
 const sides=[-1,1];
 const legs=(h,w=.76,z=.36)=>{
  for(const i of sides)for(const j of sides)cy(wood,i*w,h/2,j*z,.065,h);
 };
 if(item.kind==='furniture'){
  if(d==='stool'){
   legs(.54,.32,.32);
   for(let i=0;i<8;i++)o(c,.405*Math.cos(i*.785),.59,.405*Math.sin(i*.785),.275,.17,.275);
   o(a,0,.65,0,.38,.19,.38);o(gold,0,.84,0,.07,.023,.07);
  }else if(d==='crib'){
   legs(.28);b(wood,0,.29,0,1.86,.14,1.04);b(c,0,.45,0,1.76,.22,.99);
   o(milk,-.55,.62,0,.29,.13,.43);b(a,.3,.58,0,1.09,.13,1);
   for(const i of sides){
    b(c,i*.88,.62,0,.1,.89,1.08);
    for(let j=-3;j<=3;j++)cy(wood,j*.23,.52,i*.52,.025,.52);
    b(milk,0,.8,i*.52,1.78,.06,.06);
   }
  }else{
   legs(.83);b(d==='cart'?c:wood,0,.88,0,1.9,.13,1.02);
   if(d==='dresser'||d==='cabinet'){
    b(k,0,.53,0,1.79,.68,.94);
    for(let i=0;i<3;i++){
     b(i===1?a:c,0,.316+i*.22,.485,1.73,.197,.08);
     for(const j of sides)o(gold,j*.52,.316+i*.22,.54,.054,.041,.031);
    }
   }
   if(d==='cabinet'){
    cy(ink,-.26,.968,0,.45,.044);cy(a,-.26,.996,0,.15,.02);cy(gold,-.26,1.025,0,.03,.05);
    cy(k,.65,1,-.25,.12,.14);b(milk,.425,1.08,-.07,.62,.05,.055).rotation.y=.64;
   }
   if(d==='vanity'||d==='desk'){
    b(c,0,.706,0,1.77,.215,.91);o(gold,0,.7,.47,.075,.05,.05);
    if(d==='vanity'){
     o(c,0,1.62,-.38,.61,.76,.1);o(glass,0,1.62,-.29,.52,.66,.042);
     o(milk,-.24,1.96,-.247,.078,.17,.008).rotation.z=-.5;
     o(a,.66,1.08,.2,.115,.142,.115);cy(gold,.66,1.25,.2,.051,.083);
    }else{
     b(milk,-.17,.977,.04,.83,.05,.58);b(a,-.17,1.01,.04,.82,.025,.57);
     cy(c,.65,1.09,-.21,.124,.32);
     for(let i=-1;i<=1;i++)cy([ink,gold,a][i+1],.65+i*.07,1.34,-.21,.026,.39).rotation.z=-i*.21;
    }
   }
   if(d==='cart'){
    b(a,0,.22,0,1.9,.1,1);o(milk,-.26,1.17,0,.29,.23,.25);
    cy(gold,-.26,1.405,0,.12,.04);ring(wood,-.57,1.2,0,.16,.036);
    cone(milk,.005,1.22,0,.06,.125,.36).rotation.z=-.96;
    cy(a,.56,1.07,.1,.135,.24);ring(wood,.71,1.09,.1,.075,.02);
   }
  }
 }else if(item.kind==='plush'){
  o(c,0,.32,0,.31,.31,.235);o(milk,0,.31,.15,.195,.216,.1);
  o(d==='panda'?milk:c,0,.69,0,.364,.319,.28);
  if(d==='lamb')for(let i=0;i<11;i++)o(milk,.314*Math.cos(i*.571),.71+.263*Math.sin(i*.571),.02,.121,.125,.14);
  for(const s of sides){
   o(a,s*.18,.1,.115,.13,.099,.15);o(c,s*.301,.37,.02,.086,.166,.1).rotation.z=s*.4;
   if(d==='cat'||d==='fox'){
    cone(c,s*.22,.972,0,.01,.152,.27).rotation.z=-s*.2;
    cone(a,s*.22,.966,.069,.001,.092,.19).rotation.z=-s*.2;
   }
   if(d==='panda'){o(k,s*.25,.94,0,.122,.127,.1);o(k,s*.14,.731,.24,.113,.12,.044);}
   if(d==='pup'||d==='lamb')o(k,s*.345,.717,.055,.112,.21,.104).rotation.z=s*.34;
   if(d==='frog')o(c,s*.155,.94,0,.143,.14,.144);
   const y=d==='frog'?.945:.738,z=d==='frog'?.145:.285;
   o(ink,s*.14,y,z,.046,.058,.03);o(milk,s*.14+.012,y+.021,z+.027,.014,.016,.009);
   o(milk,s*.065,.626,.258,.092,.064,.045);
   if(d==='cat')for(const dy of [-.026,.026])b(k,s*.215,.627+dy,.242,.126,.01,.012).rotation.z=s*dy*6;
  }
  o(k,0,.65,.301,.044,.03,.022);b(a,0,.454,.077,.52,.061,.271);
  o(gold,0,.439,.255,.05,.056,.027);
 }else if(item.kind==='sheet'){
  for(let i=0;i<3;i++)b([a,milk,c][i],0,.08+i*.16,0,1.45,.157,1.22);
  quiltPattern(item,(color,x,y,z,w,h,l)=>b(color,x*.426,.486+y,z*.416,w*.426,h,l*.416),
    (color,x,y,z,w,h,l)=>o(color,x*.426,.486+y,z*.416,w*.426,h,l*.416));
 }else if(d==='rover'||d==='plane'||d==='drone'){
  o(c,0,.245,0,.58,.184,.21);o(glass,.045,.382,0,.293,.156,.178);
  if(d==='rover'){
   for(const s of sides)for(const j of sides){
    cy(ink,s*.35,.137,j*.21,.133,.092).rotation.x=Math.PI/2;
    o(milk,s*.35,.137,j*.26,.07,.07,.018);
   }
   b(a,-.375,.39,0,.205,.031,.075);b(k,.475,.43,0,.089,.046,.53);
  }else if(d==='plane'){
   o(a,-.036,.257,0,.19,.045,.62);o(k,.452,.39,0,.105,.184,.038);
   o(gold,-.579,.26,0,.061,.058,.058);o(k,-.56,.266,0,.026,.31,.037).rotation.x=.45;
  }else{
   cy(k,0,.566,0,.028,.173);b(ink,0,.65,0,1.23,.031,.074);
   for(const s of sides){b(k,0,.05,s*.16,.79,.055,.045);b(k,0,.124,s*.16,.05,.135,.044);}
   b(a,.48,.41,0,.097,.246,.057);
  }
 }else if(d==='boat'){
  o(c,0,.127,0,.568,.13,.205);cy(wood,0,.556,0,.018,.898);
  for(const s of sides)cone(s<0?a:milk,s*.182,.548,0,0,.228,.558,3).scale.z=.16;
  b(k,.087,.973,0,.174,.077,.02);
 }else if(d==='piano'){
  b(c,0,.38,0,1.18,.666,.362);b(k,0,.24,.239,1.21,.12,.298);
  for(let i=0;i<10;i++){
   b(milk,(i-4.5)*.109,.331,.246,.101,.058,.238);
   if(i%3&&i<9)b(ink,(i-4)*.109,.382,.189,.052,.055,.136);
  }
  b(gold,0,.56,.191,.361,.064,.019);
 }else if(d==='bot'){
  b(c,0,.416,0,.51,.393,.294);b(a,0,.821,0,.674,.381,.352);b(ink,0,.821,.177,.566,.238,.033);
  for(const s of sides){o(milk,s*.151,.831,.202,.056,.068,.021);b(k,s*.151,.126,0,.194,.198,.262);o(c,s*.341,.433,0,.082,.188,.101);}
  cy(ink,0,1.091,0,.017,.171);o(gold,0,1.191,0,.055);o(gold,0,.425,.157,.092,.092,.025);
 }else if(d==='castle'){
  b(a,0,.25,0,1,.5,.56);b(k,0,.177,.286,.23,.35,.026);
  for(const s of sides){cy(c,s*.435,.38,0,.183,.76);cone(k,s*.435,.912,0,0,.231,.365);o(gold,s*.435,1.104,0,.041);}
 }else if(d==='stack'){
  cy(wood,0,.48,0,.056,.954);
  for(let i=0;i<5;i++)cy([k,c,a,milk,gold][i],.0,.097+i*.18,0,.48-i*.069,.165);
  o(c,0,1,0,.105);
 }else if(d==='radio'||d==='clock'){
  b(c,0,.54,0,d==='radio'?1.48:1.14,1.02,.61);
  const x=d==='radio'?-.22:0;
  o(d==='radio'?k:milk,x,.56,.298,.453,.453,.028);
  ring(gold,x,.56,.321,.441,.025);
  if(d==='clock'){
   for(let i=0;i<12;i++)o(k,.373*Math.sin(i*.524),.56+.373*Math.cos(i*.524),.34,.025);
   b(ink,-.065,.645,.35,.03,.224,.024).rotation.z=.69;b(ink,.105,.666,.36,.024,.292,.023).rotation.z=-.78;
  }else{
   for(let i=-3;i<=3;i++)b(a,x,.56+i*.097,.342,.79-Math.abs(i)*.076,.03,.017);
   for(const y of [.425,.748])o(gold,.44,y,.349,.114,.114,.072);
  }
 }else if(d==='shade'){
  cy(k,0,.074,0,.397,.148);cy(wood,0,.793,0,.051,1.46);
  cone(c,0,1.54,0,.28,.53,.644);cy(a,0,1.24,0,.534,.059);
  for(let i=0;i<16;i++)cy(a,.4*Math.cos(i*.393),1.55,.4*Math.sin(i*.393),.012,.683).rotation.set(-.363*Math.sin(i*.393),0,.363*Math.cos(i*.393));
 }else if(d==='globe'){
  cy(k,0,.123,0,.447,.246);cy(milk,0,.256,0,.408,.049);
  cone(c,0,.537,0,0,.304,.54);cone(a,0,.749,0,0,.22,.48);
  const dome=o(glass,0,.594,0,.491);
  dome.material=dome.material.clone();dome.userData.homeMaterial=true;
  Object.assign(dome.material,{transparent:true,opacity:.22,depthWrite:false});
  for(let i=0;i<10;i++)o(milk,.328*Math.sin(i*2),.36+i*.052,.251*Math.cos(i*2),.033);
 }else{
  cone(c,0,.242,0,.34,.248,.484);cy(a,0,.469,0,.371,.095);
  for(let i=-1;i<=1;i++){
   const y=i===0?1.33:1.076;
   if(d==='cactus')o(0x519c73,i*.209,.726,0,.155,y-.726,.152);
   else cy(0x38764d,i*.229,y/2,0,.026,y);
   o(i===0?a:0xf48479,i*.223,y,0,.104,.14,.115);
  }
 }
}
