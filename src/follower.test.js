import test from 'node:test';
import assert from 'node:assert/strict';
import {companionRoute,JUSTUS_RECEPTION} from './follower.js';
import {segmentClear,blocked,route} from './navigation.js';
import {RANGE_ENTRY,OFFICE_ENTRY,roomAt} from './basement.js';
test('companion stays a comfortable distance from a nearby owner',()=>{assert.deepEqual(companionRoute([0,1.1],[0,0],0),[])});
test('companion chooses a valid route across office and armory portal',()=>{for(const [from,to] of [[[1.92,-3.04],RANGE_ENTRY],[RANGE_ENTRY,OFFICE_ENTRY],[OFFICE_ENTRY,[1.92,-4.63]]]){const p=companionRoute(from,to,Math.PI);assert.ok(p.length,from+' -> '+to);const goal=p.at(-1);assert.ok(!blocked(...goal));assert.equal(roomAt(...goal),roomAt(...to));assert.ok(Math.hypot(goal[0]-to[0],goal[1]-to[1])>.7);let prev=from;for(const step of p){assert.ok(segmentClear(prev,step));prev=step}}});

test('Justus reception station is reachable from the office and armory',()=>{assert.ok(!blocked(...JUSTUS_RECEPTION));for(const a of [OFFICE_ENTRY,RANGE_ENTRY]){for(const [from,to] of [[a,JUSTUS_RECEPTION],[JUSTUS_RECEPTION,a]]){const p=route(from,to);assert.ok(p.length);assert.deepEqual(p.at(-1),to);let prev=from;for(const q of p){assert.ok(segmentClear(prev,q));prev=q}}}});
