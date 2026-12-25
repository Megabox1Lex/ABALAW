import test from 'node:test';
import assert from 'node:assert/strict';
import {companionRoute} from './follower.js';
import {segmentClear,blocked} from './navigation.js';
import {RANGE_ENTRY,OFFICE_ENTRY,roomAt} from './basement.js';
test('companion stays a comfortable distance from a nearby owner',()=>{assert.deepEqual(companionRoute([0,1.1],[0,0],0),[])});
test('companion chooses a valid route across office and armory portal',()=>{for(const [from,to] of [[[1.92,-3.04],RANGE_ENTRY],[RANGE_ENTRY,OFFICE_ENTRY],[OFFICE_ENTRY,[1.92,-4.63]]]){const p=companionRoute(from,to,Math.PI);assert.ok(p.length,from+' -> '+to);const goal=p.at(-1);assert.ok(!blocked(...goal));assert.equal(roomAt(...goal),roomAt(...to));assert.ok(Math.hypot(goal[0]-to[0],goal[1]-to[1])>.7);let prev=from;for(const step of p){assert.ok(segmentClear(prev,step));prev=step}}});
