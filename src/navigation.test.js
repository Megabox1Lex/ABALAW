import {test} from 'node:test';import assert from 'node:assert/strict';import {route,blocked} from './navigation.js';
test('route across the left-side boardroom avoids its table',()=>{const p=route([-6,-1],[-2,-1]);assert.ok(p.length>2);assert.ok(p.some(([,z])=>z<-3.68||z>1.58));assert.ok(p.slice(0,-1).every(a=>!blocked(...a)))});
test('owner approach stays outside table and reaches target',()=>{const p=route([0,2],[1.85,-4.55]);assert.deepEqual(p.at(-1),[1.85,-4.55]);assert.ok(p.slice(0,-1).every(a=>!blocked(...a)))});

test('all work exits and social destinations remain outside furniture',()=>{for(const q of [[-5.91,-2.33],[-2.09,-2.33],[-5.91,.23],[-2.09,.23],[5.95,-2.63],[1.92,-4.63],[-1.55,1.83],[.10,1.83],[4.49,2.65],[3.90,-3.88],[4.42,4.81]])assert.ok(!blocked(...q),q.join(','))});
