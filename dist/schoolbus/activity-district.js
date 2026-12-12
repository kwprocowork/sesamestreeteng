import {finishActivityDepth} from './scene-depth.js?v=151';
import {finishEpisodeGround,addGroundStructure} from './ground-materials.js?v=151';
import {magicRoom,gardenRoom} from './learning-revision.js?v=151';
import {buildCircleClassroom,CIRCLE_ID} from './stationery-circle.js?v=104';
import {buildTransportExhibition} from './transport-exhibition.js?v=104';
import {campusPath} from './campus-navigation.js?v=104';
import {SchoolTHREE as THREE} from './core.js?v=104';
import {DISTRICTS,DEFAULT_DISTRICT} from '../activity-districts.js?v=148';
import {WEATHER} from '../weather.js?v=145';
import {buildWeatherGarden} from './weather-garden.js?v=145';
import {KITE_KING} from '../kite-and-king.js?v=148';
import {buildKiteMeadow} from './kite-meadow.js?v=148';
import {artDirectEpisode} from './episode-art.js?v=140';
import {buildThemedPlace} from './themed-places.js?v=140';
export function createActivityDistrict(parent,id,kit,{title}={}){const profile={...(DISTRICTS[id]||DEFAULT_DISTRICT)};if(title)profile.title=title;const root=new THREE.Group();root.name=profile.title;parent.add(root);const data=id===KITE_KING.id?buildKiteMeadow(root,kit):id===WEATHER.id?buildWeatherGarden(root,kit):id==='comparison'?magicRoom(root,kit):id==='letters'?gardenRoom(root,kit):id===CIRCLE_ID?buildCircleClassroom(root,kit):id==='mac-e5ffd6e65424dd64'?buildTransportExhibition(root,kit):buildThemedPlace(root,id,kit,profile),obstacles=[];finishEpisodeGround(data);addGroundStructure(root,data);artDirectEpisode(root,id,data);finishActivityDepth(root,id,data);root.updateMatrixWorld(true);root.traverse(m=>{if(!m.isMesh||!m.visible||m.userData.sceneryOnly)return;const b=new THREE.Box3().setFromObject(m),s=b.getSize(new THREE.Vector3());if(b.min.y<1.5&&b.max.y>.6&&s.y>.6&&Math.max(s.x,s.z)<100)obstacles.push(b);});for(const b of data.noWalk||[])obstacles.push(new THREE.Box3(new THREE.Vector3(b[0],-1,b[2]),new THREE.Vector3(b[1],.3,b[3])));const walk=(x,z)=>x>data.bounds.min.x+1&&x<data.bounds.max.x-1&&z>data.bounds.min.z+1&&z<data.bounds.max.z-1&&!obstacles.some(b=>x>b.min.x-.25&&x<b.max.x+.25&&z>b.min.z-.25&&z<b.max.z+.25);const start=new THREE.Vector3(0,0,5);for(const poi of data.interactions){if(walk(poi.point.x,poi.point.z)&&campusPath(start,poi.point,walk))continue;let found=false;for(let radius=2;radius<=12&&!found;radius+=2)for(let i=0;i<16&&!found;i++){const p=poi.point.clone().add(new THREE.Vector3(Math.sin(i*Math.PI/8)*radius,0,Math.cos(i*Math.PI/8)*radius));if(walk(p.x,p.z)&&campusPath(start,p,walk)){poi.point.copy(p);found=true;}}}return {root,data,profile,obstacles,plaza:data.floor,cast:[],bounds:data.bounds};}
