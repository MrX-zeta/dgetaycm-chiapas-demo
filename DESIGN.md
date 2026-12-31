# Diseño

Cómo se ve, cómo se siente y cómo se mueve.

**Estado:** falta elegir la propuesta; se decidirá con una demo de las tres. Paleta, tipografía y composición siguen abiertas; el resto ya aplica.

## Dirección

- Diseño plano, con color sólido y formas simples.
- Un toque de vidrio, solo donde deja ver algo detrás.
- Fondo claro, nunca blanco puro: `#F8F8FA`, `#F1F1F1` o `#F5F5F5`.
- Sin logotipos ni escudos. El nombre va en texto.
- El aviso de que es una propuesta y no un sitio oficial va solo en la política de privacidad.

## Propuestas en Figma

[Archivo de Figma](https://www.figma.com/design/Ye2ymMj4W2fJIuk9IV1Qjk/DGETAYCM-Chiapas), con Inicio en escritorio y celular.

| Propuesta | Idea | Tipografía | Colores |
|---|---|---|---|
| A. Clásica | Barra de secciones redondeada arriba, título, buscador y documentos | IBM Plex Serif y IBM Plex Sans | `#0249E1` `#111111` `#D3D5DC` `#E7E8EC` |
| B. Parcelas | Bento de 3 tarjetas, buscador a todo lo ancho | Source Serif 4 y Source Sans 3 | `#A9C6A0` `#090909` `#DCDCD8` `#FCFCFB` |
| C. Expediente | Buscador grande y secciones como carpetas | Public Sans | `#EBD09A` `#131313` `#4A4A47` `#90908B` `#B7B7B2` `#D2D2CF` `#E3E3E0` |

El primer color de cada propuesta es su único acento; los demás son neutros. D. Horizonte quedó descartada por genérica.

Título de Inicio: "Área académica DGETAYCM Chiapas", sin frase de presentación. Las secciones siempre a la vista, nunca en un menú de hamburguesa.

En A y B la barra se queda fija al bajar (`position: sticky; top: 16px`), en el sitio y en el panel:

- Esquinas de 20 px. En A es negra; en B, de vidrio. En Inicio de B se suma el del buscador: si va lento en celulares sencillos, el buscador pasa a color sólido.
- En celular, al bajar pasa de dos filas a una de 56 px que se desliza, con la sección actual a la vista.
- `scroll-padding-top` igual a la altura de la barra, para que no tape títulos ni campos con foco.

En C, las carpetas se convierten en barra fija cuando salen de la pantalla por arriba, y vuelven a ser carpetas al regresar:

- Barra negra de 60 px, 56 px en celular, con esquinas de 20 px. La sección actual va en manila.
- Es un solo `nav` que cambia de forma, no dos menús. El cambio lo detecta un `IntersectionObserver`.
- Las carpetas se desvanecen y la barra baja 8 px hasta su lugar en 200 ms. Con movimiento reducido, el cambio es inmediato.
- El espacio de las carpetas se conserva, para que el contenido no brinque.

Bento de B: 4 columnas en escritorio y una en celular, espacios de 16 px y esquinas de 24 px. Las secciones van en el encabezado, así una sección nueva no agrega tarjetas.

En Figma, la identidad visual está hasta arriba: "Paletas y especificaciones", "Componentes" y "Mapa de Chiapas". Debajo, cada propuesta tiene una sección web y otra de celular.

## Vistas

| # | Vista | Para quién |
|---|---|---|
| 1 | Inicio | Público |
| 2 | Sección, con filtros | Público |
| 3 | Búsqueda | Público |
| 4 | Documento | Público |
| 5 | Planteles, con mapa | Público |
| 6 | Plantel, con sus requisitos | Público |
| 7 | Entrar | Panel |
| 8 | Documentos | Panel |
| 9 | Subir documento | Panel |
| 10 | Planteles | Panel |

La vista 2 está maquetada para cada sección:

| Sección | Forma |
|---|---|
| Circulares | Lista con filtros |
| Área Académica | Agrupada por temas, con semestre y ciclo |
| Manuales | Agrupada por temas |
| Requisitos | Se elige el plantel y se ven sus documentos |
| Calendario | El archivo se ve en pantalla, con descarga y ciclos anteriores |

La vista 9 incluye una vista previa antes de publicar. En celular, Planteles abre con la lista y el mapa va en un botón.

El mapa se dibujó con datos de Natural Earth, de dominio público. Los planteles que aparecen son de ejemplo.

Al agregar un plantel, se escribe su nombre o número y aparecen sugerencias con su municipio. Elegir una llena nombre, municipio y marcador. Si no aparece, se elige el municipio y se toca el mapa o se arrastra el marcador. Con teclado, el marcador se mueve con las flechas. Nunca se piden coordenadas.

Las sugerencias salen de una lista propia de planteles de Chiapas, no de un servicio externo.

Las extensiones se muestran como ramas de su plantel, que se abren y cierran.

### Esqueletos de carga

Los llevan todas las vistas que esperan datos: 1 a 6, 8 y 10. En Figma faltan los de Área Académica, Manuales, Requisitos y Calendario. Entrar y Subir documento no los necesitan.

- Solo se vuelve esqueleto lo que llega del servidor. Menú, títulos fijos, filtros y buscador se ven y se usan desde el inicio.
- Miden lo mismo que el contenido real, para que nada brinque.
- Aparecen si la espera pasa de 200 ms. A los 3 segundos se muestra "Preparando el sitio, tarda unos segundos", porque el sistema puede estar dormido.
- El contenedor lleva `aria-busy="true"` y las barras `aria-hidden="true"`.
- Si la carga falla, se reemplazan por un mensaje con botón para reintentar.

```css
.barra {
  border-radius: 6px;
  background: var(--linea);
  animation: pulso 900ms ease-in-out infinite alternate;
}

@keyframes pulso {
  to { opacity: 0.5; }
}

@media (prefers-reduced-motion: reduce) {
  .barra { animation: none; }
}
```

## Color

- Sin tonos fosforescentes: `#ABF43F`, `#E1FB15` y `#DAFB71` quedaron descartados porque restan seriedad.
- Base en negro, blanco y grises, con un solo color de acento por pantalla. Éxito y error son aparte.
- Milpa y manila son fondos, nunca texto sobre claro.
- Sobre ellos el texto va oscuro. Sobre `#0249E1` y negro, va claro.
- Contraste mínimo: 4.5:1 en texto y 3:1 en bordes de controles.
- Un estado nunca se distingue solo por color: lleva texto o icono.

### Tipos de archivo

Etiqueta de color con el tipo escrito, en listas, archivos adjuntos y formulario de subida. Son la excepción a la regla de un solo acento, junto con éxito y error.

| Tipo | Extensiones | Fondo | Texto |
|---|---|---|---|
| PDF | pdf | `#F5D5D1` | `#8F1D18` |
| Word | doc, docx | `#D3E0F6` | `#17458F` |
| Excel | xls, xlsx | `#D0E8D7` | `#14592F` |
| Imagen | jpg, png, webp | `#E3DAF1` | `#553285` |

El texto siempre va: el color ayuda, pero no es la única señal. No se usan los logotipos de Adobe ni de Microsoft.

## Texto y espacio

- Cuerpo desde 16 px; datos secundarios desde 14 px.
- Zonas que se tocan de 44 x 44 px como mínimo, con 8 px entre ellas.
- Se diseña primero a 360 px de ancho.
- Las fuentes se sirven desde el sitio con `next/font`, no desde Google.

## Vidrio

```css
.vidrio {
  background: color-mix(in srgb, var(--claro) 72%, transparent);
  border: 1px solid color-mix(in srgb, var(--claro) 85%, transparent);
  backdrop-filter: blur(14px);
}
@supports not (backdrop-filter: blur(1px)) {
  .vidrio { background: var(--claro); }
}
```

Uno por pantalla visible: el desenfoque es costoso en celulares sencillos. El texto encima debe leerse sobre el color más difícil que pase por detrás.

## Componentes de React Bits

Se usa la variante TypeScript + CSS, no la de JavaScript, con `theme="light"` y los colores del proyecto. La licencia es MIT con Commons Clause: se pueden usar en el sitio, no redistribuirlos sueltos.

| Componente | Dónde | Cambios obligatorios |
|---|---|---|
| `BranchedMenu` | Planteles y sus extensiones | Separar la flecha, que abre, del nombre, que elige el plantel: como viene, un elemento con ramas solo se abre. Agregar el municipio en cada fila. Cambiar los colores claros por los del proyecto |
| `AnimatedList` | Documentos recientes | Convertir cada fila en un enlace real dentro de `ul`. Como viene, usa `listbox` y no permite abrir en otra pestaña |
| `SwipeRow` | Documentos del panel, en celular | `fullSwipe={false}` y confirmación antes de eliminar, porque el archivo se borra de verdad. En escritorio, botón visible. Traducir "actions revealed" y "Release to" |

`CardNav` queda fuera: esconde las secciones detrás de un botón.

Dependencias que requieren: `@hugeicons/react`, `@hugeicons/core-free-icons` y, solo `SwipeRow`, `motion`. Se instalan cuando `siguiente.md` las autorice.

## Movimiento

```css
:root {
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-resorte: cubic-bezier(0.3, 1.35, 0.5, 1);
  --ease-pestana: cubic-bezier(0.34, 1.56, 0.64, 1);
}
@media (prefers-reduced-motion: reduce) {
  *, ::before, ::after {
    animation-duration: 1ms !important;
    animation-iteration-count: 1 !important;
    transition-property: opacity, color, background-color, border-color !important;
  }
}
```

- Nada se mueve sin comunicar algo: respuesta, cambio de estado o de dónde viene.
- El movimiento nunca retrasa la lectura ni bloquea un clic.
- Los efectos al pasar el cursor van dentro de `@media (hover: hover) and (pointer: fine)`.

| Microinteracción | Dónde | Notas |
|---|---|---|
| Código en 6 casillas | Entrar al panel | Sin `maxLength`: impediría que el gestor de contraseñas llene el código completo. El foco lleva además una línea oscura, porque el naranja solo no alcanza 3:1 |
| Pestañas con fondo deslizante | Secciones, si se elige C; filtros del panel | |
| "Compartir" se vuelve menú | Detalle de documento | Copiar enlace, WhatsApp y correo |
| Botón con tres estados | Publicar documento | Dice "Publicado" en vez de "Enviado" |
| Telón entre páginas | Sitio público | No aparece en la primera carga ni al filtrar |
| Campo de contraseña con medidor | No aplica | El acceso es con Google y código. El sistema no guarda contraseñas |

## Código de referencia

React y CSS Modules, sin dependencias. Los tipos y el comportamiento están probados; el ritmo se ajusta viéndolo en un celular real. Supone `* { box-sizing: border-box; }`, la clase `solo-lector` y las variables `--tinta`, `--claro`, `--superficie`, `--linea`, `--foco`, `--exito`, `--error` y `--acento`.

### Código de 6 casillas

`campo-codigo.tsx`

```tsx
'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import css from './campo-codigo.module.css';

const LARGO = 6;
const VACIO = Array<string>(LARGO).fill('');

type Props = { alCompletar: (codigo: string) => Promise<boolean> };

export function CampoCodigo({ alCompletar }: Props) {
  const [digitos, setDigitos] = useState(VACIO);
  const [estado, setEstado] = useState<'libre' | 'validando' | 'correcto' | 'error'>('libre');
  const casillas = useRef<(HTMLInputElement | null)[]>([]);

  // Sin maxLength: el gestor de contraseñas y el pegado entregan los 6 dígitos en una sola casilla
  async function escribir(indice: number, texto: string) {
    const nuevos = texto.replace(/\D/g, '').slice(0, LARGO).split('');
    const inicio = nuevos.length === LARGO ? 0 : indice;
    const siguiente = [...digitos];
    if (nuevos.length === 0) siguiente[indice] = '';
    nuevos.slice(0, LARGO - inicio).forEach((digito, i) => (siguiente[inicio + i] = digito));
    setDigitos(siguiente);
    setEstado('libre');
    if (nuevos.length > 0) casillas.current[Math.min(inicio + nuevos.length, LARGO - 1)]?.focus();
    if (!siguiente.every(Boolean)) return;

    setEstado('validando');
    if (await alCompletar(siguiente.join(''))) return setEstado('correcto');
    setEstado('error');
    setDigitos(VACIO);
    casillas.current[0]?.focus();
  }

  function borrar(indice: number, evento: KeyboardEvent) {
    if (evento.key === 'Backspace' && !digitos[indice]) casillas.current[indice - 1]?.focus();
  }

  return (
    <fieldset className={css.grupo} data-estado={estado}>
      <legend>Código de 6 dígitos</legend>
      {digitos.map((digito, i) => (
        <input
          key={i}
          ref={(nodo) => {
            casillas.current[i] = nodo;
          }}
          className={css.casilla}
          data-lleno={digito ? '' : undefined}
          value={digito}
          inputMode="numeric"
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          aria-label={`Dígito ${i + 1}`}
          aria-invalid={estado === 'error'}
          readOnly={estado === 'validando' || estado === 'correcto'}
          onFocus={(e) => e.target.select()}
          onChange={(e) => void escribir(i, e.target.value)}
          onKeyDown={(e) => borrar(i, e)}
        />
      ))}
      <p role="status">
        {estado === 'correcto' && 'Código correcto'}
        {estado === 'error' && 'El código no coincide. Escríbelo de nuevo.'}
      </p>
    </fieldset>
  );
}
```

`campo-codigo.module.css`

```css
.grupo { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; }
.grupo p { flex-basis: 100%; margin: 0; }
.casilla {
  width: 48px; height: 56px; border: 1.5px solid var(--linea); border-radius: 12px;
  background: var(--superficie); color: var(--tinta); font: inherit; font-size: 24px; text-align: center;
  transition: border-color 150ms ease, box-shadow 150ms ease;
}
.casilla:focus {
  outline: 2px solid transparent; border-color: var(--foco);
  box-shadow: inset 0 0 0 1px var(--tinta), 0 0 0 4px color-mix(in srgb, var(--foco) 35%, transparent);
}
.casilla[data-lleno] { animation: salto 160ms var(--ease-out); }
.grupo[data-estado='correcto'] .casilla { border-color: var(--exito); }
.grupo[data-estado='error'] .casilla { border-color: var(--error); }
.grupo[data-estado='error'] { animation: sacudida 320ms var(--ease-out); }
@keyframes salto { 50% { transform: translateY(-4px); } }
@keyframes sacudida { 20%, 60% { transform: translateX(-6px); } 40%, 80% { transform: translateX(6px); } }
```

### Pestañas

`pestanas.tsx`

```tsx
'use client';

import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import css from './pestanas.module.css';

type Pestana = { id: string; titulo: string; contenido: ReactNode };

export function Pestanas({ etiqueta, pestanas }: { etiqueta: string; pestanas: Pestana[] }) {
  const base = useId();
  const [activa, setActiva] = useState(0);
  const [lado, setLado] = useState(1);
  const botones = useRef<(HTMLButtonElement | null)[]>([]);
  const fondo = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    function mover() {
      const boton = botones.current[activa];
      if (!boton || !fondo.current) return;
      fondo.current.style.transform = `translateX(${boton.offsetLeft}px)`;
      fondo.current.style.width = `${boton.offsetWidth}px`;
    }
    mover();
    window.addEventListener('resize', mover);
    return () => window.removeEventListener('resize', mover);
  }, [activa]);

  function cambiar(indice: number) {
    if (indice === activa) return;
    setLado(indice > activa ? 1 : -1);
    setActiva(indice);
    botones.current[indice]?.focus();
  }

  function teclas(evento: KeyboardEvent) {
    const total = pestanas.length;
    if (evento.key === 'ArrowRight') cambiar((activa + 1) % total);
    if (evento.key === 'ArrowLeft') cambiar((activa - 1 + total) % total);
  }

  const actual = pestanas[activa];
  if (!actual) return null;

  return (
    <>
      <div role="tablist" aria-label={etiqueta} className={css.lista} onKeyDown={teclas}>
        <span ref={fondo} className={css.fondo} aria-hidden="true" />
        {pestanas.map((pestana, i) => (
          <button
            key={pestana.id}
            ref={(nodo) => {
              botones.current[i] = nodo;
            }}
            type="button"
            role="tab"
            id={`${base}-${pestana.id}`}
            aria-selected={i === activa}
            aria-controls={`${base}-panel`}
            tabIndex={i === activa ? 0 : -1}
            onClick={() => cambiar(i)}
          >
            {pestana.titulo}
          </button>
        ))}
      </div>
      <div
        key={actual.id}
        role="tabpanel"
        id={`${base}-panel`}
        aria-labelledby={`${base}-${actual.id}`}
        className={css.panel}
        data-lado={lado}
      >
        {actual.contenido}
      </div>
    </>
  );
}
```

`pestanas.module.css`

```css
.lista { position: relative; display: inline-flex; gap: 4px; padding: 4px; border-radius: 14px; }
.lista button {
  position: relative; height: 44px; padding: 0 16px; border: 0; border-radius: 10px;
  background: none; color: inherit; font: inherit; cursor: pointer;
}
.fondo {
  position: absolute; top: 4px; bottom: 4px; left: 0; border-radius: 10px;
  background: color-mix(in srgb, var(--claro) 66%, transparent); backdrop-filter: blur(12px);
  transition: transform 450ms var(--ease-pestana), width 450ms var(--ease-pestana);
}
.panel { --desde: 14px; animation: entrar 300ms var(--ease-out); }
.panel[data-lado='-1'] { --desde: -14px; }
@keyframes entrar { from { opacity: 0; filter: blur(4px); transform: translateX(var(--desde)); } }
```

### Compartir

`compartir.tsx`

```tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import css from './compartir.module.css';

export function Compartir({ titulo, url }: { titulo: string; url: string }) {
  const [abierto, setAbierto] = useState(false);
  const contenedor = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const texto = encodeURIComponent(`${titulo} ${url}`);

  useEffect(() => {
    if (!abierto) return;
    contenedor.current?.querySelector<HTMLElement>('[data-opcion]')?.focus();
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && setAbierto(false);
    const afuera = (e: PointerEvent) => !contenedor.current?.contains(e.target as Node) && setAbierto(false);
    document.addEventListener('keydown', tecla);
    document.addEventListener('pointerdown', afuera);
    return () => {
      document.removeEventListener('keydown', tecla);
      document.removeEventListener('pointerdown', afuera);
      // El botón deja de ser inerte hasta el siguiente cuadro
      requestAnimationFrame(() => boton.current?.focus());
    };
  }, [abierto]);

  const cerrar = () => setAbierto(false);

  return (
    <div ref={contenedor} className={css.contenedor} data-abierto={abierto ? '' : undefined}>
      <button ref={boton} type="button" className={css.boton} aria-expanded={abierto} inert={abierto} onClick={() => setAbierto(true)}>
        Compartir
      </button>
      <ul className={css.opciones} inert={!abierto}>
        <li>
          <button type="button" data-opcion onClick={() => void navigator.clipboard.writeText(url).then(cerrar)}>
            Copiar enlace
          </button>
        </li>
        <li>
          <a href={`https://wa.me/?text=${texto}`} target="_blank" rel="noreferrer" onClick={cerrar}>
            WhatsApp
          </a>
        </li>
        <li>
          <a href={`mailto:?subject=${encodeURIComponent(titulo)}&body=${texto}`} onClick={cerrar}>
            Correo
          </a>
        </li>
      </ul>
    </div>
  );
}
```

`compartir.module.css`

```css
/* El padre reserva 136 x 46 px para que nada se mueva al abrir */
.contenedor {
  position: absolute; top: 0; right: 0; z-index: 10; width: 136px; height: 46px; overflow: hidden;
  border-radius: 14px; background: var(--tinta); color: var(--claro);
  transition: width 500ms var(--ease-resorte), height 500ms var(--ease-resorte), border-radius 500ms var(--ease-resorte);
}
.contenedor[data-abierto] { width: 240px; height: 196px; border-radius: 18px; }
.boton {
  position: absolute; inset: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer;
  transition: opacity 150ms ease, filter 150ms ease;
}
.contenedor[data-abierto] .boton { opacity: 0; filter: blur(4px); }
.opciones {
  position: absolute; inset: 0; display: grid; margin: 0; padding: 8px; list-style: none;
  opacity: 0; transition: opacity 120ms ease;
}
.contenedor[data-abierto] .opciones { opacity: 1; transition: opacity 200ms ease 120ms; }
.opciones :is(a, button) {
  display: flex; align-items: center; width: 100%; height: 100%; padding: 0 14px; border: 0; border-radius: 10px;
  background: none; color: inherit; font: inherit; text-decoration: none; cursor: pointer;
}
```

### Botón Publicar

`boton-publicar.tsx`

```tsx
'use client';

import { useEffect, useState } from 'react';
import css from './boton-publicar.module.css';

const TEXTOS = ['Publicar', 'Publicando', 'Publicado'];
const [INICIAL, CARGANDO, LISTO] = [0, 1, 2];

export function BotonPublicar({ alPublicar }: { alPublicar: () => Promise<boolean> }) {
  const [paso, setPaso] = useState(INICIAL);

  useEffect(() => {
    if (paso !== LISTO) return;
    const espera = setTimeout(() => setPaso(INICIAL), 2500);
    return () => clearTimeout(espera);
  }, [paso]);

  // El formulario muestra el error; el botón solo vuelve a estar disponible
  async function publicar() {
    setPaso(CARGANDO);
    setPaso((await alPublicar()) ? LISTO : INICIAL);
  }

  return (
    <>
      <button type="button" className={css.boton} data-paso={paso} disabled={paso !== INICIAL} aria-label={TEXTOS[paso]} onClick={() => void publicar()}>
        <span className={css.giro} />
        <svg className={css.palomita} viewBox="0 0 24 24">
          <path d="m5 12.5 4.5 4.5L19 7.5" pathLength={1} />
        </svg>
        {TEXTOS.map((texto, i) => (
          <span key={texto} className={css.texto} data-lugar={i < paso ? 'arriba' : i > paso ? 'abajo' : 'centro'}>
            {texto}
          </span>
        ))}
      </button>
      <span role="status" className="solo-lector">
        {paso === LISTO && 'Documento publicado'}
      </span>
    </>
  );
}
```

`boton-publicar.module.css`

```css
.boton {
  position: relative; width: 180px; height: 52px; overflow: hidden; border: 0; border-radius: 26px;
  background: var(--tinta); color: var(--claro); font: inherit; cursor: pointer;
  transition: width 500ms var(--ease-resorte), background-color 200ms ease;
}
.boton[data-paso='1'] { width: 52px; }
.boton[data-paso='2'] { background: var(--exito); color: var(--tinta); }
.texto {
  position: absolute; inset: 0; display: grid; place-items: center;
  transition: transform 200ms var(--ease-out), opacity 200ms var(--ease-out);
}
.texto[data-lugar='abajo'] { transform: translateY(8px); opacity: 0; }
.texto[data-lugar='arriba'] { transform: translateY(-8px); opacity: 0; }
.boton[data-paso='1'] .texto { opacity: 0; }
.boton[data-paso='2'] .texto { padding-left: 24px; }
.giro {
  position: absolute; top: 14px; left: 14px; width: 24px; height: 24px; box-sizing: border-box; opacity: 0;
  border: 2.5px solid currentColor; border-right-color: transparent; border-radius: 50%;
}
.boton[data-paso='1'] .giro { opacity: 1; animation: girar 700ms linear infinite; }
.palomita {
  position: absolute; top: 14px; left: 24px; width: 24px; height: 24px; fill: none; stroke: currentColor;
  stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1; stroke-dashoffset: 1;
}
.boton[data-paso='2'] .palomita { stroke-dashoffset: 0; transition: stroke-dashoffset 300ms var(--ease-out) 200ms; }
@keyframes girar { to { transform: rotate(1turn); } }
```

### Telón entre páginas

`app/(publico)/template.tsx`

```tsx
'use client';

import { useEffect, useState, type ReactNode } from 'react';
import css from './telon.module.css';

let yaCargo = false;

// Next vuelve a montar template.tsx al cambiar de página, no al cambiar los filtros
export default function Template({ children }: { children: ReactNode }) {
  const [conTelon] = useState(yaCargo);
  useEffect(() => {
    yaCargo = true;
  }, []);

  return (
    <>
      {conTelon && <div className={css.telon} aria-hidden="true" />}
      {children}
    </>
  );
}
```

`telon.module.css`

```css
.telon {
  position: fixed; inset: 0; z-index: 100; background: var(--acento); pointer-events: none;
  animation: subir 600ms var(--ease-in-out) forwards;
}
@keyframes subir { to { transform: translateY(-100%); visibility: hidden; } }
@media (prefers-reduced-motion: reduce) { .telon { display: none; } }
```
