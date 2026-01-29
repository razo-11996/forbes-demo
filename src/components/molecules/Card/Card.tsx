import { HTMLAttributes } from 'react';
import styles from './Card.module.scss';

type Props = HTMLAttributes<HTMLDivElement> & { tone?: 'solid' | 'soft' };

export function Card({ tone = 'soft', className, ...props }: Props) {
  const cn = [styles.card, styles[tone], className].filter(Boolean).join(' ');
  return <div className={cn} {...props} />;
}
