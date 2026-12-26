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
import {RANGE_ENTRY,OFFICE_ENTRY,RANGE_PORTAL,RANGE_OFFSET} from './basement.js';
import {routeStepClear} from './navigation.js';
test('office and range share a connected floor and paths enter the portal in both directions',()=>{
 for(const exit of exits){valid(exit,RANGE_ENTRY);valid(RANGE_ENTRY,exit)}
 valid(OFFICE_ENTRY,RANGE_ENTRY);valid(RANGE_ENTRY,OFFICE_ENTRY);
 assert.ok(!blocked(RANGE_PORTAL.x,RANGE_PORTAL.z));assert.ok(blocked(RANGE_PORTAL.x,0));assert.ok(blocked(RANGE_PORTAL.x,3));assert.ok(!blocked(RANGE_OFFSET+7,0));assert.ok(blocked(RANGE_OFFSET+12,0));
});
test('automatic path movement cannot enter the virtual metal door while closed',()=>{
 const i=doors.findIndex(d=>d.id==='range-entry'),closed=doors.map(()=>0),open=doors.map(()=>1);
 assert.ok(i>=0);assert.equal(routeStepClear(RANGE_PORTAL.x,RANGE_PORTAL.z,closed),false);assert.equal(routeStepClear(RANGE_PORTAL.x,RANGE_PORTAL.z,open),true);
 const opened=advanceDoors(doors.map(()=>({hold:0,progress:0})),[[RANGE_PORTAL.x-.70,RANGE_PORTAL.z]],1);assert.equal(opened[i].progress,1);
});
test('armory display destinations and all return paths remain clear',()=>{
 const points=[[-4.65,-1.0],[2.15,-2.38],[-2.05,2.35],[3.65,.43],[-5.55,2.70]].map(([x,z])=>[x+RANGE_OFFSET,z]);
 for(const point of points){valid(RANGE_ENTRY,point);valid(point,OFFICE_ENTRY)}
 for(const [x,z] of [[-1.78,-4.8],[-2.05,3.85],[3.65,2.36],[2.6,-4.72]])assert.ok(blocked(x+RANGE_OFFSET,z));
});

import {FRONT_EDGE,roomAt} from './basement.js';
test('office expansion stays within the executive floor; removed exterior areas stay absent',()=>{
 assert.equal(roomAt(...OFFICE_ENTRY),'office');assert.equal(roomAt(...RANGE_ENTRY),'range');
 assert.ok(blocked(RANGE_OFFSET+.1,7.18));assert.ok(!blocked(.4,12));assert.ok(blocked(.4,17));assert.ok(blocked(7.2,8));
 assert.ok(blocked(-1.7,FRONT_EDGE));assert.ok(!blocked(.4,FRONT_EDGE));
 assert.ok(doors.every(d=>!['garden-entry','hangar-entry','roof-cross'].includes(d.id)));
});
import {LOUNGE_ENTRY,BATH_ENTRY,GALLERY_ENTRY,WATCH_SEAT,GAME_SEAT,EXT_FRONT,BATH_FRONT} from './extension-layout.js';
test('new lounge, media seats, bathroom and shower are connected to the office',()=>{
 for(const point of [LOUNGE_ENTRY,BATH_ENTRY,[WATCH_SEAT.x,WATCH_SEAT.z],[GAME_SEAT.x,GAME_SEAT.z],[-5.48,10.4]]){
  valid(OFFICE_ENTRY,point);valid(point,OFFICE_ENTRY);
 }
 assert.ok(blocked(4.3,8.2));assert.ok(blocked(-2.85,9.3));assert.ok(blocked(-4.28,10.2));
});

test('bathtub has collision without blocking bathroom or shower access',()=>{
 assert.ok(blocked(-3.56,10.35));assert.ok(blocked(-3.56,11.37));
 valid(BATH_ENTRY,[-3.56,8.95]);valid([-3.56,8.95],BATH_ENTRY);
 valid(BATH_ENTRY,[-5.48,10.4]);valid([-5.48,10.4],BATH_ENTRY);
});

test('enlarged executive gallery creates connected walkable floor, with privacy and perimeter collision',()=>{
 assert.ok(EXT_FRONT-BATH_FRONT>5);valid(OFFICE_ENTRY,GALLERY_ENTRY);valid(GALLERY_ENTRY,OFFICE_ENTRY);
 valid(LOUNGE_ENTRY,GALLERY_ENTRY);valid(GALLERY_ENTRY,LOUNGE_ENTRY);
 for(const x of [-4.75,4.75]){valid(GALLERY_ENTRY,[x,14]);assert.ok(blocked(x,EXT_FRONT))}
 assert.ok(blocked(-5.9,14));assert.ok(blocked(5.9,14));
 assert.ok(blocked(-4.9,BATH_FRONT));assert.ok(!blocked(.35,BATH_FRONT));
});

import {ATLAS_ENTRY,ATLAS_SEAT,RANGE_RIGHT} from './basement.js';
test('expanded command center and Atlas newsroom are connected without crossing furnishings',()=>{
 valid(OFFICE_ENTRY,ATLAS_ENTRY);valid(ATLAS_ENTRY,OFFICE_ENTRY);
 valid(RANGE_ENTRY,[RANGE_OFFSET+9.3,3.8]);valid([RANGE_OFFSET+9.3,3.8],ATLAS_ENTRY);
 assert.ok(blocked(...ATLAS_SEAT));assert.ok(blocked(RANGE_OFFSET+10.1,-4.1));
 assert.ok(blocked(RANGE_OFFSET+RANGE_RIGHT,0));assert.ok(!blocked(RANGE_OFFSET+8.0,2.2));
 assert.ok(doors.some(d=>d.id==='newsroom'));
});

import {DINING_CENTER,DINING_CHAIRS} from './extension-layout.js';
test('gallery dining furniture has collision with continuous circulation on both sides',()=>{
 assert.ok(blocked(...DINING_CENTER));assert.equal(DINING_CHAIRS.length,12);
 for(const c of DINING_CHAIRS)assert.ok(blocked(c.x,c.z));
 valid(GALLERY_ENTRY,[-4.55,14]);valid(GALLERY_ENTRY,[4.55,14]);
 valid([-4.55,14],[0,16.05]);valid([0,16.05],[4.55,14]);
});

test('automatic lounge-gallery divider permits entry only through its sliding door',()=>{
 const i=doors.findIndex(d=>d.id==='gallery'),d=doors[i];
 assert.ok(d);assert.equal(d.z,BATH_FRONT);assert.ok(blocked(-1.8,BATH_FRONT));assert.ok(blocked(3.8,BATH_FRONT));
 assert.ok(!blocked(d.x,d.z));assert.ok(doorsBlocked(d.x,d.z,doors.map(()=>0)));
 assert.ok(!doorsBlocked(d.x,d.z,doors.map(()=>1)));
 const ready=advanceDoors(doors.map(()=>({progress:0,hold:0})),[[d.x,d.z-.6]],1);
 assert.equal(ready[i].progress,1);assert.ok(routeStepClear(d.x,d.z,ready.map(s=>s.progress)));
 valid(LOUNGE_ENTRY,GALLERY_ENTRY);valid(GALLERY_ENTRY,LOUNGE_ENTRY);
 assert.ok(!segmentClear([3.8,BATH_FRONT-.6],[3.8,BATH_FRONT+.6]));
});
