import type { Metadata } from 'next';
import { Subir } from '@/vistas/subir';

export const metadata: Metadata = { title: 'Subir documento' };

export default function PaginaSubir() {
  return <Subir />;
}
