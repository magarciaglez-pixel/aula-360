// node herramientas/crear.mjs <id>  →  une fuente/<id>/ en experiencias/<id>/index.html (un solo archivo, sin nada externo)
import { build } from 'esbuild'; import fs from 'fs'; import path from 'path'; import { pathToFileURL } from 'url';
const id = process.argv[2], raiz = path.resolve(import.meta.dirname, '..'), f = `${raiz}/fuente/${id}`;
if (!id || !fs.existsSync(f)) { console.error('Falta fuente/' + id); process.exit(1); }
const sale = id === '_ejemplo' ? `${raiz}/capturas/_ejemplo` : `${raiz}/experiencias/${id}`; fs.mkdirSync(sale, { recursive: true });
if (id === 'corazon') {                                          // visita anterior, con su propio motor (three 0.170 desde fuente)
  console.error('El corazón usa otro motor: edita experiencias/corazon/index.html con cuidado.'); process.exit(1);
}
const { META } = await import(pathToFileURL(`${f}/contenido.js`)); if (META.id !== id) throw Error('META.id no coincide con la carpeta');
const r = await build({ entryPoints: [`${f}/visita.js`], bundle: true, minify: true, format: 'esm', write: false, charset: 'utf8', legalComments: 'none', loader: { '.jpg': 'dataurl', '.png': 'dataurl', '.webp': 'dataurl' }, nodePaths: [`${raiz}/node_modules`] });
const html = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const fuentes = [500, 600, 700].map(w => `@font-face{font-family:Barlow;font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(`${raiz}/node_modules/@fontsource/barlow/files/barlow-latin-${w}-normal.woff2`).toString('base64')}) format("woff2")}`).join('');
const cf = `${f}/creditos.json`, cr = fs.existsSync(cf) ? JSON.parse(fs.readFileSync(cf, 'utf8')) : [];
const creditos = cr.length ? `<details><summary>Créditos de las imágenes</summary><ul>${cr.map(c => `<li><a href="${html(c.url)}" target="_blank" rel="noopener">${html(c.obra)}</a>. ${html(c.autor)}. ${html(c.licencia)}</li>`).join('')}</ul></details>` : '';
const d = { id, creditos, titulo: html(META.titulo), entrada: html(META.entrada), fuentes, codigo: r.outputFiles[0].text.replace(/<\/script/g, '<\\/script') };
const h = fs.readFileSync(`${raiz}/herramientas/plantilla.html`, 'utf8').replace(/\{\{(\w+)\}\}/g, (_, k) => d[k]).replace('<html lang="es">', '<html lang="es">\n<!-- Incluye three.js (licencia MIT, © three.js authors) y la tipografía Barlow (SIL OFL) -->');
fs.writeFileSync(`${sale}/index.html`, h); if (fs.existsSync(`${f}/autoevaluacion.js`)) fs.copyFileSync(`${f}/autoevaluacion.js`, `${sale}/autoevaluacion.js`);
console.log(`${id}: ${(h.length / 1e6).toFixed(2)} MB`);
