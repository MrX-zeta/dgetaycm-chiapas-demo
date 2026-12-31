'use client';

import { Encabezado } from '@/componentes/encabezado';
import tarjeta from '@/componentes/tarjeta.module.css';
import { buscarSeccion, type IdSeccion } from '@/datos/textos';
import { Marco } from '@/propuestas/marco';

export function SeccionPendiente({ id }: { id: IdSeccion }) {
  const seccion = buscarSeccion(id);
  return (
    <Marco vista={id} encabezado={<Encabezado migas={[{ texto: seccion.nombre }]} {...seccion} />}>
      <p className={tarjeta.tarjeta}>Esta sección se mostrará en la siguiente versión.</p>
    </Marco>
  );
}
