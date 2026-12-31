import { describe, expect, it } from 'vitest';
import ejemplo from '../src/datos/datos.json';
import type { Datos } from '../src/datos/datos';
import {
  calcularPagina,
  coincide,
  filtrarDocumentos,
  filtrarPlanteles,
  ordenarPorFecha,
  sumarPesos,
} from '../src/datos/filtros';
import {
  describirDocumento,
  escribirFecha,
  escribirFechaLarga,
  escribirLista,
} from '../src/datos/textos';

const { documentos, planteles }: Datos = ejemplo;
const buscarTitulos = (q: string) => filtrarDocumentos(documentos, { q }).map((d) => d.titulo);

describe('búsqueda', () => {
  it('ignora acentos y mayúsculas', () => {
    expect(coincide('Convocatoria de formación docente', 'FORMACION')).toBe(true);
    expect(buscarTitulos('formación')).toEqual(buscarTitulos('Formacion'));
    expect(buscarTitulos('formacion').length).toBeGreaterThan(0);
  });

  it('encuentra por número y pide todas las palabras', () => {
    expect(buscarTitulos('118/2026')).toEqual(['Calendario de evaluaciones parciales']);
    expect(buscarTitulos('evaluaciones calendario')).toEqual([
      'Calendario de evaluaciones parciales',
    ]);
    expect(buscarTitulos('evaluaciones inexistente')).toEqual([]);
  });

  it('sin texto devuelve todo, también si solo hay espacios', () => {
    expect(buscarTitulos('')).toHaveLength(documentos.length);
    expect(buscarTitulos('   ')).toHaveLength(documentos.length);
  });

  it('encuentra un plantel por el municipio de su extensión', () => {
    expect(filtrarPlanteles(planteles, 'huixtla').map((p) => p.id)).toEqual(['plantel-2']);
  });
});

describe('filtros', () => {
  it('se combinan', () => {
    const lista = filtrarDocumentos(documentos, {
      ciclo: '2025-2026',
      periodo: 'feb_jul',
      semestre: '6',
      q: 'registro',
    });
    expect(lista.map((d) => d.id)).toEqual(['circular-038-2026']);
  });

  it('el semestre deja fuera a los documentos sin semestre', () => {
    const lista = filtrarDocumentos(documentos, { semestre: '1' });
    expect(lista.length).toBeGreaterThan(0);
    expect(lista.every((d) => d.semestres.includes(1))).toBe(true);
  });

  it('la página siempre queda dentro del rango', () => {
    expect(calcularPagina(null, 24)).toEqual({ pagina: 1, ultima: 4 });
    expect(calcularPagina('99', 24).pagina).toBe(4);
    expect(calcularPagina('-3', 24).pagina).toBe(1);
    expect(calcularPagina('hola', 0)).toEqual({ pagina: 1, ultima: 1 });
  });
});

describe('orden y textos', () => {
  it('ordena de la fecha más nueva a la más vieja sin tocar la lista original', () => {
    const copia = [...documentos].reverse();
    const fechas = ordenarPorFecha(copia).map((d) => d.fecha);
    expect(fechas).toEqual([...fechas].sort().reverse());
    expect(copia[0]).toBe(documentos.at(-1));
  });

  it('escribe fechas sin correrse de día', () => {
    expect(escribirFecha('2026-12-14')).toBe('14 dic 2026');
    expect(escribirFecha('2026-09-08')).toBe('8 sep 2026');
    expect(escribirFechaLarga('2026-12-14')).toBe('14 de diciembre de 2026');
  });

  it('suma pesos y describe documentos', () => {
    expect(sumarPesos([{ peso: '180 KB' }, { peso: '160 KB' }])).toBe('340 KB');
    expect(sumarPesos([{ peso: '1.2 MB' }, { peso: '86 KB' }])).toBe('1.2 MB');
    expect(escribirLista([1, 3, 5])).toBe('1, 3 y 5');
    expect(describirDocumento(documentos[0])).toBe('Circular 118/2026, control escolar');
    expect(describirDocumento(documentos[1])).toBe('Manuales y normativa, 2 archivos');
  });
});
