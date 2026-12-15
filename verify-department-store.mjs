import assert from 'node:assert/strict';
import fs from 'node:fs';
import {SHOP_ITEMS as items} from './dist/shop.js';
import {productGroups,departments} from './dist/department-store.js';
const state={stickers:3,ownedItems:[items[0].id]};
const groups=(section,filter='all')=>productGroups(items,section,filter,state);
const all=departments.slice(1).flatMap(([key])=>{
 const products=groups(key).flat();
 assert(products.length);
 console.log(key,products.length);
 return products.map(i=>i.id);
});
assert.equal(new Set(all).size,items.length);
assert.equal(all.length,299);
assert.equal(groups('all').length,89);
assert.deepEqual(groups('all','owned').flat(),[items[0]]);
assert.deepEqual(groups('all','available').flat(),items.filter(i=>i.price<=3&&i!==items[0]));
for(const id of all)assert.equal(fs.readFileSync('dist/assets/products/'+id+'.webp').toString('ascii',8,12),'WEBP');
