import {test} from 'node:test';
import assert from 'node:assert/strict';
import {SAMURAI_HOME,samuraiStep} from './samurai.js';
import {blocked,doors,route} from './navigation.js';
import {RANGE_PORTAL} from './basement.js';
const open=doors.map(()=>1);
test('samurai starts in the lounge with an accessible route to the office',()=>{
 assert.equal(blocked(...SAMURAI_HOME,.28),false);
 assert.ok(route(SAMURAI_HOME,[.4,7.1]).length);
 assert.ok(route(SAMURAI_HOME,[.4,4.8]).length);
});
test('samurai steering moves along normalized axes and stops for furniture, doors and occupants',()=>{
 const p=SAMURAI_HOME;
 assert.ok(samuraiStep(p,0,-1,open)[1]<p[1]);
 assert.ok(samuraiStep(p,1,0,open)[0]>p[0]);
 assert.ok(Math.abs(Math.hypot(...samuraiStep(p,1,1,open).map((v,i)=>v-p[i]))-1.85*.06)<1e-8);
 let p2=[2.35,8.21];for(let i=0;i<30;i++)p2=samuraiStep(p2,1,0,open);
 assert.ok(p2[0]<2.66);
 assert.deepEqual(samuraiStep(p,0,-1,open,[[p[0],p[1]-.35]]),p);
 assert.deepEqual(samuraiStep([.4,5.85],0,-1,doors.map(()=>0)),[.4,5.85]);
 const edge=[RANGE_PORTAL.x-.4,RANGE_PORTAL.z];
 assert.equal(samuraiStep(edge,1,0,open)[0],edge[0]);
});
