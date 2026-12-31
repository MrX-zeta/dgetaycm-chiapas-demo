import type { Plantel } from '@/datos/datos';
import css from './mapa-chiapas.module.css';

const CAPAS = [
  'vecinos',
  'limites',
  'chiapas',
  'rios-vecinos',
  'carreteras',
  'rios',
  'presas',
  'contorno',
] as const;

export const LIENZO = { ancho: 1200, alto: 900 };

// Los trazos viven en public/ para bajarlos una sola vez; el color lo pone cada propuesta
export function MapaChiapas({ planteles = [] }: { planteles?: Plantel[] }) {
  return (
    <svg
      className={css.mapa}
      viewBox={`0 0 ${LIENZO.ancho} ${LIENZO.alto}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {CAPAS.map((capa) => (
        <use key={capa} href={`/mapa-chiapas.svg#${capa}`} className={css[capa]} />
      ))}
      {planteles.map(({ id, mapa }) => (
        <g key={id} transform={`translate(${mapa.x - 20} ${mapa.y - 49})`}>
          <TrazoPin />
        </g>
      ))}
    </svg>
  );
}

export function Pin() {
  return (
    <svg className={css.pin} viewBox="0 0 40 50" aria-hidden="true">
      <TrazoPin />
    </svg>
  );
}

function TrazoPin() {
  return (
    <>
      <path className={css.gota} d="M20 49C8 34 3 28 3 19a17 17 0 0 1 34 0c0 9-5 15-17 30Z" />
      <circle className={css.centro} cx="20" cy="19" r="6" />
    </>
  );
}
