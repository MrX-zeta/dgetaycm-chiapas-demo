'use client';

import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import css from './pestanas.module.css';

type Pestana = { id: string; titulo: string };

// La pestaña activa vive en la URL; aquí solo se recuerda de qué lado viene el contenido
export function usePestanas(pestanas: Pestana[], activa: string) {
  const base = useId();
  const [previa, setPrevia] = useState({ activa, lado: 0 });
  if (previa.activa !== activa) {
    const buscarLugar = (id: string) => pestanas.findIndex((p) => p.id === id);
    setPrevia({ activa, lado: buscarLugar(activa) > buscarLugar(previa.activa) ? 1 : -1 });
  }

  const darPanel = (id: string) => ({
    role: 'tabpanel',
    id: `${base}-panel-${id}`,
    'aria-labelledby': `${base}-${id}`,
    className: css.panel,
    'data-lado': previa.lado,
  });
  return { base, darPanel };
}

type Props = {
  base: string;
  etiqueta: string;
  pestanas: Pestana[];
  activa: string;
  alCambiar: (id: string) => void;
};

export function Pestanas({ base, etiqueta, pestanas, activa, alCambiar }: Props) {
  const indice = Math.max(
    0,
    pestanas.findIndex((p) => p.id === activa),
  );
  const botones = useRef<(HTMLButtonElement | null)[]>([]);
  const fondo = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    function mover() {
      const boton = botones.current[indice];
      if (!boton || !fondo.current) return;
      // En celular las pestañas ocupan varias filas, por eso también se mueve en vertical
      fondo.current.style.transform = `translate(${boton.offsetLeft}px, ${boton.offsetTop}px)`;
      fondo.current.style.width = `${boton.offsetWidth}px`;
    }
    mover();
    window.addEventListener('resize', mover);
    // El ancho cambia cuando termina de llegar la tipografía
    void document.fonts.ready.then(mover);
    return () => window.removeEventListener('resize', mover);
  }, [indice]);

  function cambiar(nuevo: number) {
    if (nuevo === indice) return;
    alCambiar(pestanas[nuevo].id);
    botones.current[nuevo]?.focus();
  }

  function mover(evento: KeyboardEvent) {
    const total = pestanas.length;
    if (evento.key === 'ArrowRight') cambiar((indice + 1) % total);
    if (evento.key === 'ArrowLeft') cambiar((indice - 1 + total) % total);
  }

  return (
    <div role="tablist" aria-label={etiqueta} className={css.lista} onKeyDown={mover}>
      <span ref={fondo} className={css.fondo} aria-hidden="true" />
      {pestanas.map(({ id, titulo }, i) => (
        <button
          key={id}
          ref={(nodo) => {
            botones.current[i] = nodo;
          }}
          type="button"
          role="tab"
          id={`${base}-${id}`}
          aria-selected={i === indice}
          aria-controls={`${base}-panel-${id}`}
          tabIndex={i === indice ? 0 : -1}
          onClick={() => cambiar(i)}
        >
          {titulo}
        </button>
      ))}
    </div>
  );
}
