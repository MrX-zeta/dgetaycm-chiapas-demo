import type { Archivo, Documento, Plantel } from './datos';

export type Filtros = { q?: string; ciclo?: string; periodo?: string; semestre?: string };

export const POR_PAGINA = 6;

export function normalizar(texto: string) {
  return texto
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
}

export function coincide(texto: string, busqueda: string) {
  const donde = normalizar(texto);
  return normalizar(busqueda)
    .split(/\s+/)
    .every((palabra) => donde.includes(palabra));
}

// Se ordena por la fecha del documento porque hay circulares que se suben tarde
export function ordenarPorFecha(documentos: Documento[]) {
  return documentos.toSorted((a, b) => b.fecha.localeCompare(a.fecha));
}

export function filtrarDocumentos(documentos: Documento[], filtros: Filtros) {
  const { q = '', ciclo, periodo, semestre } = filtros;
  return documentos.filter(
    (d) =>
      coincide([d.titulo, d.numero, d.area, d.tema, d.detalle].join(' '), q) &&
      (!ciclo || d.ciclo === ciclo) &&
      (!periodo || d.periodo === periodo) &&
      (!semestre || d.semestres.includes(Number(semestre))),
  );
}

// Una página fuera de rango, por ejemplo escrita a mano en la URL, cae en la más cercana
export function calcularPagina(pedida: string | null, total: number) {
  const ultima = Math.max(1, Math.ceil(total / POR_PAGINA));
  return { pagina: Math.min(Math.max(1, Math.trunc(Number(pedida)) || 1), ultima), ultima };
}

export function filtrarPlanteles(planteles: Plantel[], q: string) {
  return planteles.filter((p) =>
    coincide([p.nombre, p.municipio, ...p.extensiones.map((e) => e.municipio)].join(' '), q),
  );
}

// Se trunca, no se redondea, para no anunciar más peso del que tiene
export function escribirPeso(kb: number) {
  return kb < 1024 ? `${Math.round(kb)} KB` : `${Math.trunc((kb / 1024) * 10) / 10} MB`;
}

export function sumarPesos(archivos: Pick<Archivo, 'peso'>[]) {
  const kb = archivos.map(({ peso }) => parseFloat(peso) * (peso.endsWith('MB') ? 1024 : 1));
  return escribirPeso(kb.reduce((suma, uno) => suma + uno, 0));
}
