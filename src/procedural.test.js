import {test} from 'node:test';
import assert from 'node:assert/strict';
import {seeded,spineLayout} from './procedural.js';
test('procedural random is stable and bounded',()=>{
 const a=seeded(2),b=seeded(2),c=seeded(3);
 const vals=Array.from({length:100},()=>a());assert.deepEqual(vals,Array.from({length:100},()=>b()));
 assert.notDeepEqual(vals,Array.from({length:100},()=>c()));
 assert(vals.every(v=>v>=0&&v<1));
});
test('generated books fit each shelf without overlap and vary between shelves',()=>{
 for(const width of [1.21,1.3,2.1])for(const seed of [1,2,201,993]){
  const books=spineLayout(width,seed);assert(books.length>5);
  let end=-width/2;for(const b of books){assert(b.x-b.w/2>=end-1e-8);assert(b.x+b.w/2<=width/2);assert(b.h>=.2&&b.h<=.355);end=b.x+b.w/2}
  assert.deepEqual(books,spineLayout(width,seed));assert.notDeepEqual(books,spineLayout(width,seed+1));
 }
});
