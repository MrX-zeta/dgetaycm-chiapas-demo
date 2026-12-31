'use client';

import { useEffect, useRef, useState } from 'react';
import css from './compartir.module.css';
import { Icono } from './icono';

export function Compartir({ titulo, url }: { titulo: string; url: string }) {
  const [abierto, setAbierto] = useState(false);
  const contenedor = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const texto = encodeURIComponent(`${titulo} ${url}`);

  useEffect(() => {
    if (!abierto) return;
    const disparador = boton.current;
    contenedor.current?.querySelector<HTMLElement>('[data-opcion]')?.focus();
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && setAbierto(false);
    const afuera = (e: PointerEvent) =>
      e.target instanceof Node && !contenedor.current?.contains(e.target) && setAbierto(false);
    document.addEventListener('keydown', tecla);
    document.addEventListener('pointerdown', afuera);
    return () => {
      document.removeEventListener('keydown', tecla);
      document.removeEventListener('pointerdown', afuera);
      // El botón deja de ser inerte hasta el siguiente cuadro
      requestAnimationFrame(() => disparador?.focus());
    };
  }, [abierto]);

  const cerrar = () => setAbierto(false);

  return (
    <div className={css.lugar}>
      <div ref={contenedor} className={css.contenedor} data-abierto={abierto ? '' : undefined}>
        <button
          ref={boton}
          type="button"
          className={css.boton}
          aria-expanded={abierto}
          inert={abierto}
          onClick={() => setAbierto(true)}
        >
          <Icono nombre="comparte" />
          Compartir
        </button>
        <ul className={css.opciones} inert={!abierto}>
          <li>
            <button
              type="button"
              data-opcion
              onClick={() => void navigator.clipboard.writeText(url).then(cerrar)}
            >
              Copiar enlace
            </button>
          </li>
          <li>
            <a
              href={`https://wa.me/?text=${texto}`}
              target="_blank"
              rel="noreferrer"
              onClick={cerrar}
            >
              WhatsApp
            </a>
          </li>
          <li>
            <a
              href={`mailto:?subject=${encodeURIComponent(titulo)}&body=${texto}`}
              onClick={cerrar}
            >
              Correo
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
