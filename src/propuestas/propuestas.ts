export const PROPUESTAS = ['a', 'b', 'c'] as const;

export type Propuesta = (typeof PROPUESTAS)[number];

export const NOMBRES: Record<Propuesta, string> = {
  a: 'A. Clásica',
  b: 'B. Parcelas',
  c: 'C. Expediente',
};
