import { SECCIONES, type IdSeccion } from '@/datos/textos';

export type Vista = IdSeccion | 'inicio' | 'busqueda' | 'subir';

export type Enlace = { id: string; nombre: string; ruta: string };

const PUBLICO: Enlace[] = SECCIONES.map(({ id, nombre }) => ({ id, nombre, ruta: `${id}/` }));

const PANEL: Enlace[] = [
  { id: 'subir', nombre: 'Subir', ruta: 'subir/' },
  { id: 'salir', nombre: 'Salir', ruta: '' },
];

export function listarEnlaces(vista: Vista) {
  return vista === 'subir' ? PANEL : PUBLICO;
}
