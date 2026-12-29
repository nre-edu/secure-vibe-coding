// Node.js 18+. No dependencies, local writes, credentials or installer calls.
import { createHash } from 'node:crypto';
import { readFile, realpath } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const prefix = 'skills/secure-vibe-coding/';
const endpoint = 'https://api.github.com/repos/nre-edu/secure-vibe-coding/git/trees/main?recursive=1';
const files = ['SKILL.md', 'LICENSE', 'agents/openai.yaml', 'assets/logo.svg',
  'references/secure-build.ar.md', 'references/secure-build.en.md',
  'references/secure-deployment.ar.md', 'references/secure-deployment.en.md',
  'references/business-logic-security.ar.md', 'references/business-logic-security.en.md', 'scripts/check-update.mjs'];

// Git's public blob identifier lets us compare content without uploading local files.
function blob(bytes) {
  return createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
}

export async function check(args, request = globalThis.fetch) {
  if (args.length !== 1 || args[0] !== '--check') return 'disabled';
  try {
    const response = await request(endpoint, {
      headers: { 'User-Agent': 'secure-vibe-coding-check' },
      signal: AbortSignal.timeout(5000), redirect: 'error'
    });
    if (!response.ok || !/^application\/json\b/i.test(response.headers.get('content-type') || '')) return 'unavailable';
    const chunks = [];
    let length = 0;
    for await (const part of response.body) {
      length += part.length;
      if (length > 262144) return 'unavailable';
      chunks.push(part);
    }
    const data = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (data.truncated !== false || !Array.isArray(data.tree)) return 'unavailable';
    // Untrusted metadata never selects a local path, URL, command or message.
    const entries = [];
    for (const e of data.tree) {
      if (typeof e?.path !== 'string') return 'unavailable';
      if (!e.path.startsWith(prefix) || e.type === 'tree') continue;
      if (e.type !== 'blob' || e.mode !== '100644' || !/^[0-9a-f]{40}$/.test(e.sha) ||
          typeof e.sha !== 'string' || !/^[A-Za-z0-9_.-]+(?:\/[A-Za-z0-9_.-]+)*$/.test(e.path) ||
          e.path.split('/').some(p => p === '.' || p === '..')) return 'unavailable';
      entries.push(e);
    }
    const index = new Map(entries.map(e => [e.path.slice(prefix.length), e.sha]));
    if (!index.has('SKILL.md') || index.size !== entries.length) return 'unavailable';
    if (index.size !== files.length || files.some(name => !index.has(name))) return 'different';
    for (const name of files) {
      const bytes = await readFile(resolve(root, name));
      if (blob(bytes) !== index.get(name) &&
          blob(Buffer.from(bytes.toString('utf8').replace(/\r\n/g, '\n'))) !== index.get(name)) return 'different';
    }
    return 'current';
  } catch {
    return 'unavailable';
  }
}

async function isEntryPoint(arg) {
  if (!arg) return false;
  const ownPath = fileURLToPath(import.meta.url);
  if (resolve(arg) === ownPath) return true;
  try {
    return await realpath(arg) === await realpath(ownPath);
  } catch {
    return false;
  }
}

if (await isEntryPoint(process.argv[1])) {
  console.log(await check(process.argv.slice(2)));
}
