'use client';

import { FilaArchivo } from '@/componentes/archivo';
import archivo from '@/componentes/archivo.module.css';
import { Barra } from '@/componentes/barra';
import boton from '@/componentes/boton.module.css';
import { Compartir } from '@/componentes/compartir';
import { Encabezado } from '@/componentes/encabezado';
import esqueleto from '@/componentes/esqueleto.module.css';
import { AvisoEspera, ErrorCarga } from '@/componentes/estado-carga';
import { FichaDatos } from '@/componentes/ficha-datos';
import { Icono } from '@/componentes/icono';
import { PrimeraPagina } from '@/componentes/primera-pagina';
import tarjeta from '@/componentes/tarjeta.module.css';
import { useDatos } from '@/componentes/use-datos';
import { PDF_DE_EJEMPLO, type Documento as TipoDocumento } from '@/datos/datos';
import {
  buscarSeccion,
  escribirFecha,
  escribirFechaLarga,
  escribirLista,
  PERIODOS,
  type IdSeccion,
} from '@/datos/textos';
import { Marco } from '@/propuestas/marco';
import css from './documento.module.css';

// Sección y número de archivos se conocen al compilar: así el esqueleto mide lo mismo que la vista
type Props = { id: string; idSeccion: IdSeccion; cuantosArchivos: number };

export function Documento({ id, idSeccion, cuantosArchivos }: Props) {
  const { datos, fallo, tarda, reintentar } = useDatos();
  const documento = datos?.documentos.find((d) => d.id === id);
  const seccion = buscarSeccion(idSeccion);
  const migaSeccion = { texto: seccion.nombre, ruta: `${seccion.id}/` };

  if (fallo) {
    return (
      <Marco vista={idSeccion} encabezado={<Encabezado migas={[migaSeccion]} titulo="Documento" />}>
        <div className={tarjeta.tarjeta}>
          <ErrorCarga reintentar={reintentar} />
        </div>
      </Marco>
    );
  }

  return (
    <Marco
      vista={idSeccion}
      encabezado={
        documento ? (
          <Encabezado
            migas={[migaSeccion, { texto: documento.numero ?? documento.titulo }]}
            titulo={documento.titulo}
            descripcion={describirFecha(documento)}
          />
        ) : (
          <div className={`${esqueleto.esqueleto} ${css.encabezadoVacio}`} aria-busy="true">
            <Encabezado
              titulo={
                <>
                  <span className="solo-lector">Cargando documento</span>
                  <Barra width={200} height={11} />
                  <span className={css.tituloVacio}>
                    <Barra width={646} height={33} />
                  </span>
                </>
              }
              descripcion={tarda ? <AvisoEspera tarda /> : <Barra width={423} height="1.38em" />}
            />
          </div>
        )
      }
    >
      <div className={css.columnas} aria-busy={!documento}>
        <div className={css.lateral}>
          <section className={tarjeta.tarjeta}>
            <h2 className={tarjeta.titulo}>Archivos</h2>
            <ul className={css.archivos}>
              {documento
                ? documento.archivos.map(({ nombre, tipo, peso }) => (
                    <FilaArchivo
                      key={nombre}
                      tipo={tipo}
                      nombre={nombre}
                      dato={peso}
                      accion={
                        <a
                          href={PDF_DE_EJEMPLO}
                          download
                          className={archivo.accion}
                          aria-label={`Descargar ${nombre}`}
                        >
                          <Icono nombre="baja" />
                        </a>
                      }
                    />
                  ))
                : Array.from({ length: cuantosArchivos }, (_, i) => (
                    <li key={i} className={`${esqueleto.esqueleto} ${archivo.archivo}`}>
                      <span className={css.archivoVacio}>
                        <Barra width={206} />
                        <Barra width={78} height={11} />
                      </span>
                      <Barra width={44} height={44} borderRadius={12} />
                    </li>
                  ))}
            </ul>
            <div className={css.acciones}>
              {documento ? (
                <>
                  <a href={PDF_DE_EJEMPLO} download className={`${boton.boton} ${boton.principal}`}>
                    <Icono nombre="baja" />
                    Descargar todo
                  </a>
                  <Compartir
                    titulo={documento.titulo}
                    url={window.location.origin + window.location.pathname}
                  />
                </>
              ) : (
                <>
                  <button type="button" disabled className={`${boton.boton} ${boton.principal}`}>
                    <Icono nombre="baja" />
                    Descargar todo
                  </button>
                  <button type="button" disabled className={boton.boton}>
                    <Icono nombre="comparte" />
                    Compartir
                  </button>
                </>
              )}
            </div>
          </section>
          <section className={tarjeta.tarjeta}>
            <h2 className={tarjeta.titulo}>Datos</h2>
            <FichaDatos datos={listarDatos(documento)} />
          </section>
        </div>
        <section className={`${tarjeta.tarjeta} ${css.previa}`}>
          <div className={css.cabeza}>
            <h2 className={tarjeta.titulo}>Vista previa</h2>
            {documento ? (
              <p className={css.pagina}>Página 1 de 3</p>
            ) : (
              <span className={css.pagina}>
                <Barra width={90} />
              </span>
            )}
          </div>
          <PrimeraPagina cargando={!documento} />
        </section>
      </div>
    </Marco>
  );
}

function describirFecha({ numero, fecha }: TipoDocumento) {
  const larga = escribirFechaLarga(fecha);
  return numero ? `Circular ${numero}, del ${larga}.` : `Del ${larga}.`;
}

// Sin documento devuelve los mismos renglones con barras, para que la ficha no cambie de alto
function listarDatos(documento?: TipoDocumento): [string, React.ReactNode][] {
  const barra = <Barra width={80} />;
  const datos: [string, React.ReactNode][] = [
    ['Sección', documento ? buscarSeccion(documento.seccion).nombre : barra],
    ['Fecha', documento ? escribirFecha(documento.fecha) : barra],
    ['Ciclo escolar', documento?.ciclo ?? barra],
    ['Periodo', documento ? PERIODOS[documento.periodo] : barra],
  ];
  if (!documento || documento.semestres.length > 0) {
    datos.push(['Semestres', documento ? escribirLista(documento.semestres) : barra]);
  }
  return datos;
}
