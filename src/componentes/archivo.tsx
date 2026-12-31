import type { ReactNode } from 'react';
import css from './archivo.module.css';
import { TipoArchivo } from './tipo-archivo';

type Props = { tipo: string; nombre: ReactNode; dato: ReactNode; accion: ReactNode };

export function FilaArchivo({ tipo, nombre, dato, accion }: Props) {
  return (
    <li className={css.archivo}>
      <TipoArchivo tipo={tipo} />
      <div className={css.texto}>
        <p className={css.nombre}>{nombre}</p>
        <p className={css.dato}>{dato}</p>
      </div>
      {accion}
    </li>
  );
}
