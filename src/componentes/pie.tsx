'use client';

import Link from 'next/link';
import { usePropuesta } from '@/propuestas/use-propuesta';
import css from './pie.module.css';

export function Pie({ enPanel }: { enPanel: boolean }) {
  const propuesta = usePropuesta();
  return (
    <footer className={css.pie}>
      <p>
        {enPanel
          ? 'Panel de administración. La sesión se cierra tras 30 minutos sin uso.'
          : 'Área académica DGETAYCM Chiapas'}
      </p>
      {!enPanel && <Link href={`/${propuesta}/subir/`}>Administración</Link>}
      <Link href="/privacidad/">Política de privacidad</Link>
    </footer>
  );
}
