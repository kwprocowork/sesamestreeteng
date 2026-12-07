// One charge per prompted step. Narration, hidden tabs, menus and animations never spend the allowance.
export const HOME_SECONDS=120,ACTION_SECONDS=10,ORAL_ANIMATION_SECONDS=3.8;
export const STORY_STYLE={ball:{venue:'amusement',animationShare:.55,kind:'ball'},letters:{venue:'traffic',animationShare:.40,kind:'garden'},phonics:{venue:'traffic',animationShare:.45,kind:'sound'},body:{venue:'ballet',animationShare:.70,kind:'dance'},wants:{venue:'pool',animationShare:.50,kind:'food'},cat:{venue:'amusement',animationShare:.60,kind:'cat'},comparison:{venue:'ballet',animationShare:.70,kind:'theatre'},'mac-c9e229cf29d0c0d0':{venue:'amusement',animationShare:.55,kind:'carrot'},'mac-02e90911c657d5ac':{venue:'ballet',animationShare:.40,kind:'stationery'},'mac-e5ffd6e65424dd64':{venue:'traffic',animationShare:.65,kind:'travel'},'mac-4b9930fabacb03a0':{venue:'pool',animationShare:.30,kind:'family'}};
export const ADVENTURE_LINES={bike:'Hop on your bicycle to start our journey. Follow the yellow arrows on the ground to our story.',route:'The yellow arrows show the way. You can stop and help two neighbours along the route.',oral:'Your turn! Say the sentence on the screen. Then tap Next to see what happens.',action:'Follow the yellow hint. Walk onto the yellow spot to start. Use the hand to pick up an item. Tap Walk together if you want a little ride to the task.',late:'Ten seconds have passed. One sticker is used for this step. You can still finish it.',rule:'You have ten seconds for each turn. If you need longer, one sticker is used. You can still finish your turn.',reward:'Wonderful! Watch what happens next.',cap:'Twist the bottle cap. Tap Help now, and watch your friend turn it.',zip:'Slide the bag zipper. Tap Help now, and watch your friend open it.'};
export class StepClock{
 constructor(){this.clear();}
 clear(){this.key='';this.elapsed=0;this.charged=false;}
 tick(dt,{key='',paused=false}={}){if(key!==this.key){this.key=key;this.elapsed=0;this.charged=false;}if(!key||paused||this.charged||!Number.isFinite(dt)||dt<=0)return false;this.elapsed=Math.min(ACTION_SECONDS,this.elapsed+Math.min(dt,.1));if(this.elapsed+1e-7<ACTION_SECONDS)return false;this.charged=true;return true;}
 get remaining(){return Math.max(0,Math.ceil(ACTION_SECONDS-this.elapsed));}
}
export const TASK_GUIDANCE={ball:'Tap the highlighted hiding place to look for the ball.',letters:'Listen to the letter. Choose its surprise, then try your sentence.',phonics:'Listen to the sound. Tap its matching object, then try your sentence.',body:'Tap the body part on your friend. Then say your sentence and enjoy the dance.',wants:'Open the fridge or look on the table. Tap a food picture. Then ask Baby if he wants it.',cat:'Tap the hiding place to look for Cat. Then try your sentence.',comparison:'Tap a toy to start its show. Watch how it moves, then try your sentence.',transportation:'Tap the vehicle to start its little journey. Then try your sentence.','mac-c9e229cf29d0c0d0':'Tap the yellow hint to help Little Rabbit. Watch what happens, then try your sentence.','mac-02e90911c657d5ac':'Tap the art or sticker task to help our class. Then try your sentence.',other:'Tap the yellow hint to help our story friend. Watch what happens, then try your sentence.'};

export const STORY_SECONDS=180;
export class StoryClock{
 constructor(){this.stop();}
 start(){this.running=true;this.remaining=STORY_SECONDS;}
 stop(){this.running=false;this.remaining=0;}
 tick(dt,paused){
  if(!this.running||paused||!Number.isFinite(dt)||dt<=0)return false;
  this.remaining=Math.max(0,this.remaining-Math.min(dt,1));
  if(this.remaining>0)return false;
  this.running=false;
  return true;
 }
}
