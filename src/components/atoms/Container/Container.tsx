import { ReactNode } from 'react';
import styles from './Container.module.scss';

export function Container({ children, fluid = false }: { children: ReactNode; fluid?: boolean }) {
  return <div className={`${styles.container}${fluid ? ` ${styles.fluid}` : ''}`}>{children}</div>;
}
