import { ReactNode } from 'react';
import styles from './SectionHeader.module.scss';
import { Heading, Text } from '../../atoms/Typography/Typography';

export function SectionHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className={styles.header}>
      <div className={styles.text}>
        <Heading as="h2" className={styles.title}>
          {title}
        </Heading>
        {subtitle ? (
          <Text as="p" className={styles.subtitle}>
            {subtitle}
          </Text>
        ) : null}
      </div>
      {action ? <div className={styles.action}>{action}</div> : null}
    </div>
  );
}
