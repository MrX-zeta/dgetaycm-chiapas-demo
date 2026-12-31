'use client';

// Adaptado de BranchedMenu, de React Bits (MIT con Commons Clause): la flecha abre y el nombre elige
import { useId, useState } from 'react';
import type { Plantel } from '@/datos/datos';
import { coincide } from '@/datos/filtros';
import { describirPlantel } from '@/datos/textos';
import { Icono } from './icono';
import css from './ramas-planteles.module.css';

const RENGLON = 74;
const TRONCO = 18;
const FIN = 46;
const RADIO = 10;

const calcularAltura = (i: number) => i * RENGLON + RENGLON / 2;
const trazarRama = (i: number) =>
  `M${TRONCO} 0V${calcularAltura(i) - RADIO}a${RADIO} ${RADIO} 0 0 0 ${RADIO} ${RADIO}H${FIN}`;

type Props = {
  planteles: Plantel[];
  q: string;
  elegido?: string;
  alElegir: (id: string) => void;
};

export function RamasPlanteles({ planteles, q, elegido, alElegir }: Props) {
  const base = useId();
  const [abiertos, setAbiertos] = useState<string[]>([]);
  const [qPrevia, setQPrevia] = useState('');

  // Si la búsqueda encontró una extensión, su rama se abre para que se vea por qué salió
  if (q !== qPrevia) {
    setQPrevia(q);
    const conExtension = planteles.filter(
      (p) => q.trim() && p.extensiones.some((e) => coincide(e.municipio, q)),
    );
    setAbiertos([...new Set([...abiertos, ...conExtension.map((p) => p.id)])]);
  }

  function alternar(id: string) {
    setAbiertos((ids) => (ids.includes(id) ? ids.filter((uno) => uno !== id) : [...ids, id]));
  }

  return (
    <ul>
      {planteles.map((plantel) => {
        const { id, nombre, extensiones } = plantel;
        const estaAbierto = abiertos.includes(id);
        return (
          <li key={id} className={css.plantel}>
            <div className={css.fila} data-elegido={id === elegido}>
              {extensiones.length > 0 && (
                <button
                  type="button"
                  className={css.flecha}
                  aria-expanded={estaAbierto}
                  aria-controls={`${base}-${id}`}
                  aria-label={`Extensiones de ${nombre}`}
                  onClick={() => alternar(id)}
                >
                  <Icono nombre="der" />
                </button>
              )}
              <button
                type="button"
                className={css.nombre}
                aria-pressed={id === elegido}
                onClick={() => alElegir(id)}
              >
                {nombre}
                <span className={css.detalle}>{describirPlantel(plantel)}</span>
              </button>
            </div>
            {extensiones.length > 0 && (
              <div
                id={`${base}-${id}`}
                className={css.pliegue}
                data-abierto={estaAbierto}
                data-elegido={id === elegido}
                inert={!estaAbierto}
              >
                <div className={css.doblez}>
                  <svg
                    className={css.ramas}
                    width={FIN + 1}
                    height={extensiones.length * RENGLON}
                    aria-hidden="true"
                  >
                    {['base', 'alcance'].map((capa) =>
                      extensiones.map((extension, i) => (
                        <path
                          key={`${capa} ${extension.nombre}`}
                          className={css[capa]}
                          d={trazarRama(i)}
                          pathLength={1}
                        />
                      )),
                    )}
                  </svg>
                  <ul>
                    {extensiones.map((extension) => (
                      <li key={extension.nombre} className={css.extension}>
                        {extension.nombre}
                        <span className={css.detalle}>{extension.municipio}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
