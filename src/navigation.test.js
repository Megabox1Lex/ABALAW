import {test} from 'node:test';import assert from 'node:assert/strict';import {route,blocked,segmentClear,doorBlocked,doorShouldOpen,approachDoor,manualBlocked} from './navigation.js';
import {IDLE_ACTIVITIES} from './idle.js';
const exits=[[-5.91,-2.33],[-2.09,-2.33],[-5.91,.23],[-2.09,.23],[5.95,-2.63],[1.92,-4.63]],goals=Object.values(IDLE_ACTIVITIES).map(a=>[a.x,a.z]);
function valid(a,b){const p=route(a,b);assert.ok(p.length,`unreachable ${a} to ${b}`);assert.deepEqual(p.at(-1),b);let prev=a;for(const q of p){assert.ok(segmentClear(prev,q),`wall crossing ${prev} - ${q}`);prev=q}}
test('route across left-side boardroom avoids table and glass',()=>valid([-6,-1],[-2,-1]));
test('owner approach reaches desk through sliding doorway',()=>valid([0,2],[1.92,-4.63]));
test('all work exits and social destinations remain outside furniture',()=>{for(const q of [...exits,...goals])assert.ok(!blocked(...q),q.join(','))});
test('every agent station can reach every idle activity and return',()=>{for(const a of exits)for(const b of goals){valid(a,b);valid(b,a)}});
test('glass partitions, furniture, office perimeter and occupants have collision',()=>{assert.ok(blocked(-1.68,-3));assert.ok(blocked(-4,-1));assert.ok(blocked(7,0));assert.ok(manualBlocked(0,2,1,[[0,2.3]]));assert.ok(manualBlocked(4.35,-2.63,1));assert.ok(!manualBlocked(.05,1,1))});
test('door opens near avatar, blocks when closed, stays blocked at panel edge, and closes safely',()=>{assert.ok(doorShouldOpen([[.05,-.7]]));assert.ok(!doorShouldOpen([[4,2]]));assert.ok(doorBlocked(.05,-1.72,0));assert.ok(!doorBlocked(.05,-1.72,1));assert.ok(doorBlocked(.9,-1.72,.5));assert.equal(approachDoor(0,true,1),1);assert.equal(approachDoor(1,false,1),0)});
test('unreachable target is rejected instead of crossing a wall',()=>assert.deepEqual(route([0,2],[-4,-1]),[]));
