import {test} from 'node:test';import assert from 'node:assert/strict';import {globeFrame} from './globe-motion.js';
test('levitating globe rotates smoothly and pauses without jumping',()=>{
 let a=globeFrame(0,.05),b=globeFrame(a.elapsed,.05);
 assert.ok(b.angle>a.angle);assert.ok(b.height!==a.height);assert.deepEqual(globeFrame(b.elapsed,.05,false),b);
 for(let i=0;i<200;i++)b=globeFrame(b.elapsed,.06);
 assert.ok(b.height>=1.445&&b.height<=1.535);assert.ok(b.angle>=0&&b.angle<2*Math.PI);
});
