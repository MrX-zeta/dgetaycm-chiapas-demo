'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { Buscador } from '@/componentes/buscador';
import { Pie } from '@/componentes/pie';
import { Carpetas } from './carpetas';
import css from './marco.module.css';
import type { Vista } from './menu';
import type { Propuesta } from './propuestas';
import { Secciones } from './secciones';
import { usePropuesta } from './use-propuesta';

type Props = { vista: Vista; encabezado: ReactNode; children: ReactNode };

function Marca({ vista }: { vista: Vista }) {
  const propuesta = usePropuesta();
  if (vista === 'inicio' && propuesta !== 'a') {
    return <p className={css.marca}>Repositorio de documentos</p>;
  }
  return (
    <Link
      href={`/${propuesta}/`}
      className={css.marca}
      data-vista={vista}
      aria-current={vista === 'inicio' ? 'page' : undefined}
    >
      <span>
        <span className={css.area}>Área académica </span>DGETAYCM Chiapas
        <span className="solo-lector">, ir a Inicio</span>
      </span>
    </Link>
  );
}

function MarcoClasica({ vista, encabezado, children }: Props) {
  return (
    <>
      <Secciones vista={vista} marca={<Marca vista={vista} />} />
      <main id="contenido" className={css.principal} tabIndex={-1}>
        <div className={css.portada} data-vista={vista}>
          {encabezado}
        </div>
        {children}
      </main>
    </>
  );
}

function MarcoParcelas({ vista, encabezado, children }: Props) {
  return (
    <div className={css.parcelas} data-vista={vista}>
      <Secciones vista={vista} marca={<Marca vista={vista} />} />
      <main id="contenido" className={css.principal} tabIndex={-1}>
        <div className={css.portada} data-vista={vista}>
          <Surcos enInicio={vista === 'inicio'} />
          {encabezado}
        </div>
        {children}
      </main>
    </div>
  );
}

function MarcoExpediente({ vista, encabezado, children }: Props) {
  if (vista === 'inicio') {
    return (
      <>
        <header className={css.lomo}>
          <Marca vista={vista} />
        </header>
        <main id="contenido" tabIndex={-1}>
          {encabezado}
          <Carpetas vista={vista}>{children}</Carpetas>
        </main>
      </>
    );
  }
  return (
    <>
      <header className={css.lomo}>
        <Marca vista={vista} />
        {vista !== 'subir' && (
          <div className={css.buscador}>
            <Buscador forma="compacta" larga="Tema, número o palabra" />
          </div>
        )}
      </header>
      <Carpetas vista={vista}>
        <main id="contenido" className={css.principal} tabIndex={-1}>
          {encabezado}
          {children}
        </main>
      </Carpetas>
    </>
  );
}

// Los surcos de la milpa, en un solo trazo
function Surcos({ enInicio }: { enInicio: boolean }) {
  return enInicio ? (
    <svg
      className={css.surcos}
      viewBox="0 0 1400 326"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0 63C428 9 836 75 1400 0M0 101C428 47 836 113 1400 38M0 138C428 84 836 150 1400 75M0 176C428 122 836 188 1400 113M0 213C428 159 836 225 1400 150M0 251C428 197 836 263 1400 188M0 288C428 234 836 300 1400 225M0 326C428 272 836 338 1400 263" />
    </svg>
  ) : (
    <svg className={css.surcos} viewBox="0 0 560 210" aria-hidden="true">
      <path d="M0 60C180 10 360 60 560 0M0 90C180 40 360 90 560 30M0 120C180 70 360 120 560 60M0 150C180 100 360 150 560 90M0 180C180 130 360 180 560 120M0 210C180 160 360 210 560 150" />
    </svg>
  );
}

const MARCOS: Record<Propuesta, typeof MarcoClasica> = {
  a: MarcoClasica,
  b: MarcoParcelas,
  c: MarcoExpediente,
};

export function Marco(props: Props) {
  const MarcoPropio = MARCOS[usePropuesta()];
  return (
    <>
      <a href="#contenido" className={css.saltar}>
        Saltar al contenido
      </a>
      <MarcoPropio {...props} />
      <Pie enPanel={props.vista === 'subir'} />
    </>
  );
}
