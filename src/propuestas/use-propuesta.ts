'use client';

import { useParams } from 'next/navigation';
import type { Propuesta } from './propuestas';

export function usePropuesta() {
  return useParams<{ propuesta: Propuesta }>().propuesta;
}
