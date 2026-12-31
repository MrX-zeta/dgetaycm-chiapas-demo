'use client';

import { useState } from 'react';
import boton from '@/componentes/boton.module.css';
import { CampoBusqueda } from '@/componentes/campos';
import { Encabezado } from '@/componentes/encabezado';
import { AvisoEspera, ErrorCarga } from '@/componentes/estado-carga';
import esqueleto from '@/componentes/esqueleto.module.css';
import { FilaDocumento, FilasEsqueleto } from '@/componentes/fila-documento';
import { cambiarParametros, useParametros } from '@/componentes/parametros';
import { Pestanas, usePestanas } from '@/componentes/pestanas';
import tarjeta from '@/componentes/tarjeta.module.css';
import { useDatos } from '@/componentes/use-datos';
import { filtrarDocumentos, ordenarPorFecha } from '@/datos/filtros';
import { buscarSeccion, TEMAS_MANUALES } from '@/datos/textos';
import { Marco } from '@/propuestas/marco';
import { usePropuesta } from '@/propuestas/use-propuesta';
import css from './manuales.module.css';

const TODOS = 'todos';
const OPCIONES = [
  { id: TODOS, titulo: 'Todos' },
  ...TEMAS_MANUALES.map((tema) => ({ id: tema, titulo: tema })),
];

export function Manuales() {
  const propuesta = usePropuesta();
  const { datos, fallo, tarda, reintentar } = useDatos();
  const parametros = useParametros();
  const [vecesLimpio, setVecesLimpio] = useState(0);

  const q = parametros.get('q') ?? '';
  const pedido = parametros.get('tema') ?? '';
  const tema = TEMAS_MANUALES.includes(pedido) ? pedido : TODOS;
  const { base, darPanel } = usePestanas(OPCIONES, tema);

  const manuales = datos?.documentos.filter((d) => d.seccion === 'manuales') ?? [];
  const encontrados = ordenarPorFecha(filtrarDocumentos(manuales, { q }));
  const grupos = TEMAS_MANUALES.filter((t) => tema === TODOS || t === tema)
    .map((t) => ({ nombre: t, documentos: encontrados.filter((d) => d.tema === t) }))
    .filter(({ documentos }) => documentos.length > 0);

  const elegir = (id: string) => cambiarParametros({ tema: id === TODOS ? null : id });
  const contar = (id: string) => manuales.filter((d) => id === TODOS || d.tema === id).length;
  const seccion = buscarSeccion('manuales');

  return (
    <Marco
      vista="manuales"
      encabezado={<Encabezado migas={[{ texto: seccion.nombre }]} {...seccion} />}
    >
      <div className={css.columnas}>
        <section aria-label="Temas" className={css.temas}>
          <h2 className={css.titulo}>Temas</h2>
          <CampoBusqueda
            key={vecesLimpio}
            etiqueta="Buscar en Manuales"
            valor={q}
            alCambiar={(valor) => cambiarParametros({ q: valor })}
          />
          {propuesta === 'a' ? (
            <Pestanas
              base={base}
              etiqueta="Temas"
              pestanas={OPCIONES}
              activa={tema}
              alCambiar={elegir}
            />
          ) : (
            <ul className={css.lista}>
              {OPCIONES.map(({ id, titulo }) => (
                <li key={id}>
                  <button type="button" aria-pressed={id === tema} onClick={() => elegir(id)}>
                    {titulo}
                    {datos && <span className={css.cuantos}>{contar(id)}</span>}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <div key={tema} {...(propuesta === 'a' ? darPanel(tema) : {})} aria-busy={!datos && !fallo}>
          {fallo && (
            <div className={tarjeta.tarjeta}>
              <ErrorCarga reintentar={reintentar} />
            </div>
          )}
          {!datos && !fallo && (
            <div className={css.grupos}>
              {TEMAS_MANUALES.filter((t) => tema === TODOS || t === tema).map((t, i) => (
                <section key={t} className={tarjeta.tarjeta}>
                  <h2 className={css.grupo}>{t}</h2>
                  <ul className={esqueleto.esqueleto}>
                    <FilasEsqueleto cuantas={i < 2 ? 2 : 1} />
                  </ul>
                </section>
              ))}
              <AvisoEspera tarda={tarda} />
            </div>
          )}
          {datos && (
            <div className={css.grupos}>
              {grupos.map(({ nombre, documentos }) => (
                <section key={nombre} className={tarjeta.tarjeta}>
                  <h2 className={css.grupo}>{nombre}</h2>
                  <ul>
                    {documentos.map((documento) => (
                      <FilaDocumento
                        key={documento.id}
                        documento={documento}
                        detalle={documento.detalle ?? ''}
                      />
                    ))}
                  </ul>
                </section>
              ))}
              {grupos.length === 0 && (
                <div className={`${tarjeta.tarjeta} ${css.vacio}`} role="status">
                  <p>No encontramos documentos con esos filtros.</p>
                  <button
                    type="button"
                    className={boton.boton}
                    onClick={() => {
                      cambiarParametros({ q: null, tema: null });
                      setVecesLimpio((n) => n + 1);
                    }}
                  >
                    Quitar filtros
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Marco>
  );
}
