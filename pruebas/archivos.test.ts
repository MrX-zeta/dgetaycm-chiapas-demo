import { describe, expect, it } from 'vitest';
import { leerTipo, revisarArchivo } from '../src/datos/archivos';

const MB = 1024 * 1024;

describe('archivos por subir', () => {
  it('acepta los formatos permitidos sin importar mayúsculas', () => {
    for (const name of ['a.pdf', 'b.DOCX', 'c.xls', 'd.JPEG', 'e.webp', 'con.puntos.png']) {
      expect(revisarArchivo({ name, size: MB })).toBeUndefined();
    }
    expect(leerTipo('foto.jpeg')).toBe('JPG');
  });

  it('rechaza otros formatos, los vacíos y los de más de 50 MB', () => {
    expect(revisarArchivo({ name: 'programa.exe', size: MB })).toContain('programa.exe');
    expect(revisarArchivo({ name: 'sinextension', size: MB })).toBeDefined();
    expect(revisarArchivo({ name: 'vacio.pdf', size: 0 })).toBeDefined();
    expect(revisarArchivo({ name: 'justo.pdf', size: 50 * MB })).toBeUndefined();
    expect(revisarArchivo({ name: 'enorme.pdf', size: 50 * MB + 1 })).toContain('50 MB');
  });
});
