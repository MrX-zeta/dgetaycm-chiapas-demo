'use client';

import type { ReactNode, SelectHTMLAttributes } from 'react';
import css from './campos.module.css';
import { Icono } from './icono';

type Seleccion = SelectHTMLAttributes<HTMLSelectElement> & { etiqueta: string; ayuda?: ReactNode };

export function Seleccion({ etiqueta, ayuda, children, ...resto }: Seleccion) {
  return (
    <label className={css.campo}>
      <span className={css.etiqueta}>{etiqueta}</span>
      <span className={css.control}>
        <select {...resto}>{children}</select>
        <Icono nombre="abajo" />
      </span>
      {ayuda && <span className={css.ayuda}>{ayuda}</span>}
    </label>
  );
}

type Busqueda = { etiqueta: string; valor: string; alCambiar: (valor: string) => void };

// Sin controlar: la URL se actualiza después de cada tecla y movería el cursor
export function CampoBusqueda({ etiqueta, valor, alCambiar }: Busqueda) {
  return (
    <div className={`${css.control} ${css.busqueda}`}>
      <Icono nombre="busca" tamano={20} />
      <input
        type="search"
        aria-label={etiqueta}
        placeholder={etiqueta}
        defaultValue={valor}
        onChange={(evento) => alCambiar(evento.target.value)}
      />
    </div>
  );
}
