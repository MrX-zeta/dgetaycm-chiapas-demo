'use client';

import { useRouter } from 'next/navigation';
import { useRef } from 'react';
import { usePropuesta } from '@/propuestas/use-propuesta';
import css from './buscador.module.css';
import { Icono } from './icono';
import { useParametros } from './parametros';

type Props = {
  forma: 'inicio' | 'resultados' | 'compacta';
  larga?: string;
  corta?: string;
  conFiltros?: boolean;
};

export function Buscador({
  forma,
  larga = 'Escribe un tema, un número o una palabra',
  corta = 'Tema, número o palabra',
  conFiltros,
}: Props) {
  const router = useRouter();
  const destino = `/${usePropuesta()}/circulares/`;
  const actual = useParametros().get('q') ?? '';
  const campo = useRef<HTMLInputElement>(null);

  function buscar(abrirFiltros: boolean) {
    const consulta = new URLSearchParams({ q: campo.current?.value.trim() ?? '' });
    if (abrirFiltros) consulta.set('filtros', '1');
    router.push(`${destino}?${consulta}`);
  }

  return (
    <form
      role="search"
      aria-label={forma === 'compacta' ? 'Buscador del encabezado' : 'Buscador'}
      action={destino}
      className={`${css.buscador} ${css[forma]}`}
      onSubmit={(evento) => {
        evento.preventDefault();
        buscar(false);
      }}
    >
      <span className={css.lupa}>
        <Icono nombre="busca" />
      </span>
      <span className={css.campo}>
        <input
          key={actual}
          ref={campo}
          type="search"
          name="q"
          defaultValue={actual}
          placeholder=" "
          aria-label="Buscar documentos"
          autoComplete="off"
          enterKeyHint="search"
        />
        <span className={css.invitacion} aria-hidden="true">
          <span className={css.larga}>{larga}</span>
          <span className={css.corta}>{corta}</span>
        </span>
      </span>
      {conFiltros && (
        <button
          type="button"
          className={css.filtros}
          aria-label="Filtros"
          onClick={() => buscar(true)}
        >
          <Icono nombre="filtro" />
          <span className={css.palabra}>Filtros</span>
        </button>
      )}
      <button type="submit" className={css.enviar} aria-label="Buscar">
        <Icono nombre="busca" />
        <span className={css.palabra}>Buscar</span>
      </button>
    </form>
  );
}
