import {departments,departmentFor,productGroups,showroom} from './department-store.js?v=160';
import {diningApproaches} from './home-dining.js?v=159';
import {COMMUNITY_ACTIONS,CommunityPlay,communityPath,nearCommunity} from './community-play.js?v=154';
import {BOOK_TITLE} from './sofa-picture-book.js?v=153';
import {finishLearningObjects} from './schoolbus/play-object-details.js?v=158';
import {CHARACTERS,createCharacterModel} from './character-models.js?v=160';
import {MovementActions} from './movement-actions.js?v=129';
import {STARTER_FURNITURE,starterBox,starterFurnitureState,restoreStarterFurniture} from './storage-furniture.js?v=129';
import {LivePractice,isCompleteSpokenSentence,voiceMatches} from './live-practice.js?v=135';
import {rooms as homeRooms,roomClamp} from './home-rooms.js?v=152';
import {SCHOOL_FILM_DURATION,SCHOOL_FILM_SHOTS,schoolFilmShot,SCHOOL_FILM_SOURCE} from './school-film.js?v=109';
import {VideoGallery} from './video-gallery.js?v=109';
let videoGallery=null,videoGallerySession=null;
import {smoothActivityCamera} from './schoolbus/smooth-camera.js?v=104';
import {SafariWorld} from './safari-world.js?v=158';
import {SafariBoard,SAFARI_WORDS,SAFARI_LINES,SAFARI_MODELS} from './safari-match.js?v=122';
let safariSession=null,safariReport=null;
import {poseFriendlyDance,resetStagePose,stageBeat} from './schoolbus/stage-motion.js?v=104';
import {faceGardenCards} from './schoolbus/garden-scatter.js?v=104';
import {bindSceneGestures} from './scene-gestures.js?v=104';
import {allowedStories,normalizeStoryPlan,resolveStoryJourney} from './story-settings.js?v=147';
import {MAGIC_LINES} from './schoolbus/learning-revision.js?v=104';
import {CIRCLE_ID,SCHOOL_ITEMS,circleAnimate,circleReset} from './schoolbus/stationery-circle.js?v=104';
import {MUSEUM_ID,MUSEUM_WELCOME,MuseumSounds} from './schoolbus/transport-museum.js?v=104';
import {constrainActivityGoal} from './schoolbus/activity-bounds.js?v=104';
import {VISIT_LINES,taskDirection} from './schoolbus/activity-visit.js?v=104';
import {tidyHomeToys} from './toy-play.js?v=160';
import {createDestinationMarker} from './schoolbus/destination-marker.js?v=104';
import {ForegroundGuard} from './schoolbus/foreground-guard.js?v=104';
import {HappyFeedback} from './schoolbus/happy-feedback.js?v=104';
import {STAGE_LINES,STAGE_SECONDS} from './schoolbus/lesson-stages.js?v=104';
import {createFamilyCharacter} from './playhouse-design.js?v=104';
import {PLACE_LINES} from './schoolbus/themed-places.js?v=104';
import {connectCampus} from './schoolbus/campus-scenery.js?v=104';
import {CampusExplorer,CAMPUS_SUPPORTED,CAMPUS_LINES,campusPath} from './schoolbus/campus-explorer.js?v=152';
import {createNativeNeighbour,animateActivityActor} from './native-neighbours.js?v=104';
import {HomeFamily,FAMILY_CHATS,FAMILY_LINES} from './home-family.js?v=159';
import {ArrivalTrigger} from './arrival-trigger.js?v=104';
import {foodPictureButtons,FOOD_PICTURE_LINES} from './food-picture-menu.js?v=104';
import {oralGuidance} from './oral-guidance.js?v=132';
import {foodChoices} from './playhouse-choice.js?v=104';
import {NeighbourMiniWorld,MINI_TASKS,MINI_LINES,chooseMiniTask} from './neighbour-mini.js?v=115';
import {HOME_FOODS,MEAL_LINES} from './home-meals.js?v=104';
import {JOBS,SOCIAL_LINES,GREETINGS,neighbourAppearance,pickNeighbourChat} from './neighbour-life.js?v=104';
import {StoryFestival} from './schoolbus/story-festival.js?v=158';
import {HOME_SECONDS,StepClock,ACTION_SECONDS,StoryClock,ADVENTURE_LINES,TASK_GUIDANCE} from './story-pace.js?v=132';
import {schoolBox,SCHOOL_RENDER} from './schoolbus/core.js?v=104';
import {SchoolGraphics} from './schoolbus/graphics.js?v=162';
import {SchoolWorld,SCHOOL_HOME_START,SCHOOL_VENUES} from './schoolbus/world.js?v=159';
import {DailyLife,LIFE_LINES,easySubset,randomPick,HEALTHY,lifeDay} from './daily-life.js?v=146';
import {TaskCamera} from './task-camera.js?v=148';
import {StoryNarrator} from './narrator.js?v=104';
import {AutoCamera,STORY_DISTANCE,DETAIL_DISTANCE} from './camera-rig.js?v=104';
import {atlasSVG,atlasProject} from './town-atlas.js?v=156';
import {ChapterIntro,CHAPTER_INTROS} from './chapter-intros.js?v=148';
import {ToyPlayWorld,ITEM_LINES,itemFootprint,canPlaceMatItem,pickUpMatItem,MAT_SLOTS,normalizeToyPlay,takeShelfToy,placeMatToy,putAwayToy} from './toy-play.js?v=160';
import {DiscoveryRoom,EXTRA_PLACES} from './discovery-room.js?v=104';
import {AdventureWorkshop,WORKSHOPS} from './adventure-workshop.js?v=104';
import {SceneGraphics} from './graphics.js?v=104';
import {HOME_GOODS, HOUSE_SLOTS, HOME_ITEM, canPlaceOnFloor, placeHouseItem, chooseBedItem} from './home-goods.js?v=160';
import {HOUSE_STATIONS, HOUSE_CAMERA_ZOOM, SHOWCASE, showcaseCameraGoal, entranceCameraGoal, canPlaceRoomFurniture, clampHouseCamera, houseRoute, shelfPageCount, shelfPageWords} from './town-house.js?v=162';
import {StoryWheel,WHEEL_LINES} from './story-wheel.js?v=162';
import {findWorldRoute} from './town-navigation.js?v=104';
import {HomeRoutineEffects} from './home-routine-effects.js?v=141';
import {FamilyPark,PARK_LINES,PARK_PLAY_SECONDS,chooseParkDay,parkTimeLeft} from './family-park.js?v=144';
import {TownWorld, HOME, ROOM, TOWN_SPINE, TOWN_LOOP, TOWN_NAME, PLAY_LIMIT, TRAVEL_TIME, playBudget, townDestinations, townBounds, routeTo, routePoint} from './town.js?v=162';
import {loadFamilyStories,pairMac,syncFamilyStories,readFamilyStory} from './family-stories.js?v=104';
import {KITE_KING,KITE_TELL} from './kite-and-king.js?v=148';
import {WEATHER,WEATHER_TELL} from './weather.js?v=145';
import {STATIONERY,StationeryWorld} from './stationery.js?v=104';
import {TRANSPORTATION,TransportationWorld} from './transportation.js';
import {FAMILY_GALLERY,FAMILY_GALLERY_INTRO,VENUE_BOUNDS,createFamilyGalleryRound,FamilyGalleryWorld} from './family-gallery.js?v=104';
import {createHouseLabel} from './playhouse-design.js?v=104';
import {RABBIT_STORY,DELIVERY_STEPS,createRabbitRoute,RabbitDeliveryWorld} from './rabbit-delivery.js?v=104';
import {PARADES,ParadeHome,visitParades} from './comparison.js?v=104';
import {CatStoryWorld,CAT_TURNS} from './cat-story.js?v=104';
import {SOUND_MODELS} from './sound-models.js?v=104';
import {LivingEnvironment} from './environment.js?v=104';
import {PHONICS,PHONICS_LETTERS,PHONICS_WORDS,PHONICS_TAGS,validPhonicsPool,choosePhonicsPair,phonicsWords,createPhonicsTasks,phonicsMatches,phonicsSpeakingTarget} from './phonics.js?v=104';
import {PhonicsWorld} from './phonics-world.js?v=107';
import {chooseGuideName,replaceGuideText} from './character-design.js?v=104';
import {BODY_GROUPS,BODY_WORDS,BODY_START,validBodyWords,NOTE_CATEGORIES,noteMatches,reviewTags} from './body.js?v=104';
import {BodyMissionWorld,FACE_PARTS,createBodyMissions,missionLabel,missionSentence,missionQuestion,matchesBodyPart} from './body-world.js?v=107';
import {SchoolTHREE as THREE} from './schoolbus/core.js?v=104';
import {ART,artPath,loadArt} from './character-art.js?v=104';
import {LESSONS,ALPHABET_STEPS,letterMatches,shuffled,grantExperience,mysteryCandidates,claimMystery} from './learning.js?v=104';
import {VOCABULARY,wordPicture,reviewChoices,rememberWord,saveWordSet} from './vocabulary.js?v=104';
import {GardenMusic} from './music.js?v=143';
import {SHOP_ITEMS,isWearable,normalizeShop,awardStickers,buyItem,equipItem,stickerSVG,itemSVG,attachAccessory,clearAccessory,updateAccessoryPose} from './shop.js?v=160';
import {GardenOpening,OPENING_REVEAL_SECONDS} from './garden-opening.js?v=127';
import {createVocabularyRound} from './learning.js?v=104';
import {WANT_ITEMS,wantQuestion,wantOptions,wantAnswer,createWantRound,WantWorld} from './wants.js?v=104';
const $=id=>document.getElementById(id);
const narrator=new StoryNarrator({onUnavailable:()=>toast('Voice unavailable on this device. Read the caption or tap Repeat to retry.')});
window.addEventListener('pointerdown',()=>narrator.unlock(),{once:true});
const DEFAULT={xp:0,level:1,unlocked:['Elmo','Cookie Monster','Rosita','Tamir','Grover'],journal:[],plays:{},lastPlace:'chair',pendingRewards:0,rewardChoices:null,musicEnabled:true,vocabulary:{},vocabularySets:[],pendingWordSaves:[],stickers:0,ownedItems:['bow','wand','hat'],equippedItem:null,wordSaveBatch:[]};
let data;try{data={...DEFAULT,...JSON.parse(localStorage.getItem('littleStreet.v1')||'{}')};if(!Array.isArray(data.unlocked)||!Array.isArray(data.journal)||typeof data.xp!=='number'||!data.plays||typeof data.plays!=='object')throw Error();}catch{data=structuredClone(DEFAULT)}
if(!data.vocabulary||typeof data.vocabulary!=='object'||Array.isArray(data.vocabulary))data.vocabulary={};if(!Array.isArray(data.vocabularySets))data.vocabularySets=[];if(!Array.isArray(data.pendingWordSaves))data.pendingWordSaves=[];
if(!Array.isArray(data.wordSaveBatch))data.wordSaveBatch=[];
data.unlocked=[...new Set([...data.unlocked,'Elmo','Cookie Monster','Rosita','Tamir','Grover'])];
data.ownedItems=[...new Set([...(data.ownedItems||[]),'bow','wand','hat'])];
normalizeShop(data);normalizeToyPlay(data);
let shopReturn='',shopView='shop',shopCategory='all';
let houseItemSelection='';
let chapterIntro=null,introContinue=null,introSaved=null,introToken=-1,toyPlayWorld=null,rabbitRoute=[],rabbitStop=0;
let storageOK=true;function save(){try{localStorage.setItem('littleStreet.v1',JSON.stringify(data));}catch{storageOK=false;toast('Progress could not be saved on this browser.')}}
let guideName='Rosita';
let selected=null,phase='landing',step=0,order=[],place='chair',helpCount=0,sound=true,modalKind='',rating=40,sessionToken=0,completed=false,newXP=0;
let cameraDrag=null;
let graphics;
function updateWorldLighting(mode,actor){
  const homeArea=townView==='house'&&mode==='house'?townWorld?.homeArea:null;
  if(homeArea)return graphics?.update(mode,actor,{
    homeArea,homeBounds:homeRooms[homeArea]?.bounds??[-13.9,13.9,-7.6,10.12]
  });
  const venue=!townView&&storyFestival?.root.visible?storyFestival.venue:null;
  return graphics?.update(mode,actor,venue?{chapter:storyFestival.id,inside:venue.data.inside}:null);
}
const cameraOrbit={yaw:0,pitch:0,zoom:1};
const autoCamera=new AutoCamera();
const taskCamera=new TaskCamera();
let introElapsed=0,wideView=false,speechSerial=0,speechFinish=null;
let bodyWords=validBodyWords(data.bodyWords||BODY_START),bodyOrder=[],bodyIndex=0,bodyResults={},bodyWorld=null,bodyCloseView=false,bodyReturning=false;
let phonicsPool=validPhonicsPool(data.phonicsPool||PHONICS_LETTERS),phonicsPair=[],phonicsTasks=[],phonicsIndex=0,phonicsWorld=null,phonicsResults={},phonicsAudio=null,phonicsIntroTime=0,phonicsFocusEntity=null,phonicsFound=[],phonicsCardViewing=false;
let lesson='ball',alphaIndex=0,letterCorrect=false,xpUndo=null;
let alphaSteps=ALPHABET_STEPS.map(item=>({...item,z:-1.35}));
let wantWorld=null,wantRound=[],wantIndex=0,wantStage='opening',wantChoice='milk';
let wantMode='choose',wantPicked='',wantUsed=new Set(),workshop=null,workshopToken=-1,workshopDone=-1,workshopSpeaking='';
let discoveryRoom=null,alphaCarried=null,alphaDelivering=false;
let garden,roomNodes=[],gardenItems=[],butterflyWings=[];
const INTRO_SECONDS=10;
const OPENING_PROMPT='Little child, seems that you could not find your ball. What should you ask?';
const livePractice=new LivePractice();
const music=new GardenMusic(()=>speechActive||speakingPhase()||!!livePractice.attempt||!!livePractice.playing);music.enabled=data.musicEnabled!==false;
let helperCast,guideSpot,ambientHelpers=[],reviewIndex=0,reviewOrder=[],bankSelection=new Set();
let speechActive=false,audioUnlocked=false,parentApprovalReady=false,lastApprovalAt=-Infinity;
const places={...EXTRA_PLACES,box:{name:'box',prep:'in',target:new THREE.Vector3(-4,0,1.1),ball:new THREE.Vector3(-4,.7,-1)},table:{name:'table',prep:'on',target:new THREE.Vector3(0,0,1.25),ball:new THREE.Vector3(0,2.05,-1.2)},chair:{name:'chair',prep:'under',target:new THREE.Vector3(4,0,1.05),ball:new THREE.Vector3(4,.36,-1.2)}};
const targetSentence=()=>`The ball is ${places[place].prep} the ${place}.`;
function need(level=data.level){return 180}
function lessonSummary(){if(lesson==='phonics'&&(safariSession||safariReport))return 'Safari A/B picture matching · '+SAFARI_WORDS.join(', ')+' · '+((safariSession||safariReport).word?SAFARI_MODELS[(safariSession||safariReport).word]:'');if(campus?.enabled&&lesson==='comparison'&&campus.completed.size===2)return campus.stations.map(s=>s.sentence).join(' ');if(campus?.isCircle)return campus.stations.filter(s=>campus.completed.has(s.index)).map(s=>s.sentence).join(' ');if(typeof campus!=='undefined'&&campus?.enabled&&campus.completed.size>=4)return [...campus.completed].map(i=>campus.stations[i].sentence).join(' ');if(lesson.startsWith('mac-'))return familyStory.title+' · '+familyStory.beats.map(b=>b.sentence).join(' ');if(lesson==='comparison')return 'Abby’s Toy Parade · '+paradeRounds.map(k=>PARADES[k].animals.map((n,i)=>'The '+n+' is '+PARADES[k].words[i]+'.').join(' ')).join(' ');if(lesson==='cat')return 'Can you see the cat? · '+CAT_TURNS.map(t=>t.sentence).join(' ');if(lesson==='phonics')return 'Sound Safari Phonics · '+phonicsPair.map(l=>l+' '+l.toLowerCase()+' /'+PHONICS[l].sound+'/').join(' · ')+' · '+phonicsWords(phonicsPair).join(', ');if(lesson==='body')return 'Body Boogie park missions · '+bodyWords.join(', ')+' · '+bodyOrder.map(missionSentence).join(' ');if(lesson==='wants')return 'What do you want? · Do you want cookies / bread / rice / ice cream / juice / milk? · I want '+wantChoice+'. · The baby wants milk.';return lesson==='letters'?'Vocabulary: apple, ant, ball, butterfly · A / a and B / b':targetSentence()}
function speakingPhase(){return phase==='campus-say'||phase==='easy-show'||phase==='workshop-say'||['family-say','parade-say','cat-say','ask','answer','alpha-say','want-say','body-say','phonics-say'].includes(phase)}
function speakingTarget(){if(typeof schoolOralModel==='function')return schoolOralModel();if(phase==='workshop-say')return workshopSpeaking;if(phase==='family-say'&&lesson===TRANSPORTATION.id&&transportationWorld.picked)return transportationWorld.picked.description;if(phase==='family-say')return familyStory.beats[familyIndex].sentence;if(phase==='parade-say')return paradeSaid;if(phase==='cat-say')return CAT_TURNS[catIndex].sentence;if(phase==='phonics-say')return phonicsSpeakingTarget(currentPhonicsTask());if(phase==='body-say')return missionSentence(currentBodyMission());if(phase==='want-say')return wantSpeakingTarget();return phase==='alpha-say'?`This is ${['apple','ant'].includes(alphaSteps[alphaIndex].word)?'an':'a'} ${alphaSteps[alphaIndex].word}.`:phase==='ask'?'Where is the ball?':targetSentence()}
function updateProgress(){$('levelLabel').textContent=`Level ${data.level}`;$('xpLabel').textContent=`${data.xp} / ${need()} XP`;$('xpFill').style.width=`${Math.min(data.xp/need()*100,100)}%`;$('friendCount').textContent=data.unlocked.length;$('bankCount').textContent=Object.keys(data.vocabulary||{}).length;$('frontBankCount').textContent=Object.keys(data.vocabulary||{}).length;$('musicButton').textContent=data.musicEnabled!==false?'♫ Music on':'♫ Music off';$('frontMusic').textContent=data.musicEnabled===false?'♫ Music off':audioUnlocked?'♫ Music on':'♫ Play music';$('frontMusic').setAttribute('aria-pressed',String(data.musicEnabled!==false&&audioUnlocked));$('frontStickerCount').textContent=data.stickers;$('navStickerCount').textContent=data.stickers;}
function toast(text){$('toast').textContent=text;$('toast').classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').classList.remove('show'),3300)}
function showModal(kind,html,wide=false){if(typeof livePractice!=='undefined'){livePractice.cancel();livePractice.stopPlayback();}if(['plan','parent','body-plan','reward'].includes(kind))html=storyText(html);modalKind=kind;$('modal').className='modal'+(wide?' wide':'');$('modal').innerHTML=html;$('modalShade').hidden=false;stopInput();if(['rating','reward'].includes(kind)&&typeof mountVoiceReplay==='function')mountVoiceReplay();requestAnimationFrame(()=>{$('modal').querySelector('button')?.focus({preventScroll:true})})}
function closeModal(){if(typeof livePractice!=='undefined')livePractice.stopPlayback();if(townView==='town'&&phase==='home')cancelTownStoryPreview();$('modalShade').hidden=true;modalKind='';$('parentButton').focus();}
const closeHTML='<button class="close" id="closeModal" aria-label="Close panel">×</button>';
function wireClose(){$('closeModal')?.addEventListener('click',closeModal)}
function showNarrationNote(line=''){
 const note=$('narrationNote'),label=$('narrationLine');
 if(!note||!label)return;
 const changed=note.hidden!==!line||label.textContent!==line;
 if(!changed)return;
 note.hidden=!line;
 label.textContent=line;
 if(renderer)resize();
}
function speak(text,after,{dedicatedCaption=false}={}){
 if(typeof livePractice!=='undefined')livePractice.cancel();
 stopPhonicsAudio();text=storyText(text);
 if(document.body.classList.contains('playing'))showNarrationNote(dedicatedCaption?'':text);
 const serial=++speechSerial;narrator.stop();speechFinish=null;
 if(!sound){speechActive=false;after?.();return;}
 let done=false;const finish=()=>{if(done||serial!==speechSerial)return;done=true;speechFinish=null;speechActive=false;after?.();};
 speechFinish=finish;speechActive=true;narrator.say(text,finish);
}
function stopSpeech(complete=false){stopPhonicsAudio();const finish=speechFinish;if(complete)finish?.();++speechSerial;narrator.stop();speechFinish=null;speechActive=false;}

function escapeHTML(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
// Sculpted 3D puppet-style actors, with photographic references retained for the gallery.
const familyShelf=new Map();let familyProps=null,familyStops=[],familyIndex=0,familyStory=null;
let rabbitWorld=null,transportationWorld=null,familyGalleryWorld=null,stationeryWorld=null;
let galleryIntroLine=0,galleryIntroElapsed=0,galleryIntroSpoken=false;
let paradeWorld,paradeRounds=[],paradeRound=0,paradeTurn=0,paradeMode='',paradePrompt='',paradeWord='',paradeSaid='',paradeFavorite=null;
let catWorld,catIndex=0,environment,scene,camera,renderer,player,rosita,ball,beacon,boxLid,door,portraits=Object.fromEntries(CHARACTERS.map(c=>[c.name,artPath(ART[c.name].file)])),clock=new THREE.Clock(),walkT=0;
const cameraGoal=new THREE.Vector3(),lookGoal=new THREE.Vector3(),lookCurrent=new THREE.Vector3(0,1,0);
const sphereGeo=new THREE.SphereGeometry(1,40,28),mats=new Map(),furCache=new Map();
function mat(color,roughness=.85){if(!mats.has(color))mats.set(color,new THREE.MeshStandardMaterial({color,roughness}));return mats.get(color)}
function mesh(geo,color,x,y,z,sx=1,sy=1,sz=1,parent=scene){const o=new THREE.Mesh(geo,mat(color));o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
const boxCache=new Map();
function cube(c,x,y,z,w,h,d,parent=scene){const geometry=typeof schoolBox==='function'?schoolBox(w,h,d):new THREE.BoxGeometry(w,h,d,3,3,3);return mesh(geometry,c,x,y,z,1,1,1,parent);}
function orb(c,x,y,z,sx,sy=sx,sz=sx,parent=scene){return mesh(sphereGeo,c,x,y,z,sx,sy,sz,parent)}
function cyl(c,x,y,z,r,h,parent=scene){return mesh(new THREE.CylinderGeometry(r,r,h,32),c,x,y,z,1,1,1,parent)}
function fur(parent,color,center,scale,count){
 // Curved, tapered yarn fibres; shared geometry keeps detailed puppets light enough for tablets.
 const pile=color===0xf19ac2?.31:1;
 const key=scale.join(',')+':'+count+':'+pile;let geo=furCache.get(key);
 if(!geo){const pos=[],colors=[];const up=new THREE.Vector3(0,1,0);
 for(let i=0;i<count;i++){
 const yy=1-2*(i+.5)/count,rr=Math.sqrt(1-yy*yy),a=i*2.39996323;
 const n=new THREE.Vector3(Math.cos(a)*rr,yy,Math.sin(a)*rr);
 const root=new THREE.Vector3(n.x*scale[0],n.y*scale[1],n.z*scale[2]);
 const tangent=new THREE.Vector3().crossVectors(n,Math.abs(yy)>.96?new THREE.Vector3(1,0,0):up).normalize();
 const bitangent=new THREE.Vector3().crossVectors(n,tangent).normalize();
 const length=pile*(.035+((i*37)%101)/101*.045),width=.0045+((i*13)%17)/17*.0035;
 const bend=Math.sin(i*1.73)*.55,brightness=.78+((i*29)%97)/97*.35;
 const rings=[];for(let j=0;j<4;j++){const u=j/3,r=width*(1-u*.93);const mid=root.clone().addScaledVector(n,length*u).addScaledVector(tangent,length*bend*u*u).addScaledVector(bitangent,-length*.25*u*u);
 const ring=[];for(let k=0;k<3;k++){const aa=k*Math.PI*2/3;ring.push(mid.clone().addScaledVector(tangent,Math.cos(aa)*r).addScaledVector(bitangent,Math.sin(aa)*r))}rings.push(ring)}
 for(let j=0;j<3;j++)for(let k=0;k<3;k++){const q=(k+1)%3;for(const v of[rings[j][k],rings[j+1][k],rings[j][q],rings[j][q],rings[j+1][k],rings[j+1][q]]){pos.push(v.x,v.y,v.z);colors.push(brightness,brightness,brightness)}}
 }geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));geo.computeVertexNormals();furCache.set(key,geo)}
 const material=new THREE.MeshStandardMaterial({color,vertexColors:true,roughness:1});const coat=new THREE.Mesh(geo,material);coat.position.set(...center);coat.receiveShadow=true;parent.add(coat);
}
function puppet(spec,detail=true){return createCharacterModel(spec,{orb,cube,rod,mesh,fur},detail);}
function setCharacterPose(actor,pose){actor.userData.pose=pose;return Promise.resolve()}
function updateCharacter(actor,time,moving=false){
 const info=actor.userData,joy=info.pose==='joy',sitting=info.pose==='sit';
 const calm=reducedTownMotion.matches;
 const motion=info.motion??={last:time,weight:0,stride:0,voice:0};
 const dt=Math.min(.06,Math.max(0,time-motion.last));
 motion.last=time;
 const blend=1-Math.exp(-dt*15);
 motion.weight+=((moving&&!sitting?1:0)-motion.weight)*blend;
 const running=actor===player&&movementActions.multiplier>1;
 motion.stride+=dt*(running?15:10.4);
 const stride=motion.stride,weight=motion.weight*(calm?.45:1);
 const breath=calm?0:Math.sin(time*2.35+actor.id*.19);
 info.arms.forEach((arm,i)=>{
  const side=i===0?-1:1;
  const swing=Math.sin(stride+i*Math.PI+.16);
  arm.rotation.x=sitting?-.45:phase==='intro'?-.8+Math.sin(time*4+i)*.3:
   swing*weight*(running?.79:.54)+breath*.045*(1-weight);
  arm.rotation.z=side*(joy?1.25+breath*.13:.21+.07*weight+.025*breath);
 });
 info.legs.forEach((leg,i)=>{
  const phaseOffset=info.legs.length===4?[0,Math.PI,Math.PI,0][i]:i*Math.PI;
  const step=Math.sin(stride+phaseOffset);
  leg.rotation.x=sitting?-1.3:-step*weight*(running?.58:.39);
  leg.rotation.z=sitting?0:Math.sin(stride*2)*.032*weight;
 });
 const talk=speechActive&&actor===rosita;
 motion.voice+=((talk?1:0)-motion.voice)*blend;
 info.mouth.scale.y=1+motion.voice*(.29*Math.sin(time*19)+.15*Math.sin(time*11));
 if(info.eyes){
  const beat=(time+actor.id*.37)%4.15;
  const open=calm?1:1-.92*Math.max(0,1-Math.abs(beat-.095)/.092);
  for(const eye of info.eyes)eye.scale.y=open;
 }
}
function refreshGuide(){const previousName=guideName;guideName=lesson==='comparison'?(selected==='Abby Cadabby'?'Grover':'Abby Cadabby'):chooseGuideName(selected,guideName);if(scene&&rosita){const old=rosita,position=old.position.clone(),rotation=old.rotation.clone();scene.remove(old);for(const material of old.userData.npcMaterials||[])material.dispose();rosita=puppet(CHARACTERS.find(c=>c.name===guideName));rosita.position.copy(position);rosita.rotation.copy(rotation);prepareNPCMaterials(rosita);scene.add(rosita);rosita.visible=old.visible&&lesson!==RABBIT_STORY.id;}for(const id of ['speakerName','dialogue','instruction']){const node=$(id);if(node)node.textContent=node.textContent.split(previousName).join(guideName).split(previousName.toUpperCase()).join(guideName.toUpperCase());}if(lesson==='phonics'&&phonicsWorld)phonicsWorld.bindGuide(rosita);const portrait=$('guidePortrait');if(portrait){portrait.src=portraits[guideName];portrait.alt=guideName+' — story guide';}}
function availableCharacters(){return CHARACTERS.filter(c=>data.unlocked.includes(c.name))}
function toyboxStar(){const shape=new THREE.Shape();for(let i=0;i<10;i++){const angle=Math.PI/2+i*Math.PI/5,r=i%2?.11:.24;const x=Math.cos(angle)*r,y=Math.sin(angle)*r;if(i===0)shape.moveTo(x,y);else shape.lineTo(x,y)}shape.closePath();const star=new THREE.Mesh(new THREE.ShapeGeometry(shape),new THREE.MeshStandardMaterial({color:0xf5d57e,roughness:.85,side:THREE.DoubleSide}));star.position.set(-4,.75,-.445);scene.add(star)}
const obstacles=[{x:-4,z:-1.25,w:1.3,d:1.05},{x:0,z:-1.2,w:1.6,d:1.3},{x:4,z:-1.2,w:.9,d:.95},{x:-7.6,z:1,w:1.1,d:2.3}];
function decorateRoom(){
 // Soft reading sofa, patchwork cushions, a second book nook, alphabet bunting and a sunlit door.
 cube(0x7fa9a4,-7.7,.75,1.5,1.4,1.15,4.2);cube(0x64988e,-8.25,1.5,1.5,.4,1.9,4.25);
 for(const z of[-.5,3.5])cube(0x79a89b,-7.65,1.2,z,1.65,.8,.35);
 for(let i=0;i<3;i++){cube(i%2?0xaac6b0:0x90b8a7,-7.55,1.4,.1+i*1.3,.85,.95,1.15);const pillow=cube(i%2?0xf1c86d:0xe5a4a1,-7.5,1.95,.15+i*1.3,.37,.68,.7);pillow.rotation.z=-.15;}
 cube(0xd2a573,-6.6,.5,5.1,1.7,1,1.1);cube(0xe6bf80,-6.6,1.05,5.1,1.85,.12,1.25);const book=cube(0x6c9d93,-6.6,1.16,5.1,.7,.1,.85);book.rotation.y=.25;
 const door=new THREE.Group();door.position.set(8.3,0,-5.8);cube(0xdcb96f,0,2.25,0,2.2,4.5,.18,door);cube(0x83aaa0,0,2.2,.13,1.88,4.15,.13,door);for(const x of[-.46,.46]){cube(0x9bbdb0,x,2.8,.24,.65,1.8,.045,door);cube(0x9bbdb0,x,1,.24,.65,.95,.045,door)}orb(0xdcb251,.65,2,.37,.09,.09,.09,door);scene.add(door);
 for(let i=0;i<13;i++){const x=-8+i*1.3,y=6.45-Math.sin(i/12*Math.PI)*.5;const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute([x-.3,y,-5.85,x+.3,y,-5.85,x,y-.5,-5.85],3));geometry.computeVertexNormals();const pennant=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({color:[0xe9b85b,0x97b9a7,0xdf9d91,0xa8b9c7][i%4],side:THREE.DoubleSide}));scene.add(pennant)}
 const globe=new THREE.Group();globe.position.set(5.7,3.9,-4.8);orb(0x7eb9c1,0,.33,0,.38,.38,.38,globe);for(let i=0;i<6;i++)orb(0xadc58c,Math.sin(i*2)*.24,.33+Math.cos(i*2)*.24,.2,.15,.16,.1,globe);cyl(0xc4a05e,0,-.08,0,.06,.25,globe);cyl(0xc4a05e,0,-.22,0,.28,.07,globe);scene.add(globe);
 // A wooden toy train and a few larger building blocks deepen the foreground.
 for(let i=0;i<3;i++){cube([0xcd7f60,0x7eaaa0,0xe3bd66][i],3.6+i*.85,.27,5.5,.65,.4,.5);for(const z of[5.21,5.79])for(const x of[3.39+i*.85,3.81+i*.85]){const wheel=cyl(0x6b715f,x,.17,z,.14,.07);wheel.rotation.x=Math.PI/2}}
 const torus=mesh(new THREE.TorusGeometry(.4,.12,10,40),0xd99c90,6,.18,3.9);torus.rotation.x=Math.PI/2;

}
let happyFeedback;
function initWorld(){scene=new THREE.Scene();happyFeedback=new HappyFeedback(scene);scene.background=new THREE.Color(0xdce7db);scene.fog=new THREE.Fog(0xe7eddd,27,54);camera=new THREE.PerspectiveCamera(55,1,.1,600);renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.97;$('canvasHost').appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xfff9dd,0x8baf9e,1.05));const sun=new THREE.DirectionalLight(0xffe7ba,2.3);sun.position.set(-5,12,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:1,far:40});sun.shadow.bias=-.0006;sun.shadow.normalBias=.035;scene.add(sun);const fill=new THREE.DirectionalLight(0xd9efff,.65);fill.position.set(8,8,-4);scene.add(fill);
// Honey-colored floorboards and sage wainscoting.
cube(0xe3c39a,0,-.18,1.8,21,.3,18);for(let i=0;i<21;i++){cube(i%3===0?0xe4c79f:i%3===1?0xe9cea8:0xdec097,-10+i,.001,1.8,.97,.025,17.8);for(let j=-5;j<=9;j+=3)cube(0xc3a582,-10+i,.016,j+(i%2)*1.5,.96,.005,.018)}
cube(0xf0e7c9,0,4,-6.3,21,8.4,.3);cube(0x97b7a0,0,1.03,-6.08,21,2.1,.16);cube(0xecddba,0,2.1,-5.93,21,.11,.16);cube(0xf4e9ca,0,.16,-5.91,21,.22,.18);for(let i=-10;i<11;i++)cube(0x85a890,i,1,-5.97,.045,1.9,.03);
// Left wall keeps the room enclosed without obscuring the play area.
cube(0xf0e7c9,-10.4,4,1.8,.3,8.4,18);cube(0x97b7a0,-10.2,1,1.8,.16,2,18);cube(0xecddba,-10.08,2.1,1.8,.12,.12,18);
// A big sky-blue window, framed in cream wood.
cube(0xf6f0d8,-2.4,4.5,-5.93,4.6,3.45,.2);cube(0xa6d7de,-2.4,4.5,-5.78,4.16,3.06,.08);cube(0xe3ecd0,-2.4,3.28,-5.68,4.1,.6,.04);orb(0xffe8a0,-3.6,5.36,-5.65,.36,.36,.03);for(let i=0;i<3;i++)orb(0xc2d2a0,-4+i*1.35,3.4,-5.63,1,.6,.03);cube(0xfaf2d9,-2.4,4.5,-5.53,.12,3.1,.16);cube(0xfaf2d9,-2.4,4.5,-5.52,4.2,.12,.17);cube(0xe9d8ad,-2.4,2.86,-5.48,4.8,.18,.55);
for(const x of[-5.0,.2]){cube(0xe9c76f,x,4.55,-5.46,.55,3.65,.22);for(let i=0;i<3;i++)cyl(0xe1bc5d,x-.17+i*.16,4.55,-5.32,.06,3.65)}
// Circular woven play rug.
const rug=cyl(0xd9898b,.1,.045,1.0,4.7,.04);rug.scale.z=.71;for(let i=0;i<6;i++){const ring=mesh(new THREE.TorusGeometry(4.55-i*.1,.018,4,100),i%2?0xe9d4ad:0xd9b89a,.1,.07,1);ring.rotation.x=-Math.PI/2;ring.scale.y=.71}
const inner=cyl(0xe9b3a1,.1,.075,1,3.9,.015);inner.scale.z=.71;for(let i=0;i<36;i++){const a=i*Math.PI/18;const o=cube(0xcdac80,.1+Math.cos(a)*3.55,.09,1+Math.sin(a)*2.5,.22,.012,.07);o.rotation.y=-a}
// Bookcase and little colourful books.
cube(0xb48e60,5.4,1.8,-5.42,3.3,3.6,.65);cube(0xd8b786,5.4,1.8,-5.04,3.1,3.4,.12);for(let y=.15;y<3.7;y+=1.15)cube(0xc79d68,5.4,y,-4.85,3.35,.13,1.05);for(const x of[3.8,7])cube(0xc79d68,x,1.8,-4.95,.15,3.6,1);const colors=[0xc66d51,0x7f9f8c,0xe7b954,0x9bb6b4,0xe9d4a2];for(let row=0;row<3;row++)for(let j=0;j<8;j++){let h=.5+((j*7+row*3)%5)*.1;const b=cube(colors[(j+row)%5],4.05+j*.34,row*1.15+.23+h/2,-4.65,.23,h,.42);b.rotation.z=j===6?.17:0;cube(0xf3e2b8,4.05+j*.34,row*1.15+.3,-4.42,.17,.035,.02)}
// Framed art, plants and playful blocks.
cube(0xcf9b62,1.55,4.6,-5.96,1.75,2,.15);cube(0xfaf0ce,1.55,4.6,-5.85,1.5,1.75,.05);orb(0xe2af61,1.55,4.8,-5.8,.46,.46,.03);cube(0x85a994,1.55,4.15,-5.8,.8,.2,.04);
for(const [x,z]of[[-7,-4.7],[7,-3.7]]){cyl(0xc58966,x,.45,z,.42,.7);cyl(0x755f3e,x,.83,z,.37,.04);for(let j=0;j<8;j++){const a=j*2.4;const stem=cyl(0x608257,x+Math.cos(a)*.13,1.2+j%3*.15,z+Math.sin(a)*.1,.027,.9);const leaf=orb(j%2?0x759c68:0x8daa72,x+Math.cos(a)*.38,1.35+j%3*.2,z+Math.sin(a)*.3,.24,.48,.15);leaf.rotation.z=Math.sin(a)*.6}}
for(let j=0;j<5;j++){const b=cube(colors[j],-6.5+(j%3)*.45,.2+Math.floor(j/3)*.4,2.6,.4,.4,.4);b.rotation.y=j*.4}
decorateRoom();
// Search objects, spaced along one clear route.
cube(0xc99b61,-4,.1,-1.25,2,.2,1.5);cube(0x88663e,-4,.22,-1.25,1.75,.035,1.23);cube(0xc99b61,-4,.7,-.55,2,1.2,.14);cube(0xc99b61,-4,.7,-1.95,2,1.2,.14);for(const x of[-4.97,-3.03])cube(0xe0ba7c,x,.7,-1.25,.12,1.3,1.55);cube(0xe3bb77,-4,.7,-.48,1.9,.12,.04);boxLid=new THREE.Group();boxLid.position.set(-4,1.3,-2);cube(0xdeba7c,0,.07,.75,2.08,.14,1.6,boxLid);scene.add(boxLid);toyboxStar();
const tabletop=cyl(0xe4bb7b,0,1.67,-1.2,1.43,.22);tabletop.scale.z=.75;for(const x of[-.9,.9])for(const z of[-1.8,-.6]){const leg=cyl(0xc69961,x,.8,z,.1,1.6);leg.rotation.z=x*.07}
for(const x of[3.48,4.52])for(const z of[-1.73,-.67]){const leg=cube(0xd4a24f,x,.58,z,.14,1.16,.14);leg.rotation.z=(x-4)*.08}cube(0xe9bc5f,4,1.16,-1.2,1.35,.18,1.35);for(const x of[3.48,4.52])cube(0xd7a64e,x,1.95,-1.78,.14,1.7,.14);cube(0xeac16e,4,2.15,-1.78,1.24,.8,.14);
ball=orb(0xe85e40,4,.36,-1.2,.33);const seam=mesh(new THREE.TorusGeometry(1.005,.025,6,48),0xf6c990,0,0,0,1,1,1,ball);seam.rotation.x=.4;orb(0xffb09b,-.3,.36,.86,.14,.19,.03,ball);ball.visible=false;
beacon=createDestinationMarker();scene.add(beacon);beacon.visible=false;
player=puppet(CHARACTERS[0]);player.visible=false;player.position.set(-1,0,2);scene.add(player);rosita=puppet(CHARACTERS[3]);scene.add(rosita);buildSupportCast();parkGuide();
// Portraits use the same actual character artwork, without generating substitute faces.
CHARACTERS.forEach(spec=>loadArt(spec.name).then(art=>{portraits[spec.name]=art.portrait;if(phase==='home')renderChoices()}).catch(console.error));
discoveryRoom=new DiscoveryRoom(scene,{orb,cube,cyl,rod});
roomNodes=scene.children.filter(o=>!o.isLight&&o!==player&&o!==rosita&&o!==ball&&o!==beacon&&o!==helperCast);buildGarden();wantWorld=new WantWorld(scene,{orb,cube,cyl,rod,labelBoard});if(typeof LivingEnvironment!=='undefined')environment=new LivingEnvironment(scene);setLessonWorld();setupCameraDrag();
if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>resize()).observe($('world'));
graphics=typeof SchoolGraphics==='function'?new SchoolGraphics(scene,renderer,camera):new SceneGraphics(scene,renderer);
resize();window.addEventListener('resize',resize);camera.position.set(9,6.5,14);lookCurrent.set(0,1,0);animate();}
function resize(){if(!renderer)return;const r=$('world').getBoundingClientRect();renderer.setSize(r.width,r.height);camera.aspect=r.width/r.height;camera.updateProjectionMatrix()}
function setPlayer(name){if(!availableCharacters().some(c=>c.name===name))return;selected=name;if(scene&&player){const pos=player.position.clone(),rotation=player.rotation.y;scene.remove(player);clearAccessory(player);player.traverse(o=>{if(o.material?.vertexColors)o.material.dispose()});player=puppet(CHARACTERS.find(c=>c.name===name));attachAccessory(player,data.equippedItem);player.position.copy(pos);player.rotation.y=rotation;player.visible=true;scene.add(player)}if(typeof schoolWorld!=='undefined'&&schoolWorld?.family){if(npcTalk)closeNeighbourTalk();if(schoolMove?.talkParent!==undefined)schoolMove=null;schoolWorld.family.setCharacter(CHARACTERS.find(c=>c.name===name));}refreshGuide();renderChoices();}
function renderChoices(){$('characterChoices').innerHTML=selected?`<div class="selected-friend"><img class="selected-portrait" alt="${selected}" src="${portraits[selected]}"><div><small>YOUR ADVENTURE FRIEND</small><strong>${selected}</strong><span>${availableCharacters().length} friends available</span></div></div><button id="chooseCharacter" class="choose-character">Change character <span>→</span></button>`:`<div class="no-character"><span>?</span><strong>Your adventure needs you!</strong><small>Choose any unlocked friend to begin.</small></div><button id="chooseCharacter" class="choose-character">Choose your character <span>→</span></button>`;$('chooseCharacter').onclick=friends;$('startButton').disabled=!selected||worldFailed;$('startButton').textContent=worldFailed?'3D unavailable':selected?'Enter my house':'Choose a character first';}
const keys=new Set(),keyboardDirections=new Set(),padDirections=new Set(),joy={x:0,y:0};
const movementActions=new MovementActions();
let joyPointer=null,joyDirection=null;
function mayUseMovementTrick(){
 return ['town-free','explore'].includes(phase)&&!npcTalk&&!schoolWorld?.activity&&!schoolMove&&!townCommunityMove&&!townCommunityPlay&&!schoolRiding&&$('modalShade').hidden;
}
function activateMovementTrick(key){
 if(!mayUseMovementTrick())return;
 if(key==='w')movementActions.wave();
 else movementActions.jump();
}
function renderMovementTricks(dt){
 if(!mayUseMovementTrick()||document.hidden)return;
 const effect=movementActions.tick(dt,reducedTownMotion.matches);
 player.position.y+=effect.jump;
 if(effect.jump>0){
  const lift=effect.jump/.82;
  for(const [i,leg] of player.userData.legs.entries())leg.rotation.x-=lift*(i%2?.43:.7);
  player.userData.arms.forEach((arm,i)=>arm.rotation.z+=(i?1:-1)*lift*1.05);
 }
 if(!effect.waveWeight)return;
 const arm=player.userData.arms?.[1];
 if(arm){
  arm.rotation.x=THREE.MathUtils.lerp(arm.rotation.x,-.61+effect.wave*.38,effect.waveWeight);
  arm.rotation.z=THREE.MathUtils.lerp(arm.rotation.z,2.39+effect.wave,effect.waveWeight);
  arm.rotation.x-=effect.waveWeight*.19;
 }else{
  const frontLeg=player.userData.legs?.[3];
  if(frontLeg)frontLeg.rotation.x=THREE.MathUtils.lerp(frontLeg.rotation.x,-.83+effect.wave*.80,effect.waveWeight);
 }
}

function stopInput(){cameraDrag=null;if(renderer)renderer.domElement.style.cursor='grab';document.querySelectorAll('[data-direction]').forEach(b=>b.classList.remove('pressed'));keys.clear();keyboardDirections.clear();padDirections.clear();movementActions.clear();joyDirection=null;joy.x=joy.y=0;$('stick').style.transform='';joyPointer=null}
window.addEventListener('keydown',e=>{
 if(!$('modalShade').hidden){
  if(e.key==='Escape'){
   if(['shop','wardrobe'].includes(modalKind)){if(productId)$('browseAgain').click();else closeShop();return;}
   if(modalKind==='house-collection'){$('collectionsDone').click();return;}
   if(['memory','memory-complete'].includes(modalKind)){home();return;}
   if(modalKind==='vocabulary-bank'&&phase==='memory-complete'){memoryComplete();return;}
   closeModal();
  }
  return;
 }
 if(e.key==='Escape'&&(townCommunityMove||townCommunityPlay)){cancelTownCommunity();return;}
 if(e.key==='Escape'&&phase==='house-showcase'){closeShowcase();return;}
 if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
 if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();
 if(e.key===' '&&['explore','town-free'].includes(phase)){
  const atHomeFeature=townView==='house'&&(['exit','cabinet'].includes(townNear?.id)||townNear?.id?.startsWith('school-camp-'));
  if(!e.repeat&&!npcTalk&&(atHomeFeature||townNear?.civic||townCommunityPlay||townCommunityMove||townNear?.id==='emporium'||townNear?.id==='school-bike'||!talkToNearbyFriend()))interact();
  return;
 }
 const key=e.key.toLowerCase();
 if(key==='w'||key==='j'){if(!e.repeat)activateMovementTrick(key);return;}
 if(!e.repeat)movementActions.press(key,performance.now());
 keyboardDirections.add(key);keys.add(key);
});window.addEventListener('keyup',e=>{
 const key=e.key.toLowerCase();
 keyboardDirections.delete(key);if(!padDirections.has(key))keys.delete(key);movementActions.release(key,performance.now());
});window.addEventListener('blur',stopInput);
$('joystick').addEventListener('pointerdown',e=>{joyPointer=e.pointerId;$('joystick').setPointerCapture(e.pointerId);moveJoy(e)});$('joystick').addEventListener('pointermove',e=>{if(joyPointer===e.pointerId)moveJoy(e)});for(const ev of['pointerup','pointercancel','lostpointercapture'])$('joystick').addEventListener(ev,event=>{
 if(event.pointerId!==joyPointer)return;
 if(joyDirection)movementActions.release(joyDirection,performance.now(),'joystick',{cancel:ev!=='pointerup'});
 joyDirection=null;joyPointer=null;joy.x=joy.y=0;$('stick').style.transform='';
});
function moveJoy(e){const r=$('joystick').getBoundingClientRect();let x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;const len=Math.hypot(x,y),max=r.width*.28;if(len>max){x=x/len*max;y=y/len*max}joy.x=x/max;joy.y=y/max;
 const direction=len<max*.37?null:Math.abs(x)>Math.abs(y)?x>0?'right':'left':y>0?'down':'up';
 if(direction!==joyDirection){
  const time=performance.now();
  if(joyDirection)movementActions.release(joyDirection,time,'joystick',{cancel:!!direction});
  if(direction)movementActions.press(direction,time,'joystick');
  joyDirection=direction;
 }
 $('stick').style.transform=`translate(${x}px,${y}px)`}
let lastNear=false;
function introPose(seconds,destination){
 const t=Math.max(0,Math.min(seconds,INTRO_SECONDS));
 if(t<7){const pass=(t%1.75)/1.75,cycle=Math.floor(t/1.75),u=cycle%2?1-pass:pass;return {x:-1.65+3.3*u,y:.55+Math.sin(pass*Math.PI)*1.4,z:2.3,playing:true};}
 const u=Math.min((t-7)/2.4,1),smooth=u*u*(3-2*u);return {x:-1.65+(destination.x+1.65)*smooth,y:.55+(destination.y-.55)*smooth+Math.abs(Math.sin(u*Math.PI*3))*.28*(1-u),z:2.3+(destination.z-2.3)*smooth,playing:false};
}
// Reuse bounded framing briefly for the same shot, and solve immediately when its task or viewport changes.
let storyShotCache=null;
function constrainStoryShot(camera,position,look,bounds,player,task,phase,time,manual){
 const previous=storyShotCache,key=task?.key||'';
 if(!manual&&previous&&previous.key===key&&previous.phase===phase&&previous.bounds===bounds
     &&previous.aspect===camera.aspect&&previous.fov===camera.fov&&time>=previous.time&&time-previous.time<.08
     &&previous.position.distanceToSquared(position)<.21&&previous.look.distanceToSquared(look)<.21
     &&previous.player.distanceToSquared(player.position)<.21
     &&(!task?.point||previous.target?.distanceToSquared(task.point)<.21)){
  position.add(previous.positionShift);look.add(previous.lookShift);
  camera.zoom=previous.zoom;camera.updateProjectionMatrix();return;
 }
 const inputPosition=position.clone(),inputLook=look.clone();
 constrainActivityGoal(camera,position,look,bounds,player,task?.point,manual);
 storyShotCache=manual?null:{key,phase,bounds,time,aspect:camera.aspect,fov:camera.fov,position:inputPosition,
  look:inputLook,player:player.position.clone(),target:task?.point?.clone(),
  positionShift:position.clone().sub(inputPosition),lookShift:look.clone().sub(inputLook),zoom:camera.zoom};
}

function animate(){
 requestAnimationFrame(animate);
 syncLivePractice();
 if(typeof syncSpeakingBanner==='function')syncSpeakingBanner();
 if(lesson!=='phonics'||!['explore','phonics-detail'].includes(phase))$('soundLetterBanner').hidden=true;
 if(['landing','chapter'].includes(phase)){clock.getDelta();return}const elapsed=clock.getDelta(),dt=Math.min(elapsed,.05),t=clock.elapsedTime,portrait=innerWidth<741;
 if(modalKind==='shop'||modalKind==='wardrobe')return;
 if(typeof tickStoryLimit==='function'&&tickStoryLimit(elapsed))return;
 if(!document.hidden&&$('modalShade').hidden&&elapsed<.16)graphics?.fx?.tick(elapsed);
 if(safariSession){tickSafari(dt,t);return;}
 if(videoGallerySession){tickVideoGallery(dt,t);return;}
 if(typeof happyFeedback!=='undefined')happyFeedback?.tick(dt,{paused:document.hidden||!$('modalShade').hidden,reduced:reducedTownMotion.matches});if(typeof schoolStoryTick==='function')schoolStoryTick(dt);if(typeof taskCamera!=='undefined'&&townView)taskCamera.active=false;
 if(typeof tickAutoCamera==='function')tickAutoCamera(dt);
 if(townView==='park'){animateFamilyPark(dt,t,elapsed);return;}
 if(townSession){tickTownBudget();if(townView){animateTown(dt,elapsed,t);return;}}
 const galleryActive=lesson.startsWith('mac-')&&lesson===FAMILY_GALLERY.id;
 const galleryPortrait=galleryActive&&['family-action','family-say'].includes(phase)&&
  familyGalleryWorld.cameraFocus(phase==='family-say');
 const galleryFinale=galleryActive&&phase==='family-end';
 const stationeryShot=lesson===STATIONERY.id&&['family-action','family-say'].includes(phase);
 const transportationShot=lesson===TRANSPORTATION.id&&(phase==='family-action'||phase==='family-say'&&transportationWorld.picked);
 const taskFocus=typeof storyTaskFocus==='function'?storyTaskFocus():null;let taskShot=false;
 const ballView=lesson==='ball'&&!!storyFestival?.root.visible&&!npcTalk&&phase!=='story-applause';
 if(phase==='home'){aimTownCamera('house',false,1-Math.exp(-dt*3));if(typeof guardSocialScene==='function')guardSocialScene();if(!npcTalk)storyFestival?.clearView(camera,player,taskFocus);updateWorldLighting(townView==='house'?(phase==='town-night'?'night':'house'):townView==='town'?'town':storyFestival?.root.visible?'festival':lesson,player);renderer.render(scene,camera);return;}
 else if(ballView)aimBallSearch(taskFocus);
 else if(cameraOrbit.manual&&storyFestival?.root.visible&&!npcTalk){lookGoal.copy(player.position).add(new THREE.Vector3(0,1.4,-.3));cameraGoal.copy(lookGoal).add(new THREE.Vector3(3,7.2,12));}
 else if(phase==='chapter-intro'){if(storyFestival?.root.visible)storyFestival.overview(chapterIntro.elapsed/chapterIntro.duration,camera.aspect,cameraGoal,lookGoal,reducedTownMotion.matches);else{lookGoal.set(0,1.2,2);cameraGoal.set(.3,3,2+Math.max(7,5.6/camera.aspect));}}
 else if(npcTalk){socialCamera(cameraGoal,lookGoal);}
 else if(phase==='story-applause'){storyFestival.reactionCamera(player,camera.aspect,cameraGoal,lookGoal);}
 else if(phase==='family-gallery-intro')aimFamilyGalleryIntro();
 else if(galleryPortrait){
  lookGoal.copy(galleryPortrait);
  lookGoal.y-=.16;
  cameraGoal.copy(lookGoal).add(new THREE.Vector3(.14,.46,Math.max(3.65,2.0/camera.aspect)));
 }
 else if(galleryFinale){
  lookGoal.set(0,2.90,-7.45);
  cameraGoal.set(0,4.55,-7.45+Math.max(12.5,12.6/camera.aspect));
 }
 else if(stationeryShot)stationeryWorld.frame(camera.aspect,cameraGoal,lookGoal);
 else if(transportationShot)transportationWorld.frame(camera,cameraGoal,lookGoal);
 else if(lesson==='comparison'&&['parade-watch','parade-finale'].includes(phase)){const finale=phase==='parade-finale',z=finale?-4:0;lookGoal.set(0,finale?2.25:1,z);cameraGoal.set(0,finale?3.7:4,z+Math.max(finale?8.9:8,(finale?11.8:6)/camera.aspect));}
 else if(lesson==='phonics'&&phase==='explore'&&phonicsCardViewing&&phonicsWorld.life.holder){const a=phonicsWorld.life.holder.actor,cardDistance=Math.max(6.5,2.25/(Math.tan(THREE.MathUtils.degToRad(camera.fov)/2)*camera.aspect));cameraGoal.set(a.position.x,3,a.position.z+cardDistance);lookGoal.set(a.position.x,2.7,a.position.z)}
 else if(lesson==='phonics'&&phase==='phonics-detail'){const e=phonicsFocusEntity||phonicsWorld.expected(currentPhonicsTask());cameraGoal.set(e.root.position.x,2.0,e.root.position.z+4.3);lookGoal.set(e.root.position.x,1,e.root.position.z)}
 else if(lesson==='body'&&['body-find','body-say','phonics-say'].includes(phase)){const pose=bodyWorld.cameraPose(currentBodyMission(),bodyCloseView);cameraGoal.copy(pose.position);lookGoal.copy(pose.target)}
 else if(phase==='intro'){cameraGoal.set(4.2,3.8,12);lookGoal.set(.2,1.5,1.3)}
 else if(storyFestival?.root.visible&&(phase==='explore'||campus?.enabled)){lookGoal.copy(player.position).add(new THREE.Vector3(0,1.4,-.3));cameraGoal.copy(lookGoal).add(new THREE.Vector3(3,7.2,12));}
 else if(galleryActive){
  if(wideView){
   lookGoal.set(0,1.30,0);
   cameraGoal.set(2.55,12,Math.max(19,17/camera.aspect));
  }else{
   lookGoal.set(player.position.x*.94,1.3,player.position.z-1.25);
   cameraGoal.set(player.position.x+2.7,6.1,player.position.z+(portrait?12.7:9.15));
  }
 }
 else if(wideView){cameraGoal.set(5,8,16);lookGoal.set(0,1.1,0)}
 else{const distance=portrait?12.3:8.8;cameraGoal.set(player.position.x*.85+3,5,player.position.z*.5+distance);lookGoal.set(player.position.x*.8,1.35,player.position.z*.3-.65)}
 if(!ballView&&!cameraOrbit.manual&&!transportationShot&&!stationeryShot&&!['landing','chapter','home'].includes(phase)){
 const offset=cameraGoal.clone().sub(lookGoal);
 const detail=galleryPortrait||galleryFinale||['intro','chapter-intro','family-gallery-intro','phonics-detail','body-find','body-say','parade-watch','parade-finale'].includes(phase)||(lesson==='phonics'&&phonicsCardViewing);
 cameraGoal.copy(lookGoal).addScaledVector(offset,typeof STORY_DISTANCE==='undefined'?1.14:detail?DETAIL_DISTANCE:STORY_DISTANCE);
}
 applyCameraOrbit(cameraGoal,lookGoal,cameraOrbit);
 if(!ballView&&typeof frameStoryTask==='function'&&!npcTalk&&phase!=='story-applause'&&phase!=='chapter-intro')taskShot=frameStoryTask(dt,taskFocus);
 const overview=phase==='chapter-intro';
 if(storyFestival?.root.visible&&!ballView&&!overview){
  const previousZoom=camera.zoom;
  const openSceneShot=taskShot&&taskFocus?.frontView&&storyTell(lesson);
  if(openSceneShot){
   camera.zoom=1;camera.updateProjectionMatrix();
  }else constrainStoryShot(camera,cameraGoal,lookGoal,storyFestival.venue.bounds,player,taskFocus,phase,t,cameraOrbit.manual);
  if(!cameraOrbit.manual&&!reducedTownMotion.matches&&!openSceneShot){
   camera.zoom=THREE.MathUtils.lerp(previousZoom,camera.zoom,1-Math.exp(-dt*(camera.zoom<previousZoom?9:5)));
   camera.updateProjectionMatrix();
  }
 }
 if(ballView){
   if(camera.zoom!==1){camera.zoom=1;camera.updateProjectionMatrix();}
   const blend=cameraOrbit.manual||reducedTownMotion.matches?1:1-Math.exp(-dt*7);
   camera.position.lerp(cameraGoal,blend);lookCurrent.lerp(lookGoal,blend);
 }else if(storyFestival?.root.visible){smoothActivityCamera(camera,cameraGoal,lookCurrent,lookGoal,dt,{manual:cameraOrbit.manual||reducedTownMotion.matches});}
 else if(npcTalk||['chapter-intro','story-applause'].includes(phase)||taskShot&&reducedTownMotion.matches){camera.position.copy(cameraGoal);lookCurrent.copy(lookGoal);}
 else{camera.position.lerp(cameraGoal,1-Math.exp(-dt*(taskShot?5:2.4)));lookCurrent.lerp(lookGoal,1-Math.exp(-dt*(taskShot?5:3)));}
 camera.lookAt(lookCurrent);if(lesson==='letters'&&campus?.enabled)faceGardenCards(campus,camera);

 if(phase==='chapter-intro'){
  tickChapterIntro(dt);
  if(phase!=='chapter-intro')return;
  storyFestival?.guard.restore();
  if(chapterIntro.render(renderer,camera.aspect,reducedTownMotion.matches,cameraOrbit))return;
  updateWorldLighting(storyFestival?.venue.data.inside?lesson:'festival',player);
  renderer.render(scene,camera);return;
 }
 let moving=false;if(lesson==='phonics'&&phase==='phonics-intro'&&$('modalShade').hidden&&!document.hidden){phonicsIntroTime+=dt;phonicsWorld.windIntro(phonicsIntroTime);if(phonicsIntroTime>=4)startPhonicsMissions();}
 if(phase==='intro'&&$('modalShade').hidden&&!document.hidden){introElapsed+=dt;const pose=introPose(introElapsed,places[place].ball);ball.position.set(pose.x,pose.y,pose.z);ball.rotation.x+=dt*5;ball.rotation.z+=dt*3;
 player.position.y=Math.max(0,Math.sin(t*4))*.065;rosita.position.y=Math.max(0,Math.sin(t*4+1))*.065;
 updateCharacter(player,t,true);updateCharacter(rosita,t+1,true);
 if(introElapsed>7){dialogue('Oops… where did the ball go?','The ball has rolled out of sight.');player.rotation.y=THREE.MathUtils.lerp(player.rotation.y,.2,.025);rosita.rotation.y=THREE.MathUtils.lerp(rosita.rotation.y,-.2,.025)}
 if(introElapsed>=INTRO_SECONDS){setCharacterPose(player,'file');setCharacterPose(rosita,'file');ball.visible=false;ball.position.copy(places[place].ball);startSpeaking('question')}
 }
 if(phase==='explore'&&$('modalShade').hidden&&!npcTalk){
 let x=joy.x+(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0),z=joy.y+(keys.has('s')||keys.has('arrowdown')?1:0)-(keys.has('arrowup')?1:0);const len=Math.hypot(x,z);
 if(len>.1){if(lesson==='phonics')phonicsCardViewing=false;x/=Math.max(len,1);z/=Math.max(len,1);const forward=new THREE.Vector3();camera.getWorldDirection(forward);forward.y=0;forward.normalize();const right=new THREE.Vector3().crossVectors(forward,new THREE.Vector3(0,1,0));const movement=right.multiplyScalar(x).addScaledVector(forward,-z);
 const previous=player.position.clone();
 const nx=THREE.MathUtils.clamp(previous.x+movement.x*dt*movementActions.multiplier*(storyFestival?.root.visible?6:3.6),storyFestival?.root.visible?-65:galleryActive?VENUE_BOUNDS.minX:-8.8,storyFestival?.root.visible?65:galleryActive?VENUE_BOUNDS.maxX:lesson==='ball'?10.8:8.8);
 const nz=THREE.MathUtils.clamp(previous.z+movement.z*dt*movementActions.multiplier*(storyFestival?.root.visible?6:3.6),storyFestival?.root.visible?-88:galleryActive?VENUE_BOUNDS.minZ:-4.3,storyFestival?.root.visible?24:galleryActive?VENUE_BOUNDS.maxZ:lesson==='ball'?10.5:7.4);
 if((!storyFestival?.root.visible||storyFestival.canWalk(nx,nz))&&(lesson!==STATIONERY.id||stationeryWorld.canWalk(nx,nz)))player.position.set(nx,0,nz);for(const o of (lesson==='ball'?obstacles:[])){if(nx>o.x-o.w&&nx<o.x+o.w&&nz>o.z-o.d&&nz<o.z+o.d){player.position.copy(previous);break}}
 const angle=Math.atan2(movement.x,movement.z);player.rotation.y+=Math.atan2(Math.sin(angle-player.rotation.y),Math.cos(angle-player.rotation.y))*Math.min(dt*12,1);moving=player.position.distanceTo(previous)>.001;walkT+=dt*9;}
 if(typeof campus!=='undefined'&&campus?.enabled){campusNearest=campus.nearest(player.position);$('actionButton').disabled=!campusNearest||campusNearest.d>=4.6;$('actionLabel').textContent=campusNearest?.d<4.6?campusNearest.s.action:'Explore freely';$('targetLabel').textContent=campus.guided?'Stage '+Math.min(4,campus.completed.size+1)+' / 4 · '+(campus.next()?.name||'Well done'):'Walk to the yellow spot beside '+campus.guide.name;}
 const transportationPickup=lesson===TRANSPORTATION.id&&transportationWorld.choosing;
 if(typeof campus!=='undefined'&&campus?.enabled){}else if(workshop?.active&&workshopToken===sessionToken){const near=player.position.clone().setY(0).distanceTo(workshop.target())<1.75;const label=workshop.index===0?'Pick up '+workshop.config.tool:workshop.index===1?workshop.config.action+' · '+workshop.taps+'/3':'Talk to Pip';$('actionButton').disabled=!near||workshop.effect>0;$('actionLabel').textContent=near?label:'Walk closer';$('targetLabel').textContent=near?label:'Follow the gold marker';}
 else if(lesson==='wants'){const near=player.position.clone().setY(0).distanceTo(wantTarget())<1.75;const label=wantMode==='deliver'?'Offer '+wantPicked:wantTarget().x>0?(wantWorld.fridgeOpen?'Close fridge':'Open fridge'):'Choose table food';$('actionButton').disabled=!near;$('actionLabel').textContent=near?label:'Walk closer';$('targetLabel').textContent=wantMode==='deliver'?'Carry your food to Baby':'Open the fridge or table pictures';}
 else if(galleryActive){updateFamilyGalleryAction();}
 else if(transportationPickup){
 const toy=transportationWorld.nearestPickup(player.position);
 $('actionButton').disabled=!toy;
 $('actionLabel').textContent=toy?'Pick up '+toy.word:'Come closer';
 $('targetLabel').textContent=toy?'Tap the hand or press Space':'Walk to any gold ring';
 }else{
 const p=lesson.startsWith('mac-')?{target:familyTarget()}:lesson==='comparison'?{target:paradeTarget()}:lesson==='cat'?{target:catTarget()}:lesson==='phonics'?{target:phonicsTarget()}:lesson==='body'?{target:bodyMissionTarget()}:lesson==='wants'?{target:wantTarget()}:lesson==='letters'?{target:alphaTarget()}:places[order[step]],near=lesson==='phonics'?!!phonicsWorld.nearest(player.position,currentPhonicsTask()):player.position.clone().setY(0).distanceTo(p.target)<1.75;
 if(lesson==='cat'){
 $('playControls').hidden=false;
 const lookButton=$('catLookButton');
 if(lookButton){lookButton.disabled=!near;lookButton.textContent=near?catActionLabel():'Walk to the marker';}
}
 if(lesson.startsWith('mac-')){
 const actionWorld=lesson===STATIONERY.id?stationeryWorld:lesson===TRANSPORTATION.id?transportationWorld:familyStory?.adventure?rabbitWorld:null;
 $('actionButton').disabled=!near||!!actionWorld?.effectTime;
 $('actionLabel').textContent=near?(actionWorld? actionWorld.current.action+(actionWorld.progress?.()||''):'Collect'):'Come closer';$('targetLabel').textContent=near?'Step onto the yellow spot':'Follow the gold spot';}
 else if(lesson==='comparison'){const label=near?paradeAction():'Walk closer';$('actionButton').disabled=!near;$('actionLabel').textContent=label;const hand=$('paradeHand');if(hand){hand.disabled=!near;hand.textContent=label;}$('targetLabel').textContent=near?'Step onto the yellow spot':beacon.visible?'Follow the gold spot':'Walk to either toy';}
 else if(near!==lastNear){lastNear=near;$('actionButton').disabled=!near;$('actionLabel').textContent=near?(lesson==='phonics'?'Help / collect':lesson==='body'?(bodyReturning?'Dance!':'Help friend'):['letters','wants'].includes(lesson)?'Collect':lesson==='cat'?'Look':order[step]==='box'?'Open':'Look'):'Come closer';$('targetLabel').textContent=near?'Step onto the yellow spot':`Follow the marker to the ${lesson==='cat'?CAT_TURNS[catIndex].place:lesson==='phonics'?'parade clue':lesson==='body'?(bodyReturning?'dance stage':bodyWorld.stations[currentBodyMission().actorIndex].spec.name):lesson==='wants'?WANT_ITEMS[wantIndex]:lesson==='letters'?alphaSteps[alphaIndex].word:order[step]}`;}
 }
 }
 if(phase!=='intro'){player.position.y=phase==='show-invite'?.56:moving?Math.abs(Math.sin(walkT))*.07:Math.sin(t*2)*.016;rosita.position.y=Math.sin(t*1.8)*.016;}
 updateCharacter(player,t,moving||(typeof campusMove!=='undefined'&&!!campusMove)||(typeof scenicMove!=='undefined'&&!!scenicMove)||phase==='intro');renderMovementTricks(dt);if(lesson==='body'&&phase==='body-show'&&$('modalShade').hidden&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){player.userData.arms?.forEach((arm,i)=>arm.rotation.z=(i?-1:1)*(.8+Math.sin(t*6)*.55));player.userData.legs?.forEach((leg,i)=>leg.rotation.x=Math.sin(t*6+i*Math.PI)*.35);player.position.y=Math.abs(Math.sin(t*6))*.12;}updateAccessoryPose(player,t,moving);if(lesson!=='phonics')updateCharacter(rosita,t+.7,phase==='intro'||(typeof campus!=='undefined'&&!!campus?.guideMove?.length));
 butterflyWings.forEach((wing,i)=>wing.rotation.y=Math.sin(t*4)*(i%2?1:-1)*.5);
 if(beacon.visible)beacon.userData.tick(dt,t,reducedTownMotion.matches);
 if(lesson==='comparison'&&paradeWorld&&$('modalShade').hidden&&!document.hidden){paradeWorld.tick(dt,player);if(phase==='parade-watch'&&!paradeWorld.demo)paradePick();}
 if(lesson===STATIONERY.id&&['explore','family-action','family-say'].includes(phase)&&stationeryWorld.tick(dt,player,{paused:!$('modalShade').hidden||document.hidden,reduced:reducedTownMotion.matches}))stationerySpeak();
 if(lesson===TRANSPORTATION.id&&phase==='family-action'&&transportationWorld.tick(dt,!$('modalShade').hidden||document.hidden))transportationActionDone();
 if(phase==='family-gallery-intro'&&$('modalShade').hidden&&!document.hidden)tickFamilyGalleryIntro(dt);
 if(galleryActive&&familyGalleryWorld){
  const effect=familyGalleryWorld.tick(dt,player,!$('modalShade').hidden||document.hidden,reducedTownMotion.matches);
  if(effect)familyGalleryActionDone(effect);
 }
 if(workshop?.active&&workshopToken===sessionToken&&workshop.tick(dt,player,{paused:!$('modalShade').hidden||document.hidden,reduced:window.matchMedia('(prefers-reduced-motion: reduce)').matches})){workshopAnswer();}if(lesson===RABBIT_STORY.id&&rabbitWorld?.tick(dt,player,!$('modalShade').hidden||document.hidden)){rabbitActionDone();}if(lesson==='cat')catWorld?.tick(t,dt,player);if(lesson==='phonics')phonicsWorld?.tick(t,{paused:!$('modalShade').hidden||speechActive||phase==='phonics-say'||phase==='phonics-detail',playing:phase==='explore',camera,player});if(lesson==='phonics'&&guideSpot)guideSpot.position.set(rosita.position.x,.035,rosita.position.z);if(lesson==='body')bodyWorld?.tick(t,phase==='body-show');if(lesson==='wants')wantWorld?.tick(t,camera,$('world').clientHeight||600,player,!$('modalShade').hidden||document.hidden,window.matchMedia('(prefers-reduced-motion: reduce)').matches,$('world').clientWidth||0);if(lesson==='ball'&&!storyFestival?.root.visible)discoveryRoom?.tick(dt,{paused:!$('modalShade').hidden||document.hidden,reduced:window.matchMedia('(prefers-reduced-motion: reduce)').matches});if(phase==='found'){ball.rotation.y+=dt;ball.position.y=places[place].ball.y+Math.abs(Math.sin(t*4))*.35;}if(alphaCarried){alphaCarried.position.copy(player.position).add(new THREE.Vector3(.5,1,.35));alphaCarried.rotation.y=t*.5;}updateSupportCast(t,dt);if(typeof environment!=='undefined')environment?.tick(t,{paused:!$('modalShade').hidden||document.hidden});if(typeof environment!=='undefined'&&environment&&phase!=='home'&&!storyFestival?.root.visible)environment.clearView(camera,player,lookCurrent,typeof taskCamera!=='undefined'&&taskCamera.active?taskCamera.participants:[]);if(typeof guardSocialScene==='function')guardSocialScene();if(!npcTalk)storyFestival?.clearView(camera,player,taskFocus);updateWorldLighting(townView==='house'?(phase==='town-night'?'night':'house'):townView==='town'?'town':lesson,player);drawNeedThought();renderer.render(scene,camera);
}
let worldInitialized=false,worldFailed=false;
function ensureWorld(){if(worldInitialized)return true;if(worldFailed)return false;try{initWorld();worldInitialized=true;return true}catch(err){console.error(err);worldFailed=true;$('loadError').hidden=false;$('startButton').disabled=true;$('startButton').textContent='3D unavailable';return false}}
updateProgress();
function plan(){
 if(['landing','chapter'].includes(phase)){showChapter();return;}
 if(phase!=='home')return;
 if(!selected){friends();return;}
 startRandomStory();
}
function startRandomStory(){
 if(lesson==='ball')place=randomPick(Object.keys(places));
 if(lesson==='body')bodyWords=easySubset(BODY_WORDS,4);
 if(lesson===TRANSPORTATION.id){beginTransportation();return;}
 begin();
}
function renderPlan(){showModal('plan',`${closeHTML}<div class="eyebrow">PARENT PREVIEW · ADVENTURE 01</div><h2 id="modalTitle">Can you find the ball?</h2><p>A familiar playroom, three little clues, and one sentence to share. Review today’s learning before you begin.</p><div class="learning-card"><small>LEARNING TARGETS</small><div class="chips"><span>in</span><span>on</span><span>under</span></div><small>EXACT QUESTION</small><strong>Where is the ball?</strong><small>EXACT ANSWER</small><strong>${targetSentence()}</strong></div><label>Today’s hiding place</label><div class="choice-row">${Object.keys(places).map(k=>`<button class="${place===k?'selected':''}" data-place="${k}">${places[k].prep} the ${k}</button>`).join('')}</div><p class="note-caption">You approve the matching sentence when starting. Rosita will guide the search in order, ending here.</p><div class="status-box">Try first, tap Hear pronunciation when needed, then use the nearby parent approval button. No microphone access is needed.</div><button id="beginPractice" class="primary">Approve & start →</button>`);wireClose();document.querySelectorAll('[data-place]').forEach(b=>b.onclick=()=>{place=b.dataset.place;renderPlan()});$('beginPractice').onclick=()=>begin()}



async function begin(){
 if(!selected){friends();return}if(lesson.startsWith('mac-')){beginFamily();return;}if(lesson==='comparison'){beginParade();return}if(lesson==='cat'){beginCat();return}if(lesson==='phonics'){beginPhonics();return}if(lesson==='body'){beginBody();return}if(lesson==='wants'){beginWants();return}if(lesson==='letters'){beginAlphabet();return}if(!startTownStory())return;audioUnlocked=true;music.start('game');closeModal();const token=++sessionToken;phase='preparing';completed=false;helpCount=0;newXP=0;data.lastPlace=place;save();order=shuffled(Object.keys(places).filter(k=>k!==place)).slice(0,2).concat(place);step=0;discoveryRoom?.reset();boxLid.rotation.x=0;ball.position.copy(places[place].ball);ball.visible=false;
 $('welcome').hidden=true;$('roomTag').hidden=true;$('quest').hidden=false;$('sceneTools').hidden=false;document.body.classList.add('playing');$('playNav').classList.add('active');
 dialogue('An afternoon in the playroom…','Getting ready to play together.');
 await Promise.all([player.userData.ready,rosita.userData.ready]);if(token!==sessionToken||phase!=='preparing')return;
 phase='intro';introElapsed=0;wideView=false;cameraOrbit.yaw=0;cameraOrbit.pitch=0;setCharacterPose(player,'pose');setCharacterPose(rosita,'joy');player.position.set(-1.8,0,2.3);rosita.position.set(1.8,0,2.3);player.rotation.y=Math.PI/2;rosita.rotation.y=-Math.PI/2;ball.visible=true;drawSteps(0);
 $('playControls').hidden=true;$('targetLabel').hidden=true;$('listening').hidden=true;document.body.classList.remove('speaking-turn');$('speakerName').textContent='STORYTIME';dialogue('An afternoon in the playroom…',`${selected} and Rosita are playing catch.`);resize();if(typeof playChapterIntro==='function')playChapterIntro('ball',()=>{ball.visible=false;ball.position.copy(places[place].ball);startSpeaking('question');});
}
function storyText(text){return replaceGuideText(text,guideName);}
function dialogue(title,instruction){$('dialogue').textContent=storyText(title);$('instruction').textContent=storyText(instruction);if($('speakerName').textContent==='ROSITA')$('speakerName').textContent=guideName.toUpperCase();}
function drawSteps(count){$('steps').innerHTML=Array.from({length:lesson==='cat'?CAT_TURNS.length:lesson==='wants'?9:lesson==='letters'?4:5},(_,i)=>`<i class="${i<count?'done':''}"></i>`).join('')}
function startSpeaking(kind){parkGuide();phase=kind==='question'?'ask':'answer';stopInput();beacon.visible=false;$('playControls').hidden=true;$('targetLabel').hidden=true;$('listening').hidden=false;$('parentDot').hidden=true;drawSteps(kind==='question'?0:4);$('speakerName').textContent=kind==='question'?'STORYTELLER':'ROSITA';dialogue(kind==='question'?OPENING_PROMPT:'Where is the ball?',kind==='question'?'Your turn. Ask Rosita for help.':'Tell Rosita where you found it. Take your time.');updateSpeakingControls();}
let oralExchange=null,oralTap='',voiceSetupUsed=false;
const storyTell = id => id===WEATHER.id?WEATHER_TELL:id===KITE_KING.id?KITE_TELL:null;
function currentOralCue(){
 if(storyTell(lesson)){
   if(phase==='easy-show')return storyTell(lesson).prompt;
   if(phase==='campus-say'&&campus?.active?.prompt)return campus.active.prompt;
 }
 const context=campus?.isMuseum?campus.museumStage:
   lesson==='wants'?wantStage:campus?.isCircle&&campus.active?.effect==='paint'?'show':'';
 return oralGuidance(lesson,phase,speakingTarget(),context);
}
function updateSpeakingControls(override){if(!speakingPhase())return;if(typeof syncSpeakingBanner==='function')syncSpeakingBanner();parentApprovalReady=true;$('pronunciationButton').textContent='▶ Hear pronunciation';$('shortPhraseButton').textContent='Skip practice';$('nearbyApprove').textContent=phase==='easy-show'?(storyTell(lesson)?'Parent: finish story':'Finish story'):'Next';$('listening').hidden=false;$('listenTitle').textContent=override||'Your turn — try or skip';$('listenDetail').textContent=override?'Listen, then have a try.':currentOralCue();$('nearbyApprove').disabled=false;$('pronunciationButton').disabled=!!override;$('shortPhraseButton').disabled=!!override;$('modelSentence').hidden=phase==='easy-show'||lesson===KITE_KING.id;$('modelSentence').textContent=phase==='easy-show'?'':'Parent reference: '+speakingTarget();document.body.classList.add('speaking-turn');if(typeof campus!=='undefined'&&campus?.isMuseum&&phase==='campus-say'){$('nearbyApprove').textContent=campus.museumStage==='guess'?'Parent: reveal exhibit':'Next';$('shortPhraseButton').hidden=campus.museumStage==='guess';}else $('shortPhraseButton').hidden=false;if(phase==='phonics-say')updatePhonicsSpeakingUI();if(phase==='easy-show'){$('pronunciationButton').hidden=!storyTell(lesson);$('shortPhraseButton').hidden=true;}else $('pronunciationButton').hidden=false;}

function startExplore(){phase='explore';$('listening').hidden=true;document.body.classList.remove('speaking-turn');$('playControls').hidden=false;$('targetLabel').hidden=false;$('parentDot').hidden=true;lastNear=true;const p=places[order[step]];beacon.position.copy(p.target);beacon.visible=true;drawSteps(step+1);$('speakerName').textContent='ROSITA';dialogue(`Let’s look ${p.prep} the ${p.name}!`,'Walk onto the yellow spot to look. Use the hand only to pick up an item.');$('targetLabel').textContent=`Walk to the ${p.name} ↓`;parkGuide();speak(`Let's look ${p.prep} the ${p.name}!`)}
function interact(){if(!townView&&typeof campus!=='undefined'&&campus?.enabled&&phase==='explore'&&campusNearest?.d<4.6){campusStart(campusNearest.s);return;}if(typeof npcTalk!=='undefined'&&npcTalk)return;if(typeof schoolStoryGate==='function'&&!schoolStoryGate())return;if(typeof selectTaskView==='function')selectTaskView();if(workshop?.active&&workshopToken===sessionToken){interactWorkshop();return;}if(phase==='town-free'){interactTown();return;}if(lesson.startsWith('mac-')){familyInteract();return;}if(lesson==='comparison'){interactParade();return;}if(lesson==='cat'){interactCat();return;}if(lesson==='phonics'){interactPhonics();return}if(lesson==='body'){interactBody();return}if(lesson==='wants'){collectWant();return}if(lesson==='letters'){collectAlphabet();return}if(phase!=='explore'||!$('modalShade').hidden||player.position.distanceTo(places[order[step]].target)>=1.75)return;phase='searching';stopInput();$('playControls').hidden=true;$('targetLabel').hidden=true;beacon.visible=false;const k=order[step];if(k==='box')boxLid.rotation.x=-1.55;const token=sessionToken;discoveryRoom?.search(k,places[k].target);if(step<order.length-1){dialogue('Not here. Let’s keep looking!',`We looked ${places[k].prep} the ${k}.`);speak(`The ball is not ${places[k].prep} the ${k}. Let's keep looking!`,()=>{if(sessionToken!==token||phase!=='searching')return;step++;startExplore()})}else{ball.visible=true;phase='found';cheerHelpers();setCharacterPose(player,'joy');setCharacterPose(rosita,'joy');dialogue('You found the ball!','Now tell Rosita where it is.');speak('You found the ball! Thank you!',()=>{if(sessionToken===token&&phase==='found')startSpeaking('answer')})}}
function parentPanel(){stopInput();let body='';if(speakingPhase()){const expected=speakingTarget();body=`<div class="learning-card"><small>TARGET SENTENCE</small><strong>${expected}</strong></div><p>Your child can try, then tap Hear pronunciation below the scene. She can try or skip each practice. Your child can finish show-and-tell when she is ready.</p><button id="acceptAnswer" class="primary">Parent: accept answer & continue →</button><div class="hint-list"><button id="model" class="secondary">Hear pronunciation</button><button id="shorter" class="secondary">Skip this practice</button></div>`}else if((townSession&&townView)||phase==='home'){body='<p>Leave home whenever you’re ready. After two minutes at home, one sticker is used. A warning appears 30 seconds before. Food and washing keep your friend ready. Play renews at 6:00 a.m. Hong Kong time. A story already in progress can be finished.</p><button id="openJournal" class="secondary">Read my notes</button>';}else if(['landing','chapter'].includes(phase)){body=`<p>Today’s adventure practises <strong>${lesson==='phonics'?'two letter forms, initial sounds and four words':lesson==='body'?'your chosen body-part words':lesson==='wants'?'What do you want? and six food words':lesson==='letters'?'A, a, B, b and four words':'in, on, under'}</strong>. You approve learning targets before each play.</p><button id="openPlan" class="primary">Review today’s adventure →</button><button id="openJournal" class="secondary">Read my notes</button><div class="status-box">Five guided adventures are available. Worksheet uploads and automatic scene creation are not available yet.</div>`}else if(['intro','preparing'].includes(phase)){body=`<p>${lesson==='letters'?'Rosita introduces the four garden deliveries. Your child will identify each letter form, say each word with a or an, and review four words with pictures and spoken prompts.':`The ten-second opening shows ${selected} and Rosita playing catch. When the ball rolls away, the storyteller invites her to ask for help.`}</p>`}else{body=`<p>Help her follow Rosita’s clues. Move using the movement pad, joystick, or arrow keys, then use the hand button near the golden marker.</p><button id="parentHint" class="secondary">Repeat the current clue</button>`}showModal('parent',`${closeHTML}<div class="eyebrow">A MOMENT FOR THE GROWN-UP</div><h2 id="modalTitle">Playing together</h2>${body}<button id="parentStoryPlan" class="secondary">Plan two activities</button><button id="parentShop" class="secondary">Sticker shop & wardrobe</button><button id="parentVocabulary" class="secondary">Vocabulary bank & word sets</button><button id="experienceSettings" class="secondary">Experience & surprise rewards</button><p class="note-caption">${storageOK?'Notes and progress stay in this browser.':'Browser storage unavailable: progress is temporary.'} Live voice is optional. Successful clips can be replayed at the end of this story. Story narration uses an AI-generated American-English voice.</p>${(!townSession||!townView)&&!['home','landing','chapter'].includes(phase)?'<button id="exitAdventure" class="text-button">Leave this adventure</button>':''}`);wireClose();$('parentStoryPlan').onclick=openStoryPlan;$('parentShop').onclick=()=>openShop('shop');$('parentVocabulary').onclick=vocabularyBank;$('experienceSettings').onclick=experiencePanel;$('acceptAnswer')?.addEventListener('click',approveSpeaking);$('model')?.addEventListener('click',()=>giveHint(false));$('shorter')?.addEventListener('click',()=>giveHint(true));$('openPlan')?.addEventListener('click',plan);$('openJournal')?.addEventListener('click',journal);$('parentHint')?.addEventListener('click',()=>{helpCount++;closeModal();repeat()});$('exitAdventure')?.addEventListener('click',()=>{showModal('exit',`${closeHTML}<h2 id="modalTitle">Leave the adventure?</h2><p>XP is awarded when the adventure is finished. Her previous progress will stay safe.</p><button class="primary" id="stay">Keep playing</button><button class="secondary" id="leave">Leave for now</button>`);wireClose();$('stay').onclick=closeModal;$('leave').onclick=home})}
function giveHint(short){demonstratePronunciation(short)}
function acceptAnswer(){if(phase==='campus-say'){campusBeginResult();return;}if(phase==='easy-show'){schoolFinalAccepted=true;phase='rating';ratePanel();return;}if(phase==='workshop-say'){acceptWorkshop();return;}if(phase==='family-say'){familyAccept();return;}if(phase==='parade-say'){acceptParade();return;}if(phase==='cat-say'){catIndex=schoolNextCat(catIndex);routeCat();return;}if(phase==='phonics-say'){acceptPhonics();return}if(phase==='body-say'){acceptBody();return}if(phase==='want-say'){acceptWant();return}if(phase==='alpha-say'){acceptAlphabet();return}if(!speakingPhase())return;const previous=phase;closeModal();$('parentDot').hidden=true;if(previous==='ask'){startExplore()}else{phase='rating';$('listening').hidden=true;document.body.classList.remove('speaking-turn');drawSteps(5);dialogue('You did it. Thank you, friend!','A little adventure, a growing voice.');stopSpeech();rating=helpCount>=3?30:helpCount>0?40:50;ratePanel()}}
function ratePanel(){
 if(schoolShowTell())return;
 storyClock.stop();$('storyLimit').hidden=true;
 const day=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Hong_Kong',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 const playKey=day+':'+lesson;
 const replay=!!data.plays[playKey]||lesson==='ball'&&!!data.plays[day];
 rating=helpCount>=3?30:helpCount?40:50;
 finish(playKey,replay);
}
function finish(playKey,replay){if(completed)return;completed=true;awardStickers(data);if(typeof schoolCompletedStory==='function')schoolCompletedStory();newXP=Math.ceil(rating*(replay?.5:1));data.plays[playKey]=(data.plays[playKey]||0)+1;grantExperience(data,newXP,CHARACTERS.map(c=>c.name));data.journal.unshift({date:new Date().toISOString(),note:'',xp:newXP,stickers:3,sentence:lessonSummary(),lesson,rating,character:selected,words:sessionWords(),bodyResults:lesson==='body'?structuredClone(bodyResults):undefined,phonics:lesson==='phonics'?phonicsJournal():undefined});if(['letters','wants','body','phonics'].includes(lesson)){data.pendingWordSaves=[...new Set([...(data.pendingWordSaves||[]),...(lesson==='phonics'?(safariSession?[...SAFARI_WORDS]:phonicsWords(phonicsPair)):lesson==='body'?bodyOrder.map(m=>m.word):lesson==='wants'?WANT_ITEMS:ALPHABET_STEPS.map(item=>item.word))])];data.wordSaveBatch=[...data.pendingWordSaves];}save();updateProgress();townStoryActive=false;phase='reward';rewardPanel()}
function rewardPanel(){const entry=data.journal[0];showModal('reward',`<div class="reward"><div class="eyebrow" style="justify-content:center">A LITTLE BRAVER. A LITTLE PROUDER.</div><h2 id="modalTitle" style="margin-right:0">Wonderful playing, ${selected||'friend'}!</h2><div class="sticker-prize"><div class="earned-stickers">${[0,1,2].map(i=>`<span style="--sticker-delay:${i*.14}s">${stickerSVG()}</span>`).join('')}</div><strong>+3 Elmo golden stickers!</strong><small>You have ${data.stickers} to spend in the shop.</small></div><div class="big-xp">+${newXP} <small>XP</small></div><p>${lesson==='phonics'?'You matched four pictures and words<br>and shared your favourite picture!':lesson==='body'?'You explored the park, helped your friends,<br>and got the dance show ready!':lesson==='wants'?'You helped Baby find something to eat<br>and talked about your choices.':lesson==='letters'?'You helped three garden surprises<br>find their letter houses.':lesson===KITE_KING.id?KITE_KING.ending:lesson===WEATHER.id?WEATHER.ending:lesson===STATIONERY.id?'You made art and a sticker poster<br>and told Pip about your work.':'You and Rosita found the ball<br>and used your voice to tell her where.'}</p><div class="learning-card"><small>WHAT WE PRACTISED</small><strong>${lessonSummary()}</strong></div><details class="reward-note"><summary>Add a parent note</summary><textarea id="rewardParentNote" aria-label="Parent note" maxlength="3000"></textarea></details><button id="rewardShop" class="secondary">Visit the sticker shop ♡</button><button id="rewardNext" class="primary">${['letters','wants','body','phonics'].includes(lesson)?`Save my ${lesson==='body'?bodyWords.length:lesson==='wants'?'six':'four'} words →`:data.pendingRewards?'Three mystery boxes are waiting! ✦':'Return to town'}</button></div>`);const note=$('rewardParentNote');note.value=entry?.note||'';note.onchange=()=>{if(entry){entry.note=note.value.trim();save();}};$('rewardShop').onclick=()=>openShop('shop');$('rewardNext').onclick=()=>['letters','wants','body','phonics'].includes(lesson)?memoryCards():data.pendingRewards?unlockPanel():home()}
function home(){if(typeof schoolAfterReward==='function'&&typeof dailyLife!=='undefined'&&['continue','night','done'].includes(dailyLife.state.stage)){schoolAfterReward();return;}if(townSession){returnFromStory();return;}showLanding()}
function friends({startAtHouse=false,startAtPark=false}={}){const unlocked=availableCharacters();showModal('friends',`${closeHTML}<div class="eyebrow">PICK YOUR ADVENTURE FRIEND</div><h2 id="modalTitle">Who would you like to be?</h2><p>All ${unlocked.length} unlocked friends are ready to play. Choose any one.</p><div class="friend-grid">${unlocked.map(c=>`<button class="friend-tile ${selected===c.name?'chosen':''}" data-friend="${c.name}" aria-pressed="${selected===c.name}"><img alt="${c.name}" src="${portraits[c.name]}"><strong>${c.name}</strong><small>${selected===c.name?'Playing as this friend':'Choose this friend'}</small></button>`).join('')}</div><p class="note-caption">More surprise friends join you as you level up.</p>`,true);wireClose();document.querySelectorAll('[data-friend]').forEach(b=>b.onclick=()=>{if((startAtHouse||startAtPark)&&!ensureWorld()){
 closeModal();toast('The 3D house needs a browser with WebGL enabled.');return;
 }
 setPlayer(b.dataset.friend);
 if(startAtPark)enterFamilyPark(true);
 else if(startAtHouse)enterTownSession();
 else{closeModal();toast(`${selected} is ready to play!`);}})}
function journal(){openJournal();}
function repeat(){if(speakingPhase()){if(speechActive)return;oralTap=dockedVoiceKey();oralExchange=null;livePractice.releasePrepared();livePractice.cancel();syncLivePractice();return;}if(workshop?.active&&workshopToken===sessionToken){speak(phase==='workshop-say'?workshopSpeaking:workshop.config.title+'. '+(workshop.index===0?'Pick up the '+workshop.config.tool:workshop.index===1?workshop.config.action:'Talk to Pip'));return;}if(lesson==='wants'&&phase==='explore'){speak(wantMode==='deliver'?'Carry your food to Baby.':wantIndex<2?'Choose a food from the fridge or table.':'Find the milk.');return;}if(phase==='family-gallery-intro'){playFamilyGalleryIntroLine();return;}if(lesson.startsWith('mac-')&&lesson===FAMILY_GALLERY.id&&phase==='explore'&&familyGalleryWorld.photoReady){speak('Ready? Tap Take photo and ask for a smile.');return;}if(lesson===TRANSPORTATION.id&&transportationWorld?.choosing){speak(transportationWorld.current.prompt);return;}if(storyTell(lesson)&&phase==='explore'){speak(VISIT_LINES.next[campus?.completed.size||0]);return;}if(lesson.startsWith('mac-')&&phase==='explore'){speak(familyStory.beats[familyIndex].clue);return;}if(lesson==='comparison'&&phase==='explore'){speak(paradePrompt);return;}if(lesson==='cat'&&phase==='explore'){speak(CAT_TURNS[catIndex].prompt);return;}if(lesson==='phonics'&&['explore','phonics-detail','phonics-intro'].includes(phase)){speak(phonicsPrompt(currentPhonicsTask()));return;}if(lesson==='body'&&phase==='explore'){speak(bodyReturning?'Walk to the dance stage.':`Walk to ${bodyWorld.stations[currentBodyMission().actorIndex].spec.name}. ${missionQuestion(currentBodyMission())}`);return}if(lesson==='body'&&phase==='body-find'){speak(missionQuestion(currentBodyMission()));return}if(lesson==='wants'&&['want-find','want-response','want-preference'].includes(phase)){speak(phase==='want-find'?`Find the ${WANT_ITEMS[wantIndex]}.`:phase==='want-response'?wantAnswer(WANT_ITEMS[wantIndex]):'What do you want?');return}if(['vocab-review','vocab-feedback'].includes(phase)){speak(reviewOrder[reviewIndex]);return}if(speakingPhase()){updateSpeakingControls('Listen to the instruction…');const token=sessionToken;speak($('dialogue').textContent,()=>{if(token!==sessionToken||!speakingPhase())return;updateSpeakingControls();})}else speak($('dialogue').textContent)}
$('startButton').onclick=enterTownSession;$('actionButton').onclick=interact;$('repeatButton').onclick=repeat;$('parentButton').onclick=parentPanel;$('friendsNav').onclick=friends;$('journalNav').onclick=journal;$('playNav').onclick=()=>{if(townView&&phase==='town-free')openTownMap();else if(phase==='home')closeModal();else toast('You’re in an adventure. Open Parent to leave the adventure.')};document.querySelector('.brand').onclick=e=>{e.preventDefault();if(phase==='home'&&!townSession)showLanding();else parentPanel()};$('soundButton').onclick=()=>{sound=!sound;$('soundButton').textContent=sound?'♫ Sound on':'♫ Sound off';if(!sound){stopSpeech(true);parkSession?.slideSound?.pause();}};
$('modalShade').addEventListener('click',e=>{if(e.target===$('modalShade')&&['shop','wardrobe'].includes(modalKind)){closeShop();return}if(e.target===$('modalShade')&&['parent','plan','friends','journal','exit'].includes(modalKind))closeModal()});
window.addEventListener('pagehide',()=>{music.stop();stopSpeech()});document.addEventListener('visibilitychange',()=>{if(document.hidden){music.stop();stopInput()}else if(audioUnlocked&&phase!=='town-night')music.start(currentMusicScene())});
document.addEventListener('keydown',e=>{if(e.key!=='Tab'||$('modalShade').hidden)return;const nodes=[...$('modal').querySelectorAll('button:not([disabled]),textarea,input,select,a[href]')].filter(el=>!el.hidden);if(!nodes.length)return;const first=nodes[0],last=nodes.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}});

// Visible keyboard pad supports press-and-hold and simultaneous touch directions.
for(const button of document.querySelectorAll('[data-direction]')){
 let pointer=null;
 const direction=button.dataset.direction;
 const release=event=>{
  if(event.pointerId!==pointer)return;
  pointer=null;
  movementActions.release(direction,performance.now(),'pad',{cancel:event.type!=='pointerup'});
  padDirections.delete(direction);
  if(!keyboardDirections.has(direction))keys.delete(direction);
  button.classList.remove('pressed');
 };
 button.addEventListener('pointerdown',event=>{
  event.preventDefault();
  if(pointer!==null&&keys.has(direction))return;
  pointer=event.pointerId;
  button.setPointerCapture(pointer);
  padDirections.add(direction);keys.add(direction);
  movementActions.press(direction,performance.now(),'pad');
  button.classList.add('pressed');
 });
 for(const event of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(event,release);
}

$('controlToggle').onclick=()=>{stopInput();const useJoystick=$('joystick').hidden;$('joystick').hidden=!useJoystick;$('directionPad').hidden=useJoystick;$('controlToggle').textContent=useJoystick?'▦ Keyboard pad':'◉ Joystick'};
$('cameraButton').onclick=()=>{wideView=!wideView;cameraOrbit.yaw=0;cameraOrbit.pitch=0;$('cameraButton').textContent=wideView?'⊙ Follow view':'↔ Room view'};
$('expandButton').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();resize()}catch{toast('For a bigger view, turn your tablet sideways.')}};

const gardenIntro={
 scene:null,tried:false,paused:false,time:0,last:0,frame:-1,shown:false,musicAttempted:false,
 reduced:matchMedia('(prefers-reduced-motion: reduce)')
};
function revealGarden(){
 if(gardenIntro.shown)return;
 gardenIntro.shown=true;
 $('frontPage').classList.remove('garden-intro-pending');
 $('gardenTitle').inert=false;
 $('gardenTools').inert=false;
}
function initGarden(){
 if(gardenIntro.tried)return;
 gardenIntro.tried=true;
 try{
  gardenIntro.scene=new GardenOpening($('gardenCanvas'));
 }catch(error){
  console.warn('3D garden unavailable',error);
  revealGarden();
 }
}
function tickGarden(now){
 requestAnimationFrame(tickGarden);
 const delta=gardenIntro.last?Math.min((now-gardenIntro.last)/1000,.25):0;
 gardenIntro.last=now;
 if(phase!=='landing'||document.hidden||!$('modalShade').hidden||document.body.classList.contains('boot-intro'))return;
 if(!gardenIntro.musicAttempted){
  gardenIntro.musicAttempted=true;
  if(data.musicEnabled!==false)startGardenMusic();
 }
 initGarden();
 const still=gardenIntro.reduced.matches;
 if(!gardenIntro.paused&&!still)gardenIntro.time+=delta;
 const time=still?3.45:gardenIntro.time;
 if(still||time>=OPENING_REVEAL_SECONDS)revealGarden();
 $('gardenPause').hidden=!gardenIntro.shown||still||!gardenIntro.scene;
 const frame=Math.floor(time*30);
 const canvas=$('gardenCanvas');
 const scene=gardenIntro.scene;
 if(!scene)return;
 if(frame!==gardenIntro.frame||scene.width!==canvas.clientWidth||scene.height!==canvas.clientHeight){
  gardenIntro.frame=frame;
  try{scene.render(Math.min(8.4,time),time);}
  catch(error){console.warn('3D garden stopped',error);gardenIntro.scene=null;revealGarden();}
 }
}
function returnToGarden(){
 revealGarden();
 $('frontStart').focus();
}
function resetWorld(){if(typeof ballPass!=='undefined')clearBallPass();stopVideoGallery();stopSafari();if(typeof npcTalk!=='undefined'&&npcTalk)closeNeighbourTalk();if(typeof storyFestival!=='undefined')storyFestival?.stop();if(typeof stepClock!=='undefined')stepClock.clear();if(typeof chapterIntro!=='undefined')chapterIntro?.stop();introContinue=null;workshop?.stop();if(alphaCarried){alphaCarried.removeFromParent();alphaCarried=null;}alphaDelivering=false;if(!worldInitialized)return;beacon.visible=false;ball.visible=false;boxLid.rotation.x=0;player.position.set(-1,0,2);parkGuide();setCharacterPose(player,'file');setCharacterPose(rosita,'file')}
function showLanding(){if(typeof familyPark!=='undefined')leaveParkScene();storyClock.stop();showNarrationNote();if(typeof ballPass!=='undefined')clearBallPass();if(typeof quietRoutine!=='undefined'){endQuietRoutine();quietEffects?.hide();}if(typeof livePractice!=='undefined')livePractice.reset();stopSafari();document.body.classList.remove('cinematic-intro');$('introCaption').hidden=true;if($('lifeHUD'))$('lifeHUD').hidden=true;phonicsWorld?.clearCargo();document.body.classList.remove('body-missions','phonics-missions');$('bodyMissionTools').hidden=true;parentApprovalReady=false;document.body.classList.remove('speaking-turn');if(audioUnlocked)music.start('garden');else music.stop();sessionToken++;stopSpeech();stopInput();closeModal();resetWorld();phase='landing';selected=null;if(player)player.visible=false;completed=false;document.body.classList.remove('playing','chapter','story-learning');document.body.classList.add('landing');$('frontPage').hidden=false;$('chapterPage').hidden=true;$('sceneTools').hidden=true;$('parentDot').hidden=true;updateProgress();returnToGarden()}
function showChapter(){if(audioUnlocked)music.start('front');selected=null;if(player)player.visible=false;showLessonPicker();return;}
function openCharacterSelect(){document.body.classList.remove('body-missions','phonics-missions');$('bodyMissionTools').hidden=true;selected=null;if(player)player.visible=false;stopSpeech();phase='home';document.body.classList.remove('landing','chapter','playing','story-learning');$('frontPage').hidden=true;$('chapterPage').hidden=true;closeModal();$('welcome').hidden=false;$('roomTag').hidden=false;$('quest').hidden=true;clearLearningTray();$('playControls').hidden=true;$('targetLabel').hidden=true;$('listening').hidden=true;document.body.classList.remove('speaking-turn');$('sceneTools').hidden=true;const ready=ensureWorld();renderChoices();if(ready){resetWorld();previewTownHouse();resize();$('chooseCharacter').focus()}updateProgress()}
$('frontPark').onclick=()=>{startWelcomeMusic();friends({startAtPark:true});};
$('parkHome').onclick=finishFamilyPark;
$('frontStart').onclick=startTownPicker;$('chapterContinue').onclick=openCharacterSelect;$('chapterBack').onclick=showLanding;$('selectionBack').onclick=showLanding;
$('frontParent').onclick=()=>{stopSpeech();parentPanel()};
if(!gardenIntro.reduced.matches){
 $('frontPage').classList.add('garden-intro-pending');
 $('gardenTitle').inert=true;
 $('gardenTools').inert=true;
}
$('gardenPause').onclick=()=>{
 gardenIntro.paused=!gardenIntro.paused;
 if(gardenIntro.paused)music.stop();
 else if(data.musicEnabled!==false)startGardenMusic();
 $('gardenPause').textContent=gardenIntro.paused?'Resume garden':'Pause garden';
 $('gardenPause').setAttribute('aria-pressed',String(gardenIntro.paused));
};
requestAnimationFrame(tickGarden);

function applyCameraOrbit(position,target,orbit,maxPhi=1.38){const offset=position.clone().sub(target),spherical=new THREE.Spherical().setFromVector3(offset);spherical.radius*=orbit.zoom??1;spherical.theta+=orbit.yaw;spherical.phi=THREE.MathUtils.clamp(spherical.phi+orbit.pitch,.34,maxPhi);position.copy(target).add(new THREE.Vector3().setFromSpherical(spherical));return position;}
function storyTaskFocus(){if(!townView&&typeof storyFestival!=='undefined'&&storyFestival?.inspection)return storyFestival.inspection.focus;if(!townView&&typeof campus!=='undefined'&&campus?.enabled){if(campus.isCircle)return {key:'circle-'+campus.completed.size,point:new THREE.Vector3(0,1.5,-1),approach:new THREE.Vector3(0,0,4.5),width:10,height:3.8,force:true,hold:true,subjects:[...campus.classroom.students,...campus.classroom.cases.map(c=>c.g)]};if(lesson==='comparison')return {key:'magic-'+campus.completed.size,point:new THREE.Vector3(0,1,-12),approach:new THREE.Vector3(-5,0,-7),width:12,height:5,force:true,hold:true,subjects:[rosita,...(campus.active?[campus.active.model]:[])]};if(campus.active||campus.foodSelecting||campus.pending)return campus.focus();return null;}
 if(townView||['landing','chapter','home','intro','chapter-intro','family-gallery-intro','family-end','town-travel','rating','reward','body-show','parade-watch','parade-finale'].includes(phase))return null;
 const make=(key,point,approach,options={})=>({key:lesson+':'+key,point:point.clone(),approach:approach?.clone(),width:1.7,height:2,force:phase!=='explore',hold:phase==='explore',...options});
 const objectPoint=(object,y=0)=>object.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0,y,0));
 if(workshop?.active&&workshopToken===sessionToken){
  const approach=workshop.target(),object=workshop.index===0?workshop.tool:workshop.index===1?workshop.station:workshop.pip;
  return make('workshop-'+workshop.index,object?objectPoint(object,workshop.index===2?1.3:.8):approach.clone().setY(1.1),approach,{width:2.8,height:2.8,subjects:workshop.index===2?[workshop.pip]:[]});
 }
 if(lesson==='wants'&&['explore','want-say','want-response','want-preference'].includes(phase)){
  if(phase==='explore'&&wantMode==='choose'){
   const approach=wantTarget(),fridge=approach.x>0;
   return make(fridge?'fridge':'table',new THREE.Vector3(fridge?3.1:-3.6,fridge?1.8:1.35,fridge?-4.5:.35),approach,{width:fridge?3.2:5.2,height:fridge?3.6:1.5,indoor:true,hold:true,frontView:fridge,maxAngle:fridge?.35:1.12,elevation:fridge?1.1:undefined});
  }
  if(phase==='want-say'&&wantStage==='name')return make('picked-'+wantPicked,player.position.clone().add(new THREE.Vector3(.5,1.4,.3)),player.position,{width:1.5,height:1.5,indoor:true});
  return make('baby',new THREE.Vector3(4.9,2,.9),new THREE.Vector3(4.7,0,2.5),{width:3.4,height:3,indoor:true,subjects:[wantWorld.baby]});
 }
 if(lesson===STATIONERY.id&&['explore','family-action','family-say'].includes(phase)){
  const station=stationeryWorld.current.station,object=stationeryWorld.hitObjects[station]?.[0];
  return make('stationery-'+station,object?objectPoint(object,.35):stationeryWorld.target().setY(1.2),stationeryWorld.target(),{authored:phase!=='explore',indoor:true,width:station.startsWith('sticker-')?5.5:2.5,height:station.startsWith('sticker-')?3.4:2.4,maxAngle:.7,subjects:[station==='rug'||station==='show'?stationeryWorld.pip.node:['teacher','student'].includes(station)?stationeryWorld.clover.node:null]});
 }
 if(lesson===TRANSPORTATION.id){
  if(!['explore','family-action','family-say'].includes(phase))return null;
  const toy=phase==='explore'?transportationWorld.nearestPickup(player.position):transportationWorld.current;
  return toy?make('vehicle-'+toy.word,new THREE.Vector3(toy.x,.9,toy.z),new THREE.Vector3(toy.x,0,toy.z+1.26),{width:2.6,height:2}):null;
 }
 if(lesson===FAMILY_GALLERY.id){
  if(!['explore','family-action','family-say'].includes(phase))return null;
  return make('gallery-'+familyIndex,familyGalleryWorld.cameraFocus(phase==='family-say')||familyGalleryWorld.target().add(new THREE.Vector3(0,1.8,-.6)),familyGalleryWorld.target(),{width:2.8,height:3.5,subjects:[familyGalleryWorld.relative?.person]});
 }
 if(lesson==='body'&&['explore','body-find','body-say'].includes(phase)){
  if(bodyReturning)return null;
  const m=currentBodyMission(),a=bodyWorld.stations[m.actorIndex].actor,detail=phase!=='explore';
  return make('body-'+bodyIndex+(detail?'-detail':''),detail?bodyWorld.cameraPose(m,bodyCloseView).target:objectPoint(a,1.6),bodyMissionTarget(),{authored:detail,width:bodyCloseView?.4:1.7,height:bodyCloseView?.4:2.5,maxAngle:.65,subjects:[a]});
 }
 if(lesson==='phonics'&&['explore','phonics-detail','phonics-say'].includes(phase)){
  if(phonicsCardViewing&&phonicsWorld.life.holder)return make('card',objectPoint(phonicsWorld.life.card||phonicsWorld.life.holder.actor,phonicsWorld.life.card?0:2.7),null,{force:true,authored:true,exactFocus:true,width:3,height:1.3,maxAngle:.45,subjects:[phonicsWorld.life.holder.actor]});
  const candidates=phonicsWorld.eligible(currentPhonicsTask()),nearest=candidates.reduce((a,e)=>!a||player.position.distanceTo(e.approach)<player.position.distanceTo(a.approach)?e:a,null);
  const entity=phonicsFocusEntity||nearest;if(!entity)return null;
  return make('phonics-'+entity.word,objectPoint(entity.root,.85),entity.approach,{authored:phase==='phonics-detail',width:1.3,height:1.6,maxAngle:.8});
 }
 if(lesson==='letters'&&['explore','alpha-say'].includes(phase)){
  const item=alphaSteps[alphaIndex],target=alphaDelivering?new THREE.Vector3(['apple','ant'].includes(item.word)?-3:3,1.4,-4):new THREE.Vector3(item.x,1.3,item.z);
  return make('letter-'+alphaIndex+'-'+alphaDelivering,target,alphaTarget(),{width:2,height:2.4});
 }
 if(lesson==='cat'&&['explore','cat-search','cat-say'].includes(phase)){
  const target=catTarget(),place=CAT_TURNS[catIndex]?.place,point=catWorld.revealed&&catWorld.cat.visible?objectPoint(catWorld.cat,.55):target.clone().add(new THREE.Vector3(0,place==='bed'?.3:.85,-.35));return make('cat-'+catIndex,point,target,{indoor:true,width:2.6,height:2.2,elevation:place==='bed'?.8:undefined,subjects:phase==='cat-search'?[catWorld.dog]:[]});
 }
 if(lesson==='comparison'&&['explore','parade-say'].includes(phase)){
  const target=paradeTarget();return make('toy-'+paradeMode+'-'+paradeTurn,target.clone().add(new THREE.Vector3(0,1,-.5)),target,{indoor:true,width:3,height:2.8});
 }
 if(lesson===RABBIT_STORY.id&&['explore','family-action','family-say'].includes(phase)){
  const target=rabbitWorld.target(),index=familyIndex;
  let point=target.clone().add(new THREE.Vector3(0,1,-.5)),width=3,height=2.8;
  const object=index<=2?rabbitWorld.plant:index<=5?rabbitWorld.tableGift:[7,9].includes(index)?rabbitWorld.rabbit:index===8?rabbitWorld.cat:index===10?rabbitWorld.fish:index===11?rabbitWorld.grass:index===12?rabbitWorld.bird:[15,16].includes(index)?rabbitWorld.grandma:index===18?rabbitWorld.grandmaInside:null;
  if(object)point=objectPoint(object,[7,9,15,16,18].includes(index)?1.1:.5);
  if([13,14].includes(index)){point.set(0,2.2,-.45);width=3.8;height=4.6;}
  if(index===20){point.set(3,1.25,0);width=4.6;}
  if(index===21){point.set(2,1.2,-1);width=6;}
  return make('rabbit-'+index,point,target,{width,height,indoor:['home','inside'].includes(rabbitWorld.current.scene),subjects:[object,...([15,16,17,18,20,21].includes(index)?[rabbitWorld.rabbit,rabbitWorld.grandma,rabbitWorld.grandmaInside]:[])]});
 }
 if(lesson.startsWith('mac-')&&['explore','family-say'].includes(phase)){
  const target=familyTarget();return make('story-'+familyIndex,target.clone().add(new THREE.Vector3(0,1,-.4)),target,{width:2.8,height:2.8});
 }
 if(lesson==='ball'&&['explore','found','answer'].includes(phase)){
  const key=phase==='explore'?order[step]:place,item=places[key];if(!item)return null;
  return make('ball-'+key,item.ball.clone(),item.target,{width:1.8,height:1.8,indoor:true,elevation:item.prep==='under'?.7:undefined});
 }
 return null;
}
function frameStoryTask(dt,focus){
 if(cameraOrbit.manual){taskCamera.clear();return false;}
 if(!$('modalShade').hidden||document.hidden||(cameraDrag&&!cameraDrag.manual)){cameraGoal.copy(camera.position);lookGoal.copy(lookCurrent);return false;}
 const moving=!!schoolMove||Math.hypot(joy.x,joy.y)>.1||['a','s','d','arrowup','arrowdown','arrowleft','arrowright'].some(key=>keys.has(key));
 return taskCamera.frame(dt,{focus,player,camera,position:cameraGoal,look:lookGoal,moving,dragging:!!cameraDrag,paused:!$('modalShade').hidden||document.hidden,occluders:taskObstructors(focus),currentLook:lookCurrent,phase});
}
function taskObstructors(focus){
 if(!focus)return [];
 const actors=[player,rosita,...ambientHelpers];
 if(workshop?.active&&workshopToken===sessionToken)actors.push(workshop.pip);
 if(lesson==='cat')actors.push(catWorld.dog);
 if(lesson==='wants')actors.push(wantWorld.baby,wantWorld.caregiver);
 if(lesson==='body')actors.push(...bodyWorld.stations.map(s=>s.actor));
 if(lesson==='phonics')actors.push(...(phonicsWorld.life.agents||[]).map(a=>a.actor));
 if(lesson===STATIONERY.id)actors.push(stationeryWorld.pip.node,stationeryWorld.clover.node);
 if(lesson===RABBIT_STORY.id)actors.push(rabbitWorld.rabbit,rabbitWorld.grandma,rabbitWorld.grandmaInside,rabbitWorld.cat,rabbitWorld.fish,rabbitWorld.bird);
 return [...new Set(actors)].filter(actor=>{
  if(!actor||focus.subjects?.includes(actor))return false;
  for(let node=actor;node;node=node.parent)if(!node.visible)return false;
  return true;
 });
}
function renderStoryTask(){renderer.render(scene,camera);}
function selectTaskView(){
 if(townView||!$('modalShade').hidden)return;
 const focus=storyTaskFocus();if(!focus)return;
 if(focus.approach&&player.position.clone().setY(0).distanceTo(focus.approach.clone().setY(0))>=2.2)return;
 taskCamera.select(focus);
}
function tapTaskMarker(x,y){
 if(phase!=='explore'||!beacon?.visible)return false;
 const rect=renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();
 ray.setFromCamera(new THREE.Vector2((x-rect.left)/rect.width*2-1,-(y-rect.top)/rect.height*2+1),camera);
 if(!ray.intersectObject(beacon,true).length)return false;
 const focus=storyTaskFocus();if(!focus?.approach)return false;if(player.position.clone().setY(0).distanceTo(focus.approach.clone().setY(0))>=1.75){stopInput();schoolMove={kind:'story',to:focus.approach.clone().setY(0),start:player.position.clone(),elapsed:0,interact:true};return true;}
 interact();return true;
}
function tickAutoCamera(dt){
 if(cameraOrbit.manual||townView==='town')return;
 const protectedView=townView==='park'||(typeof storyFestival!=='undefined'&&storyFestival?.root.visible)||(typeof taskCamera!=='undefined'&&taskCamera.active)||speakingPhase()||!['town-free','explore','family-action','cat-find'].includes(phase)||
  ((lesson===TRANSPORTATION.id||lesson===STATIONERY.id)&&phase==='family-action')||
  (lesson===FAMILY_GALLERY.id&&phase==='family-action')||
  (lesson==='phonics'&&phonicsCardViewing);
 autoCamera.tick(dt,cameraOrbit,{active:$('modalShade').hidden&&!document.hidden,
  protectedView,dragging:!!cameraDrag,reduced:reducedTownMotion.matches});
}
function setupCameraDrag(){
 const canvas=renderer.domElement;
 let mini=false;
 const orbit=()=>townView==='town'?townOrbit:cameraOrbit;
 const gestures=bindSceneGestures(canvas,{
  enabled:()=> $('modalShade').hidden&&!['landing','chapter','town-travel','town-night'].includes(phase)&&
   (phase!=='home-resting'||['toilet','bath'].includes(quietRoutine?.kind)),
  manual:()=>{orbit().manual=true;if(townView!=='town'){autoCamera.manual();taskCamera.manual();}},
  rotate:(dx,dy)=>{const o=orbit();o.yaw-=dx*.006;o.pitch=THREE.MathUtils.clamp(o.pitch-dy*.004,-.9,.8);},
  zoom:ratio=>{const o=orbit();o.zoom=THREE.MathUtils.clamp(o.zoom*ratio,.4,2);},
  claim:event=>{mini=!!npcTalk?.mini;if(mini){miniPointer('down',event);return true;}return campusPointer('down',event);},
  claimEvent:(kind,event)=>{if(mini)miniPointer(kind,event);else campusPointer(kind,event);},
  tap:(x,y)=>{if(townView==='park'){tapFamilyPark(x,y);return;}if(tapHallFeature(x,y))return;if(typeof tapCampPlay==='function'&&tapCampPlay(x,y))return;if(typeof tapStarterFurniture==='function'&&tapStarterFurniture(x,y))return;if(tapRoomDoor(x,y))return;if(insideHomeRoom()){if(typeof tapReadingCupboard==='function'&&tapReadingCupboard(x,y))return;if(typeof tapBathFixture==='function')tapBathFixture(x,y);return;}if(tapNeighbour(x,y))return;if(townView==='house'&&phase==='town-free'&&tapHouseToy(x,y))return;if(typeof schoolTap==='function'&&schoolTap(x,y))return;
   if(typeof campusTap==='function'&&campusTap(x,y))return;
   if(typeof tapTaskMarker==='function'&&tapTaskMarker(x,y))return;
   if(townView==='house'&&phase==='town-free'){tapHouseToy(x,y);return;}
   if(lesson==='wants'&&phase==='explore'&&wantMode==='choose')tapWantFood(x,y);
   if(lesson==='phonics'&&['explore','phonics-detail'].includes(phase))tapPhonicsWorld(x,y);
   if(lesson==='comparison')paradeTap(x,y);
   if(lesson===STATIONERY.id&&phase==='explore'&&!townView)tapStationery(x,y);
   if(lesson==='body'&&phase==='body-find')tapBodyPart(x,y);
  }
 });
 window.addEventListener('blur',()=>{gestures.reset();cameraDrag=null;});
}
$('resetCamera').onclick=()=>{if(townView==='town'){Object.assign(townOrbit,{yaw:0,pitch:0,zoom:1,manual:false});return;}cameraOrbit.manual=false;taskCamera.manualLock=false;cameraOrbit.zoom=1;cameraOrbit.yaw=0;cameraOrbit.pitch=0;wideView=false;$('cameraButton').textContent='↔ Room view'};
$('inGameCharacters').onclick=friends;

function showLessonPicker(){showNarrationNote();stopSpeech();stopInput();closeModal();phase='chapter';document.body.classList.remove('landing','playing','learning','story-learning');document.body.classList.add('chapter');$('frontPage').hidden=true;$('chapterPage').hidden=false;$('chapterPage').innerHTML=`<button id="pickerBack" class="chapter-back">← Back to the garden</button><div class="lesson-hub"><span class="chapter-number">CHOOSE AN ADVENTURE</span><h1 id="chapterTitle">A little world<br>of <em>discovery.</em></h1><div class="lesson-grid"><button data-lesson="ball"><span class="lesson-symbol red-ball-symbol"></span><small>CHAPTER 01 · THE PLAYROOM</small><strong>Can you find<br>the ball?</strong><p>Explore in, on, and under.<br>Ask a question. Tell the story.</p><span>Let’s explore →</span></button><button data-lesson="letters"><span class="lesson-symbol alphabet-symbol">Aa <i>Bb</i></span><small>CHAPTER 02 · VOCABULARY GAME</small><strong>The A a & B b<br>Garden</strong><p>Four letter forms. Four little surprises.<br>Find, say, and remember.</p><span>Let’s discover →</span></button><button data-lesson="wants"><span class="lesson-symbol want-symbol">${wordPicture('milk')}</span><small>CHAPTER 03 · STORY GAME · 5 MIN</small><strong>What do<br>you want?</strong><p>A baby brother. Six little ideas.<br>Listen, ask, and tell the story.</p><span>Let’s help Rosita →</span></button><button data-lesson="body"><span class="lesson-symbol alphabet-symbol">♫</span><small>CHAPTER 04 · MOVE & SAY · 3–5 MIN</small><strong>Body<br>Boogie!</strong><p>Choose today’s body words.<br>Find, say, move, and dance.</p><span>Let’s dance →</span></button><button data-lesson="cat"><span class="lesson-symbol">🐈</span><small>CHAPTER 06 · STORY GAME</small><strong>Can you see<br>the cat?</strong><p>Look under, on, and in.<br>Find Cat with a friendly dog.</p><span>Let’s find Cat →</span></button><button data-lesson="phonics"><span class="lesson-symbol alphabet-symbol">♪ Aa</span><small>CHAPTER 05 · PHONICS · 5 MIN</small><strong>Sound Safari<br>Parade</strong><p>Two surprise letters. Roaming animal friends.<br>Find by sound, then follow the cards.</p><span>Let’s start the parade →</span></button><button data-lesson="comparison"><span class="lesson-symbol">🐢</span><small>CHAPTER 07 · COMPARISON</small><strong>Abby’s Toy<br>Parade</strong><p>Wind up two toy animals and describe your parade star.</p><span>Play with the toys →</span></button></div></div>`;$('pickerBack').onclick=showLanding;document.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>showChapterTitle(b.dataset.lesson));familyPicker();refreshFamilyShelf();}
function showChapterTitle(id){lesson=id;if(id==='phonics'){phonicsTitle(true);return}if(id==='body'){bodyTitle();return}selected=null;if(player)player.visible=false;const info=LESSONS[id];$('chapterPage').innerHTML=`<button id="titleBack" class="chapter-back">← Choose another adventure</button><div class="chapter-spark spark-one">✦</div><div class="chapter-content"><span class="chapter-number">CHAPTER ${info.number}</span><p class="chapter-kicker">${info.setting.toUpperCase()}${info.type==='vocabulary'?' · VOCABULARY GAME':''}</p><h1 id="chapterTitle">${id.startsWith('mac-')?escapeHTML(info.title):id==='comparison'?'Comparison<br><em>Abby’s Toy Parade</em>':id==='cat'?'Can you see<br><em>the cat?</em>':id==='wants'?'What do<br><em>you want?</em>':id==='ball'?'Can you find<br><em>the ball?</em>':'The A a & B b<br><em>Garden</em>'}</h1><p>${id.startsWith('mac-')?escapeHTML(familyShelf.get(id).intro):id==='comparison'?'Open the toy chest, start two animal acts, and introduce your favorite toy.':id==='cat'?'A playful cat is hiding in the house. Walk, look, ask, and tell your friend where Cat is.':id==='wants'?'Help a friend find what the baby wants.<br>Six food words. Questions, choices, and a happy ending.':id==='ball'?'One missing ball. Three little clues.<br>A question only you can ask.':'Help the friends deliver four garden surprises.<br>Apple, ant, ball, and butterfly.'}</p><div class="chapter-targets">${info.targets.slice(0,id==='ball'?3:id==='wants'?6:4).map(t=>`<span>${t}</span>`).join('')}</div><button id="chapterContinue" class="front-start">Choose your friend <span>→</span></button><small>${id==='wants'?'About five minutes, with extra speaking time.':'Choose your own character.'} A grown-up can help.</small></div>`;$('titleBack').onclick=showChapter;$('chapterContinue').onclick=openCharacterSelect;$('chapterContinue').focus();}
function labelBoard(text,x,y,z,width,parent){const board=createHouseLabel(text,width,{height:.38,compact:true});board.position.set(x,y,z);parent.add(board);return board;}

function rod(c,a,b,r,parent){const start=new THREE.Vector3(...a),end=new THREE.Vector3(...b),delta=end.clone().sub(start),object=mesh(new THREE.CylinderGeometry(r,r,delta.length(),10),c,0,0,0,1,1,1,parent);object.position.copy(start).add(end).multiplyScalar(.5);object.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());return object;}
function buildGarden(){garden=new THREE.Group();garden.visible=false;scene.add(garden);cyl(0xa7c681,0,-.12,0,11,.2,garden);for(let z=-4;z<8;z+=1.15)cube(0xe6d6ac,0,.015,z,2.3,.035,.95,garden);
 for(let i=-9;i<=9;i++){cube(0xe7d3a4,i,1,-5.5,.18,2,.18,garden);for(const y of[.65,1.4])cube(0xd8bd84,i,y,-5.5,1.05,.12,.12,garden)}
 for(const [x,z]of[[-8,-4],[8,-4],[-8,5],[8,5]]){cyl(0xab7d51,x,1,z,.2,2,garden);orb(0x84ac69,x,3,z,1.3,1.5,1.1,garden);orb(0x9bbd7b,x+.7,2.6,z+.2,.9,1,.85,garden)}
 for(let i=0;i<20;i++){const x=-7+(i%10)*1.5,z=i<10?-4.1:5.7;rod(0x6a985b,[x,0,z],[x,.55,z],.025,garden);for(let p=0;p<5;p++){const a=p*Math.PI*2/5;orb(i%2?0xefb99d:0xd2b2d8,x+Math.cos(a)*.12,.6+Math.sin(a)*.12,z,.1,.1,.05,garden)}orb(0xf1d16d,x,.6,z+.05,.07,.07,.03,garden)}
 for(const [x,text,color]of[[-3,'A a',0x82a46b],[3,'B b',0x739fb7]]){cube(color,x,1.25,-4.5,1.7,1.5,.9,garden);cyl(0xba965d,x,.45,-4.5,.1,.9,garden);labelBoard(text,x,1.6,-3.99,1.4,garden);cube(0x334c3e,x,.95,-3.99,.8,.09,.02,garden)}
 gardenItems=[];butterflyWings=[];
 ALPHABET_STEPS.forEach((item,index)=>{const root=new THREE.Group();root.position.set(item.x,0,-1.35);garden.add(root);cyl(0xd8b67d,0,.2,0,.82,.4,root);labelBoard(item.word,0,2.2,-.7,1.55,root);const thing=new THREE.Group();thing.position.y=.44;root.add(thing);
 if(index===0){orb(0xdd3a36,-.15,.4,0,.34,.4,.34,thing);orb(0xe74c36,.15,.4,0,.34,.4,.34,thing);rod(0x795c34,[0,.7,0],[.06,1,0],.045,thing);const leaf=orb(0x689b58,.2,.9,0,.23,.08,.1,thing);leaf.rotation.z=.35;}
 if(index===1){for(let i=0;i<3;i++)orb(0x5d3b2c,(i-1)*.28,.32,0,.18,.18,.16,thing);for(let i=0;i<3;i++)for(const side of[-1,1]){const x=(i-1)*.22;rod(0x48372b,[x,.25,side*.09],[x-.1,.05,side*.42],.024,thing)}for(const side of[-1,1]){rod(0x48372b,[.36,.45,side*.06],[.55,.69,side*.13],.018,thing);orb(0xfbf8e6,.43,.39,side*.12,.07,.07,.04,thing)}thing.scale.setScalar(1.5);}
 if(index===2){orb(0xe76a3d,0,.42,0,.43,.43,.43,thing);const band=mesh(new THREE.TorusGeometry(.431,.035,6,48),0xf5d679,0,.42,0,1,1,1,thing);band.rotation.x=.6;}
 if(index===3){orb(0x455f72,0,.7,0,.075,.36,.075,thing);for(const side of[-1,1]){const wing=new THREE.Group();wing.position.set(0,.7,0);orb(side<0?0x7ebbc5:0xc39ed5,side*.28,.12,0,.32,.37,.06,wing);orb(side<0?0xe1b3cf:0x96c8c7,side*.24,-.22,0,.26,.25,.06,wing);orb(0xf2d69c,side*.3,.15,.065,.1,.12,.02,wing);thing.add(wing);butterflyWings.push(wing);rod(0x455f72,[0,1,0],[side*.14,1.22,0],.018,thing)}}gardenItems.push({root,thing,word:item.word});});
}
function randomizeVocabularyGarden(){alphaSteps=createVocabularyRound().slice(0,3);for(const item of alphaSteps){const entry=gardenItems.find(entry=>entry.word===item.word);entry.root.position.set(item.x,0,item.z);entry.thing.visible=true;}}
function setLessonWorld(){if(typeof ballPass!=='undefined')clearBallPass();stopSafari();if(typeof campus!=='undefined'){campus?.dispose();campus=null;campusNearest=null;campusMove=null;campusOriginalStart=null;$('campusBar')?.remove();}if(typeof npcTalk!=='undefined'&&npcTalk)closeNeighbourTalk();if(typeof storyFestival!=='undefined')storyFestival?.stop();if(typeof chapterIntro!=='undefined')if(typeof chapterIntro!=='undefined')chapterIntro?.stop();introContinue=null;if(typeof workshop!=='undefined')workshop?.stop();if(typeof alphaCarried!=='undefined'&&alphaCarried){alphaCarried.removeFromParent();alphaCarried=null;}if(typeof alphaDelivering!=='undefined')alphaDelivering=false;const useLocalCast=lesson===STATIONERY.id||lesson===RABBIT_STORY.id||(lesson.startsWith('mac-')&&lesson===FAMILY_GALLERY.id);try{$('guidePortrait').hidden=useLocalCast;if(rosita)rosita.visible=!useLocalCast;if(rabbitWorld)rabbitWorld.root.visible=false;if(typeof clearFamilyProps==='function')clearFamilyProps();if(typeof paradeWorld!=='undefined'&&paradeWorld)paradeWorld.root.visible=false;if(typeof guideSpot!=='undefined'&&guideSpot)guideSpot.visible=lesson!=='cat';if(!garden)return;if(typeof catWorld!=='undefined'&&catWorld)catWorld.root.visible=false;
 if(lesson.startsWith('mac-')){
  const s=familyShelf.get(lesson);for(const w of [wantWorld,bodyWorld,phonicsWorld])if(w)w.root.visible=false;
  const outdoor=s.setting==='garden';garden.visible=outdoor&&!s.adventure;gardenItems.forEach(o=>o.thing.visible=false);roomNodes.forEach(o=>o.visible=!outdoor&&!s.adventure);ambientHelpers.forEach(o=>o.visible=false);
  $('roomTag').textContent=LESSONS[lesson].setting;$('modeLabel').textContent=s.title;$('quest').querySelector('.pill').textContent=s.title;$('playNav').textContent='Picture story';
  $('welcome').querySelector('.eyebrow').textContent='FAMILY PICTURE STORY';$('welcome').querySelector('.intro').textContent=s.intro;return;
 }
 if(lesson==='comparison'){
  for(const w of [wantWorld,bodyWorld,phonicsWorld])if(w)w.root.visible=false;
  garden.visible=false;roomNodes.forEach(o=>o.visible=false);ambientHelpers.forEach(o=>o.visible=false);
  if(!paradeWorld)paradeWorld=new ParadeHome(scene,{orb,cube,cyl,rod,labelBoard});
  paradeWorld.root.visible=true;scene.background.set(0xebd1cf);if(guideSpot)guideSpot.visible=false;
  $('roomTag').textContent='ABBY’S HOME · TOY THEATRE';$('welcome').querySelector('.eyebrow').textContent='CHAPTER 07 · COMPARISON';
  $('welcome').querySelector('.intro').textContent='Choose a friend for Abby’s Toy Parade.';setLessonLabels();return;
 }
 if(lesson==='cat'){
  if(wantWorld)wantWorld.root.visible=false;if(bodyWorld)bodyWorld.root.visible=false;if(phonicsWorld)phonicsWorld.root.visible=false;
  garden.visible=false;roomNodes.forEach(o=>o.visible=true);
  if(!catWorld)catWorld=new CatStoryWorld(scene,{orb,cube,cyl,rod});
  catWorld.root.visible=true;setLessonLabels();
  $('welcome').querySelector('.eyebrow').textContent='CHAPTER 06 · FIND CAT';
  $('welcome').querySelector('.intro').textContent='Choose a friend to play hide-and-seek with Cat.';
  return;
 }ambientHelpers.forEach(a=>a.visible=lesson!=='phonics');if(phonicsWorld)phonicsWorld.root.visible=false;if(lesson==='phonics'){if(bodyWorld)bodyWorld.root.visible=false;if(wantWorld)wantWorld.root.visible=false;garden.visible=false;roomNodes.forEach(o=>o.visible=false);if(!phonicsPair.length)phonicsPair=choosePhonicsPair(phonicsPool);if(!phonicsWorld)phonicsWorld=new PhonicsWorld(scene,{orb,cube,cyl,rod,labelBoard,sharedGeometry:g=>g===sphereGeo||[...boxCache.values(),...furCache.values()].includes(g),sharedMaterial:m=>[...mats.values()].includes(m)});phonicsWorld.root.visible=true;phonicsWorld.reset(phonicsPair);phonicsWorld.bindGuide(rosita);scene.background.set(0xc4e4df);$('roomTag').textContent='SOUND SAFARI · THE PARADE PARK';$('welcome').querySelector('.eyebrow').textContent='CHAPTER 05 · PHONICS';$('welcome').querySelector('.intro').textContent='Choose a friend, then approve two letters and meet your guide.';setLessonLabels();return}if(bodyWorld)bodyWorld.root.visible=false;if(lesson==='body'){if(!bodyWorld)bodyWorld=new BodyMissionWorld(scene,{orb,cube,cyl,labelBoard,puppet});bodyWorld.root.visible=true;bodyWorld.setCast(CHARACTERS.filter(c=>['Bert','Ernie','Tamir'].includes(c.name)&&c.name!==selected).sort((a,b)=>['Bert','Ernie','Tamir'].indexOf(a.name)-['Bert','Ernie','Tamir'].indexOf(b.name)).slice(0,2));if(wantWorld)wantWorld.root.visible=false;roomNodes.forEach(o=>o.visible=false);garden.visible=false;scene.background.set(0xc3e5e4);$('roomTag').textContent='BODY BOOGIE · THE PARK STAGE';$('welcome').querySelector('.eyebrow').textContent='CHAPTER 04 · BODY BOOGIE';$('welcome').querySelector('.intro').textContent='Choose your own friend for the park dance show.';setLessonLabels();return}const story=lesson==='wants',alphabet=lesson==='letters';if(wantWorld)wantWorld.root.visible=story;if(story){roomNodes.forEach(o=>o.visible=false);garden.visible=false;scene.background.set(0xe5ece0);$('roomTag').innerHTML='<span>♡</span> THE LITTLE PLAYHOUSE <small>What do you want?</small>';$('welcome').querySelector('.eyebrow').textContent='CHAPTER 03 · WHAT DO YOU WANT?';$('welcome').querySelector('.intro').textContent='Choose a friend to help the baby.';setLessonLabels();return}setLessonLabels();roomNodes.forEach(o=>o.visible=!alphabet);garden.visible=alphabet;gardenItems.forEach(o=>o.thing.visible=true);scene.background.set(alphabet?0xc3e5e4:0xdce7db);$('roomTag').innerHTML=alphabet?'<span>✦</span> LETTER GARDEN <small>A a · B b</small>':'<span>✦</span> THE PLAYROOM <small>In · On · Under</small>';$('welcome').querySelector('.eyebrow').textContent=`CHAPTER ${LESSONS[lesson].number} · ${LESSONS[lesson].title.toUpperCase()}`;$('welcome').querySelector('.intro').textContent=alphabet?'Choose a friend to deliver garden surprises.':'Choose a friend to play catch with your story guide.';}finally{if(typeof discoveryRoom!=='undefined'&&discoveryRoom)discoveryRoom.root.visible=lesson==='ball';if(typeof environment!=='undefined'&&environment){const roots=lesson==='ball'?roomNodes:lesson==='letters'?[garden]:lesson==='wants'?[wantWorld?.root]:lesson==='body'?[bodyWorld?.root]:[phonicsWorld?.root];environment.root.visible=!useLocalCast;environment.sky.visible=!useLocalCast;environment.setLesson(lesson.startsWith('mac-')?(familyShelf.get(lesson).setting==='garden'?'letters':'ball'):['comparison','cat'].includes(lesson)?'ball':lesson,lesson.startsWith('mac-')||lesson==='comparison'?[]:lesson==='cat'?roomNodes:roots);}}}
function clearLearningTray(){$('learningTray').hidden=true;$('learningTray').innerHTML='';document.body.classList.remove('learning','vocabulary-review');if(renderer)resize()}
function learningTray(html){$('learningTray').innerHTML=storyText(html);$('learningTray').hidden=false;document.body.classList.add('learning');if(renderer)resize()}
function alphabetPlan(){showModal('plan',`${closeHTML}<div class="eyebrow">VOCABULARY GAME · CHAPTER 02</div><h2 id="modalTitle">Letter Garden Delivery</h2><p>Find three garden surprises. Listen for the letter, collect the matching object, then try the same sentence pattern.</p><div class="learning-card"><div class="chips"><span>A</span><span>a</span><span>B</span><span>b</span></div><strong>A / a → apple, ant</strong><strong>B / b → ball, butterfly</strong><p>Full sentences: “This is an apple.”, “This is an ant.”, “This is a ball.”, “This is a butterfly.” Your surprises fly to their letter houses after each turn.</p></div><p class="note-caption">Try or skip each practice. A grown-up accepts one easy show-and-tell sentence at the end. About three minutes, with no speaking countdown.</p><button id="alphaBegin" class="primary">Approve & start →</button>`);wireClose();$('alphaBegin').onclick=()=>beginAlphabet();}
async function beginAlphabet(){if(!selected){friends();return}if(!startTownStory())return;audioUnlocked=true;music.start('game');closeModal();const token=++sessionToken;phase='preparing';completed=false;helpCount=0;newXP=0;alphaIndex=0;randomizeVocabularyGarden();setLessonWorld();player.visible=true;player.position.set(-2,0,3);parkGuide();$('welcome').hidden=true;$('roomTag').hidden=true;$('quest').hidden=false;$('sceneTools').hidden=false;$('playControls').hidden=true;$('listening').hidden=true;document.body.classList.remove('speaking-turn');$('targetLabel').hidden=true;ball.visible=false;beacon.visible=false;clearLearningTray();document.body.classList.add('playing');$('speakerName').textContent='ROSITA';dialogue('Welcome to Letter Garden!','Help Rosita deliver four little surprises.');resize();if(token!==sessionToken||phase!=='preparing')return;phase='alpha-intro';if(typeof playChapterIntro==='function'){playChapterIntro('letters',alphabetLetter);return;}speak('Welcome to Letter Garden! Four surprises need a home. Let us find their letters!',()=>{if(token===sessionToken&&phase==='alpha-intro')alphabetLetter()});}
function alphabetLetter(){phase='alpha-letter';letterCorrect=false;stopInput();beacon.visible=false;$('playControls').hidden=true;$('listening').hidden=true;document.body.classList.remove('speaking-turn');$('targetLabel').hidden=true;const item=alphaSteps[alphaIndex];drawSteps(alphaIndex);dialogue(`Find the ${item.form} letter.`,'Listen to Rosita, then tap the matching letter below.');learningTray(`<div class="letter-options">${shuffled(['A','a','B','b']).map(letter=>`<button data-letter="${letter}" aria-label="${letter===letter.toUpperCase()?'Capital':'Small'} ${letter}">${letter}</button>`).join('')}</div><p class="tray-note" id="letterFeedback">Which one is ${item.form} ${item.letter}?</p>`);document.querySelectorAll('[data-letter]').forEach(b=>b.onclick=()=>chooseAlphabetLetter(b.dataset.letter));speak(`Find ${item.form} ${item.letter}.`);}
function chooseAlphabetLetter(choice){if(phase!=='alpha-letter'||letterCorrect)return;const item=alphaSteps[alphaIndex];if(!letterMatches(choice,item.letter)){helpCount++;$('letterFeedback').textContent=`Have another look. Find ${item.form} ${item.letter}.`;speak(`Have another look. Find ${item.form} ${item.letter}.`);return}letterCorrect=true;cheerHelpers();clearLearningTray();phase='explore';const point=new THREE.Vector3(item.x,0,item.z+1.25);beacon.position.copy(point);beacon.visible=true;lastNear=null;$('playControls').hidden=false;$('targetLabel').hidden=false;$('targetLabel').textContent=`Walk to the ${item.word}`;parkGuide();dialogue(`Yes! Now find the ${item.word}.`,'Walk to the marker, then collect the garden surprise.');speak(`Yes, ${item.form} ${item.letter}! Now find the ${item.word}.`);}
function alphaTarget(){return alphaDelivering?new THREE.Vector3(['apple','ant'].includes(alphaSteps[alphaIndex].word)?-3:3,0,-2.5):new THREE.Vector3(alphaSteps[alphaIndex].x,0,alphaSteps[alphaIndex].z+1.25);}
function collectAlphabet(){if(phase!=='explore'||!$('modalShade').hidden)return;const item=alphaSteps[alphaIndex];if(player.position.clone().setY(0).distanceTo(alphaTarget())>=1.75)return;if(alphaDelivering){completeAlphabetDelivery();return;}phase='alpha-say';stopInput();beacon.visible=false;$('playControls').hidden=true;$('targetLabel').hidden=true;$('listening').hidden=false;$('parentDot').hidden=true;dialogue('Your turn to talk.','Use the sentence above. Try or skip, then keep playing.');updateSpeakingControls();}
function alphabetHint(short){demonstratePronunciation(short)}
function acceptAlphabet(){if(phase!=='alpha-say')return;stopSpeech();$('listening').hidden=true;document.body.classList.remove('speaking-turn');alphaDelivering=true;const entry=gardenItems.find(e=>e.word===alphaSteps[alphaIndex].word);alphaCarried=entry.thing.clone(true);scene.add(alphaCarried);entry.thing.visible=false;phase='explore';beacon.position.copy(alphaTarget());beacon.visible=true;lastNear=null;$('playControls').hidden=false;$('targetLabel').hidden=false;clearLearningTray();const token=sessionToken,deliveryIndex=alphaIndex;setTimeout(()=>{if(sessionToken===token&&alphaIndex===deliveryIndex&&alphaDelivering)completeAlphabetDelivery();},1100);dialogue('Your surprise is flying to its letter house.','Watch the delivery, then choose the next surprise.');}
function completeAlphabetDelivery(){if(!alphaDelivering)return;alphaDelivering=false;alphaCarried?.removeFromParent();alphaCarried=null;closeModal();stopSpeech();$('parentDot').hidden=true;$('listening').hidden=true;document.body.classList.remove('speaking-turn');phase='alpha-delivery';beacon.visible=false;$('playControls').hidden=true;$('targetLabel').hidden=true;gardenItems.find(entry=>entry.word===alphaSteps[alphaIndex].word).thing.visible=false;setCharacterPose(player,'joy');dialogue('A lovely delivery!','Another little surprise is on its way home.');const token=sessionToken;const next=()=>{if(token!==sessionToken||phase!=='alpha-delivery')return;if(!$('modalShade').hidden){setTimeout(next,200);return}setCharacterPose(player,'file');alphaIndex++;if(alphaIndex<alphaSteps.length)alphabetLetter();else{phase='rating';ratePanel();}};setTimeout(next,900);}
function experiencePanel(){stopInput();const canUnwrap=['landing','chapter','home','reward'].includes(phase);showModal('experience',`${closeHTML}<div class="eyebrow">PARENT SETTINGS</div><h2 id="modalTitle">Experience & surprises</h2><div class="learning-card"><strong>Level ${data.level} · ${data.xp} / ${need()} XP</strong><p>${data.unlocked.length} friends unlocked · ${data.pendingRewards||0} surprise rewards waiting</p></div><label for="xpAmount">Add experience points</label><div class="xp-input-row"><input id="xpAmount" type="number" min="1" max="5000" step="1" value="40" inputmode="numeric"><button id="addXP" class="primary">Add XP</button></div><p class="tray-note" id="xpFeedback"></p><button id="resetXP" class="secondary">Reset XP & level</button><p class="note-caption">Reset returns to Level 1 and 0 XP. Unlocked friends, vocabulary, earned surprise rewards, and your notes are kept.</p>${xpUndo?'<button id="undoXP" class="secondary">Undo last XP change</button>':''}${data.pendingRewards&&canUnwrap?'<button id="openBoxes" class="primary">Let her choose a mystery box ✦</button>':''}${data.pendingRewards&&!canUnwrap?'<p class="note-caption">Open the surprise boxes after this adventure.</p>':''}`);wireClose();$('addXP').onclick=()=>{const amount=Number($('xpAmount').value);if(!Number.isSafeInteger(amount)||amount<1||amount>5000){$('xpFeedback').textContent='Please enter a whole number from 1 to 5000.';return}xpUndo=captureExperience();grantExperience(data,amount,CHARACTERS.map(c=>c.name));save();updateProgress();experiencePanel();toast(`Added ${amount} XP`)};$('resetXP').onclick=()=>{xpUndo=captureExperience();data.xp=0;data.level=1;save();updateProgress();experiencePanel();toast('XP and level reset. Friends, words and notes kept.');};$('undoXP')?.addEventListener('click',()=>{Object.assign(data,xpUndo);xpUndo=null;save();updateProgress();experiencePanel()});$('openBoxes')?.addEventListener('click',unlockPanel);}
function celebrationChime(){if(!sound)return;try{const ctx=new(window.AudioContext||window.webkitAudioContext)();[523.25,659.25,783.99,1046.5].forEach((frequency,i)=>{const oscillator=ctx.createOscillator(),gain=ctx.createGain();oscillator.type='sine';oscillator.frequency.value=frequency;gain.gain.setValueAtTime(0,ctx.currentTime+i*.13);gain.gain.linearRampToValueAtTime(.085,ctx.currentTime+i*.13+.03);gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+i*.13+.6);oscillator.connect(gain).connect(ctx.destination);oscillator.start(ctx.currentTime+i*.13);oscillator.stop(ctx.currentTime+i*.13+.65)});setTimeout(()=>ctx.close(),1600)}catch{}}
function unlockPanel(){const choices=mysteryCandidates(data,CHARACTERS.map(c=>c.name));if(!choices.length){home();return}save();showModal('unlock',`<div class="reward mystery-reward"><div class="eyebrow" style="justify-content:center">LEVEL ${data.level} · A NEW FRIEND</div><h2 id="modalTitle" style="margin-right:0">Choose your surprise!</h2><p id="mysteryInstruction">Three mystery boxes. One wonderful new friend.<br>Every box has a friend you haven’t unlocked!</p><div class="mystery-stage" id="mysteryStage"><div class="reward-beam"></div><div class="mystery-boxes">${choices.map((_,i)=>`<button class="mystery-box box-${i}" data-box="${i}" aria-label="Choose mystery box ${i+1}"><span class="box-lid"></span><span class="box-base"><b>?</b></span><small>BOX ${i+1}</small></button>`).join('')}</div><div id="rewardFriend" class="reward-friend" hidden><img id="rewardPortrait" alt=""><div class="reward-halo"></div></div><div class="reward-confetti" id="rewardConfetti"></div></div><h3 id="revealedName" aria-live="polite" hidden></h3><button id="mysteryContinue" class="primary" hidden>${data.pendingRewards>1?'Another surprise is waiting →':'Back to the adventures →'}</button></div>`,true);let opened=false;document.querySelectorAll('[data-box]').forEach(button=>button.onclick=()=>{if(opened)return;const name=claimMystery(data,Number(button.dataset.box));if(!name)return;opened=true;xpUndo=null;save();updateProgress();document.querySelectorAll('[data-box]').forEach(b=>{b.disabled=true;b.classList.add(b===button?'winner':'unchosen')});$('mysteryStage').classList.add('opening');$('mysteryInstruction').textContent='A little sparkle… a new friend is on the way!';$('rewardPortrait').src=portraits[name];$('rewardPortrait').alt=name;celebrationChime();const delay=window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:1200;setTimeout(()=>{if(modalKind!=='unlock')return;$('rewardFriend').hidden=false;$('mysteryStage').classList.add('revealed');$('revealedName').hidden=false;$('revealedName').textContent=`${name} has joined your adventures!`;$('mysteryInstruction').textContent='Your new friend is now in Choose character.';$('rewardConfetti').innerHTML=Array.from({length:32},(_,i)=>`<i style="--x:${(i*37)%100}%;--delay:${(i%5)*.07}s;--color:${['#e9bd59','#98b9a2','#db99ad','#8caec7'][i%4]};--turn:${i*43}deg"></i>`).join('');$('mysteryContinue').hidden=false;speak(`Surprise! ${name} is your new friend!`);},delay)});$('mysteryContinue').onclick=()=>data.pendingRewards?unlockPanel():home();}

function captureExperience(){return {xp:data.xp,level:data.level,pendingRewards:data.pendingRewards||0,rewardChoices:data.rewardChoices?structuredClone(data.rewardChoices):null}}
function vocabularyReview(){phase='vocab-review';beacon.visible=false;stopInput();stopSpeech();const word=reviewOrder[reviewIndex];dialogue('Look, listen, and choose.','Tap the word that matches the picture.');document.body.classList.add('vocabulary-review');learningTray(`<div class="vocabulary-review-layout"><div class="review-picture">${wordPicture(word)}<button id="hearReviewWord" class="hear-word">♫ Hear the word</button></div><div class="review-answers"><div class="word-options">${reviewChoices(word).map(option=>`<button data-review-word="${option}">${option}</button>`).join('')}</div><p id="reviewFeedback" class="tray-note" role="status">Word ${reviewIndex+1} of ${reviewOrder.length}</p></div></div>`);$('hearReviewWord').onclick=()=>speak(word);document.querySelectorAll('[data-review-word]').forEach(button=>button.onclick=()=>chooseReviewWord(button.dataset.reviewWord));speak(word);}
function chooseReviewWord(choice){if(phase!=='vocab-review')return;const word=reviewOrder[reviewIndex];if(choice!==word){helpCount++;$('reviewFeedback').textContent='Look at the picture and listen once more.';speak(word);return}phase='vocab-feedback';document.querySelectorAll('[data-review-word]').forEach(button=>{button.disabled=true;if(button.dataset.reviewWord===word)button.classList.add('correct')});$('reviewFeedback').textContent=`Yes! ${word}.`;cheerHelpers();const token=sessionToken;const next=()=>{if(token!==sessionToken||phase!=='vocab-feedback')return;if(!$('modalShade').hidden){setTimeout(next,200);return}reviewIndex++;if(reviewIndex<reviewOrder.length){vocabularyReview();return}document.body.classList.remove('vocabulary-review');clearLearningTray();stopSpeech();phase='rating';drawSteps(4);rating=helpCount>=3?30:helpCount>0?40:50;dialogue('Four words, wonderfully practised!','Next, save each word to your vocabulary bank.');ratePanel();};speak(`Yes, ${word}!`,()=>setTimeout(next,400));}
function memoryCards(){const pending=(data.pendingWordSaves||[]).filter(word=>VOCABULARY[word]);if(!pending.length){memoryComplete();return}phase='memory';if(!data.wordSaveBatch?.length){data.wordSaveBatch=[...pending];save()}const batch=data.wordSaveBatch;const word=pending[0],index=batch.length-pending.length+1;showModal('memory',`<div class="memory-card"><div class="eyebrow" style="justify-content:center">MY VOCABULARY · ${Math.max(1,index)} OF ${batch.length}</div><h2 id="modalTitle" style="margin-right:0">A word to remember</h2><div class="memory-picture">${wordPicture(word)}</div><h3>${word}</h3><button id="hearMemoryWord" class="hear-word">♫ Hear ${word}</button><p>Have you learnt and remembered this word?</p><button id="saveMemoryWord" class="primary">I know this word — save it! ♡</button><button id="practiceMemoryWord" class="text-button">Let’s practise once more</button><button id="saveWordsLater" class="text-button">Save the remaining words later</button><small>You choose when a word joins your bank.</small></div>`);$('saveWordsLater').onclick=home;$('hearMemoryWord').onclick=()=>speak(word);$('practiceMemoryWord').onclick=()=>speak(word);let saved=false;$('saveMemoryWord').onclick=()=>{if(saved)return;saved=true;rememberWord(data,word,new Date().toISOString(),lesson==='phonics'?'Sound Safari Phonics':undefined);save();updateProgress();$('saveMemoryWord').disabled=true;$('saveMemoryWord').textContent='Saved to my word bank ✓';cheerHelpers();setTimeout(()=>{if(modalKind==='memory')memoryCards()},450)};speak(word);}
function memoryComplete(){const batch=(data.wordSaveBatch?.length?data.wordSaveBatch:Object.keys(data.vocabulary||{})).filter(word=>data.vocabulary?.[word]&&VOCABULARY[word]);phase='memory-complete';showModal('memory-complete',`<div class="memory-card"><div class="eyebrow" style="justify-content:center">MY LITTLE COLLECTION OF WORDS</div><h2 id="modalTitle" style="margin-right:0">${batch.length} words in your bank!</h2><div class="saved-word-row">${batch.map(word=>`<div>${wordPicture(word)}<strong>${word}</strong><span>✓ Marked learnt</span></div>`).join('')}</div><p>You chose to save each word as learnt and remembered.<br>You can hear and practise them again in your bank.</p><button id="seeVocabularyBank" class="secondary">Open my vocabulary bank</button><button id="memoryDone" class="primary">${data.pendingRewards?'Choose a mystery box! ✦':'Back to the adventures →'}</button></div>`,true);$('seeVocabularyBank').onclick=vocabularyBank;$('memoryDone').onclick=()=>data.pendingRewards?unlockPanel():home();}
function vocabularyBank(source){stopInput();const fromShelf=source==='house-shelf';const words=Object.keys(data.vocabulary||{}).filter(word=>VOCABULARY[word]);bankSelection=new Set([...bankSelection].filter(word=>words.includes(word)));const fromMemory=phase==='memory-complete',canSave=['landing','chapter','home','reward','memory','memory-complete'].includes(phase),pending=(data.pendingWordSaves||[]).filter(word=>VOCABULARY[word]);const shelfControls=fromShelf&&shelfPageCount(words)>1
 ? '<div class="house-shelf-pager"><button id="houseShelfPrevious" class="secondary">Previous shelf</button><strong id="houseShelfPage" role="status"></strong><button id="houseShelfNext" class="secondary">Next shelf</button></div>' : '';
 showModal('vocabulary-bank',`${closeHTML}<div class="eyebrow">MY VOCABULARY BANK</div><h2 id="modalTitle">${fromShelf?'Word Library':'Little words, kept for later'}</h2>${shelfControls}<p>${words.length} ${words.length===1?'word':'words'} marked as learnt by your child. Hear them again, or choose words for a future game.</p>${pending.length&&canSave?`<button id="resumeWordSaving" class="primary">Finish saving ${pending.length} ${pending.length===1?'word':'words'} →</button>`:''}${words.length?`<div class="vocabulary-grid">${words.map(word=>`<article class="vocabulary-card"><label class="vocabulary-select"><input type="checkbox" data-bank-select="${word}" aria-label="Select ${word} for a word set" ${bankSelection.has(word)?'checked':''}>${wordPicture(word)}<strong>${word}</strong></label><span class="learnt-mark">✓ Marked learnt & remembered</span><button class="hear-word" data-bank-hear="${word}">♫ Hear the word</button></article>`).join('')}</div><div class="word-set-builder"><h3>Keep a word set for another game</h3><p>Tick the words you want to reuse, then name this set.</p><label for="wordSetName">Word set name</label><div class="word-set-input"><input id="wordSetName" maxlength="60" placeholder="e.g. My garden words"><button id="saveWordSet" class="secondary">Save word set</button></div><p id="wordSetFeedback" class="tray-note" role="status"></p></div>`:'<div class="empty-word-bank"><span>♡</span><strong>Your first words are waiting.</strong><p>Finish the vocabulary adventure, then save each word yourself.</p></div>'}${data.vocabularySets?.length?`<div class="saved-word-sets"><h3>Word sets for future games</h3>${data.vocabularySets.map(set=>`<article><strong>${escapeHTML(set.title)}</strong><p>${set.words.filter(w=>VOCABULARY[w]).map(escapeHTML).join(' · ')}</p></article>`).join('')}</div>`:''}<p class="note-caption">Saved words and word sets stay in this browser. “Learnt” records your child’s own save action; it is not an automatic memory assessment. Word sets are kept for future game creation.</p><button id="bankDone" class="primary">${fromMemory?'Back to my word celebration':'Done'}</button>`,true);if(shelfControls){
  const paint=()=>{
   syncHouseShelf(words);
   $('houseShelfPage').textContent=`Shelf ${houseShelfPage+1} of ${shelfPageCount(words)}`;
   $('houseShelfPrevious').disabled=houseShelfPage===0;
   $('houseShelfNext').disabled=houseShelfPage+1>=shelfPageCount(words);
  };
  $('houseShelfPrevious').onclick=()=>{houseShelfPage--;paint();};
  $('houseShelfNext').onclick=()=>{houseShelfPage++;paint();};
  paint();
 }
 const done=()=>fromMemory?memoryComplete():closeModal();$('closeModal').onclick=done;$('bankDone').onclick=done;$('resumeWordSaving')?.addEventListener('click',memoryCards);document.querySelectorAll('[data-bank-hear]').forEach(button=>button.onclick=()=>speak(button.dataset.bankHear));document.querySelectorAll('[data-bank-select]').forEach(input=>input.onchange=()=>{if(input.checked)bankSelection.add(input.dataset.bankSelect);else bankSelection.delete(input.dataset.bankSelect)});$('saveWordSet')?.addEventListener('click',()=>{try{saveWordSet(data,$('wordSetName').value,[...bankSelection]);save();vocabularyBank(fromShelf?'house-shelf':undefined);toast('Word set saved for a future game.')}catch(error){$('wordSetFeedback').textContent=error.message}});}
function buildSupportCast(){helperCast=new THREE.Group();helperCast.userData.npcSupport=true;scene.add(helperCast);guideSpot=new THREE.Group();helperCast.add(guideSpot);for(const radius of[.7,.82]){const ring=new THREE.Mesh(new THREE.TorusGeometry(radius,.025,6,48),new THREE.MeshBasicMaterial({color:0xe8bc4e,transparent:true,opacity:.6,depthWrite:false}));ring.rotation.x=-Math.PI/2;guideSpot.add(ring)}guideSpot.position.y=.035;prepareNPCMaterials(rosita);ambientHelpers=[];const colours=[0x88b8b1,0xd5a58a,0xaab77a,0xaaa0c3];for(let i=0;i<2;i++){const robot=new THREE.Group(),colour=colours[Math.floor(Math.random()*colours.length)];orb(colour,0,.6,0,.28,.33,.22,robot);orb(colour,0,1.08,0,.33,.27,.25,robot);for(const side of[-1,1]){orb(0xfff7e1,side*.105,1.1,.22,.09,.1,.04,robot);orb(0x34574c,side*.105,1.09,.256,.036,.05,.015,robot);orb(0x556e64,side*.18,.2,.03,.13,.16,.14,robot)}rod(0x7b957e,[0,1.3,0],[0,1.55,0],.025,robot);orb(0xe8c570,0,1.57,0,.08,.08,.08,robot);const arms=[];for(const side of[-1,1]){const arm=new THREE.Group();arm.position.set(side*.3,.72,0);orb(colour,side*.09,-.08,0,.1,.2,.1,arm);robot.add(arm);arms.push(arm)}robot.userData={arms,cheerUntil:0};helperCast.add(robot);prepareNPCMaterials(robot);ambientHelpers.push(robot)}}
function prepareNPCMaterials(actor){const clones=new Map();actor.traverse(object=>{if(object.isMesh){const original=object.material;if(!clones.has(original))clones.set(original,original.clone());object.material=clones.get(original)}});actor.userData.npcMaterials=[...clones.values()];actor.userData.npcOpacity=1;}
function parkGuide(){if(!rosita)return;rosita.position.set(lesson==='phonics'?8.5:lesson==='letters'?6.8:6.6,0,lesson==='phonics'?-3.5:-1.05);rosita.rotation.y=-.7;if(guideSpot)guideSpot.position.set(rosita.position.x,.035,rosita.position.z);ambientHelpers.forEach((helper,index)=>helper.position.set(index===0?-7.6:7.8,0,index===0?-2.7:4.2));}
function npcObstructs(npc,cameraPosition,target,radius=1){const direction=target.clone().sub(cameraPosition),distance=direction.length();direction.normalize();const relative=npc.clone().sub(cameraPosition),along=relative.dot(direction);return along>0&&along<distance&&relative.addScaledVector(direction,-along).length()<radius;}
function updateSupportCast(time,dt){if(!helperCast||!player||typeof campus!=='undefined'&&campus?.enabled&&storyFestival?.root.visible)return;const targets=[player.position.clone().add(new THREE.Vector3(0,1.3,0))];if(phase==='explore')targets.push(typeof workshop!=='undefined'&&workshop?.active&&workshopToken===sessionToken?workshop.target().add(new THREE.Vector3(0,1,0)):lesson.startsWith('mac-')?familyTarget().add(new THREE.Vector3(0,1,0)):lesson==='comparison'?paradeTarget().add(new THREE.Vector3(0,1,0)):lesson==='cat'?catTarget().add(new THREE.Vector3(0,1,0)):lesson==='phonics'?phonicsTarget().add(new THREE.Vector3(0,1.1,0)):lesson==='body'?bodyMissionTarget().add(new THREE.Vector3(0,1.1,0)):lesson==='wants'?wantTarget().add(new THREE.Vector3(0,1,0)):lesson==='letters'?new THREE.Vector3(alphaSteps[alphaIndex].x,1,alphaSteps[alphaIndex].z):places[order[step]].target.clone().add(new THREE.Vector3(0,1.1,0)));for(const actor of[rosita,...ambientHelpers]){const point=actor.position.clone().add(new THREE.Vector3(0,1.1,0)),blocked=actor===rosita&&phase==='intro'?false:targets.some(target=>npcObstructs(point,camera.position,target,actor===rosita?1:.65)),wanted=(typeof taskCamera!=='undefined'&&taskCamera.participants?.includes(actor))?1:blocked?.12:1;actor.userData.npcOpacity+=(wanted-actor.userData.npcOpacity)*Math.min(dt*8,1);for(const material of actor.userData.npcMaterials){const transparent=actor.userData.npcOpacity<.995;if(material.transparent!==transparent){material.transparent=transparent;material.needsUpdate=true}material.opacity=actor.userData.npcOpacity;material.depthWrite=!transparent}if(actor!==rosita){actor.position.y=Math.sin(time*1.7)*.012;actor.rotation.y=Math.atan2(player.position.x-actor.position.x,player.position.z-actor.position.z);actor.userData.arms.forEach((arm,i)=>arm.rotation.z=time<actor.userData.cheerUntil?(i===0?-1.2:1.2)+Math.sin(time*10)*.2:Math.sin(time*1.2+i)*.08)}}}
function cheerHelpers(){ambientHelpers.forEach(helper=>helper.userData.cheerUntil=clock.elapsedTime+1.5)}
$('musicButton').onclick=toggleBackgroundMusic;
$('vocabularyNav').onclick=vocabularyBank;$('frontVocabulary').onclick=vocabularyBank;

// One shared wallet and wardrobe, independent of XP or the chosen character.
function openShop(view='shop'){if(!['shop','wardrobe'].includes(modalKind))shopReturn=modalKind==='reward'?'reward':modalKind==='memory-complete'?'memory-complete':'';shopView=view;storeScroll=0;productId='';storeFilter='all';shopCategory='all';renderShop();}
function closeShop(){const destination=shopReturn;shopReturn='';if(destination==='reward')rewardPanel();else if(destination==='memory-complete')memoryComplete();else closeModal();}
let storeFilter='all',productId='',storeScroll=0;
const productImage=item=>`<img src="assets/products/${item.id}.webp" loading="lazy" decoding="async" width="320" height="320" alt="">`;
function ownedHomeDestination(item){
 return item.kind==='toy'?'Toy Cupboard':isWearable(item)?'Wardrobe':'Store Room';
}
function renderShop(message=''){
 normalizeShop(data);
 const wardrobe=shopView==='wardrobe';
 const owned=item=>data.ownedItems.includes(item.id);
 const clothes=SHOP_ITEMS.filter(item=>isWearable(item)&&owned(item));
 const inventory=wardrobe?clothes:SHOP_ITEMS;
 const groups=productGroups(inventory,wardrobe?'all':shopCategory,wardrobe?'all':storeFilter,data);
 const current=SHOP_ITEMS.find(item=>item.id===productId);
 const pill=(key,value,label,active)=>`<button type="button" data-${key}="${value}" aria-pressed="${active}">${label}</button>`;
 const sections=departments.map(([key,label])=>pill('shop-category',key,label,shopCategory===key)).join('');
 const filters=[['all','All prices'],['available','I can buy'],['owned','I own']].map(([key,label])=>pill('filter',key,label,storeFilter===key)).join('');
 const header=`<header class="store-head"><div><small>Sunny Day</small><h2 id="modalTitle">${wardrobe?'My wardrobe':'Department Store'}</h2></div>
  <div class="wallet" aria-label="${data.stickers} golden stickers">${stickerSVG()} ${data.stickers}</div>
  <button id="switchStore">${wardrobe?'Shop':'Wardrobe'}</button>${closeHTML}</header>`;
 const navigation=wardrobe?'':`<nav class="departments" aria-label="Departments">${sections}</nav>
 <div class="price-row">${filters}<span>${groups.length} designs</span></div>`;
 const cards=groups.map(group=>{
  const item=group.find(i=>i.id===data.equippedItem)||group.find(owned)||group[0];
  const swatches=group.map(i=>`<i style="background:${i.color}"></i>`).join('');
  return `<button class="product" data-preview="${item.id}">
    <span class="product-art" style="--tint:${item.color}">${productImage(item)}</span>
    <strong>${item.name}</strong><span class="product-meta">${owned(item)?item.id===data.equippedItem?'Wearing':'Owned':stickerSVG()+' '+item.price}
    <span class="swatches">${group.length>1?swatches:''}</span></span></button>`;
 }).join('');
 let content=navigation+`<div class="product-grid">${cards}</div>`;
 if(!groups.length)content+=`<p class="store-empty">${wardrobe?'Choose something to wear in the shop.':storeFilter==='owned'?'Nothing collected here yet.':'Earn stickers by finishing a story, or try another department.'}</p>`;
 if(current){
  const item=current,wearing=data.equippedItem===item.id;
  const finishes=inventory.filter(i=>item.design&&i.design===item.design);
  const options=finishes.map(i=>`<button data-finish="${i.id}" style="--tint:${i.color}" aria-label="${i.name}" aria-pressed="${i.id===item.id}"></button>`).join('');
  const cost=item.price-data.stickers;
  const action=owned(item)?isWearable(item)?
   `<button class="primary" data-equip="${wearing?'':item.id}">${wearing?'Take off':item.kind==='wear'?'Wear this':'Carry this'}</button>`:
   `<button class="primary" data-home-collection="${item.kind==='toy'?'toys':'storage'}">Open ${ownedHomeDestination(item)}</button>`:
   `<button class="primary" data-buy="${item.id}" ${cost>0?'disabled':''}>Buy for ${item.price} stickers</button>`;
  content=`<button id="browseAgain">‹ Back to ${wardrobe?'wardrobe':departments.find(d=>d[0]===shopCategory)[1].toLowerCase()}</button>
   <div class="product-detail"><div id="showroom" style="--tint:${item.color}">${productImage(item)}</div>
   <section><small>${departments.find(d=>d[0]===departmentFor(item))[1]}</small>
   <h3>${item.name}</h3><p>${item.description}</p><div class="finishes">${options}</div>
   ${action}<p role="status">${escapeHTML(message||(owned(item)?'In your '+ownedHomeDestination(item):cost>0?'Earn '+cost+' more '+(cost===1?'sticker':'stickers'):''))}</p></section></div>`;
 }
 showModal(wardrobe?'wardrobe':'shop',header+content,true);
 const modal=$('modal');
 modal.classList.add('department-store');
 modal.scrollTop=current?0:storeScroll;
 $('closeModal').onclick=closeShop;
 $('switchStore').onclick=()=>openShop(wardrobe?'shop':'wardrobe');
 if(current){
  $('browseAgain').onclick=()=>{productId='';renderShop();};
  try{
   showroom($('showroom'),{cube,orb,cyl,actor:spec=>puppet(spec,false),
    shared:resource=>resource===sphereGeo||resource.type==='BoxGeometry'&&resource.attributes.position.count>24||resource.isMaterial&&mats.get(resource.color?.getHex())===resource},
    current,CHARACTERS.find(c=>c.name===selected)||availableCharacters()[0],reducedTownMotion.matches);
  }catch(error){$('showroom').innerHTML=productImage(current);console.warn('3D product preview unavailable',error);}
 }
 const bind=(name,handler)=>modal.querySelectorAll('[data-'+name+']').forEach(button=>button.onclick=()=>handler(button.getAttribute('data-'+name)));
 bind('shop-category',key=>{shopCategory=key;storeScroll=0;renderShop();});
 bind('filter',key=>{storeFilter=key;storeScroll=0;renderShop();});
 bind('preview',id=>{storeScroll=modal.scrollTop;productId=id;renderShop();});
 bind('finish',id=>{productId=id;renderShop();});
 bind('home-collection',key=>openHouseCollection(key,true));
 bind('buy',id=>{
  const result=buyItem(data,id);
  if(!result.ok){renderShop(result.reason==='insufficient'?'Earn more stickers to buy this item.':'You already own this item.');return;}
  if(result.item.kind==='toy')data.displayToy=id;
  if(canPlaceOnFloor(result.item))data.displayFurniture=id;
  refillNeed('happiness',15);save();updateProgress();townWorld?.syncHomeItems(data);
  renderShop(`${result.item.name} was added to your ${ownedHomeDestination(result.item)}.`);
 });
 bind('equip',id=>{
  if(!equipItem(data,id||null))return;
  if(player)attachAccessory(player,data.equippedItem);
  save();updateProgress();renderShop(id?'Ready for your next adventure!':'Item returned to your wardrobe.');
 });
}

function openHouseCollection(view='storage',fromShop=false,message=''){
 normalizeShop(data);
 const toys=view==='toys',atHome=townView==='house'&&phase==='town-free';
 const owned=HOME_GOODS.filter(item=>data.ownedItems.includes(item.id)&&(toys?item.kind==='toy':item.kind!=='toy'));
 const floorItems=owned.filter(canPlaceOnFloor);
 const active=floorItems.find(item=>item.id===houseItemSelection)??floorItems[0];
 houseItemSelection=active?.id??'';
 const layout=data.houseLayout;
 const selectedPlace=active?layout[active.id]:null;
 const occupied=new Map(Object.entries(layout).map(([id,p])=>[p.slot,id]));
 const slotPicker=active?HOUSE_SLOTS.map(spot=>{
  const owner=occupied.get(spot.id),blocked=!!owner&&owner!==active.id;
  const stateLabel=blocked?HOME_ITEM.get(owner).name:owner?'Here now':'Available';
  return `<button data-place-house="${spot.id}" class="house-spot ${owner===active.id?'current':''}" ${blocked?'disabled':''}><strong>${spot.name}</strong><small>${stateLabel}</small></button>`;
 }).join(''):'';
 const placement=active?`<section class="house-arrange"><h3 id="houseArrangeTitle" tabindex="-1">Place ${active.name}</h3><div class="house-spots">${slotPicker}</div>${selectedPlace?'<button data-place-house="storage" class="secondary">Put it back in storage</button>':''}</section>`:'';
 const cards=owned.map(item=>{
  const where=layout[item.id],used=data.houseSheets===item.id||data.housePlush===item.id;
  const action=toys?`<button data-take-toy="${item.id}" class="primary" ${!atHome||townNear?.id!=='toy-cupboard'||data.starterFurniture?.held||data.carriedToy||data.playmatToys.includes(item.id)?'disabled':''}>Carry to playmat</button>${data.playmatToys.includes(item.id)||data.carriedToy===item.id?`<button data-put-toy="${item.id}" class="secondary">Return to shelf</button>`:''}`:canPlaceOnFloor(item)
    ?`<button class="secondary" data-arrange-item="${item.id}" aria-pressed="${active?.id===item.id}">Arrange</button>`
    :`<button class="${used?'secondary':'primary'}" data-bed-item="${item.id}">${used?'Put away':item.kind==='sheet'?'Change bedsheets':'Put on the bed'}</button>`;
  const shelved=(toys||canPlaceOnFloor(item))&&!where&&!data.playmatToys?.includes(item.id)&&data.carriedToy!==item.id;
  const display=shelved&&owned.length>(toys?6:36)?`<button class="secondary" data-display-shelf="${item.id}">Show on shelf</button>`:'';
  return `<article class="shop-item"><div class="shop-item-picture">${itemSVG(item.id)}</div><h3>${item.name}</h3><p>${toys?(data.carriedToy===item.id?'Carrying to the mat':data.playmatToys.includes(item.id)?'On the playmat':'On the toy shelf'):used?'On the bed':where?HOUSE_SLOTS.find(spot=>spot.id===where.slot)?.name:'In storage'}</p>${action}${display}</article>`;
 }).join('');
 showModal('house-collection',`${closeHTML}<h2 id="modalTitle">${toys?'Toy Cupboard':'Store Room'}</h2><p>${toys?'Take an owned toy from this cupboard, return to the living room, then walk to the playmat and use the hand to place it. Tap a toy on the mat to play. Visit the cupboard to take one out.':'Pick an owned item, choose a spot along a wall. It will face the open floor.'}</p><p role="status">${escapeHTML(message)}</p>${cards?`<div class="shop-grid">${cards}</div>`:`<p>${toys?'Buy a toy in the Sunny Day Store to fill your cupboard.':'Buy furniture, decorations or bedding in the Sunny Day Store to fill your storeroom.'}</p><button id="collectionsShop" class="primary">Sunny Day Store</button>`}${toys?'':placement}<button id="collectionsDone" class="secondary">${fromShop?'Back to shop':'Done'}</button>`,true);
 $('modal').querySelectorAll('[data-display-shelf]').forEach(button=>button.onclick=()=>{
  data[toys?'displayToy':'displayFurniture']=button.dataset.displayShelf;
  save();townWorld?.syncHomeItems(data);
  if(atHome)closeModal();else openHouseCollection(view,fromShop,'Your shelf is updated.');
 });
 $('modal').querySelectorAll('[data-take-toy]').forEach(button=>button.onclick=()=>{if(townView!=='house'||phase!=='town-free'||townNear?.id!=='toy-cupboard'||data.starterFurniture?.held||!takeShelfToy(data,button.dataset.takeToy))return;save();syncToyPlay();closeModal();const pad=MAT_SLOTS[Math.min(data.playmatToys.length,MAT_SLOTS.length-1)];beacon.position.set(pad[0],0,pad[1]);beacon.visible=false;matArrangeMode=true;updateArrangeUI();speak(ITEM_LINES.carry);});
 $('modal').querySelectorAll('[data-put-toy]').forEach(button=>button.onclick=()=>{if(putAwayToy(data,button.dataset.putToy)){save();syncToyPlay();openHouseCollection(view,fromShop,'Toy returned to its shelf.');}});
 const redraw=text=>openHouseCollection(view,fromShop,text);
 const finish=()=>fromShop?renderShop():closeModal();
 $('closeModal').onclick=finish;$('collectionsDone').onclick=finish;
 $('collectionsShop')?.addEventListener('click',()=>openShop('shop'));
 $('modal').querySelectorAll('[data-arrange-item]').forEach(button=>button.onclick=()=>{
  houseItemSelection=button.dataset.arrangeItem;redraw('');
  $('houseArrangeTitle').focus();
 });
 $('modal').querySelectorAll('[data-place-house]').forEach(button=>button.onclick=()=>{
  const prior=data.houseLayout[active.id];
  if(!placeHouseItem(data,active.id,button.dataset.placeHouse)){
   redraw('That spot is already in use.');return;
  }
  townWorld?.syncHomeItems(data);
  if(atHome&&!townWorld.canWalk(player.position.x,player.position.z,'house')){
   if(prior)data.houseLayout[active.id]=prior;
   else delete data.houseLayout[active.id];
   townWorld.syncHomeItems(data);
   redraw('Move away from that spot before placing the item.');return;
  }
  if(button.dataset.placeHouse!=='storage'&&prior?.slot!==button.dataset.placeHouse)refillNeed('happiness',15);
  save();redraw(button.dataset.placeHouse==='storage'?'Item returned to storage.':'Item placed in your house.');
 });
 $('modal').querySelectorAll('[data-bed-item]').forEach(button=>button.onclick=()=>{
  if(!chooseBedItem(data,button.dataset.bedItem))return;
  refillNeed('happiness',15);save();townWorld?.syncHomeItems(data);redraw('Bed updated.');
 });
}
$('frontShop').innerHTML=`${stickerSVG()} Shop & wardrobe <span id="frontStickerCount">${data.stickers}</span>`;
$('shopNav').innerHTML=`${stickerSVG()} Shop <span id="navStickerCount">${data.stickers}</span>`;
$('frontShop').onclick=()=>openShop('shop');$('shopNav').onclick=()=>openShop('shop');$('inGameWardrobe').onclick=()=>openShop('wardrobe');

// Chapter 03 follows the supplied book's six food questions, with parent-led speaking.
function setLessonLabels(){if(lesson==='comparison'){$('modeLabel').textContent='Toy Parade · About 3 minutes';$('welcome').querySelector('.session-details span').textContent='◷ About 3 minutes';$('quest').querySelector('.pill').textContent='ABBY’S TOY PARADE';$('playNav').textContent='Toy Parade';return;}if(lesson==='cat'){$('modeLabel').textContent='Can you see the cat? · 3–5 minutes';$('quest').querySelector('.pill').textContent='CAN YOU SEE THE CAT?';$('playNav').textContent='Find Cat';return;}if(lesson==='phonics'){$('modeLabel').textContent='Sound Safari · About 3 minutes';$('welcome').querySelector('.session-details span').textContent='◷ About 3 minutes';$('quest').querySelector('.pill').textContent='SOUND SAFARI PHONICS';$('playNav').textContent='Sound Safari';return}if(lesson==='body'){$('modeLabel').textContent='Move, find & say · About 3 minutes';$('welcome').querySelector('.session-details span').textContent='◷ About 3–5 minutes';$('quest').querySelector('.pill').textContent='BODY BOOGIE';$('playNav').textContent='Body Boogie';return}const story=lesson==='wants';$('modeLabel').textContent=story?'A story to tell · About 3 minutes':'A guided adventure · Ages 4+';$('welcome').querySelector('.session-details span').textContent=story?'◷ About 3 minutes':'◷ About 3 minutes';$('quest').querySelector('.pill').textContent=story?'WHAT DO YOU WANT?':lesson==='letters'?'LETTER GARDEN':'FIND THE MISSING BALL';$('playNav').textContent=story?'Playhouse':lesson==='letters'?'Letter Garden':'Playroom';}
function wantsPlan(){showModal('plan',`${closeHTML}<div class="eyebrow">PARENT PREVIEW · CHAPTER 03 · ABOUT 3 MINUTES</div><h2 id="modalTitle">What do you want?</h2><p>A baby is crying. Pick two foods freely from the fridge or table, then offer milk. You can choose milk sooner. Baby reacts as each food is offered.</p><div class="learning-card"><small>FROM YOUR BOOK · EXACT FOOD QUESTIONS</small>${WANT_ITEMS.filter(word=>word!=='milk').map(word=>`<strong>${wantQuestion(word)}</strong>`).join('')}<small>MATCHING MILK QUESTION & SHOW-AND-TELL</small><strong>Do you want the milk?</strong><strong>What do you want?</strong><strong>I want [my choice].</strong><strong>The baby wants milk.</strong></div><p class="note-caption">Practise “Do you want the [food]?” with the foods you choose. Open the fridge or table pictures and tap your choice. Try or skip each practice; food moves to Baby without another trip. Finish with one easy show-and-tell sentence and an optional second. A parent accepts only the final show-and-tell. Foods are shuffled each game. About three minutes, with no speaking deadline.</p><div class="status-box">Only pretend food is used. A grown-up puppet helps the baby at the end. No microphone access is needed. A nearby grown-up accepts the final show-and-tell.</div><button id="wantsBegin" class="primary">Approve & start →</button>`);wireClose();$('wantsBegin').onclick=()=>beginWants();}
async function beginWants(){if(!selected){friends();return}if(!startTownStory())return;audioUnlocked=true;music.start('game');closeModal();const token=++sessionToken;phase='preparing';completed=false;helpCount=0;newXP=0;wantIndex=0;wantStage='opening';wantChoice='milk';wantMode='choose';wantPicked='';wantUsed=new Set();wantRound=createWantRound();wantWorld.reset(wantRound);setLessonWorld();wideView=true;cameraOrbit.yaw=0;cameraOrbit.pitch=0;player.visible=true;player.position.set(2,0,3.6);player.rotation.y=-.3;parkGuide();ball.visible=false;beacon.visible=false;clearLearningTray();$('welcome').hidden=true;$('roomTag').hidden=true;$('quest').hidden=false;$('sceneTools').hidden=false;$('playControls').hidden=true;$('listening').hidden=true;document.body.classList.remove('speaking-turn');$('parentDot').hidden=true;$('targetLabel').hidden=true;document.body.classList.add('playing','story-learning');$('speakerName').textContent='ROSITA';dialogue('The baby is crying.','Let’s find out what he wants. We can help together.');drawSteps(0);resize();if(token!==sessionToken||phase!=='preparing')return;phase='want-intro';if(typeof playChapterIntro==='function'){playChapterIntro('wants',()=>wantSpeaking('opening'));return;}speak('The baby is crying. Let us find out what he wants. Can you help me?',()=>{if(token===sessionToken&&phase==='want-intro')wantSpeaking('opening')});}
function wantTarget(){if(wantMode==='deliver')return new THREE.Vector3(4.7,0,2.5);const fridge=new THREE.Vector3(3.1,0,-2.7),table=new THREE.Vector3(-3.6,0,1.9);return player.position.distanceTo(fridge)<player.position.distanceTo(table)?fridge:table;}

function wantSpeakingTarget(){if(wantStage==='opening')return 'What do you want?';if(wantStage==='name')return `I picked ${wantPicked}.`;if(wantStage==='question')return wantQuestion(wantPicked);if(wantStage==='choice')return `I want ${wantChoice}.`;return 'The baby wants milk.';}

function wantSpeaking(stage){if(typeof bodyTools==='function')bodyTools();if(stage==='opening'){wantFindFood();return;}wantStage=stage;phase='want-say';stopInput();beacon.visible=false;clearLearningTray();$('playControls').hidden=true;$('targetLabel').hidden=true;$('listening').hidden=false;$('parentDot').hidden=true;$('speakerName').textContent=stage==='choice'?'ROSITA':'YOUR TURN';const word=['name','question'].includes(stage)?wantPicked:stage==='choice'?wantChoice:'milk';const prompt=stage==='opening'?'What could you ask the baby?':stage==='name'?`Tell your friend what you picked: ${word}.`:stage==='question'?`Ask the baby about ${word}.`:stage==='choice'?'Tell Rosita what you want.':'Tell the story. What does the baby want?';dialogue(prompt,SOCIAL_LINES.next);if(stage!=='opening')learningTray(`<div class="want-speaking-picture">${wordPicture(word)}<span>${word}</span></div>`);drawSteps(stage==='opening'?0:stage==='question'?wantIndex+1:stage==='choice'?7:8);updateSpeakingControls();}
function wantHint(short){demonstratePronunciation(short)}
function wantFindFood(){phase='explore';wantMode='choose';if(typeof schoolKitchenTools==='function')schoolKitchenTools();stopInput();clearLearningTray();$('listening').hidden=true;document.body.classList.remove('speaking-turn');$('parentDot').hidden=true;beacon.visible=false;$('playControls').hidden=false;$('targetLabel').hidden=false;lastNear=null;dialogue(wantIndex<2?`Choose a food to try · ${wantIndex} / 2 trials`:'Two ideas tried. Now find the milk!','Open the fridge or look on the table. Tap a food picture to choose it for Baby.');speak(FOOD_PICTURE_LINES.baby);}
function tapWantFood(x,y){if(phase!=='explore'||wantMode!=='choose'||!$('modalShade').hidden)return;const r=renderer.domElement.getBoundingClientRect();const ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1),camera);const word=wantWorld.pick(ray);if(word){const item=wantRound.find(i=>i.word===word),to=item?.location==='fridge'?new THREE.Vector3(3.1,0,-2.7):new THREE.Vector3(-3.6,0,1.9);if(player.position.clone().setY(0).distanceTo(to)>=1.75){stopInput();schoolMove={kind:'story',to,start:player.position.clone(),elapsed:0,food:word};return;}selectTaskView();chooseWantFood(word);}else if(ray.intersectObject(wantWorld.door,true).length&&typeof schoolGoKitchen==='function')schoolGoKitchen(true);}


function chooseWantFood(word){if(phase!=='explore'||wantMode!=='choose'||!$('modalShade').hidden)return;const item=wantRound.find(i=>i.word===word);if(!item||wantUsed.has(word))return;const at=item.location==='fridge'?new THREE.Vector3(3.1,0,-2.7):new THREE.Vector3(-3.6,0,1.9);if(player.position.clone().setY(0).distanceTo(at)>=1.75)return;if(item.location==='fridge'&&!wantWorld.fridgeOpen){dialogue('Open the fridge first.','Use the hand near its door.');return;}if(wantIndex>=2&&word!=='milk'){dialogue(wantIndex<2?'Save the milk for after two food trials.':'Now it is time to try milk.','Choose another available food.');return;}wantPicked=word;wantWorld.pickup(word);wantSpeaking('question');}

function collectWant(){if(phase!=='explore'||!$('modalShade').hidden||player.position.clone().setY(0).distanceTo(wantTarget())>=1.75)return;if(wantMode==='deliver'){wantSpeaking('question');return;}if(wantTarget().x>0){wantWorld.toggleFridge();if(!wantWorld.fridgeOpen)taskCamera.clear();dialogue(wantWorld.fridgeOpen?'The fridge is open!':'The fridge is closed.',wantWorld.fridgeOpen?'Tap a food picture. You choose what to try.':'Use the hand to open it again.');schoolKitchenTools(wantWorld.fridgeOpen?'fridge':undefined);}else{dialogue('What would you like from the table?','Tap a food picture on the table.');schoolKitchenTools('table');}}

function acceptWant(){if(phase!=='want-say')return;closeModal();stopSpeech();$('listening').hidden=true;document.body.classList.remove('speaking-turn');$('parentDot').hidden=true;if(wantStage==='opening'){wantFindFood();return;}if(wantStage==='name'){wantStage='question';acceptWant();return;}if(wantStage==='name-legacy'){wantMode='deliver';phase='explore';clearLearningTray();beacon.position.copy(wantTarget());beacon.visible=true;lastNear=null;$('playControls').hidden=false;$('targetLabel').hidden=false;dialogue(`Carry the ${wantPicked} to Baby.`,'Walk onto the yellow spot by Baby to ask your question.');return;}if(wantStage==='choice'){wantSpeaking('show');return;}if(wantStage==='show'){clearLearningTray();phase='rating';rating=helpCount>=3?30:helpCount?40:50;ratePanel();return;}
 phase='want-response';const word=wantPicked,yes=word==='milk';wantUsed.add(word);wantWorld.offer(word);cheerHelpers();dialogue(wantAnswer(word),yes?'A grown-up helps Baby with milk. Baby is happy!':'Baby shakes his head gently. Let us try your next idea.');learningTray(`<div class="want-story-response"><strong>${wantAnswer(word)}</strong><button id="wantNext" class="primary">${yes?'Tell your favourite →':'Choose another food →'}</button></div>`);$('wantNext').disabled=false;$('wantNext').onclick=advanceWant;speak(wantAnswer(word));}
function advanceWant(){if(phase!=='want-response'||$('wantNext').disabled)return;phase='want-next';if(wantPicked==='milk'){phase='rating';ratePanel();return;}wantIndex++;wantFindFood();}

function wantPreference(){phase='want-preference';$('speakerName').textContent='ROSITA';dialogue('What do you want?','Choose your own favourite, then tell Rosita.');learningTray(`<div class="want-food-grid preference-grid">${shuffled(WANT_ITEMS).map(word=>`<button data-want-choice="${word}" aria-label="I want ${word}">${wordPicture(word)}<strong>${word}</strong></button>`).join('')}</div>`);document.querySelectorAll('[data-want-choice]').forEach(button=>button.onclick=()=>chooseWantPreference(button.dataset.wantChoice));speak('What do you want? Choose something you like.');}
function chooseWantPreference(word){if(phase!=='want-preference'||!WANT_ITEMS.includes(word))return;wantChoice=word;wantSpeaking('choice');}

// Manual speaking flow: a model is optional and only a parent advances the turn.
function shorterSpeakingTarget(){if(phase==='family-say'&&lesson===STATIONERY.id)return stationeryWorld.current.starter||stationeryWorld.current.sentence;if(phase==='workshop-say')return (workshopSpeaking.match(/[^.!?]+[.!?]?/)?.[0]||workshopSpeaking).trim();if(phase==='family-say'&&lesson===FAMILY_GALLERY.id)return familyGalleryWorld.current.starter;if(phase==='family-say'&&lesson===TRANSPORTATION.id)return ['Where is the train?','It is yellow.','It has two wheels.','It goes on water.','Can it fly?',transportationWorld.picked?.description][familyIndex];if(phase==='family-say')return familyStory.adventure?familyStory.beats[familyIndex].sentence:familyStory.beats[familyIndex].word;if(phase==='parade-say')return paradeWord;if(phase==='cat-say')return CAT_TURNS[catIndex].short;if(phase==='phonics-say')return currentPhonicsTask().word||PHONICS[currentPhonicsTask().letter||phonicsPair[0]].words[0];if(phase==='body-say')return missionLabel(currentBodyMission());if(phase==='alpha-say')return alphaSteps[alphaIndex].word;if(phase==='want-say')return wantStage==='opening'?'What?':wantStage==='question'?wantPicked:wantStage==='choice'?wantChoice:'milk';return phase==='ask'?'Where?':places[place].prep;}
function demonstratePronunciation(short=false){if(phase==='easy-show'&&!storyTell(lesson)){speak(currentOralCue());return;}if(short){approveSpeaking();return;}if(!speakingPhase())return;if(short)helpCount++;closeModal();const model=short?shorterSpeakingTarget():speakingTarget(),token=sessionToken,turn=phase,target=speakingTarget();updateSpeakingControls('Listen to the pronunciation…');$('modelSentence').hidden=false;$('modelSentence').textContent=model;const wasSound=sound;sound=true;speak(model,()=>{if(token!==sessionToken||phase!==turn||speakingTarget()!==target)return;updateSpeakingControls();$('modelSentence').hidden=false;$('modelSentence').textContent=model});sound=wasSound;}
function approveSpeaking(fromVoice=false){
 if(!speakingPhase()||!parentApprovalReady||(fromVoice!==true&&performance.now()-lastApprovalAt<450))return;
 lastApprovalAt=performance.now();parentApprovalReady=false;$('nearbyApprove').disabled=true;
 if(typeof livePractice!=='undefined')livePractice.cancel();
 stopSpeech();schoolCelebrateOral();
}
function voiceStatus(text){
 const status=$('voiceStatus');
 if(status.textContent!==text)status.textContent=text;
 const banner=$('speakingBanner');
 const state=text==='Listening…'||text.startsWith('Your turn.')||text.startsWith('Heard you. You can')?'answer':
   text==='Listen to the question.'?'question':'waiting';
 if(banner.dataset.cue!==state){
   banner.dataset.cue=state;
   $('speakingCueLabel').textContent=state==='answer'?'Your turn · speak now':state==='question'?'Listen to the question':'Get ready';
 }
}
function voiceTurn(){
 if(townView||npcTalk)return null;
 if(phase==='show-favourite'&&campus?.favourites?.length){
   const options=campus.favourites.flatMap((animal,i)=>['the ','a ',''].map(article=>({model:'I choose '+article+animal.userData.voiceName+'.',value:i})));
   return {options,hint:'Say a full sentence, like “I choose the '+campus.favourites[0].userData.voiceName+'.”',accept:i=>danceWithFavourite(campus.favourites[i])};
 }
 if(phase==='ball-pick-voice')return {options:[{model:'I pick up the ball.',value:true}],hint:'Say “I pick up the ball.”',accept:finishVoiceBallPickup};
 if(phase==='campus-task'&&campus?.isCircle&&campus.active){
   const s=campus.active,words=s.speaker==='player'?[...campus.classroom.cases[2].items.keys()].filter(w=>!campus.stations.some(t=>campus.completed.has(t.index)&&t.word===w)):[s.word];
   const options=words.flatMap(word=>['the ','a '].map(article=>({model:'I pick up '+article+word+'.',value:word})));
   return {options,hint:s.speaker==='player'?'Say a full sentence, like “I pick up the '+(words[0]||s.word)+'.”':'Say “I pick up the '+s.word+'.”',accept:circleChoose};
 }
 if(phase==='campus-task'&&campus?.pending){
   if(storyTell(lesson))return null;
   const s=campus.pending;
   if(['trace','paint'].includes(s.effect))return null;
   const action='I '+s.action.replace(/^./,letter=>letter.toLowerCase()).replace(/\byour\b/g,'my').replace(/[.!?]+$/,'')+'.';
   const options=[{model:action,value:true}];
   if(s.kind==='ask')options.push({model:s.sentence,value:true});
   return {options,hint:'Try saying “'+action+'”',accept:campusDoTask};
 }
 if(!speakingPhase()||!parentApprovalReady)return null;
 const model=speakingTarget(),options=[{model,value:true}];
 if(phase==='campus-say'&&lesson===KITE_KING.id)for(const alternative of campus.active.alternatives)options.push({model:alternative,value:true});
 if(campus?.isMuseum&&phase==='campus-say'&&campus.museumStage==='guess')options.push({model:'It is '+(/^[aeiou]/i.test(campus.active.word)?'an ':'a ')+campus.active.word+'.',value:true});
 if(campus?.isCircle&&phase==='campus-say'&&campus.active.speaker!=='player')options.push(
   {model:'This is my '+campus.active.word+'.',value:true},
   {model:'I have '+(/^[aeiou]/i.test(campus.active.word)?'an ':'a ')+campus.active.word+'.',value:true});
 if(phase==='easy-show')for(const sentence of model.split(/[.!?]+/).map(t=>t.trim()).filter(Boolean)){
   // Keep the cat's location, and allow the first complete descriptive sentence elsewhere.
   if(lesson!=='cat'||/\b(under|behind|inside|in|on)\b/i.test(sentence))options.push({model:sentence,value:true});
 }
 return {options,openSentence:true,freeTalk:phase==='easy-show',hint:phase==='easy-show'?'Say one or two sentences in your own words.':'Answer in a full sentence.',accept:()=>{if(!storyTell(lesson)||phase!=='easy-show')approveSpeaking(true);else voiceStatus('Your grown-up can finish the story when you are ready.');}};
}
function voiceKey(turn){
 return JSON.stringify([sessionToken,phase,campus?.active?.index,campus?.pending?.index,turn.options]);
}
function voiceTurnAvailable(){
 return $('modalShade').hidden&&!document.hidden&&!speechActive;
}
function syncLivePractice(){
 const dock=$('voiceDock'),button=$('voiceTry'),hint=$('voiceHint'),turn=voiceTurn();
 $('voiceOff').hidden=!livePractice.mode;
 $('voiceSettings').hidden=!livePractice.mode;
 hint.hidden=!livePractice.mode||(!livePractice.attempt&&!livePractice.automatic);
 hint.disabled=livePractice.paused;
 if(dock.hidden===!!turn){dock.hidden=!turn;resize();}
 if(!turn||!$('modalShade').hidden||document.hidden){
   oralExchange=null;oralTap='';livePractice.releasePrepared();livePractice.tick(null);
   return;
 }
 const key=voiceKey(turn);
 if(dock.dataset.turn!==key){
   if(livePractice.attempt&&livePractice.turn?.key!==key)livePractice.cancel();
   dock.dataset.turn=key;voiceStatus(turn.hint);
 }
 const current=()=>dockedVoiceKey()===key;
 const readyTurn={key,status:voiceStatus,valid:current,freeTalk:turn.freeTalk,
  match:transcript=>{
    const matches=new Set(turn.options.filter(option=>voiceMatches(transcript,option.model)).map(option=>option.value));
    if(matches.size===1)return matches.values().next().value;
    return turn.openSentence&&isCompleteSpokenSentence(transcript)?true:undefined;
  },
  accept:choice=>turn.accept(choice)
 };
 if(!speakingPhase()){
   if(speechActive){button.disabled=true;livePractice.tick(null);return;}
   livePractice.tick(readyTurn);
   if(oralTap===key){oralTap='';livePractice.requestTurn();livePractice.tick(readyTurn);}
   button.textContent=livePractice.mode?'My turn':'Enable live voice';button.disabled=livePractice.busy;
   return;
 }
 if(oralExchange?.key!==key){
   livePractice.releasePrepared();oralExchange=null;
 }
 // Open the input while the preceding line is still playing; the question waits
 // for both setup and a free narration channel. Recording starts at handoff.
 button.textContent=livePractice.mode?'My turn':'Enable live voice';
 if(!speechActive&&oralExchange?.stage==='prompt'){
   oralExchange=null;livePractice.releasePrepared();
 }
 if(oralExchange?.stage==='ready'){
   if(speechActive){button.disabled=true;return;}
   const wantsTap=oralTap===key;
   if(wantsTap)oralTap='';
   livePractice.tick(readyTurn);
   if(wantsTap){livePractice.requestTurn();livePractice.tick(readyTurn);}
   button.disabled=livePractice.busy;
   return;
 }
 if(oralExchange?.stage==='primed'&&!speechActive){
   const exchange=oralExchange;
   exchange.stage='prompt';button.disabled=true;
   voiceStatus('Listen to the question.');
   speak(currentOralCue(),()=>{
     if(oralExchange!==exchange||!current())return;
     exchange.stage='ready';
     voiceStatus(livePractice.mode?'Starting microphone…':'Your turn. You can enable live voice here.');
     syncLivePractice();
   });
   return;
 }
 const automatic=livePractice.automatic&&!livePractice.paused,manual=oralTap===key;
 button.disabled=livePractice.busy||!!oralExchange||speechActive;
 if(oralExchange||livePractice.busy)return;
 if(livePractice.mode&&!automatic&&!manual){if(!speechActive)voiceStatus('Tap My turn to hear the question.');return;}
 const exchange=oralExchange={key,stage:'preparing'};
 if(livePractice.mode)voiceStatus('Getting the microphone ready…');
 const primed=prepared=>{
   if(oralExchange!==exchange)return;
   const activeTurn=voiceTurn();
   if(!prepared||!$('modalShade').hidden||document.hidden||!activeTurn||voiceKey(activeTurn)!==key){
     livePractice.releasePrepared();oralExchange=null;return;
   }
   exchange.stage='primed';
   syncLivePractice();
 };
 if(livePractice.mode)livePractice.prepareForCue(key).then(primed);
 else primed(true);
}
function dockedVoiceKey(){
 if(!voiceTurnAvailable())return '';
 const turn=voiceTurn();
 return turn?voiceKey(turn):'';
}
function chooseLiveVoice(){
 if(!livePractice.mode){openVoiceSetup();return;}
 const key=dockedVoiceKey();
 if(!key||livePractice.busy)return;
 oralTap=key;
 syncLivePractice();
}
function openVoiceSetup(){
 showModal('voice-practice',`${closeHTML}<h2 id="modalTitle">Live voice practice</h2><p>With automatic listening, the game asks one question and opens the mic for the answer. In manual mode, tap My turn to start. Pause to give a hint. With replay enabled, the game keeps accepted answers in this page until you leave the story. If your browser cannot record and recognise together, you can still review the words it heard.</p><button id="voiceCheck" class="secondary">Test microphone</button><div id="voiceCheckHelp" class="note-caption" role="status"></div><label><input type="checkbox" id="voiceAuto" ${(!voiceSetupUsed||livePractice.automatic)?'checked':''}> Listen automatically on each speaking turn</label><label><input id="voiceRecord" type="checkbox" ${(!voiceSetupUsed||livePractice.recordAnswers)?'checked':''}> Record successful answers for replay (optional)</label>${livePractice.supported&&livePractice.localSupported?'<button id="voiceLocal" class="primary" disabled>Checking English packs…</button>':''}<p>Browser speech recognition may send microphone audio to your browser’s speech service. On Android this mode uses one microphone at a time and may advance the story without saving an audio clip.</p><button id="voiceBrowser" class="primary" ${livePractice.supported?'':'disabled'}>Use browser speech recognition</button><p id="voiceSetupStatus" role="status"></p><small id="voicePackReport"></small>${window.top!==window.self?'<a class="secondary" target="_blank" rel="noopener" href="'+escapeHTML(location.href)+'">Open game in a browser tab</a>':''}`);
 wireClose();
 const local=$('voiceLocal'),report=$('voicePackReport'),record=$('voiceRecord');
 record.disabled=!livePractice.canRecord||livePractice.android||livePractice.appleSpeech;
 const packStatus=$('voiceSetupStatus');
 livePractice.inspectLocalPacks().then(packs=>{
   if($('voicePackReport')!==report)return;
   report.textContent=packs.map(({option,state})=>option.langs[0]+' · '+state).join('   /   ');
   const ready=packs.some(({state})=>state==='available');
   const download=packs.some(({state})=>state==='downloadable'||state==='downloading');
   if(local){
     local.disabled=!ready&&!download;
     local.textContent=ready?'Use on-device recognition':download?'Install English pack':'On-device recognition unavailable';
   }
   if(ready||download)return;
   if(packs.some(({state})=>state==='blocked')){
     packStatus.textContent='This view blocks the local pack check. Open the site in its own browser tab and retry.';
   }else if(livePractice.appleSpeech){
     packStatus.textContent='Choose browser speech recognition on this device. It can advance a turn with your voice. Voice replay depends on the browser.';
   }else if(livePractice.android){
     packStatus.textContent='Chrome on Android does not provide downloadable English packs for this web API. Use browser speech recognition for live voice here. For local English packs, open the game in desktop Chrome.';
   }else packStatus.textContent='This browser did not report a usable local English pack. Check in an up-to-date desktop Chrome tab.';
 });
 const check=$('voiceCheck'),help=$('voiceCheckHelp');
 check.onclick=async()=>{
   check.disabled=true;help.textContent='Waiting for microphone permission…';
   const status=await livePractice.checkMicrophone();
   if($('voiceCheck')!==check)return;
   help.textContent={
     ready:livePractice.supported?'Microphone works. Choose a recognition mode below.':'Microphone works. This browser has no compatible speech recognition for the game.',
     embedded:'The preview blocks the microphone. Open the game in its own browser tab and test again.',
     permission:'Permission was blocked. Allow the microphone for this game page in your browser’s website settings, then test again.',
     missing:'No microphone was found.',
     busy:'The microphone could not start. Wait a moment and test again. If it still fails, check the selected input in Chrome and macOS.',
     unavailable:'Microphone access is unavailable. Open the game in Safari or Chrome and test again.'
   }[status];
   check.disabled=false;
 };
 const enable=async mode=>{
   if(livePractice.micCheckPending)return;
   const automatic=$('voiceAuto').checked;
   const capture=!record.disabled&&record.checked;
   const panel=$('voiceSetupStatus'),buttons=[$('voiceLocal'),$('voiceBrowser')].filter(Boolean);
   const enabled=buttons.filter(control=>!control.disabled);
   buttons.forEach(control=>control.disabled=true);
   panel.textContent=mode==='local'?'Preparing English recognition…':'Preparing microphone…';
   try{
     if(await livePractice.enable(mode,message=>{if($('voiceSetupStatus')===panel)panel.textContent=message;})){
       if($('voiceSetupStatus')===panel){oralExchange=null;oralTap='';livePractice.automatic=automatic;livePractice.recordAnswers=capture;voiceSetupUsed=true;livePractice.paused=false;closeModal();voiceStatus(automatic?'Ready to listen.':'Mic paused. Tap My turn when ready.');}
       else livePractice.mode='';
       return;
     }
     panel.textContent={
       blocked:'This view blocks local recognition. Open the game in its own browser tab and try again, or choose browser recognition below.',
       download:'The English pack did not finish installing. Try again online, or choose browser recognition below.',
       error:'The browser could not check its installed English packs. Open the game in a desktop Chrome tab and retry.',
       unsupported:'The browser did not report a usable local English pack.'
     }[livePractice.setupIssue]||'Speech recognition could not be enabled.';
   }catch{panel.textContent='Speech recognition could not be enabled here.';}
   enabled.forEach(control=>control.disabled=false);
 };
 if($('voiceLocal'))$('voiceLocal').onclick=()=>enable('local');
 $('voiceBrowser').onclick=()=>enable('browser');
}
function mountVoiceReplay(){
 if(!livePractice.answers.length&&!livePractice.clips.length)return;
 const panel=document.createElement('section');
 panel.className='story-voice-replay';
 panel.innerHTML='<h3>My story answers</h3><ol id="voiceAnswerList"></ol>'+
  (livePractice.clips.length?'<button type="button" class="secondary" id="voiceReplay">Play full replay</button><span role="status" id="voiceReplayStatus"></span>':'<p>This browser saved the words it heard.</p>');
 const list=panel.querySelector('#voiceAnswerList');
 for(const answer of livePractice.answers){
  const row=document.createElement('li');row.textContent=answer;list.appendChild(row);
 }
 const confirm=$('confirmXP');
 if(confirm)confirm.before(panel);else $('modal').append(panel);
 if($('voiceReplay'))$('voiceReplay').onclick=()=>livePractice.playback($('voiceReplay'),$('voiceReplayStatus'));
}
$('voiceTry').onclick=chooseLiveVoice;
$('frontVoiceHelp').onclick=openVoiceSetup;
$('voiceSettings').onclick=openVoiceSetup;
$('voiceOff').onclick=()=>{livePractice.mode='';livePractice.pause();voiceStatus('Microphone is off.');};
$('voiceHint').onclick=()=>{oralExchange=null;oralTap='';livePractice.pause();voiceStatus('Mic paused. Give your hint, then tap My turn.');};
document.addEventListener('visibilitychange',()=>{if(document.hidden){livePractice.cancel();livePractice.stopPlayback();}});
window.addEventListener('pagehide',()=>livePractice.reset());
document.addEventListener('visibilitychange',()=>{if(document.hidden&&livePractice.mode)livePractice.pause();});
function currentMusicScene(){
 if(phase==='landing')return 'garden';
 if(townView==='gallery'||['chapter','home'].includes(phase))return 'front';
 return 'game';
}
function startMusicOnGesture(event){
 if(!event.isTrusted||event.target.closest?.('#frontMusic, #musicButton')||
    !music.enabled||music.timer||document.hidden||phase==='town-night')return;
 music.start(currentMusicScene()).then(started=>{
  if(started){audioUnlocked=true;updateProgress();}
 });
}
for(const event of ['pointerup','click','keydown'])document.addEventListener(event,startMusicOnGesture);
async function startGardenMusic(){
 if(await music.start('garden')){
  audioUnlocked=true;
  updateProgress();
 }
}
function startWelcomeMusic(){audioUnlocked=true;if(data.musicEnabled!==false){music.setEnabled(true);music.start('front')}updateProgress();}
function toggleBackgroundMusic(){const enable=data.musicEnabled===false||!audioUnlocked;audioUnlocked=true;data.musicEnabled=enable;music.setEnabled(enable);if(enable)music.start(phase==='landing'?'garden':['chapter','home'].includes(phase)?'front':'game');save();updateProgress();}
$('pronunciationButton').onclick=()=>demonstratePronunciation(false);$('shortPhraseButton').onclick=()=>demonstratePronunciation(true);$('nearbyApprove').onclick=approveSpeaking;$('frontMusic').onclick=toggleBackgroundMusic;
for(const id of ['frontShop','frontVocabulary','frontParent'])$(id).addEventListener('click',startWelcomeMusic);

function sessionWords(){if(lesson==='phonics'&&(safariSession||safariReport))return [...SAFARI_WORDS];if(campus?.enabled&&lesson==='comparison')return [...new Set(campus.stations.flatMap(s=>[...s.words,...(PARADES[s.act]?.words||[])]))];if(typeof campus!=='undefined'&&campus?.enabled)return [...new Set(campus.stations.flatMap(s=>s.words||[s.word]))];if(lesson.startsWith('mac-'))return [...new Set(familyStory.beats.map(b=>b.word))];if(lesson==='comparison')return [...new Set(paradeRounds.flatMap(k=>[...PARADES[k].animals,...PARADES[k].words]))];if(lesson==='cat')return ['cat','bed','chair','basket','under','on','in'];if(lesson==='phonics')return phonicsWords(phonicsPair);return lesson==='body'?[...bodyWords]:lesson==='wants'?[...WANT_ITEMS]:lesson==='letters'?[...VOCABULARY_WORDS()]:['in','on','under'];}
function VOCABULARY_WORDS(){return [...new Set(ALPHABET_STEPS.map(x=>x.word))];}
function openJournal(filters={}){const entries=data.journal.filter(e=>noteMatches(e,filters));showModal('journal',`${closeHTML}<div class="eyebrow">PARENT LEARNING JOURNAL</div><h2 id="modalTitle">Small steps worth remembering</h2><p>Observations and game feedback, organized for the next adventure. Notes stay in this browser; export a copy to keep or share.</p><div class="journal-filters"><label>Chapter<select id="journalLesson"><option value="">All chapters</option>${Object.entries(LESSONS).map(([id,l])=>`<option value="${id}" ${filters.lesson===id?'selected':''}>${l.title}</option>`).join('')}</select></label><label>Category<select id="journalCategory"><option value="">All categories</option>${Object.entries(NOTE_CATEGORIES).map(([id,label])=>`<option value="${id}" ${filters.category===id?'selected':''}>${label}</option>`).join('')}</select></label><label>Word or phrase<input id="journalQuery" value="${escapeHTML(filters.query||'')}" placeholder="e.g. nose or pronunciation"></label></div><button id="filterNotes" class="secondary">Filter notes</button><button id="exportNotes" class="secondary">Download all notes (JSON)</button><p>${entries.length} matching sessions · ${data.journal.length} total</p>${entries.map(e=>`<article class="journal-entry"><strong>${escapeHTML(LESSONS[e.lesson]?.title||e.sentence)}</strong><small>${new Date(e.date).toLocaleString('en-HK',{timeZone:'Asia/Hong_Kong'})} · ${escapeHTML(e.character||'Friend')} · +${e.xp} XP</small><p>${escapeHTML((e.words||[]).join(' · ')||e.sentence)}</p>${Object.entries(e.categories||{}).filter(([,v])=>v).map(([k,v])=>`<h3>${NOTE_CATEGORIES[k]||escapeHTML(k)}</h3><p>${escapeHTML(v)}</p>`).join('')}${e.note?`<h3>${reviewTags(e.note).map(key=>NOTE_CATEGORIES[key]).join(' · ')}</h3><p>${escapeHTML(e.note)}</p>`:''}${!e.note&&!Object.values(e.categories||{}).some(Boolean)?'<p>No parent note added.</p>':''}${e.phonics?`<details><summary>Phonics session details</summary><p>Letters: ${escapeHTML(e.phonics.pair.join(' / '))} · Guide: ${escapeHTML(e.phonics.guide)}<br>${escapeHTML(e.phonics.tags.join(' · '))}</p></details>`:''}${e.bodyResults?`<details><summary>In-game body word observations</summary><p>${Object.entries(e.bodyResults).map(([w,r])=>`${escapeHTML(w)}: ${r.misses||0} identification retries; ${r.confirmed??(r.speakingConfirmed?1:0)} spoken missions confirmed by parent${r.sentences?.length?'; '+r.sentences.map(escapeHTML).join(' / '):''}`).join('<br>')}</p></details>`:''}</article>`).join('')||'<p>No sessions match these filters.</p>'}`,true);wireClose();$('filterNotes').onclick=()=>openJournal({lesson:$('journalLesson').value,category:$('journalCategory').value,query:$('journalQuery').value.trim()});$('exportNotes').onclick=()=>{const blob=new Blob([JSON.stringify({schemaVersion:1,exportedAt:new Date().toISOString(),timezone:'Asia/Hong_Kong',sessions:data.journal.map(entry=>({...entry,reviewCategories:reviewTags(entry.note)}))},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='little-street-parent-notes.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};}
function bodyTitle(){selected=null;if(player)player.visible=false;$('chapterPage').innerHTML=`<button id="titleBack" class="chapter-back">← Choose another adventure</button><div class="chapter-content"><span class="chapter-number">CHAPTER 04 · THE PARK STAGE</span><h1 id="chapterTitle">Ready for the<br><em>Body Boogie?</em></h1><p>The friends need a body-part detective!<br>Explore the park, visit your friends, and get the show ready.</p><div class="chapter-targets">${bodyWords.map(w=>`<span>${w}</span>`).join('')}</div><button id="chapterContinue" class="front-start">Choose your friend →</button><small>Walk → tap a part on a friend → speak → next mission.<br>Four surprise body parts in about three minutes.</small></div>`;$('titleBack').onclick=showChapter;$('chapterContinue').onclick=openCharacterSelect;}
function bodyPlan(fromTitle=false){let draft=new Set(bodyWords);showModal('body-plan',`${closeHTML}<div class="eyebrow">PARENT SETUP · BODY BOOGIE</div><h2 id="modalTitle">Choose today’s body words</h2><p>Pick words from your poster. Your child approaches Bert and Ernie, follows a clear red arrow to a body part, and practises a simple sentence. Each visit has four short turns using your chosen words.</p><div class="choice-row"><button id="bodyStarter">Starter four</button><button id="bodyClear">Clear all</button></div>${Object.entries(BODY_GROUPS).map(([group,words])=>`<fieldset class="body-word-group"><legend>${group}</legend>${words.map(w=>`<label><input type="checkbox" data-body-word="${w}" ${draft.has(w)?'checked':''}> ${w}</label>`).join('')}</fieldset>`).join('')}<label class="body-side-setting"><input id="bodySides" type="checkbox" ${data.bodySides!==false?'checked':''}> Include left and right for paired parts</label><p class="note-caption">“Left” and “right” belong to the friend, not the screen. When facing you, their left is on your right. Examples: “This is the left hand.” or “This is the nose.” Small parts use a closer view of the same 3D character.</p><p id="bodySelectionInfo" role="status"></p><button id="bodyPlanSave" class="primary">${fromTitle?'Save words & return':'Approve words & start →'}</button>`,true);wireClose();const paint=()=>{$('bodySelectionInfo').textContent=draft.size?`${draft.size} words available · 4 short red-arrow turns`:'Select at least one word to continue.';$('bodyPlanSave').disabled=!draft.size;document.querySelectorAll('[data-body-word]').forEach(c=>c.checked=draft.has(c.dataset.bodyWord));};document.querySelectorAll('[data-body-word]').forEach(c=>c.onchange=()=>{c.checked?draft.add(c.dataset.bodyWord):draft.delete(c.dataset.bodyWord);paint();});$('bodyStarter').onclick=()=>{draft=new Set(BODY_START);paint()};$('bodyClear').onclick=()=>{draft.clear();paint()};$('bodyPlanSave').onclick=()=>{bodyWords=validBodyWords([...draft]);data.bodyWords=bodyWords;data.bodySides=$('bodySides').checked;save();if(fromTitle){closeModal();bodyTitle();}else beginBody();};paint();}
function currentBodyMission(){return bodyOrder[bodyIndex];}
function bodyMissionTarget(){return bodyReturning?bodyWorld.finishTarget.clone():bodyWorld.target(currentBodyMission().actorIndex);}
function bodyTools(html=''){if(!html.includes('world-task')&&$('bodyMissionTools').classList.contains('world-task-tools')){$('bodyMissionTools').classList.remove('world-task-tools');$('quest').append($('bodyMissionTools'));}$('bodyMissionTools').innerHTML=html;$('bodyMissionTools').hidden=!html;}
function beginBody(){if(!selected){friends();return}if(!bodyWords.length)bodyWords=easySubset(BODY_WORDS,4);if(!startTownStory())return;audioUnlocked=true;music.start('game');sessionToken++;completed=false;helpCount=0;newXP=0;bodyIndex=0;bodyReturning=false;bodyOrder=createBodyMissions([...new Set([...bodyWords,...BODY_START])].slice(0,4),data.bodySides!==false).filter(m=>m.round===0);bodyResults=Object.fromEntries(bodyOrder.map(({word:w})=>[w,{misses:0,confirmed:0,sentences:[]}]));closeModal();setLessonWorld();player.visible=true;player.position.set(0,0,5.7);parkGuide();ball.visible=false;clearLearningTray();$('welcome').hidden=true;$('roomTag').hidden=true;$('quest').hidden=false;$('sceneTools').hidden=false;document.body.classList.add('playing','body-missions');if(typeof playChapterIntro==='function')playChapterIntro('body',()=>bodyFind(true));else bodyFind(true);resize();}
function bodyFind(opening=false){phase='explore';stopInput();stopSpeech();$('listening').hidden=true;document.body.classList.remove('speaking-turn');$('playControls').hidden=false;$('targetLabel').hidden=false;bodyTools();const m=currentBodyMission(),station=bodyWorld.stations[m.actorIndex];bodyWorld.activate(m.actorIndex);beacon.position.copy(bodyMissionTarget());beacon.visible=true;lastNear=null;bodyCloseView=false;cameraOrbit.yaw=0;cameraOrbit.pitch=0;$('speakerName').textContent='ROSITA';dialogue(opening?'Body parts can be tricky. Can you help me?':m.round===1?'Show-time relay! Help the next friend.':'Another friend needs your help!',`Walk to ${station.spec.name}, then step onto the yellow spot. Mission ${bodyIndex+1} of ${bodyOrder.length}.`);$('targetLabel').textContent=`Walk to ${station.spec.name} ↓`;speak((opening?'It is hard to identify different body parts. Can you help me? ':bodyIndex===bodyWords.length?'Time for the show-time relay! ':'')+`Walk to ${station.spec.name}. We need to find the ${missionLabel(m)}.`);bodySteps();}
function interactBody(){if(phase!=='explore'||!$('modalShade').hidden||!bodyWorld||player.position.distanceTo(bodyMissionTarget())>=1.75)return;if(bodyReturning){finishBodyShow();return}inspectBody();}
function inspectBody(){const m=currentBodyMission();if(!bodyWorld.near(player.position,m.actorIndex))return;phase='body-find';stopInput();stopSpeech();beacon.visible=false;$('playControls').hidden=true;$('targetLabel').hidden=true;bodyCloseView=(FACE_PARTS.has(m.word)&&m.word!=='head'&&m.word!=='hair')||['finger','toe','ankle','elbow'].includes(m.word);cameraOrbit.yaw=0;cameraOrbit.pitch=0;bodyWorld.clearHighlight();$('speakerName').textContent='ROSITA';dialogue(missionQuestion(m),`Tap directly on ${bodyWorld.stations[m.actorIndex].spec.name}. Drag to look around.${m.side?' Left/right belongs to the friend.':''}`);bodyTools('<button id="bodyZoom">Whole friend / closer look</button><button id="bodyWalkAgain">Walk again</button>');$('bodyZoom').onclick=()=>{bodyCloseView=!bodyCloseView;cameraOrbit.yaw=0;cameraOrbit.pitch=0};$('bodyWalkAgain').onclick=()=>bodyFind();speak(missionQuestion(m));}
function tapBodyPart(x,y){if(phase!=='body-find'||!$('modalShade').hidden)return;const m=currentBodyMission();if(!bodyWorld.near(player.position,m.actorIndex))return;const r=renderer.domElement.getBoundingClientRect();if(!r.width||!r.height)return;const raycaster=new THREE.Raycaster();raycaster.setFromCamera(new THREE.Vector2((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1),camera);chooseBodyPart(bodyWorld.pick(raycaster,m));}
function chooseBodyPart(part){if(phase!=='body-find'||!part)return;const m=currentBodyMission();if(!matchesBodyPart(part,m)){helpCount++;bodyResults[m.word].misses++;dialogue(`Let’s look again. ${missionQuestion(m)}`,m.side?'Use the friend’s own left and right.':'You can move the camera or take a closer look.');speak(missionQuestion(m));return}bodyWorld.highlight({...m,side:m.side||part.side},part);cheerHelpers();bodySpeaking();}
function bodySpeaking(){phase='body-say';stopInput();bodyTools();$('listening').hidden=false;$('speakerName').textContent='YOUR TURN';dialogue('You found it! Tell Rosita.',`Try: “${missionSentence(currentBodyMission())}”`);updateSpeakingControls();}
function bodySteps(){const count=Math.min(bodyOrder.length,12),done=Math.floor(bodyIndex/Math.max(1,bodyOrder.length)*count);$('steps').innerHTML=Array.from({length:count},(_,i)=>`<i class="${i<done?'done':''}"></i>`).join('');}
function acceptBody(){if(phase!=='body-say')return;stopSpeech();closeModal();const m=currentBodyMission();bodyResults[m.word].confirmed++;bodyResults[m.word].sentences.push(missionSentence(m));bodyIndex++;if(bodyIndex<bodyOrder.length){bodyFind();return}bodyDance();}
function bodyDance(){phase='explore';bodyReturning=true;bodyCloseView=false;cameraOrbit.yaw=0;cameraOrbit.pitch=0;bodyWorld.clearHighlight();stopInput();$('listening').hidden=true;document.body.classList.remove('speaking-turn');$('playControls').hidden=false;$('targetLabel').hidden=false;beacon.position.copy(bodyWorld.finishTarget);beacon.visible=true;lastNear=null;bodyTools();dialogue('The friends are ready for the show!','One last mission: walk onto the yellow spot at the dance stage.');$('targetLabel').textContent='Walk to the dance stage ↓';speak('You helped every friend! Now walk to the dance stage. Let us celebrate!');bodySteps();}
function finishBodyShow(){phase='body-show';stopInput();beacon.visible=false;$('playControls').hidden=true;$('targetLabel').hidden=true;player.position.set(0,0,-4);setCharacterPose(player,'joy');cheerHelpers();dialogue('You saved the Body Boogie show!','You explored, found the parts, and used your voice.');bodyTools('<button id="bodyFinish">Finish & add parent notes →</button>');$('bodyFinish').onclick=()=>{if(phase!=='body-show')return;stopSpeech();bodyTools();phase='rating';rating=helpCount>=3?30:helpCount?40:50;ratePanel();};speak('You saved the Body Boogie show! Thank you, friend!');}

// Chapter 05: all learning tasks happen on physical objects in the same 3D park.
function currentPhonicsTask(){return phonicsTasks[phonicsIndex];}
function phonicsTarget(){return phonicsWorld.target(currentPhonicsTask());}
function phonicsPrompt(task){if(!task)return 'Let’s play in the sound park.';return task.kind==='sound-search'?'Can you find something that starts with this sound?':'Look at the big word card. Can you find it in the park?';}
function phonicsTitle(fresh=false){selected=null;if(player)player.visible=false;if(phonicsPool.length<2)phonicsPool=[...PHONICS_LETTERS];phonicsPair=['A','B'];$('chapterPage').innerHTML=`<button id="titleBack" class="chapter-back">← Choose another adventure</button><div class="chapter-content"><span class="chapter-number">CHAPTER 05 · PHONICS · A LITTLE MATCHING ADVENTURE</span><h1 id="chapterTitle">Sound Safari<br><em>Letter Lookout</em></h1><p>Meet your letter friends, connect four picture-word pairs,<br>then hold a picture for your own little story.</p><div class="chapter-targets">${phonicsPair.map(l=>`<span>${l} ${l.toLowerCase()}</span>`).join('')}${SAFARI_WORDS.map(w=>`<span>${w}</span>`).join('')}</div><button id="chapterContinue" class="front-start">Choose your friend →</button><small>Four shuffled A/B picture-word pairs.</small></div>`;$('titleBack').onclick=showChapter;$('chapterContinue').onclick=openCharacterSelect;}
function phonicsPlanLegacy(fromTitle=false){const draft=new Set(phonicsPool);showModal('phonics-plan',`${closeHTML}<div class="eyebrow">PARENT PREVIEW · SOUND SAFARI</div><h2 id="modalTitle">An open park. Two playful searches.</h2><p>${selected?`Playing as ${escapeHTML(selected)}, with ${escapeHTML(guideName)} as your guide.`:'Choose a character after setting today’s letters. Your guide will be a different friend.'} Enable the school letters you want available; every new adventure chooses two.</p><fieldset class="body-word-group"><legend>Enabled letter pool</legend>${PHONICS_LETTERS.map(l=>`<label><input type="checkbox" data-phonics-pool="${l}" ${draft.has(l)?'checked':''}> ${l} ${l.toLowerCase()}</label>`).join('')}</fieldset><div id="phonicsPreview" class="learning-card"></div><div class="choice-row"><button id="phonicsReroll">Draw two different letters</button><button id="phonicsReplayPair">Use last adventure’s pair</button></div><p id="phonicsPoolFeedback" role="status"></p><label for="phonicsCardCount">Words in the spelling-card round</label><select id="phonicsCardCount"><option value="3" ${data.phonicsCardCount!==2?'selected':''}>3 words</option><option value="2" ${data.phonicsCardCount===2?'selected':''}>2 words</option></select><details class="sound-clip-settings"><summary>Optional letter-sound clips</summary><p>Each search plays its built-in letter sound. A checked recording replaces that sound. You may add a short sound file (up to 180 KB) for each letter; these files stay on this device. Listen first, then confirm that the clip models the intended sound.</p>${PHONICS_LETTERS.map(l=>`<div class="sound-clip-row"><strong>${l} /${PHONICS[l].sound}/</strong><small>${PHONICS[l].hint}</small><input type="file" data-phonics-clip="${l}" accept="audio/*" aria-label="Add ${l} sound clip"><label><input type="checkbox" data-phonics-checked="${l}" ${data.phonicsSounds?.[l]?.checked?'checked':''}> I checked this sound</label><button data-phonics-preview="${l}" class="text-button">Preview clip</button><button data-phonics-remove="${l}" class="text-button">Remove clip</button><span data-phonics-status="${l}">${escapeHTML(data.phonicsSounds?.[l]?.name||'Built-in sound')}</span></div>`).join('')}</details><div class="status-box">Round 1 covers all four words by their starting sounds. Round 2 uses two or three spelling cards held by an NPC. Four slow-moving friends search alongside your child. Pronunciation models are optional; you approve speaking nearby. No microphone or voice scoring. Three stickers and parent notes follow the parade.</div><button id="phonicsApprove" class="primary">${fromTitle?'Save settings & return':'Approve & start the parade mission →'}</button>`,true);wireClose();const paint=()=>{const pool=[...draft];if(pool.length>=2&&!phonicsPair.every(l=>draft.has(l)))phonicsPair=choosePhonicsPair(pool,data.phonicsLastPair||[]);$('phonicsPreview').innerHTML=pool.length<2?'<strong>Enable at least two letters.</strong>':`<small>TODAY’S LETTERS AND WORDS</small>${phonicsPair.map(l=>`<strong>${l} ${l.toLowerCase()} · /${PHONICS[l].sound}/</strong><p>${PHONICS[l].words.join(' · ')}</p>`).join('')}`;$('phonicsApprove').disabled=pool.length<2;$('phonicsReroll').disabled=pool.length<2;$('phonicsReplayPair').disabled=!(data.phonicsLastPair?.length===2&&data.phonicsLastPair.every(l=>draft.has(l)));$('phonicsPoolFeedback').textContent=pool.length>=2?`${pool.length} enabled letters. Only these two letters and their four words are tested.`:'Enable two or more letters to continue.';};document.querySelectorAll('[data-phonics-pool]').forEach(c=>c.onchange=()=>{c.checked?draft.add(c.dataset.phonicsPool):draft.delete(c.dataset.phonicsPool);paint();});$('phonicsReroll').onclick=()=>{phonicsPair=choosePhonicsPair([...draft],phonicsPair);paint()};$('phonicsReplayPair').onclick=()=>{phonicsPair=[...data.phonicsLastPair];paint()};$('phonicsApprove').onclick=()=>{if(draft.size<2)return;phonicsPool=[...draft];data.phonicsPool=phonicsPool;data.phonicsCardCount=Number($('phonicsCardCount').value)===2?2:3;save();if(fromTitle){closeModal();phonicsTitle(false);}else beginPhonics();};
 document.querySelectorAll('[data-phonics-clip]').forEach(input=>input.onchange=()=>{const file=input.files?.[0],letter=input.dataset.phonicsClip;if(!file)return;if(!file.type.startsWith('audio/')||file.size>180000){toast('Choose an audio file up to 180 KB.');input.value='';return}const reader=new FileReader();reader.onload=()=>{data.phonicsSounds??={};data.phonicsSounds[letter]={src:reader.result,name:file.name,checked:false};save();const status=document.querySelector(`[data-phonics-status="${letter}"]`),check=document.querySelector(`[data-phonics-checked="${letter}"]`);if(status)status.textContent=file.name+' — please check the sound';if(check)check.checked=false;};reader.onerror=()=>toast('The clip could not be read. You can model the sound yourself.');reader.readAsDataURL(file);});
 document.querySelectorAll('[data-phonics-checked]').forEach(c=>c.onchange=()=>{const entry=data.phonicsSounds?.[c.dataset.phonicsChecked];if(!entry){c.checked=false;toast('Add a sound file first, or model it yourself.');return}entry.checked=c.checked;save();});document.querySelectorAll('[data-phonics-preview]').forEach(b=>b.onclick=()=>playPhonicsClip(b.dataset.phonicsPreview,true));document.querySelectorAll('[data-phonics-remove]').forEach(b=>b.onclick=()=>{const l=b.dataset.phonicsRemove;stopPhonicsAudio();if(data.phonicsSounds)delete data.phonicsSounds[l];save();document.querySelector(`[data-phonics-status="${l}"]`).textContent='Built-in sound';document.querySelector(`[data-phonics-checked="${l}"]`).checked=false;});paint();}
function beginPhonics(){if(!selected){friends();return;}if(!startTownStory())return;stopSpeech();closeModal();setLessonWorld();audioUnlocked=true;music.start('game');sessionToken++;completed=false;helpCount=0;newXP=0;safariReport=null;phonicsPair=['A','B'];phonicsFound=[];phonicsResults={};phonicsTasks=[];schoolFinalAccepted=false;
 const friend=puppet(CHARACTERS.find(c=>c.name!==selected&&c.name!==guideName));scene.add(friend);const view={fov:camera.fov,zoom:camera.zoom};camera.fov=50;camera.zoom=1;camera.updateProjectionMatrix();const world=new SafariWorld(scene,[player,rosita,friend]);lookGoal.set(0,1.5,0);lookCurrent.copy(lookGoal);cameraGoal.set(6,5.3,camera.aspect<1?15:11.5);applyCameraOrbit(cameraGoal,lookGoal,cameraOrbit);camera.position.copy(cameraGoal);camera.lookAt(lookCurrent);const opening=new ChapterIntro(scene,{orb,cube,cyl,rod,cameos:chapterOpeningCast});
 opening.start('phonics',null);
 safariSession={world,friend,view,opening,stage:'intro',elapsed:0,cue:0,speaker:1,board:null};phase='safari-intro';beacon.visible=false;ball.visible=false;document.body.classList.add('playing','safari-playing');$('welcome').hidden=true;$('quest').hidden=false;$('roomTag').hidden=true;$('sceneTools').hidden=false;$('playControls').hidden=true;$('targetLabel').hidden=true;$('listening').hidden=true;clearLearningTray();dialogue('The Letter Lookout','Friends are sharing their favourite letter sounds.');bodyTools('<button id="skipSafariIntro">Skip introduction</button>');$('skipSafariIntro').onclick=safariMatching;resize();}
function stopSafari(){if(!safariSession)return;safariReport={word:safariSession.word};safariSession.board?.dispose();safariSession.opening?.stop();safariSession.world.dispose();camera.fov=safariSession.view.fov;camera.zoom=safariSession.view.zoom;camera.updateProjectionMatrix();safariSession.friend.removeFromParent();safariSession=null;document.body.classList.remove('safari-playing');}
function safariMatching(){const c=safariSession;if(!c||c.stage!=='intro')return;stopSpeech();c.opening?.stop();c.stage='match';phase='safari-match';bodyTools();c.board=new SafariBoard($('world'),{onMatch:word=>{if(!phonicsFound.includes(word))phonicsFound.push(word);speak(SAFARI_LINES.yes);},onRetry:()=>{if(!speechActive)speak(SAFARI_LINES.again);},onComplete:()=>{if(safariSession!==c)return;c.stage='choose';phase='safari-choose';c.board.chooseMode();dialogue('Choose your show-and-tell picture','Pick one of your four pictures to hold.');speak(SAFARI_LINES.choose);},onChoose:word=>{if(safariSession!==c)return;c.word=word;c.stage='tell';c.board.dispose();c.board=null;c.world.hold(word);schoolLastModel=SAFARI_MODELS[word];schoolShowTell();}});dialogue('Four friendly matches','Draw from a picture to its word. Or tap the two cards.');speak(SAFARI_LINES.match);}
function tickSafari(dt,t){const c=safariSession;if(!c)return;const paused=document.hidden||!$('modalShade').hidden;c.world.tick(dt,{paused,reduced:reducedTownMotion.matches,speaker:c.stage==='intro'?c.speaker:-1,camera});if(!paused&&c.stage==='intro'){c.elapsed+=dt;c.opening.tick(dt,{reduced:reducedTownMotion.matches});const times=[0,1.7,3.4],lines=[SAFARI_LINES.a,SAFARI_LINES.b,SAFARI_LINES.try],speakers=[1,2,0];if(c.cue<3&&c.elapsed>=times[c.cue]&&!speechActive){const i=c.cue++;c.speaker=speakers[i];dialogue(i===2?selected:i===0?guideName:'Our letter friend',lines[i]);speak(lines[i]);}if(c.elapsed>=6&&c.cue===3&&!speechActive)safariMatching();}if(c.stage==='intro'&&c.opening.render(renderer,camera.aspect,reducedTownMotion.matches,cameraOrbit))return;lookGoal.set(0,1.5,0);cameraGoal.set(6,5.3,camera.aspect<1?15:11.5);applyCameraOrbit(cameraGoal,lookGoal,cameraOrbit);const smooth=1-Math.exp(-dt*(cameraOrbit.manual?12:3));camera.position.lerp(cameraGoal,smooth);lookCurrent.lerp(lookGoal,smooth);camera.lookAt(lookCurrent);graphics?.update('festival',player,{chapter:'phonics',inside:false});drawNeedThought();renderer.render(scene,camera);}

function startPhonicsMissions(){if(phase!=='phonics-intro')return;stopSpeech();routePhonics();}
function routePhonics(){$('soundLetterBanner').hidden=true;phase='explore';stopSpeech();stopInput();$('listening').hidden=true;document.body.classList.remove('speaking-turn');$('playControls').hidden=false;$('targetLabel').hidden=false;beacon.visible=false;lastNear=null;phonicsFocusEntity=null;const task=currentPhonicsTask();task.excluded=task.kind==='sound-search'?[...phonicsFound]:[];phonicsCardViewing=task.kind==='card-word';cameraOrbit.yaw=0;cameraOrbit.pitch=0;phonicsWorld.beginSearch(task);$('speakerName').textContent=guideName.toUpperCase();dialogue(phonicsPrompt(task),task.kind==='sound-search'?`ROUND 1 · ${phonicsFound.length} / 4 words found · Find a new word for /${PHONICS[task.letter].sound}/. Your friends will give you time.`:`ROUND 2 · ${phonicsIndex-3} / ${phonicsTasks.length-4} cards · Read ${phonicsWorld.life.holder?.name||'your friend'}’s card, then find the animal or object.`);bodyTools(`${task.kind==='sound-search'?`<button id="phonicsSearchSound">Hear sound again</button>`:'<button id="phonicsViewCard">Look at the word card</button>'}<button id="phonicsMoreTime">More thinking time</button>`);$('phonicsSearchSound')?.addEventListener('click',modelSearchSound);$('phonicsViewCard')?.addEventListener('click',()=>{phonicsCardViewing=true;cameraOrbit.yaw=0;cameraOrbit.pitch=0;});$('phonicsMoreTime').onclick=()=>{phonicsWorld.life.waitLonger();toast('The park friends will wait another ten seconds.');};$('targetLabel').textContent='Explore the open park · friends help slowly';phonicsProgress();const token=sessionToken,index=phonicsIndex;speak(phonicsPrompt(task),()=>{if(token!==sessionToken||index!==phonicsIndex||phase!=='explore'||task.kind!=='sound-search')return;$('soundLetter').textContent=task.letter.toLowerCase();$('soundLetterBanner').hidden=false;if(sound)playPhonicsClip(task.letter);});}
function modelSearchSound(){const task=currentPhonicsTask();if(!task||task.kind!=='sound-search'||phase!=='explore')return;if(!playPhonicsClip(task.letter)){$('instruction').textContent=`Parent: model /${PHONICS[task.letter].sound}/ (${PHONICS[task.letter].hint}), then let her search. The friends will wait.`;phonicsWorld.life.waitLonger();}}
function phonicsProgress(){$('steps').innerHTML=phonicsTasks.map((_,i)=>`<i class="${i<phonicsIndex?'done':''}"></i>`).join('');}
function interactPhonics(){if(phase!=='explore'||!$('modalShade').hidden)return;const task=currentPhonicsTask(),entity=phonicsWorld.nearest(player.position,task);if(!entity)return;const needsFin=task.word==='fin'||task.kind==='sound-search'&&task.letter==='F'&&phonicsFound.includes('fish')&&!phonicsFound.includes('fin');if(needsFin&&['fin','fish'].includes(entity.word)){phase='phonics-detail';phonicsFocusEntity=entity;phonicsCardViewing=false;cameraOrbit.yaw=0;cameraOrbit.pitch=0;stopInput();$('playControls').hidden=true;$('targetLabel').hidden=true;dialogue('Look closely at the fish.','Tap the matching part directly on the fish in its pond.');bodyTools('<button id="phonicsWalkAgain">Walk again</button>');$('phonicsWalkAgain').onclick=routePhonics;return;}choosePhonicsEntity(entity,entity);}
function tapPhonicsWorld(x,y){if(!['explore','phonics-detail'].includes(phase)||!$('modalShade').hidden)return;const rect=renderer.domElement.getBoundingClientRect();if(!rect.width||!rect.height)return;const ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2((x-rect.left)/rect.width*2-1,-(y-rect.top)/rect.height*2+1),camera);const hit=phonicsWorld.pick(ray,currentPhonicsTask(),player.position);if(hit)choosePhonicsEntity(hit.entity,hit.choice);}
function choosePhonicsEntity(entity,choice){if(!['explore','phonics-detail'].includes(phase)||!$('modalShade').hidden)return;const task=currentPhonicsTask();if(player.position.clone().setY(0).distanceTo(entity.approach)>=2)return;if(!phonicsMatches(task,choice)){helpCount++;const key=task.kind==='sound-search'?task.letter+' sound':task.word;phonicsResults[key]??={retries:0,confirmed:0};phonicsResults[key].retries++;dialogue('Let’s keep looking.',phonicsPrompt(task));return;}task.foundWord=choice.word;phonicsCardViewing=false;phonicsWorld.collect(entity);cheerHelpers();startPhonicsSpeaking();}
function startPhonicsSpeaking(){$('modelSentence').hidden=true;$('modelSentence').textContent='';phase='phonics-say';stopInput();stopSpeech();bodyTools();$('playControls').hidden=true;$('targetLabel').hidden=true;$('listening').hidden=false;$('speakerName').textContent='YOUR TURN';dialogue('You found it! What is it?',`Try the word: ${currentPhonicsTask().foundWord}. Your grown-up approves when you are ready.`);updateSpeakingControls();bodyTools('<button id="phonicsPhrase">Hear a short phrase</button>');const id=currentPhonicsTask().id;$('phonicsPhrase').onclick=()=>{if(phase!=='phonics-say'||currentPhonicsTask().id!==id)return;const wasSound=sound;sound=true;speak(phonicsPhrase(currentPhonicsTask().foundWord));sound=wasSound;};}
function phonicsPhrase(word){return ['cut','dig'].includes(word)?`I can ${word}.`:`I found ${['axe','egg','elephant','ant'].includes(word)?'an':'a'} ${word}.`;}
function updatePhonicsSpeakingUI(){}
function stopPhonicsAudio(){if(!phonicsAudio)return;const audio=phonicsAudio;phonicsAudio=null;audio.onended=null;audio.onerror=null;audio.pause();speechActive=false;}
function playPhonicsClip(letter,preview=false){const clip=data.phonicsSounds?.[letter];const src=(preview||clip?.checked)&&clip?.src?clip.src:SOUND_MODELS[letter];if(!src)return false;stopSpeech();const audio=new Audio(src),token=sessionToken,index=phonicsIndex;phonicsAudio=audio;speechActive=true;const finish=()=>{if(phonicsAudio!==audio)return;phonicsAudio=null;speechActive=false;if(token===sessionToken&&index===phonicsIndex&&phase==='phonics-say')updatePhonicsSpeakingUI();};audio.onended=finish;audio.onerror=()=>{finish();toast('The clip could not play. Please model the sound together.');};audio.play().catch(()=>audio.onerror?.());return true;}
function acceptPhonics(){if(phase!=='phonics-say')return;stopSpeech();closeModal();const task=currentPhonicsTask(),key=task.foundWord;phonicsResults[key]??={retries:0,confirmed:0};phonicsResults[key].confirmed++;if(task.kind==='sound-search'&&!phonicsFound.includes(key))phonicsFound.push(key);advancePhonics();}
function advancePhonics(){phonicsIndex++;if(phonicsIndex>=phonicsTasks.length){finishPhonicsParade();return}routePhonics();}
function finishPhonicsParade(){phase='phonics-show';$('listening').hidden=true;document.body.classList.remove('speaking-turn');phonicsWorld.clearCargo();phonicsWorld.parade=true;phonicsWorld.life.clearCard();phonicsWorld.life.task=null;beacon.visible=false;setCharacterPose(player,'joy');cheerHelpers();dialogue('Wonderful sound-park exploring!','You found all four words by sound, then matched the big word cards.');bodyTools('<button id="phonicsFinish">Finish & add parent notes →</button>');$('phonicsFinish').onclick=()=>{if(phase!=='phonics-show')return;stopSpeech();bodyTools();phase='rating';rating=helpCount>=3?30:helpCount?40:50;ratePanel();};speak('Wonderful sound-park exploring! Thank you for playing with the park friends!');}
function phonicsJournal(){if(safariSession||safariReport)return {pair:['A','B'],words:[...SAFARI_WORDS],matched:[...phonicsFound],showAndTell:(safariSession||safariReport).word,mode:'picture-word-lines'};return {pair:[...phonicsPair],pool:[...phonicsPool],guide:guideName,words:phonicsWords(phonicsPair),observations:structuredClone(phonicsResults),soundRoundWords:[...phonicsFound],cardRoundWords:phonicsTasks.filter(t=>t.kind==='card-word').map(t=>t.word),npcReactionSeconds:8,soundMode:Object.fromEntries(phonicsPair.map(l=>[l,data.phonicsSounds?.[l]?.checked?'parent-checked clip':'built-in sound'])),tags:[...document.querySelectorAll('[data-phonics-tag]:checked')].map(c=>PHONICS_TAGS[Number(c.dataset.phonicsTag)]).filter(Boolean)};}


function catTarget(){return catWorld.targets[CAT_TURNS[catIndex]?.place]?.clone()||new THREE.Vector3(0,0,3);}
function catPlan(){
 showModal('plan',`${closeHTML}<h2 id="modalTitle">Can you see the cat?</h2><p>Walk under the bed, check on the chair, peek behind the curtain, and discover Cat in the basket.</p><p>Practise the book’s questions, “I can not see Cat,” “No!” and “Cat is in the basket!” A friendly dog searches with you.</p><p>About 3–5 minutes, with extra speaking time.</p><button id="catBegin" class="primary">Start the story →</button>`);
 wireClose();$('catBegin').onclick=beginCat;
}
function beginCat(){
 if(!selected){friends();return;}
 if(!startTownStory())return;stopSpeech();closeModal();sessionToken++;completed=false;helpCount=0;newXP=0;catIndex=0;schoolRoutes.cat=[0,Math.random()<.5?1:3,6,8];
 setLessonWorld();catWorld.reset();player.visible=true;player.position.set(0,0,5.8);parkGuide();
 ball.visible=false;beacon.visible=false;if(guideSpot)guideSpot.visible=false;clearLearningTray();music.start('game');
 $('welcome').hidden=true;$('roomTag').hidden=true;$('quest').hidden=false;$('sceneTools').hidden=false;
 document.body.classList.add('playing');resize();
 catWorld.startOpening();phase='cat-intro';dialogue('Cat wants to play hide-and-seek!','Our dog friend will help us search the house.');
 if(typeof playChapterIntro==='function'){playChapterIntro('cat',()=>{catWorld.opening=0;catWorld.cat.visible=false;routeCat();});return;}
 const token=sessionToken;
 speak('Cat wants to play hide and seek! Our dog friend will help us look.',()=>{if(token===sessionToken&&lesson==='cat'&&phase==='cat-intro'){const wait=()=>{if(token!==sessionToken||phase!=='cat-intro')return;if(catWorld.opening){setTimeout(wait,120);return;}routeCat();};wait();}});
}
function routeCat(){
 stopSpeech();stopInput();$('listening').hidden=true;document.body.classList.remove('speaking-turn');beacon.visible=false;
 if(catIndex>=CAT_TURNS.length){phase='rating';rating=helpCount>2?30:helpCount?40:50;dialogue('We found Cat!','Silly Cat! Thank you for searching together.');ratePanel();return;}
 const turn=CAT_TURNS[catIndex];
 drawSteps(catIndex);
 if(!turn.place){catSpeaking();return;}
 catWorld.searchGoal=catTarget().add(new THREE.Vector3(-.85,0,-.35));phase='explore';lastNear=null;$('playControls').hidden=false;$('actionButton').hidden=false;$('actionButton').disabled=true;
 bodyTools('<button id="catLookButton" class="primary" disabled>Walk to the marker</button>');
 $('catLookButton').onclick=interactCat;
 $('targetLabel').hidden=false;resize();beacon.position.copy(catTarget());beacon.visible=true;
 $('speakerName').textContent=guideName.toUpperCase();dialogue(turn.prompt,'Walk onto the yellow spot to look.');
 speak(turn.prompt);
}
function interactCat(){
 if(phase!=='explore'||!$('modalShade').hidden||player.position.clone().setY(0).distanceTo(catTarget())>=1.75)return;
 phase='cat-search';stopInput();beacon.visible=false;$('playControls').hidden=true;bodyTools();
 const place=CAT_TURNS[catIndex].place,token=sessionToken;
 dialogue(catActionLabel(),place==='bed'?'Lift the red drape… two slippers!':place==='chair'?'Lift the blue cushion… a ball of yarn!':place==='curtain'?'Pull back the curtain. The dog is sniffing near the basket!':place==='basket'?'Lift the blue cloth… who is inside?':'Give Cat a gentle hello.');
 catWorld.onInspectDone=()=>{catWorld.onInspectDone=null;if(token===sessionToken&&phase==='cat-search')catSpeaking();};
 catWorld.inspect(place);
}
function catSpeaking(){
 if(CAT_TURNS[catIndex]?.sentence==='Silly Cat!'){finishCatNarration();return;}
 bodyTools();
 phase='cat-say';stopInput();beacon.visible=false;$('playControls').hidden=true;$('targetLabel').hidden=true;$('listening').hidden=false;
 $('speakerName').textContent='YOUR TURN';dialogue(CAT_TURNS[catIndex].resultPrompt||CAT_TURNS[catIndex].prompt,'Say what happened. Try out loud, or tap Next when you are ready.');
 updateSpeakingControls();
}

function catActionLabel(){return ({bed:'Lift the red bed drape ✋',chair:'Lift the blue cushion ✋',curtain:'Pull the curtain ✋',basket:'Lift the basket cloth ✋',cat:'Pet Cat ✋'})[CAT_TURNS[catIndex]?.place]||'Look here ✋';}

function syncSpeakingBanner(){
 const banner=$('speakingBanner');
 const active=speakingPhase()&&!['landing','chapter','home'].includes(phase);
 const changed=banner.hidden===active;
 banner.hidden=!active;
 if(active)$('speakingBannerText').textContent=currentOralCue();
 if(changed&&typeof resize==='function')resize();
}
function finishCatNarration(){
 bodyTools();phase='cat-ending';stopInput();beacon.visible=false;
 $('playControls').hidden=true;$('listening').hidden=true;
 document.body.classList.remove('speaking-turn');
 dialogue('Silly Cat!','We found our playful friend in the basket.');
 const token=sessionToken;
 speak('Silly Cat!',()=>{if(token!==sessionToken||phase!=='cat-ending')return;catIndex=schoolNextCat(catIndex);routeCat();});
}

function paradePlan(){
 if(!selected){friends();return;}
 const visits=data.journal.filter(entry=>entry.lesson==='comparison');
 paradeRounds=visitParades(visits).slice(0,1);
 const choices=paradeRounds.map(key=>PARADES[key].animals.join(' and ')).join(' · ');
 showModal('plan',closeHTML+'<h2 id="modalTitle">Abby’s Toy Parade</h2><p>Today’s toys: '+choices+'. Start each toy act, choose the animal, and describe it together. Finish with your favorite toy on stage.</p><button id="startParade" class="primary">Open the toy room →</button>');
 wireClose();$('startParade').onclick=beginParade;
}
function beginParade(){
 if(!selected){friends();return;}
 if(!paradeRounds.length)paradeRounds=visitParades(data.journal.filter(e=>e.lesson==='comparison')).slice(0,1);
 if(!startTownStory())return;stopSpeech();closeModal();sessionToken++;completed=false;helpCount=0;newXP=0;
 setLessonWorld();paradeWorld.reset();parkGuide();ball.visible=false;player.visible=true;player.position.set(.2,0,5.6);clearLearningTray();music.start('game');
 $('welcome').hidden=true;$('roomTag').hidden=true;$('quest').hidden=false;$('sceneTools').hidden=false;
 document.body.classList.add('playing','body-missions');paradeRound=0;paradeTurn=0;paradeSaid='';paradeFavorite=null;
 if(typeof playChapterIntro==='function')playChapterIntro('comparison',()=>paradeWalk('chest','Our parade needs some toys! Come open my toy chest.'));else paradeWalk('chest','Our parade needs some toys! Come open my toy chest.');
}
function paradeMission(){return PARADES[paradeRounds[paradeRound]];}
function paradeAnimals(){return paradeMode==='favorite'?paradeRounds.flatMap(key=>PARADES[key].animals):paradeMission().animals;}
function paradeTarget(){
 if(paradeMode==='chest')return paradeWorld.chest.clone();
 if(paradeMode==='start'){const key=paradeRounds[paradeRound];return key==='speed'?paradeWorld.start.clone():new THREE.Vector3(key==='size'?-2:0,0,key==='size'?1.25:key==='height'?1.58:2.45);}
 if(paradeMode==='stage')return paradeWorld.stage.clone();
 if(paradeMode==='trace'){const p=paradeWorld.approach(paradeMission().animals[paradeTurn]);p.x+=paradeTurn?.75:2.5;return p;}
 return paradeWorld.approach(paradeWorld.nearest(player.position,paradeAnimals()));
}
function paradeAction(){
 if(paradeMode==='pick'||paradeMode==='favorite')return 'Choose '+paradeWorld.nearest(player.position,paradeAnimals());
 return paradeMode==='trace'?'Touch the star':paradeMode==='chest'?'Open toy chest':paradeMode==='stage'?'Present my toy':paradeMission().action;
}
function paradeWalk(mode,prompt){
 paradeMode=mode;paradePrompt=prompt;phase='explore';lastNear=null;stopInput();
 $('playControls').hidden=false;$('actionButton').hidden=false;$('actionButton').disabled=true;$('targetLabel').hidden=false;
 $('listening').hidden=true;document.body.classList.remove('speaking-turn');
 beacon.visible=!['pick','favorite'].includes(mode);if(beacon.visible)beacon.position.copy(paradeTarget());
 bodyTools('<button id="paradeHand" class="primary" disabled>Walk closer</button>'+(mode==='pick'?'<button id="paradeReplay">Watch again</button>':''));
 $('paradeHand').onclick=interactParade;if(mode==='pick')$('paradeReplay').onclick=()=>{paradeWorld.setup(paradeRounds[paradeRound]);paradeWorld.run();paradeDemo();};
 $('speakerName').textContent=guideName.toUpperCase();dialogue(prompt,beacon.visible?'Walk onto the yellow spot to start.':'Walk to a toy, then tap it or choose it with the hand.');speak(prompt);resize();
}
function paradeDemo(){
 phase='parade-watch';beacon.visible=false;stopInput();bodyTools();$('playControls').hidden=true;$('targetLabel').hidden=true;
 dialogue('Watch the toys! ',paradeMission().clue);speak(paradeMission().clue);
}
function paradePick(){
 const w=paradeMission().words[paradeTurn];paradeWalk('pick','Which animal is '+w+'?');
}
function interactParade(hit){
 if(phase!=='explore'||!$('modalShade').hidden)return;
 const choice=typeof hit==='string'?hit:null;
 if(choice&&(!['favorite','pick'].includes(paradeMode)||!paradeAnimals().includes(choice)))return;
 const target=choice?paradeWorld.approach(choice):paradeTarget();
 if(player.position.clone().setY(0).distanceTo(target)>=1.75)return;
 switch(paradeMode){
 case 'chest':
  paradeWorld.setup(paradeRounds[paradeRound]);paradeWorld.opening=true;paradeWorld.lid.rotation.x=0;paradeWorld.elapsed=0;
  paradeWalk('start',paradeMission().intro);break;
 case 'start':
  paradeWorld.run();paradeDemo();break;
 case 'pick':{
  const n=choice||paradeWorld.nearest(player.position,paradeAnimals());
  if(n!==paradeMission().animals[paradeTurn]){const hint='Look again. '+paradeMission().clue;dialogue(hint,paradePrompt);speak(hint);return;}
  if(paradeRounds[paradeRound]==='length'){paradeWalk('trace','Follow the '+n+' from its head to the star by its tail.');return;}
  paradeSpeaking(n);break;
 }
 case 'trace':paradeSpeaking(paradeMission().animals[paradeTurn]);break;
 case 'favorite':
  paradeFavorite=choice||paradeWorld.nearest(player.position,paradeAnimals());paradeWorld.carried=paradeFavorite;
  paradeWalk('stage','Bring your '+paradeFavorite+' to the stage!');break;
 case 'stage':
  paradeWorld.carried=null;paradeWorld.toys[paradeFavorite].position.set(0,.6,-3.7);paradeWorld.toys[paradeFavorite].scale.setScalar(.85);
  paradeSpeaking(paradeFavorite);break;
 }
}
function paradeSpeaking(animal){
 const mission=Object.values(PARADES).find(p=>p.animals.includes(animal));paradeWord=mission.words[mission.animals.indexOf(animal)];paradeSaid='The '+animal+' is '+paradeWord+'.';
 phase='parade-say';stopInput();beacon.visible=false;bodyTools();$('playControls').hidden=true;$('targetLabel').hidden=true;$('listening').hidden=false;
 $('speakerName').textContent='YOUR TURN';dialogue(paradeMode==='stage'?'Introduce your parade star!':'Tell me about the '+animal+'.','Try first, then hear the model if you like.');updateSpeakingControls();
}
function acceptParade(){
 stopSpeech();$('listening').hidden=true;document.body.classList.remove('speaking-turn');
 if(paradeMode==='stage'){
  phase='parade-finale';paradeWorld.elapsed=0;paradeWorld.parading=paradeFavorite;setCharacterPose(rosita,'joy');cheerHelpers();
  dialogue('Hooray for the '+paradeFavorite+'!','Your toy leads the parade.');speak('Hooray for the '+paradeFavorite+'!');
  bodyTools('<button id="finishParade">Finish &amp; add parent notes →</button>');$('finishParade').onclick=()=>{if(phase!=='parade-finale')return;bodyTools();phase='rating';rating=helpCount>=3?30:helpCount?40:50;ratePanel();};return;
 }
 if(paradeTurn===0){paradeTurn=1;paradePick();return;}
 if(paradeRound+1<paradeRounds.length){paradeRound++;paradeTurn=0;paradeWorld.reset();paradeWalk('chest','Another pair of toys is waiting! Open the chest.');return;}
 paradeWorld.lineup(paradeRounds.flatMap(key=>PARADES[key].animals));paradeWalk('favorite','Pick your favorite toy for the parade!');
}
function paradeTap(x,y){
 if(phase!=='explore'||!['favorite','pick'].includes(paradeMode))return;
 const bounds=renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();
 ray.setFromCamera(new THREE.Vector2(2*(x-bounds.left)/bounds.width-1,1-2*(y-bounds.top)/bounds.height),camera);
 let o=ray.intersectObjects(paradeAnimals().map(n=>paradeWorld.toys[n]),true)[0]?.object;
 while(o&&!o.userData.animal)o=o.parent;if(o)interactParade(o.userData.animal);
}

function registerFamilyStories(list){
 for(const raw of list){const s=raw.id===KITE_KING.id?KITE_KING:raw.id===WEATHER.id?WEATHER:raw.id===STATIONERY.id?STATIONERY:raw.id===FAMILY_GALLERY.id?FAMILY_GALLERY:raw.id===TRANSPORTATION.id?TRANSPORTATION:raw.id===RABBIT_STORY.id?RABBIT_STORY:raw;familyShelf.set(s.id,s);LESSONS[s.id]={id:s.id,number:'★',type:'story',title:s.title,setting:s.id===WEATHER.id?'Weather Garden':s.id===KITE_KING.id?'Royal Meadow':s.setting==='garden'?'Story Garden':'Story Playroom',targets:s.id===STATIONERY.id?[...new Set(s.beats.map(b=>b.word))]:s.beats.map(b=>b.word)};}
}
function familyPicker(){
 const grid=$('chapterPage').querySelector('.lesson-grid');if(!grid)return;
 if(!document.getElementById('familyImport')){
  const tools=document.createElement('details');tools.innerHTML='<summary>Parent · Add a Mac story</summary><label>Choose a file from Generated <input id="familyImport" type="file" accept=".json,application/json"></label>';
  grid.after(tools);
  tools.querySelector('input').onchange=async event=>{try{
   const file=event.target.files[0];if(!file)return;if(file.size>50000)throw Error();
   const story=readFamilyStory(JSON.parse(await file.text()));
   const imports=JSON.parse(localStorage.getItem('littleStreet.familyImports.v1')||'{}');imports[story.id]=story;
   localStorage.setItem('littleStreet.familyImports.v1',JSON.stringify(imports));registerFamilyStories([story]);showLessonPicker();toast('Picture story added.');
  }catch{toast('Choose a valid story JSON file from Generated.');}};
 }
 for(const s of familyShelf.values()){
  if(grid.querySelector('[data-lesson="'+s.id+'"]'))continue;
  const card=document.createElement('button');card.dataset.lesson=s.id;
  card.innerHTML='<span class="lesson-symbol">'+escapeHTML(s.beats[0].icon)+'</span><small>'+(s.id===WEATHER.id?'FOUR WEATHER TASKS':s.id===KITE_KING.id?'FOUR MEADOW TASKS':s.adventure?'THE WHOLE STORY · 5–10 MIN':'FAMILY PICTURE STORY')+'</small><strong>'+escapeHTML(s.title)+'</strong><span>Play this story →</span>';
  card.onclick=()=>showChapterTitle(s.id);grid.appendChild(card);
 }
}
function familyPlan(){
 if(lesson===STATIONERY.id){stationeryPlan();return;}
 if(lesson===FAMILY_GALLERY.id){familyGalleryPlan();return;}
 if(lesson===TRANSPORTATION.id){
  if(!selected){friends();return;}
  showModal('plan',closeHTML+'<h2 id="modalTitle">Transportation Museum</h2><p>Explore four mystery exhibits in any order. Listen to each transport sound and clue, then guess what is under the black cloth.</p><p>A grown-up confirms the guess to reveal a short animation. Then try one describing sentence before choosing another exhibit.</p><button id="familyStart" class="primary">Approve &amp; play</button>');
  wireClose();$('familyStart').onclick=beginTransportation;return;
 }
 if(lesson===RABBIT_STORY.id){rabbitPlan();return;}
 if(!selected){friends();return;}
 familyStory=familyShelf.get(lesson);const s=familyStory;
 showModal('plan',closeHTML+'<h2 id="modalTitle">'+escapeHTML(s.title)+'</h2><p>'+escapeHTML(s.intro)+'</p><p>'+s.beats.map(b=>escapeHTML(b.sentence)).join(' · ')+'</p><button id="familyStart" class="primary">Approve &amp; play →</button>');
 wireClose();$('familyStart').onclick=beginFamily;
}
function familyTarget(){if(lesson===STATIONERY.id)return stationeryWorld.target();if(lesson===FAMILY_GALLERY.id)return familyGalleryWorld.target();if(lesson===TRANSPORTATION.id)return transportationWorld.target();return familyStory?.adventure?rabbitWorld.target():familyStops[familyIndex].clone();}
function clearFamilyProps(){
 if(familyGalleryWorld){
  familyGalleryWorld.root.visible=false;
  document.body.classList.remove('gallery-photo-story');
 }
 if(stationeryWorld)stationeryWorld.root.visible=false;
 if(transportationWorld)transportationWorld.root.visible=false;
 if(rabbitWorld)rabbitWorld.root.visible=false;
 if(!familyProps)return;
 scene.remove(familyProps);
 familyProps.traverse(o=>{if(o.material?.map?.isCanvasTexture){o.material.map.dispose();o.material.dispose();o.geometry.dispose();}});
 familyProps=null;
}
function beginOutdoorPictureStory(story){
 if(!selected){friends();return;}
 if(!startTownStory())return;
 familyStory=story;
 townWorld?.hide();
 stopSpeech();stopInput();closeModal();sessionToken++;
 completed=false;newXP=0;helpCount=0;familyIndex=0;
 setLessonWorld();
 player.position.set(0,0,5);player.visible=true;rosita.visible=false;ball.visible=false;
 Object.assign(cameraOrbit,{yaw:0,pitch:0,zoom:1,manual:false});
 music.start('game');clearLearningTray();
 $('welcome').hidden=true;$('roomTag').hidden=true;$('quest').hidden=false;$('sceneTools').hidden=false;
 document.body.classList.add('playing');
 playChapterIntro(story.id,()=>campusFree(true));
}
function shortPictureStory(beats){
 if(beats.length===2)return [beats[0],beats[1],beats[0]];
 if(beats.length<5)return [...beats];
 const middle=easySubset(beats.slice(1,-1).map((_,i)=>i+1),2).sort((a,b)=>a-b);
 return [beats[0],...middle.map(index=>beats[index]),beats.at(-1)];
}
function beginFamily(){
 if(lesson===WEATHER.id||lesson===KITE_KING.id){beginOutdoorPictureStory(familyShelf.get(lesson));return;}
 if(lesson===STATIONERY.id){beginStationery();return;}
 if(lesson===FAMILY_GALLERY.id){beginFamilyGallery();return;}
 if(lesson===RABBIT_STORY.id){beginRabbit();return;}
 if(!selected){friends();return;}
 if(!startTownStory())return;familyStory=familyShelf.get(lesson);familyStory={...familyStory,beats:shortPictureStory(familyStory.beats)};stopSpeech();closeModal();sessionToken++;completed=false;newXP=0;helpCount=0;familyIndex=0;
 setLessonWorld();clearFamilyProps();familyProps=new THREE.Group();scene.add(familyProps);
 const slots=shuffled([[-4,2],[3,2.9],[-2,-.7],[4,-.7],[-4.6,4.7],[1,5.1]]);
 familyStops=familyStory.beats.map((b,i)=>{const [x,z]=slots[i];const marker=new THREE.Group();familyProps.add(marker);marker.position.set(x,0,z);
  cyl(0xbc9d76,0,.16,0,.62,.32,marker);labelBoard(b.icon+' '+b.word,0,1.02,0,2.35,marker);return new THREE.Vector3(x,0,z+.65);});
 player.position.set(0,0,6.4);player.visible=true;ball.visible=false;parkGuide();music.start('game');clearLearningTray();
 $('welcome').hidden=true;$('roomTag').hidden=true;$('quest').hidden=false;$('sceneTools').hidden=false;document.body.classList.add('playing');
 if(typeof playChapterIntro==='function')playChapterIntro(lesson,()=>familyWalk(true));else familyWalk(true);
}
function familyWalk(opening=false,reply=''){
 const b=familyStory.beats[familyIndex];phase='explore';lastNear=null;
 $('playControls').hidden=false;$('actionButton').hidden=false;$('actionButton').disabled=true;$('targetLabel').hidden=false;$('listening').hidden=true;document.body.classList.remove('speaking-turn');
 beacon.position.copy(familyTarget());beacon.visible=true;$('speakerName').textContent=guideName.toUpperCase();const prompt=(reply?reply+' ':'')+(opening?familyStory.intro+' ':'')+b.clue;
 dialogue(prompt,lesson===TRANSPORTATION.id?'Walk onto the yellow spot. Use the hand to pick up an item.':'Go to the yellow spot by the story picture.');speak(prompt);resize();
}
function familyInteract(){
 if(lesson===STATIONERY.id){interactStationery();return;}
 if(lesson===FAMILY_GALLERY.id){interactFamilyGallery();return;}
 if(lesson===TRANSPORTATION.id){interactTransportation();return;}
 if(familyStory?.adventure){interactRabbit();return;}
 if(phase!=='explore'||!$('modalShade').hidden||player.position.clone().setY(0).distanceTo(familyTarget())>=1.75)return;
 phase='family-say';stopInput();beacon.visible=false;$('playControls').hidden=true;$('targetLabel').hidden=true;$('speakerName').textContent='YOUR TURN';
 dialogue(familyStory.beats[familyIndex].word,'Tell your friend what you found.');updateSpeakingControls();
}
function familyAccept(){
 if(lesson===STATIONERY.id){acceptStationery();return;}
 if(lesson===FAMILY_GALLERY.id){advanceFamilyGallery();return;}
 if(lesson===TRANSPORTATION.id){acceptTransportation();return;}
 if(familyStory?.adventure){nextRabbit();return;}
 stopSpeech();$('listening').hidden=true;document.body.classList.remove('speaking-turn');familyProps.children[familyIndex].visible=false;
 if(++familyIndex<familyStory.beats.length){familyWalk();return;}
 phase='family-end';dialogue(familyStory.ending,'Your picture story is complete.');speak(familyStory.ending);cheerHelpers();
 bodyTools('<button id="familyFinish">Finish &amp; add parent notes →</button>');$('familyFinish').onclick=()=>{if(phase!=='family-end')return;bodyTools();phase='rating';rating=helpCount>=3?30:helpCount?40:50;ratePanel();};
}
let familySyncBusy=false;
async function refreshFamilyShelf(){
 if(familySyncBusy||document.hidden)return;familySyncBusy=true;
 try{const list=await syncFamilyStories();if(list){registerFamilyStories(list);if(phase==='chapter')familyPicker();else if(townView)refreshTownPlaces();}}
 catch{if(phase==='chapter')toast('Mac sync is unavailable. Saved stories are still ready to play.');}
 finally{familySyncBusy=false;}
}
registerFamilyStories([RABBIT_STORY,TRANSPORTATION,FAMILY_GALLERY,STATIONERY,WEATHER,KITE_KING]);
try{pairMac();registerFamilyStories(loadFamilyStories());registerFamilyStories(Object.values(JSON.parse(localStorage.getItem('littleStreet.familyImports.v1')||'{}')).map(readFamilyStory));refreshFamilyShelf();}catch{toast('Could not read the Mac story collection.');}
window.addEventListener('focus',refreshFamilyShelf);
setInterval(()=>{if(phase==='chapter'||phase==='landing'||townView)refreshFamilyShelf();},120000);

function stationeryPlan(){
 if(!selected){friends();return;}
 showModal('plan',closeHTML+'<h2 id="modalTitle">Stationery Club</h2><p>Three friends gather in a classroom with their pencil cases. Take turns asking “Do you have a …?” and taking out a matching item.</p><p>Three random practices include a question from the player. Written parent references and optional pronunciation help remain available.</p><button id="familyStart" class="primary">Approve &amp; play</button>');
 wireClose();$('familyStart').onclick=beginStationery;
}

function beginStationery(){schoolRoutes['stationery']=easySubset([1,2,3,4]).sort((a,b)=>a-b);
 if(!selected){friends();return;}
 if(!startTownStory())return;
 familyStory=STATIONERY;stopSpeech();stopInput();closeModal();sessionToken++;
 completed=false;newXP=0;helpCount=0;familyIndex=schoolRoutes.stationery[0];
 setLessonWorld();
 if(!stationeryWorld)stationeryWorld=new StationeryWorld(scene,{orb,cube,cyl,rod,labelBoard});
 stationeryWorld.reset();
 player.position.set(-2.3,0,5.9);player.rotation.set(0,Math.PI,0);player.visible=true;ball.visible=false;
 if(guideSpot)guideSpot.visible=false;
 scene.background.set(0xf3e1c3);scene.fog.color.set(0xf3e1c3);
 Object.assign(cameraOrbit,{yaw:0,pitch:0,zoom:1,manual:false});wideView=false;
 music.start('game');clearLearningTray();
 $('welcome').hidden=true;$('roomTag').hidden=true;$('quest').hidden=false;$('sceneTools').hidden=false;
 document.body.classList.add('playing');
 playChapterIntro(STATIONERY.id,routeStationery);
}

function routeStationery(reply=''){
 stationeryWorld.index=familyIndex;
 const beat=stationeryWorld.current;
 phase='explore';
 $('playControls').hidden=false;$('actionButton').hidden=false;$('actionButton').disabled=true;
 $('targetLabel').hidden=false;$('listening').hidden=true;$('parentDot').hidden=true;
 $('speakerName').textContent=familyIndex>=5&&!beat.freeTalk?'CLOVER':'PIP';
 $('quest').querySelector('.pill').textContent=familyIndex<5?'On the classroom rug':beat.freeTalk?'Show and tell':'Play with Clover';
 $('steps').innerHTML=STATIONERY.beats.map((_,i)=>'<i class="'+(i<familyIndex?'done':'')+'"></i>').join('');
 beacon.position.copy(familyTarget());beacon.visible=true;
 dialogue(beat.clue,reply||'Walk onto the yellow spot. Use the hand to pick up an item.');
 speak(reply?reply+' '+beat.clue:beat.clue);resize();
}

function tapStationery(x,y){
 const bounds=renderer.domElement.getBoundingClientRect();
 const pointer=new THREE.Vector2(2*(x-bounds.left)/bounds.width-1,1-2*(y-bounds.top)/bounds.height);
 if(stationeryWorld.canAct(player.position)&&stationeryWorld.hits(pointer,camera))interactStationery();
}

function interactStationery(){
 if(phase!=='explore'||!$('modalShade').hidden||!stationeryWorld.interact(player.position))return;
 stopSpeech();stopInput();phase='family-action';beacon.visible=false;
 $('playControls').hidden=true;$('targetLabel').hidden=true;
 dialogue(stationeryWorld.current.action,'');
}

function stationerySpeak(){
 const beat=stationeryWorld.current;
 phase='family-say';$('speakerName').textContent='YOUR TURN';
 $('modelSentence').hidden=true;$('modelSentence').textContent='';
 dialogue(beat.prompt,beat.freeTalk?'You can start with “I used …” or “I made …”':'Try a whole sentence. Take your time.');
 updateSpeakingControls();
}

function acceptStationery(){
 if(phase!=='family-say')return;
 const {reply}=stationeryWorld.current;
 closeModal();stopSpeech();$('listening').hidden=true;document.body.classList.remove('speaking-turn');
 familyIndex=schoolNextIndex('stationery',familyIndex,STATIONERY.beats.length);if(familyIndex<STATIONERY.beats.length){routeStationery(reply);return;}
 $('steps').querySelectorAll('i').forEach(dot=>dot.classList.add('done'));
 phase='rating';dialogue(STATIONERY.ending,'');cheerHelpers();
 rating=helpCount>=3?30:helpCount?40:50;ratePanel();
}

function beginTransportation(){schoolRoutes['transport']=easySubset([0,1,2,3,4]).sort((a,b)=>a-b);
 if(!selected){friends();return;}
 if(!startTownStory())return;
 familyStory=TRANSPORTATION;stopSpeech();stopInput();closeModal();sessionToken++;
 completed=false;newXP=0;helpCount=0;familyIndex=schoolRoutes.transport[0];
 setLessonWorld();
 if(!transportationWorld)transportationWorld=new TransportationWorld(scene,{orb,cube,cyl,rod,labelBoard});
 transportationWorld.reset();
 player.position.set(0,0,6.1);player.visible=true;ball.visible=false;
 parkGuide();rosita.position.set(0,0,-3.9);rosita.rotation.y=0;
 if(guideSpot)guideSpot.visible=false;
 scene.background.set(0xf2dfbd);scene.fog.color.set(0xf2dfbd);
 Object.assign(cameraOrbit,{yaw:0,pitch:0,zoom:1,manual:false});wideView=false;
 music.start('game');clearLearningTray();
 $('welcome').hidden=true;$('roomTag').hidden=true;$('quest').hidden=false;$('sceneTools').hidden=false;
 document.body.classList.add('playing');
 if(typeof playChapterIntro==='function')playChapterIntro(TRANSPORTATION.id,()=>routeTransportation(true));else routeTransportation(true);
}
function routeTransportation(opening=false,reply=''){
 transportationWorld.index=familyIndex;
 familyWalk(opening,reply);
 const beat=transportationWorld.current;
 $('quest').querySelector('.pill').textContent=familyIndex===TRANSPORTATION.beats.length-1?'Toy parade':(familyIndex+1)+' / 5 · '+beat.word;
}
function interactTransportation(){
 if(phase!=='explore'||!$('modalShade').hidden)return;
 const picking=transportationWorld.choosing;
 if(!(picking?transportationWorld.pickUp(player.position):transportationWorld.interact(player.position)))return;
 stopSpeech();stopInput();
 phase='family-action';beacon.visible=false;$('playControls').hidden=true;$('targetLabel').hidden=true;
 Object.assign(cameraOrbit,{yaw:0,pitch:0,zoom:1,manual:false});
 if(picking)dialogue('You picked up the '+transportationWorld.picked.word+'!','Look closely at your toy.');
 else dialogue(transportationWorld.current.action,'Watch the toys move!');
}
function transportationActionDone(){
 const beat=transportationWorld.current;
 if(beat.word==='toy parade'&&!transportationWorld.picked){
  transportationWorld.beginPickup();
  phase='explore';$('playControls').hidden=false;$('actionButton').disabled=true;$('targetLabel').hidden=false;
  $('speakerName').textContent=guideName.toUpperCase();
  dialogue(beat.prompt,'Walk onto a yellow spot to start.');
  speak(beat.prompt);
  return;
 }
 transportationSpeak();
}
function transportationSpeak(){
 phase='family-say';$('speakerName').textContent='YOUR TURN';$('parentDot').hidden=true;
 $('modelSentence').hidden=true;$('modelSentence').textContent='';
 const beat=transportationWorld.current;
 dialogue(transportationWorld.picked?'Tell us about your '+transportationWorld.picked.word+'.':beat.prompt,'Take your time. Your grown-up can listen and accept your answer.');
 updateSpeakingControls();
 if(transportationWorld.picked)$('nearbyApprove').textContent='Next';

}
function acceptTransportation(){
 if(phase!=='family-say')return;
 closeModal();stopSpeech();$('listening').hidden=true;document.body.classList.remove('speaking-turn');
 const reply=({train:'The train goes along the track.',airplane:'Yes! The airplane can fly over the town.'})[transportationWorld.current.word];
 familyIndex=schoolNextIndex('transport',familyIndex,TRANSPORTATION.beats.length);if(familyIndex<TRANSPORTATION.beats.length){routeTransportation(false,reply);return;}
 phase='rating';dialogue(TRANSPORTATION.ending,'You finished the toy parade.');cheerHelpers();
 rating=helpCount>=3?30:helpCount?40:50;ratePanel();
}

// Full-book adventure: actions change the story before any optional model or parent approval.
function familyGalleryPlan(){
 if(!selected){friends();return;}
 showModal('plan',closeHTML+'<h2 id="modalTitle">What’s your name?</h2><p>Meet four randomly chosen relatives in the gallery hall. Take their smiling photos for the wall, then make a frame for show-and-tell.</p><p>Practise questions, answers, and picture descriptions in full sentences. For the last turn, tell Pippa two or three sentences about a real or pretend family. A grown-up accepts each turn when the child is ready.</p><p>Allow about 5–10 minutes. There is no speaking deadline.</p><button id="familyStart" class="primary">Approve &amp; play</button>');
 wireClose();$('familyStart').onclick=beginFamilyGallery;
}
function beginFamilyGallery(){
 if(!selected){friends();return;}
 if(!startTownStory())return;
 familyStory=createFamilyGalleryRound();familyStory.beats=familyStory.beats.slice(2,5);
 stopSpeech();stopInput();closeModal();sessionToken++;
 completed=false;newXP=0;helpCount=0;familyIndex=0;
 setLessonWorld();
 if(!familyGalleryWorld)familyGalleryWorld=new FamilyGalleryWorld(scene,{orb,cube,cyl,rod,labelBoard,portraitLabel:createHouseLabel},familyStory);
 else familyGalleryWorld.reset(familyStory);
 familyGalleryWorld.root.visible=true;
 scene.background.set(0xd5e6e2);
 player.position.set(-2.42,0,5.90);player.rotation.y=Math.PI;
 player.visible=true;ball.visible=false;rosita.visible=false;
 if(guideSpot)guideSpot.visible=false;
 clearLearningTray();music.start('game');
 $('welcome').hidden=true;$('roomTag').hidden=true;$('quest').hidden=false;$('sceneTools').hidden=false;
 document.body.classList.add('playing','gallery-photo-story');
 Object.assign(cameraOrbit,{yaw:0,pitch:0,zoom:1,manual:false});wideView=false;
 phase='family-gallery-intro';galleryIntroLine=0;
 $('playControls').hidden=true;$('targetLabel').hidden=true;$('listening').hidden=true;
 $('parentDot').hidden=true;$('steps').innerHTML='';$('guidePortrait').hidden=true;beacon.visible=false;
 document.body.classList.remove('speaking-turn');
 bodyTools('<button id="skipGalleryIntro">Skip intro</button>');
 $('skipGalleryIntro').onclick=finishFamilyGalleryIntro;
 resize();
 aimFamilyGalleryIntro();
 camera.position.copy(cameraGoal);
 lookCurrent.copy(lookGoal);
 camera.lookAt(lookCurrent);
 playChapterIntro(FAMILY_GALLERY.id,()=>{phase='family-gallery-intro';bodyTools('<button id="skipGalleryIntro">Skip intro</button>');$('skipGalleryIntro').onclick=finishFamilyGalleryIntro;playFamilyGalleryIntroLine();});
}
function aimFamilyGalleryIntro(){
 lookGoal.set(.25,1.12,3.62);
 cameraGoal.set(.45,2.44,3.62+Math.max(4.45,2.35/camera.aspect));
}
function playFamilyGalleryIntroLine(){
 const {speaker,line}=FAMILY_GALLERY_INTRO[galleryIntroLine];
 galleryIntroElapsed=0;galleryIntroSpoken=false;
 familyGalleryWorld.poseIntro(galleryIntroLine,0,!reducedTownMotion.matches);
 $('speakerName').textContent=speaker.toUpperCase();
 dialogue(line,'');
 speak(line,()=>{galleryIntroSpoken=true;});
}
function tickFamilyGalleryIntro(dt){
 galleryIntroElapsed+=dt;
 familyGalleryWorld.poseIntro(galleryIntroLine,galleryIntroElapsed,!reducedTownMotion.matches);
 if(galleryIntroElapsed<4||(!galleryIntroSpoken&&galleryIntroElapsed<12))return;
 if(galleryIntroLine+1===FAMILY_GALLERY_INTRO.length){finishFamilyGalleryIntro();return;}
 galleryIntroLine++;
 playFamilyGalleryIntroLine();
}
function finishFamilyGalleryIntro(){
 if(phase!=='family-gallery-intro')return;
 stopSpeech();familyGalleryWorld.endIntro();routeFamilyGallery();
}
function routeFamilyGallery(reply=''){
 familyGalleryWorld.enter(familyIndex);
 const beat=familyGalleryWorld.current;
 phase='explore';lastNear=null;stopInput();bodyTools();
 $('playControls').hidden=false;$('actionButton').hidden=false;$('actionButton').disabled=true;
 $('targetLabel').hidden=false;$('parentDot').hidden=true;$('listening').hidden=true;
 document.body.classList.remove('speaking-turn');
 $('guidePortrait').hidden=true;$('speakerName').textContent='FAMILY GALLERY';
 $('quest').querySelector('.pill').textContent=familyIndex<familyStory.beats.findIndex(beat=>beat.station==='photos')?'Family photo hunt':'Show and tell';
 $('steps').innerHTML=familyStory.beats.map((_,i)=>i%2===0?'<i class="'+(i<familyIndex?'done':'')+'"></i>':'').join('');
 const searching=!!familyGalleryWorld.relative;
 beacon.position.copy(familyGalleryWorld.target());beacon.visible=!searching;
 dialogue(beat.clue,reply||(searching?'Walk up to the person who matches the clue.':'Walk onto the yellow spot. Use the hand to pick up an item.'));
 speak(reply?reply+' '+beat.clue:beat.clue);resize();
}
function updateFamilyGalleryAction(){
 const near=familyGalleryWorld.canAct(player.position);
 const finding=familyGalleryWorld.relative&&!familyGalleryWorld.photoReady;
 $('actionButton').disabled=!near;
 $('actionLabel').textContent=near?(finding?'Say hello':familyGalleryWorld.current.action):'Come closer';
 $('targetLabel').textContent=near?'Step onto the yellow spot':finding?'Walk up to a person':'Follow the gold spot';
}
function interactFamilyGallery(){
 if(phase!=='explore'||!$('modalShade').hidden)return;
 const action=familyGalleryWorld.interact(player.position);
 if(!action)return;
 if(action==='try-again'){
  dialogue('Try another person.',familyGalleryWorld.current.clue);
  speak(familyGalleryWorld.current.clue);
  return;
 }
 stopSpeech();stopInput();phase='family-action';
 $('playControls').hidden=true;$('targetLabel').hidden=true;beacon.visible=false;
 if(action==='wave'){
  dialogue('Hello!', 'Watch them wave.');
  speak('Hello!');
 }else if(action==='photo'){
  dialogue('Smile!', 'Hold still for the photo.');
  speak('Smile!');
 }else{
  if(familyGalleryWorld.current.station==='pippaStage'&&sound&&music.ctx?.state==='running'){
   music.note(84,music.ctx.currentTime,.48,.34,'triangle');
  }
  dialogue(familyGalleryWorld.current.action,'Watch what happens.');
 }
}
function familyGalleryActionDone(effect){
 if(phase!=='family-action')return;
 if(effect==='wave'){
  phase='explore';
  $('playControls').hidden=false;$('actionButton').hidden=false;$('targetLabel').hidden=false;
  beacon.position.copy(familyGalleryWorld.target());beacon.visible=true;
  dialogue('Ready for a photo?', 'Tap Take photo while you’re near.');
  speak('Ready for a photo?');
  updateFamilyGalleryAction();
  return;
 }
 if(effect==='photo'){
  familyGalleryWorld.showPhoto(renderer);
  if(!reducedTownMotion.matches)$('galleryShutter').animate?.([{opacity:.53},{opacity:0}],{duration:300,easing:'ease-out'});
 }
 familyGallerySpeaking();
}
function familyGallerySpeaking(){
 if(phase!=='family-action')return;
 phase='family-say';
 const beat=familyGalleryWorld.current;
 $('speakerName').textContent=beat.caption?beat.caption.toUpperCase():'YOUR TURN';
 $('modelSentence').hidden=true;$('modelSentence').textContent='';
 dialogue(beat.prompt,'Take your time. A grown-up will accept your speaking turn.');
 updateSpeakingControls();
 resize();
}
function advanceFamilyGallery(){
 if(phase!=='family-say')return;
 const {reply}=familyGalleryWorld.current;
 familyGalleryWorld.hangPortrait(reducedTownMotion.matches);
 stopSpeech();$('listening').hidden=true;document.body.classList.remove('speaking-turn');
 if(++familyIndex<familyStory.beats.length){routeFamilyGallery(reply);return;}
 phase='family-end';cheerHelpers();
 dialogue(FAMILY_GALLERY.ending,'All four smiling photos are on the gallery wall.');speak(FAMILY_GALLERY.ending);
 bodyTools('<button id="familyFinish">Finish &amp; add parent notes</button>');
 $('familyFinish').onclick=()=>{if(phase!=='family-end')return;bodyTools();phase='rating';rating=helpCount>=3?30:helpCount?40:50;ratePanel();};
}

function rabbitPlan(){
 if(!selected){friends();return;}
 familyStory=RABBIT_STORY;
 showModal('plan',closeHTML+'<div class="eyebrow">A SHORTER JOURNEY · ONE SURPRISE ANIMAL</div><h2 id="modalTitle">Little Rabbit’s Special Delivery</h2><p>Your chosen friend helps Little Rabbit from the vegetable garden to Grandma’s tree house and all the way home.</p><p>Water and pull the carrot, wrap and carry it, meet one randomly chosen friend — Cat, Fish or Bird — keep the gift safe, knock, give, sing, wave goodbye, and tell Mum and Dad.</p><p>Full English sentences grow out of these actions. The other two animal encounters are skipped on this visit. Hear a model only if wanted; a grown-up accepts speaking with no deadline.</p><button id="familyStart" class="primary">Begin Rabbit’s journey →</button>');
 wireClose();$('familyStart').onclick=beginRabbit;
}
function beginRabbit(){
 if(!selected){friends();return;}
 if(!startTownStory())return;familyStory=RABBIT_STORY;stopSpeech();stopInput();closeModal();sessionToken++;completed=false;newXP=0;helpCount=0;familyIndex=0;
 setLessonWorld();clearFamilyProps();if(!rabbitWorld)rabbitWorld=new RabbitDeliveryWorld(scene,{orb,cube,cyl,rod,labelBoard});rabbitWorld.reset();rabbitRoute=createRabbitRoute();rabbitRoute=Object.assign([0,5,rabbitRoute[8],16],{animal:rabbitRoute.animal});rabbitStop=0;rabbitWorld.chooseEncounter(rabbitRoute.animal);rabbitWorld.enter(0,player);
 player.visible=true;ball.visible=false;rosita.visible=false;if(guideSpot)guideSpot.visible=false;music.start('game');clearLearningTray();
 $('welcome').hidden=true;$('roomTag').hidden=true;$('quest').hidden=false;$('sceneTools').hidden=false;document.body.classList.add('playing');
 cameraOrbit.yaw=0;cameraOrbit.pitch=0;cameraOrbit.zoom=1;if(typeof playChapterIntro==='function')playChapterIntro(RABBIT_STORY.id,routeRabbit);else routeRabbit();
}
function routeRabbit(){
 rabbitWorld.enter(familyIndex,player);const beat=DELIVERY_STEPS[familyIndex];phase='explore';lastNear=null;stopInput();bodyTools();
 $('playControls').hidden=false;$('actionButton').hidden=false;$('actionButton').disabled=true;$('targetLabel').hidden=false;$('listening').hidden=true;document.body.classList.remove('speaking-turn');
 $('speakerName').textContent='LITTLE RABBIT';$('guidePortrait').hidden=true;$('quest').querySelector('.pill').textContent=(typeof rabbitStop==='number'?rabbitStop+1:familyIndex+1)+' / '+(typeof rabbitRoute!=='undefined'&&rabbitRoute.length?rabbitRoute.length:DELIVERY_STEPS.length)+' · '+beat.title;
 scene.background.set(['home','inside'].includes(beat.scene)?0xf5e1b4:beat.scene==='forest'?0xb9d4bf:0xc7e7ed);
 beacon.position.copy(rabbitWorld.target());beacon.visible=true;dialogue(beat.clue,(typeof rabbitStop==='number'?rabbitStop+1:familyIndex+1)+' / '+(typeof rabbitRoute!=='undefined'&&rabbitRoute.length?rabbitRoute.length:DELIVERY_STEPS.length)+' · '+beat.title+' · Walk together, then '+beat.action.toLowerCase()+'.'+(beat.count>1?' '+beat.count+' actions.':''));speak(beat.clue);resize();
}
function interactRabbit(){
 if(phase!=='explore'||!$('modalShade').hidden)return;
 if(!rabbitWorld.interact(player.position,{completeStop:true}))return;
 if(familyIndex===17&&music.enabled&&music.ctx){const at=music.ctx.currentTime;music.note([72,76,79,84][rabbitWorld.taps-1],at,.35,.35,'triangle');music.beat(at);}
 stopSpeech();$('actionButton').disabled=true;
 if(rabbitWorld.timer){phase='family-action';stopInput();$('playControls').hidden=true;beacon.visible=false;dialogue(DELIVERY_STEPS[familyIndex].title,'Watch what happens!');}
 else {beacon.position.copy(rabbitWorld.target());dialogue(DELIVERY_STEPS[familyIndex].clue,rabbitWorld.current.action+rabbitWorld.progress());}
}
function rabbitActionDone(){
 if(phase!=='family-action')return;
 const beat=DELIVERY_STEPS[familyIndex];if(!beat.sentence){nextRabbit();return;}
 phase='family-say';$('speakerName').textContent='YOUR TURN';dialogue(beat.title,'Use a full sentence to help Little Rabbit. Take your time.');updateSpeakingControls();
}
function nextRabbit(){
 if(!['family-action','family-say'].includes(phase))return;
 stopSpeech();$('listening').hidden=true;document.body.classList.remove('speaking-turn');
 if(typeof rabbitRoute!=='undefined'&&rabbitRoute.length){rabbitStop++;if(rabbitStop<rabbitRoute.length){familyIndex=rabbitRoute[rabbitStop];routeRabbit();return;}}else if(++familyIndex<DELIVERY_STEPS.length){routeRabbit();return;}
 rabbitWorld.enter(21,player);phase='family-end';beacon.visible=false;dialogue(RABBIT_STORY.ending,'Your whole story is complete.');speak(RABBIT_STORY.ending);cheerHelpers();
 bodyTools('<button id="familyFinish">Finish &amp; add parent notes →</button>');$('familyFinish').onclick=()=>{if(phase!=='family-end')return;bodyTools();phase='rating';rating=helpCount>=3?30:helpCount?40:50;ratePanel();};
}

// A session has one selected player and one shared 3D camera, whether at home,
// outside on the street, or inside an adventure.
const TOWN_BUDGET_KEY='littleStreet.townPlay.v1';
const reducedTownMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const TOWN_WRAP_UP=['rating','reward','memory','memory-complete','body-show','phonics-show','family-end'];
let townWorld=null,townView='',townSession=false,townStoryActive=false;
let townPlaces=[],townTrip=null,townSleepElapsed=0,townNear=null,townFocus=null;
let townPanorama=false,townRadarTick=0;
let townLandmark='',townFacilityMessage='',townFacilityUntil=0;
let townCommunityMove=null,townCommunityPlay=null;
const townFacing=new THREE.Vector3();
let houseOverview=false,houseDoorGuide=false,houseTownTarget=null,houseShelfPage=0;
let bedtimeStart=null,townBudget=readTownBudget(),townLastClock=0,townLastSave=0;

function readTownBudget(){
 try{return playBudget(JSON.parse(localStorage.getItem(TOWN_BUDGET_KEY)||'null'));}
 catch{return playBudget(null);}
}
function saveTownBudget(){
 try{
  const stored=readTownBudget();
  if(stored.day===townBudget.day)townBudget.used=Math.max(townBudget.used,stored.used);
  localStorage.setItem(TOWN_BUDGET_KEY,JSON.stringify(townBudget));
 }catch{/* The current tab can still enforce its timer. */}
}
function resetTownTime(){dailyLife=new DailyLife();saveSchoolDay();
 townBudget=playBudget(null);
 townLastClock=performance.now();townLastSave=townLastClock;
 // Reset writes directly: normal saves merge elapsed time to prevent accidental extensions.
 try{localStorage.setItem(TOWN_BUDGET_KEY,JSON.stringify(townBudget));}catch{}
 $('townClock').textContent='120s before sticker';
 $('townClock').classList.remove('last-minute');
 if(phase==='town-night'){
  bedtimeStart=null;townSleepElapsed=0;
  showTownView('house',ROOM.start);
  music.start('game');
 }
 toast('A fresh adventure day is ready.');
}
function tickTownBudget(){if(typeof schoolTickBudget==='function'){schoolTickBudget();return;}
 const now=Date.now(),stamp=performance.now(),fresh=playBudget(townBudget,now);
 if(fresh.day!==townBudget.day){
  townBudget=fresh;
  if(phase==='town-night'){
   showTownView('house',ROOM.start);
   music.start('game');
  }
 }
 const delta=townLastClock?Math.min(1000,Math.max(0,stamp-townLastClock)):0;
 townLastClock=stamp;
 const playing=townSession&&!document.hidden&&$('modalShade').hidden&&
  (phase==='town-free'||phase==='town-travel'||townStoryActive&&!TOWN_WRAP_UP.includes(phase));
 if(playing&&townBudget.used<PLAY_LIMIT)townBudget.used=Math.min(PLAY_LIMIT,townBudget.used+delta);
 if(stamp-townLastSave>=1000&&playing){saveTownBudget();townLastSave=stamp;}
 const seconds=Math.ceil((PLAY_LIMIT-townBudget.used)/1000);
 const label=seconds?`${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`:
  townStoryActive?'Finish this story':'Rest time';
 if($('townClock').textContent!==label)$('townClock').textContent=label;
 $('townClock').classList.toggle('last-minute',seconds<=60);
 if(!seconds&&townView&&phase!=='town-night')putTownToBed();
}
function refreshTownPlaces(){
 const places=townDestinations(LESSONS);
 if(JSON.stringify(places)!==JSON.stringify(townPlaces)){
  townPlaces=places;
  if(townView==='town'&&phase==='town-free')townWorld.buildStreet(townPlaces);
 }
}
function startTownPicker(){
 startWelcomeMusic();
 friends({startAtHouse:true});
}
function getTownWorld(){
 const world=townWorld??=new TownWorld(scene,{
  cube,cyl,orb,portrait:loadArt,
  figure:name=>puppet(CHARACTERS.find(spec=>spec.name===name),false)
 });
 if(typeof ensureSchoolWorld==='function')ensureSchoolWorld(world);return world;
}
function syncHouseShelf(words=Object.keys(data.vocabulary||{}).filter(word=>VOCABULARY[word])){
 houseShelfPage=Math.max(0,Math.min(houseShelfPage,shelfPageCount(words)-1));
 townWorld?.updateShelf(shelfPageWords(words,houseShelfPage));
}
function previewTownHouse(){
 getTownWorld();
 hideLessonScenery();
 syncHouseShelf();
 player.position.set(ROOM.start[0],0,ROOM.start[1]);
 townWorld.show('house');
 townWorld.refreshPosters();townWorld.refreshCabinet();
}
let familyPark=null, parkFamily=null, parkSession=null;
document.addEventListener('visibilitychange',()=>{if(parkSession)parkSession.skipElapsed=true;});
function parkChoice(){
 const fresh=dailyLife.state.parkSunday===undefined;
 const chosen=chooseParkDay(dailyLife.state);
 if(fresh)saveSchoolDay();
 return chosen;
}
function enterFamilyPark(preview){
 if(!selected||!ensureWorld())return;
 getTownWorld();
 townSession=true;schoolRiding=false;schoolMove=null;
 showTownView('house',ROOM.start);
 if(!familyPark){
  familyPark=new FamilyPark({labelBoard});scene.add(familyPark.root);
  familyPark.addChildren(schoolWorld.actorFactory,neighbourAppearance);
  parkFamily=new HomeFamily({house:familyPark.root},{puppet});
 }
 parkFamily.setCharacter(CHARACTERS.find(c=>c.name===selected));
 townWorld.house.visible=false;townWorld.street.visible=false;
 familyPark.reset();familyPark.root.visible=true;
 parkSession={preview,age:0,remaining:PARK_PLAY_SECONDS,route:null,view:new ForegroundGuard(),nextGuard:0,parentRoutes:[[],[]],nextFamilyWalk:3.5};
 townView='park';townNear=null;
 player.position.set(0,0,13.45);player.rotation.y=Math.PI;
 parkFamily.parents.forEach((e,i)=>{e.pos.set(i?2.7:-2.7,0,15.8);e.g.rotation.y=Math.PI;});
 scene.background=new THREE.Color(0xd7ebdd);scene.fog=new THREE.Fog(0xd7ebdd,63,150);
 audioUnlocked=true;music.start('game');
 clearTownHUD();$('sceneTools').hidden=false;
 document.body.classList.add('park-visit');
 $('storyCompactBar').append($('parkTools'));$('parkTools').hidden=false;$('parkClock').textContent='2:00';
 $('playControls').hidden=false;$('actionButton').disabled=true;$('actionButton').hidden=false;
 $('actionLabel').textContent='Explore the park';$('modeLabel').textContent='Family Park';
 $('speakerName').textContent='FAMILY PARK';
 dialogue('A day at Family Park','Tap a play structure or walk to one of the golden circles.');
 camera.position.set(19,24,36);lookCurrent.set(0,1.25,-2);camera.lookAt(lookCurrent);
 if(!preview){dailyLife.state.parkVisited=true;saveSchoolDay();}
 const line=preview?PARK_LINES.welcome:PARK_LINES.sunday;
 speak(line,()=>{if(townView==='park'&&!preview)speak(PARK_LINES.welcome);});
}
function leaveParkScene(){
 if(!parkSession)return;
 parkSession.slideSound?.pause();
 parkSession.view.restore();familyPark.reset(player);familyPark.root.visible=false;
 parkSession=null;$('parkTools').hidden=true;document.body.classList.remove('park-visit');
}
function finishFamilyPark(){
 if(townView!=='park'||!parkSession)return;
 if(parkSession.preview){showLanding();return;}
 dailyLife.refill('social',12);dailyLife.refill('happiness',22);
 dailyLife.state.parkVisited=true;
 dailyLife.state.stage='home';
 dailyLife.state.homeInvited=true;dailyLife.state.homeWarned=true;dailyLife.state.homeCharged=true;
 saveSchoolDay();showTownView('house',ROOM.start);speak(PARK_LINES.home);
}
function playFamilyPark(station){
 if(!station||!parkSession||parkSession.remaining<=0||parkSession.age<1.5||!familyPark.start(station,player))return;
 stopInput();parkSession.route=null;
 if(familyPark.active.slide&&sound){
  const effect=new Audio('assets/sounds/park-slide.mp3');
  effect.volume=.48;
  effect.playbackRate=3.55/familyPark.active.slide.duration;
  parkSession.slideSound=effect;
  const visit=parkSession;
  effect.play().catch(()=>{if(visit.slideSound===effect)visit.slideSound=null;});
 }
 dialogue(station.label,station.launch?'See you at the bottom!':'Let’s play!');
}
const parkBounds={left:-27,right:27,top:-19,bottom:19};
const parkWalk=(x,z)=>familyPark.canWalk(x,z);
function tapFamilyPark(x,y){
 if(!parkSession||familyPark.active||parkSession.remaining<=0||parkSession.age<1.5)return;
 const ray=new THREE.Raycaster(),r=renderer.domElement.getBoundingClientRect();
 ray.setFromCamera(new THREE.Vector2((x-r.left)/r.width*2-1,1-(y-r.top)/r.height*2),camera);
 const hit=ray.intersectObject(familyPark.root,true)[0];
 if(!hit)return;
 let obj=hit.object;
 while(obj&&obj!==familyPark.root&&obj.userData.parkStation===undefined)obj=obj.parent;
 const station=familyPark.stations[obj?.userData.parkStation];
 if(station&&!station.launch&&familyPark.canUse(station,player.position)){playFamilyPark(station);return;}
 if(familyPark.heightAt(player.position.x,player.position.z)>.05)return;
 const target=station?.point||hit.point;
 const start=[player.position.x,player.position.z];
 const route=findWorldRoute(start,[target.x,target.z],parkBounds,parkWalk);
 if(route){stopInput();parkSession.route={points:route.slice(1),station};}
}
function animateFamilyPark(dt,t,elapsed=dt){
 const active=$('modalShade').hidden&&!document.hidden,calm=reducedTownMotion.matches;
 const state=parkSession,p=player.position;
 let walking=false;
 if(state.slideSound){
  if(!active||!sound)state.slideSound.pause();
  else if(state.slideSound.paused&&!state.slideSound.ended)state.slideSound.play().catch(()=>{state.slideSound=null;});
 }
 if(active){
  state.age+=dt;
  if(!state.skipElapsed)state.remaining=parkTimeLeft(state.remaining,elapsed);
  state.skipElapsed=false;
  if(state.remaining===0&&!familyPark.active){finishFamilyPark();return;}
  if(state.age>=1.5&&state.remaining>0&&!familyPark.active){
   walking=walkInTown(dt,(x,z)=>familyPark.walkableFrom(p,x,z));
   if(walking)state.route=null;
   const route=state.route;
   if(route){
    const [x,z]=route.points[0],dx=x-p.x,dz=z-p.z,len=Math.hypot(dx,dz);
    const move=Math.min(len,dt*5.2);
    if(len>.001){p.x+=dx/len*move;p.z+=dz/len*move;player.rotation.y=Math.atan2(dx,dz);walking=true;}
    if(move>=len){
     route.points.shift();
     if(!route.points.length){
      state.route=null;
      if(route.station?.launch)dialogue(route.station.label,'Walk up the steps to the golden ring. Then choose Slide!');
      else playFamilyPark(route.station);
     }
    }
   }
   p.y=familyPark.heightAt(p.x,p.z)+(walking&&!calm?.045*Math.abs(Math.sin(walkT)):0);
  }
  if(walking)walkT+=dt*12;
  updateCharacter(player,t,walking&&!calm);
  const finished=familyPark.tick(dt,player,calm);
  updateAccessoryPose(player,t,walking);
  if(finished){
    state.slideSound?.pause();state.slideSound=null;
    happyFeedback?.burst([player],{reduced:calm});
    dialogue('What shall we play next?','Choose another golden circle, or go home with Mama and Papa.');
  }
  familyPark.updateChildren(schoolWorld.actorFactory,dt,state.age,calm,p);
  const newFamilyRoute=state.age>=state.nextFamilyWalk&&!familyPark.active;
  if(newFamilyRoute)state.nextFamilyWalk=state.age+1.25;
  parkFamily.parents.forEach((e,i)=>{
    let moves=false;
    if(state.age<2.6){
      const u=THREE.MathUtils.smoothstep(state.age,0,2.6);
      e.pos.set((i?1:-1)*THREE.MathUtils.lerp(2.7,4.6,u),0,THREE.MathUtils.lerp(15.8,11.9,u));
      moves=true;
    }else{
      const distance=Math.hypot(e.pos.x-p.x,e.pos.z-p.z);
      if(newFamilyRoute&&distance>7){
        for(const dz of [4.5,0,-4.5]){
          const end=[p.x+(i?3.6:-3.6),p.z+dz];
          const route=findWorldRoute([e.pos.x,e.pos.z],end,parkBounds,parkWalk);
          if(route){state.parentRoutes[i]=route.slice(1);break;}
        }
      }
      const next=state.parentRoutes[i][0];
      if(next&&distance>3.5){
        const dx=next[0]-e.pos.x,dz=next[1]-e.pos.z,len=Math.hypot(dx,dz);
        const speed=Math.min(len,dt*3.25);
        if(len>.001){e.pos.x+=dx/len*speed;e.pos.z+=dz/len*speed;moves=true;}
        if(speed>=len)state.parentRoutes[i].shift();
      }
    }
    e.g.rotation.y=Math.atan2(p.x-e.pos.x,p.z-e.pos.z);
    updateCharacter(e.g,t,moves&&!calm);
    if(moves&&!calm)e.g.userData.legs.forEach((leg,n)=>{leg.rotation.x=Math.sin(t*8+n*Math.PI)*.24;});
    if(!moves)e.g.userData.arms[i].rotation.z=(i?1:-1)*(familyPark.active&&!calm?.6+.32*Math.sin(t*6):.12);
  });
 }
 const seconds=Math.ceil(state.remaining);
 const timeLabel=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
 if($('parkClock').textContent!==timeLabel)$('parkClock').textContent=timeLabel;
 const station=!familyPark.active&&familyPark.nearest(p);
 const waitForTurn=!station&&familyPark.children.some(child=>child.ride&&familyPark.canUse(child.ride.station,p));
 $('actionButton').disabled=!station||state.age<1.5||state.remaining===0;
 $('actionLabel').textContent=station?(station.launch?'Slide!':'Play · '+station.label):
  familyPark.active?'Playing…':waitForTurn?'Wait for your turn':'Explore the park';
 const portrait=camera.aspect<.82;
 const exitShot=familyPark.exitView(cameraGoal,lookGoal,portrait);
 if(!exitShot){
  if(state.age<1.5&&!calm&&!cameraOrbit.manual){
   lookGoal.set(0,1.35,-2);
   cameraGoal.set(18,24,34);
  }else{
   lookGoal.copy(p).add(new THREE.Vector3(0,1.0,-.75));
   cameraGoal.copy(lookGoal).add(new THREE.Vector3(2.5,5.8,portrait?12.3:10.2));
   applyCameraOrbit(cameraGoal,lookGoal,cameraOrbit);
  }
 }
 const blend=exitShot?1:1-Math.exp(-dt*4.8);
 if(active){camera.position.lerp(cameraGoal,blend);lookCurrent.lerp(lookGoal,blend);camera.lookAt(lookCurrent);}
 camera.zoom=1;camera.updateProjectionMatrix();
 if(active&&(state.age>=state.nextGuard||exitShot!==state.exitShot)){
  state.exitShot=exitShot;
  state.nextGuard=state.age+.12;
  const trees=familyPark.trees.filter(tree=>tree.position.distanceTo(camera.position)<20);
  const props=exitShot?[]:familyPark.stations.filter(s=>s===familyPark.active?.station?!familyPark.active.slide:s.point.distanceTo(p)<13).map(s=>s.group);
  const subjects=exitShot&&!player.visible?[familyPark.exitFocus]:[player];
  state.view.guard(camera,[...trees,...props],subjects);
 }
 graphics?.update('town',player);renderer.render(scene,camera);
}

function enterTownSession(){
 if(!selected||!ensureWorld())return;
 townSession=true;
 townBudget=readTownBudget();
 townLastClock=0;
 getTownWorld();
 refreshTownPlaces();
 audioUnlocked=true;music.start('game');
 if(typeof schoolEnterHome==='function')schoolEnterHome();else showTownView('house',ROOM.start);
}
function clearTownHUD(){$('needThought').hidden=true;$('furnitureTools').hidden=true;if(townWorld?.starter)townWorld.starter.carry.visible=false;document.body.classList.remove('private-home-room');
 setHouseControls(false);
 $('townHud').hidden=true;$('townToolbar').hidden=true;$('townSleep').hidden=true;$('townTravel').hidden=true;$('townRadar').hidden=true;
 document.body.classList.remove('in-town');
}
function hideLessonScenery(){
 for(const node of scene.children){
  if(!node.isLight&&node!==player&&node!==townWorld?.house&&node!==townWorld?.street)node.visible=false;
 }
 clearFamilyProps();
 for(const root of [garden,wantWorld?.root,bodyWorld?.root,phonicsWorld?.root,catWorld?.root,paradeWorld?.root,rabbitWorld?.root,
  helperCast,guideSpot,rosita,ball,beacon,environment?.root,environment?.sky,...roomNodes]){
  if(root)root.visible=false;
 }
}
function setHouseControls(inHouse){
 const strip=$('houseControls'),stage=$('world');
 strip.hidden=!inHouse&&townView!=='town';
 document.body.classList.toggle('in-house',inHouse);
 strip.append($('townHud'),$('townToolbar'));
 $('topNotices').prepend($('targetLabel'));
}
let quietRoutine=null, quietEffects=null;
function startQuietRoutine(kind){
  if(quietRoutine||townView!=='house'||phase!=='town-free'||townWorld.homeArea!==(kind==='nap'?'bedroom':'wash')||schoolMove||schoolWorld.activity)return;
  const room=townWorld.suite.groups.wash;
  quietEffects??=new HomeRoutineEffects(townWorld.suite.groups);
  const rig=kind==='bath'?schoolWorld.poseRig(player):null;
  quietRoutine={kind,time:0,start:player.position.clone(),rotation:player.rotation.clone(),visible:player.visible,rig,rigStart:rig?.position.y,
    curtain:room.getObjectByName('Toilet privacy curtain'),foam:room.getObjectByName('Bubble bath foam')};
  stopInput();stopSpeech();phase='home-resting';$('playControls').hidden=true;
  if(kind==='toilet'){
    quietRoutine.curtain.visible=true;
    player.visible=false;
    document.body.classList.add('private-toilet');
  }else if(kind==='bath')quietRoutine.foam.visible=true;
  toast({nap:'Time for a little nap.',toilet:'A little privacy.',bath:'Time for bubbles!'}[kind]);
}
function endQuietRoutine(complete=false){
  const action=quietRoutine;if(!action)return;
  player.position.copy(action.start);player.rotation.copy(action.rotation);player.visible=action.visible;
  action.curtain.visible=false;action.foam.visible=false;action.foam.scale.y=1;
  if(action.rig)action.rig.position.y=action.rigStart;
  quietEffects?.hide();
  document.body.classList.remove('private-toilet');
  quietRoutine=null;phase='town-free';$('playControls').hidden=false;
  if(!complete)return;
  if(action.kind==='bath'){
    dailyLife.wash();setCharacterPose(player,'joy');
    happyFeedback?.burst([player],{reduced:reducedTownMotion.matches});
    toast('All clean and happy!');
  }else{
    dailyLife[action.kind]();
    toast(action.kind==='nap'?'Awake and rested!':'All done!');
  }
  saveSchoolDay();schoolLifeUI();
}
function tickQuietRoutine(dt){
 const a=quietRoutine;
 a.time+=dt;
 const calm=reducedTownMotion.matches,time=a.time,ease=THREE.MathUtils.smoothstep;
 const limbs=player.userData;
 if(a.kind==='nap'){
  const climb=ease(time,0,1.12),settle=ease(time,1.02,2.1),wake=ease(time,5.05,6.1),off=ease(time,6.08,7.15);
  const resting=settle*(1-wake),onBed=climb*(1-off);
  const bedZ=limbs.spec?.name==='Snuffleupagus'?-9.38:-9.76;
  player.position.lerpVectors(a.start,new THREE.Vector3(15.45,1.02,bedZ),onBed);
  player.rotation.set(-Math.PI/2*resting,0,0,'YXZ');
  limbs.legs?.forEach((leg,i)=>{leg.rotation.x=-(i?.27:.38)*resting;});
  limbs.arms?.forEach((arm,i)=>{
   arm.rotation.x=-.22*resting-.92*wake*(1-off);
   arm.rotation.z=(i?1:-1)*(.22+.65*wake*(1-off));
  });
  quietEffects.sleepy(time,resting,calm,camera);
 }else if(a.kind==='bath'){
  const enter=ease(time,0,1.30),leave=ease(time,6.15,7.45),inBath=enter*(1-leave);
  const scrub=ease(time,1.42,1.90)*(1-ease(time,4.15,4.55));
  const splash=ease(time,4.15,4.76)*(1-ease(time,5.7,6.18));
  player.position.copy(a.start).lerp(new THREE.Vector3(-15.2,.46,-7.87),inBath);
  player.position.y+=Math.sin(Math.PI*inBath)*(calm?.19:.42);
  player.rotation.set(.13*inBath+.03*splash,Math.PI*(1-inBath),0,'YXZ');
  a.rig.position.y=a.rigStart-.30*inBath;
  limbs.legs?.forEach((leg,i)=>{leg.rotation.x=-(i?.91:1.03)*inBath;});
  limbs.arms?.forEach((arm,i)=>{
   const wash=calm?0:Math.sin(time*9.5+i*Math.PI)*.47;
   arm.rotation.x=-.36*inBath+scrub*(-.60+wash)+splash*(-.5+wash);
   arm.rotation.z=(i?1:-1)*(.22+.23*scrub+.45*splash);
  });
  a.foam.scale.y=.44+.20*inBath;
  for(const [i,puff] of a.foam.children.entries()){
   if(puff.userData.bubbleY!==undefined)puff.position.y=puff.userData.bubbleY+(calm?0:Math.sin(time*3+i)*.051);
  }
  quietEffects.bubbles(time,inBath*(.56+.44*splash),calm);
 }
 if(time>=({nap:7.15,bath:7.45,toilet:4})[a.kind])endQuietRoutine(true);
}
function insideHomeRoom(){return townView==='house'&&!!homeRooms[townWorld?.homeArea];}
function openHomeDoor(key){
 if(townView!=='house'||phase!=='town-free'||!$('modalShade').hidden||npcTalk||schoolWorld?.activity)return;
 const prior=townWorld.homeArea;
 if(key==='hall'?!homeRooms[prior]:prior!=='hall'||!homeRooms[key])return;
 schoolMove=null;stopInput();beacon.visible=false;houseDoorGuide=false;houseOverview=false;
 resetDoorPreview();
 matArrangeMode=key==='hall'&&!!data.carriedToy;
 townWorld.setHomeArea(key);
 const spawn=key==='hall'?HOUSE_STATIONS.find(station=>station.id==='door-'+prior).returnPoint:homeRooms[key].spawn;
 player.position.set(spawn[0],0,spawn[1]);player.rotation.y=key==='hall'?0:Math.PI;
 Object.assign(cameraOrbit,{yaw:0,pitch:0,zoom:1,manual:false});
 townLandmark='';townNear=null;
 document.body.classList.toggle('private-home-room',key!=='hall');
 $('world').animate?.([{opacity:.4},{opacity:1}],{duration:reducedTownMotion.matches?0:240});
 aimTownCamera('house',false,1);updateHouseWayfinding();schoolLifeUI();
}
function tapRoomDoor(x,y){
 if(townView!=='house'||phase!=='town-free'||!townWorld?.suite)return false;
 const rect=renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();
 ray.setFromCamera(new THREE.Vector2((x-rect.left)/rect.width*2-1,1-(y-rect.top)/rect.height*2),camera);
 const hit=ray.intersectObjects(townWorld.suite.doors[townWorld.homeArea],true)[0];
 if(!hit)return false;
 let node=hit.object;while(node&&!node.userData.homeDoorKey)node=node.parent;
 if(node){openHomeDoor(node.userData.homeDoorKey);return true;}return false;
}
let showcaseOrbit=null,showcaseTransition=false;
let doorReveal=0;
function resetDoorPreview(){
 doorReveal=0;
 townWorld?.mainDoor?.userData.reveal?.(0);
}
function setDoorPreview(dt){
 const available=townView==='house'&&phase==='town-free'&&!insideHomeRoom()&&!npcTalk&&!schoolWorld?.activity;
 const distance=available?Math.hypot(player.position.x-ROOM.door[0],player.position.z-ROOM.door[1]):Infinity;
 const target=available?1-THREE.MathUtils.smoothstep(distance,2.05,2.78):0;
 doorReveal=THREE.MathUtils.lerp(doorReveal,target,reducedTownMotion.matches?1:1-Math.exp(-dt*7));
 if(doorReveal<.003&&target===0)doorReveal=0;
 townWorld?.mainDoor?.userData.reveal?.(doorReveal);
}
function openShowcase(){
 if(townView!=='house'||phase!=='town-free'||insideHomeRoom()||npcTalk||schoolWorld?.activity)return;
 showcaseOrbit={...cameraOrbit};
 showcaseTransition=true;
 Object.assign(cameraOrbit,{yaw:0,pitch:0,zoom:1,manual:false});
 stopInput();
 phase='house-showcase';
 document.body.classList.add('showcase-open');
 $('showcaseDone').hidden=false;
 $('playControls').hidden=true;
 $('targetLabel').hidden=true;
 $('townPlace').textContent='Figure Cabinet';
 $('showcaseDone').focus();
}
function clearShowcase(){
 if(showcaseOrbit)Object.assign(cameraOrbit,showcaseOrbit);
 showcaseOrbit=null;
 showcaseTransition=false;
 document.body.classList.remove('showcase-open');
 $('showcaseDone').hidden=true;
}
function closeShowcase(){
 if(phase!=='house-showcase')return;
 stopInput();
 clearShowcase();
 showcaseTransition=true;
 phase='town-free';
 $('playControls').hidden=false;
 $('actionButton').focus();
}
function tapHallFeature(clientX,clientY){
 if(townView!=='house'||phase!=='town-free'||insideHomeRoom()||npcTalk||schoolWorld?.activity)return false;
 const nearDoor=Math.hypot(player.position.x-ROOM.door[0],player.position.z-ROOM.door[1])<3.4;
 const nearCase=Math.hypot(player.position.x-SHOWCASE.approach[0],player.position.z-SHOWCASE.approach[1])<2.3;
 if(!nearDoor&&!nearCase)return false;
 const rect=renderer.domElement.getBoundingClientRect();
 if(!rect.width||!rect.height)return false;
 const ray=new THREE.Raycaster();
 ray.setFromCamera(new THREE.Vector2((clientX-rect.left)/rect.width*2-1,1-(clientY-rect.top)/rect.height*2),camera);
 const subject=nearDoor?townWorld.mainDoor:townWorld.house.getObjectByName('Sesame Street figure cabinet');
 if(!subject||!ray.intersectObject(subject,true).length)return false;
 if(nearDoor)exploreStreet();
 else openShowcase();
 return true;
}
function homeStations(){
 const area=townWorld.homeArea;
 const stations=HOUSE_STATIONS.filter(s=>(s.area||'hall')===area);
 if(typeof starterStations==='function')stations.push(...starterStations(area));
 if(homeRooms[area]){
   const r=homeRooms[area];
   stations.push({id:'door-hall',name:'Playroom',action:'Open return door',point:[r.doorX,r.bounds[2]+2.1]});
 }
 return stations;
}
function roomCamera(){
 const key=townWorld.homeArea,r=homeRooms[key],p=player.position;
 const mid=(r.bounds[0]+r.bounds[1])/2;
 lookGoal.set(p.x*.68+mid*.32,1.95,p.z-2.3);
 cameraGoal.set(p.x*.60+mid*.40+.8,5.25,p.z+7.4);
 if(quietRoutine?.kind==='toilet'){lookGoal.set(-6.42,2.45,.45);cameraGoal.set(-9.55,3.42,3.97);}
 else if(quietRoutine?.kind==='bath'){lookGoal.set(-15.19,1.63,-7.33);cameraGoal.set(-11.73,3.52,-2.99);}
 else if(key==='wash'&&schoolWorld?.activity==='wash'){
  lookGoal.set(p.x-.3,2.22+p.y,p.z);
  cameraGoal.set(p.x-2.03,3.4+p.y*.45,p.z+4.8);
 }
 else if(key==='storage'){
  lookGoal.set(p.x*.52+mid*.48,2.1,p.z-2.7);
  cameraGoal.set(p.x*.38+mid*.62-1.8,5.25,p.z+7.4);
 }
 else if(quietRoutine?.kind==='nap'){lookGoal.set(15.45,1.40,-10.25);cameraGoal.set(19.13,3.76,-6.23);}
 else if(phase==='town-night'){lookGoal.set(15.45,1.40,-10.25);cameraGoal.set(19.13,3.76,-6.23);}
 applyCameraOrbit(cameraGoal,lookGoal,cameraOrbit);
 roomClamp(key,cameraGoal);roomClamp(key,lookGoal);
 if(quietRoutine?.kind==='toilet'&&Math.abs(cameraGoal.x+6.4)<1.9&&Math.abs(cameraGoal.z+1.3)<1.9&&cameraGoal.y<4.85)cameraGoal.z=.65;
 camera.zoom=.8;camera.updateProjectionMatrix();camera.position.copy(cameraGoal);
 lookCurrent.copy(lookGoal);camera.lookAt(lookCurrent);camera.updateMatrixWorld(true);
}
function syncTownToolbar(){
 const inHouse=townView==='house';
 $('townDoor').hidden=!inHouse;
 $('houseView').hidden=!inHouse;
 $('townHome').hidden=inHouse;if($('townPanorama'))$('townPanorama').hidden=inHouse;
}
function showTownView(view,position,{night=false}={}){clearTownCommunity();if(townView==='park')leaveParkScene();if(view!=='house'&&townView==='house')tidyHouseItems();storyClock.stop();showNarrationNote();if(typeof ballPass!=='undefined')clearBallPass();endQuietRoutine();quietEffects?.hide();if(typeof livePractice!=='undefined'&&!schoolRoutineResume)livePractice.reset();document.body.classList.remove('private-home-room');stopVideoGallery();stopSafari();const freshHome=view==='house'&&townView!=='house';document.body.classList.remove('cinematic-intro');$('introCaption').hidden=true;if(typeof chapterIntro!=='undefined')chapterIntro?.stop();introContinue=null;
 homeAnimationShot=null;if(schoolWorld?.family)schoolWorld.family.departure=null;townWalkEngaged=false;resetDoorPreview();clearShowcase();
 if(typeof schoolWorld!=='undefined'&&(schoolWorld?.activity||schoolWorld?.toyView))schoolWorld.cancel(player);if(typeof npcTalk!=='undefined'&&npcTalk)closeNeighbourTalk();if(typeof storyFestival!=='undefined')storyFestival?.stop();
 sessionToken++;
 phase=night?'town-night':'town-free';
 stopSpeech();stopInput();closeModal();
 hideLessonScenery();
 schoolMission=null;$('streetSpeech').hidden=true;
 townView=view;if(view!=='house')$('furnitureTools').hidden=true;townTrip=null;townNear=null;townFocus=null;townLandmark='';townFacilityMessage='';
 houseOverview=false;houseDoorGuide=false;houseTownTarget=null;
 $('houseView').textContent='House view';
 document.body.classList.remove('landing','chapter','speaking-turn','body-missions','phonics-missions','story-learning');
 document.body.classList.add('playing','in-town');
 setHouseControls(view==='house');
 for(const id of ['frontPage','chapterPage','welcome','roomTag','quest','sceneTools','targetLabel','listening','soundLetterBanner','parentDot'])$(id).hidden=true;
 clearLearningTray();bodyTools();
 Object.assign(cameraOrbit,{yaw:0,pitch:0,zoom:1,manual:false});wideView=false;
 player.rotation.set(0,Math.PI,0);player.position.set(position[0],0,position[1]);player.visible=true;setCharacterPose(player,'file');
 if(view==='town'){
  townWorld.buildStreet(townPlaces);
  if(!townWorld.canWalk(player.position.x,player.position.z,'town'))player.position.set(HOME.x+TOWN_ARRIVAL_OFFSET,0,HOME.doorZ+2);
  player.position.y=townWorld.heightAt(player.position.x,player.position.z);
  if(Math.hypot(player.position.x-HOME.x,player.position.z-HOME.doorZ-2)<1.5){
   player.rotation.y=TOWN_FOLLOW_HEADING;
  }
  if(typeof schoolWorld!=='undefined'&&schoolWorld)schoolWorld.attachTown();
 }
 else{if(freshHome)tidyHouseItems();syncHouseShelf();townWorld.refreshPosters();townWorld.refreshCabinet();townWorld.syncHomeItems(data);if(typeof syncToyPlay==='function')syncToyPlay();}
 townWorld.show(view,night);
 $('playNav').textContent='Town';
 $('modeLabel').textContent=night?'See you tomorrow':view==='house'?'Home sweet home':'Explore Sesame Street Town';
 $('townDistrict').textContent=TOWN_NAME;
 $('townPlace').textContent=view==='house'?`${selected}’s house`:'Welcome Plaza';
 $('townHud').hidden=false;$('townToolbar').hidden=night;$('townTravel').hidden=true;$('townSleep').hidden=!night;
 $('playControls').hidden=night;$('actionButton').hidden=false;$('actionButton').disabled=true;$('actionLabel').textContent='Walk closer';
 syncTownToolbar();
 aimTownCamera(view,false,1);
 resize();
}
let homeAnimationShot=null;
let townWalkEngaged=false;
const TOWN_ARRIVAL_OFFSET=1.28;
const TOWN_FOLLOW_HEADING=Math.PI,townOrbit={yaw:0,pitch:0,zoom:1,manual:false};
const townWalkForward=new THREE.Vector3();
function aimTownCamera(view,cinematic,blend){
 if(view==='house'&&insideHomeRoom()){roomCamera();return;}
 if(view==='house'&&typeof schoolHomeCamera==='function'&&schoolHomeCamera(view,blend))return;
 const {x,z}=player.position;
 if(view==='house'){
  const portrait=camera.aspect<.85;
  if(houseOverview){
   cameraGoal.set(0,7.57,9.65);lookGoal.set(0,1.9,-3.4);
  }else{
   const distanceFromEntry=z-ROOM.start[1];
   cameraGoal.set(x*.77-.42,portrait?5.62:5.12,9.62+distanceFromEntry*.56);
   lookGoal.set(x*.82+.03,portrait?-.65:.70,-5.0+distanceFromEntry*.64);
  }
 }else if(typeof townPanorama!=='undefined'&&townPanorama){
  cameraGoal.set(x+19,42,z+39);lookGoal.set(x,0,z-8);
 }else{
  const portrait=camera.aspect<.82;
  const heading=TOWN_FOLLOW_HEADING;
  const tallRig=player.userData.spec?.name==='Snuffleupagus';
  const back=(portrait?10.35:9.45)+(tallRig?.66:0);
  const height=tallRig?4.72:4.3;
  const fx=Math.sin(heading),fz=Math.cos(heading);
  cameraGoal.set(x-fx*back,height,z-fz*back);
  lookGoal.set(x+fx*3.65,2.36,z+fz*3.65);

 }
 if(view==='town'){
  const grade=townWorld.heightAt(x,z);
  cameraGoal.y+=grade;lookGoal.y+=grade;
 }
 if(view==='house'&&phase==='town-night'){
  cameraGoal.set(ROOM.bed[0]-2.58,7.85,ROOM.bed[1]+11.6);lookGoal.set(ROOM.bed[0]-.29,1.3,ROOM.bed[1]-1.45);
 }else applyCameraOrbit(cameraGoal,lookGoal,view==='town'?townOrbit:cameraOrbit,view==='town'&&!townPanorama?1.62:1.38);
 if(view==='house'&&phase==='house-showcase'){
  showcaseCameraGoal(cameraGoal,lookGoal,camera.aspect,camera.fov,cameraOrbit);
 }else if(view==='house'&&doorReveal>0){
  entranceCameraGoal(cameraGoal,lookGoal,doorReveal);
 }
 const zoom=view==='house'?phase==='house-showcase'?1:phase==='town-night'?.88:THREE.MathUtils.lerp(houseOverview?.39:camera.aspect<.85?.49:HOUSE_CAMERA_ZOOM,.82,doorReveal):1;
 if(view==='house'&&!homeAnimationShot&&!showcaseTransition&&camera.zoom!==zoom){camera.zoom=zoom;camera.updateProjectionMatrix();}
 if(view==='house'){clampHouseCamera(cameraGoal);clampHouseCamera(lookGoal,.60);boundHomeView();}else{
  // A hill can lift the camera and its target together. Preserve the orbit itself.
  const lift=Math.max(0,townWorld.heightAt(cameraGoal.x,cameraGoal.z)+.8-cameraGoal.y);
  cameraGoal.y+=lift;lookGoal.y+=lift;
  let projection=townPanorama?.84:camera.aspect<.82?.69:.75;
  if(!cinematic&&schoolWheel?.root.visible&&schoolWheel.focus){
   const focus=schoolWheel.focus,origin=schoolWheel.root.position;
   const distance=Math.max(2.75,2.68/camera.aspect)/Math.tan(THREE.MathUtils.degToRad(camera.fov/2));
   const side=schoolWheel.cameraSide;
   cameraGoal.lerp(wheelEye.set(origin.x+side*1.36,origin.y+4.65,origin.z+distance+.15),focus);
   lookGoal.lerp(wheelTarget.set(origin.x,origin.y+2.6,origin.z+.38),focus);
   projection=THREE.MathUtils.lerp(projection,1,focus);
  }
  if(camera.zoom!==projection){camera.zoom=projection;camera.updateProjectionMatrix();}
 }
 camera.position.lerp(cameraGoal,blend);
 if(view==='house'&&(homeAnimationShot||showcaseTransition)){
  camera.zoom=THREE.MathUtils.lerp(camera.zoom,zoom,blend);
  camera.updateProjectionMatrix();
  if(camera.position.distanceTo(cameraGoal)<.04&&Math.abs(camera.zoom-zoom)<.006){
   homeAnimationShot=null;showcaseTransition=false;camera.zoom=zoom;camera.updateProjectionMatrix();
  }
 }
 if(view==='house'&&!homeAnimationShot&&!showcaseTransition){camera.position.copy(cameraGoal);lookCurrent.copy(lookGoal);}
 lookCurrent.lerp(lookGoal,blend);
 if(view==='town'&&(cinematic||townPanorama)){camera.position.copy(cameraGoal);lookCurrent.copy(lookGoal);}
 camera.lookAt(lookCurrent);
}
function animateTown(dt,elapsed,t){
 const taskFocus=typeof storyTaskFocus==='function'?storyTaskFocus():null;
 const active=$('modalShade').hidden&&!document.hidden&&!npcTalk;
 const calm=reducedTownMotion.matches;
 let moving=false;
 if(phase==='town-travel'&&active){
  const trip=townTrip;
  trip.elapsed=Math.min(TRAVEL_TIME,trip.elapsed+elapsed*1000);
  $('townTravel').querySelector('progress').value=trip.elapsed;
  const fade=trip.elapsed<700?trip.elapsed/700:trip.elapsed<1600?1:1-(trip.elapsed-1600)/1400;
  $('activityFade').style.opacity=String(Math.max(0,Math.min(1,fade)));
  if(trip.elapsed>=700&&!trip.arrived){
   trip.arrived=true;
   townView='town';setHouseControls(false);resize();townWorld.buildStreet(townPlaces);if(typeof schoolWorld!=='undefined'&&schoolWorld)schoolWorld.attachTown();townWorld.show('town');
   player.position.set(trip.place.x,townWorld.heightAt(trip.place.x,trip.place.doorZ+.7),trip.place.doorZ+.7);
   player.rotation.y=Math.PI;
   aimTownCamera('town',false,1);
  }
  if(trip.elapsed>=TRAVEL_TIME){
   $('activityFade').hidden=true;
   arriveAtTownStory(trip.place);return;
  }
 }else if(phase==='town-free'&&active){
   if(townCommunityMove||townCommunityPlay)handleCommunityMovementInput();
  moving=townCommunityMove?stepToCommunity(dt):
    !townCommunityPlay&&!schoolWorld?.activity&&!schoolMove?.playCamp&&!schoolMove?.dining&&walkInTown(dt);
  const toyNear=townView==='house'&&!insideHomeRoom()&&toyPlayWorld?.nearest(player.position);
  const spots=townView==='house'?homeStations():
   townPlaces.filter(p=>p.id===HOME.id||LESSONS[p.id]||p.action).map(p=>({...p,point:[p.x,p.doorZ]}));
  townNear=spots.find(p=>Math.hypot(player.position.x-p.point[0],player.position.z-p.point[1])<(p.id==='exit'||p.id===HOME.id?3.4:townView==='house'?1.65:2.1));
  if(toyNear&&!data.carriedToy)townNear={id:'playmat-toy',toy:toyNear,name:'Playmat',action:'Play with '+HOME_ITEM.get(toyNear).name};
  if(!townNear?.id.startsWith('door-')){
   const nearbySchool=schoolNearest();
   if(nearbySchool&&(!toyNear||nearbySchool.id.startsWith('school-camp-')&&nearbySchool.d<1.25))townNear=nearbySchool;
  }
  if(townView==='town'){
   const civic=townCommunityPlay?.root||townCommunityMove?.root||nearCommunity(townWorld.communityFixtures,player);
   if(civic){
    const kind=civic.userData.communityKind;
    const useLabel=kind==='bench'&&player.userData.spec?.name==='Snuffleupagus'?'Rest by the bench':COMMUNITY_ACTIONS[kind].label;
    const action=townCommunityMove?'Stop walking':townCommunityPlay?(kind==='bench'?'Stand up':'Keep walking'):useLabel;
    townNear={id:'community-'+kind,civic,name:civic.name,action,useLabel};
   }
  }
  if(townView==='house'&&!insideHomeRoom()&&data.carriedToy&&MAT_SLOTS.some(([x,z])=>Math.hypot(player.position.x-x,player.position.z-z)<2.5))townNear={id:'playmat',name:'My playmat item area',action:'Place my item'};$('actionButton').disabled=!townNear;
  if(townView==='house'&&data.starterFurniture?.held&&!townNear?.id.startsWith('door-')){
   if(townWorld.homeArea==='storage')townNear={id:'starter-return',action:'Put back in storeroom'};
   else if(!insideHomeRoom())townNear={id:'starter-place',action:'Put furniture down'};
   if(townNear?.id.startsWith('starter-'))$('actionButton').disabled=false;
  }
  $('actionLabel').textContent=townNear?.id==='playmat'&&data.carriedToy?'Place my item':townNear?(townNear.action||'Enter '+townNear.name):'Walk closer';
  if(schoolWorld?.diningRest){$('actionButton').disabled=false;$('actionLabel').textContent='Stand up';}
  if(townView==='town')updateTownWayfinding(t);
  else updateHouseWayfinding();
 }else if(phase==='town-night'&&active){
  townSleepElapsed+=dt;
  const [x,z]=routePoint(bedtimeStart,calm?1:Math.min(1,townSleepElapsed/1.9));
  const tuck=calm?1:THREE.MathUtils.smoothstep(townSleepElapsed,1.9,2.85);
  const fullDepth=player.userData.spec?.name==='Snuffleupagus'?1.48:1.88;
  player.position.set(x,1.02*tuck,z-fullDepth*tuck);
  player.rotation.set(-Math.PI/2*tuck,0,0,'YXZ');
  quietEffects??=new HomeRoutineEffects(townWorld.suite.groups);
  quietEffects.sleepy(townSleepElapsed,tuck,calm,camera);
  moving=!calm&&townSleepElapsed<1.9;
 }
 if(moving||schoolMove)walkT+=dt*13*movementActions.multiplier;
 if(!quietRoutine&&phase!=='town-night'&&!schoolWorld?.activity)player.position.y=moving&&!calm?Math.sin(player.userData.motion?.stride||0)**2*(movementActions.multiplier>1?.103:.056):0;
 updateCharacter(player,t,moving||!!schoolMove);
 if(quietRoutine&&active)tickQuietRoutine(dt);if(active)renderMovementTricks(dt);updateAccessoryPose(player,t,moving||!!schoolMove);
 if(active&&townView==='town')townWorld.tick(t,calm);if(typeof updateTownRadar==='function')updateTownRadar(t);if(townView==='house')toyPlayWorld?.tick(dt,player,{paused:!active,reduced:calm});townWorld.starter?.tick(player,townView==='house');
 if(beacon.visible){
  beacon.position.y=.1+(townView==='town'?townWorld.heightAt(beacon.position.x,beacon.position.z):0);
  beacon.userData.tick(dt,t,calm);
 }
 if(typeof schoolTickWorld==='function')schoolTickWorld(dt,t,active,moving);
 if(townView==='town'){
  if(townCommunityPlay)tickTownCommunity(dt,calm,!active);
  const floor=townWorld.heightAt(player.position.x,player.position.z);
  player.position.y+=floor;
 }
 if(townView==='house'&&schoolWorld?.activity==='camp-window'){
  if(active&&!calm)townWorld.tick(t,false);
  if(active)townWorld.drawWindowView(renderer,schoolWorld.activityTime,calm);
 }
 if(active&&townView==='town')tickSchoolWheel(dt,calm);
 setDoorPreview(dt);
 aimTownCamera(townView,phase==='town-travel',calm?1:1-Math.exp(-dt*(phase==='town-travel'?7:5)));drawNeedThought();
 if(typeof guardSocialScene==='function')guardSocialScene();if(!npcTalk)storyFestival?.clearView(camera,player,taskFocus);updateWorldLighting(townView==='house'?(phase==='town-night'?'night':'house'):townView==='town'?'town':lesson,player);renderer.render(scene,camera);
}
function updateHouseWayfinding(){
 const held=data.starterFurniture?.held;
 $('furnitureTools').hidden=!held||phase!=='town-free';
 if(insideHomeRoom()){$('townPlace').textContent=homeRooms[townWorld.homeArea].name;$('townDistrict').textContent=selected+'’s house';const storage=townWorld.homeArea==='storage';
  $('targetLabel').hidden=!held&&!storage;
  if(held)$('targetLabel').textContent=storage?'Tap the floor to put your furniture back':'Carry your furniture through the return door';
  else if(storage)$('targetLabel').textContent='Tap the table or a chair to pick it up';
  return;}
 if(held){$('targetLabel').hidden=false;$('targetLabel').textContent='Tap a clear spot on the floor to place your furniture';return;}
 if(data.carriedToy){$('targetLabel').hidden=false;$('targetLabel').textContent='Carry '+HOME_ITEM.get(data.carriedToy).name+' · tap a mint circle or a clear spot on the playmat';return;}
 const nearDoor=townNear?.id==='exit';
 const location=(nearDoor?null:townNear?.name)??`${selected}’s house`;
 if(townLandmark!==location){
  townLandmark=location;
  $('townPlace').textContent=location;
  $('townDistrict').textContent=townNear&&!nearDoor?`${selected}’s house`:TOWN_NAME;
 }
 $('targetLabel').hidden=!houseDoorGuide&&!nearDoor;
 if(nearDoor)$('targetLabel').textContent='Main door · Leave for town';
 else if(houseDoorGuide)$('targetLabel').textContent=houseTownTarget
  ? 'Main door to town · '+houseTownTarget.name : 'Follow the gold marker to the main door';
}
function updateTownWayfinding(seconds){
 const {x,z}=player.position;
 const nearby=townNear??townPlaces.find(place=>Math.abs(x-place.x)<place.width*.65&&Math.abs(z-place.doorZ)<8);
 const district=nearby?.district??(z<=-150?'Storybook Village':z<=-93?'Adventure Heights':z<=-35?'Enchanted Gardens':z<18?'Discovery Quarter':'Friendship Harbour');
 const name=nearby?.name??district;
 if(townLandmark!==name){
  townLandmark=name;
  $('townPlace').textContent=name;
  $('townDistrict').textContent=nearby?district:TOWN_NAME;
 }
 if(townNear?.civic){
  $('targetLabel').hidden=false;
  $('targetLabel').textContent=townCommunityMove?'Walking to the '+townNear.name.toLowerCase():townNear.useLabel;
  return;
 }
 const activeMessage=seconds<townFacilityUntil?townFacilityMessage:'';
 if(!schoolMission&&schoolWheel?.stage==='ready'){
  $('targetLabel').hidden=false;$('targetLabel').textContent=schoolWheel.near(player)?'Tap the Story Wheel or use the hand':'Walk to Ms Rachel at the Story Wheel';return;
 }
 const guide=townFocus&&townNear?.id!==townFocus.id;
 $('targetLabel').hidden=!guide&&!activeMessage;
 if(activeMessage)$('targetLabel').textContent=activeMessage;
 else if(guide){
  camera.getWorldDirection(townFacing);
  const dx=townFocus.x-x,dz=townFocus.doorZ-z;
  const angle=Math.atan2(-townFacing.z*dx+townFacing.x*dz,townFacing.x*dx+townFacing.z*dz);
  const direction=['↑','↗','→','↘','↓','↙','←','↖'][(Math.round(angle/(Math.PI/4))+8)%8];
  $('targetLabel').textContent=direction+'  '+townFocus.name+' · '+Math.round(Math.hypot(dx,dz))+' m';
 }
}
function useTownCommunity(root){
 if(townView!=='town'||phase!=='town-free'||townCommunityMove||townCommunityPlay||npcTalk||!$('modalShade').hidden)return;
 const path=communityPath(townWorld,player,root);
 if(!path){toast('Walk closer to the '+root.name.toLowerCase()+'.');return;}
 stopInput();stopSpeech();schoolRiding=false;schoolMove=null;
 townCommunityMove={root,waypoints:path.slice(1)};
}
function stepToCommunity(dt){
 const move=townCommunityMove;
 const [x,z]=move.waypoints[0];
 const dx=x-player.position.x,dz=z-player.position.z;
 const distance=Math.hypot(dx,dz);
 const amount=distance?Math.min(1,dt*6/distance):1;
 const nextX=player.position.x+dx*amount,nextZ=player.position.z+dz*amount;
 if(!townWorld.canWalk(nextX,nextZ,'town')){townCommunityMove=null;return false;}
 player.position.x=nextX;player.position.z=nextZ;
 if(distance>.04)player.rotation.y=Math.atan2(dx,dz);
 if(amount===1){
  move.waypoints.shift();
  if(!move.waypoints.length){
   townCommunityMove=null;
   schoolWorld.poseRig(player);
   townCommunityPlay=new CommunityPlay(move.root,player);
  }
 }
 return distance>.04;
}
function tickTownCommunity(dt,reduced,paused){
 const play=townCommunityPlay;
 const ground=townWorld.heightAt(player.position.x,player.position.z);
 const seatGround=townWorld.heightAt(play.seat.x,play.seat.z);
 const result=play.tick(dt,player,{ground,seatGround,reduced,paused});
 if(result.line){
  setStreetSpeech(play.root.name,result.line);
  speak(result.line,undefined,{dedicatedCaption:true});
 }
 if(!paused&&result.done&&(play.standingAt!==undefined||!speechActive))clearTownCommunity();
}
function handleCommunityMovementInput(){
 if(Math.hypot(joy.x,joy.y)>.1||['a','d','s','arrowup','arrowdown','arrowleft','arrowright'].some(key=>keys.has(key)))cancelTownCommunity();
}
function cancelTownCommunity(){
 if(townCommunityPlay?.kind==='bench')townCommunityPlay.stand();
 else clearTownCommunity();
}
function clearTownCommunity(){
 townCommunityMove=null;
 const play=townCommunityPlay;
 if(!play)return;
 townCommunityPlay=null;
 play.stop(player);
 if($('streetSpeaker').textContent===play.root.name){
  $('streetSpeech').hidden=true;
  stopSpeech();
 }
}
function walkInTown(dt,walk=(x,z)=>townWorld.canWalk(x,z,townView)){
 const x=joy.x+(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0);
 const z=joy.y+(keys.has('s')||keys.has('arrowdown')?1:0)-(keys.has('arrowup')?1:0);
 const length=Math.hypot(x,z);
 if(length<.1){townWalkEngaged=false;return false;}
 const forward=new THREE.Vector3();
 if(!townWalkEngaged||(townView==='house'&&doorReveal===0)){
  camera.getWorldDirection(forward);forward.y=0;forward.normalize();
  townWalkForward.copy(forward);townWalkEngaged=true;
 }else forward.copy(townWalkForward);
 const right=new THREE.Vector3().crossVectors(forward,new THREE.Vector3(0,1,0));
 const motion=right.multiplyScalar(x).addScaledVector(forward,-z).multiplyScalar(dt*(schoolRiding?17:(townView==='town'?7:4.6)*movementActions.multiplier)/Math.max(length,1));
 const p=player.position,oldX=p.x,oldZ=p.z;
 if(walk(p.x+motion.x,p.z))p.x+=motion.x;
 if(walk(p.x,p.z+motion.z))p.z+=motion.z;
 if(p.x===oldX&&p.z===oldZ)return false;
 const angle=Math.atan2(motion.x,motion.z),difference=angle-player.rotation.y;
 player.rotation.y+=Math.atan2(Math.sin(difference),Math.cos(difference))*(1-Math.exp(-dt*16));
 return true;
}
function interactTown(){
 if(schoolWorld?.diningRest&&$('modalShade').hidden){schoolWorld.stopDiningRest(player);schoolLifeUI();return;}
 if(townView==='town'&&$('modalShade').hidden){
  if(townCommunityMove||townCommunityPlay){cancelTownCommunity();return;}
  if(townNear?.civic){useTownCommunity(townNear.civic);return;}
 }
 if(townView==='park'){playFamilyPark(familyPark.nearest(player.position));return;}if(townView==='house'&&townNear&&['toilet','bath','nap'].includes(townNear.id)){startQuietRoutine(townNear.id);return;}if(townView==='house'&&townNear?.id.startsWith('door-')){openHomeDoor(townNear.id.slice(5));return;}if(typeof schoolInteractTown==='function'&&schoolInteractTown())return;
 if(!townNear||!$('modalShade').hidden)return;
 if(townNear.id==='starter-return'){returnHeldFurniture();return;}
 if(townNear.id==='starter-place'){placeFurnitureInFront();return;}
 if(townNear.id.startsWith('starter-')){takeStarterFurniture(townNear.id.slice(8));return;}
 if(townNear.id==='playmat'){if(data.carriedToy){commitMatPlacement({id:data.carriedToy,x:player.position.x,z:player.position.z});}else toast('Bring a toy from the cupboard, or tap a toy on the mat.');return;}
 if(townNear.id==='playmat-toy'){playHouseToy(townNear.toy);return;}
 if(townNear.id==='emporium'){openShop();return;}
 if(townNear.id==='video-gallery'&&townView==='town'){openVideoGallery();return;}
 if(townNear.action&&townView==='town'){townWorld.useFacility(townNear.id,clock.elapsedTime);townFacilityMessage=townNear.name+' · '+townNear.action+'!';townFacilityUntil=clock.elapsedTime+5;toast(townNear.action+'!');return;}
 if(townNear.id==='exit'){exploreStreet();return;}
 if(townNear.id==='wardrobe'){openShop('wardrobe');return;}
 if(townNear.id==='bookshelf'){vocabularyBank('house-shelf');return;}
 if(townNear.id==='cabinet'){openShowcase();return;}
 if(townNear.id==='toy-cupboard'){openHouseCollection('toys');return;}
 if(townNear.id==='store-room'){openHouseCollection();return;}
 if(townNear.id===HOME.id){showTownView('house',ROOM.start);return;}
 if(!LESSONS[townNear.id])return;
 travelToStory(townNear);
}
function markTownDestination(destination){
 if(!canChooseStoryDestination(destination))return;
 townFocus=destination;townFacilityMessage='';townFacilityUntil=0;
 beacon.position.set(destination.x,0,destination.doorZ);beacon.visible=true;const route=townWorld.findRoute([player.position.x,player.position.z],destination);townWorld.showRoute(route||[]);
}
function markMainDoor(destination=null){
 if(phase!=='town-free'||townView!=='house')return;
 houseTownTarget=destination;houseDoorGuide=true;
 beacon.position.set(ROOM.door[0],0,ROOM.door[1]);beacon.visible=true;
}
function exploreStreet(){if(typeof schoolDepart==='function'){schoolDepart();return;}
 if(phase!=='town-free'||townView!=='house')return;
 const destination=houseTownTarget;
 showTownView('town',[TOWN_SPINE,HOME.doorZ+.7]);
 if(destination)markTownDestination(destination);
}
function travelToStory(place){if(!place)return;if(typeof schoolTravelAllowed==='function'&&!schoolTravelAllowed(place))return;
 if(phase!=='town-free'||!(LESSONS[place.id]||place.action||place.id===HOME.id))return;
 tickTownBudget();
 if(phase!=='town-free')return;
 clearTownCommunity();closeModal();stopInput();beacon.visible=false;
 townFocus=null;townNear=null;
 if(townView==='town'&&LESSONS[place.id]){
  $('activityFade').hidden=true;
  arriveAtTownStory(place);
  return;
 }
 townTrip={place,elapsed:0,arrived:false};
 $('activityFade').hidden=false;$('activityFade').style.opacity='0';
 phase='town-travel';
 $('townToolbar').hidden=true;$('playControls').hidden=true;$('targetLabel').hidden=true;
 $('townTravelFrom').textContent='Going to';
 $('townTravelTo').textContent=place.name;
 $('townTravel').querySelector('progress').value=0;
 $('townTravel').hidden=false;
}
function arriveAtTownStory(place){
 if(place.id==='emporium'){townTrip=null;$('townTravel').hidden=true;showTownView('town',[place.x,place.doorZ+.7]);openShop();return;}
 if(place.id==='video-gallery'){townTrip=null;$('townTravel').hidden=true;showTownView('town',[place.x,place.doorZ+.7]);openVideoGallery();return;}
 if(place.action||place.id===HOME.id){townTrip=null;$('townTravel').hidden=true;if(place.id===HOME.id)showTownView('house',ROOM.start);else{showTownView('town',[place.x,place.doorZ+.7]);toast(place.action+' · Walk closer and use the hand.');}return;}
 townTrip=null;townWorld.clearGroup(townWorld.route);
 $('townTravel').hidden=true;$('townPlace').textContent=place.name;
 townFocus=place;
 phase='home';lesson=place.id;
 refreshGuide();rosita.visible=false;
 startRandomStory();
}
function cancelTownStoryPreview(){
 phase='town-free';
 townFocus=null;townNear=null;
 townLandmark='';
 $('townPlace').textContent=TOWN_NAME;
 $('townToolbar').hidden=false;$('playControls').hidden=false;
}
function startTownStory(){if(typeof livePractice!=='undefined')livePractice.reset();if(typeof schoolFinalAccepted!=='undefined')schoolFinalAccepted=false;
 if(!townSession){storyClock.start();return true;}
 tickTownBudget();
 if(!townView||phase!=='home')return false;if(typeof schoolStartStory==='function'&&!schoolStartStory())return false;
 if(townView==='house')tidyHouseItems();storyClock.start();townStoryActive=true;townView='';townWorld.hide();clearTownHUD();
 camera.zoom=1;camera.updateProjectionMatrix();
 player.position.set(0,0,5.4);player.rotation.set(0,Math.PI,0);
 Object.assign(cameraOrbit,{yaw:0,pitch:0,zoom:1,manual:false});wideView=false;
 scene.fog.near=27;scene.fog.far=54;scene.fog.color.set(0xe7eddd);
 if(lesson==='ball')setLessonWorld(); // Other adventure starters restore their own scenery.
 $('townDistrict').textContent='STORY TIME';
 $('townHud').hidden=false;
 if(guideSpot)guideSpot.visible=!['cat','comparison','phonics',RABBIT_STORY.id].includes(lesson);
 if(helperCast)helperCast.visible=true;
 return true;
}
function returnFromStory(){if(typeof schoolAfterReward==='function'){schoolAfterReward();return;}
 if(townView)return;
 const destination=townPlaces.find(p=>p.id===lesson);
 townStoryActive=false;
 if(townBudget.used>=PLAY_LIMIT){putTownToBed();return;}
 if(destination)showTownView('town',[destination.x,destination.doorZ+.85]);
 else showTownView('house',ROOM.start);
}
function putTownToBed(){if(typeof schoolNight==='function'){schoolNight();return;}
 $('activityFade').hidden=true;
 if(phase==='town-night')return;
 saveTownBudget();
 townStoryActive=false;
 const start=ROOM.sleepStart;
 showTownView('house',start,{night:true});
 bedtimeStart=[start,ROOM.bed];townSleepElapsed=0;
 $('townSleepTitle').textContent=`Goodnight, ${selected}!`;
 $('townClock').textContent='Rest time';
 music.stop();
}
function mapCard(place){
 const text=place.name;
 const sub=place.action||LESSONS[place.id]?.title||place.district;
 return `<button class="town-activity-card" data-town-place="${escapeHTML(place.id)}" ${place.action?'disabled':''} data-color style="--landmark:${place.swatch}"><span class="town-icon" aria-hidden="true">${place.icon}</span><span><strong>${escapeHTML(text)}</strong><small>${escapeHTML(sub)}</small></span></button>`;
}
function openStoryPlan(){
 const [first,second]=normalizeStoryPlan(data.storyPlan,LESSONS);
 const activities=Object.values(LESSONS);
 const options=selected=>'<option value="">Surprise me</option>'+activities.map(activity=>
  `<option value="${escapeHTML(activity.id)}" ${activity.id===selected?'selected':''}>${escapeHTML(CHAPTER_INTROS[activity.id]?.title||activity.title)}</option>`).join('');
 showModal('story-plan',`${closeHTML}<h2 id="modalTitle">Plan two activities</h2>
  <p>The Story Wheel still spins and lands on your first pick. Your second pick is ready if your child chooses one more adventure.</p>
  <form id="storyPlanForm" class="story-plan-form">
   <label>First activity<select id="storyPlanFirst">${options(first)}</select></label>
   <label>Second activity<select id="storyPlanSecond">${options(second)}</select></label>
   <p>Changes apply to the next unfinished activity. The Story Wheel and yellow trail follow the plan. Choose Surprise me for a random activity.</p>
   <button class="primary" type="submit">Save activity plan</button>
  </form>`);
 wireClose();
 const selects=[$('storyPlanFirst'),$('storyPlanSecond')];
 const disableDuplicates=()=>selects.forEach((select,index)=>{
  for(const option of select.options)option.disabled=!!option.value&&option.value===selects[1-index].value;
 });
 selects.forEach(select=>{select.onchange=disableDuplicates;});
 disableDuplicates();
 $('storyPlanForm').onsubmit=event=>{
  event.preventDefault();
  const next=normalizeStoryPlan(selects.map(select=>select.value),LESSONS);
  const changed=next[0]!==first||next[1]!==second;
  data.storyPlan=next;
  save();closeModal();
  if(changed&&townSession&&townView==='town'&&phase==='town-free'&&dailyLife.state.stage==='journey')applySchoolJourney();
  toast('Activity plan saved.');
 };
}
function openParentsCorner(){
 const shortcuts=['schoolHomePlay','schoolRoutine','arrangeBought','familyTalk0','familyTalk1','homeWashDirect','schoolChat','schoolRide']
   .map(id=>$(id)).filter(button=>button&&!button.hidden&&!button.disabled);
 const commands=[
  {label:'Plan two activities',run:openStoryPlan},
  {label:'Parent settings',run:parentPanel},
  {label:'Parent journal',run:journal},
  ...(townView==='house'?[{label:'Import a Mac story',run:openTownActivities}]:[]),
  ...shortcuts.map(button=>({label:button.textContent,run:()=>button.click()})),
 ];
 showModal('parents-corner',`${closeHTML}<h2 id="modalTitle">Parents' Corner</h2><div class="choice-row">${commands.map(({label},i)=>`<button type="button" data-parent-shortcut="${i}">${escapeHTML(label)}</button>`).join('')}</div>`);
 wireClose();
 $('modal').querySelectorAll('[data-parent-shortcut]').forEach(button=>button.onclick=()=>{
  closeModal();
  commands[Number(button.dataset.parentShortcut)].run();
 });
}
function openTownActivities(){
 if(phase!=='town-free'||townView!=='house')return;
 refreshTownPlaces();
 showModal('town-activities',`${closeHTML}<h2 id="modalTitle">Import a Mac story</h2><label>Choose a story JSON file <input id="townFamilyImport" type="file" accept=".json,application/json"></label>`);
 wireClose();
 $('modal').querySelectorAll('[data-town-place]').forEach(button=>button.onclick=()=>travelToStory(townPlaces.find(p=>p.id===button.dataset.townPlace)));
 $('townFamilyImport').onchange=async event=>{
  try{
   const file=event.target.files[0];if(!file)return;if(file.size>50000)throw Error();
   const story=readFamilyStory(JSON.parse(await file.text()));
   const imports=JSON.parse(localStorage.getItem('littleStreet.familyImports.v1')||'{}');imports[story.id]=story;
   localStorage.setItem('littleStreet.familyImports.v1',JSON.stringify(imports));registerFamilyStories([story]);
   openTownActivities();toast('A story cottage has opened.');
  }catch{toast('Choose a valid story JSON file from Generated.');}
 };
}
function openTownMap(filter='',selectedId=''){
 if(typeof filter!=='string')filter='';
 if(phase!=='town-free')return;
 refreshTownPlaces();const b=townBounds(townPlaces),here=townView==='house'?HOME:player.position;
 const selectedPlace=townPlaces.find(p=>p.id===(selectedId||townFocus?.id))||null;
 const normalize=text=>text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const filtered=townPlaces.filter(p=>normalize(p.name+' '+p.district).includes(normalize(filter)));
 const canRoute=canChooseStoryDestination(selectedPlace,{notify:false});
 const trailPlace=townView==='town'&&(schoolMission||(canRoute?selectedPlace:null));
 const route=trailPlace?townWorld.findRoute([player.position.x,player.position.z],trailPlace):[];
 showModal('town-map',`${closeHTML}<div class="atlas-heading"><div><span class="atlas-eyebrow">EXPLORE YOUR WORLD</span><h2 id="modalTitle">The Wonder Isles</h2><p>Five colourful districts. One big adventure.</p></div><span class="atlas-count">${townPlaces.length} places<br><small>to discover</small></span></div><div class="atlas-layout"><div class="atlas-chart">${atlasSVG(townPlaces,b,here,selectedPlace?.id,route||[])}<div class="atlas-key"><span>● You are here</span><span>••• Your trail</span><span>↑ North</span></div></div><aside class="atlas-side"><label class="atlas-search">Find a place<input id="atlasSearch" type="search" placeholder="Try garden, theatre or café" value="${escapeHTML(filter)}"></label>${selectedPlace?`<section class="atlas-selection" style="--district:${selectedPlace.swatch}"><span class="atlas-selected-icon">${selectedPlace.icon}</span><small>${escapeHTML(selectedPlace.district)}</small><h3>${escapeHTML(selectedPlace.name)}</h3><p>${selectedPlace.action?'A playful place to explore':selectedPlace.id===HOME.id?'Your house, wardrobe and toy collection':'A story adventure with your chosen friend'}</p><div><button id="atlasWalk" class="secondary" ${canRoute?'':'disabled'}>Mark a walking trail</button><button id="atlasRide" class="primary" ${canRoute?'':'disabled'}>Take the shuttle →</button></div></section>`:'<div class="atlas-hint">Tap a colourful pin to explore a place. Walk there, or take a short shuttle ride.</div>'}<div class="atlas-destinations">${filtered.map(p=>`<button data-atlas-list="${escapeHTML(p.id)}" class="atlas-destination ${selectedPlace?.id===p.id?'selected':''}"><span style="background:${p.swatch}">${p.icon}</span><span><strong>${escapeHTML(p.name)}</strong><small>${escapeHTML(p.district)}</small></span><b>›</b></button>`).join('')}</div></aside></div>`,true);
 wireClose();const choose=id=>openTownMap(filter,id);
 $('modal').querySelectorAll('[data-atlas-pin]').forEach(pin=>{pin.onclick=()=>choose(pin.dataset.atlasPin);pin.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(pin.dataset.atlasPin);}};});
 $('modal').querySelectorAll('[data-atlas-list]').forEach(button=>button.onclick=()=>choose(button.dataset.atlasList));
 $('atlasSearch').oninput=e=>{const value=e.target.value;openTownMap(value,selectedPlace?.id);requestAnimationFrame(()=>{const input=$('atlasSearch');input.focus();input.setSelectionRange(value.length,value.length);});};
 if(selectedPlace){$('atlasWalk').onclick=()=>{closeModal();if(townView==='house'){if(selectedPlace.id!==HOME.id)markMainDoor(selectedPlace);}else markTownDestination(selectedPlace);};$('atlasRide').onclick=()=>{if(selectedPlace.id===HOME.id&&townView==='house'){closeModal();return;}travelToStory(selectedPlace);};}
}

$('resetPlayTime').onclick=resetTownTime;
$('townDoor').onclick=exploreStreet;
$('showcaseDone').onclick=closeShowcase;
$('houseView').onclick=()=>{
 if(townView!=='house'||phase!=='town-free')return;
 houseOverview=!houseOverview;

 Object.assign(cameraOrbit,{yaw:0,pitch:0,zoom:1,manual:false});
 $('houseView').textContent=houseOverview?'Follow view':'House view';
};
$('parentsCorner').onclick=openParentsCorner;
$('townMap').onclick=openTownMap;
$('townHome').onclick=()=>{if(phase==='town-free'&&townView==='town')showTownView('house',ROOM.start);};
window.addEventListener('pagehide',()=>{if(townSession)saveTownBudget();});
document.addEventListener('visibilitychange',()=>{
 if(!townSession)return;
 if(document.hidden)saveTownBudget();
 townLastClock=0;
});
window.addEventListener('storage',event=>{
 if(event.key!==TOWN_BUDGET_KEY)return;
 const stored=readTownBudget();
 if(stored.day===townBudget.day)townBudget.used=Math.max(stored.used,townBudget.used);
});

// Shared practical closing missions stay in the current 3D scene and use the same parent dock.
function startAdventureWorkshop(){return false;/* original optional extension retained below */if(!WORKSHOPS[lesson]||workshopDone===sessionToken)return false;if(!workshop)workshop=new AdventureWorkshop(scene,{orb,cube,cyl,rod,labelBoard});if(workshopToken===sessionToken&&workshop.active)return true;workshopToken=sessionToken;workshop.start(lesson);closeModal();bodyTools();stopSpeech();stopInput();clearLearningTray();$('listening').hidden=true;document.body.classList.remove('speaking-turn');if(workshop.index===3){workshopTalk();return true;}routeWorkshop();return true;}
function routeWorkshop(){phase='explore';lastNear=null;clearLearningTray();$('listening').hidden=true;document.body.classList.remove('speaking-turn');$('playControls').hidden=false;$('targetLabel').hidden=false;beacon.position.copy(workshop.target());beacon.visible=true;const c=workshop.config;dialogue(c.title,workshop.index===0?`Pip needs help. Walk to the ${c.tool} and pick it up.`:workshop.index===1?`Carry it to the gold marker. ${c.action} three times.`:'Walk to Pip and tell what happened.');}
function interactWorkshop(){if(phase!=='explore'||!$('modalShade').hidden)return;const result=workshop.interact(player.position);if(result==='carry'){workshopSpeak(workshop.config.question,'Ask Pip a question before you help.');}else if(result==='animate'){dialogue(workshop.config.action,`${workshop.taps} / 3 · Watch what happens!`);}else if(result==='talk')workshopTalk();}
function workshopSpeak(sentence,prompt){phase='workshop-say';workshopSpeaking=sentence;stopInput();beacon.visible=false;$('playControls').hidden=true;$('targetLabel').hidden=true;dialogue(prompt,'Try first. Hear a model if useful. A grown-up accepts your answer, with no time limit.');$('listening').hidden=false;updateSpeakingControls();}
function workshopAnswer(){workshopSpeak(workshop.config.answer,'Tell Pip what changed.');}
function workshopTalk(){workshop.index=3;workshopSpeak(workshop.config.talk,'Free talk: tell your adventure in 2–3 simple sentences. You can use your own words.');}
function acceptWorkshop(){if(phase!=='workshop-say'||workshopToken!==sessionToken)return;stopSpeech();$('listening').hidden=true;document.body.classList.remove('speaking-turn');if(workshop.index===3){workshopDone=sessionToken;workshop.stop();phase='rating';ratePanel();return;}routeWorkshop();}

let ballPass=null;
function startBallPass(){
 clearBallPass();
 const guest=puppet(CHARACTERS.find(c=>![selected,guideName].includes(c.name)),false);
 const guidePosition=rosita.position.clone(),guideRotation=rosita.rotation.clone();
 storyFestival.root.add(guest);guest.position.set(2.15,0,1);guest.rotation.y=-Math.PI/2;
 rosita.visible=true;rosita.position.set(-2.15,0,1);rosita.rotation.y=Math.PI/2;
 player.position.set(0,0,3.9);player.rotation.y=Math.PI;
 ball.visible=true;ballPass={guest,guidePosition,guideRotation};
 poseBallPass(0);
}
function poseBallPass(time){
 const t=Math.min(4.8,time),calm=reducedTownMotion.matches;
 const pass=t<1.6?0:t<3.2?1:2;
 const u=(t-pass*1.6)/1.6;
 const arc=(h)=>calm?h*.35:Math.sin(u*Math.PI)*h;
 if(pass<2){
   const from=pass===0?-1.35:1.35;
   ball.position.set(THREE.MathUtils.lerp(from,-from,u),1.18+arc(1.22),1.04);
 }else{
   ball.position.set(THREE.MathUtils.lerp(-1.35,5.7,u),.34+arc(.57)*(1-u),1.04-u*3);
 }
 ball.rotation.x=t*7;
 for(const [i,actor] of [rosita,ballPass.guest].entries()){
   const reach=pass===2?1-u:i===pass?Math.max(0,1-u*2):Math.max(0,(u-.38)/.62);
   actor.userData.arms.forEach((arm,j)=>{arm.rotation.x=-.40-reach*1.38;arm.rotation.z=(j===0?-1:1)*.26;});
   actor.position.y=calm?0:Math.sin(reach*Math.PI)*.15;
 }
}
function clearBallPass(){
 if(!ballPass)return;
 ballPass.guest.removeFromParent();
 rosita.position.copy(ballPass.guidePosition);rosita.rotation.copy(ballPass.guideRotation);
 ball.visible=false;ballPass=null;
}
function aimBallSearch(focus){
 const p=player.position,b=storyFestival.venue.bounds;
 if(ballPass)lookGoal.set(0,1.45,1.7);
 else{
   lookGoal.set(p.x,1.38,p.z-.32);
   if(focus?.point&&!cameraOrbit.manual){
     lookGoal.x+=THREE.MathUtils.clamp((focus.point.x-p.x)*.25,-1.3,1.3);
     lookGoal.z+=THREE.MathUtils.clamp((focus.point.z-p.z)*.25,-1.3,1.3);
   }
 }
 const d=ballPass?Math.max(8,5.6/camera.aspect):Math.max(6.5,4.1/camera.aspect);
 cameraGoal.copy(lookGoal).add(new THREE.Vector3(ballPass?0:1.6,ballPass?3.35:4.7,d));
 if(!cameraOrbit.manual){
   cameraGoal.x=THREE.MathUtils.clamp(cameraGoal.x,b.min.x+.65,b.max.x-.65);
   cameraGoal.z=THREE.MathUtils.clamp(cameraGoal.z,b.min.z+.65,b.max.z+4);
 }
}
function chapterOpeningCast(kind){
 const lead=kind==='dance'?'Bert':kind==='theatre'?'Abby Cadabby':selected;
 const alternate=kind==='dance'?'Ernie':kind==='theatre'?selected:guideName;
 const cast=[lead,alternate===lead?guideName:alternate];
 if(cast[1]===cast[0])cast[1]=CHARACTERS.find(c=>c.name!==lead).name;
 return cast.map(name=>{
  const spec=CHARACTERS.find(c=>c.name===name);
  return spec?puppet(spec,false):null;
 });
}
function playChapterIntro(key,after){document.body.classList.add('cinematic-intro');$('introCaption').hidden=false;schoolStartFestival(key);if(!chapterIntro)chapterIntro=new ChapterIntro(scene,{orb,cube,cyl,rod,cameos:chapterOpeningCast});stopSpeech();stopInput();clearLearningTray();const priorPhase=phase;introToken=sessionToken;introContinue=after;introSaved={phase:priorPhase,position:player.position.clone(),rotation:player.rotation.clone(),fov:camera.fov,guide:rosita.visible,ball:ball.visible};const fallback={title:familyStory?.title||'A new adventure',lines:[familyStory?.intro||'A new story is waiting for you.','Explore together, help your friends, and tell your story.'],toy:'toy-blocks',kind:'picture'};const visual=key==='cat'?catWorld?.cat.clone(true):key==='wants'?wantWorld?.baby.clone(true):key===RABBIT_STORY.id?rabbitWorld?.rabbit.clone(true):key==='phonics'?phonicsWorld?.entities[0]?.model.clone(true):
 key==='comparison'?paradeWorld?.toys?.rabbit?.clone(true):null;chapterIntro.start(key,fallback,visual);chapterIntro.duration=4.8;if(key!=='ball')camera.fov=60;camera.zoom=1;camera.updateProjectionMatrix();phase='chapter-intro';ball.visible=false;player.position.set(-2.3,0,2.6);player.rotation.y=.5;rosita.visible=false;beacon.visible=false;$('playControls').hidden=true;$('targetLabel').hidden=true;$('listening').hidden=true;document.body.classList.remove('speaking-turn');$('speakerName').textContent='STORYTIME';dialogue(chapterIntro.spec.title,chapterIntro.spec.lines[0]);$('introSceneName').textContent=chapterIntro.spec.title;$('introSceneLine').textContent=chapterIntro.spec.lines[0];$('introSkip').onclick=finishChapterIntro;bodyTools('<button id="skipChapterIntro">Skip intro →</button>');$('skipChapterIntro').onclick=finishChapterIntro;resize();if(key==='ball'){startBallPass();aimBallSearch(null);applyCameraOrbit(cameraGoal,lookGoal,cameraOrbit);}else {storyFestival.overview(0,camera.aspect,cameraGoal,lookGoal,reducedTownMotion.matches);if(chapterIntro.spec!==fallback)speak(chapterIntro.spec.lines[0]);}camera.position.copy(cameraGoal);lookCurrent.copy(lookGoal);camera.lookAt(lookCurrent);}
function tickChapterIntro(dt){if(!chapterIntro?.active||introToken!==sessionToken)return;const before=chapterIntro.line,done=chapterIntro.tick(dt,{paused:!$('modalShade').hidden||document.hidden,reduced:reducedTownMotion.matches});if(before!==chapterIntro.line){$('introSceneLine').textContent=chapterIntro.spec.lines[chapterIntro.line];dialogue(chapterIntro.spec.title,chapterIntro.spec.lines[chapterIntro.line]);/* Keep the brief opening to one spoken invitation; yellow-spot instructions follow in context. */}if(!$('modalShade').hidden||document.hidden)return;updateCharacter(player,chapterIntro.elapsed,!reducedTownMotion.matches);if(typeof ballPass!=='undefined'&&ballPass)poseBallPass(chapterIntro.elapsed);if(done)finishChapterIntro();}
function finishChapterIntro(){if(phase!=='chapter-intro'||introToken!==sessionToken||!introContinue)return;const playedBall=typeof ballPass!=='undefined'&&!!ballPass;if(playedBall)clearBallPass();const next=introContinue;introContinue=null;document.body.classList.remove('cinematic-intro');$('introCaption').hidden=true;chapterIntro.stop();camera.fov=introSaved.fov||55;camera.updateProjectionMatrix();storyFestival?.endOverview();stopSpeech();bodyTools();player.position.copy(introSaved.position);player.rotation.copy(introSaved.rotation);rosita.visible=introSaved.guide;ball.visible=playedBall?false:introSaved.ball;phase=introSaved.phase;if(typeof campus!=='undefined'&&campus?.enabled){campusOriginalStart=next;campusFree(true);if(!campus.guided&&lesson!=='cat')campusBeginVisit(true);if(playedBall){dialogue('Can you find the ball?','Walk to the yellow spot to start looking.');speak('The ball has rolled out of sight. Walk to the yellow spot.');}}else next();}
function tidyHouseItems(){
 tidyHomeToys(data);
 restoreStarterFurniture(data);
 data.houseLayout={};
 matArrangeMode=false;
 syncToyPlay();
 schoolWorld?.family?.resetSeating();
 save();
}
function syncToyPlay(){if(!townWorld)return;normalizeToyPlay(data);if(!toyPlayWorld)toyPlayWorld=new ToyPlayWorld(townWorld.house,{cube,cyl,orb});toyPlayWorld.sync(data);townWorld.syncHomeItems(data);for(const [id,t]of toyPlayWorld.toys){const p=t.anchor.position,[w,d]=itemFootprint(id,t.anchor.rotation.y);townWorld.houseObstacles.push([p.x-w/2,p.x+w/2,p.z-d/2,p.z+d/2]);}}
function starterStations(area){
 const state=data.starterFurniture;
 if(!state||state.held||data.carriedToy||!['hall','storage'].includes(area))return [];
 return Object.entries(STARTER_FURNITURE).flatMap(([id,item])=>{
  const placed=state.placed[id];
  if(area==='hall'?!placed:!!placed)return [];
  return [{id:'starter-'+id,name:item.name,action:'Pick up '+item.name.toLowerCase(),point:placed?[placed.x,placed.z]:item.storage}];
 });
}
function takeStarterFurniture(id){
 if(townView!=='house'||phase!=='town-free'||data.carriedToy||!$('modalShade').hidden||schoolWorld?.activity)return;
 const station=starterStations(townWorld.homeArea).find(item=>item.id==='starter-'+id);
 if(!station||Math.hypot(player.position.x-station.point[0],player.position.z-station.point[1])>3.1){
  toast('Walk closer to pick up the furniture.');return;
 }
 const state=starterFurnitureState(data);
 state.turn=state.placed[id]?.turn||0;
 delete state.placed[id];state.held=id;
 stopInput();save();syncToyPlay();schoolWorld?.family?.syncChairs(player);updateHouseWayfinding();
}
function placeStarterFurniture(x,z,quiet=false){
 const state=starterFurnitureState(data),id=state.held;
 if(!id||townView!=='house'||townWorld.homeArea!=='hall'||phase!=='town-free'||schoolWorld?.activity||!$('modalShade').hidden)return false;
 const box=starterBox(id,x,z,state.turn);
 const own=[player.position.x,player.position.z];
 const [left,right,back,front]=box;
 const parentInSpot=schoolWorld?.family?.parents.some(({pos})=>pos.x>left&&pos.x<right&&pos.z>back&&pos.z<front);
 if(parentInSpot||!canPlaceRoomFurniture(box,townWorld.houseObstacles,own)){
  if(!quiet)toast('Choose a clear spot away from doors and furniture.');
  return false;
 }
 state.placed[id]={x,z,turn:state.turn};state.held=null;
 save();syncToyPlay();refillNeed('happiness',15);updateHouseWayfinding();
 return true;
}
function placeFurnitureInFront(){
 for(const distance of [1.95,2.45,3.05]){
  const x=player.position.x+Math.sin(player.rotation.y)*distance;
  const z=player.position.z+Math.cos(player.rotation.y)*distance;
  if(placeStarterFurniture(x,z,true))return;
 }
 toast('Tap a clear spot on the floor to place your furniture.');
}
function tapReadingCupboard(x,y){
 if(townWorld.homeArea!=='reading'||phase!=='town-free'||!$('modalShade').hidden)return false;
 const cupboard=townWorld.suite.groups.reading.getObjectByName('toy cupboard');
 const rect=renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();
 ray.setFromCamera(new THREE.Vector2((x-rect.left)/rect.width*2-1,1-(y-rect.top)/rect.height*2),camera);
 if(!cupboard||!ray.intersectObject(cupboard,true).length)return false;
 const station=HOUSE_STATIONS.find(s=>s.id==='toy-cupboard');
 if(Math.hypot(player.position.x-station.point[0],player.position.z-station.point[1])>3){
  toast('Walk closer to the toy cupboard.');return true;
 }
 townNear=station;openHouseCollection('toys');return true;
}
function tapStarterFurniture(x,y){
 if(townView!=='house'||phase!=='town-free'||!townWorld.starter||npcTalk||schoolWorld?.activity||!$('modalShade').hidden)return false;
 const area=townWorld.homeArea;
 if(!['hall','storage'].includes(area))return false;
 const state=data.starterFurniture;
 if(!state)return false;
 const rect=renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();
 ray.setFromCamera(new THREE.Vector2((x-rect.left)/rect.width*2-1,1-(y-rect.top)/rect.height*2),camera);
 const door=ray.intersectObjects(townWorld.suite.doors[area],true)[0];
 if(state.held&&area==='hall'){
  const floor=ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0),0),new THREE.Vector3());
  if(!floor||door&&door.distance<ray.ray.origin.distanceTo(floor))return false;
  placeStarterFurniture(floor.x,floor.z);return true;
 }
 if(state.held&&area==='storage'){
  const floor=ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0),0),new THREE.Vector3());
  if(!floor||door&&door.distance<ray.ray.origin.distanceTo(floor))return false;
  returnHeldFurniture();return true;
 }
 if(state.held||data.carriedToy)return false;
 const root=area==='hall'?townWorld.house:townWorld.suite.groups.storage;
 const models=[...townWorld.starter.models.values()].filter(model=>model.parent===root);
 const hit=ray.intersectObjects(models,true)[0];
 if(!hit||door&&door.distance<hit.distance)return false;
 let model=hit.object;
 while(model&&!model.userData.starterFurniture)model=model.parent;
 if(!model)return false;
 takeStarterFurniture(model.userData.starterFurniture);return true;
}
$('waveAction').onclick=()=>activateMovementTrick('w');
$('jumpAction').onclick=()=>activateMovementTrick('j');
$('rotateFurniture').onclick=()=>{
 const state=starterFurnitureState(data);if(state.held){state.turn=(state.turn+1)%4;save();syncToyPlay();}
};
function returnHeldFurniture(){
 const state=starterFurnitureState(data);
 if(townView!=='house'||phase!=='town-free'||!state.held)return;
 state.held=null;state.turn=0;
 save();syncToyPlay();updateHouseWayfinding();
}
$('returnFurniture').onclick=returnHeldFurniture;
function tapHouseToy(x,y){if(townView!=='house'||phase!=='town-free'||!$('modalShade').hidden||!toyPlayWorld)return;const r=renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1),camera);const id=toyPlayWorld.pick(ray);if(id){if(matArrangeMode&&!data.carriedToy){if(pickUpMatItem(data,id)){schoolWorld?.cancel(player);save();syncToyPlay();speak(ITEM_LINES.carry);}}else playHouseToy(id);return true;}if(data.carriedToy){const spot=toyPlayWorld.pickPlacement(ray);if(spot){requestMatPlacement(new THREE.Vector3(spot.x,0,spot.z));return true;}const point=ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0),0),new THREE.Vector3());if(point){requestMatPlacement(point);return true;}}return false;}
function playHouseToy(id){if(townView!=='house'||phase!=='town-free'||!$('modalShade').hidden||!toyPlayWorld?.play(id,player.position)){toast('Walk closer to your toy, or let its animation finish.');return;}schoolWorld?.startToyView(id,toyPlayWorld.toys.get(id).anchor);const lines={'toy-train':'Choo choo! My train is moving.','toy-bus':'My bus is going for a ride.','toy-rocket':'Three, two, one! My rocket can fly!','toy-blocks':'My blocks can jump and stack.','toy-duck':'My duck can waddle and hop.','toy-drum':'Tap, tap! I can play my drum.'};speak(lines[id]||ITEM_LINES.play);toast(lines[id]||ITEM_LINES.play);}

$('townPanorama').onclick=()=>{if(townView!=='town'||phase!=='town-free')return;townPanorama=!townPanorama;$('townPanorama').textContent=townPanorama?'Follow camera':'Panorama';};
$('townRadar').onclick=()=>openTownMap();
function updateTownRadar(t){const el=$('townRadar');if(!el)return;el.hidden=townView!=='town'||phase!=='town-free';if(el.hidden||t-townRadarTick<.18)return;townRadarTick=t;const c=$('townRadarCanvas'),ctx=c.getContext('2d');if(!ctx)return;const range=55,x=player.position.x,z=player.position.z;ctx.fillStyle='#173d50';ctx.fillRect(0,0,180,180);const map=(a,b)=>[90+(a-x)/range*82,90+(b-z)/range*82];ctx.strokeStyle='#7fafa7';ctx.lineWidth=4;for(const row of new Set(townPlaces.map(p=>p.lane))){const y=map(x,row)[1];ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(180,y);ctx.stroke();}for(const col of[-110,10,110]){const q=map(col,z)[0];ctx.beginPath();ctx.moveTo(q,0);ctx.lineTo(q,180);ctx.stroke();}const canal=map(-8,z)[0];ctx.fillStyle='#57a9c4';ctx.fillRect(canal-5,0,10,180);for(const p of townPlaces){const [a,b]=map(p.x,p.z);if(a<5||a>175||b<5||b>175)continue;ctx.fillStyle=p.id===townFocus?.id?'#ffdb79':p.swatch;ctx.beginPath();ctx.arc(a,b,p.id===townFocus?.id?6:4,0,Math.PI*2);ctx.fill();}ctx.fillStyle='#fff8da';ctx.beginPath();ctx.moveTo(90,82);ctx.lineTo(84,96);ctx.lineTo(96,96);ctx.closePath();ctx.fill();}

// Schoolbus visual/interaction bridge. All learning content still runs in the Version 69 chapters.
const PARENT_DEPARTURE='It is story time! Go outside through the main door.';
const SCHOOL_DAY_KEY='littleStreet.schoolLife.v1';
let schoolWheel=null;
const wheelEye=new THREE.Vector3(),wheelTarget=new THREE.Vector3();
let schoolWorld=null,dailyLife=new DailyLife(readSchoolDay()),schoolRiding=false,schoolMission=null,schoolFinalAccepted=false,schoolLastModel='I helped my friend.',schoolMove=null,schoolRoutineResume=null,schoolTickAt=0,schoolSaving=0,schoolLastCaption='';
const schoolRoutes={};
const storyClock=new StoryClock();
function tickStoryLimit(elapsed){
 const timer=$('storyLimit');
 const active=storyClock.running&&!townView;
 timer.hidden=!active;
 if(!active)return false;
 const ended=storyClock.tick(elapsed,document.hidden||!$('modalShade').hidden||speakingPhase());
 const seconds=Math.ceil(storyClock.remaining);
 const clockText=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
 if(timer.textContent!==clockText)timer.textContent=clockText;
 if(!ended)return false;
 if(phase==='easy-show'||phase==='story-applause'&&oralContinuation?.phase==='easy-show'){
  oralContinuation=null;schoolFinalAccepted=true;phase='rating';ratePanel();return true;
 }
 ++sessionToken;
 stopInput();stopSpeech();livePractice.reset();clearSearchStroke();taskCamera.clear();
 campusMove=null;schoolMove=null;schoolRoutineResume=null;
 if(townSession){
  townStoryActive=false;
  dailyLife.state.stage='home';dailyLife.state.activeStory=null;
  dailyLife.state.homeSeconds=0;dailyLife.state.homeInvited=false;dailyLife.state.homeWarned=false;dailyLife.state.homeCharged=false;
  saveSchoolDay();showTownView('house',ROOM.start);
 }else showLanding();
 toast('Time is up. You can try another story.');
 return true;
}
function clearSearchStroke(){
 if(!campusStroke)return;
 campusStroke.line.removeFromParent();campusStroke.line.geometry.dispose();campusStroke.line.material.dispose();
 campusStroke=null;
}

function readSchoolDay(){try{return JSON.parse(localStorage.getItem(SCHOOL_DAY_KEY)||'{}');}catch{return {};}}
function saveSchoolDay(){try{localStorage.setItem(SCHOOL_DAY_KEY,JSON.stringify(dailyLife.state));}catch{}}
function ensureSchoolWorld(world){if(!schoolWorld)schoolWorld=new SchoolWorld(scene,world,{cube,cyl,orb,rod,labelBoard,puppet,onPlaymatTone:({midi,duration,volume})=>{if(music.enabled&&music.ctx)music.note(midi,music.ctx.currentTime+.01,duration,volume,'triangle');}});schoolWorld.family?.setCharacter(CHARACTERS.find(c=>c.name===(selected||'Elmo')));return schoolWorld;}
function schoolEnterHome(){schoolRiding=false;showTownView('house',SCHOOL_HOME_START);if(dailyLife.state.stage==='done')schoolSummary();else if(['night','continue'].includes(dailyLife.state.stage))schoolAfterReward();else{if(dailyLife.state.stage==='story')dailyLife.state.stage='home';schoolLifeUI();}}
function schoolTickBudget(){if(!townSession)return;if(dailyLife.state.day!==lifeDay()&&!townStoryActive){dailyLife=new DailyLife();schoolEnterHome();}const now=performance.now(),dt=schoolTickAt?Math.min(.1,(now-schoolTickAt)/1000):0;schoolTickAt=now;const paused=document.hidden||!$('modalShade').hidden||!!npcTalk||!!quietRoutine||(typeof matArrangeMode!=='undefined'&&townView==='house'&&matArrangeMode)||phase==='town-travel'||['rating','reward','easy-show','family-end'].includes(phase);const moving=!!schoolMove||Math.hypot(joy.x,joy.y)>.1||['a','s','d','arrowup','arrowdown','arrowleft','arrowright'].some(k=>keys.has(k));const homePaused=townView!=='house'||document.hidden||!$('modalShade').hidden||schoolWorld?.activity==='camp-window';dailyLife.tick(dt,{paused,homePaused,moving,riding:schoolRiding&&moving,story:townStoryActive,waitingForWheel:townView==='town'&&!schoolMission});
 if(!homePaused){
    const wait=dailyLife.homeWait();
    if(wait==='warn'){
      toast('30 seconds left before one sticker is used. Leave through the main door when ready.');
      saveSchoolDay();
    }else if(wait==='charge'){
      const amount=Math.min(1,Math.max(0,data.stickers));
      data.stickers-=amount;dailyLife.state.spent+=amount;
      save();saveSchoolDay();updateProgress();
      toast(amount?'One sticker used. You can keep playing at home.':'You can keep playing at home.');
    }
 }
 if(!paused&&dailyLife.state.stage==='journey'&&schoolMission){const warning=dailyLife.delay();if(warning==='warn'){speak(LIFE_LINES.delay);toast('Follow the yellow marker. A one-sticker delay charge starts after the grace period.');}else if(warning==='charge'){const amount=Math.min(1,data.stickers);data.stickers-=amount;dailyLife.state.spent+=amount;save();updateProgress();toast(amount?'One sticker used for the delay. Let us go to the story.':'Let us go to the story.');}}
 if(now-schoolSaving>1000){schoolSaving=now;saveSchoolDay();schoolLifeUI();}
 $('townClock').textContent=dailyLife.state.stage==='home'?dailyLife.state.homeCharged?'Story time':Math.max(0,HOME_SECONDS-Math.floor(dailyLife.state.homeSeconds))+'s before sticker':dailyLife.state.completed.length+' / 2 stories';
}
const needIcons={energy:['🍎','Food'],rest:['☾','Sleep'],comfort:['🚽','Toilet'],hygiene:['✦','Cleanliness'],social:['🤝','Social'],intelligence:['🧠','Intelligence'],happiness:['😊','Happiness']};
for(const meter of document.querySelectorAll('.life-bars progress')){
 const label=document.createElement('span');
 label.className='need-name';
 label.textContent=meter.getAttribute('aria-label');
 meter.parentElement.title=label.textContent;
 meter.before(label);
}
function refillNeed(key,amount){
 dailyLife.refill(key,amount);saveSchoolDay();
}
function drawNeedThought(){
 const bubble=$('needThought'),state=dailyLife.state;
 const needs=Object.entries(needIcons).filter(([key])=>state[key]<50);
 if(!townSession||!player?.visible||!camera||!needs.length||quietRoutine||npcTalk||!$('modalShade').hidden){bubble.hidden=true;return;}
 camera.updateMatrixWorld(true);
 const point=player.position.clone().add(new THREE.Vector3(0,Math.max(3,player.scale.y*3.1),0)).project(camera);
 bubble.hidden=point.z< -1||point.z>1||Math.abs(point.x)>.94||Math.abs(point.y)>.93;
 if(bubble.hidden)return;
 bubble.style.left=(50+point.x*50)+'%';bubble.style.top=(50-point.y*50)+'%';
 const icons=needs.map(([,value])=>value[0]).join(' ');
 if(bubble.textContent!==icons)bubble.textContent=icons;
 bubble.title=needs.map(([,value])=>value[1]).join(', ');
}
function schoolLifeUI(){updateDiningControl();if(typeof updateArrangeUI==='function')updateArrangeUI();const hud=$('lifeHUD');if(!hud)return;hud.hidden=!townSession||['landing','chapter'].includes(phase);for(const key of ['social','intelligence','happiness'])$('life-'+key).value=dailyLife.state[key];$('lifeRest').value=dailyLife.state.rest;$('lifeComfort').value=dailyLife.state.comfort;$('lifeEnergy').value=dailyLife.state.energy;$('lifeHygiene').value=dailyLife.state.hygiene;$('lifeHint').textContent=dailyLife.healthy?(schoolMission&&dailyLife.state.stage==='journey'?'Destination: '+schoolMission.name:'Ready to play together'):'Visit home for food, tooth brushing and face washing.';
 $('schoolHomePlay').hidden=townView!=='house'||insideHomeRoom();$('schoolHomePlay').disabled=!!npcTalk;$('schoolRoutine').disabled=!!npcTalk;$('schoolRoutine').hidden=townView!=='house';$('schoolRide').hidden=townView!=='town'||dailyLife.state.stage!=='journey';$('schoolRide').disabled=!!npcTalk||!!townCommunityMove||!!townCommunityPlay;$('schoolRide').textContent=schoolRiding?'Get off bicycle':'Ride bicycle';$('schoolTogether').hidden=!!townView||phase!=='explore'||!!npcTalk||lesson==='wants'&&wantMode==='choose';$('lifeActions').append($('schoolTogether'));let menu=$('homeFoodChoice');if(!menu){menu=document.createElement('section');menu.id='homeFoodChoice';menu.className='food-picture-popup';menu.setAttribute('aria-label','Choose food from the open fridge');menu.innerHTML='<div class="food-picture-heading"><strong>What would you like?</strong><button id="homeFoodClose" type="button">Close fridge</button></div>'+foodPictureButtons(HOME_FOODS,'data-home-food');$('lifeHUD').after(menu);menu.querySelectorAll('[data-home-food]').forEach(b=>b.onclick=()=>{const food=HOME_FOODS.find(f=>f.word===b.dataset.homeFood);if(!food||!schoolWorld.chooseMeal(food.word))return;menu.hidden=true;resize();speak(food.request);});$('homeFoodClose').onclick=()=>{schoolWorld.cancel(player);schoolLifeUI();};}const hide=townView!=='house'||!schoolWorld?.fridgeSelecting;if(menu.hidden!==hide){menu.hidden=hide;resize();}
 $('schoolChat').hidden=!!npcTalk||!(npcTalk||townView==='town'||!townView&&storyFestival?.root.visible);$('schoolChat').textContent=npcTalk?'Talk':'Talk to a friend';$('schoolChat').disabled=!!townCommunityMove||!!townCommunityPlay||['chapter-intro','story-applause','town-travel','preparing'].includes(phase)||!!schoolMove||!!npcTalk?.mini;$('schoolChat').onclick=()=>npcTalk?neighbourChat():openNeighbourTalk();for(const [i,role]of ['Mama','Papa'].entries()){let b=$('familyTalk'+i);if(!b){b=document.createElement('button');b.id='familyTalk'+i;b.textContent='Talk to '+role;b.onclick=()=>schoolFamilyTalk(i);$('lifeActions').append(b);}b.hidden=townView!=='house'||!!npcTalk;b.disabled=!!schoolWorld?.activity||!!schoolMove;}let washButton=$('homeWashDirect');if(!washButton){washButton=document.createElement('button');washButton.id='homeWashDirect';washButton.textContent='Wash at the tap';washButton.onclick=schoolStartWash;$('lifeActions').append(washButton);}washButton.hidden=townView!=='house'||townWorld?.homeArea!=='wash';washButton.disabled=phase!=='town-free';$('schoolRoutine').textContent='Open fridge';$('schoolHomePlay').onclick=schoolHomeMenu;$('schoolRoutine').onclick=schoolOpenFridge;$('schoolRide').onclick=()=>{if(!schoolWorld?.bike)return;const distance=player.position.distanceTo(schoolWorld.bike.position);if(!schoolRiding&&distance>5){schoolMove={kind:'town',to:schoolWorld.bike.position.clone(),ride:true};toast('Walk together to the bicycle.');return;}schoolRiding=!schoolRiding;schoolLifeUI();};$('schoolTogether').onclick=schoolWalkTogether;
}
function updateDiningControl(){
 let button=$('homeDiningRest');
 if(!button){
  button=document.createElement('button');button.id='homeDiningRest';$('houseView').after(button);
  button.onclick=()=>{
   if(schoolWorld?.diningRest)schoolWorld.stopDiningRest(player);
   else schoolDiningRest();
   schoolLifeUI();
  };
 }
 button.hidden=townView!=='house'||insideHomeRoom()||!townWorld?.dining.root.visible||!!npcTalk||phase!=='town-free';
 button.disabled=!!schoolMove||!!schoolWorld?.activity&&!schoolWorld.diningRest;
 button.textContent=schoolWorld?.diningRest?'Stand up':'Sit at the dining table';
 button.dataset.short=schoolWorld?.diningRest?'Stand up':'Sit';
 button.setAttribute('aria-label',button.textContent);
}
function schoolHomeMenu(){
 if(townView!=='house'||insideHomeRoom()||schoolWorld.activity)return;
 const activities=Object.entries(schoolWorld.home.activities).map(([id,c])=>[id,c.lab]);
 for(const c of schoolWorld.campChoices())activities.push([c.id.slice(7),c.name]);
 showModal('school-home',`${closeHTML}<h2 id="modalTitle">Home activities</h2><div class="choice-row">${activities.map(([id,label])=>`<button data-school-activity="${id}">${escapeHTML(label)}</button>`).join('')}</div>`);
 wireClose();
 $('modal').querySelectorAll('[data-school-activity]').forEach(button=>button.onclick=()=>schoolPlay(button.dataset.schoolActivity));
}
function schoolPlay(id){
 if(townView!=='house'||insideHomeRoom()||phase!=='town-free'||schoolWorld.activity||npcTalk)return;
 if(modalKind==='school-home')closeModal();
 if(!$('modalShade').hidden)return;
 const entry=schoolWorld.home.activities[id];
 const camp=schoolWorld.campChoices().find(c=>c.id==='school-'+id);
 if(camp&&camp.point.distanceTo(player.position)>.33){
  const way=houseRoute([player.position.x,player.position.z],[camp.point.x,camp.point.z],townWorld.houseObstacles);
  if(!way){toast('Walk closer to play.');return;}
  stopInput();
  schoolMove={kind:'home',to:new THREE.Vector3(way[1][0],0,way[1][1]),waypoints:way.slice(2),playCamp:id};
  return;
 }
 schoolMove=null;
 if(id==='camp-window'){townWorld.buildStreet(townPlaces);schoolWorld.attachTown();}
 schoolLastCaption=entry?.txt||'';
 stopInput();
 schoolRiding=false;
 if(schoolWorld.start(id,player)){if(entry)speak(entry.txt);else if(camp)toast(camp.name);}
}
function schoolDiningRest(id){
 if(townView!=='house'||insideHomeRoom()||phase!=='town-free'||npcTalk||schoolMove||
    schoolWorld.activity||!$('modalShade').hidden||!townWorld.dining.root.visible)return;
 const family=schoolWorld.family?.parents||[];
 const start=[player.position.x,player.position.z];
 const candidates=townWorld.dining.seats.filter(seat=>(!id||id===seat.id)&&
   !family.some(parent=>parent.chair?.seat.id===seat.id));
 const routes=candidates.flatMap(seat=>diningApproaches(seat,1.21).flatMap(approach=>{
   if(family.some(parent=>Math.hypot(parent.pos.x-approach[0],parent.pos.z-approach[1])<parent.radius+.62))return [];
   if(!townWorld.canWalk(...approach,'house'))return [];
   const route=houseRoute(start,approach,townWorld.houseObstacles);
   if(!route)return [];
   const length=route.slice(1).reduce((sum,p,i)=>sum+Math.hypot(p[0]-route[i][0],p[1]-route[i][1]),0);
   return [{seat,approach,route,length}];
 })).sort((a,b)=>a.length-b.length);
 const target=routes[0];
 if(!target){toast(id?'Try another dining chair.':'The dining chairs are busy.');return;}
 stopInput();
 if(target.length<.28){schoolWorld.startDiningRest(target.seat,target.approach,player);return;}
 const [,next,...waypoints]=target.route;
 schoolMove={kind:'home',to:new THREE.Vector3(next[0],0,next[1]),waypoints,dining:target};
}
function schoolFamilyTalk(index){if(!schoolWorld?.family||townView!=='house')return;if(schoolWorld.activity||schoolMove){speak(FAMILY_LINES.waiting);return;}const e=schoolWorld.family.parents[index];if(!e)return;if(player.position.distanceTo(e.pos)<5){openNeighbourTalk(index,'family');return;}const path=schoolWorld.family.approach(player.position,index);if(!path){speak(FAMILY_LINES.near);return;}schoolWorld.family.approaching=index;stopInput();schoolMove={kind:'home',to:new THREE.Vector3(path[1][0],0,path[1][1]),waypoints:path.slice(2),talkParent:index};speak(FAMILY_LINES.walking);}
function schoolOpenFridge(){if(!schoolWorld||townView!=='house'||phase!=='town-free'||townWorld.homeArea!=='hall')return;if(schoolMove?.dining)schoolMove=null;if(schoolWorld.activity)schoolWorld.cancel(player);schoolWorld.start('fridge',player);schoolWorld.fridgeSelecting=true;schoolWorld.meal.visible=false;schoolLifeUI();speak(MEAL_LINES.choose);}
function schoolStartWash(){if(!schoolWorld||townView!=='house'||phase!=='town-free')return;if(townWorld.homeArea!=='wash'){toast('Open the turquoise Washroom door to wash.');return;}stopInput();schoolMove=null;schoolWorld.cancel(player);schoolWorld.start('wash',player);speak(LIFE_LINES.wash);}
function schoolRoutineMenu(){if(townView!=='house')return;showModal('school-routine',`${closeHTML}<h2 id="modalTitle">${dailyLife.state.stage==='night'?'Ready for bed?':'Ready for our adventure?'}</h2><p>Choose a real home routine. Your character will go there and do the action.</p><button id="schoolEat" class="primary">Open the fridge and eat</button><button id="schoolWash" class="secondary">Brush teeth and wash face</button><button id="schoolResume" class="secondary">${schoolRoutineResume?'Continue our story':dailyLife.state.stage==='night'?'Ready to sleep':'Go to the main door'}</button>`);wireClose();$('schoolEat').onclick=()=>{closeModal();schoolOpenFridge();};$('schoolWash').onclick=()=>{closeModal();schoolStartWash();};$('schoolResume').onclick=()=>{closeModal();if(!dailyLife.healthy){speak(LIFE_LINES.wash);toast('Food and washing help us get ready.');return;}if(schoolRoutineResume){schoolResumeStory();return;}if(dailyLife.state.stage==='night'){schoolSleep();return;}schoolMove={kind:'home',to:schoolWorld.homeDoor.clone(),depart:true};};}
function schoolDepart(){
 const state=dailyLife.state;
 const freeTown=['night','done'].includes(state.stage);
 if(!freeTown&&!dailyLife.healthy){schoolRoutineMenu();return;}
 if(!freeTown&&state.stage==='story'){
  if(schoolRoutineResume)schoolRoutineMenu();
  else toast('Return to your current story first.');
  return;
 }
 if(state.stage==='home'&&!dailyLife.leaveHome())return;
 if(state.stage==='continue')dailyLife.continue(true);
 if(!freeTown&&state.stage!=='journey')return;
 schoolMove=null;
 if(!freeTown&&!state.completed.length&&!state.journeyDestination&&shouldVisitFamilyPark()){
  state.parkVisited=true;
  saveSchoolDay();
  enterFamilyPark(false);return;
 }
 schoolRiding=false;
 showTownView('town',[HOME.x+TOWN_ARRIVAL_OFFSET,HOME.doorZ+2]);
 if(schoolWheel)schoolWheel.root.visible=false;
 if(!freeTown)applySchoolJourney();
 else if(audioUnlocked)music.start('game');
 saveSchoolDay();
}
function shouldVisitFamilyPark(){
 return !dailyLife.state.parkVisited&&!normalizeStoryPlan(data.storyPlan,LESSONS).some(Boolean)&&parkChoice();
}
function applySchoolJourney(){
 const state=dailyLife.state,plan=normalizeStoryPlan(data.storyPlan,LESSONS);
 const {choices,planned,preset,saved}=resolveStoryJourney(schoolMissionChoices(),plan,state);
 // A valid wheel result already identifies both the mission and the trail.
 if(saved&&schoolMission?.id===saved.id){state.journeyPreset=preset;saveSchoolDay();return;}
 // A change to an unrelated slot need not restart an existing spin.
 const choiceIds=choices.map(venue=>venue.id);
 const wheelKey=JSON.stringify([preset,choiceIds]);
 if(!saved&&!state.completed.length&&schoolWheel?.root.visible&&
    ['ready','spinning'].includes(schoolWheel.stage)&&schoolWheel.planKey===wheelKey)return;
 state.journeyPreset=preset;
 state.journeyDestination=null;
 schoolMission=null;
 townFocus=null;
 townNear=null;
 townWorld.showRoute([]);
 beacon.visible=false;
 if(saved||state.completed.length){
  if(schoolWheel)schoolWheel.root.visible=false;
  schoolChooseMission(saved||planned||randomPick(choices));
 }else if(choices.length){
  schoolSpinWheel(choices,preset);
  if(schoolWheel)schoolWheel.planKey=wheelKey;
 }else if(schoolWheel){
  schoolWheel.root.visible=false;
 }
 saveSchoolDay();
}
function schoolMissionChoices(){
 const allowed=new Set(allowedStories(LESSONS,{},dailyLife.state.completed));
 return townPlaces.filter(place=>allowed.has(place.id));
}
function guideSchoolJourney(venue){
 speak(ADVENTURE_LINES.bike,()=>{if(townView==='town'&&schoolMission?.id===venue.id)speak(ADVENTURE_LINES.route);});
}
function schoolChooseMission(venue,{narrate=true}={}){
 if(!venue)return;
 dailyLife.state.journeyDestination=venue.id;
 schoolMission={...venue,width:12,depth:10,swatch:'#ffc955',icon:'★'};
 markTownDestination(schoolMission);
 saveSchoolDay();schoolLifeUI();
 if(narrate)guideSchoolJourney(venue);
}
function wheelTopic(id){
 const labels={
  ball:'Ball hunt',letters:'Letters',phonics:'Sounds',body:'Body parts',cat:'Cat hunt',
  wants:'Food',comparison:'Sizes', 'mac-c9e229cf29d0c0d0':'Delivery',
  [WEATHER.id]:'Weather', [KITE_KING.id]:'Kite and King', 'mac-e5ffd6e65424dd64':'Transport','mac-4b9930fabacb03a0':'Family','mac-02e90911c657d5ac':'School bag'
 };
 const fallback=LESSONS[id]?.targets?.find(word=>typeof word==='string'&&word.length<=13);
 return labels[id]||fallback||'Story';
}
function schoolSpinWheel(choices,presetId){
 if(!schoolWheel){
  schoolWheel=new StoryWheel(townWorld,{cube,orb,labelBoard});
  const guide=schoolWorld.actorFactory.create({s:2.2,skin:0xf4bf9e,hair:0x503428,
   top:0xf789b1,trim:0xf789b1,pants:0x376d8e,pony:true,bow:0xf5c4db,shoe:0xfff0e5});
  guide.g.position.set(-2.84,0,2.14);
  guide.g.name='Ms Rachel · Story wheel guide';
  guide.g.userData.neighbour=99;
  guide.yaw=.28;
  schoolWheel.root.add(guide.g);
  cube(0x387791,0,.94,.17,.37,.31,.065,guide.body);
  for(const x of [-.135,.135])cube(0x387791,x,1.12,.147,.069,.25,.06,guide.body);
  const band=new THREE.Mesh(new THREE.TorusGeometry(.30,.028,8,26,Math.PI),
   new THREE.MeshStandardMaterial({color:0xf4b4d3,roughness:.74}));
  band.position.set(0,1.55,.13);guide.body.add(band);
  schoolWheel.guide=guide;
 }
 schoolWheel.mount();
 schoolWheel.prepare(choices.map(venue=>({...venue,topic:wheelTopic(venue.id)})),
  CHARACTERS.map(({name})=>({name,src:portraits[name]})),presetId);
 beacon.position.copy(schoolWheel.approach);beacon.visible=true;
 setStreetSpeech('Ms Rachel',WHEEL_LINES.invite);speak(WHEEL_LINES.invite);
}
function tickSchoolWheel(dt,calm){
 if(!schoolWheel?.root.visible||schoolWheel.root.parent!==townWorld.street)return;
 if(!schoolMission)beacon.visible=schoolWheel.stage==='ready'&&!schoolWheel.near(player);
 const guide=schoolWheel.guide;
 guide.yaw=schoolWheel.near(player,11)?
   Math.atan2(player.position.x-(schoolWheel.root.position.x+guide.g.position.x),
    player.position.z-(schoolWheel.root.position.z+guide.g.position.z)):.28;
 guide.pose=schoolWheel.stage!=='complete'?'wave':'give';
 schoolWorld.actorFactory.animate(guide,calm?0:dt,clock.elapsedTime);
 const destination=schoolWheel.tick(dt,calm);
 if(!destination)return;
 setStreetSpeech('Ms Rachel',WHEEL_LINES.result);
 schoolChooseMission(destination,{narrate:false});
 speak(WHEEL_LINES.result,()=>{if(townView==='town'&&schoolMission?.id===destination.id)$('streetSpeech').hidden=true;});
}
function spinTownWheel(){
 if(townView!=='town'||schoolMission||!schoolWheel?.near(player)||!schoolWheel.spin())return false;
 schoolWheel.cameraSide=player.position.x<schoolWheel.root.position.x?1:-1;
 stopInput();schoolRiding=false;beacon.visible=false;
 return true;
}
function tickHomeDeparture(dt){
 const state=dailyLife.state;
 if(townView!=='house'||state.stage!=='home'||state.homeInvited||state.homeSeconds<HOME_SECONDS)return;
 if(insideHomeRoom()){
   if(!houseDoorGuide){
    houseDoorGuide=true;
    toast('Mama and Papa are waiting in the living room.');
   }
   return;
 }
 if(speechActive||schoolWorld.activity||schoolMove||npcTalk||quietRoutine)return;
 const family=schoolWorld.family,parent=family?.approachForDeparture(player,dt,reducedTownMotion.matches);
 if(!parent)return;
 family.departure=null;state.homeInvited=true;saveSchoolDay();
 markMainDoor();
 const invitation=shouldVisitFamilyPark()?PARK_LINES.sunday:PARENT_DEPARTURE;
 setStreetSpeech(parent.identity.name,invitation);
 speak(invitation,()=>{if(townView==='house'&&!npcTalk)$('streetSpeech').hidden=true;});
}
function schoolNearest(){if(!schoolWorld)return null;if(townView==='house'){
 const near=schoolWorld.nearestHome(player.position);
 if(insideHomeRoom())return townWorld.homeArea==='wash'&&near?.id==='school-wash'?near:null;
 return near?.id==='school-wash'?null:near;
 }if(townView==='town'){
  if(!schoolMission&&schoolWheel?.stage==='ready'&&schoolWheel.near(player))return {id:'school-wheel',name:'Story Wheel',action:'Spin the wheel'};
  if(!schoolRiding&&dailyLife.state.stage==='journey'&&schoolWorld.bike?.position.distanceTo(player.position)<3.15){
   return {id:'school-bike',name:'Bicycle rack',action:'Ride bicycle'};
  }
  if(schoolMission&&Math.hypot(player.position.x-schoolMission.x,player.position.z-schoolMission.doorZ)<8)return {...schoolMission,action:'Start our story'};for(let i=0;i<schoolWorld.neighbours.length;i++){const n=schoolWorld.neighbours[i];if(player.position.distanceTo(n.pos)<4)return {id:'school-neighbour-'+i,name:n.identity?.name||'Our neighbour',action:'Talk to our neighbour',index:i};}}return null;}
function schoolInteractTown(){if(!schoolWorld||!townNear)return false;if(townNear.id===schoolMission?.id&&dailyLife.state.stage==='journey'){schoolRiding=false;travelToStory(schoolMission);return true;}if(townNear.id.startsWith('school-neighbour')){openNeighbourTalk(townNear.index,'town');return true;}if(!townNear.id.startsWith('school-'))return false;const id=townNear.id.slice(7);if(id==='wheel'){spinTownWheel();return true;}if(id==='door'){schoolDepart();return true;}if(id==='bike'){$('schoolRide').click();return true;}if(id==='fridge'){schoolOpenFridge();return true;}if(id==='wash'){schoolStartWash();return true;}schoolPlay(id);return true;}
function schoolHelpNeighbour(index,type){const key=dailyLife.state.completed.length+'-'+index;if(townView!=='town'||dailyLife.state.stage!=='journey')return;if((dailyLife.state.journeyHelps||0)>=2||dailyLife.state.neighbours.includes(key)){speak(LIFE_LINES.neighbours);return;}if(!npcTalk)openNeighbourTalk(index,'town');if(!npcTalk||npcTalk.mini)return;type=type||chooseMiniTask(dailyLife.state.lastMini);dailyLife.state.lastMini=type;saveSchoolDay();stopSpeech();const m=npcTalk.mini=new NeighbourMiniWorld(scene,{orb,cube,cyl,rod,labelBoard},npcTalk.e,type),mid=player.position.clone().lerp(npcTalk.e.pos,.5),front=camera.position.clone().sub(mid).setY(0).normalize();m.root.position.copy(mid).addScaledVector(front,1.45);if(npcTalk.zone==='town')m.root.position.y=townWorld.heightAt(m.root.position.x,m.root.position.z);m.root.rotation.y=Math.atan2(front.x,front.z);m.root.scale.setScalar(1);npcTalk.miniStage='';showNeighbourMini();}
function setStreetSpeech(name,text){$('streetSpeech').hidden=false;$('streetSpeaker').textContent=name;$('streetLine').textContent=text;}
function showNeighbourMini(){if(!npcTalk?.mini)return;const talk=npcTalk,m=talk.mini;if(talk.miniStage===m.stage)return;talk.miniStage=m.stage;const action=$('streetAction');$('streetTalk').hidden=true;$('streetTask').hidden=true;action.hidden=true;$('streetHelp').hidden=true;$('streetNo').hidden=true;$('streetBye').hidden=true;$('streetRepeat').hidden=false;$('streetRepeat').onclick=()=>speak(m.task.instruction);if(m.stage==='ready'||m.stage==='start'){
   $('streetRepeat').hidden=true;
   setStreetSpeech(talk.e.identity.name,m.stage==='ready'?'Ready…':'Start!');
 }
 else if(m.stage==='play'){setStreetSpeech(talk.e.identity.name,m.task.instruction);speak(m.task.instruction);}
 else if(m.stage==='celebrate'){setStreetSpeech(talk.e.identity.name,m.task.model);speak(m.task.model);}
 else if(m.stage==='complete'){if(!m.rewarded){m.rewarded=true;schoolNeighbourReward(talk.index);}setStreetSpeech(talk.e.identity.name,MINI_LINES.done);action.hidden=false;action.textContent='Next';action.onclick=neighbourChat;speak(MINI_LINES.done);}resize();}
function miniPointer(kind,event){const m=npcTalk?.mini;if(!m)return false;const rect=renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2((event.clientX-rect.left)/rect.width*2-1,-(event.clientY-rect.top)/rect.height*2+1),camera);m.pointer(kind,{ray,x:event.clientX,y:event.clientY});return true;}
function schoolNeighbourReward(index){const key=dailyLife.state.completed.length+'-'+index;if(!dailyLife.help(key))return;happyFeedback?.burst([player,npcTalk?.e||schoolWorld?.neighbours[index]],{reduced:reducedTownMotion.matches});data.stickers++;save();updateProgress();saveSchoolDay();speak(LIFE_LINES.thanks);toast('+1 sticker · thank you for helping our neighbour!');}

function canChooseStoryDestination(place,{notify=true}={}){
 if(townView!=='town'||dailyLife.state.stage!=='journey'||!place)return true;
 if(schoolMission){
  if(place.id===schoolMission.id)return true;
  if(notify)toast('Follow the yellow marker to '+schoolMission.name+'.');
  return false;
 }
 if(place.id===HOME.id)return true;
 if(schoolWheel?.root.visible&&['ready','spinning'].includes(schoolWheel.stage)){
  if(notify)toast('Spin the Story Wheel with Ms Rachel first.');
  return false;
 }
 return true;
}
function schoolTravelAllowed(place){
 if(!townSession||place.id===HOME.id)return true;
 const state=dailyLife.state;
 if(['night','done'].includes(state.stage)||state.completed.length>=2){
  if(townView==='town')toast('Story time is finished for today. You can still explore town.');
  return false;
 }
 if(townView==='town'&&schoolWheel?.root.visible&&!schoolMission){
  if(schoolWheel.stage==='ready')toast('Spin the Story Wheel with Ms Rachel first.');
  if(['ready','spinning'].includes(schoolWheel.stage))return false;
 }
 if(state.stage==='home'){schoolDepart();return false;}
 if(!dailyLife.healthy){showTownView('house',SCHOOL_HOME_START);schoolRoutineMenu();return false;}
 return canChooseStoryDestination(place);
}
function schoolStartStory(){schoolRiding=false;return dailyLife.startStory(lesson);}
function schoolCompletedStory(){schoolRiding=false;if(townWorld?.bounds)schoolWorld?.parkBicycle();if(dailyLife.completeStory(lesson))saveSchoolDay();}
function schoolAfterReward(){schoolRiding=false;if(typeof schoolWorld!=='undefined')schoolWorld?.parkBicycle();if(dailyLife.state.stage==='continue'){showModal('school-continue',`<h2 id="modalTitle">Do you want to continue your adventure?</h2><p>One more story is waiting at another place in town.</p><button id="schoolContinueYes" class="primary">Yes, one more adventure</button><button id="schoolContinueNo" class="secondary">Go home</button>`);speak(LIFE_LINES.continue);$('schoolContinueYes').onclick=()=>{dailyLife.continue(true);closeModal();schoolDepart();};$('schoolContinueNo').onclick=()=>{dailyLife.continue(false);closeModal();schoolNight();};return;}if(['night','done'].includes(dailyLife.state.stage)){schoolNight();return;}dailyLife.state.stage='home';Object.assign(dailyLife.state,{homeSeconds:0,homeInvited:false,homeWarned:false,homeCharged:false});dailyLife.state.activeStory=null;schoolEnterHome();}
function schoolNight(){if(dailyLife.state.stage==='done'){schoolSummary();return;}schoolRiding=false;townStoryActive=false;dailyLife.state.stage=dailyLife.state.stage==='done'?'done':'night';showTownView('house',SCHOOL_HOME_START);speak(LIFE_LINES.night);schoolRoutineMenu();saveSchoolDay();}
function schoolSleep(){if(!dailyLife.sleep()){schoolRoutineMenu();return;}saveSchoolDay();$('activityFade').hidden=true;bedtimeStart=[ROOM.sleepStart,ROOM.bed];townSleepElapsed=0;showTownView('house',ROOM.sleepStart,{night:true});bedtimeStart=[ROOM.sleepStart,ROOM.bed];speak(LIFE_LINES.sleep);schoolSummary();}
function schoolSummary(){showModal('school-summary',`<div class="eyebrow">A LOVELY DAY OF PLAY</div><h2 id="modalTitle">Good night, ${escapeHTML(selected||'friend')}!</h2><p>${dailyLife.state.completed.length} stories completed · ${dailyLife.state.neighbours.length} neighbours helped.</p><div class="learning-card"><strong>${dailyLife.state.earned} stickers earned today</strong><span>${dailyLife.state.spent} sticker used for delays · ${data.stickers} available in your shop.</span></div><button id="schoolNightShop" class="primary">See my shop rewards</button><button id="schoolNightTown" class="secondary">Explore town</button><button id="schoolNightClose" class="secondary">Ready to sleep</button>`);$('schoolNightShop').onclick=()=>openShop('shop');$('schoolNightTown').onclick=schoolDepart;$('schoolNightClose').onclick=closeModal;}
function stageHomeAnimation(view,blend){
 if(view!=='house')return false;
 const action=schoolWorld?.activity;
 const meal=action==='fridge'&&!schoolWorld.fridgeSelecting&&schoolWorld.mealChoice;
 if(!meal&&!['camp-tent','camp-window','camp-read','dining-rest'].includes(action)){
  if(homeAnimationShot?.playing){
   Object.assign(cameraOrbit,homeAnimationShot.orbit);
   homeAnimationShot.playing=false;
  }
  return false;
 }
 if(!homeAnimationShot?.playing)homeAnimationShot={orbit:{...cameraOrbit},playing:true};
 schoolWorld.camera(cameraGoal,lookGoal,player,camera,false,reducedTownMotion.matches);
 clampHouseCamera(cameraGoal);
 camera.position.lerp(cameraGoal,blend);
 lookCurrent.lerp(lookGoal,blend);
 camera.zoom=THREE.MathUtils.lerp(camera.zoom,meal ? .90 : .93,blend);
 camera.updateProjectionMatrix();
 camera.lookAt(lookCurrent);
 camera.updateMatrixWorld(true);
 schoolWorld.clearView(camera,player);
 return true;
}
function schoolHomeCamera(view,blend){if(!npcTalk&&stageHomeAnimation(view,blend))return true;if(view==='house'&&['camp-bed','camp-horse'].includes(schoolWorld?.activity))return false;if(npcTalk){camera.zoom=1;camera.updateProjectionMatrix();socialCamera(cameraGoal,lookGoal);applyCameraOrbit(cameraGoal,lookGoal,cameraOrbit);if(view==='house'){clampHouseCamera(cameraGoal);boundHomeView();}else if(view==='town')constrainActivityGoal(camera,cameraGoal,lookGoal,townWorld.cameraBounds,player,npcTalk.e.pos,true);camera.position.copy(cameraGoal);lookCurrent.copy(lookGoal);camera.lookAt(lookCurrent);camera.updateMatrixWorld(true);if(npcTalk.e.parentRole)schoolWorld.family.view.guard(camera);return true;}if(!schoolWorld||(view!=='house'||!schoolWorld.activity&&!schoolWorld.toyView)&&!schoolWorld.neighbourActivity||phase==='town-night')return false;schoolWorld.camera(cameraGoal,lookGoal,player,camera);applyCameraOrbit(cameraGoal,lookGoal,cameraOrbit);if(view==='house'){clampHouseCamera(cameraGoal);boundHomeView();}else constrainActivityGoal(camera,cameraGoal,lookGoal,townWorld.cameraBounds,player,undefined,true);camera.updateProjectionMatrix();camera.position.copy(cameraGoal);lookCurrent.copy(lookGoal);camera.lookAt(lookCurrent);camera.updateMatrixWorld(true);if(Math.abs(cameraOrbit.yaw)+Math.abs(cameraOrbit.pitch)+Math.abs(cameraOrbit.zoom-1)<.01&&schoolWorld.activity!=='fridge'&&(schoolWorld.activity||schoolWorld.toyView)&&schoolWorld.view.avatarBlocks(camera)){schoolWorld.camera(cameraGoal,lookGoal,player,camera,true);boundHomeView();camera.position.copy(cameraGoal);lookCurrent.copy(lookGoal);camera.lookAt(lookCurrent);camera.updateMatrixWorld(true);}schoolWorld.clearView(camera,player);return true;}
function schoolTickWorld(dt,t,active,moving){if(!schoolWorld)return;npcTalk?.mini?.tick(dt,{paused:document.hidden||!$('modalShade').hidden,reduced:reducedTownMotion.matches,player});if(npcTalk?.mini){showNeighbourMini();const m=npcTalk.mini;if(m.cue){const cue=m.cue;m.cue='';speak(cue);}}schoolLifeUI();if(schoolMove?.talkParent!==undefined&&(Math.hypot(joy.x,joy.y)>.1||['a','s','d','arrowup','arrowdown','arrowleft','arrowright'].some(k=>keys.has(k)))){schoolWorld.family.approaching=null;schoolMove=null;}townWorld.playerDiningSeat=schoolMove?.dining?.seat.id||schoolWorld.diningRest?.seat.id;
 if(townView==='house'&&!insideHomeRoom())schoolWorld.family?.tick(dt,t,player,{paused:document.hidden||!$('modalShade').hidden,reduced:reducedTownMotion.matches,talking:npcTalk?.e,speaking:speechActive,activeProp:!!schoolWorld.activity||!!schoolWorld.toyView});if(schoolMove&&active){const dir=schoolMove.to.clone().sub(player.position);dir.y=0;if(dir.length()<.3){const end=schoolMove;if(end.playCamp||end.dining)player.position.copy(end.to);if(end.waypoints?.length){const [x,z]=end.waypoints.shift();end.to.set(x,0,z);}else{schoolMove=null;if(end.talkParent!==undefined){schoolWorld.family.approaching=null;openNeighbourTalk(end.talkParent,'family');}if(end.placeItem&&data.carriedToy===end.placeItem.id)commitMatPlacement(end.placeItem);if(end.ride)schoolRiding=true;if(end.depart)schoolDepart();if(end.playCamp)schoolPlay(end.playCamp);if(end.dining)schoolWorld.startDiningRest(end.dining.seat,end.dining.approach,player);}}else{const step=Math.min(dir.length(),dt*(schoolMove.kind==='town'?9:6));dir.normalize();player.position.addScaledVector(dir,step);player.rotation.y=Math.atan2(dir.x,dir.z);}}
 if(active&&schoolWorld.diningRest&&schoolWorld.activityTime>=2.2&&!schoolWorld.diningRest.restored){
  schoolWorld.diningRest.restored=true;
  refillNeed('rest',6);
 }
 if(active)tickHomeDeparture(dt);
 const done=schoolWorld.tick(dt,t,player,{active:active||!!npcTalk&&$('modalShade').hidden&&!document.hidden,reduced:reducedTownMotion.matches,riding:schoolRiding,moving,readingAudio:speechActive,talkingIndex:npcTalk?.zone==='town'?npcTalk.index:null});if(schoolWorld.activity==='fridge'&&schoolWorld.mealChoice&&!schoolWorld.fridgeSelecting&&
    schoolWorld.activityTime>=5.54&&!schoolWorld.mealSatisfied){
  schoolWorld.mealSatisfied=true;
  setCharacterPose(player,'joy');
  happyFeedback?.burst([player],{reduced:reducedTownMotion.matches});
  toast(schoolWorld.mealChoice==='milk'?'That was refreshing!':'Yummy!');
 }
 if(npcTalk?.mini){const m=npcTalk.mini;delete player.userData.homeGesture;setCharacterPose(player,m.stage==='celebrate'||m.stage==='complete'?'joy':'file');if(m.drag){player.userData.arms?.forEach(a=>a.rotation.x=-.85);}npcTalk.e.pose=m.stage==='celebrate'||m.stage==='complete'?'clap':'wave';animateActivityActor(schoolWorld.actorFactory,npcTalk.e,reducedTownMotion.matches?0:dt,t);}if(schoolWorld.caption&&schoolWorld.caption!==schoolLastCaption){
  schoolLastCaption=schoolWorld.caption;
  const reading=schoolWorld.activity==='camp-read';
  if(reading)setStreetSpeech(BOOK_TITLE,schoolLastCaption);
  else $('townDistrict').textContent=schoolLastCaption;
  speak(schoolLastCaption,undefined,{dedicatedCaption:reading});
 }
 if(schoolWorld.activity!=='camp-read'&&$('streetSpeaker').textContent===BOOK_TITLE)$('streetSpeech').hidden=true;
 if(done&&(schoolWorld.home.activities[done]||schoolWorld.campChoices().some(c=>c.id==='school-'+done)))refillNeed('happiness',20);if(done?.startsWith('neighbour-'))schoolNeighbourReward(Number(done.slice(10)));if(done==='fridge'&&schoolWorld.mealChoice){setCharacterPose(player,'file');dailyLife.eat();saveSchoolDay();speak(schoolWorld.mealChoice==='milk'?MEAL_LINES.drink:MEAL_LINES.food);schoolLifeUI();}if(done==='wash'){dailyLife.wash();saveSchoolDay();speak(LIFE_LINES.ready);}

}
function schoolOralModel(){if(safariSession?.word)return SAFARI_MODELS[safariSession.word];if(phase==='campus-say'&&typeof campus!=='undefined'&&campus?.active)return campus.active.sentence;if(phase==='easy-show')return schoolLastModel;let model=schoolLastModel;
 if(phase==='workshop-say')model=workshopSpeaking;
 else if(lesson==='ball')model=phase==='ask'?'Where is the ball?':targetSentence();
 else if(lesson==='letters'){const word=alphaSteps[alphaIndex]?.word||'ball';model=`This is ${/^[aeiou]/i.test(word)?'an':'a'} ${word}.`;}
 else if(lesson==='wants')model=wantSpeakingTarget();
 else if(lesson==='phonics')model=phonicsSpeakingTarget(currentPhonicsTask());
 else if(lesson==='body')model=missionSentence(currentBodyMission());
 else if(lesson==='cat')model=CAT_TURNS[catIndex]?.sentence||'I found the cat inside the basket.';
 else if(lesson==='comparison')model=paradeSaid||'The toy is big.';
 else if(lesson===STATIONERY.id)model=stationeryWorld.current.sentence;
 else if(lesson===TRANSPORTATION.id)model=transportationWorld.picked?.description||familyStory.beats[familyIndex]?.sentence;
 else if(lesson===FAMILY_GALLERY.id)model=familyGalleryWorld.current.sentence;
 else if(lesson.startsWith('mac-'))model=familyStory?.beats[familyIndex]?.sentence||model;
 schoolLastModel=model||'I helped my friend.';return schoolLastModel;
}
function schoolShowTell(){
 if(schoolFinalAccepted)return false;
 const tell=storyTell(lesson);
 if(tell){storyClock.stop();schoolLastModel=tell.sentence;}
 stopInput();closeModal();clearLearningTray();bodyTools();phase='easy-show';
 dialogue('Show and tell',tell?tell.support:safariSession?'Tell us something about your picture.':'Tell us one thing you saw, did or liked.');
 $('playControls').hidden=true;
 updateSpeakingControls();
 return true;
}
function schoolNextIndex(key,current,total){const route=schoolRoutes[key]||[0,1,2];const index=route.indexOf(current);return route[index+1]??total;}
function schoolNextCat(current){const route=schoolRoutes.cat||[0,1,6,7,8];return route.find(i=>i>current)??CAT_TURNS.length;}
function schoolWalkTogether(){if(phase!=='explore'||townView)return;const focus=storyTaskFocus();const target=focus?.approach||(lesson==='phonics'?phonicsTarget():null);if(!target)return;stopInput();schoolMove={kind:'story',to:target.clone().setY(0),start:player.position.clone(),elapsed:0,interact:true};}
function schoolStoryTick(dt){campusTick(dt);schoolTickFestival(dt);tickArrival(dt);if($('modalShade').hidden&&!document.hidden&&schoolMove?.kind==='story'){const move=schoolMove;move.elapsed+=dt;player.position.lerpVectors(move.start,move.to,Math.min(1,move.elapsed/1.1));if(move.elapsed>=1.1){schoolMove=null;selectTaskView();if(move.food){const item=wantRound.find(i=>i.word===move.food);if(item?.location==='fridge'&&!wantWorld.fridgeOpen)wantWorld.toggleFridge();chooseWantFood(move.food);}else if(move.foodMenu){if(move.openFridge&&!wantWorld.fridgeOpen)wantWorld.toggleFridge();schoolKitchenTools(move.foodMenu);selectTaskView();speak(FOOD_PICTURE_LINES[move.foodMenu]);}else if(move.interact)interact();}}if($('lifeHUD'))schoolLifeUI();}
function schoolStoryGate(){return true;}
function schoolResumeStory(){const saved=schoolRoutineResume;if(!saved||!dailyLife.healthy)return;schoolRoutineResume=null;if(townView==='house')tidyHouseItems();townWorld.hide();townView='';clearTownHUD();for(const [o,v]of saved.visible)o.visible=v;player.position.copy(saved.position);phase=saved.phase;townStoryActive=true;$('quest').hidden=false;$('playControls').hidden=false;$('sceneTools').hidden=false;dialogue(saved.dialogue,saved.instruction);schoolLifeUI();}
function tapBathFixture(x,y){
 if(phase!=='town-free'||townWorld.homeArea!=='wash'||!townNear)return;
 const rect=renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();
 ray.setFromCamera(new THREE.Vector2((x-rect.left)/rect.width*2-1,1-(y-rect.top)/rect.height*2),camera);
 const fixture=townNear.id==='bath'?'Whale bathtub':townNear.id==='toilet'?'Toilet fixture':'';
 const object=fixture&&townWorld.suite.groups.wash.getObjectByName(fixture);
 if(object&&ray.intersectObject(object,true).length)startQuietRoutine(townNear.id);
}
function tapCampPlay(x,y){
 if(townView!=='house'||phase!=='town-free'||insideHomeRoom()||!townWorld.camp||
    !schoolWorld||schoolWorld.activity||npcTalk||!$('modalShade').hidden)return false;
 const rect=renderer.domElement.getBoundingClientRect();
 const ray=new THREE.Raycaster();
 ray.setFromCamera(new THREE.Vector2((x-rect.left)/rect.width*2-1,1-(y-rect.top)/rect.height*2),camera);
 const props=new Map([['tent',townWorld.camp.tent],['bed',townWorld.camp.bed],['horse',townWorld.camp.horse],['window',townWorld.camp.window.root],['read',townWorld.camp.lounge]].map(([key,object])=>[object,key]));
 const dining=townWorld.dining;
 if(dining.root.visible){
  props.set(dining.table,'dining-table');
  for(const chair of dining.chairs)props.set(chair,chair.userData.diningChair);
 }
 const hit=ray.intersectObjects([...props.keys(),...townWorld.suite.doors.hall,schoolWorld.fridgeRoot],true)[0];
 if(!hit)return false;
 let part=hit.object;
 while(part&&!props.has(part))part=part.parent;
 if(!part)return false;
 const action=props.get(part);
 if(action.startsWith('dining-'))schoolDiningRest(action==='dining-table'?undefined:action);
 else schoolPlay('camp-'+action);
 return true;
}
function schoolTap(x,y){if(!townView||!schoolWorld)return false;const rect=renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2((x-rect.left)/rect.width*2-1,-(y-rect.top)/rect.height*2+1),camera);if(townView==='town'){
 if(townCommunityMove||townCommunityPlay)return true;
 if(phase==='town-free'&&!townPanorama){
  const hit=ray.intersectObjects(townWorld.communityFixtures,true)[0];
  if(hit){
   let civic=hit.object;
   while(civic&&!civic.userData.communityKind)civic=civic.parent;
   if(civic&&civic.position.distanceTo(player.position)<19){
    ray.far=hit.distance+.025;
    const front=ray.intersectObjects([...townWorld.street.children,schoolWorld.street],true)[0];
    if(front?.object===hit.object){useTownCommunity(civic);return true;}
    ray.far=Infinity;
   }
  }
 }
 if(!schoolMission&&schoolWheel?.stage==='ready'&&schoolWheel.near(player)&&ray.intersectObject(schoolWheel.root,true).length)return spinTownWheel();
 if(!schoolRiding&&dailyLife.state.stage==='journey'&&schoolWorld.bike&&
    ray.intersectObject(schoolWorld.bike,true).length){
  $('schoolRide').click();return true;
 }
 const greeting=schoolWorld.townLife?.greet(ray,player);if(greeting){speak(greeting);return true;}const hit=ray.intersectObject(schoolWorld.street,true)[0];if(hit){let node=hit.object;while(node&&!Number.isInteger(node.userData.neighbour))node=node.parent;if(node){const index=node.userData.neighbour;if(player.position.distanceTo(schoolWorld.neighbours[index].pos)<4)openNeighbourTalk(index,'town');else toast('Walk closer to our neighbour to talk.');return true;}let bike=hit.object;while(bike&&bike!==schoolWorld.bike)bike=bike.parent;if(bike){$('schoolRide').onclick();return true;}}} if(townView==='house'&&townWorld.homeArea==='hall'&&phase==='town-free'&&
     player.position.distanceTo(schoolWorld.fridgePoint)<3.1&&ray.intersectObject(schoolWorld.fridgeRoot,true).length){
   schoolOpenFridge();return true;
 }
 if(townView==='house'&&!insideHomeRoom()&&schoolWorld.inHome(player.position)){const hit=ray.intersectObjects([...schoolWorld.home.root.children.filter(o=>o.visible),schoolWorld.routineRoot],true)[0];if(!hit)return false;let part=hit.object;while(part&&part!==schoolWorld.fridgeRoot&&part!==schoolWorld.washRoot)part=part.parent;if(part===schoolWorld.fridgeRoot){schoolOpenFridge();return true;}if(part===schoolWorld.washRoot){schoolStartWash();return true;}const nearest=schoolWorld.nearestHome(hit.point);if(nearest?.id.startsWith('school-')){if(nearest.id==='school-fridge'){schoolOpenFridge();return true;}if(nearest.id==='school-wash'){schoolStartWash();return true;}if(nearest.id==='school-door'){schoolMove={kind:'home',to:schoolWorld.homeDoor.clone(),depart:true};return true;}schoolPlay(nearest.id.slice(7));return true;}}return false;}

function schoolGoKitchen(fridge){if(lesson!=='wants'||phase!=='explore'||wantMode!=='choose')return;stopInput();schoolMove={kind:'story',to:new THREE.Vector3(fridge?3.1:-3.6,0,fridge?-2.7:1.9),start:player.position.clone(),elapsed:0,openFridge:fridge,foodMenu:fridge?'fridge':'table'};}
function schoolKitchenTools(place){const choices=foodChoices(wantRound,wantUsed,wantIndex);let html='<div class="food-source-buttons"><button id="playhouseFridge" type="button">Open fridge</button><button id="playhouseTable" type="button">Look on table</button></div>';if(place){const items=choices.filter(i=>i.location===place);html+='<section id="playhouseFood" class="food-picture-popup" aria-label="Choose food for Baby"><div class="food-picture-heading"><strong>'+(place==='fridge'?'Inside the fridge':'On the table')+'</strong><button id="playhouseFoodClose" type="button">Close pictures</button></div>'+(items.length?foodPictureButtons(items,'data-baby-food'):'<p>Nothing left here. Try '+(place==='fridge'?'the table':'the fridge')+'.</p>')+'</section>';}bodyTools(html);$('playhouseFridge').onclick=()=>schoolGoKitchen(true);$('playhouseTable').onclick=()=>schoolGoKitchen(false);if(place){$('playhouseFoodClose').onclick=()=>schoolKitchenTools();document.querySelectorAll('[data-baby-food]').forEach(b=>b.onclick=()=>{const item=choices.find(i=>i.word===b.dataset.babyFood);if(!item||phase!=='explore'||wantMode!=='choose'||schoolMove)return;chooseWantFood(item.word);});}resize();}


// Shared overview, task pacing and visible consequences for every chapter.
let campus=null,campusNearest=null,campusMove=null,campusOriginalStart=null;
let storyFestival=null,stepClock=new StepClock(),storyPromptKey='',storyPromptReady=false,oralContinuation=null;
function schoolStartFestival(key){happyFeedback?.clear();if(typeof refreshGuide==='function')refreshGuide();if(!storyFestival)storyFestival=new StoryFestival(scene,{orb,cube,cyl,rod,labelBoard,originalNPC:i=>createNativeNeighbour(i,{puppet,orb,cube}),titleFor:id=>CHAPTER_INTROS[id]?.title||familyShelf.get(id)?.title||LESSONS[id]?.title});storyFestival.start(key,CHAPTER_INTROS[key]?.toy||'toy-blocks');storyFestival.open([...(roomNodes||[]),wantWorld?.root,bodyWorld?.root,phonicsWorld?.root,garden,catWorld?.root,paradeWorld?.root,familyGalleryWorld?.root,rabbitWorld?.root,stationeryWorld?.root,transportationWorld?.root,familyProps].filter(Boolean));if(environment){environment.root.visible=false;environment.sky.visible=false;}stepClock.clear();storyPromptKey='';storyPromptReady=false;oralContinuation=null;if(CAMPUS_SUPPORTED.has(key)){const words=key==='phonics'?phonicsWords(phonicsPair):key==='letters'?ALPHABET_STEPS.map(s=>s.word):key==='body'?bodyOrder:key==='wants'?wantRound.map(s=>s.word):key===RABBIT_STORY.id?[rabbitRoute.animal||'cat']:[];campus=new CampusExplorer(storyFestival.root,key,{orb,cube,cyl,rod,labelBoard,practiceFriend:mission=>{const spec=CHARACTERS.find(c=>c.name===(mission.actorIndex%2?'Ernie':'Bert')),actor=puppet(spec),station={actor,spec,zones:[]};bodyWorld.addAnatomy(station);const zone=station.zones.find(z=>matchesBodyPart(z.userData.part,mission));if(zone){actor.campusZone=zone;}return actor;},wordModel:word=>gardenItems.find(e=>e.word===word)?.thing.clone(true)},words);storyFestival.hiddenRoots=[...scene.children.filter(o=>o.isMesh&&o!==player&&o!==rosita&&o!==ball),helperCast,...(roomNodes||[]),wantWorld?.root,bodyWorld?.root,phonicsWorld?.root,garden,catWorld?.root,paradeWorld?.root,stationeryWorld?.root,transportationWorld?.root,familyGalleryWorld?.root,rabbitWorld?.root].filter(r=>r?.visible);for(const r of storyFestival.hiddenRoots)r.visible=false;storyFestival.learningRoots=[campus.root];campus.enabled=true;campus.onPerformance=(id,subject)=>storyFestival.cue(id,subject);if(campus.isCircle){campus.classroom=storyFestival.venue.data;campus.storyGuide=campus.classroom.students[0];}const storyFriend=campus.storyGuide||(key==='wants'?createFamilyCharacter('baby'):rosita);if(campus.storyGuide){campus.root.add(storyFriend);rosita.visible=false;}else if(key==='wants'){campus.guideBaby=storyFriend;campus.root.add(storyFriend);rosita.visible=false;}storyFriend.visible=true;storyFriend.position.set(0,0,-6);campus.guide={index:-1,isGuide:true,name:campus.storyGuide?.name||(key==='wants'?'Baby':guideName),g:storyFriend,point:new THREE.Vector3(0,0,-2),action:'Talk to '+(campus.storyGuide?.name||(key==='wants'?'Baby':guideName))};storyFestival.campus=campus;campus.cast=storyFestival.venue.cast;campus.venueData=storyFestival.venue.data;connectCampus(campus,(x,z)=>storyFestival.canWalk(x,z),campusPath);finishLearningObjects(storyFestival.venue.data,campus);}}
function schoolCelebrateOral(){if(typeof campus!=='undefined'&&campus?.enabled&&campus.active&&phase==='campus-say'){campusBeginResult();return;}if(!storyFestival?.root.visible){acceptAnswer();return;}const prior=phase,token=sessionToken;closeModal();stopInput();$('listening').hidden=true;$('playControls').hidden=true;document.body.classList.remove('speaking-turn');phase='story-applause';oralContinuation={phase:prior,token};storyFestival.celebrate(player);setCharacterPose(player,'joy');happyFeedback?.burst([player],{reduced:reducedTownMotion.matches});dialogue('Look what you made happen!',ADVENTURE_LINES.reward);speak(ADVENTURE_LINES.reward);}
function schoolTaskKey(){if(['comparison','letters'].includes(lesson))return ''; if(campus?.isCircle)return ''; if(phase==='explore'&&(typeof campus!=='undefined'&&campus?.enabled||typeof scenicMove!=='undefined'&&scenicMove||storyFestival?.inspection))return '';if(phase==='campus-task')return sessionToken+':campus-action:'+campus.pending.index;if(phase==='campus-say')return sessionToken+':campus:'+campus.active.index+':'+campus.active.sentence;if(!storyFestival?.root.visible||townView||phase==='easy-show')return '';const oral=speakingPhase(),action=['explore','alpha-letter','body-find','phonics-detail','want-preference','vocab-review'].includes(phase);if(!oral&&!action)return '';return [sessionToken,phase,alphaIndex,bodyIndex,catIndex,familyIndex,paradeRound,paradeTurn,wantStage,wantIndex,step,$('dialogue').textContent].join(':');}
function schoolTickFestival(dt){
 if(typeof tickScenicExploration==='function')tickScenicExploration(dt);
 const paused=document.hidden||!$('modalShade').hidden||!!npcTalk;if(storyFestival?.root.visible){const done=storyFestival.tick(dt,{paused,reduced:reducedTownMotion.matches,player});if(done&&oralContinuation){const next=oralContinuation;oralContinuation=null;if(next.token===sessionToken&&phase==='story-applause'){phase=next.phase;setCharacterPose(player,'file');acceptAnswer();}}}
 const key=schoolTaskKey(),badge=$('stepTime');if(!key){stepClock.clear();if(badge)badge.hidden=true;return;}
 if(key!==storyPromptKey){storyPromptKey=key;storyPromptReady=false;}
 if(!paused&&!speechActive&&!storyPromptReady){
   storyPromptReady=true;
   if(speakingPhase()){
     updateSpeakingControls();
   }
 }
 const expired=stepClock.tick(dt,{key,paused:paused||speakingPhase()||!!livePractice.attempt||speechActive||!storyPromptReady||!!schoolMove||!!document.querySelector('.food-picture-popup:not([hidden])')});
 if(badge){badge.hidden=false;badge.textContent=stepClock.charged?'Keep going · sticker rule used':'Your turn · '+stepClock.remaining+'s';}
 if(expired){const amount=Math.min(1,Math.max(0,data.stickers));data.stickers-=amount;dailyLife.state.spent+=amount;save();saveSchoolDay();updateProgress();toast(amount?'−1 sticker · you can still finish this step.':'Keep going. Your sticker wallet stays at zero.');speak(ADVENTURE_LINES.late);}
}

// Walk-on markers and optional, unlimited neighbour conversation.
let arrivalTrigger=new ArrivalTrigger(),townArrival=new ArrivalTrigger(),npcTalk=null;
function needsItemHand(){if(lesson==='letters')return !alphaDelivering;if(lesson==='phonics')return true;if(lesson==='wants')return wantMode==='choose';if(lesson==='comparison')return ['pick','favorite','chest'].includes(paradeMode);const action=lesson===RABBIT_STORY.id?rabbitWorld?.current.action:lesson===STATIONERY.id?stationeryWorld?.current.action:lesson===TRANSPORTATION.id?transportationWorld?.current.action:'';return /pick|collect|take|choose/i.test(action||'');}
function tickArrival(dt){if(typeof campus!=='undefined'&&campus?.enabled&&!townView)return;const paused=document.hidden||!$('modalShade').hidden||speechActive||!!npcTalk||!!schoolMove;if(townView==='town'&&schoolMission&&dailyLife.state.stage==='journey'){const near=Math.hypot(player.position.x-schoolMission.x,player.position.z-schoolMission.doorZ)<3;if(townArrival.tick(dt,{key:schoolMission.id+schoolMission.x+schoolMission.doorZ,near,paused})){schoolRiding=false;travelToStory(schoolMission);}return;}if(townView||phase!=='explore'||!beacon?.visible||needsItemHand())return;const focus=storyTaskFocus();if(!focus?.approach)return;const actionWorld=lesson===RABBIT_STORY.id?rabbitWorld:lesson===STATIONERY.id?stationeryWorld:lesson===TRANSPORTATION.id?transportationWorld:lesson===FAMILY_GALLERY.id?familyGalleryWorld:null;const progress=actionWorld?.progress?.()||'';const near=player.position.clone().setY(0).distanceTo(focus.approach.clone().setY(0))<1.6;if(arrivalTrigger.tick(dt,{key:sessionToken+':'+focus.key+':'+progress,near,paused})){selectTaskView();interact();}}
function neighboursHere(){return townView==='house'?schoolWorld?.family?.parents||[]:townView==='town'?schoolWorld?.neighbours||[]:!townView&&storyFestival?.root.visible?storyFestival.venue.cast:[];}
function talkToNearbyFriend(){
 if(!player||quietRoutine||schoolMove||schoolWorld?.activity||insideHomeRoom())return false;
 let index=-1,nearest=4.1;
 for(const [i,friend] of neighboursHere().entries()){
   const distance=friend.pos.distanceTo(player.position);
   if(friend.g.visible&&distance<nearest){index=i;nearest=distance;}
 }
 if(index<0)return false;
 openNeighbourTalk(index);return true;
}
function openNeighbourTalk(index,zone){if(npcTalk||townCommunityMove||townCommunityPlay||!$('modalShade').hidden||schoolWorld?.activity&&townView==='house'||['chapter-intro','story-applause','town-travel','preparing'].includes(phase))return;const cast=neighboursHere();if(index===undefined)index=cast.map((e,i)=>({i,d:e.g.visible?e.pos.distanceTo(player.position):Infinity})).sort((a,b)=>a.d-b.d)[0]?.i;const e=cast[index];if(!e||e.pos.distanceTo(player.position)>6){speak(SOCIAL_LINES.near);toast('Walk closer to a friend.');return;}stopInput();stopSpeech();taskCamera.clear();document.body.classList.add('social-open','street-chat');player.rotation.y=Math.atan2(e.pos.x-player.position.x,e.pos.z-player.position.z);e.yaw=Math.atan2(player.position.x-e.pos.x,player.position.z-e.pos.z);e.g.rotation.y=e.yaw;const tools=$('bodyMissionTools'),savedTools=document.createDocumentFragment();while(tools.firstChild)savedTools.append(tools.firstChild);if(e.parentRole)schoolWorld.family.view.reset();$('world').append($('streetChoices'));$('streetTalk').onclick=neighbourChat;npcTalk={e,index,zone:zone||(townView==='house'?'family':townView==='town'?'town':'story'),savedTools,savedToolsHidden:tools.hidden,savedText:[$('speakerName').textContent,$('dialogue').textContent,$('instruction').textContent],saved:['quest','listening','learningTray'].map(id=>[id,$(id).hidden])};$('quest').hidden=false;$('listening').hidden=true;$('learningTray').hidden=true;$('npcConversation').hidden=true;neighbourChat();resize();}
function neighbourChat(){if(!npcTalk)return;$('streetTalk').hidden=true;const stage=npcTalk.zone==='story'&&campus?.enabled&&Number.isInteger(npcTalk.e.lessonStation)?campus.stations[npcTalk.e.lessonStation]:null;$('streetTask').hidden=!stage||stage.index!==campus.completed.size;$('streetTask').onclick=()=>{if(!stage)return;closeNeighbourTalk();campus.guided=true;campusMarkNext();campusTravel(stage);};const talk=npcTalk;talk.mini?.dispose();talk.mini=null;talk.miniStage='';$('streetAction').hidden=true;$('streetRepeat').hidden=true;$('streetHelp').hidden=true;$('streetNo').hidden=true;$('streetBye').hidden=true;const line=talk.e.parentRole?schoolWorld.family.nextChat(talk.e).reply:pickNeighbourChat(talk.e);setStreetSpeech(talk.e.identity.name,line);const token=(talk.chatToken||0)+1;talk.chatToken=token;talk.e.waveT=2;const started=performance.now();speak(line,()=>{if(npcTalk===talk&&talk.chatToken===token&&talk.awardedToken!==token&&!talk.mini){talk.awardedToken=token;happyFeedback?.burst([player,talk.e],{reduced:reducedTownMotion.matches});refillNeed('social',20);
 if(!talk.e.parentRole){grantExperience(data,1,CHARACTERS.map(c=>c.name));save();updateProgress();}
 talk.endTimer=setTimeout(()=>{
   if(npcTalk===talk&&talk.chatToken===token&&!offerNeighbourHelp(talk))closeNeighbourTalk();
 },Math.max(0,1500-(performance.now()-started)));
 }});resize();}
function offerNeighbourHelp(talk){
 if(talk.zone!=='town'||dailyLife.state.stage!=='journey'||(dailyLife.state.journeyHelps||0)>=2||
    dailyLife.state.neighbours.includes(dailyLife.state.completed.length+'-'+talk.index))return;
 setStreetSpeech(talk.e.identity.name,'Do you want to help me a bit?');
 $('streetTalk').hidden=true;$('streetBye').hidden=true;
 $('streetHelp').hidden=false;$('streetNo').hidden=false;
 $('streetHelp').onclick=()=>schoolHelpNeighbour(talk.index);
 $('streetNo').onclick=closeNeighbourTalk;return true;
}
function closeNeighbourTalk(){socialForeground?.restore();if(!npcTalk)return;const old=npcTalk;clearTimeout(old.endTimer);if(schoolWorld?.family){schoolWorld.family.approaching=null;schoolWorld.family.view.reset();}old.mini?.dispose();npcTalk=null;document.body.classList.remove('social-open','street-chat');$('streetSpeech').hidden=true;$('npcConversation').hidden=true;for(const [id,hidden]of old.saved)$(id).hidden=hidden;$('speakerName').textContent=old.savedText[0];dialogue(old.savedText[1],old.savedText[2]);bodyTools();$('bodyMissionTools').append(old.savedTools);$('bodyMissionTools').hidden=old.savedToolsHidden;stopSpeech();if(storyTaskFocus())selectTaskView();resize();}
let socialForeground;
function guardSocialScene(){if(npcTalk&&storyFestival?.clearanceSample){
 storyFestival.guard.restore();storyFestival.foreground.restore();storyFestival.clearanceSample=null;
}if(!npcTalk&&townView==='town'){socialForeground??=new ForegroundGuard();if(clock.elapsedTime-(guardSocialScene.townAt??-1)>.12){socialForeground.guard(camera,[townWorld.street],[player]);guardSocialScene.townAt=clock.elapsedTime;}return;}if(!npcTalk||npcTalk.e.parentRole){socialForeground?.restore();return;}socialForeground??=new ForegroundGuard();guardSocialScene.subjects=[player,npcTalk.e.g,...(npcTalk.mini?[npcTalk.mini.root]:[])];socialForeground.guard(camera,[townView==='house'?townWorld.house:townView==='town'?townWorld.street:storyFestival?.root],guardSocialScene.subjects);}
function socialCamera(position,look){if(!npcTalk)return;if(npcTalk.mini){npcTalk.mini.camera(camera,player,npcTalk.e,position,look);return;}if(npcTalk.e.parentRole){schoolWorld.family.camera(camera,player,npcTalk.e,position,look);return;}const n=npcTalk.e.pos,p=player.position;look.copy(p).lerp(n,.5).add(new THREE.Vector3(0,1.4,0));const direction=n.clone().sub(p).setY(0).normalize(),side=new THREE.Vector3(-direction.z,0,direction.x);if(side.dot(camera.position.clone().sub(look))<0)side.negate();position.copy(look).addScaledVector(side,Math.max(npcTalk.mini?11:7,(npcTalk.mini?7:5.5)/camera.aspect));position.y+=1.9;}
function tapNeighbour(x,y){if(npcTalk?.mini)return true;if(npcTalk||!['town-free','explore'].includes(phase))return false;const cast=neighboursHere();if(!cast.length)return false;const rect=renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2((x-rect.left)/rect.width*2-1,-(y-rect.top)/rect.height*2+1),camera);const hit=ray.intersectObjects(cast.map(e=>e.g),true)[0];if(!hit)return false;if(townView==='town'&&schoolWorld?.bike&&ray.intersectObject(schoolWorld.bike,true).some(item=>item.distance<hit.distance))return false;if(!townView&&storyFestival?.root.visible){const closer=ray.intersectObjects([storyFestival.venue.root,...(campus?.enabled?[campus.root]:[])],true)[0];if(closer&&closer.distance<hit.distance-.05)return false;}let g=hit.object;while(g&&!Number.isInteger(g.userData.neighbour))g=g.parent;if(!g)return false;const i=g.userData.neighbour;if(cast[i].pos.distanceTo(player.position)>6){toast('Walk a little closer to this friend.');return true;}openNeighbourTalk(i);return true;}

// Schoolbus-style campus play: freely choose a real place, approach its prop,
// see the action, practise its contextual model, and freely choose the next place.
function startCatHide(){
 if(!campus||campus.catOpening||campus.catAsked)return;
 campus.catOpening={time:0};campus.catRunner.visible=true;campus.guided=true;
 phase='campus-cat-hide';stopInput();stopSpeech();bodyTools();beacon.visible=false;
 $('playControls').hidden=true;$('listening').hidden=true;
 dialogue('Cat wants to play hide-and-seek!','Watch our little cat run and hide.');
 const runner=campus.catRunner;
 campus.pending={index:-1,kind:'ask',point:player.position.clone(),model:runner};
 taskCamera.select(campus.focus());
}
function tickCatHide(dt,paused){
 if(paused)return;
 const a=campus.catOpening;a.time+=dt;const u=Math.min(1,a.time/2.6),runner=campus.catRunner;
 const origin=campus.guide.g.position;
 // An authored dash loops through the living-room floor, then vanishes behind the sofa.
 const path=[[-3,3],[1,4],[3,1],[1,-2],[-2,-1]],v=u*(path.length-1),i=Math.min(path.length-2,Math.floor(v)),t=v-i;
 const x=path[i][0]+(path[i+1][0]-path[i][0])*t,z=path[i][1]+(path[i+1][1]-path[i][1])*t;
 runner.position.set(origin.x+x,reducedTownMotion.matches?0:Math.abs(Math.sin(u*38))*.12,origin.z+z);
 runner.rotation.y=Math.atan2(path[i+1][0]-path[i][0],path[i+1][1]-path[i][1]);
 if(u<1)return;
 runner.visible=false;campus.catOpening=null;campus.pending=null;
 const model=campus.guide.g;
 campus.active={index:-1,kind:'ask',point:player.position.clone(),model,home:model.position.clone(),sentence:'Where is the cat?',name:'Ask about the cat'};
 phase='campus-say';schoolLastModel='Where is the cat?';taskCamera.clear();taskCamera.select(campus.focus());
 dialogue('Where did our cat go?','The cat is hiding somewhere. What should you ask to find the cat?');
 updateSpeakingControls();
 storyPromptReady=true;storyPromptKey=schoolTaskKey();
}
function campusFree(initial=false){if(['comparison','letters','body'].includes(lesson)){revisedFree(initial);return;}if(campus?.isCircle){circleFree(initial);return;}if(campus?.isMuseum){museumFree(initial);return;}document.body.classList.remove('campus-food-mode');if(campus)campus.foodSelecting=null;if(!campus?.enabled)return;phase='explore';stopInput();campusMove=null;taskCamera.clear();beacon.visible=false;clearLearningTray();bodyTools();$('listening').hidden=true;$('parentDot').hidden=true;$('playControls').hidden=false;$('targetLabel').hidden=false;document.body.classList.remove('speaking-turn','body-missions','phonics-missions');dialogue(CHAPTER_INTROS[lesson]?.title||familyShelf.get(lesson)?.title||LESSONS[lesson]?.title||'Our adventure',initial?VISIT_LINES.welcome:VISIT_LINES.next[campus.completed.size]||VISIT_LINES.finish);campusMarkNext();campusUI();resize();}
function campusBeginVisit(quiet=false){if(!campus?.enabled||!campus.visit.begin())return;if(lesson==='cat'){campus.catReady=true;campusMarkNext();campusUI();speak('Walk to the yellow spot.');return;}campus.guided=true;campusMarkNext();campusUI();dialogue('Our four little tasks',VISIT_LINES.ready);if(!quiet)speak('Walk to the yellow spot.');}
function campusUI(){if(!campus?.enabled)return;let bar=$('campusBar');if(!bar){bar=document.createElement('section');bar.id='campusBar';bar.setAttribute('aria-label','Activity visit');$('lifeHUD').after(bar);}bar.hidden=phase!=='explore'||!!townView;bar.innerHTML='<strong>'+escapeHTML(CHAPTER_INTROS[lesson]?.title||familyShelf.get(lesson)?.title||LESSONS[lesson]?.title||'Explore')+'</strong><span>'+escapeHTML(campus.guided?(lesson==='cat'?'Choose a yellow hiding spot · '+campus.completed.size+' checked':'Task '+Math.min(4,campus.completed.size+1)+' of 4 · '+campus.next()?.name):'Look around · learn with the other families')+'</span><button id="campusGuide">'+(campus.guided?'Talk to '+escapeHTML(campus.guide.name):'Ready to begin')+'</button><button id="campusNextSpot">'+(campus.guided?'Walk together to yellow spot':'Explore with our guide')+'</button>';$('campusGuide').onclick=()=>campus.guided?campusTravel(campus.guide):campusBeginVisit();$('campusNextSpot').onclick=()=>campusTravel(campus.guided?campus.next():campus.guide);resize();}
function campusTravel(s){if(!s||phase!=='explore'||!campus.available(s)||campus.completed.has(s.index))return;const path=campusPath(player.position,s.point,(x,z)=>storyFestival.canWalk(x,z));if(!path?.length){speak(CAMPUS_LINES.near);return;}stopInput();bodyTools();campus.foodSelecting=null;document.body.classList.remove('campus-food-mode');campusMove={path,station:s};taskCamera.clear();}
function campusStart(s){if(['comparison','letters','body'].includes(lesson)&&campus?.enabled&&phase==='explore'){revisedStart(s);return;}if(campus?.isCircle&&phase==='explore'){circleStart(s);return;}if(campus?.isMuseum&&phase==='explore'){if(s?.isGuide){speak('Welcome to our transportation museum.');return;}museumStart(s);return;}if(!campus?.enabled||phase!=='explore'||!s||s.point.distanceTo(player.position)>4.6||!campus.available(s)||campus.completed.has(s.index)||!schoolStoryGate())return;if(s.isGuide&&lesson==='cat'){campus.visit.begin();startCatHide();return;}if(s.isGuide){if(!campus.guided){campusBeginVisit();return;}dialogue(campus.guide.name,VISIT_LINES.next[campus.completed.size]);speak(VISIT_LINES.next[campus.completed.size]);return;}if(!campus.guided){campusInspectStation(s);return;}if(lesson==='phonics'&&!s.heard){s.heard=true;soundThenCampus(s);return;}if(lesson==='wants'){s.foodOpen=true;campus.foodSelecting=s;document.body.classList.add('campus-food-mode');taskCamera.select(campus.focus());const words=s.final?['milk']:WANT_ITEMS.filter(w=>w!=='milk'&&!campus.stations.some(a=>campus.completed.has(a.index)&&a.word===w));bodyTools('<section class="food-picture-popup"><div class="food-picture-heading"><strong>Choose a food for Baby</strong><button id="campusFoodClose">Close pictures</button></div>'+foodPictureButtons(words.map(word=>({word})),'data-campus-food')+'</section>');document.querySelectorAll('[data-campus-food]').forEach(b=>b.onclick=()=>{campus.chooseFood(s,b.dataset.campusFood);campusAct(s);});$('campusFoodClose').onclick=()=>{bodyTools();campus.foodSelecting=null;campus.dismissed=s.index;document.body.classList.remove('campus-food-mode');taskCamera.clear();resize();};speak(s.final?'Baby is ready for milk. Tap the milk picture.':'Tap a food picture. Then ask Baby if he wants it.');return;}campusAct(s);}
function campusAct(s){document.body.classList.remove('campus-food-mode');campus.foodSelecting=null;if(!campus?.enabled||campus.active||campus.pending||!campus.available(s)||(lesson!=='cat'&&!campus.visit.arrive(s.index)))return;if(lesson==='cat'){campus.visit.phase='instruction';campus.visit.index=s.index;}campus.pending=s;if(typeof campusGuideTo==='function')campusGuideTo(s);phase='campus-instruction';stopInput();stopSpeech();beacon.visible=false;bodyTools();$('campusBar').hidden=true;$('playControls').hidden=true;$('listening').hidden=true;$('targetLabel').hidden=true;const cue=taskDirection(lesson,s);dialogue((lesson==='cat'?'Search '+(campus.completed.size+1):'Task '+(s.index+1))+' of 4 · '+s.name,cue);const token=sessionToken;const action=s.action?.trim();
 const spoken=s.kind==='search'?(lesson==='cat'?'Tap the hiding place to look for Cat.':'Tap the highlighted hiding place to look for the ball.'):
  s.kind==='food'||s.kind==='ask'?'Watch what happens first.':
  typeof narrator!=='undefined'&&action&&narrator.clipFor(action)?action:'Tap the story object to help our friend.';
 speak(spoken,()=>{if(token!==sessionToken||!campus?.enabled||campus.pending!==s||phase!=='campus-instruction')return;campus.visit.invite();phase='campus-task';storyPromptKey=schoolTaskKey();storyPromptReady=true;if(s.kind==='food'){campusDoTask();return;}bodyTools('<div class="world-task"><strong>'+escapeHTML(s.action)+'</strong><span>Touch the story object to try</span><button id="campusActionHelp">Help me with the action</button></div>');$('world').append($('bodyMissionTools'));$('bodyMissionTools').classList.add('world-task-tools');$('campusActionHelp').onclick=()=>{if(phase==='campus-task')campusDoTask();};taskCamera.select(campus.focus());});resize();}
function campusDoTask(){const s=campus?.pending;if(phase!=='campus-task'||!s||speechActive||!campus.visit.act())return;campus.pending=null;if(s.model.weatherFX||s.model.kiteFX){const delta=s.g.position.clone().sub(player.position);player.rotation.y=Math.atan2(delta.x,delta.z);}bodyTools();$('bodyMissionTools').classList.remove('world-task-tools');$('quest').append($('bodyMissionTools'));if(!campus.start(s.index,player)){campus.visit.phase='travel';campusFree();return;}phase='campus-action';if(s.kind!=='ask')storyFestival?.cue(lesson,s.model);if(s.kind==='ask'){setCharacterPose(player,'joy');setCharacterPose(campus.guide.g,'joy');}happyFeedback?.burst([player],{reduced:reducedTownMotion.matches});bodyTools('<button id="campusSkipDemo">Skip demonstration</button>');$('campusSkipDemo').onclick=()=>{if(phase==='campus-action')campus.time=STAGE_SECONDS;};taskCamera.select(campus.focus());resize();}
let campusStroke=null;
function campusPointer(kind,event){const s=campus?.pending;if(phase!=='campus-task'||!s||!['trace','paint'].includes(s.effect))return false;if(speechActive)return false;const r=renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2((event.clientX-r.left)/r.width*2-1,-(event.clientY-r.top)/r.height*2+1),camera);if(kind==='down'){const hit=ray.intersectObject(s.prop,true)[0];if(!hit)return false;const line=new THREE.Line(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:s.effect==='paint'?0x518ec6:0xc37c75}));line.renderOrder=10;scene.add(line);campusStroke={s,line,points:[],distance:0,x:event.clientX,y:event.clientY,plane:new THREE.Plane(new THREE.Vector3(0,1,0),-s.g.getWorldPosition(new THREE.Vector3()).y-1.42)};}const a=campusStroke;if(!a)return true;if(kind==='move'||kind==='down'){const p=ray.ray.intersectPlane(a.plane,new THREE.Vector3());if(p&&p.distanceTo(s.g.position)<6){a.distance+=Math.hypot(event.clientX-a.x,event.clientY-a.y);a.x=event.clientX;a.y=event.clientY;a.points.push(p);a.line.geometry.dispose();a.line.geometry=new THREE.BufferGeometry().setFromPoints(a.points);}}if(kind==='up'||kind==='cancel'){a.line.removeFromParent();a.line.geometry.dispose();a.line.material.dispose();campusStroke=null;if(kind==='up'&&a.distance>=45)campusDoTask();}return true;}
function campusContribute(x,y){if(phase!=='campus-task'||!campus?.pending)return false;if(speechActive)return true;const r=renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1),camera);const s=campus.pending,targets=s.model.kiteFX?.targets||s.model.weatherFX?.targets||(s.kind==='ask'?[campus.guide.g]:[s.prop]),hits=ray.intersectObjects(targets,true).filter(h=>{for(let n=h.object;n;n=n.parent)if(!n.visible)return false;return true;});if(hits.length)campusDoTask();return true;}
function campusTick(dt){if(!campus?.enabled||townView)return;const paused=document.hidden||!$('modalShade').hidden||!!npcTalk;campus.ambient(dt,{paused,reduced:reducedTownMotion.matches});if(revisedTick(dt,paused))return;if(campus.isCircle&&circleTick(dt,paused))return;if(phase==='explore'&&campus.visit.tick(dt,paused||speechActive||!!storyFestival?.inspection||!!scenicMove))campusBeginVisit();if(campus.catOpening){tickCatHide(dt,paused);return;}if(!paused&&campus.guideMove?.length){const target=campus.guideMove[0],g=campus.guide.g,d=target.clone().sub(g.position);d.y=0;if(d.length()<.2)campus.guideMove.shift();else{g.position.addScaledVector(d.normalize(),Math.min(7*dt,g.position.distanceTo(target)));g.rotation.y=Math.atan2(d.x,d.z);}if(!campus.guideMove.length)campus.guide.point.copy(g.position).add(new THREE.Vector3(0,0,2));}if(phase==='explore'&&campusMove&&!paused){const manual=Math.hypot(joy.x,joy.y)>.1||['a','s','d','arrowup','arrowdown','arrowleft','arrowright'].some(k=>keys.has(k));if(manual){campusMove=null;return;}const m=campusMove,target=m.path[0];if(!target){campusMove=null;if(m.station)campusStart(m.station);return;}const d=target.clone().sub(player.position);d.y=0;if(d.length()<.15)m.path.shift();else{d.normalize();const next=player.position.clone().addScaledVector(d,Math.min(7.5*dt,player.position.distanceTo(target)));if(storyFestival.canWalk(next.x,next.z)){player.position.copy(next);player.rotation.y=Math.atan2(d.x,d.z);walkT+=dt*9;}else campusMove=null;}}
 if(phase==='campus-action'&&campus.tick(dt,{paused:paused||speechActive,reduced:reducedTownMotion.matches,player})){player.position.y=0;setCharacterPose(player,'file');campus.visit.oral();phase='campus-say';schoolLastModel=campus.active.sentence;bodyTools();dialogue(campus.active.name,campus.active.prompt||STAGE_LINES.turn);updateSpeakingControls();storyPromptReady=false;storyPromptKey='';}if(phase==='campus-result'&&!paused){const done=campus.tick(dt,{reduced:reducedTownMotion.matches,player});if(done&&!speechActive){campusAccepted();}}if(phase==='explore'&&!paused&&!speechActive&&!campus.foodSelecting&&!campus.pending){const target=lesson==='letters'&&campus.pairLeft&&campus.pairRight?campus.guide:campus.isMuseum||lesson==='cat'&&campus.catAsked?campus.nearest(player.position)?.s:campus.guided?campus.next():campus.guide;if(target&&player.position.distanceTo(target.point)<2.1&&campus.dismissed!==target.index){campus.arrival=(campus.arrival||0)+dt;if(campus.arrival>.28){campus.arrival=0;campusStart(target);}}else{campus.arrival=0;if(!target||player.position.distanceTo(target.point)>=2.1)campus.dismissed=null;}}if($('campusBar'))$('campusBar').hidden=phase!=='explore'||!!townView||!!npcTalk;}
function campusAccepted(){if(!campus?.active||phase!=='campus-result'||campus.time<STAGE_SECONDS||speechActive)return;const s=campus.active;schoolLastModel=s.sentence;if(lesson==='phonics'&&!phonicsFound.includes(s.word))phonicsFound.push(s.word);if(lesson==='body'&&bodyResults[s.word]){bodyResults[s.word].confirmed++;bodyResults[s.word].sentences.push(s.sentence);}campus.finish();campus.visit.next();if(lesson==='cat'&&!campus.catFound)campus.visit.phase='travel';setCharacterPose(player,'file');campus.result=false;player.position.y=0;bodyTools();if(lesson==='cat'&&campus.catFound){setCharacterPose(player,'joy');schoolLastModel='Yes, I can find the cat. It is '+s.where+'.';happyFeedback?.burst([player,s.model],{reduced:reducedTownMotion.matches});schoolShowTell();return;}if(campus.completed.size>=4){$('campusBar').hidden=true;beacon.visible=false;if(lesson==='body'){taskCamera.clear();happyFeedback?.burst([player],{reduced:reducedTownMotion.matches});}phase='rating';rating=helpCount>=3?30:helpCount?40:50;ratePanel();}else campusFree();}
function finishVoiceBallPickup(){
 if(phase!=='ball-pick-voice'||!campus?.active)return;
 livePractice.cancel();campus.active.voicePickup=true;phase='campus-say';bodyTools();campusBeginResult();
}
function campusBeginResult(){
 if(phase==='campus-say'&&lesson==='ball'&&campus?.active?.kind==='search'&&!campus.completed.size&&!campus.active.voicePickup){
   phase='ball-pick-voice';$('listening').hidden=true;document.body.classList.remove('speaking-turn');
   dialogue('Pick up the ball','Say “I pick up the ball.”');
   bodyTools('<button id="pickupNext">Pick up the ball</button>');$('pickupNext').onclick=finishVoiceBallPickup;
   return;
 }if(['comparison','letters'].includes(lesson)&&campus?.enabled){revisedAccept();return;}if(campus?.isCircle){circleAccept();return;}if(campus?.isMuseum){museumAccept();return;}if(lesson==='cat'&&campus?.active?.index===-1){stopSpeech();campus.active=null;campus.catAsked=true;campus.guided=true;campusFree();return;}if(!campus?.active||phase!=='campus-say')return;stopInput();closeModal();$('listening').hidden=true;$('playControls').hidden=true;document.body.classList.remove('speaking-turn');campus.visit.respond();phase='campus-result';setCharacterPose(player,'joy');campus.result=true;campus.showResult=true;campus.time=lesson==='cat'?STAGE_SECONDS-(campus.active.empty?1.35:3.6):0;if(lesson!=='cat'||!campus.active.empty){storyFestival?.cue(lesson,campus.active.model);happyFeedback?.burst([player,campus.active.model],{reduced:reducedTownMotion.matches});}dialogue(campus.active.name,STAGE_LINES.result);bodyTools('<button id="campusSkipResult">Skip animation</button>');$('campusSkipResult').onclick=()=>{if(phase==='campus-result'){stopSpeech();campus.time=STAGE_SECONDS;}};const response=lesson==='cat'?(campus.active.empty?'Let’s keep looking!':'You found the cat!'):campus.active.reply||(lesson==='wants'?(campus.active.word==='milk'?'Yes, please!':'No, thank you.'):STAGE_LINES.result);speak(response);taskCamera.select(campus.focus());}
function campusMarkNext(){if(!campus?.enabled)return;const target=campus.guided?campus.next():campus.guide;if(target){beacon.position.copy(target.point);beacon.visible=!campus.isMuseum;}for(const s of campus.stations){const active=campus.isMuseum?campus.available(s):lesson==='cat'?campus.catAsked&&campus.available(s):campus.guided&&s===target;s.ring.visible=false;if(s.searchMarker)s.searchMarker.visible=(campus.isMuseum||lesson==='cat')&&active;s.ring.material.color.setHex(active?0xffd44a:campus.completed.has(s.index)?0xa8d4a2:0xc8dfd5);}}
function campusTap(x,y){if(campus?.enabled&&['letters','comparison'].includes(lesson)&&revisedTap(x,y))return true;if(campus?.isCircle&&phase==='campus-task')return circlePick(x,y);if(phase==='campus-task')return campusContribute(x,y);if(townView||!storyFestival?.root.visible||phase!=='explore')return false;const r=renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1),camera);const scenicHit=ray.intersectObjects((storyFestival.venue.data.interactions||[]).map(p=>p.g),true)[0],stationHits=campus?.enabled?[...ray.intersectObject(campus.root,true),...(campus.guide?.g.visible?ray.intersectObject(campus.guide.g,true):[])]:[];if(scenicHit&&(!stationHits.length||scenicHit.distance<stationHits[0].distance)){const p=storyFestival.venue.data.interactions[scenicHit.object.userData.placePOI];if(p){storyInspect(p);return true;}}if(!campus?.enabled)return false;const s=campus.pick(ray);if(s){if(!campus.available(s)){campusInspectStation(s);return true;}if(campus.completed.has(s.index)){speak(CAMPUS_LINES.again);return true;}if(s.point.distanceTo(player.position)<4.6)campusStart(s);else campusTravel(s);return true;}const point=ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0),0),new THREE.Vector3());if(point&&storyFestival.canWalk(point.x,point.z)){const path=campusPath(player.position,point,(x,z)=>storyFestival.canWalk(x,z));if(path?.length)campusMove={path};return true;}return false;}

let scenicMove=null,guideDwell=0;
function campusInspectStation(s){const line=storyTell(lesson)?s.action:lesson===TRANSPORTATION.id?s.narration:lesson==='wants'?(s.index===0?PLACE_LINES.kitchen:s.index===1?PLACE_LINES.table:PLACE_LINES.family):lesson==='letters'?PLACE_LINES.flowers:lesson==='body'?PLACE_LINES.music:lesson==='comparison'?PLACE_LINES.stage:s.kind==='search'?PLACE_LINES.toys:PLACE_LINES.tree;dialogue(s.name,line);speak(line);}
function storyInspect(p){if(phase!=='explore')return;const show=()=>{const inspection={poi:p,time:0,voiceDone:false};storyFestival.inspection=inspection;$('guidePortrait').hidden=true;$('speakerName').textContent='EXPLORE';dialogue(p.name,p.line);speak(p.line,()=>inspection.voiceDone=true);inspection.focus={key:'look-'+p.name,point:p.g.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0,1,0)),approach:p.point,width:5,height:3,force:true,hold:true,subjects:[p.g]};taskCamera.select(inspection.focus);};if(player.position.distanceTo(p.point)<5){show();return;}const path=campusPath(player.position,p.point,(x,z)=>storyFestival.canWalk(x,z));if(path?.length){stopInput();campusMove=null;scenicMove={path,show,token:sessionToken};}else speak(CAMPUS_LINES.near);}
function tickScenicExploration(dt){if(!storyFestival?.root.visible||townView||phase!=='explore'){scenicMove=null;guideDwell=0;return;}if(document.hidden||!$('modalShade').hidden||npcTalk)return;if(scenicMove){const m=scenicMove;if(m.token!==sessionToken||Math.hypot(joy.x,joy.y)>.1||['a','s','d','arrowup','arrowdown','arrowleft','arrowright'].some(k=>keys.has(k))){scenicMove=null;return;}const target=m.path[0];if(!target){scenicMove=null;m.show();}else{const d=target.clone().sub(player.position);d.y=0;const length=d.length();if(length<.18)m.path.shift();else{d.normalize();const next=player.position.clone().addScaledVector(d,Math.min(7.5*dt,length));if(storyFestival.canWalk(next.x,next.z)){player.position.copy(next);player.rotation.y=Math.atan2(d.x,d.z);walkT+=dt*9;}else scenicMove=null;}}}}

let matArrangeMode=!!data.carriedToy;
function updateArrangeUI(){let b=$('arrangeBought');if(!b){b=document.createElement('button');b.id='arrangeBought';b.textContent='Arrange bought items';b.onclick=openOwnedMatItems;$('lifeActions')?.append(b);}b.hidden=townView!=='house';b.disabled=phase!=='town-free'||!!schoolWorld?.activity||!!npcTalk;let tools=$('matArrangeTools');if(!tools){tools=document.createElement('section');tools.id='matArrangeTools';tools.className='mat-arrange-tools';tools.innerHTML='<span id="matArrangeHint"></span><button id="matRotate">Rotate</button><button id="matReturn">Return to storage</button><button id="matArrangeDone">Done arranging</button>';$('lifeHUD').after(tools);$('matRotate').onclick=()=>{if(data.carriedToy){data.carriedTurn=(data.carriedTurn+Math.PI/2)%(Math.PI*2);save();syncToyPlay();}};$('matReturn').onclick=()=>{if(data.carriedToy){putAwayToy(data,data.carriedToy);save();syncToyPlay();}};$('matArrangeDone').onclick=()=>{if(data.carriedToy){putAwayToy(data,data.carriedToy);save();syncToyPlay();}matArrangeMode=false;updateArrangeUI();resize();};}if(!data.carriedToy&&matArrangeMode&&schoolMove?.placeItem)schoolMove=null;tools.hidden=townView!=='house'||!matArrangeMode;$('matArrangeHint').textContent=data.carriedToy?'Carrying '+SHOP_ITEMS.find(i=>i.id===data.carriedToy)?.name+' · tap a mint circle or a clear spot':'Tap a placed item to pick it up and move it.';$('matRotate').hidden=!data.carriedToy;$('matReturn').hidden=!data.carriedToy;}
function openOwnedMatItems(){if(townView!=='house'||phase!=='town-free')return;if(data.starterFurniture?.held){toast('Put down your furniture first.');return;}normalizeToyPlay(data);showModal('mat-items',closeHTML+'<h2 id="modalTitle">My bought items</h2><p>Carry an item, then tap a clear place on the playmat. Pick it up again to rearrange it. You can rotate it before placing.</p><div class="shop-grid">'+SHOP_ITEMS.filter(i=>data.ownedItems.includes(i.id)).map(i=>'<article class="shop-item"><div class="shop-item-picture">'+itemSVG(i.id)+'</div><h3>'+escapeHTML(i.name)+'</h3><button data-mat-carry="'+i.id+'" '+(data.carriedToy?'disabled':'')+'>'+(data.playmatToys.includes(i.id)?'Pick up':'Carry')+'</button></article>').join('')+'</div><button id="matEditExisting">Move items already on the mat</button>');wireClose();document.querySelectorAll('[data-mat-carry]').forEach(b=>b.onclick=()=>{const id=b.dataset.matCarry,ok=data.playmatToys.includes(id)?pickUpMatItem(data,id):takeShelfToy(data,id);if(!ok)return;if(data.equippedItem===id){data.equippedItem=null;attachAccessory(player,null);}matArrangeMode=true;closeModal();save();syncToyPlay();speak(ITEM_LINES.carry);updateArrangeUI();resize();});$('matEditExisting').onclick=()=>{matArrangeMode=true;closeModal();updateArrangeUI();resize();};}
function requestMatPlacement(p){if(!canPlaceMatItem(data,data.carriedToy,p.x,p.z,data.carriedTurn)){toast(ITEM_LINES.blocked);speak(ITEM_LINES.blocked);return;}const id=data.carriedToy;if(player.position.distanceTo(p)<3){commitMatPlacement({id,x:p.x,z:p.z});return;}const path=houseRoute([player.position.x,player.position.z],[p.x,p.z],townWorld.houseObstacles);if(!path){speak(ITEM_LINES.blocked);return;}schoolMove={kind:'house',to:new THREE.Vector3(path[0][0],0,path[0][1]),waypoints:path.slice(1),placeItem:{id,x:p.x,z:p.z}};}
function commitMatPlacement(p){if(!placeMatToy(data,p)){toast(ITEM_LINES.blocked);return;}refillNeed('happiness',15);schoolMove=null;schoolWorld?.cancel(player);matArrangeMode=false;save();syncToyPlay();const candidates=[];for(let radius=.7;radius<12;radius+=.5)for(let i=0;i<24;i++){const angle=i*Math.PI/12;candidates.push([p.x+Math.cos(angle)*radius,p.z+Math.sin(angle)*radius]);}const exit=candidates.find(([x,z])=>[[0,0],[.35,0],[-.35,0],[0,.35],[0,-.35]].every(([dx,dz])=>townWorld.canWalk(x+dx,z+dz,'house')));if(exit)player.position.set(exit[0],0,exit[1]);stopInput();phase='town-free';speak(ITEM_LINES.placed);updateArrangeUI();resize();}

function campusGuideTo(s){if(lesson==='wants'||lesson===KITE_KING.id||!campus?.guide)return;const g=campus.guide.g;for(const dx of[-3,3]){const p=s.point.clone().add(new THREE.Vector3(dx,0,0));if(!storyFestival.canWalk(p.x,p.z))continue;const path=campusPath(g.position,p,(x,z)=>storyFestival.canWalk(x,z));if(path?.length){campus.guideMove=path;break;}}}

function soundThenCampus(s){if(!campus?.enabled)return;const token=sessionToken;bodyTools();speak('Listen to the starting sound. Then watch the surprise.',()=>{if(token!==sessionToken||!campus?.enabled)return;const played=playPhonicsClip(s.letter);if(played&&phonicsAudio){const audio=phonicsAudio,done=audio.onended,fail=audio.onerror;let resumed=false;const resume=()=>{if(resumed)return;resumed=true;if(token===sessionToken&&campus?.enabled&&phase==='explore')campusAct(s);};audio.onended=()=>{done?.();resume();};audio.onerror=()=>{fail?.();resume();};}else campusAct(s);});}

$('storyMenuButton').onclick=()=>{
 const open=$('storyOptions').hidden;$('storyOptions').hidden=!open;
 $('storyMenuButton').setAttribute('aria-expanded',String(open));
};
document.querySelectorAll('[data-story-control]').forEach(button=>button.onclick=()=>{
 $('storyOptions').hidden=true;$('storyMenuButton').setAttribute('aria-expanded','false');
 $(button.dataset.storyControl)?.click();
});
$('storyWalkButton').onclick=()=>{if(typeof campus!=='undefined'&&campus?.enabled&&phase==='explore')(lesson==='letters'&&campus.pairLeft&&campus.pairRight?campusTravel(campus.guide):$('campusNextSpot')?.click());else $('schoolTogether')?.click();};

var museumSounds=new MuseumSounds();
function museumFree(initial=false){
 const c=campus;if(!c?.isMuseum)return;c.guided=true;c.visit.phase='travel';c.pending=null;c.active=null;
 phase='explore';stopInput();campusMove=null;taskCamera.clear();clearLearningTray();bodyTools();
 $('listening').hidden=true;$('parentDot').hidden=true;$('playControls').hidden=false;$('targetLabel').hidden=true;
 document.body.classList.remove('speaking-turn');beacon.visible=false;
 dialogue('Transportation Museum',initial?MUSEUM_WELCOME:'Choose another covered exhibit. Walk to any yellow spot.');
 campusMarkNext();campusUI();if(initial)speak('Welcome to our transportation museum.');resize();
}
function museumStart(s){
 if(!s||s.point.distanceTo(player.position)>4.6||!campus.available(s)||campus.active||!schoolStoryGate())return;
 const c=campus,token=sessionToken;c.active=s;c.pending=null;c.time=0;c.showResult=false;c.museumStage='guess';
 s.sentence='This is '+(/^[aeiou]/i.test(s.word)?'an ':'a ')+s.word+'.';phase='campus-instruction';stopInput();stopSpeech();bodyTools();
 $('listening').hidden=true;$('playControls').hidden=true;beacon.visible=false;
 taskCamera.select(c.focus());dialogue(s.name,s.clue);
 const beginClue=()=>{if(campus!==c||sessionToken!==token||c.active!==s||phase!=='campus-instruction')return;const clue=s.clue.match(/[^.!?]+[.!?]?/g)?.map(line=>line.trim()).filter(line=>line&&!line.endsWith('?')).at(-1);const ready=()=>{if(campus!==c||sessionToken!==token||c.active!==s||phase!=='campus-instruction')return;
  phase='campus-say';schoolLastModel=s.sentence;updateSpeakingControls();storyPromptKey=schoolTaskKey();storyPromptReady=true;
  bodyTools('<button id="museumSound">Hear transport sound</button>');$('museumSound').onclick=()=>museumSounds.play(s.sound,sound);resize();
 };if(clue)speak(clue,ready);else ready();};museumSounds.play(s.sound,sound);setTimeout(beginClue,sound?1050:0);resize();
}
function museumAccept(){
 const c=campus,s=c?.active;if(!s||phase!=='campus-say')return;stopSpeech();stopInput();bodyTools();
 $('listening').hidden=true;document.body.classList.remove('speaking-turn');
 if(c.museumStage==='guess'){
  c.museumStage='describe';s.sentence=s.description;c.time=0;c.showResult=false;phase='campus-action';
  dialogue(s.name,'The cloth is lifting. Watch it move!');
 }else{
  c.showResult=true;c.time=STAGE_SECONDS-1.5;c.visit.phase='oral';c.visit.respond();phase='campus-result';
  setCharacterPose(player,'joy');happyFeedback?.burst([player,s.model],{reduced:reducedTownMotion.matches});
  dialogue('Lovely describing!','Choose another yellow spot.');
 }
 taskCamera.select(c.focus());resize();
}

for(const [id,ratio]of[['storyZoomOut',1.12],['storyZoomIn',.89]])$(id).onclick=()=>{cameraOrbit.manual=true;autoCamera.manual();taskCamera.manual();cameraOrbit.zoom=THREE.MathUtils.clamp(cameraOrbit.zoom*ratio,.55,1.8);$('storyOptions').hidden=true;$('storyMenuButton').setAttribute('aria-expanded','false');};

function circleFree(initial=false){
 const c=campus;c.guided=true;c.visit.phase='travel';c.active=null;c.pending=null;circleReset(c);
 const students=c.classroom.students;students[0].position.set(-4,0,-4.8);students[1].position.set(4,0,-4.8);rosita.visible=false;
 if(initial){player.position.set(0,0,4.5);player.rotation.y=Math.PI;}
 phase='explore';stopInput();bodyTools();$('listening').hidden=true;$('playControls').hidden=false;document.body.classList.remove('speaking-turn');
 campusMarkNext();campusUI();dialogue('Stationery Club',initial?'Three friends are sharing stationery in their classroom. Take turns with your pencil cases.':'Lovely sharing! Now it is the next friend’s turn.');
 if(initial)speak('Take turns with your pencil cases.');resize();
}
function circleShowChoices(){const pc=campus.classroom.cases[2],words=[...pc.items.keys()];pc.lid.rotation.x=-1.45;bodyTools('<div class="food-picture-grid" aria-label="Choose stationery">'+words.map((w,i)=>'<button id="circleSupply'+i+'" type="button">'+(typeof wordPicture==='function'?wordPicture(w):'')+'<strong>'+w+'</strong></button>').join('')+'</div>');words.forEach((w,i)=>$('circleSupply'+i).onclick=()=>circleChoose(w));}
function circleStart(s){
 const c=campus;if(!s||s.isGuide||c.active||s.index!==c.completed.size||s.point.distanceTo(player.position)>4.6)return;
 c.active=s;c.circleTime=0;c.circleStage=s.speaker==='player'?'choose':'peer';stopInput();stopSpeech();bodyTools();beacon.visible=false;$('playControls').hidden=true;$('listening').hidden=true;
 if(s.speaker==='player'){phase='campus-task';dialogue('Your turn','Choose one thing from your pencil case. Ask your friends if they have it.');speak('Choose one thing from your pencil case.');circleShowChoices();}
 else{phase='circle-demo';c.circleAction={kind:'peer',word:s.word,items:[{case:s.speaker==='A'?0:1}]};dialogue(s.name,'Watch your friend open the pencil case.');}
 taskCamera.select(storyTaskFocus());resize();
}
function circlePick(x,y){
 if(!campus?.isCircle||phase!=='campus-task'||speechActive)return false;
 const r=renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1),camera);
 const hit=ray.intersectObject(campus.classroom.cases[2].g,true).find(h=>h.object.userData.schoolSupply);if(!hit)return true;
 circleChoose(hit.object.userData.schoolSupply);return true;
}
function circleChoose(word){
 const c=campus,s=c?.active;if(!c?.isCircle||phase!=='campus-task'||!s||speechActive)return false;
 if(c.stations.some(t=>c.completed.has(t.index)&&t.word===word)){speak('Choose a different one.');return false;}
 if(s.speaker!=='player'&&word!==s.word){speak('Look for the '+s.word+'.');return false;}
 if(s.speaker==='player'){const old=s.word;s.word=word;for(const future of c.stations)if(future.index>s.index&&future.word===word)future.word=old;}
 c.circleStage='take';c.circleTime=0;c.circleAction={kind:'take',word,items:[{case:2}]};phase='circle-demo';bodyTools();return true;
}
function circleTick(dt,paused){
 const c=campus;if(!['circle-demo','circle-response'].includes(phase))return false;if(paused||speechActive)return true;
 c.circleTime+=dt;circleAnimate(c,Math.min(1,c.circleTime/1.25),player,reducedTownMotion.matches);
 if(c.circleTime<1.4)return true;
 const s=c.active,token=sessionToken;
 if(phase==='circle-response'){
  if(!c.circleReply){c.circleReply=true;speak(s.speaker==='player'?'I have it. This is my '+s.word+'.':'Lovely sharing! Now it is the next friend’s turn.',()=>{if(campus!==c||sessionToken!==token)return;circleFinish();});}return true;
 }
 if(c.circleStage==='peer'){
  phase='campus-task';circleShowChoices();dialogue(s.name,'Find the same thing in your pencil case and take it out.');speak('Do you have a '+s.word+'?');
 }else{
  phase='campus-say';s.sentence=s.speaker==='player'?'Do you have a '+s.word+'?':'I have it. This is my '+s.word+'.';schoolLastModel=s.sentence;
  dialogue(s.name,s.speaker==='player'?'Ask your friends.':'Tell your friend what you have.');updateSpeakingControls();
 }
 resize();return true;
}
function circleAccept(){
 const c=campus,s=c?.active;if(!s||phase!=='campus-say')return;stopSpeech();stopInput();$('listening').hidden=true;document.body.classList.remove('speaking-turn');
 c.circleReply=false;c.circleTime=0;c.circleStage='response';phase='circle-response';
 c.circleAction={kind:'response',word:s.word,items:s.speaker==='player'?[{case:0},{case:1}]:[{case:2}]};happyFeedback?.burst([player,...c.classroom.students],{reduced:reducedTownMotion.matches});
}
function circleFinish(){
 const c=campus,s=c.active;c.completed.add(s.index);schoolLastModel=s.sentence;setCharacterPose(player,'file');
 if(c.completed.size===3){c.active=null;phase='rating';rating=helpCount>=3?30:helpCount?40:50;ratePanel();}else circleFree();
}

$('frontStorySettings').onclick=openStoryPlan;
function revisedFree(initial=false){
 const c=campus;c.guided=true;c.visit.phase='travel';c.active=null;stopInput();taskCamera.clear();bodyTools();$('listening').hidden=true;document.body.classList.remove('speaking-turn');
 if(lesson==='comparison'){
  if(initial){c.showStage='invite';player.position.set(0,.56,8);player.rotation.y=Math.PI;setCharacterPose(player,'sit');rosita.position.set(6,0,-12);rosita.visible=true;phase='show-invite';$('playControls').hidden=true;beacon.visible=false;dialogue('A magical show','Who would like to come on stage and help?');speak(MAGIC_LINES[0]+' '+MAGIC_LINES[1]);bodyTools('<button id="raiseHand" class="primary">Raise my hand</button>');$('raiseHand').onclick=()=>{if(phase!=='show-invite')return;stopSpeech();setCharacterPose(player,'file');player.userData.arms?.forEach(a=>a.rotation.x=-2.5);c.showTime=0;c.showStage='walk';phase='show-walk';bodyTools();speak(MAGIC_LINES[2]);};}
  else magicAct();
 }else{phase='explore';$('playControls').hidden=false;if(lesson==='body'){if(initial)c.visit.begin();rosita.visible=false;const target=c.next();if(target){c.stations.forEach(s=>{if(s.index%2===target.index%2)s.g.visible=s===target;});beacon.position.copy(target.point);beacon.visible=true;}dialogue('Bert and Ernie','Approach the yellow spot and follow the red arrow.');speak('Look at the red arrow on our friend. Then have a try with your voice.');}
 else{c.pairLeft=null;c.pairRight=null;const target=c.next();beacon.visible=false;dialogue('Letter Garden','Find '+target.word+'. Bring the object to its word card.');speak('Bring the '+target.word+' to its word card.');}}resize();
}
function revisedStart(s){
 const c=campus;if(lesson==='comparison')return;
 if(lesson==='letters'){if(s?.isGuide&&s.point.distanceTo(player.position)<4.6&&c.pairLeft&&c.pairRight){c.active=c.next();phase='campus-say';c.active.sentence='I found '+(['apple','ant'].includes(c.active.word)?'an ':'a ')+c.active.word+'.';schoolLastModel=c.active.sentence;happyFeedback?.burst([player,rosita],{reduced:reducedTownMotion.matches});dialogue('A lovely pair!','Tell our host what you found.');updateSpeakingControls();}return;}
 if(!s||s.isGuide||c.active||s!==c.next()||s.point.distanceTo(player.position)>4.6||!c.visit.arrive(s.index))return;c.visit.invite();c.visit.act();c.active=s;c.time=0;c.showResult=false;phase='campus-action';stopInput();bodyTools();beacon.visible=false;$('playControls').hidden=true;taskCamera.select(c.focus());dialogue(s.name,'Look where the red arrow points, then try the sentence.');speak('Look at the red arrow.');
}
function magicAct(){const c=campus,s=c.next();c.active=s;c.time=0;c.showStage='act';phase='show-act';c.stations.forEach(t=>t.g.visible=t===s);beacon.visible=false;taskCamera.select(storyTaskFocus());dialogue('Watch the magic!',s.act==='weight'?'The elephant gently lifts the cat.':'Watch both animals carefully.');}
function revisedTick(dt,paused){
 if(!campus?.enabled||lesson!=='comparison'||!['show-walk','show-act','show-dance'].includes(phase))return false;if(paused||speechActive)return true;const c=campus;c.showTime=(c.showTime||0)+dt;
 if(phase==='show-walk'){const u=Math.min(1,c.showTime/3),v=u<.45?u/.45:(u-.45)/.55;player.position.set(u<.45?0:-5*v,0,u<.45?8-8*v:-10*v);if(u===1){setCharacterPose(player,'file');magicAct();}return true;}
 if(phase==='show-act'){if(c.tick(dt,{player,reduced:reducedTownMotion.matches})){phase='campus-say';dialogue(c.active.question,'Have a try out loud.');updateSpeakingControls();}return true;}
 for(const e of storyFestival.venue.data.audience||[])e.arms?.forEach((a,i)=>{a.rotation.x=-.7;a.rotation.z=(i?1:-1)*(.2+Math.sin(c.showTime*8)*.12);});setCharacterPose(player,'joy');if(c.favourite)poseFriendlyDance(c.favourite,Math.min(1,c.showTime/4),reducedTownMotion.matches);poseFriendlyDance(player,Math.min(1,c.showTime/4),reducedTownMotion.matches,{actor:true});if(c.showTime>4){if(c.favourite)resetStagePose(c.favourite);setCharacterPose(player,'file');player.userData.arms?.forEach(a=>a.rotation.set(0,0,0));player.userData.legs?.forEach(a=>a.rotation.set(0,0,0));phase='rating';ratePanel();}return true;
}
function revisedAccept(){const c=campus;if(phase!=='campus-say'||!c.active)return;stopSpeech();$('listening').hidden=true;document.body.classList.remove('speaking-turn');schoolLastModel=c.active.sentence;
 if(lesson==='letters'){const s=c.active;c.completed.add(s.index);c.pairRight?.removeFromParent();c.pairLeft=null;c.pairRight=null;c.carriedNodes=[];s.model.visible=false;c.active=null;if(c.completed.size===4){phase='rating';ratePanel();}else revisedFree();return;}
 c.finish();setCharacterPose(player,'joy');happyFeedback?.burst([player,rosita],{reduced:reducedTownMotion.matches});if(c.completed.size===2){phase='show-favourite';bodyTools();c.favourites=[];c.stations.forEach(s=>{s.g.visible=true;const animals=s.model.contrast.actors;animals.forEach((a,i)=>{a.updateWorldMatrix(true,true);const m=a.clone(true);m.userData.voiceName=s.words[i];m.position.set((c.favourites.length-1.5)*3,0,-6);m.rotation.set(0,0,0);c.root.add(m);c.favourites.push(m);});s.g.visible=false;});dialogue('Choose a favourite','Tap one of the four animals, then dance together!');speak(MAGIC_LINES[3]);}else revisedFree();
}
function danceWithFavourite(animal){
 if(phase!=='show-favourite'||!animal)return;
 livePractice.cancel();stopSpeech();const c=campus;
 c.favourite=animal;animal.position.copy(player.position).add(new THREE.Vector3(2,0,0));
 c.favourites.forEach(m=>m.visible=m===animal);c.showTime=0;
 storyFestival?.cue?.('comparison',animal);phase='show-dance';
}
function revisedTap(x,y){const c=campus,r=renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1),camera);
 if(lesson==='comparison'&&phase==='show-favourite'){const hit=ray.intersectObjects(c.favourites,true)[0];if(!hit)return true;const animal=c.favourites.find(m=>{for(let n=hit.object;n;n=n.parent)if(n===m)return true;return false;});danceWithFavourite(animal);return true;}
 if(lesson!=='letters'||phase!=='explore')return false;
 const hit=ray.intersectObject(c.root,true).find(h=>{for(let a=h.object;a;a=a.parent)if(!a.visible)return false;for(let n=h.object;n;n=n.parent)if(n.userData.pairWord)return true;return false;});if(!hit)return false;let n=hit.object;while(n&&!n.userData.pairWord)n=n.parent;const s=c.next();if(n.userData.pairWord!==s.word){speak('Look for the '+s.word+'.');return true;}const point=n.getWorldPosition(new THREE.Vector3());if(player.position.distanceTo(point)>4.5){speak('Walk a little closer to pick it up.');return true;}
 const kind=n.userData.pairKind;if(kind==='card'){if(!c.pairRight)return true;c.active=s;c.pairLeft=s.g.pairCard;c.pairLeft.userData.revealPicture?.();if(typeof storyFestival!=='undefined')storyFestival?.cue?.('letters',c.pairLeft);s.sentence='I found '+(['apple','ant'].includes(s.word)?'an ':'a ')+s.word+'.';schoolLastModel=s.sentence;phase='campus-say';beacon.visible=false;happyFeedback?.burst([player],{reduced:reducedTownMotion.matches});dialogue('A lovely match!','Tell us what you brought.');updateSpeakingControls();return true;}if(c.pairRight)return true;const hand=player.userData.arms?.[0]||player;n.userData.savedParent=n.parent;hand.attach(n);n.position.set(-.1,-.55,.35);n.scale.setScalar(.55);c.pairRight=n;c.carriedNodes=[n];beacon.position.copy(s.point);beacon.visible=true;dialogue('Find its word card','Bring the object to its matching word card.');speak('Bring the '+s.word+' to its word card.');return true;
}

function boundHomeView(){clampHouseCamera(cameraGoal);clampHouseCamera(lookGoal,.60);const ceiling=townWorld?.house.getObjectByName('house ceiling');if(ceiling)ceiling.visible=true;}

function phonicsPlan(fromTitle=false){showModal('safari-plan',`${closeHTML}<div class="eyebrow">SOUND SAFARI · THE LETTER LOOKOUT</div><h2 id="modalTitle">Meet, match, show and tell</h2><p>Watch a short conversation about A and B. Connect four pictures to their words, then choose one picture to hold and describe.</p><p>Apple, ant, ball and butterfly. No walking chores or matching countdown.</p><button id="playNewSafari" class="primary">Play the Letter Lookout</button><button id="safariSoundSettings" class="secondary">Parent sound settings</button>`);wireClose();$('playNewSafari').onclick=()=>{if(!selected){closeModal();friends();return;}beginPhonics();};$('safariSoundSettings').onclick=()=>phonicsPlanLegacy(fromTitle);}

// This optional town attraction never completes a story, changes XP, or resets a save.
function openVideoGallery(){
 if(videoGallerySession||townView!=='town')return;clearTownCommunity();stopSpeech();stopInput();schoolRiding=false;schoolMove=null;campusMove=null;clearTownHUD();$('lifeHUD').hidden=true;$('quest').hidden=true;$('listening').hidden=true;$('targetLabel').hidden=true;$('sceneTools').hidden=true;$('playControls').hidden=false;$('actionButton').hidden=true;
 if(!videoGallery)videoGallery=new VideoGallery(scene,{puppet,orb,cube,cyl,rod,fur});videoGallery.enter(player);videoGallerySession={view:{fov:camera.fov,zoom:camera.zoom},place:townPlaces.find(p=>p.id==='video-gallery')};townView='gallery';phase='video-gallery';camera.fov=55;camera.zoom=1;camera.updateProjectionMatrix();Object.assign(cameraOrbit,{yaw:0,pitch:0,zoom:1,manual:false});document.body.classList.add('in-video-gallery');$('galleryToolbar').hidden=false;lookGoal.set(0,3.3,-6);lookCurrent.copy(lookGoal);cameraGoal.set(2.4,6.7,16);camera.position.copy(cameraGoal);camera.lookAt(lookGoal);if(audioUnlocked)music.start('front');resize();
}
function stopVideoGallery(){if(!videoGallerySession)return;videoGallery.exit();camera.fov=videoGallerySession.view.fov;camera.zoom=videoGallerySession.view.zoom;camera.updateProjectionMatrix();videoGallerySession=null;$('galleryToolbar').hidden=true;document.body.classList.remove('in-video-gallery');$('actionButton').hidden=false;}
function leaveVideoGallery(){if(!videoGallerySession)return;const p=videoGallerySession.place;stopVideoGallery();townView='gallery';showTownView('town',[p.x,p.doorZ+1]);if(audioUnlocked)music.start('game');}
function tickVideoGallery(dt,t){
 const paused=document.hidden||!$('modalShade').hidden;schoolTickAt=performance.now();
 if(!paused){const mx=(keys.has('arrowright')||keys.has('d')?1:0)-(keys.has('arrowleft')||keys.has('a')?1:0)+joy.x,mz=(keys.has('arrowdown')||keys.has('s')?1:0)-(keys.has('arrowup')?1:0)+joy.y;const d=new THREE.Vector3(mx,0,mz);if(d.lengthSq()>.02){d.normalize().multiplyScalar(5*dt);const x=player.position.x+d.x,z=player.position.z+d.z;if(videoGallery.canWalk(x,player.position.z))player.position.x=x;if(videoGallery.canWalk(player.position.x,z))player.position.z=z;player.rotation.y=Math.atan2(d.x,d.z);updateCharacter(player,t,true);}else updateCharacter(player,t,false);}
 const shot=videoGallery.tick(dt,{paused,reduced:reducedTownMotion.matches});$('galleryFilmTitle').textContent=shot.title;$('galleryFilmTime').textContent=Math.floor(videoGallery.time)+' / '+SCHOOL_FILM_DURATION+' s';$('galleryFilmProgress').value=videoGallery.time;$('galleryPause').textContent=videoGallery.ended?'Replay':videoGallery.playing?'Pause':'Play';
 lookGoal.set(player.position.x*.2,3.3,player.position.z-16.5);cameraGoal.set(player.position.x+2.4,6.7,player.position.z+5.5);applyCameraOrbit(cameraGoal,lookGoal,cameraOrbit);cameraGoal.x=THREE.MathUtils.clamp(cameraGoal.x,-17.4,17.4);cameraGoal.y=THREE.MathUtils.clamp(cameraGoal.y,1.4,10.4);cameraGoal.z=THREE.MathUtils.clamp(cameraGoal.z,-15.4,18.4);camera.position.copy(cameraGoal);lookCurrent.copy(lookGoal);camera.lookAt(lookCurrent);camera.updateMatrixWorld(true);videoGallery.draw(renderer);graphics?.update('house',player);renderer.render(scene,camera);
}
$('galleryPause').onclick=()=>{if(!videoGallerySession)return;if(videoGallery.ended)videoGallery.replay();else videoGallery.playing=!videoGallery.playing;};
$('galleryReplay').onclick=()=>videoGallery?.replay();
$('galleryExit').onclick=leaveVideoGallery;
$('gallerySource').href=SCHOOL_FILM_SOURCE;
