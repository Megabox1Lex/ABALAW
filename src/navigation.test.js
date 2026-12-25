import {test} from 'node:test';import assert from 'node:assert/strict';import {route,blocked} from './navigation.js';
test('route north to south goes around one continuous board table',()=>{const p=route([0,-2.7],[0,2]);assert.ok(p.length>2);assert.ok(p.some(([x])=>Math.abs(x)>3.68));assert.ok(p.slice(0,-1).every(a=>!blocked(...a)))});
test('owner approach stays outside table and reaches target',()=>{const p=route([0,2],[1.85,-4.55]);assert.deepEqual(p.at(-1),[1.85,-4.55]);assert.ok(p.slice(0,-1).every(a=>!blocked(...a)))});
