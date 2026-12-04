const DIRECTIONS={arrowup:'up',arrowdown:'down',arrowleft:'left',arrowright:'right',a:'left',s:'down',d:'right'};
const names=new Set(Object.values(DIRECTIONS));
const TAP_DURATION=250;
const DOUBLE_TAP_GAP=320;

export class MovementActions{
  constructor(){this.clear();}
  clear(){
    this.lastTap=new Map();
    this.pressed=new Map();
    this.waveAge=null;
    this.jumpAge=null;
  }
  press(key,now,source=key){
    const direction=DIRECTIONS[key]||key;
    if(!names.has(direction)||this.pressed.has(direction))return;
    const gap=now-(this.lastTap.get(direction)??-Infinity);
    this.lastTap.delete(direction);
    this.pressed.set(direction,{source,started:now,run:gap>=0&&gap<=DOUBLE_TAP_GAP});
  }
  release(key,now,source=key,{cancel=false}={}){
    const direction=DIRECTIONS[key]||key;
    const press=this.pressed.get(direction);
    if(!press||press.source!==source)return;
    this.pressed.delete(direction);
    if(!cancel&&!press.run&&now>=press.started&&now-press.started<=TAP_DURATION){
      this.lastTap.set(direction,now);
    }
  }
  get multiplier(){return [...this.pressed.values()].some(press=>press.run)?1.69:1;}
  wave(){if(this.waveAge===null)this.waveAge=0;}
  jump(){if(this.jumpAge===null)this.jumpAge=0;}
  tick(dt,reduced){
    let jump=0,wave=0,waveWeight=0;
    if(this.jumpAge!==null){
      this.jumpAge+=dt;
      const progress=Math.min(1,this.jumpAge/.68);
      jump=4*(reduced?.35:.82)*progress*(1-progress);
      if(progress===1)this.jumpAge=null;
    }
    if(this.waveAge!==null){
      this.waveAge+=dt;
      const time=this.waveAge;
      waveWeight=Math.min(1,time/.20,Math.max(0,(1.44-time)/.30));
      wave=reduced?0:Math.sin((time-.20)*17.4)*.49;
      if(time>=1.44)this.waveAge=null;
    }
    return {jump,wave,waveWeight};
  }
}
