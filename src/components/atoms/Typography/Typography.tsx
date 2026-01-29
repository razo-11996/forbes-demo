import { cn } from '../../../utils/cn';
import { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';

type PolymorphicProps<T extends ElementType> = {
  as?: T;
  className?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'className' | 'children'>;

export function Text<T extends ElementType = 'span'>({
  as,
  className,
  ...props
}: PolymorphicProps<T>) {
  const Comp = (as ?? 'span') as ElementType;
  return <Comp className={cn(className)} {...props} />;
}

export function Heading<T extends ElementType = 'h2'>({
  as,
  className,
  ...props
}: PolymorphicProps<T>) {
  const Comp = (as ?? 'h2') as ElementType;
  return <Comp className={cn(className)} {...props} />;
}
