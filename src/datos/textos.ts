import type { Documento, Plantel } from './datos';

export const SECCIONES = [
  {
    id: 'circulares',
    nombre: 'Circulares',
    titulo: 'Circulares',
    descripcion: 'Avisos y convocatorias por ciclo y periodo.',
  },
  {
    id: 'area-academica',
    nombre: 'Área Académica',
    titulo: 'Área Académica',
    descripcion: 'Material para docentes y directivos, por tema y semestre.',
  },
  {
    id: 'manuales',
    nombre: 'Manuales',
    titulo: 'Manuales y normativa',
    descripcion: 'Control escolar y trámites, por tema.',
  },
  {
    id: 'requisitos',
    nombre: 'Requisitos',
    titulo: 'Requisitos de inscripción',
    descripcion: 'Elige tu plantel para ver lo que pide.',
  },
  {
    id: 'calendario',
    nombre: 'Calendario',
    titulo: 'Calendario escolar 2026-2027',
    descripcion: 'Se ve aquí mismo, sin descargar.',
  },
  {
    id: 'planteles',
    nombre: 'Planteles',
    titulo: 'Planteles',
    descripcion: 'Busca por nombre o municipio, o explora el mapa.',
  },
] as const;

export type IdSeccion = (typeof SECCIONES)[number]['id'];

export const PERIODOS: Record<string, string> = {
  ago_ene: 'Agosto a enero',
  feb_jul: 'Febrero a julio',
};

export const TEMAS_MANUALES = [
  'Normas de control escolar',
  'Portabilidad',
  'Cambio de carrera',
  'Documentación requerida',
];

export const SEMESTRES = [1, 2, 3, 4, 5, 6];

export function buscarSeccion(id: string) {
  const seccion = SECCIONES.find((s) => s.id === id);
  if (!seccion) throw new Error(`No existe la sección ${id}`);
  return seccion;
}

// Sin zona horaria: la fecha del documento es un día, no un instante
function crearFecha(fecha: string) {
  return new Date(`${fecha}T00:00:00Z`);
}

const FECHA_CORTA = new Intl.DateTimeFormat('es-MX', {
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
});
const FECHA_LARGA = new Intl.DateTimeFormat('es-MX', { dateStyle: 'long', timeZone: 'UTC' });

// "14 dic", el año va aparte porque B lo oculta
export function escribirDiaYMes(fecha: string) {
  return FECHA_CORTA.format(crearFecha(fecha)).replace('.', '').replace(' de ', ' ');
}

export function escribirFecha(fecha: string) {
  return `${escribirDiaYMes(fecha)} ${fecha.slice(0, 4)}`;
}

export function escribirFechaLarga(fecha: string) {
  return FECHA_LARGA.format(crearFecha(fecha));
}

export function escribirLista(partes: (string | number)[]) {
  return new Intl.ListFormat('es-MX').format(partes.map(String));
}

export function describirDocumento(documento: Documento) {
  if (documento.numero) return `Circular ${documento.numero}, ${documento.area}`;
  const { titulo } = buscarSeccion(documento.seccion);
  const cuantos = documento.archivos.length;
  return cuantos > 1 ? `${titulo}, ${cuantos} archivos` : titulo;
}

export function describirPlantel({ municipio, extensiones }: Plantel) {
  const cuantas = extensiones.length;
  if (cuantas === 0) return `${municipio}, sin extensiones`;
  return `${municipio}, ${cuantas} ${cuantas === 1 ? 'extensión' : 'extensiones'}`;
}

export function contarDocumentos(cuantos: number) {
  return `${cuantos} ${cuantos === 1 ? 'documento' : 'documentos'}`;
}
