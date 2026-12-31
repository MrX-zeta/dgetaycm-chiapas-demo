'use client';

import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import barra from './barra-fija.module.css';
import css from './carpetas.module.css';
import { InicioEnBarra } from './inicio-en-barra';
import { listarEnlaces, type Enlace, type Vista } from './menu';
import { useBarraFija } from './use-barra-fija';
import { usePropuesta } from './use-propuesta';

// En celular, las carpetas de Inicio se escalonan a la izquierda, al centro y a la derecha
const LADOS = ['izquierda', 'centro', 'derecha', 'centro'];

export function Carpetas({ vista, children }: { vista: Vista; children: ReactNode }) {
  const propuesta = usePropuesta();
  const { hueco, lista, estaFija } = useBarraFija();
  const enPanel = vista === 'subir';
  const enBusqueda = vista === 'busqueda';
  const recientes: Enlace = {
    id: enBusqueda ? 'busqueda' : 'inicio',
    nombre: enBusqueda ? 'Resultados' : 'Recientes',
    ruta: '',
  };
  const enlaces = enPanel ? listarEnlaces(vista) : [recientes, ...listarEnlaces(vista)];
  const elegida = enlaces.findIndex(({ id }) => id === vista);

  // Las de la derecha van hasta atrás y la elegida pasa al frente
  const alFrente = enlaces.map((_, i) => i).filter((i) => i !== elegida);
  const calcularNivel = (i: number) =>
    i === elegida ? enlaces.length - 1 : alFrente.length - 1 - alFrente.indexOf(i);

  return (
    <div
      className={css.carpetas}
      data-vista={vista}
      data-orilla={
        elegida === 0 ? 'primera' : elegida === enlaces.length - 1 ? 'ultima' : undefined
      }
      data-columna={enPanel ? elegida : (elegida - 1) % 3}
      style={{ '--cuantas': enlaces.length } as CSSProperties}
    >
      <div ref={hueco} className={css.hueco}>
        <nav aria-label="Secciones" className={`${css.menu} ${barra.menu}`} data-fija={estaFija}>
          <ul ref={lista}>
            <InicioEnBarra vista={vista} />
            {enlaces.map(({ id, nombre, ruta }, i) => (
              <li
                key={id}
                className={css.carpeta}
                data-id={id}
                data-lado={LADOS[i % LADOS.length]}
                data-fila={
                  i > 0 && Math.ceil(i / 3) === Math.ceil(elegida / 3) ? 'frente' : 'atras'
                }
                style={{ '--nivel': calcularNivel(i) } as CSSProperties}
              >
                <Link
                  href={`/${propuesta}/${ruta}`}
                  aria-current={i === elegida ? 'page' : undefined}
                >
                  {nombre}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className={css.cuerpo}>{children}</div>
    </div>
  );
}
