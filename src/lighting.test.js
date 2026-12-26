import {test} from 'node:test';import assert from 'node:assert/strict';import {resolveRoomLight} from './lighting.js';
test('Manila lighting goes off overnight and can be overridden',()=>{
 assert.equal(resolveRoomLight('auto',0),'off');assert.equal(resolveRoomLight('auto',23),'off');assert.equal(resolveRoomLight('auto',5),'off');assert.equal(resolveRoomLight('auto',6),'day');assert.equal(resolveRoomLight('auto',18),'evening');assert.equal(resolveRoomLight('auto',22),'night');assert.equal(resolveRoomLight('off',12),'off');assert.equal(resolveRoomLight('day',0),'day');
});
