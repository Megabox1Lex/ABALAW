import {test} from 'node:test';import assert from 'node:assert/strict';import {planIdle} from './idle.js';
test('idle pair converses face to face; other idle agents choose unique activities',()=>{const r=planIdle(['a','b','c','d','e'].map(id=>({id,status:'idle'})));assert.equal(r.a.kind,'chat');assert.equal(r.b.kind,'chat');assert.equal(r.a.yaw,-r.b.yaw);assert.deepEqual(new Set([r.c.kind,r.d.kind,r.e.kind]),new Set(['coffee','reading','lounge']))});
test('working and unknown never assigned decorative idle interaction',()=>{const r=planIdle([{id:'a',status:'working'},{id:'b',status:'unknown'},{id:'c',status:'completed'}]);assert.equal(Object.keys(r).length,1);assert.ok(r.c.kind!=='chat')});
test('activities rotate across cycles without fabricating statuses',()=>{const agents=[{id:'a',status:'idle'},{id:'b',status:'idle'},{id:'c',status:'idle'}];assert.notDeepEqual(planIdle(agents,0),planIdle(agents,1));assert.equal(agents[0].status,'idle')});

import {planDeskFirst,DESK_PERIOD_SECONDS,DESK_CYCLE_SECONDS} from './idle.js';
test('desk-first animation defaults to sitting and permits only occasional breaks',()=>{
 const agents=['lex','iris','themis','chronos','athena'].map(id=>({id,status:'idle'}));
 assert.deepEqual(planDeskFirst(agents,0),{});
 assert.deepEqual(planDeskFirst(agents,DESK_PERIOD_SECONDS-.1),{});
 assert.ok(Object.keys(planDeskFirst(agents,DESK_PERIOD_SECONDS)).length<=2);
 assert.deepEqual(planDeskFirst(agents,DESK_CYCLE_SECONDS),{});
 let offDesk=0;for(let s=0;s<DESK_CYCLE_SECONDS;s++)offDesk+=Object.keys(planDeskFirst(agents,s)).length;
 assert.ok(offDesk/(agents.length*DESK_CYCLE_SECONDS)<.15);
});
test('working, pending and unknown agents are never marked for breaks and verified status is untouched',()=>{
 const agents=[{id:'a',status:'working'},{id:'b',status:'waiting'},{id:'c',status:'unknown'},{id:'d',status:'completed'},{id:'e',status:'idle'}];
 const original=JSON.stringify(agents);const plan=planDeskFirst(agents,80);
 assert.deepEqual(Object.keys(plan).sort(),['d','e']);assert.equal(JSON.stringify(agents),original);
});

test('verified idle agents rotate into the lounge game and TV without changing status',()=>{const a=[{id:'c',status:'completed'}];const activities=Array.from({length:8},(_,n)=>planDeskFirst(a,n*DESK_CYCLE_SECONDS+DESK_PERIOD_SECONDS).c.kind);assert.ok(activities.includes('game'));assert.ok(activities.includes('lounge'));assert.equal(a[0].status,'completed')});
import {planOccasionalRoam,canRoam,ROAM_CYCLE_SECONDS,ROAM_DESK_SECONDS} from './idle.js';
import {blocked,route} from './navigation.js';
import {ATLAS_ENTRY} from './basement.js';
test('occasional simulated strolling leaves statuses untouched and verified active agents seated',()=>{
 const a=[{id:'lex',status:'working'},{id:'iris',status:'unknown'},{id:'atlas',status:'unknown',deskOnly:true},{id:'justus',status:'unknown',companion:true}];
 assert.deepEqual(planOccasionalRoam(a,0),{});
 const r=planOccasionalRoam(a,ROAM_DESK_SECONDS);
 assert.deepEqual(Object.keys(r).sort(),['atlas','iris']);assert.equal(r.iris.kind,'roam');assert.equal(a[1].status,'unknown');assert.ok(!canRoam(a[0]));assert.ok(!canRoam(a[3]));assert.deepEqual(planOccasionalRoam(a,ROAM_CYCLE_SECONDS),{});
 for(let i=0;i<4;i++)for(const x of Object.values(planOccasionalRoam(a,ROAM_CYCLE_SECONDS*i+ROAM_DESK_SECONDS)))assert.ok(!blocked(x.x,x.z));
 assert.ok(route(ATLAS_ENTRY,[r.atlas.x,r.atlas.z]).length);
});
