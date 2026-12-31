'use client';

import { useCallback, useEffect, useState } from 'react';
import { cargarDatos, type Datos } from '@/datos/datos';

type Estado = { datos: Datos | null; fallo: boolean; tarda: boolean };

const CARGANDO: Estado = { datos: null, fallo: false, tarda: false };
const AVISO_MS = 3000;

export function useDatos() {
  const [intento, setIntento] = useState(0);
  const [estado, setEstado] = useState(CARGANDO);

  useEffect(() => {
    let sigueAqui = true;
    const aviso = setTimeout(() => setEstado({ ...CARGANDO, tarda: true }), AVISO_MS);
    cargarDatos(intento)
      .then((datos) => ({ ...CARGANDO, datos }))
      .catch(() => ({ ...CARGANDO, fallo: true }))
      .then((resultado) => {
        clearTimeout(aviso);
        if (sigueAqui) setEstado(resultado);
      });
    return () => {
      sigueAqui = false;
      clearTimeout(aviso);
    };
  }, [intento]);

  const reintentar = useCallback(() => {
    setEstado(CARGANDO);
    setIntento((n) => n + 1);
  }, []);

  return { ...estado, reintentar };
}

export type Carga = ReturnType<typeof useDatos>;
