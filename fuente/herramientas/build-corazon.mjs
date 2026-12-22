import { build } from 'esbuild'; import fs from 'fs';
let h = fs.readFileSync('corazon.html', 'utf8'); const js = h.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
const r = await build({ stdin: { contents: js, resolveDir: process.cwd() + '/three170', loader: 'js' }, bundle: true, minify: true, format: 'esm', write: false, charset: 'utf8', legalComments: 'none' });
h = h.replace(/<script type="importmap">.*?<\/script>\n/s, '').replace(/<script type="module">[\s\S]*?<\/script>/, () => '<script type="module">' + r.outputFiles[0].text.replace(/<\/script/g, '<\\/script') + '</script>')
 .replace(/<meta name="claude:search".*?>\n/, '').replace('<html lang="es">', '<html lang="es">\n<!-- Incluye three.js (licencia MIT, © three.js authors) -->\n')
 .replace('<div id="extra">', '<p style="font-size:15px"><a href="../../" style="color:#8f0d20">Más experiencias 360</a></p><div id="extra">');
fs.writeFileSync('/home/claude/web/experiencias/corazon/index.html', h); console.log(h.length);
