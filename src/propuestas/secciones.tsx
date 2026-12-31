'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import barra from './barra-fija.module.css';
import { listarEnlaces, type Vista } from './menu';
import { InicioEnBarra } from './inicio-en-barra';
import css from './secciones.module.css';
import { useBarraFija } from './use-barra-fija';
import { usePropuesta } from './use-propuesta';

// Menú de A y B. En C son carpetas, en carpetas.tsx
export function Secciones({ vista, marca }: { vista: Vista; marca: ReactNode }) {
  const propuesta = usePropuesta();
  const { hueco, lista, estaFija } = useBarraFija();
  const enlaces = listarEnlaces(vista);

  return (
    <header className={css.cabecera}>
      {marca}
      <div ref={hueco} className={css.hueco} data-cuantos={enlaces.length}>
        <nav aria-label="Secciones" className={`${css.menu} ${barra.menu}`} data-fija={estaFija}>
          <ul ref={lista}>
            <InicioEnBarra vista={vista} />
            {enlaces.map(({ id, nombre, ruta }) => (
              <li key={id}>
                <Link
                  href={`/${propuesta}/${ruta}`}
                  aria-current={id === vista ? 'page' : undefined}
                >
                  {nombre}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
