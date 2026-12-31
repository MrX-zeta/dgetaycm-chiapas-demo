import css from './primera-pagina.module.css';

// Ancho y alto de cada renglón, en por ciento de la hoja de Figma
const RENGLONES = [45, 70, 30, 100, 96, 99, 60, 0, 98, 100, 93, 97, 42];

export function PrimeraPagina({ cargando = false }: { cargando?: boolean }) {
  return (
    <div className={css.fondo}>
      <div className={css.hoja} data-cargando={cargando} aria-hidden="true">
        {RENGLONES.map((ancho, i) => (
          <span key={i} style={ancho ? { width: `${ancho}%` } : undefined} />
        ))}
      </div>
    </div>
  );
}
