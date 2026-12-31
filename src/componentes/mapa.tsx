'use client';

import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import type { Ciudad, Plantel } from '@/datos/datos';
import { describirPlantel } from '@/datos/textos';
import { Icono } from './icono';
import css from './mapa.module.css';
import { LIENZO, MapaChiapas, Pin } from './mapa-chiapas';
import tarjeta from './tarjeta.module.css';

type Props = {
  planteles: Plantel[];
  ciudades: Ciudad[];
  elegido?: Plantel;
  alElegir: (id: string) => void;
  cargando: boolean;
};

type Punto = { x: number; y: number };

const ACERCAMIENTO = { minimo: 1, maximo: 4, paso: 1.5 };
const PASO_TECLADO = 60;
const FLECHAS: Record<string, Punto> = {
  ArrowLeft: { x: PASO_TECLADO, y: 0 },
  ArrowRight: { x: -PASO_TECLADO, y: 0 },
  ArrowUp: { x: 0, y: PASO_TECLADO },
  ArrowDown: { x: 0, y: -PASO_TECLADO },
};

const limitar = (valor: number, minimo: number, maximo: number) =>
  Math.min(Math.max(valor, minimo), maximo);

// Lugar dentro del lienzo, en fracción: lo usan los marcadores y la tarjeta
const ubicar = ({ x, y }: Punto) =>
  ({ '--px': x / LIENZO.ancho, '--py': y / LIENZO.alto }) as CSSProperties;

export function Mapa({ planteles, ciudades, elegido, alElegir, cargando }: Props) {
  const marco = useRef<HTMLDivElement>(null);
  const lienzo = useRef<HTMLDivElement>(null);
  const dedos = useRef(new Map<number, Punto>());
  const [camara, setCamara] = useState({ x: 0, y: 0, zoom: 1 });
  const [arrastrando, setArrastrando] = useState(false);

  // El centro del mapa nunca se aleja tanto como para dejar ver un borde vacío
  function mover(calcular: (previa: typeof camara) => typeof camara) {
    setCamara((previa) => {
      const nueva = calcular(previa);
      if (!marco.current || !lienzo.current) return previa;
      const zoom = limitar(nueva.zoom, ACERCAMIENTO.minimo, ACERCAMIENTO.maximo);
      const { offsetWidth: ancho, offsetHeight: alto, offsetLeft: centro } = lienzo.current;
      const corrido = centro - marco.current.clientWidth / 2;
      const sobraX = Math.max(0, (ancho * zoom - marco.current.clientWidth) / 2);
      const sobraY = Math.max(0, (alto * zoom - marco.current.clientHeight) / 2);
      return {
        zoom,
        x: limitar(nueva.x, -sobraX - corrido, sobraX - corrido),
        y: limitar(nueva.y, -sobraY, sobraY),
      };
    });
  }

  function acercar(factor: number) {
    mover(({ x, y, zoom }) => {
      const nuevo = limitar(zoom * factor, ACERCAMIENTO.minimo, ACERCAMIENTO.maximo);
      return { x: (x * nuevo) / zoom, y: (y * nuevo) / zoom, zoom: nuevo };
    });
  }

  // Al elegir en la lista o llegar con el teclado, el marcador puede haber quedado fuera de la vista
  function mostrar({ mapa }: Plantel) {
    mover((previa) => {
      if (!marco.current || !lienzo.current) return previa;
      const { clientWidth, clientHeight } = marco.current;
      const { offsetWidth, offsetHeight, offsetLeft } = lienzo.current;
      const x =
        (mapa.x / LIENZO.ancho - 0.5) * offsetWidth * previa.zoom + offsetLeft - clientWidth / 2;
      const y = (mapa.y / LIENZO.alto - 0.5) * offsetHeight * previa.zoom;
      const estaALaVista =
        Math.abs(x + previa.x) < clientWidth / 2 - 24 &&
        Math.abs(y + previa.y) < clientHeight / 2 - 24;
      return estaALaVista ? previa : { ...previa, x: -x, y: -y };
    });
  }

  function alBajar(evento: PointerEvent) {
    dedos.current.set(evento.pointerId, { x: evento.clientX, y: evento.clientY });
  }

  function alMover(evento: PointerEvent<HTMLDivElement>) {
    const antes = dedos.current.get(evento.pointerId);
    if (!antes) return;
    const ahora = { x: evento.clientX, y: evento.clientY };
    const otro = [...dedos.current].find(([id]) => id !== evento.pointerId)?.[1];

    // Los primeros píxeles no cuentan, para que un clic en un marcador siga siendo un clic
    if (!arrastrando) {
      if (!otro && Math.hypot(ahora.x - antes.x, ahora.y - antes.y) < 4) return;
      setArrastrando(true);
      evento.currentTarget.setPointerCapture(evento.pointerId);
    }
    dedos.current.set(evento.pointerId, ahora);

    if (otro) {
      const medir = (p: Punto) => Math.max(1, Math.hypot(p.x - otro.x, p.y - otro.y));
      acercar(medir(ahora) / medir(antes));
    } else {
      mover((c) => ({ ...c, x: c.x + ahora.x - antes.x, y: c.y + ahora.y - antes.y }));
    }
  }

  function alSoltar(evento: PointerEvent) {
    dedos.current.delete(evento.pointerId);
    if (dedos.current.size === 0) setArrastrando(false);
  }

  function alTeclear(evento: KeyboardEvent) {
    const flecha = FLECHAS[evento.key];
    if (flecha) mover((c) => ({ ...c, x: c.x + flecha.x, y: c.y + flecha.y }));
    else if (evento.key === '+') acercar(ACERCAMIENTO.paso);
    else if (evento.key === '-') acercar(1 / ACERCAMIENTO.paso);
    else return;
    evento.preventDefault();
  }

  const mostrarElegido = useEffectEvent(() => {
    if (elegido) mostrar(elegido);
  });
  useEffect(() => mostrarElegido(), [elegido?.id]);

  const posicion = {
    '--x': `${camara.x}px`,
    '--y': `${camara.y}px`,
    '--zoom': camara.zoom,
  } as CSSProperties;

  return (
    <div className={css.mapa} style={posicion}>
      <div
        ref={marco}
        role="group"
        aria-label="Mapa de planteles. Muévelo con las flechas y acércalo con más y menos."
        tabIndex={0}
        className={css.marco}
        data-arrastrando={arrastrando}
        data-acercado={camara.zoom > 1}
        data-cargando={cargando}
        onPointerDown={alBajar}
        onPointerMove={alMover}
        onPointerUp={alSoltar}
        onPointerCancel={alSoltar}
        onPointerLeave={alSoltar}
        onKeyDown={alTeclear}
      >
        <div ref={lienzo} className={css.lienzo}>
          <MapaChiapas />
          {ciudades.map((ciudad) => (
            <span key={ciudad.nombre} className={css.ciudad} style={ubicar(ciudad)}>
              {ciudad.nombre}
            </span>
          ))}
          {planteles.map((plantel) => {
            const { id, nombre, municipio, mapa } = plantel;
            return (
              <button
                key={id}
                type="button"
                className={css.plantel}
                style={ubicar(mapa)}
                // Como en Figma: de Tapachula hacia el oeste, el nombre va a la izquierda
                data-lado={mapa.x <= 600 ? 'izquierda' : 'derecha'}
                aria-pressed={id === elegido?.id}
                aria-label={`${nombre}, ${municipio}`}
                onFocus={() => mostrar(plantel)}
                onClick={() => alElegir(id)}
              >
                <Pin />
                <span className={css.nombre}>{municipio}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className={css.controles}>
        <button
          type="button"
          aria-label="Acercar"
          aria-disabled={camara.zoom >= ACERCAMIENTO.maximo}
          onClick={() => acercar(ACERCAMIENTO.paso)}
        >
          <Icono nombre="mas" />
        </button>
        <button
          type="button"
          aria-label="Alejar"
          aria-disabled={camara.zoom <= ACERCAMIENTO.minimo}
          onClick={() => acercar(1 / ACERCAMIENTO.paso)}
        >
          <Icono nombre="menos" />
        </button>
      </div>
      <div role="status">
        {elegido && (
          <div className={`${tarjeta.tarjeta} ${css.elegido}`} style={ubicar(elegido.mapa)}>
            <p className={css.titulo}>{elegido.nombre}</p>
            <p className={css.detalle}>{describirPlantel(elegido)}</p>
          </div>
        )}
      </div>
    </div>
  );
}
