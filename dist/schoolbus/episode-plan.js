// Authored connected floor plans, not four identical stage pads.
import {WEATHER,WEATHER_HOSTS} from '../weather.js?v=145';

import {KITE_KING, KITE_HOSTS} from '../kite-and-king.js?v=148';

export const EPISODE_PLANS={
 [KITE_KING.id]:{size:[46,48],centre:-10,stations:[[-10,-5],[-10,-20],[10,-20],[10,-5]],
  approaches:[[-10,-1.2],[-10,-16.9],[10,-17.3],[10,-1.8]],hosts:KITE_HOSTS.map(host=>host.name)},
 [WEATHER.id]:{size:[48,43],centre:-11,stations:[[-12.2,-3.4],[-12.2,-16],[10.6,-24.2],[12.2,-4.8]],
  approaches:[[-12.2,.65],[-12.2,-11.85],[10.6,-19.85],[12.2,-.8]],hosts:WEATHER_HOSTS.map(host=>host.name)},
 'mac-e5ffd6e65424dd64':{inside:true,size:[62,58],centre:-16,stations:[[-14,-8],[14,-8],[-14,-32],[14,-32]],rooms:['Mystery gallery A','Mystery gallery B','Mystery gallery C','Mystery gallery D'],hosts:['Museum guide','Exhibit guide','Exhibit guide','Exhibit guide'],jobs:['read','read','read','read']},
 cat:{inside:true,size:[44,42],centre:-11,stations:[[-9,0],[-10,-23],[10,-21],[11,0]],rooms:['Living room','Bedroom','Kitchen','Bathroom'],hosts:['Home helper','Bedtime reader','Family cook','Laundry helper'],jobs:['read','read','deliver','sweep']},
 wants:{inside:true,size:[46,44],centre:-12,stations:[[-11,-20],[10,-18],[-10,0],[10,0]],rooms:['Kitchen','Dining room','Living room','Nursery'],hosts:['Kitchen helper','Picnic helper','Family cook','Baby’s helper'],jobs:['deliver','deliver','read','read']},
 ball:{inside:false,size:[46,44],centre:-12,stations:[[-10,0],[-10,-23],[10,-21],[11,0]],rooms:['Building corner','Reading nook','Art table','Toy cupboard'],hosts:['Builder','Story reader','Art helper','Toy keeper'],jobs:['deliver','read','paint','read']},
 letters:{size:[48,48],centre:-14,stations:[[-12,-7],[-8,-29],[11,-29],[12,-7]],rooms:['Apple orchard','Ant trail','Butterfly border','Flower walk'],hosts:['Orchard keeper','Nature explorer','Butterfly helper','Garden guide'],jobs:['water','read','water','sweep']},
 phonics:{size:[48,48],centre:-14,stations:[[-12,-6],[-11,-29],[11,-28],[12,-6]],rooms:['Woodland trail','Animal lookout','Pond walk','Ranger shelter'],hosts:['Woodland ranger','Animal keeper','Pond ranger','Sound explorer'],jobs:['read','deliver','read','read']},
 body:{size:[46,44],centre:-12,stations:[[-8,-14],[8,-14],[-8,-14],[8,-14]],rooms:['Warm-up studio','Rhythm stage','Movement studio','Dance garden'],hosts:['Warm-up coach','Drummer','Dance teacher','Band leader'],jobs:['dance','dance','dance','dance']},
 comparison:{inside:true,size:[48,46],centre:-13,stations:[[0,-15],[0,-15],[0,-15],[0,-15]],approaches:[[-7,-16],[-2,-16],[3,-16],[8,-16]],hostPoints:[[-13,-18],[-12,-25],[12,-25],[14,-18]],rooms:['Parade entrance','Backstage workshop','Main stage','Curtain call'],hosts:['Parade marshal','Toy maker','Stage manager','Performer'],jobs:['deliver','read','deliver','dance']},
 'mac-c9e229cf29d0c0d0':{size:[52,52],centre:-16,stations:[[-13,-6],[-13,-31],[12,-31],[13,-6]],rooms:['Family garden','Shady path','Grandma’s house','Home garden'],hosts:['Garden helper','Path keeper','Grandma’s neighbour','Family friend'],jobs:['water','read','deliver','water']},
 'mac-02e90911c657d5ac':{inside:false,size:[46,44],centre:-12,stations:[[0,0],[0,0],[0,0],[0,0]],rooms:['Reading corner','Bag cubbies','Drawing tables','Class exhibition'],hosts:['Class librarian','Classroom helper','Art teacher','Exhibition helper'],jobs:['read','deliver','paint','paint']},
 'mac-4b9930fabacb03a0':{inside:false,size:[48,46],centre:-13,stations:[[0,-3],[-13,-18],[12,-21],[0,-29]],rooms:['Gallery reception','Photo studio','Frame workshop','Family exhibition'],hosts:['Gallery host','Photographer','Frame maker','Curator'],jobs:['read','read','paint','read']}
};
export const EPISODE_SCALE=.82;
export const episodePlan=(id,raw=false)=>{const p=EPISODE_PLANS[id];return !p||raw?p:{...p,size:p.size.map(n=>n*EPISODE_SCALE),centre:p.centre*EPISODE_SCALE,stations:p.stations.map(v=>v.map(n=>n*EPISODE_SCALE)),approaches:p.approaches?.map(v=>v.map(n=>n*EPISODE_SCALE))};};
