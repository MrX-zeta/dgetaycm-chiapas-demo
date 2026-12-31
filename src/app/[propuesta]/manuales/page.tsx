import type { Metadata } from 'next';
import { Manuales } from '@/vistas/manuales';

export const metadata: Metadata = { title: 'Manuales' };

export default function PaginaManuales() {
  return <Manuales />;
}
