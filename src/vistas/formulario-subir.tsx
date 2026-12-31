'use client';

import { useRef, useState, type DragEvent, type ReactNode } from 'react';
import { FilaArchivo } from '@/componentes/archivo';
import archivo from '@/componentes/archivo.module.css';
import { BotonPublicar } from '@/componentes/boton-publicar';
import boton from '@/componentes/boton.module.css';
import { Seleccion } from '@/componentes/campos';
import campos from '@/componentes/campos.module.css';
import { Icono } from '@/componentes/icono';
import tarjeta from '@/componentes/tarjeta.module.css';
import { EXTENSIONES } from '@/datos/archivos';
import { CICLOS } from '@/datos/datos';
import { escribirPeso } from '@/datos/filtros';
import { PERIODOS, SECCIONES, SEMESTRES } from '@/datos/textos';
import css from './subir.module.css';
import type { Borrador, Errores } from './subir';

type Props = {
  borrador: Borrador;
  errores: Errores;
  alCambiar: (cambios: Partial<Borrador>) => void;
  alAgregar: (archivos: File[]) => void;
  alQuitar: (id: string) => void;
  alPublicar: () => Promise<boolean>;
  alVerPrevia: () => void;
};

const PERIODOS_CORTOS: Record<string, string> = { ago_ene: 'Ago a ene', feb_jul: 'Feb a jul' };
const SUPLENTES = ['Administrador 2', 'Administrador 3', 'Administrador 4', 'Administrador 5'];

function MensajeError({ campo, children }: { campo: keyof Errores; children?: ReactNode }) {
  return (
    <p id={`error-${campo}`} role="alert" className={css.error}>
      {children}
    </p>
  );
}

export function FormularioSubir({
  borrador,
  errores,
  alCambiar,
  alAgregar,
  alQuitar,
  alPublicar,
  alVerPrevia,
}: Props) {
  const selector = useRef<HTMLInputElement>(null);
  const [estaEncima, setEstaEncima] = useState(false);
  const { archivos } = borrador;

  const describir = (campo: keyof Errores) => ({
    id: `subir-${campo}`,
    'aria-invalid': Boolean(errores[campo]),
    'aria-describedby': `error-${campo}`,
  });

  function soltar(evento: DragEvent) {
    evento.preventDefault();
    setEstaEncima(false);
    alAgregar([...evento.dataTransfer.files]);
  }

  return (
    <div className={css.columnas}>
      <section className={`${tarjeta.tarjeta} ${css.archivos}`}>
        <h2 className={tarjeta.titulo}>Archivos</h2>
        <label
          className={css.zona}
          data-encima={estaEncima}
          onDragOver={(evento) => {
            evento.preventDefault();
            setEstaEncima(true);
          }}
          onDragLeave={() => setEstaEncima(false)}
          onDrop={soltar}
        >
          <input
            ref={selector}
            type="file"
            multiple
            accept={EXTENSIONES}
            className="solo-lector"
            {...describir('archivos')}
            onChange={(evento) => {
              alAgregar([...(evento.target.files ?? [])]);
              // Permite volver a elegir el mismo archivo después de quitarlo
              evento.target.value = '';
            }}
          />
          <svg className={css.borde} aria-hidden="true">
            <rect width="100%" height="100%" rx="16" />
          </svg>
          <Icono nombre="sube" />
          <span className={css.invitacion}>
            <span className={css.enEscritorio}>Arrastra archivos o elígelos</span>
            <span className={css.enCelular}>Elegir archivos</span>
          </span>
          <span className={css.limites}>PDF, Word, Excel o imagen, hasta 50 MB</span>
        </label>
        <MensajeError campo="archivos">{errores.archivos}</MensajeError>
        {archivos.length > 0 && (
          <>
            <ul>
              {archivos.map(({ id, archivo: { name, size }, tipo }) => (
                <FilaArchivo
                  key={id}
                  tipo={tipo}
                  nombre={name}
                  dato={`${escribirPeso(size / 1024)}, listo`}
                  accion={
                    <button
                      type="button"
                      className={archivo.accion}
                      aria-label={`Quitar ${name}`}
                      onClick={() => {
                        alQuitar(id);
                        selector.current?.focus();
                      }}
                    >
                      <Icono nombre="x" />
                    </button>
                  }
                />
              ))}
            </ul>
            <button type="button" className={boton.boton} onClick={() => selector.current?.click()}>
              <Icono nombre="mas" />
              Subir más
            </button>
          </>
        )}
      </section>

      <section className={`${tarjeta.tarjeta} ${css.datos}`}>
        <h2 className={tarjeta.titulo}>Datos del documento</h2>
        <div className={campos.campo}>
          <label className={campos.etiqueta} htmlFor="subir-titulo">
            Título
          </label>
          <span className={campos.control}>
            <input
              {...describir('titulo')}
              value={borrador.titulo}
              autoComplete="off"
              onChange={(e) => alCambiar({ titulo: e.target.value })}
            />
          </span>
          <MensajeError campo="titulo">{errores.titulo}</MensajeError>
        </div>
        <div className={css.par} data-junto>
          <div className={campos.campo}>
            <label className={campos.etiqueta} htmlFor="subir-numero">
              Número
            </label>
            <span className={campos.control}>
              <input
                id="subir-numero"
                value={borrador.numero}
                autoComplete="off"
                onChange={(e) => alCambiar({ numero: e.target.value })}
              />
            </span>
          </div>
          <div className={campos.campo}>
            <label className={campos.etiqueta} htmlFor="subir-fecha">
              Fecha
            </label>
            <span className={campos.control}>
              <input
                {...describir('fecha')}
                type="date"
                value={borrador.fecha}
                onChange={(e) => alCambiar({ fecha: e.target.value })}
              />
            </span>
            <MensajeError campo="fecha">{errores.fecha}</MensajeError>
          </div>
        </div>
        <div className={css.par}>
          <Seleccion
            etiqueta="Sección"
            value={borrador.seccion}
            onChange={(e) => alCambiar({ seccion: e.target.value })}
          >
            {SECCIONES.filter(({ id }) => id !== 'planteles').map(({ id, nombre }) => (
              <option key={id} value={id}>
                {nombre}
              </option>
            ))}
          </Seleccion>
          <Seleccion
            etiqueta="Ciclo escolar"
            value={borrador.ciclo}
            onChange={(e) => alCambiar({ ciclo: e.target.value })}
          >
            {CICLOS.map((ciclo) => (
              <option key={ciclo}>{ciclo}</option>
            ))}
          </Seleccion>
        </div>
        <div className={css.par}>
          <fieldset>
            <legend className={campos.etiqueta}>Periodo</legend>
            <div className={css.opciones}>
              {Object.entries(PERIODOS).map(([valor, texto]) => (
                <label key={valor} className={css.opcion}>
                  <input
                    type="radio"
                    name="periodo"
                    className="solo-lector"
                    checked={borrador.periodo === valor}
                    onChange={() => alCambiar({ periodo: valor })}
                  />
                  <span className={css.enEscritorio}>{texto}</span>
                  <span className={css.enCelular}>{PERIODOS_CORTOS[valor]}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className={campos.etiqueta}>Semestres</legend>
            <div className={`${css.opciones} ${css.semestres}`}>
              {SEMESTRES.map((semestre) => (
                <label key={semestre} className={css.opcion}>
                  <input
                    type="checkbox"
                    className="solo-lector"
                    checked={borrador.semestres.includes(semestre)}
                    onChange={(e) =>
                      alCambiar({
                        semestres: e.target.checked
                          ? [...borrador.semestres, semestre].sort()
                          : borrador.semestres.filter((s) => s !== semestre),
                      })
                    }
                  />
                  {semestre}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <Seleccion
          etiqueta="En nombre de (opcional)"
          ayuda="Úsalo si cubres a otra persona. Solo se ve en el panel."
          value={borrador.enNombreDe}
          onChange={(e) => alCambiar({ enNombreDe: e.target.value })}
        >
          <option value="">Nadie, me correspondía a mí</option>
          {SUPLENTES.map((nombre) => (
            <option key={nombre}>{nombre}</option>
          ))}
        </Seleccion>
        <div>
          <label className={css.confirmacion}>
            <input
              type="checkbox"
              className="solo-lector"
              {...describir('estaRevisado')}
              checked={borrador.estaRevisado}
              onChange={(e) => alCambiar({ estaRevisado: e.target.checked })}
            />
            <span className={css.casilla}>
              <Icono nombre="check" />
            </span>
            Revisé que no tiene datos personales, como CURP o INE.
          </label>
          <MensajeError campo="estaRevisado">{errores.estaRevisado}</MensajeError>
        </div>
        <div className={css.acciones}>
          <button type="button" className={boton.boton} onClick={alVerPrevia}>
            Vista previa
          </button>
          <BotonPublicar alPublicar={alPublicar} />
        </div>
      </section>
    </div>
  );
}
