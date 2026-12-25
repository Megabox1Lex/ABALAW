import {test} from 'node:test';import assert from 'node:assert/strict';import {lookVector,walkingVector,dragLook} from './view.js';
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} ≠ ${b}`);
test('first-person W walks where the avatar looks, and D strafes right',()=>{const y=Math.PI/2;const [x,z]=walkingVector(new Set(['w']),y,true),f=lookVector(y,0);close(x,f[0]);close(z,f[2]);const [rx,rz]=walkingVector(new Set(['d']),y,true);close(rx,0);close(rz,-1)});
test('overview retains original axes, diagonal motion is normalized',()=>{assert.deepEqual(walkingVector(new Set(['w']),Math.PI,false),[0,-1]);const [x,z]=walkingVector(new Set(['w','d']),Math.PI,true);close(Math.hypot(x,z),1)});
test('look drag changes yaw and clamps pitch to safe limits',()=>{const [a,b]=dragLook(0,0,100,1000);close(a,-.6);close(b,-.72);close(dragLook(0,0,0,-1000)[1],.72)});
