// Tints and key-light directions are scene choices. These profiles do not move the camera.
const home={
  hall:{color:0xffe0b6,fill:0xe0ecf8,ground:0xc9a47f,key:.92,ambient:.43,exposure:.89,side:[-4.3,4.0],span:14},
  wash:{color:0xffeac9,fill:0xd4eff5,ground:0xa1bec1,key:.86,ambient:.49,exposure:.87,side:[4.0,2.5],span:10},
  reading:{color:0xffd6a6,fill:0xe6eff7,ground:0xcb9f7a,key:.92,ambient:.43,exposure:.89,side:[-4.2,3.4],span:10},
  bedroom:{color:0xffd2ad,fill:0xe0dff7,ground:0xb09aba,key:.82,ambient:.44,exposure:.87,side:[4.0,2.65],span:11},
  storage:{color:0xffdfa2,fill:0xe3e7eb,ground:0xc99871,key:.99,ambient:.40,exposure:.88,side:[-4.0,3.35],span:10}
};

const episodes={
  ball:{color:0xffdeb7,fill:0xdaeef5,ground:0xccb28f,key:1.14,ambient:.42,exposure:.80,side:[-24,18]},
  letters:{color:0xffdfa3,fill:0xe0f0ed,ground:0xbabe87,key:1.11,ambient:.42,exposure:.80,side:[-25,17]},
  phonics:{color:0xffdda5,fill:0xd9e9ef,ground:0xb5b687,key:1.07,ambient:.41,exposure:.80,side:[21,16]},
  body:{color:0xffd7ae,fill:0xe4e5f6,ground:0xcda7a1,key:1.16,ambient:.39,exposure:.81,side:[-23,18]},
  cat:{color:0xffd7ad,fill:0xdeeaf1,ground:0xc79e84,key:1.04,ambient:.43,exposure:.89,side:[-8,8],span:17},
  wants:{color:0xffdfa9,fill:0xe2eef5,ground:0xcda37e,key:1.06,ambient:.45,exposure:.90,side:[7,8],span:17},
  comparison:{color:0xffd1a0,fill:0xe7e2f8,ground:0xb78ca5,key:1.10,ambient:.39,exposure:.88,side:[-8,9],span:17},
  'mac-c9e229cf29d0c0d0':{color:0xffdcaa,fill:0xe5efef,ground:0xcbb18b,key:1.12,ambient:.41,exposure:.80,side:[23,16]},
  'mac-02e90911c657d5ac':{color:0xffe5b8,fill:0xd9edf2,ground:0xc4a990,key:1.0,ambient:.46,exposure:.88,side:[-8,8],span:16},
  'mac-e5ffd6e65424dd64':{color:0xffdfb9,fill:0xdce9fa,ground:0xb6ac9d,key:1.08,ambient:.42,exposure:.88,side:[8,7],span:19},
  'mac-4b9930fabacb03a0':{color:0xffdbaf,fill:0xe4ecf3,ground:0xceaf98,key:1.11,ambient:.43,exposure:.80,side:[-23,17]},
  'mac-a0bba63812466406':{color:0xffe0b4,fill:0xd9ebfa,ground:0xbbc7b2,key:1.06,ambient:.44,exposure:.80,side:[23,20]},
  'mac-ad1d65c2e45a5329':{color:0xffdca3,fill:0xe3f0f3,ground:0xc4b986,key:1.14,ambient:.43,exposure:.80,side:[-26,18]}
};
const fallback={color:0xffe1b7,fill:0xe3eef6,ground:0xc6b49b,key:1.07,ambient:.43,exposure:.81,side:[-22,18],span:17};

export function lightingProfile(mode,context){
  if(mode==='house'&&context?.homeArea)return {inside:true,...(home[context.homeArea]??home.hall)};
  if(!context?.chapter)return null;
  const profile=episodes[context.chapter]??fallback;
  return {...profile,inside:context.inside};
}
