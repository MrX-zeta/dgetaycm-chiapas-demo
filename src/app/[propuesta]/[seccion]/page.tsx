import type { Metadata } from 'next';
import { SECCIONES } from '@/datos/textos';
import { SeccionPendiente } from '@/vistas/seccion-pendiente';

type Props = { params: Promise<{ seccion: string }> };

const PENDIENTES = ['area-academica', 'requisitos', 'calendario'];

export const dynamicParams = false;

export function generateStaticParams() {
  return PENDIENTES.map((seccion) => ({ seccion }));
}

async function buscarPendiente({ params }: Props) {
  const { seccion } = await params;
  return SECCIONES.find(({ id }) => id === seccion);
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  return { title: (await buscarPendiente(props))?.nombre };
}

export default async function PaginaPendiente(props: Props) {
  const seccion = await buscarPendiente(props);
  return seccion && <SeccionPendiente id={seccion.id} />;
}
