'use client';

import { useSearchParams } from 'next/navigation';
import { createContext, Suspense, use, type ReactNode } from 'react';

const Contexto = createContext(new URLSearchParams());

function Lector({ children }: { children: ReactNode }) {
  const parametros = useSearchParams();
  return <Contexto value={new URLSearchParams(parametros)}>{children}</Contexto>;
}

// Sin servidor nadie conoce la URL al compilar: la página se genera sin filtros y se completa al cargar
export function ProveedorParametros({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={children}>
      <Lector>{children}</Lector>
    </Suspense>
  );
}

export function useParametros() {
  return use(Contexto);
}

// Next escucha replaceState y actualiza useSearchParams, sin volver a montar la página
export function cambiarParametros(cambios: Record<string, string | null>) {
  const parametros = new URLSearchParams(window.location.search);
  for (const [clave, valor] of Object.entries(cambios)) {
    if (valor) parametros.set(clave, valor);
    else parametros.delete(clave);
  }
  const consulta = parametros.size > 0 ? `?${parametros}` : '';
  window.history.replaceState(null, '', window.location.pathname + consulta);
}
