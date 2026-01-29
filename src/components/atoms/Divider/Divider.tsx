import { HTMLAttributes } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Divider.module.scss';

export function Divider({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn(styles.divider, className)} role="separator" aria-hidden="true" {...props} />
  );
}
