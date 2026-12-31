export const TAMANO_MAXIMO_MB = 50;

const TIPOS = ['PDF', 'DOC', 'DOCX', 'XLS', 'XLSX', 'JPG', 'PNG', 'WEBP'];

export const EXTENSIONES = '.pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.webp';

export function leerTipo(nombre: string) {
  const extension = nombre.slice(nombre.lastIndexOf('.') + 1).toUpperCase();
  return extension === 'JPEG' ? 'JPG' : extension;
}

// Devuelve el motivo del rechazo, o undefined si se puede subir
export function revisarArchivo({ name, size }: Pick<File, 'name' | 'size'>) {
  if (!TIPOS.includes(leerTipo(name))) return `${name} no es PDF, Word, Excel ni imagen.`;
  if (size > TAMANO_MAXIMO_MB * 1024 * 1024) return `${name} pesa más de ${TAMANO_MAXIMO_MB} MB.`;
  if (size === 0) return `${name} está vacío.`;
}

export const esImagen = (tipo: string) => ['JPG', 'PNG', 'WEBP'].includes(tipo);
