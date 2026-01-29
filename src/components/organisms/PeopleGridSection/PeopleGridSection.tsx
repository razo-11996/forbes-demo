import styles from './PeopleGridSection.module.scss';
import { Container } from '../../atoms/Container/Container';
import { PersonCard } from '../../molecules/PersonCard/PersonCard';
import { Under30PersonCard } from '../../../features/under30Category/model';
import { SectionHeader } from '../../molecules/SectionHeader/SectionHeader';

export function PeopleGridSection({ people }: { people: Under30PersonCard[] }) {
  return (
    <section className={styles.section}>
      <Container>
        <SectionHeader title="The List" subtitle="30 Under 30 — AI (2025)" />
        <div className={styles.grid}>
          {people.map((p) => (
            <PersonCard key={p.key} person={p} />
          ))}
        </div>
      </Container>
    </section>
  );
}
