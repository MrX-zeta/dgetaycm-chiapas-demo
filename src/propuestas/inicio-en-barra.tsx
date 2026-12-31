import Link from 'next/link';
import css from './barra-fija.module.css';
import type { Vista } from './menu';
import { usePropuesta } from './use-propuesta';

// Solo se ve en la barra fija de celular, cuando el nombre del sitio ya salió de la pantalla
export function InicioEnBarra({ vista }: { vista: Vista }) {
  return (
    <li className={css.inicio}>
      <Link href={`/${usePropuesta()}/`} aria-current={vista === 'inicio' ? 'page' : undefined}>
        Inicio
      </Link>
    </li>
  );
}
