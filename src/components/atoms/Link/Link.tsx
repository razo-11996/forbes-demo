import { cn } from '../../../utils/cn';
import { AnchorHTMLAttributes, ReactNode } from 'react';
import { Link as RouterLink, LinkProps as RouterLinkProps } from 'react-router-dom';

type ExternalProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  to?: never;
  children: ReactNode;
};

type InternalProps = Omit<RouterLinkProps, 'className'> & {
  href?: never;
  children: ReactNode;
  className?: string;
};

export type LinkProps = ExternalProps | InternalProps;

export function Link(props: LinkProps) {
  if ('href' in props) {
    const { className, rel, target, children, ...rest } = props;
    const safeRel = target === '_blank' ? (rel ?? 'noreferrer') : rel;
    return (
      <a className={cn(className)} rel={safeRel} target={target} {...rest}>
        {children}
      </a>
    );
  }

  const { className, children, ...rest } = props;
  return (
    <RouterLink className={cn(className)} {...rest}>
      {children}
    </RouterLink>
  );
}
