import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { publicSans } from '@/estilos/fuentes';
import '@/estilos/global.css';
import '@/estilos/temas.css';
import '@/estilos/propuestas.css';

export const metadata: Metadata = {
  title: { default: 'Propuestas DGETAYCM Chiapas', template: '%s | DGETAYCM Chiapas' },
  robots: { index: false, follow: false },
};

export default function RaizLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-MX" className={publicSans.variable}>
      <body>{children}</body>
    </html>
  );
}
