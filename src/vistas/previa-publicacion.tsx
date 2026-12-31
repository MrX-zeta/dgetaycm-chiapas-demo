'use client';

import { useState } from 'react';
import { BotonPublicar } from '@/componentes/boton-publicar';
import boton from '@/componentes/boton.module.css';
import { FichaDatos } from '@/componentes/ficha-datos';
import tarjeta from '@/componentes/tarjeta.module.css';
import { TipoArchivo } from '@/componentes/tipo-archivo';
import { esImagen } from '@/datos/archivos';
import { escribirPeso } from '@/datos/filtros';
import { buscarSeccion, escribirFecha, escribirLista, PERIODOS } from '@/datos/textos';
import type { Borrador, Subido } from './subir';
import css from './subir.module.css';

type Props = {
  borrador: Borrador;
  alPublicar: () => Promise<boolean>;
  alEditar: () => void;
};

export function PreviaPublicacion({ borrador, alPublicar, alEditar }: Props) {
  const { archivos, titulo, numero, fecha, seccion, ciclo, periodo, semestres, enNombreDe } =
    borrador;
  const [visto, setVisto] = useState(archivos[0]);
  const peso = archivos.reduce((suma, { archivo }) => suma + archivo.size / 1024, 0);

  const datos: [string, string][] = [
    ['Número', numero.trim()],
    ['Fecha', escribirFecha(fecha)],
    ['Sección', buscarSeccion(seccion).nombre],
    ['Ciclo escolar', ciclo],
    ['Periodo', PERIODOS[periodo]],
    ['Semestres', escribirLista(semestres)],
    ['En nombre de', enNombreDe],
    ['Archivos', `${archivos.length}, de ${escribirPeso(peso)} en total`],
  ];

  return (
    <div className={`${css.columnas} ${css.previa}`}>
      <section aria-label="Vista previa" className={tarjeta.tarjeta}>
        <div className={css.fichas}>
          {archivos.map((subido) => (
            <button
              key={subido.id}
              type="button"
              className={css.opcion}
              aria-pressed={subido.id === visto.id}
              onClick={() => setVisto(subido)}
            >
              <span className={css.recorte}>{subido.archivo.name}</span>
            </button>
          ))}
        </div>
        <div className={css.fondo}>
          <Hoja {...visto} />
        </div>
      </section>
      <section className={tarjeta.tarjeta}>
        <h2 className={css.tituloPrevia}>{titulo}</h2>
        <FichaDatos datos={datos.filter(([, valor]) => valor)} />
        <div className={css.accionesPrevia}>
          <BotonPublicar alPublicar={alPublicar} />
          <button type="button" className={boton.boton} onClick={alEditar}>
            Seguir editando
          </button>
        </div>
      </section>
    </div>
  );
}

function Hoja({ archivo: { name }, tipo, url }: Subido) {
  const soloNombre = (
    <div className={css.sinVista}>
      <TipoArchivo tipo={tipo} />
      <p>{name}</p>
    </div>
  );
  if (esImagen(tipo)) {
    // El archivo vive en la memoria del navegador: next/image no tiene nada que optimizar
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={url} alt={name} className={css.imagen} />;
  }
  if (tipo !== 'PDF') return soloNombre;
  return (
    <object key={url} data={url} type="application/pdf" aria-label={name} className={css.pdf}>
      {soloNombre}
    </object>
  );
}
