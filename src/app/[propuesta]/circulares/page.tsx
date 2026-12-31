import type { Metadata } from 'next';
import { Circulares } from '@/vistas/circulares';

export const metadata: Metadata = { title: 'Circulares' };

export default function PaginaCirculares() {
  return <Circulares />;
}
