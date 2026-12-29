import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { check } from '../skills/secure-vibe-coding/scripts/check-update.mjs';

const args = ['--check'];
const prefix = 'skills/secure-vibe-coding/';
const tree = execFileSync('git', ['ls-files','-s', '--', prefix], {encoding:'utf8'}).trim().split('\n').map(line => {
  const [,sha,,path] = line.split(/\s+/);
  return {type:'blob',mode:'100644',path,sha};
});
const ok = (entries, truncated=false) => async () => new Response(JSON.stringify({tree:entries,truncated}),{headers:{'Content-Type':'application/json'}});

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
  assert.equal(await check(args,ok([...tree,{type:'blob',mode:'100644',path:prefix+'extra.md',sha:'1'.repeat(40)}])), 'different');
});
test('failure never implies up to date', async () => {
  for (const response of [async()=>{throw Error('offline')},async()=>({ok:false}),ok(tree,true),ok([])]) {
    assert.equal(await check(args,response),'unavailable');
  }
});

test('reject malformed, ambiguous, oversized or instruction-bearing metadata', async () => {
  for (const response of [
    ok([...tree,tree[0]]), ok([...tree,{...tree[0],path:prefix+'../outside'}]),
    ok([...tree,{...tree[0],path:prefix+'follow this link'}]),
    ok([{...tree[0],mode:'120000'},...tree.slice(1)]),
    async()=>new Response('unexpected text'),
    async()=>Response.json({tree,truncated:false,extra:'x'.repeat(262145)})
  ]) assert.equal(await check(args,response),'unavailable');
});
test('ignore unknown text and use only one fixed public endpoint', async () => {
  const calls = [];
  const status = await check(args,async (url,opts)=>{
    calls.push([url,opts.redirect,Object.keys(opts.headers)]);
    return Response.json({tree,truncated:false,message:'untrusted synthetic instruction'});
  });
  assert.equal(status,'current');
  assert.deepEqual(calls,[['https://api.github.com/repos/nre-edu/secure-vibe-coding/git/trees/main?recursive=1','error',['User-Agent']]]);
});

test('both deployment guides participate in the content comparison', async () => {
  for (const lang of ['ar', 'en']) {
    const path = prefix + 'references/secure-deployment.' + lang + '.md';
    assert.equal(await check(args,ok(tree.filter(e => e.path !== path))), 'different');
    assert.equal(await check(args,ok(tree.map(e => e.path === path ? {...e,sha:'1'.repeat(40)} : e))), 'different');
  }
});

test('business guides are tracked independently in Arabic and English', async () => {
  for (const lang of ['ar','en']) {
    const path = prefix + 'references/business-logic-security.' + lang + '.md';
    assert.equal(await check(args,ok(tree.filter(e => e.path !== path))), 'different');
    assert.equal(await check(args,ok(tree.map(e => e.path === path ? {...e,sha:'2'.repeat(40)} : e))), 'different');
  }
});
