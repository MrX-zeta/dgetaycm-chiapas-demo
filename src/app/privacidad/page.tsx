import type { Metadata } from 'next';
import Link from 'next/link';
import css from './privacidad.module.css';

export const metadata: Metadata = { title: 'Política de privacidad' };

export default function Privacidad() {
  return (
    <main className={css.privacidad}>
      <Link href="/">Propuestas DGETAYCM Chiapas</Link>
      <h1>Política de privacidad</h1>
      <p>Este sitio es una demostración de diseño. No es un sitio oficial.</p>
      <p>No pide ni guarda datos personales. Los documentos, planteles y fechas son de ejemplo.</p>
      <p>
        Los archivos que elijas en &quot;Subir documento&quot; se quedan en tu dispositivo: no se
        envían a ningún lado.
      </p>
      <p>
        El servicio que aloja la página puede registrar datos técnicos de la visita, como la
        dirección IP.
      </p>
    </main>
  );
}
