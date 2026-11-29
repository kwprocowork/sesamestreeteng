import {SchoolTHREE as THREE} from './core.js?v=83z';
const localBounds=new WeakMap();
// Box3.updateWorldMatrix does not refresh attached SkinnedMesh bind inverses. Refresh
// the source rig first, or its last world translation can be counted twice in a camera fit.
export function refreshSkinnedBounds(root){root.updateMatrixWorld(true);root.traverse(o=>{if(o.isSkinnedMesh)o.computeBoundingBox();});}
export function actorBounds(root){let local=localBounds.get(root);if(!local){refreshSkinnedBounds(root);local=new THREE.Box3().setFromObject(root).applyMatrix4(root.matrixWorld.clone().invert());local.expandByScalar(.12);local.max.y+=.2;localBounds.set(root,local);}root.updateMatrixWorld(true);return local.clone().applyMatrix4(root.matrixWorld);}
