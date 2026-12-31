import {
  IBM_Plex_Sans,
  IBM_Plex_Serif,
  Public_Sans,
  Source_Sans_3,
  Source_Serif_4,
} from 'next/font/google';
import type { Propuesta } from '@/propuestas/propuestas';

// Sin precarga: este módulo es de las tres, y así cada página baja solo las fuentes que usa
const plexSerif = IBM_Plex_Serif({ weight: '500', preload: false, variable: '--plex-serif' });
const plexSans = IBM_Plex_Sans({ weight: ['400', '600'], preload: false, variable: '--plex-sans' });
// Variable por el eje óptico: a 76 px Figma usa el corte de título, más fino que el de texto
const sourceSerif = Source_Serif_4({ axes: ['opsz'], preload: false, variable: '--source-serif' });
const sourceSans = Source_Sans_3({
  weight: ['400', '600', '700'],
  preload: false,
  variable: '--source-sans',
});
export const publicSans = Public_Sans({
  weight: ['400', '600', '700'],
  preload: false,
  variable: '--public-sans',
});

export const FUENTES: Record<Propuesta, string> = {
  a: `${plexSerif.variable} ${plexSans.variable}`,
  b: `${sourceSerif.variable} ${sourceSans.variable}`,
  c: publicSans.variable,
};
