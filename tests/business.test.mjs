// Synthetic acceptance examples only. No external services or application data.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read = name => readFileSync('skills/secure-vibe-coding/'+name,'utf8');
test('both guides link to their policy and use the same existing control IDs',()=>{
  const entry=read('SKILL.md');
  for(const lang of ['ar','en']){
    const name='references/business-logic-security.'+lang+'.md';
    assert.ok(entry.includes(']('+name+')'));
    const guide=read(name);
    assert.ok(guide.includes('](secure-build.'+lang+'.md)'));
    assert.ok(guide.split('\n')[0].includes('1.4.1'));
    const sections=guide.split('\n').filter(line=>line.startsWith('## '));
    assert.deepEqual(sections.map(line=>line.match(/\d{2}/g)),[
      ['05','25','28'],['13','28','35'],['02','19','29'],['08'],['35'],['20','24','30','36']
    ]);
  }
});

test('whole-item boundaries and minor-unit overflow in a synthetic order',()=>{
  function price(count,unit){
    if (!Number.isSafeInteger(count)||count<1||count>20||
        !Number.isSafeInteger(unit)||unit<0||!Number.isSafeInteger(count*unit)) throw new RangeError();
    return count*unit;
  }
  for (const n of [-1,0,1.5,21,Infinity,NaN,'1',Number.MAX_SAFE_INTEGER])
    assert.throws(()=>price(n,125),RangeError);
  assert.throws(()=>price(2,Number.MAX_SAFE_INTEGER),RangeError);
  assert.equal(price(1,125),125);
  assert.equal(price(20,125),2500);
});

// Deterministic interleaving for one synthetic order and one authorized actor.
// A synchronous critical section models the storage invariant in one process.
function ledger(){
  let available=70;
  const committed=new Map();
  return {
    async refund(key,amount){
      await Promise.resolve();
      if (committed.has(key)) return committed.get(key)===amount?'replay':'conflict';
      if (!Number.isSafeInteger(amount)||amount<=0||amount>available) return 'denied';
      available-=amount;
      committed.set(key,amount);
      return 'accepted';
    },
    state:()=>[available,committed.size]
  };
}
test('two distinct refunds compete for remaining funds including pending holds',async()=>{
  const l=ledger();
  assert.deepEqual((await Promise.all([l.refund('a',50),l.refund('b',50)])).sort(),['accepted','denied']);
  assert.deepEqual(l.state(),[20,1]);
  assert.equal(await l.refund('c',20),'accepted');
  assert.deepEqual(l.state(),[0,2]);
});
test('retry and key conflict leave a single debit',async()=>{
  const l=ledger();
  assert.deepEqual(await Promise.all([l.refund('a',50),l.refund('a',50)]),['accepted','replay']);
  assert.equal(await l.refund('a',10),'conflict');
  assert.deepEqual(l.state(),[20,1]);
});
