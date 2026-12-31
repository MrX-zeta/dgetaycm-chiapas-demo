// Sirve out/ como lo haría cualquier alojamiento estático: para verla compilada y para Playwright
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';

const RAIZ = join(import.meta.dirname, '../out');
const PUERTO = 4173;
const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.ico': 'image/x-icon',
};

createServer((peticion, respuesta) => {
  const { pathname, search } = new URL(peticion.url, 'http://localhost');
  let archivo = join(RAIZ, normalize(decodeURIComponent(pathname)));
  if (existsSync(archivo) && statSync(archivo).isDirectory()) {
    if (!pathname.endsWith('/')) {
      respuesta.writeHead(308, { Location: `${pathname}/${search}` }).end();
      return;
    }
    archivo = join(archivo, 'index.html');
  }
  const existe = archivo.startsWith(RAIZ) && existsSync(archivo);
  if (!existe) archivo = join(RAIZ, '404.html');
  respuesta.writeHead(existe ? 200 : 404, { 'Content-Type': TIPOS[extname(archivo)] ?? '' });
  createReadStream(archivo).pipe(respuesta);
}).listen(PUERTO, () => process.stdout.write(`http://localhost:${PUERTO}\n`));
