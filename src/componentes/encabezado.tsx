'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { usePropuesta } from '@/propuestas/use-propuesta';
import css from './encabezado.module.css';

type Miga = { texto: string; ruta?: string };
type Props = { migas?: Miga[]; titulo: ReactNode; descripcion?: ReactNode };

export function Encabezado({ migas, titulo, descripcion }: Props) {
  const propuesta = usePropuesta();
  return (
    <div className={css.encabezado}>
      {migas && (
        <nav aria-label="Ruta">
          <ol className={css.migas}>
            {[{ texto: 'Inicio', ruta: '' }, ...migas].map(({ texto, ruta }) => (
              <li key={texto}>
                {ruta === undefined ? (
                  <span aria-current="page">{texto}</span>
                ) : (
                  <Link href={`/${propuesta}/${ruta}`}>{texto}</Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}
      <h1 className={css.titulo}>{titulo}</h1>
      {descripcion && <div className={css.descripcion}>{descripcion}</div>}
    </div>
  );
}
