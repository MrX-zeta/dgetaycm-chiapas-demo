import boton from './boton.module.css';
import css from './estado-carga.module.css';
import type { Carga } from './use-datos';

export function AvisoEspera({ tarda }: Pick<Carga, 'tarda'>) {
  return (
    <p role="status" className={css.aviso}>
      {tarda && 'Preparando el sitio, tarda unos segundos'}
    </p>
  );
}

export function ErrorCarga({ reintentar }: Pick<Carga, 'reintentar'>) {
  return (
    <div role="alert" className={css.mensaje}>
      <p>No pudimos cargar los documentos. Intenta de nuevo.</p>
      <button type="button" className={boton.boton} onClick={reintentar}>
        Reintentar
      </button>
    </div>
  );
}
