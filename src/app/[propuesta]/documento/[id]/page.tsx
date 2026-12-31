import type { Metadata } from 'next';
import { listarDocumentos } from '@/datos/datos';
import { Documento } from '@/vistas/documento';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return listarDocumentos().map(({ id }) => ({ id }));
}

async function buscarDocumento({ params }: Props) {
  const { id } = await params;
  return listarDocumentos().find((d) => d.id === id);
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  return { title: (await buscarDocumento(props))?.titulo };
}

export default async function PaginaDocumento(props: Props) {
  const documento = await buscarDocumento(props);
  if (!documento) return null;
  const { id, seccion, cuantosArchivos } = documento;
  return <Documento id={id} idSeccion={seccion} cuantosArchivos={cuantosArchivos} />;
}
