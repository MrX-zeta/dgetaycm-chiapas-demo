# Demo de propuestas DGETAYCM Chiapas

Sitio estático con tres propuestas de diseño para la biblioteca de documentos de los planteles: A. Clásica, B. Parcelas y C. Expediente. Los documentos, planteles y fechas son de ejemplo. No tiene servidor ni base de datos, y nada de lo que se escribe se guarda.

## Correrla

Necesita Node 22 o más nuevo.

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

Para verla como quedará publicada:

```bash
npm run build
npm run vista
```

Abre `http://localhost:4173`. Sirve la carpeta `out/`.

## Revisarla

| Orden | Qué hace |
|---|---|
| `npm run lint` | ESLint y Prettier |
| `npm run tipos` | TypeScript |
| `npm test` | Pruebas de búsqueda, filtros, orden y archivos |
| `npm run test:e2e` | Recorridos en Chromium sobre `out/`. Antes: `npm run build` y, la primera vez, `npx playwright install chromium` |

Para ver estados que casi nunca aparecen, agrega a la dirección:

- `?espera=4000`: carga lenta, con esqueletos y el aviso de los 3 segundos.
- `?falla=1`: error de carga. Al reintentar, funciona.

## Publicarla en Vercel

1. En Vercel, elige **Add New > Project** e importa este repositorio.
2. Deja lo que detecta: framework Next.js y la orden `npm run build`. No lleva variables de entorno.
3. En **Settings > Git**, elige la rama que se publica.
4. Pulsa **Deploy**.

Todas las páginas llevan `noindex, nofollow`, así que no salen en buscadores, pero cualquiera con el enlace puede abrirlas.

## Dónde está cada cosa

| Carpeta | Contenido |
|---|---|
| `src/app` | Rutas, portada y política de privacidad |
| `src/vistas` | Las seis vistas, comunes a las tres propuestas |
| `src/propuestas` | Lo que cambia: marco, menú y carpetas |
| `src/componentes` | Piezas compartidas |
| `src/datos` | Datos de ejemplo, filtros y textos |
| `src/estilos` | Colores, tipografías y medidas de cada propuesta |

`ListaAnimada` y `RamasPlanteles` son adaptaciones de React Bits, con licencia MIT y Commons Clause: se pueden usar en el sitio, no redistribuirse sueltas.
