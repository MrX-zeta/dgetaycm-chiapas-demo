'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useParametros } from '@/componentes/parametros';
import css from './cambio-propuesta.module.css';
import { NOMBRES, PROPUESTAS } from './propuestas';
import { usePropuesta } from './use-propuesta';

export function CambioPropuesta() {
  const actual = usePropuesta();
  const consulta = useParametros().toString();
  const vista = usePathname().replace(/^\/[^/]+/, '');

  return (
    <nav aria-label="Cambiar de propuesta" className={css.cambio}>
      {PROPUESTAS.map((propuesta) => (
        <Link
          key={propuesta}
          href={`/${propuesta}${vista}${consulta && `?${consulta}`}`}
          aria-label={NOMBRES[propuesta]}
          aria-current={propuesta === actual ? 'true' : undefined}
        >
          {propuesta.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}
