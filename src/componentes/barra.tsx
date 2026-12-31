import type { CSSProperties } from 'react';
import css from './esqueleto.module.css';

type Props = Pick<CSSProperties, 'width' | 'height' | 'borderRadius' | 'gridArea' | 'alignSelf'>;

export function Barra(medidas: Props) {
  return <span className={css.barra} style={medidas} aria-hidden="true" />;
}
