'use client';

import { useEffect, useRef } from 'react';
import { Buscador } from '@/componentes/buscador';
import boton from '@/componentes/boton.module.css';
import { Seleccion } from '@/componentes/campos';
import { Encabezado } from '@/componentes/encabezado';
import { AvisoEspera, ErrorCarga } from '@/componentes/estado-carga';
import esqueleto from '@/componentes/esqueleto.module.css';
import { Barra } from '@/componentes/barra';
import { FilaDocumento, FilasEsqueleto } from '@/componentes/fila-documento';
import { Icono } from '@/componentes/icono';
import { cambiarParametros, useParametros } from '@/componentes/parametros';
import { useDatos } from '@/componentes/use-datos';
import { CICLOS } from '@/datos/datos';
import { calcularPagina, filtrarDocumentos, ordenarPorFecha, POR_PAGINA } from '@/datos/filtros';
import {
  buscarSeccion,
  contarDocumentos,
  describirDocumento,
  PERIODOS,
  SEMESTRES,
} from '@/datos/textos';
import { Marco } from '@/propuestas/marco';
import css from './circulares.module.css';

const SIN_FILTROS = { ciclo: null, periodo: null, semestre: null, pagina: null };

export function Circulares() {
  const { datos, fallo, tarda, reintentar } = useDatos();
  const parametros = useParametros();
  const lista = useRef<HTMLUListElement>(null);
  const primeroNuevo = useRef<number>(null);

  // Con ?q= busca en todas las secciones, aunque venga vacío
  const enBusqueda = parametros.has('q');
  const q = parametros.get('q') ?? '';
  const ciclo = parametros.get('ciclo') ?? '';
  const periodo = parametros.get('periodo') ?? '';
  const semestre = parametros.get('semestre') ?? '';
  const panelAbierto = parametros.get('filtros') === '1';

  const documentos = ordenarPorFecha(
    filtrarDocumentos(
      datos?.documentos.filter((d) => enBusqueda || d.seccion === 'circulares') ?? [],
      { q, ciclo, periodo, semestre },
    ),
  );
  const total = documentos.length;
  const { pagina, ultima } = calcularPagina(parametros.get('pagina'), total);
  const inicio = (pagina - 1) * POR_PAGINA;
  const visibles = documentos.slice(0, inicio + POR_PAGINA);

  const activos = [
    { clave: 'ciclo', texto: ciclo },
    { clave: 'periodo', texto: PERIODOS[periodo] },
    { clave: 'semestre', texto: semestre && `Semestre ${semestre}` },
  ].filter(({ texto }) => texto);

  // "Ver más" se mueve hacia abajo: el foco pasa al primer documento que acaba de aparecer
  useEffect(() => {
    if (primeroNuevo.current === null) return;
    lista.current?.children[primeroNuevo.current]?.querySelector('a')?.focus();
    primeroNuevo.current = null;
  }, [pagina]);

  function filtrar(clave: string, valor: string) {
    cambiarParametros({ [clave]: valor, pagina: null });
  }

  const seccion = buscarSeccion('circulares');
  return (
    <Marco
      vista={enBusqueda ? 'busqueda' : 'circulares'}
      encabezado={
        enBusqueda ? (
          <Encabezado
            migas={[{ texto: 'Búsqueda' }]}
            titulo={q ? `“${q}”` : 'Búsqueda'}
            descripcion={
              datos ? (
                `${contarDocumentos(total)} ${total === 1 ? 'encontrado' : 'encontrados'}.`
              ) : (
                <Barra width={220} height="1.38em" />
              )
            }
          />
        ) : (
          <Encabezado migas={[{ texto: seccion.nombre }]} {...seccion} />
        )
      }
    >
      <div className={css.vista}>
        {enBusqueda && <Buscador forma="resultados" />}
        <div className={css.columnas}>
          <div className={css.atajos}>
            <button
              type="button"
              className={`${boton.boton} ${boton.chico}`}
              aria-expanded={panelAbierto}
              aria-controls="filtros"
              onClick={() => cambiarParametros({ filtros: panelAbierto ? null : '1' })}
            >
              Filtros
            </button>
            {activos.map(({ clave, texto }) => (
              <button
                key={clave}
                type="button"
                className={css.ficha}
                aria-label={`Quitar filtro ${texto}`}
                onClick={() => filtrar(clave, '')}
              >
                {texto}
                <Icono nombre="x" tamano={15} />
              </button>
            ))}
          </div>

          <section
            id="filtros"
            aria-label="Filtros"
            className={css.filtros}
            data-abierto={panelAbierto}
          >
            <h2 className={css.titulo}>Filtros</h2>
            <Seleccion
              etiqueta="Ciclo escolar"
              value={ciclo}
              onChange={(e) => filtrar('ciclo', e.target.value)}
            >
              <option value="">Todos</option>
              {CICLOS.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </Seleccion>
            <Seleccion
              etiqueta="Periodo"
              value={periodo}
              onChange={(e) => filtrar('periodo', e.target.value)}
            >
              <option value="">Todos</option>
              {Object.entries(PERIODOS).map(([valor, texto]) => (
                <option key={valor} value={valor}>
                  {texto}
                </option>
              ))}
            </Seleccion>
            <Seleccion
              etiqueta="Semestre"
              value={semestre}
              onChange={(e) => filtrar('semestre', e.target.value)}
            >
              <option value="">Todos</option>
              {SEMESTRES.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </Seleccion>
            <button
              type="button"
              className={boton.boton}
              onClick={() => cambiarParametros(SIN_FILTROS)}
            >
              Quitar filtros
            </button>
          </section>

          <section aria-label="Documentos" className={css.lista} aria-busy={!datos && !fallo}>
            {fallo && <ErrorCarga reintentar={reintentar} />}
            {!datos && !fallo && (
              <div className={esqueleto.esqueleto}>
                <span className={css.cuantos}>
                  <Barra width={110} />
                </span>
                <ul>
                  <FilasEsqueleto cuantas={POR_PAGINA} />
                </ul>
                <div className={css.espera}>
                  <AvisoEspera tarda={tarda} />
                </div>
              </div>
            )}
            {datos && total === 0 && (
              <div className={css.vacio} role="status">
                <p>No encontramos documentos con esos filtros.</p>
                <button
                  type="button"
                  className={boton.boton}
                  onClick={() =>
                    cambiarParametros(
                      activos.length > 0 ? SIN_FILTROS : { ...SIN_FILTROS, q: null },
                    )
                  }
                >
                  Quitar filtros
                </button>
              </div>
            )}
            {datos && total > 0 && (
              <>
                <p role="status" className={css.cuantos}>
                  {contarDocumentos(total)}
                </p>
                <ul ref={lista}>
                  {visibles.map((documento, i) => (
                    <FilaDocumento
                      key={documento.id}
                      documento={documento}
                      detalle={describirDocumento(documento)}
                      className={i < inicio ? css.previo : undefined}
                    />
                  ))}
                </ul>
                <div className={css.paginas}>
                  <p role="status">
                    {inicio + 1} a {visibles.length} de {contarDocumentos(total)}
                  </p>
                  {/* Se marcan como inactivos sin quitarles el foco; la página nunca sale del rango */}
                  <button
                    type="button"
                    className={`${boton.boton} ${boton.bajo}`}
                    aria-disabled={pagina === 1}
                    onClick={() => cambiarParametros({ pagina: `${pagina - 1}` })}
                  >
                    Anterior
                  </button>
                  <button
                    type="button"
                    className={`${boton.boton} ${boton.bajo}`}
                    aria-disabled={pagina === ultima}
                    onClick={() => cambiarParametros({ pagina: `${pagina + 1}` })}
                  >
                    Siguiente
                  </button>
                </div>
                {pagina < ultima && (
                  <button
                    type="button"
                    className={`${boton.boton} ${css.mas}`}
                    onClick={() => {
                      primeroNuevo.current = visibles.length;
                      cambiarParametros({ pagina: `${pagina + 1}` });
                    }}
                  >
                    Ver más
                  </button>
                )}
              </>
            )}
          </section>
        </div>
      </div>
    </Marco>
  );
}
