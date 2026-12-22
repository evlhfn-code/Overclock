// node tools/build.mjs clock        release page
// node tools/build.mjs clock dev    same page, readable, for the tests
// Everything ends up in one file: build/clock/index.html (scripts, styles and fonts inside)
import { build } from 'esbuild'; import fs from 'fs'; import { fileURLToPath } from 'url';
const id = process.argv[2], min = !process.argv.includes('dev'), root = fileURLToPath(new URL('..', import.meta.url));
if (!['clock', 'void'].includes(id)) { console.error('Say which game: node tools/build.mjs clock [dev]'); process.exit(1); }
const G = { void: { title: 'Voidmunch', bg: '#23122e', fonts: [['Bagel Fat One', 400, 'bagel-fat-one', 'bagel-fat-one-latin-400-normal'], ['Figtree', 600, 'figtree', 'figtree-latin-600-normal'], ['Figtree', 700, 'figtree', 'figtree-latin-700-normal'], ['Figtree', 800, 'figtree', 'figtree-latin-800-normal']] },
  clock: { title: 'Overclock', bg: '#1b1814', fonts: [['Saira Condensed', 600, 'saira-condensed', 'saira-condensed-latin-600-normal'], ['Saira Condensed', 700, 'saira-condensed', 'saira-condensed-latin-700-normal'], ['Saira Extra Condensed', 800, 'saira-extra-condensed', 'saira-extra-condensed-latin-800-normal'], ['Permanent Marker', 400, 'permanent-marker', 'permanent-marker-latin-400-normal'], ['VT323', 400, 'vt323', 'vt323-latin-400-normal']] } }[id];
const js = (await build({ entryPoints: [root + id + '/main.js'], bundle: true, minify: min, write: false, target: ['safari15'], format: 'iife', logLevel: 'warning', legalComments: 'none' })).outputFiles[0].text;
let css = fs.readFileSync(root + id + '/style.css', 'utf8'); if (min) css = (await build({ stdin: { contents: css, loader: 'css' }, minify: true, write: false, target: ['safari15'] })).outputFiles[0].text;
const ff = G.fonts.map(([n, w, p, f]) => `@font-face{font-family:"${n}";font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(root + `node_modules/@fontsource/${p}/files/${f}.woff2`).toString('base64')}) format("woff2")}`).join('');
fs.mkdirSync(root + 'build/' + id, { recursive: true });
fs.writeFileSync(root + `build/${id}/index.html`, `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${G.title}</title><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover"><style>${ff}${css}</style></head><body style="background:${G.bg}"><canvas id="gl"></canvas><script>${js.replace(/<\/script/g, '<\\/script')}</script></body></html>`); console.log(id, (fs.statSync(root + `build/${id}/index.html`).size / 1024).toFixed(0) + ' KB');
