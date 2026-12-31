import type { ReactNode } from 'react';
import { ProveedorParametros } from '@/componentes/parametros';
import { FUENTES } from '@/estilos/fuentes';
import { CambioPropuesta } from '@/propuestas/cambio-propuesta';
import { PROPUESTAS, type Propuesta } from '@/propuestas/propuestas';

type Props = { params: Promise<{ propuesta: string }>; children: ReactNode };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROPUESTAS.map((propuesta) => ({ propuesta }));
}

const esPropuesta = (texto: string): texto is Propuesta =>
  PROPUESTAS.some((propuesta) => propuesta === texto);

export default async function PropuestaLayout({ params, children }: Props) {
  const { propuesta } = await params;
  if (!esPropuesta(propuesta)) return null;
  return (
    <div data-propuesta={propuesta} className={FUENTES[propuesta]}>
      <ProveedorParametros>
        {children}
        <CambioPropuesta />
      </ProveedorParametros>
    </div>
  );
}
