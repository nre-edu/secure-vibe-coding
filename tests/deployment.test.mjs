import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, symlinkSync, unlinkSync, rmdirSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';

const root = resolve('skills/secure-vibe-coding');
const read = name => readFileSync(join(root,name),'utf8');
const entry = read('SKILL.md');
test('each language resolves both references and maps exactly 36 ordered controls', () => {
  for (const lang of ['ar','en']) {
    const [base,guide] = ['build','deployment'].map(kind => {
      const name = 'references/secure-' + kind + '.' + lang + '.md';
      assert.ok(entry.includes('](' + name + ')'));
      const body = read(name);
      assert.ok(body.split('\n')[0].includes('1.4.1'));
      return body;
    });
    const ids = Array.from(base.matchAll(/^(\d\d)\. /gm), m => Number(m[1]));
    assert.deepEqual(ids,Array.from({length:36},(_,i)=>i+1));
    const mapping = guide.split('\n').filter(s=>s.startsWith('## ')).flatMap(s=>s.match(/\d{2}/g) || []).sort();
    assert.deepEqual(mapping,['02','14','20','31','32','33','36']);
    assert.ok(guide.includes('secure-build.' + lang + '.md'));
  }
});
test('update helper returns disabled through a linked skill directory without opt-in', () => {
  const tmp = mkdtempSync(join(tmpdir(),'svc-link-'));
  const link = join(tmp,'skill');
  try {
    symlinkSync(root,link,process.platform === 'win32' ? 'junction' : 'dir');
    try {
      const result=execFileSync(process.execPath,[join(link,'scripts/check-update.mjs')],{encoding:'utf8'});
      assert.equal(result.trim(),'disabled');
    } finally { unlinkSync(link); }
  } finally { rmdirSync(tmp); }
});

test('hosting advice keeps service changes with the operator in both workflows',()=>{
  for(const [lang,scope,owner,live] of [
    ['en','Hosting guidance is advisory only','hosting operator','separate verification authorization'],
    ['ar','إرشادات الاستضافة استشارية فقط','مسؤول الاستضافة','إذن مستقل للتحقق']
  ]) {
    const guide=read('references/secure-deployment.'+lang+'.md');
    const policy=read('references/secure-build.'+lang+'.md');
    for(const body of [entry,guide,policy]) {
      assert.ok(body.includes(scope),lang+' advisory scope');
      assert.ok(body.includes(lang==='ar'?'لا تغيّر خدمات النظام أو إعدادات المضيف أو الصلاحيات':'Do not change system services, host settings or access rights'),lang+' service boundary');
      assert.ok(body.includes(owner),lang+' operator');
      assert.ok(body.includes(live),lang+' live checks');
    }
    assert.doesNotMatch(guide,/Grant the application|Mount runtime secrets|وامنح عملية التطبيق|اربط الأسرار/);
  }
});

test('hosting decisions retain isolation, recovery and evidence requirements',()=>{
  for(const lang of ['ar','en']){
    const guide=read('references/secure-deployment.'+lang+'.md');
    for(const token of ['open_basedir','public_html','.htaccess','404','Unknown','Fail','CDN','.pfx','storage/uploads/','private/config.php'])
      assert.ok(guide.includes(token),token);
    assert.match(guide,/non-executable|غير قابل للتنفيذ/);
    assert.match(guide,/rollback owner|المسؤول المخوّل بالتراجع/);
    assert.match(guide,/read-only|للقراءة فقط/);
  }
});
