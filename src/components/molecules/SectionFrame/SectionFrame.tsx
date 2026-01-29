import { ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import { Link } from '../../atoms/Link/Link';
import { Divider } from '../../atoms/Divider/Divider';
import { Heading } from '../../atoms/Typography/Typography';

export type SectionFrameAction = {
  label: string;
  href: string;
  target?: '_blank' | '_self' | '_parent' | '_top';
  className?: string;
};

export function SectionFrame({
  className,
  dividerClassName,
  headerClassName,
  titleClassName,
  title,
  action,
  children,
}: {
  className?: string;
  dividerClassName?: string;
  headerClassName?: string;
  titleClassName?: string;
  title: string;
  action?: SectionFrameAction;
  children: ReactNode;
}) {
  return (
    <section className={cn(className)}>
      <Divider className={dividerClassName} />
      <div className={cn(headerClassName)}>
        <Heading as="h2" className={cn(titleClassName)}>
          {title}
        </Heading>
        {action ? (
          <Link
            className={cn(action.className)}
            href={action.href}
            target={action.target ?? '_blank'}
          >
            {action.label}
          </Link>
        ) : null}
      </div>
      {children}
    </section>
  );
}
