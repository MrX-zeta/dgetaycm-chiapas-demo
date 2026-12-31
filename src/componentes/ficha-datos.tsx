import type { ReactNode } from 'react';
import css from './ficha-datos.module.css';

export function FichaDatos({ datos }: { datos: [nombre: string, valor: ReactNode][] }) {
  return (
    <dl className={css.ficha}>
      {datos.map(([nombre, valor]) => (
        <div key={nombre}>
          <dt>{nombre}</dt>
          <dd>{valor}</dd>
        </div>
      ))}
    </dl>
  );
}
