// Importa los productos exportados por la extensión hacia el sitio Astro.
//
// Uso:
//   npm run importar "C:\Users\TuUsuario\Downloads\MiReventa"
//   (o define la variable de entorno TIENDA_ORIGEN con esa ruta)
//
// Por cada carpeta <origen>/<slug>/ con un producto.json:
//   - producto.json  →  src/content/productos/<slug>/producto.json
//   - imágenes       →  public/productos/<slug>/imagen_XX.jpg
import { existsSync, mkdirSync, readdirSync, statSync, copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const origenArg = process.argv[2] || process.env.TIENDA_ORIGEN || '';

if (!origenArg) {
  console.error('Uso: npm run importar "C:\\...\\Downloads\\MiReventa"');
  console.error('O define la variable de entorno TIENDA_ORIGEN.');
  process.exit(1);
}

const origen = resolve(origenArg);
const raiz = process.cwd();
const destContent = join(raiz, 'src', 'content', 'productos');
const destPublic = join(raiz, 'public', 'productos');

if (!existsSync(origen)) {
  console.error('No existe la carpeta de origen:', origen);
  process.exit(1);
}

const slugify = (s) =>
  String(s)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

let importados = 0;
const folders = readdirSync(origen).filter((f) => statSync(join(origen, f)).isDirectory());

for (const folder of folders) {
  const jsonPath = join(origen, folder, 'producto.json');
  if (!existsSync(jsonPath)) continue;

  let data;
  let jsonText;
  try {
    jsonText = readFileSync(jsonPath, 'utf8').replace(/^\uFEFF/, '');
    data = JSON.parse(jsonText);
  } catch (e) {
    console.warn(`⚠ "producto.json" inválido en "${folder}" — se omite`);
    continue;
  }

  const slug = slugify(data.slug || folder) || folder;

  // 1) Reescribir el JSON limpio (sin BOM ni basura) en el destino
  const cdir = join(destContent, slug);
  mkdirSync(cdir, { recursive: true });
  writeFileSync(join(cdir, 'producto.json'), JSON.stringify(data, null, 2), 'utf8');

  // 2) Copiar las imágenes
  const pdir = join(destPublic, slug);
  mkdirSync(pdir, { recursive: true });
  let imgs = 0;
  for (const img of data.imagenes || []) {
    const src = join(origen, folder, img);
    if (existsSync(src)) {
      copyFileSync(src, join(pdir, img));
      imgs++;
    }
  }

  console.log(`✓ "${slug}": producto.json + ${imgs} imágenes`);
  importados++;
}

console.log(`\nImportados ${importados} productos.`);
console.log('Ahora ejecuta: npm run dev  (y abre http://localhost:4321)');
