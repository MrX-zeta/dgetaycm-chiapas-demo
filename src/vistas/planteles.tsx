'use client';

import { useState } from 'react';
import { Barra } from '@/componentes/barra';
import boton from '@/componentes/boton.module.css';
import { CampoBusqueda } from '@/componentes/campos';
import { Encabezado } from '@/componentes/encabezado';
import esqueleto from '@/componentes/esqueleto.module.css';
import { AvisoEspera, ErrorCarga } from '@/componentes/estado-carga';
import { Mapa } from '@/componentes/mapa';
import { cambiarParametros, useParametros } from '@/componentes/parametros';
import { Pestanas, usePestanas } from '@/componentes/pestanas';
import { RamasPlanteles } from '@/componentes/ramas-planteles';
import tarjeta from '@/componentes/tarjeta.module.css';
import { useDatos } from '@/componentes/use-datos';
import { filtrarPlanteles } from '@/datos/filtros';
import { buscarSeccion } from '@/datos/textos';
import { Marco } from '@/propuestas/marco';
import css from './planteles.module.css';

const VISTAS = [
  { id: 'lista', titulo: 'Lista' },
  { id: 'mapa', titulo: 'Mapa' },
];

export function Planteles() {
  const { datos, fallo, tarda, reintentar } = useDatos();
  const parametros = useParametros();
  const [vecesLimpio, setVecesLimpio] = useState(0);
  const q = parametros.get('q') ?? '';
  const vista = parametros.get('vista') === 'mapa' ? 'mapa' : 'lista';
  const { base, darPanel } = usePestanas(VISTAS, vista);

  const planteles = datos?.planteles ?? [];
  const encontrados = filtrarPlanteles(planteles, q);
  const elegido = planteles.find((p) => p.id === parametros.get('plantel'));
  const elegir = (id: string) => cambiarParametros({ plantel: id });
  const estaCargando = !datos && !fallo;
  const seccion = buscarSeccion('planteles');

  return (
    <Marco
      vista="planteles"
      encabezado={<Encabezado migas={[{ texto: seccion.nombre }]} {...seccion} />}
    >
      <div className={css.planteles}>
        <div className={css.vista}>
          <Pestanas
            base={base}
            etiqueta="Vista"
            pestanas={VISTAS}
            activa={vista}
            alCambiar={(id) => cambiarParametros({ vista: id === 'mapa' ? id : null })}
          />
        </div>
        <div className={css.columnas} data-vista={vista}>
          <div {...darPanel('lista')}>
            <section
              aria-label="Lista de planteles"
              className={`${tarjeta.tarjeta} ${css.lista}`}
              aria-busy={estaCargando}
            >
              <CampoBusqueda
                key={vecesLimpio}
                etiqueta="Nombre o municipio"
                valor={q}
                alCambiar={(valor) => cambiarParametros({ q: valor })}
              />
              {fallo && <ErrorCarga reintentar={reintentar} />}
              {estaCargando && (
                <>
                  <ul className={esqueleto.esqueleto}>
                    {Array.from({ length: 7 }, (_, i) => (
                      <li key={i} className={css.vacio}>
                        <Barra width={i % 2 ? 146 : 133} />
                        <Barra width={i % 2 ? 155 : 200} height={11} />
                      </li>
                    ))}
                  </ul>
                  <AvisoEspera tarda={tarda} />
                </>
              )}
              {datos && (
                <RamasPlanteles
                  planteles={encontrados}
                  q={q}
                  elegido={elegido?.id}
                  alElegir={elegir}
                />
              )}
              {datos && encontrados.length === 0 && (
                <div className={css.sinPlanteles} role="status">
                  <p>No encontramos planteles con ese nombre o municipio.</p>
                  <button
                    type="button"
                    className={boton.boton}
                    onClick={() => {
                      cambiarParametros({ q: null });
                      setVecesLimpio((n) => n + 1);
                    }}
                  >
                    Quitar filtros
                  </button>
                </div>
              )}
            </section>
          </div>
          <div {...darPanel('mapa')}>
            <Mapa
              planteles={planteles}
              ciudades={datos?.ciudades ?? []}
              elegido={elegido}
              alElegir={elegir}
              cargando={!datos}
            />
          </div>
        </div>
      </div>
    </Marco>
  );
}
