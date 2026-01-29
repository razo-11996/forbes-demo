import { HTMLAttributes } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Skeleton.module.scss';

type Props = HTMLAttributes<HTMLDivElement> & {
  width?: number | string;
  height?: number | string;
  radius?: number | string;
};

export function Skeleton({ className, style, width, height, radius, ...props }: Props) {
  return (
    <div
      className={cn(styles.skeleton, className)}
      style={{
        width,
        height,
        borderRadius: radius,
        ...style,
      }}
      aria-hidden="true"
      {...props}
    />
  );
}
