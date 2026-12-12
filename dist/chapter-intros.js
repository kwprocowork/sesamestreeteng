import * as THREE from './assets/three.module.js';
import {homeModel} from './home-models.js?v=123';
import {StoryOpeningScene} from './story-opening-scene.js?v=127';
import {WEATHER} from './weather.js?v=145';
import {KITE_KING} from './kite-and-king.js?v=148';
export const CHAPTER_INTROS={
 [KITE_KING.id]:{title:KITE_KING.title,lines:[KITE_KING.intro],toy:'toy-blocks',kind:'kite-meadow'},
 [WEATHER.id]:{title:WEATHER.title,lines:[WEATHER.intro],toy:'toy-duck',kind:'weather'},
 ball:{title:'Discovery Playroom',lines:['A bouncy ball has rolled away!','Search the room together and tell your friend where it is.'],toy:'toy-blocks',kind:'ball'},
 letters:{title:'Letter Garden',lines:['Little letter surprises are waiting in the garden.','Find their letters, carry each surprise, and help our garden grow!'],toy:'toy-blocks',kind:'garden'},
 phonics:{title:'Sound Safari Park',lines:['Our park friends are playing with sounds!','Listen for a starting sound, then explore and find its word.'],toy:'toy-duck',kind:'sound'},
 body:{title:'Boogie Bandstand',lines:['The band is ready, but our dance needs your help!','Find the body parts, use your voice, and make a happy beat.'],toy:'toy-drum',kind:'dance'},
 wants:{title:'Little Playhouse',lines:['Baby is wondering what to eat.','Choose three food pictures to try, then help Baby with milk.'],toy:'toy-duck',kind:'food'},
 cat:{title:'Cat’s Hideaway',lines:['Cat has a very sneaky hiding place!','Look under, on and behind things. Can you find our playful friend?'],toy:'toy-duck',kind:'cat'},
 comparison:{title:'Abby’s Toy Theatre',lines:['The toy actors are waiting behind the curtain!','Start their show, discover how they move, and choose your favourite.'],toy:'toy-train',kind:'theatre'},
 'mac-c9e229cf29d0c0d0':{title:'Rabbit’s Farm',lines:['Little Rabbit has a very big gift for Grandma!','Grow it, carry it safely, and meet one surprise animal on the way.'],toy:'toy-bus',kind:'carrot'},
 'mac-02e90911c657d5ac':{title:'Stationery Club',lines:['Pip’s class is getting ready for show-and-tell.','Make a picture and play Clover’s sticker game.'],toy:'toy-bus',kind:'stationery'},
 'mac-4b9930fabacb03a0':{title:'What’s your name?',lines:['Milo and Pippa are waiting in the family gallery.','Say hello, take a smiling photo, and make a pretty frame.'],toy:'toy-blocks',kind:'family'},
 'mac-e5ffd6e65424dd64':{title:'Transportation Museum',lines:['Welcome to our transportation museum.','Explore freely to learn more about transportation.'],toy:'toy-rocket',kind:'travel'}
};
export class ChapterIntro{
  constructor(scene,kit){
    this.kit=kit;
    this.root=new THREE.Group();
    this.root.visible=false;
    scene.add(this.root);
    this.active=false;
  }
  start(key,fallback,visual=null){
    this.stop();
    this.spec=CHAPTER_INTROS[key]||fallback;
    this.active=true;
    this.elapsed=0;
    this.duration=4.8;
    this.line=0;
    if(key==='ball'){
      this.root.visible=true;
      this.root.position.set(0,0,1.5);
      this.ballGlow=new THREE.PointLight(0xffdda3,18,13,2);
      this.ballGlow.position.set(-3,4.2,2);
      this.root.add(this.ballGlow);
      this.ballMotes=Array.from({length:11},(_,i)=>this.kit.orb(i%3?0xffe6a7:0xc7ede1,
        0,.7,0,.036,.042,.036,this.root));
    }else if(!['weather','kite-meadow'].includes(this.spec.kind)){
      this.shot=new StoryOpeningScene(this.spec.kind,{
        actors:this.kit.cameos?.(this.spec.kind)||[],
        visual,
        homeProp:['travel','theatre','dance'].includes(this.spec.kind)?
          homeModel(this.spec.kind==='travel'?'toy-train':this.spec.toy,this.kit):null
      });
    }
    return this.spec;
  }
  tick(dt,{paused=false,reduced=false}={}){
    if(!this.active||paused)return false;
    this.elapsed=Math.min(this.duration,this.elapsed+dt);
    this.line=this.elapsed<this.duration/2?0:Math.min(1,this.spec.lines.length-1);
    if(this.ballMotes){
      this.ballGlow.intensity=13+(reduced?0:5*Math.sin(this.elapsed*.65));
      this.ballMotes.forEach((o,i)=>{
        o.visible=!reduced;
        const t=this.elapsed*.56+i*2.4;
        o.position.set(Math.sin(t)*3.7,.46+i*.21+Math.sin(t*2)*.21,Math.cos(t)*1.75-.23);
      });
    }
    return this.elapsed>=this.duration;
  }
  render(renderer,aspect,reduced,orbit){
    if(!this.active||!this.shot||(!reduced&&this.elapsed<.85))return false;
    this.shot.render(renderer,aspect,this.elapsed,reduced,orbit);
    return true;
  }
  stop(){
    this.active=false;
    this.root.visible=false;
    this.root.clear();
    this.ballMotes=null;
    this.ballGlow=null;
    this.shot?.dispose();
    this.shot=null;
  }
}
