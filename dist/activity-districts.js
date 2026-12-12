// Invented supporting neighbourhoods; source-story learning props/events remain authoritative.
import {WEATHER} from './weather.js?v=145';
import {KITE_KING} from './kite-and-king.js?v=148';
export const DISTRICTS={
 [KITE_KING.id]:{title:KITE_KING.title,setting:'garden',tint:0xe3efcc,accent:0xe8b872,roles:['read','read','read','read']},
 [WEATHER.id]:{title:WEATHER.title,setting:'weather',tint:0xe9efd9,accent:0x85bfc5,roles:['read','read','read','read']},
 ball:{title:'Discovery Playroom',setting:'play',tint:0xe9e6cc,accent:0x85bfc5,school:true,ride:true,roles:['read','deliver','water','sweep']},
 letters:{title:'Letter Garden',setting:'garden',tint:0xe0edcf,accent:0x95bf8a,school:true,roles:['water','read','paint','deliver']},
 phonics:{title:'Sound Safari Park',setting:'nature',tint:0xddebd5,accent:0x78bfb4,pond:true,roles:['water','read','sweep','deliver']},
 body:{title:'Boogie Bandstand',setting:'school',tint:0xe7e3f1,accent:0xb5a2d7,school:true,roles:['dance','read','paint','deliver']},
 wants:{title:'Little Playhouse',setting:'picnic',tint:0xf0e7d4,accent:0xedb693,school:true,roles:['deliver','water','read','sweep']},
 cat:{title:'Cat’s Hideaway',setting:'hideaway',tint:0xe8e7dc,accent:0xc6a4cf,cottages:true,roles:['water','read','deliver','sweep']},
 comparison:{title:'Abby’s Toy Theatre',setting:'theatre',tint:0xeee0e9,accent:0xd1a4ba,school:true,roles:['dance','paint','read','deliver']},
 'mac-c9e229cf29d0c0d0':{title:'Rabbit’s Farm',setting:'farm',tint:0xe6edcb,accent:0xd4af72,cottages:true,roles:['water','deliver','sweep','read']},
 'mac-02e90911c657d5ac':{title:'Stationery Studio',setting:'art',tint:0xe7ebd9,accent:0x9bbfc7,school:true,roles:['paint','read','deliver','water']},
 'mac-e5ffd6e65424dd64':{title:'Transportation Museum',setting:'travel',tint:0xe3e8dc,accent:0x8ab9d6,traffic:true,roles:['deliver','sweep','read','water']},
 'mac-4b9930fabacb03a0':{title:"What’s your name?",setting:'family',tint:0xe9e6d9,accent:0xd3b2be,school:true,roles:['read','paint','deliver','water']}
};
export const DEFAULT_DISTRICT={title:'Story Garden',setting:'garden',tint:0xe4edda,accent:0x96c6b4,school:true,roles:['water','read','deliver','paint']};
