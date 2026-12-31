'use client';

import Link from 'next/link';
import type { CSSProperties } from 'react';
import { PDF_DE_EJEMPLO, type Documento } from '@/datos/datos';
import { sumarPesos } from '@/datos/filtros';
import { escribirDiaYMes } from '@/datos/textos';
import { usePropuesta } from '@/propuestas/use-propuesta';
import { Barra } from './barra';
import css from './fila-documento.module.css';
import { Icono } from './icono';
import { TipoArchivo } from './tipo-archivo';

type Props = { documento: Documento; detalle: string; orden?: number; className?: string };

export function FilaDocumento({ documento, detalle, orden = 0, className = '' }: Props) {
  const propuesta = usePropuesta();
  const { id, titulo, fecha, archivos } = documento;

  return (
    <li className={`${css.fila} ${className}`} style={{ '--orden': orden } as CSSProperties}>
      <TipoArchivo tipo={archivos[0].tipo} className={css.tipo} />
      <Link href={`/${propuesta}/documento/${id}/`} className={css.titulo}>
        {titulo}
      </Link>
      <span className={css.detalle}>{detalle}</span>
      <time dateTime={fecha} className={css.fecha}>
        {escribirDiaYMes(fecha)}
        <span className={css.anio}> {fecha.slice(0, 4)}</span>
      </time>
      <span className={css.peso}>{sumarPesos(archivos)}</span>
      <a
        href={PDF_DE_EJEMPLO}
        download
        className={css.descargar}
        aria-label={`Descargar ${titulo}`}
      >
        <Icono nombre="baja" />
      </a>
    </li>
  );
}

const ANCHOS = ['46%', '34%', '52%', '40%', '43%', '37%'];

export function FilasEsqueleto({ cuantas }: { cuantas: number }) {
  return Array.from({ length: cuantas }, (_, i) => (
    <li key={i} className={`${css.fila} ${css.vacia}`} aria-hidden="true">
      <span className={css.tipo}>
        <Barra width="100%" height="100%" borderRadius="inherit" />
      </span>
      <span className={css.titulo}>
        <Barra width={ANCHOS[i % ANCHOS.length]} />
      </span>
      <span className={css.detalle}>
        <Barra width="28%" height={10} />
      </span>
      <span className={css.fecha}>
        <Barra width={66} height={10} />
      </span>
      <span className={css.peso}>
        <Barra width={34} height={10} />
      </span>
      <span className={css.descargar}>
        <Barra width="100%" height="100%" borderRadius="inherit" />
      </span>
    </li>
  ));
}
