import {test} from 'node:test';import assert from 'node:assert/strict';import {effective,deriveRows} from './status.js';
const now=Date.parse('2026-12-25T05:00:00Z');const row={status:'working',last_verified_at:'2026-12-25T04:59:00Z',expires_at:'2026-12-25T05:05:00Z'};
test('only current verified activity is working',()=>assert.equal(effective(row,now),'working'));
test('stale and absent are unknown',()=>{assert.equal(effective(row,now+360000),'unknown');assert.equal(effective(null,now),'unknown');assert.equal(effective({...row,expires_at:'invalid'},now),'unknown');});
test('no live records means all agents unknown',()=>assert.ok(deriveRows([],'live',now).every(a=>a.status==='unknown')));
test('even a preview parameter cannot fabricate activity',()=>assert.ok(deriveRows([],'demo').every(a=>a.status==='unknown')));

test('Justus is a sixth independently verified agent, not inferred from animation',()=>{const rows=deriveRows([{id:'justus',...row}],'live',now);assert.equal(rows.length,7);assert.equal(rows.find(a=>a.id==='justus').status,'working');assert.equal(deriveRows([],'live',now).find(a=>a.id==='justus').status,'unknown')});

test('Atlas is the seventh agent and receives only independently verified news status',()=>{const rows=deriveRows([{id:'atlas',...row}],'live',now);assert.equal(rows.length,7);assert.equal(rows.find(a=>a.id==='atlas').status,'working');assert.equal(deriveRows([],'live',now).find(a=>a.id==='atlas').status,'unknown')});
