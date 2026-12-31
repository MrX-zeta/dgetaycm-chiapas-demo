'use client';

import { useEffect, useRef, useState } from 'react';
import { Encabezado } from '@/componentes/encabezado';
import { leerTipo, revisarArchivo } from '@/datos/archivos';
import { Marco } from '@/propuestas/marco';
import { FormularioSubir } from './formulario-subir';
import { PreviaPublicacion } from './previa-publicacion';

export type Subido = { id: string; archivo: File; tipo: string; url: string };

export type Borrador = {
  titulo: string;
  numero: string;
  fecha: string;
  seccion: string;
  ciclo: string;
  periodo: string;
  semestres: number[];
  enNombreDe: string;
  estaRevisado: boolean;
  archivos: Subido[];
};

export type Errores = Partial<Record<'titulo' | 'fecha' | 'archivos' | 'estaRevisado', string>>;

const VACIO: Borrador = {
  titulo: '',
  numero: '',
  fecha: '',
  seccion: 'circulares',
  ciclo: '2026-2027',
  periodo: 'ago_ene',
  semestres: [],
  enNombreDe: '',
  estaRevisado: false,
  archivos: [],
};

const PUBLICAR_MS = 1200;

function revisar({ titulo, fecha, archivos, estaRevisado }: Borrador): Errores {
  return {
    ...(!titulo.trim() && { titulo: 'Escribe el título.' }),
    ...(!fecha && { fecha: 'Elige la fecha.' }),
    ...(archivos.length === 0 && { archivos: 'Elige al menos un archivo.' }),
    ...(!estaRevisado && { estaRevisado: 'Confirma que lo revisaste.' }),
  };
}

export function Subir() {
  const [borrador, setBorrador] = useState(VACIO);
  const [errores, setErrores] = useState<Errores>({});
  const [enPrevia, setEnPrevia] = useState(false);
  const vigentes = useRef(new Set<string>());
  const cambioDeVista = useRef(false);

  // Las vistas previas ocupan memoria del navegador hasta que se sueltan
  useEffect(() => {
    const urls = vigentes.current;
    return () => urls.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  useEffect(() => {
    if (!cambioDeVista.current) return;
    document.getElementById('contenido')?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [enPrevia]);

  function cambiar(cambios: Partial<Borrador>) {
    setBorrador((previo) => ({ ...previo, ...cambios }));
    setErrores((previos) => {
      const quedan = Object.entries(previos).filter(([campo]) => !(campo in cambios));
      return Object.fromEntries(quedan);
    });
  }

  function agregar(archivos: File[]) {
    const rechazos = archivos.map(revisarArchivo).filter((motivo) => motivo !== undefined);
    const nuevos = archivos
      .filter((archivo) => !revisarArchivo(archivo))
      .map((archivo) => {
        const url = URL.createObjectURL(archivo);
        vigentes.current.add(url);
        return { id: url, archivo, tipo: leerTipo(archivo.name), url };
      });
    cambiar({ archivos: [...borrador.archivos, ...nuevos] });
    if (rechazos.length > 0) setErrores((p) => ({ ...p, archivos: rechazos.join(' ') }));
  }

  function quitar(id: string) {
    URL.revokeObjectURL(id);
    vigentes.current.delete(id);
    cambiar({ archivos: borrador.archivos.filter((subido) => subido.id !== id) });
  }

  function estaCompleto() {
    const encontrados = revisar(borrador);
    setErrores(encontrados);
    const [primero] = Object.keys(encontrados);
    if (primero) document.getElementById(`subir-${primero}`)?.focus();
    return !primero;
  }

  // Simulado: no se envía ni se guarda nada
  async function publicar() {
    if (!estaCompleto()) return false;
    await new Promise((seguir) => setTimeout(seguir, PUBLICAR_MS));
    return true;
  }

  function verPrevia(abrir: boolean) {
    if (abrir && !estaCompleto()) return;
    cambioDeVista.current = true;
    setEnPrevia(abrir);
  }

  return (
    <Marco
      vista="subir"
      encabezado={
        enPrevia ? (
          <Encabezado
            titulo="Así se verá"
            descripcion="Todavía no está publicado. Revísalo antes de continuar."
          />
        ) : (
          <Encabezado
            titulo="Subir documento"
            descripcion="Se publica al instante y queda a la vista de cualquiera."
          />
        )
      }
    >
      {enPrevia ? (
        <PreviaPublicacion
          borrador={borrador}
          alPublicar={publicar}
          alEditar={() => verPrevia(false)}
        />
      ) : (
        <FormularioSubir
          borrador={borrador}
          errores={errores}
          alCambiar={cambiar}
          alAgregar={agregar}
          alQuitar={quitar}
          alPublicar={publicar}
          alVerPrevia={() => verPrevia(true)}
        />
      )}
    </Marco>
  );
}
