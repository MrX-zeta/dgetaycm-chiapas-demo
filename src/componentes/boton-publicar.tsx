'use client';

import { useEffect, useState } from 'react';
import css from './boton-publicar.module.css';

const TEXTOS = ['Publicar', 'Publicando', 'Publicado'];
const [INICIAL, CARGANDO, LISTO] = [0, 1, 2];

export function BotonPublicar({ alPublicar }: { alPublicar: () => Promise<boolean> }) {
  const [paso, setPaso] = useState(INICIAL);

  useEffect(() => {
    if (paso !== LISTO) return;
    const espera = setTimeout(() => setPaso(INICIAL), 2500);
    return () => clearTimeout(espera);
  }, [paso]);

  // El formulario muestra el error; el botón solo vuelve a estar disponible
  async function publicar() {
    setPaso(CARGANDO);
    setPaso((await alPublicar()) ? LISTO : INICIAL);
  }

  return (
    <>
      <button
        type="button"
        className={css.boton}
        data-paso={paso}
        aria-disabled={paso !== INICIAL}
        aria-label={TEXTOS[paso]}
        onClick={() => {
          if (paso === INICIAL) void publicar();
        }}
      >
        <span className={css.giro} />
        <svg className={css.palomita} viewBox="0 0 24 24">
          <path d="m5 12.5 4.5 4.5L19 7.5" pathLength={1} />
        </svg>
        {TEXTOS.map((texto, i) => (
          <span
            key={texto}
            className={css.texto}
            data-lugar={i < paso ? 'arriba' : i > paso ? 'abajo' : 'centro'}
          >
            {texto}
          </span>
        ))}
      </button>
      <span role="status" className="solo-lector">
        {paso === LISTO && 'Documento publicado'}
      </span>
    </>
  );
}
