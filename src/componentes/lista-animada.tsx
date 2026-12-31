'use client';

// Adaptado de AnimatedList, de React Bits (MIT con Commons Clause): lista de enlaces, sin desplazamiento propio
import { useEffect, useRef, useState, type ReactNode } from 'react';
import css from './lista-animada.module.css';

export function ListaAnimada({ children }: { children: ReactNode }) {
  const lista = useRef<HTMLUListElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!lista.current) return;
    const vigia = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        setVisible(true);
        vigia.disconnect();
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    vigia.observe(lista.current);
    return () => vigia.disconnect();
  }, []);

  return (
    <ul ref={lista} className={css.lista} data-visible={visible}>
      {children}
    </ul>
  );
}
