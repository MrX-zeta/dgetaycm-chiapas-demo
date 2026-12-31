import type { Metadata } from 'next';
import { Planteles } from '@/vistas/planteles';

export const metadata: Metadata = { title: 'Planteles' };

export default function PaginaPlanteles() {
  return <Planteles />;
}
