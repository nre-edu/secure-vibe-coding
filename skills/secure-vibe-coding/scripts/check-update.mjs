// Node.js 18+. No dependencies, local writes, credentials or installer calls.
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const prefix = 'skills/secure-vibe-coding/';
const endpoint = 'https://api.github.com/repos/nre-edu/secure-vibe-coding/git/trees/main?recursive=1';
const files = ['SKILL.md', 'LICENSE', 'agents/openai.yaml', 'assets/logo.svg',
  'references/secure-build.ar.md', 'references/secure-build.en.md', 'scripts/check-update.mjs'];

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
    if (!response.ok) return 'unavailable';
    const data = await response.json();
    if (data.truncated !== false || !Array.isArray(data.tree)) return 'unavailable';
    const entries = data.tree.filter(e => e.type === 'blob' && e.path.startsWith(prefix));
    const index = new Map(entries.map(e => [e.path.slice(prefix.length), e.sha]));
    if (!index.has('SKILL.md') || entries.some(e => !/^[0-9a-f]{40}$/.test(e.sha))) return 'unavailable';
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

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.log(await check(process.argv.slice(2)));
}
