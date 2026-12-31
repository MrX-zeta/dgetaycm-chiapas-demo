'use client';

import Link from 'next/link';
import { Buscador } from '@/componentes/buscador';
import { AvisoEspera, ErrorCarga } from '@/componentes/estado-carga';
import esqueleto from '@/componentes/esqueleto.module.css';
import { FilaDocumento, FilasEsqueleto } from '@/componentes/fila-documento';
import { ListaAnimada } from '@/componentes/lista-animada';
import { MapaChiapas } from '@/componentes/mapa-chiapas';
import tarjeta from '@/componentes/tarjeta.module.css';
import { useDatos, type Carga } from '@/componentes/use-datos';
import { ordenarPorFecha } from '@/datos/filtros';
import { describirDocumento } from '@/datos/textos';
import { Marco } from '@/propuestas/marco';
import type { Propuesta } from '@/propuestas/propuestas';
import { usePropuesta } from '@/propuestas/use-propuesta';
import css from './inicio.module.css';

const CUANTOS_RECIENTES = 5;

const BUSCADORES: Record<Propuesta, Parameters<typeof Buscador>[0]> = {
  a: { forma: 'inicio' },
  b: { forma: 'inicio', larga: '¿Qué documento buscas?', corta: '¿Qué documento buscas?' },
  c: { forma: 'inicio', conFiltros: true },
};

export function Inicio() {
  const propuesta = usePropuesta();
  const carga = useDatos();

  return (
    <Marco
      vista="inicio"
      encabezado={
        <div className={css.portada}>
          <h1 className={css.titulo}>Área académica DGETAYCM Chiapas</h1>
          <Buscador {...BUSCADORES[propuesta]} />
        </div>
      }
    >
      {propuesta === 'c' ? <CarpetaRecientes {...carga} /> : <Parcelas {...carga} />}
    </Marco>
  );
}

function Parcelas(carga: Carga) {
  const propuesta = usePropuesta();
  return (
    <div className={css.parcelas}>
      <section className={`${tarjeta.tarjeta} ${css.recientes}`} aria-busy={estaCargando(carga)}>
        <h2 className={css.subtitulo}>Publicado recientemente</h2>
        <div className={css.todos}>
          <VerTodos carga={carga}>
            Ver todos<span className={css.cola}> los documentos</span>
          </VerTodos>
        </div>
        <div className={css.lista}>
          <Recientes {...carga} />
        </div>
      </section>
      <Link href={`/${propuesta}/planteles/`} className={css.planteles}>
        <h2 className={css.subtitulo}>Planteles</h2>
        <p>Mapa, directorio y extensiones</p>
        <div className={css.mapa} data-cargando={estaCargando(carga)}>
          <MapaChiapas planteles={carga.datos?.planteles} />
        </div>
      </Link>
    </div>
  );
}

function CarpetaRecientes(carga: Carga) {
  return (
    <section className={css.carpeta} aria-busy={estaCargando(carga)}>
      <h2 className={css.reciente}>Lo más reciente</h2>
      {!estaCargando(carga) && (
        <p className={css.resumen}>
          Los últimos cinco documentos publicados, de todas las secciones.
        </p>
      )}
      <div className={css.todos}>
        <VerTodos carga={carga}>Ver todos los documentos</VerTodos>
      </div>
      <div className={css.mica}>
        <Recientes {...carga} />
      </div>
    </section>
  );
}

function VerTodos({ carga, children }: { carga: Carga; children: React.ReactNode }) {
  const propuesta = usePropuesta();
  if (estaCargando(carga)) return <AvisoEspera tarda={carga.tarda} />;
  return (
    <Link href={`/${propuesta}/circulares/?q=`} className={css.enlace}>
      {children}
    </Link>
  );
}

function Recientes({ datos, fallo, reintentar }: Carga) {
  if (fallo) return <ErrorCarga reintentar={reintentar} />;
  if (!datos) {
    return (
      <ul className={esqueleto.esqueleto}>
        <FilasEsqueleto cuantas={CUANTOS_RECIENTES} />
      </ul>
    );
  }
  return (
    <ListaAnimada>
      {ordenarPorFecha(datos.documentos)
        .slice(0, CUANTOS_RECIENTES)
        .map((documento, i) => (
          <FilaDocumento
            key={documento.id}
            documento={documento}
            detalle={describirDocumento(documento)}
            orden={i}
          />
        ))}
    </ListaAnimada>
  );
}

function estaCargando({ datos, fallo }: Carga) {
  return !datos && !fallo;
}
