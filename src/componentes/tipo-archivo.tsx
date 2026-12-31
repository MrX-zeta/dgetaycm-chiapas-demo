import css from './tipo-archivo.module.css';

const FAMILIAS: Record<string, string> = {
  PDF: css.pdf,
  DOC: css.word,
  DOCX: css.word,
  XLS: css.excel,
  XLSX: css.excel,
};

export function TipoArchivo({ tipo, className = '' }: { tipo: string; className?: string }) {
  return <span className={`${css.tipo} ${FAMILIAS[tipo] ?? css.imagen} ${className}`}>{tipo}</span>;
}
