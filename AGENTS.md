# Instrucciones para la IA

Cómo tiene que trabajar la IA en este proyecto.

## El proyecto

Una demo con las tres propuestas de diseño de la biblioteca de documentos de los planteles de Chiapas. Sirve para que la responsable del área elija una. Todo es de ejemplo y nada se guarda.

## En Claude Code

`CLAUDE.md` solo contiene `@AGENTS.md`. Las instrucciones se cambian aquí, no allá.

## Antes de tocar nada, lee

1. `ai/handoff/siguiente.md`: la tarea
2. `PRODUCT.md`
3. `DESIGN.md`
4. `CODE_STYLE.md`

Si algo contradice a `siguiente.md`, gana `siguiente.md`: aquí no hay rama `development` ni backend. Si falta un documento que la tarea necesita, detente y anótalo en `ai/handoff/reporte.md`.

## Skills de diseño

Úsalas en tareas de interfaz, no en las de backend. Carga solo las de tu tarea.

| Skill | Cuándo |
|---|---|
| `impeccable` | Al construir o pulir una vista |
| `ui-ux-pro-max` | Dudas de accesibilidad, formularios, navegación o adaptación a celular |
| `design-taste-frontend` (taste-skill) | Crítica visual de una vista terminada |
| `animate` | Antes de escribir cualquier movimiento |
| `figma:figma-design-to-code` | Al pasar una pantalla de Figma a código |
| `figma:figma-generate-library` | Al crear variables y componentes en Figma |
| `figma:figma-generate-design` | Al armar o cambiar pantallas en Figma |
| `figma:figma-code-connect` | Aún no: Figma la limita a planes Organization y Enterprise |

- Si una skill contradice a `DESIGN.md`, gana `DESIGN.md`.
- Ninguna autoriza dependencias, secciones ni textos nuevos.
- Si una no está instalada, sigue sin ella y anótalo en el reporte.

## Cómo trabajas

1. Haz solo lo que pide `siguiente.md`. Si ves otra mejora, anótala en el reporte.
2. Crea la rama indicada, a partir de la rama indicada.
3. Busca si ya existe algo parecido antes de crear.
4. Elige el cambio más pequeño que resuelva la tarea completa.
5. Escribe la prueba junto con el código.
6. Haz commits pequeños y push a la rama de la tarea, sin pedir permiso.
7. Los commits y PR van sin coautoría ni mención a la IA.
8. No integres a `development` ni a `main`: eso lo decide el revisor.

## Nunca

- Inventar requisitos, datos de planteles ni textos institucionales.
- Agregar dependencias sin preguntar.
- Escribir secretos, correos o datos personales en el código, las pruebas o los documentos.
- Cambiar los documentos de la raíz sin que la tarea lo pida.
- Borrar o saltarse una prueba para que todo pase.
- Decir que algo funciona sin haberlo ejecutado.

## Al terminar

1. Ejecuta lint, tipos, pruebas y build.
2. Llena `ai/handoff/reporte.md`: qué cambió, qué falta y el resultado real de cada orden.
3. Señala qué debe revisar la persona con más cuidado.
