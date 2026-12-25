import {test} from 'node:test';import assert from 'node:assert/strict';import {route,blocked,segmentClear,doorBlocked,doorShouldOpen,approachDoor,manualBlocked,doors,doorsBlocked,advanceDoors,partitions,CEILING} from './navigation.js';
import {IDLE_ACTIVITIES} from './idle.js';
const exits=[[-5.91,-2.33],[-2.09,-2.33],[-5.91,.23],[-2.09,.23],[5.95,-2.63],[1.92,-4.63]],goals=Object.values(IDLE_ACTIVITIES).map(a=>[a.x,a.z]);
function valid(a,b){const p=route(a,b);assert.ok(p.length,`unreachable ${a} to ${b}`);assert.deepEqual(p.at(-1),b);let prev=a;for(const q of p){assert.ok(segmentClear(prev,q),`wall crossing ${prev} - ${q}`);prev=q}}
test('route across left-side boardroom avoids table and glass',()=>valid([-6,-1],[-2,-1]));
test('owner approach reaches desk through sliding doorway',()=>valid([0,2],[1.92,-4.63]));
test('all work exits and social destinations remain outside furniture',()=>{for(const q of [...exits,...goals])assert.ok(!blocked(...q),q.join(','))});
test('every agent station can reach every idle activity and return',()=>{for(const a of exits)for(const b of goals){valid(a,b);valid(b,a)}});
test('glass partitions, furniture, office perimeter and occupants have collision',()=>{assert.ok(blocked(-1.68,-3));assert.ok(blocked(-4,-1));assert.ok(blocked(7,0));assert.ok(manualBlocked(0,2,1,[[0,2.3]]));assert.ok(manualBlocked(4.35,-2.63,1));assert.ok(!manualBlocked(.05,1,1))});
test('door opens near avatar, blocks when closed, stays blocked at panel edge, and closes safely',()=>{assert.ok(doorShouldOpen([[.05,-.85]]));assert.ok(!doorShouldOpen([[4,2]]));assert.ok(doorBlocked(.05,-.40,0));assert.ok(!doorBlocked(.05,-.40,1));assert.ok(doorBlocked(.9,-.40,.5));assert.equal(approachDoor(0,true,1),1);assert.equal(approachDoor(1,false,1),0)});
test('unreachable target is rejected instead of crossing a wall',()=>assert.deepEqual(route([0,2],[-4,-1]),[]));

test('all fixed partitions reach the exterior ceiling',()=>assert.ok(partitions.every(p=>p.h===CEILING)));
test('every entrance has its own sensor, collision and opening timeline',()=>{for(const [i,d] of doors.entries()){const left=d.axis==='x'?[d.x,d.z-.60]:[d.x-.60,d.z],right=d.axis==='x'?[d.x,d.z+.60]:[d.x+.60,d.z];assert.ok(doorShouldOpen([left],d));assert.ok(doorShouldOpen([right],d));assert.ok(doorBlocked(d.x,d.z,0,.19,d));assert.ok(!doorBlocked(d.x,d.z,1,.19,d));const initial=doors.map(()=>({progress:0,hold:0}));const opened=advanceDoors(initial,[right],1);assert.equal(opened[i].progress,1);const closed=advanceDoors(opened,[],3);assert.equal(closed[i].progress,0);if(!d.exterior)valid(left,right)}});
test('multiple doors open independently and closed doors retain collision',()=>{const a=doors.findIndex(d=>d.id==='lex'),b=doors.findIndex(d=>d.id==='reception');const next=advanceDoors(doors.map(()=>({progress:0,hold:0})),[[4.34,.2]],1).map(s=>s.progress);assert.equal(next[a],1);assert.equal(next[b],0);assert.equal(doorsBlocked(4.34,-.4,next),false);assert.equal(doorsBlocked(-2.85,4.02,next),true)});

test('partner and Lex entrances align with matching width',()=>{const p=doors.find(d=>d.id==='partner'),l=doors.find(d=>d.id==='lex');assert.equal(p.z,l.z);assert.equal(p.halfWidth,l.halfWidth)});
test('round statement table blocks walking while the common hallway remains reachable',()=>{assert.ok(blocked(.35,3.55));valid([-2.25,3.55],[2.15,3.55])});
