import Image from 'next/image';
import Link from 'next/link';
import capturaA from './_portada/a.webp';
import capturaB from './_portada/b.webp';
import capturaC from './_portada/c.webp';
import css from './portada.module.css';
import { NOMBRES, PROPUESTAS } from '@/propuestas/propuestas';

const CAPTURAS = { a: capturaA, b: capturaB, c: capturaC };

export default function Portada() {
  return (
    <div className={css.portada}>
      <main>
        <h1>Propuestas DGETAYCM Chiapas</h1>
        <ul>
          {PROPUESTAS.map((propuesta) => (
            <li key={propuesta}>
              <Link href={`/${propuesta}/`}>
                <Image src={CAPTURAS[propuesta]} alt="" priority />
                <span>{NOMBRES[propuesta]}</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <footer>
        <Link href="/privacidad/">Política de privacidad</Link>
      </footer>
    </div>
  );
}
