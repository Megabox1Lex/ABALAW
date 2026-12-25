import test from 'node:test';
import assert from 'node:assert/strict';
import {newMatch,playRound,tokenPosition,tokenLit,moveToy,TURN_LIMIT,ribbonPoint} from './arcade.js';
test('arcade token moves and lights in centre',()=>{assert.equal(tokenPosition(0),0);assert.equal(tokenLit(0),true);assert.equal(tokenLit(tokenPosition(1)),false)});
test('scores alternate between players and finish after equal turns',()=>{let s=newMatch();for(let i=0;i<TURN_LIMIT;i++){s=playRound(s,0,'rifle');s=playRound(s,.8,'bow')}assert.equal(s.finished,true);assert.equal(s.players[0].points,50);assert.equal(s.players[1].points,0);assert.equal(s.players[1].attempts,5);assert.equal(playRound(s,0,'bow'),s)});
test('fresh match resets both players',()=>{const s=playRound(newMatch(),0,'bow');assert.equal(s.turn,1);assert.equal(newMatch().players[0].points,0)});
test('unarmed display toy stays in virtual viewing bounds',()=>{assert.equal(moveToy({x:0,y:2.4,z:0},'y',20).y,3.05);assert.equal(moveToy({x:0,y:2.4,z:0},'x',-20).x,-6.05)});

test('decorative ribbon stays on a straight segment at every intermediate frame',()=>{assert.deepEqual(ribbonPoint([1,2,3],[9,6,-1],.25),[3,3,2]);assert.deepEqual(ribbonPoint([1,2,3],[9,6,-1],.5),[5,4,1]);assert.deepEqual(ribbonPoint([1,2,3],[9,6,-1],1),[9,6,-1])});
