'use client';

import { useEffect, useState, type ReactNode } from 'react';
import css from './telon.module.css';

let yaCargo = false;

// Next vuelve a montar template.tsx al cambiar de página, no al cambiar los filtros
export default function Template({ children }: { children: ReactNode }) {
  const [conTelon] = useState(yaCargo);
  useEffect(() => {
    yaCargo = true;
  }, []);

  return (
    <>
      {conTelon && <div className={css.telon} aria-hidden="true" />}
      {children}
    </>
  );
}
