import datos from './datos.json';
import { buscarSeccion } from './textos';

type Ejemplo = typeof datos;
// Las listas vacías del JSON se leen como never[], por eso se dice qué llevan
export type Documento = Omit<Ejemplo['documentos'][number], 'semestres'> & { semestres: number[] };
export type Archivo = Documento['archivos'][number];
export type Plantel = Omit<Ejemplo['planteles'][number], 'extensiones'> & {
  extensiones: { nombre: string; municipio: string }[];
};
export type Ciudad = Ejemplo['ciudades'][number];
export type Datos = { documentos: Documento[]; planteles: Plantel[]; ciudades: Ciudad[] };

export const PDF_DE_EJEMPLO = '/documento-de-ejemplo.pdf';

export const CICLOS = [...new Set(datos.documentos.map((d) => d.ciclo))].sort().reverse();

const ESPERA_MS = 600;

// Imita al servidor. En la URL, ?espera=4000 la alarga y ?falla=1 hace fallar el primer intento
export async function cargarDatos(intento: number): Promise<Datos> {
  const parametros = new URLSearchParams(window.location.search);
  const espera = Number(parametros.get('espera')) || ESPERA_MS;
  await new Promise((seguir) => setTimeout(seguir, espera));
  if (parametros.get('falla') === '1' && intento === 0) throw new Error('Falla simulada');
  return datos;
}

// Para generar las páginas al compilar
export function listarDocumentos() {
  return datos.documentos.map(({ id, titulo, seccion, archivos }) => ({
    id,
    titulo,
    seccion: buscarSeccion(seccion).id,
    cuantosArchivos: archivos.length,
  }));
}
