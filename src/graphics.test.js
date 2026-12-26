import {test} from 'node:test';
import assert from 'node:assert/strict';
import {graphicsMode,selectWebGLContext,supportsCinematic,graphicsURL} from './graphics.js';
test('mobile defaults to GPU-friendly performance mode; desktop keeps cinematic quality',()=>{
 assert.equal(graphicsMode('',true),'performance');assert.equal(graphicsMode('',false),'high');
 assert.equal(graphicsMode('?graphics=high',true),'high');assert.equal(graphicsMode('?graphics=other',true),'performance');
});
test('GPU preference is explicit and retries browser default using a fresh canvas',()=>{
 const calls=[];const context={isContextLost:()=>false,getExtension:()=>({})};
 const result=selectWebGLContext(()=>({getContext:(kind,o)=>{calls.push([kind,o]);return calls.length===1?null:context}}),'high');
 assert.equal(calls[0][0],'webgl2');assert.equal(calls[0][1].powerPreference,'high-performance');
 assert.equal(calls[1][1].powerPreference,'default');assert.ok(!calls[1][1].antialias);assert.equal(result.mode,'performance');
});
test('failure is explicit when no WebGL2 context is available',()=>{
 assert.throws(()=>selectWebGLContext(()=>({getContext:()=>null}),'performance'),/WebGL 2 context unavailable/);
 assert.equal(supportsCinematic('high',{getExtension:()=>null}),false);
 assert.equal(supportsCinematic('performance',{getExtension:()=>({})}),false);
 assert.equal(supportsCinematic('high',{getExtension:()=>({})}),true);
 assert.equal(graphicsURL('https://example.com/ABALAW/?x=1#room','performance'),'https://example.com/ABALAW/?x=1&graphics=performance#room');
});
