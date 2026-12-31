# Estilo de código

Que todo parezca escrito por la misma persona.

## Herramientas

- **TypeScript** con `strict`. Sin `any` ni `@ts-ignore`.
- **Prettier** decide el formato. No se discute ni se ajusta a mano.
- **ESLint** sin errores ni advertencias.

## Comentarios

- Explican el porqué, no el qué. Si el código ya lo dice, sobra.
- Una línea, en español y con palabras normales.
- Sin guiones largos, emojis, separadores decorativos ni frases de relleno.
- Sin comentarios que narren el cambio, como "ahora usamos" o "se agregó".

```ts
// Mal: obtiene los documentos ordenados por fecha
// Bien: se ordena por la fecha del documento porque hay circulares que se suben tarde
```

Un atajo con límite conocido se marca así:

```ts
// atajo: busca solo en el título, mejorar si piden buscar en el contenido
```

## Nombres

El dominio va en español, sin acentos ni ñ. Los términos técnicos quedan en inglés.

| Qué | Cómo | Ejemplo |
|---|---|---|
| Archivos y carpetas | `kebab-case` | `documentos.service.ts`, `tarjeta-documento.tsx` |
| Componentes, clases y tipos | `PascalCase` | `TarjetaDocumento`, `DocumentosService` |
| Variables y funciones | `camelCase`, la función empieza con verbo | `buscarDocumentos` |
| Booleanos | Se leen como pregunta | `estaActivo`, `tieneArchivo` |
| Constantes fijas | `UPPER_SNAKE_CASE` | `TAMANO_MAXIMO_MB` |
| Variables de entorno | `UPPER_SNAKE_CASE` | `DATABASE_URL` |

Los textos que ve el usuario van en español correcto, con acentos.

## Reglas

- Busca antes de crear: en el proyecto, en el framework y en la biblioteca estándar.
- Una función hace una cosa.
- Nada "por si acaso": ni opciones, ni capas, ni parámetros que nadie pidió.
- Los datos externos se validan al entrar: peticiones, variables de entorno y respuestas de terceros.
- En pantalla, cada vista con datos resuelve cuatro estados: cargando, vacío, error y con datos.
- HTML semántico, etiquetas en los formularios y uso completo con teclado.

## Nunca

- Agregar una dependencia que `ai/handoff/siguiente.md` no autorice. Se pide en `reporte.md` y se espera respuesta.
- Copiar y pegar lógica.
- Dejar `console.log`, código comentado o archivos sin uso.
- Usar `as` para callar un error de tipos.
- Subir `ai/`, `.env`, claves o datos personales.

## Errores

- Se atrapan solo donde se puede hacer algo útil. Un `catch` vacío está prohibido.
- El backend responde con las excepciones de Nest y un mensaje claro en español.
- Al usuario nunca le llegan trazas, consultas ni mensajes de la base de datos.
- El detalle técnico va al registro, sin correos, tokens ni claves.
- La pantalla dice qué pasó y qué puede hacer la persona: "No pudimos cargar los documentos. Intenta de nuevo."

## Git

- La primera rama sale de `development` y cada una de las siguientes sale de la anterior.
- Con el MVP completo, la última se integra a `development` y se abre un PR a `main`.
- Ramas: `feat/01-nombre-corto`, `fix/02-nombre-corto`.
- Commits en español y en infinitivo: `Agregar filtro por año`. Un commit, un cambio.
- Sin `Co-Authored-By` ni firmas de herramientas.
