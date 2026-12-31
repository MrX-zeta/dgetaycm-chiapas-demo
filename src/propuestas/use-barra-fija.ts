'use client';

import { useEffect, useRef, useState } from 'react';

// El hueco se queda en su lugar; cuando sale por arriba, el mismo menú pasa a ser barra fija
export function useBarraFija() {
  const hueco = useRef<HTMLDivElement>(null);
  const lista = useRef<HTMLUListElement>(null);
  const [estaFija, setEstaFija] = useState<boolean>();

  useEffect(() => {
    if (!hueco.current) return;
    let primera = true;
    const vigia = new IntersectionObserver(([{ isIntersecting, boundingClientRect }]) => {
      const fija = !isIntersecting && boundingClientRect.top < 0;
      // Al cargar arriba no se anota nada, para no animar un cambio que no ocurrió
      if (fija || !primera) setEstaFija(fija);
      primera = false;
    });
    vigia.observe(hueco.current);
    return () => vigia.disconnect();
  }, []);

  useEffect(() => {
    const actual = lista.current?.querySelector<HTMLElement>('[aria-current]');
    if (!estaFija || !lista.current || !actual) return;
    lista.current.scrollLeft =
      actual.offsetLeft - (lista.current.clientWidth - actual.offsetWidth) / 2;
  }, [estaFija]);

  return { hueco, lista, estaFija };
}
