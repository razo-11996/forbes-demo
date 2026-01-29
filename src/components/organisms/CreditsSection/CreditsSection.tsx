import styles from './CreditsSection.module.scss';
import { CreditLine } from '../../../mocks/credits';
import { Divider } from '../../atoms/Divider/Divider';
import { Container } from '../../atoms/Container/Container';
import { Heading, Text } from '../../atoms/Typography/Typography';

export function CreditsSection({ credits }: { credits: CreditLine[] }) {
  return (
    <section className={styles.section}>
      <Container>
        <Divider className={styles.sectionRule} />
        <div className={styles.layout}>
          <Heading as="h2" className={styles.title}>
            CREDITS
          </Heading>
          <div className={styles.content}>
            {credits.map((c) => {
              const label = c.label.trim();
              return (
                <div key={`${c.label}-${c.value}`} className={styles.item}>
                  <Text className={styles.itemLabel}>{label}</Text>{' '}
                  <Text className={styles.itemValue}>{c.value}</Text>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
