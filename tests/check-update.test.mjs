import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { check } from '../skills/secure-vibe-coding/scripts/check-update.mjs';

const args = ['--check'];
const prefix = 'skills/secure-vibe-coding/';
const tree = execFileSync('git', ['ls-files','-s', '--', prefix], {encoding:'utf8'}).trim().split('\n').map(line => {
  const [,sha,,path] = line.split(/\s+/);
  return {type:'blob',path,sha};
});
const ok = (entries, truncated=false) => async () => ({ok:true,json:async()=>({tree:entries,truncated})});

test('no network without explicit opt-in', async () => {
  let calls = 0;
  for (const flags of [[], ['--install'], ['--check','extra']]) {
    assert.equal(await check(flags, () => {calls++}), 'disabled');
  }
  assert.equal(calls,0);
});
test('compares only the installed skill and ignores documentation', async () => {
  assert.equal(await check(args,ok([...tree,{type:'blob',path:'README.md'}])), 'current');
});
test('same version, changed policy or new file', async () => {
  const changed = tree.map(e => e.path.endsWith('.ar.md') ? {...e,sha:'0'.repeat(40)} : e);
  assert.equal(await check(args,ok(changed)), 'different');
  assert.equal(await check(args,ok([...tree,{type:'blob',path:prefix+'extra.md',sha:'1'.repeat(40)}])), 'different');
});
test('failure never implies up to date', async () => {
  for (const response of [async()=>{throw Error('offline')},async()=>({ok:false}),ok(tree,true),ok([])]) {
    assert.equal(await check(args,response),'unavailable');
  }
});
