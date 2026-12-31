// En Windows, Next 16.5 exporta __next.x/y.txt donde el navegador pide __next.x.y.txt, y la precarga da 404.
// En Linux, como en Vercel, los nombres ya salen bien y esto no encuentra nada que mover.
import { readdirSync, renameSync, rmSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';

const carpetas = readdirSync('out', { recursive: true, withFileTypes: true }).filter(
  (entrada) => entrada.isDirectory() && entrada.name.startsWith('__next.'),
);

for (const { parentPath, name } of carpetas) {
  const carpeta = join(parentPath, name);
  for (const entrada of readdirSync(carpeta, { recursive: true, withFileTypes: true })) {
    if (!entrada.isFile()) continue;
    const archivo = join(entrada.parentPath, entrada.name);
    const nombre = relative(dirname(carpeta), archivo).replaceAll(sep, '.');
    renameSync(archivo, join(dirname(carpeta), nombre));
  }
  rmSync(carpeta, { recursive: true });
}
