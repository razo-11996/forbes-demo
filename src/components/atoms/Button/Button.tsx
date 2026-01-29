import { cn } from '../../../utils/cn';
import styles from './Button.module.scss';
import { ButtonHTMLAttributes } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost' | 'ghostDark' | 'unstyled';
};

export function Button({ variant = 'primary', className, ...props }: Props) {
  return <button className={cn(styles.button, className, styles[variant])} {...props} />;
}
