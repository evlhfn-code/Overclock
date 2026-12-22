// Bundles one script with the game code it imports and runs it in Node, no browser needed.
// node tools/run.mjs sim/night.mjs n=200 skill=mid
import { build } from 'esbuild'; import { spawnSync } from 'child_process'; import path from 'path'; import { fileURLToPath } from 'url';
const root = fileURLToPath(new URL('..', import.meta.url)), [file, ...args] = process.argv.slice(2);
if (!file) { console.error('Say which script: node tools/run.mjs tests/rules.mjs'); process.exit(1); }
const out = path.join(root, 'build', 'node', path.basename(file, '.mjs') + (process.env.TAG || '') + '.mjs');
await build({ entryPoints: [path.resolve(file)], bundle: true, platform: 'node', format: 'esm', outfile: out, logLevel: 'error' });
process.exit(spawnSync(process.execPath, [out, ...args], { stdio: 'inherit' }).status ?? 1);
