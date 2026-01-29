import styles from './FeaturedHonoreesSection.module.scss';
import { Container } from '../../atoms/Container/Container';
import { PersonCard } from '../../molecules/PersonCard/PersonCard';
import { Under30PersonCard } from '../../../features/under30Category/model';
import { SectionHeader } from '../../molecules/SectionHeader/SectionHeader';

export function FeaturedHonoreesSection({
  featuredUris,
  people,
}: {
  featuredUris: string[];
  people: Under30PersonCard[];
}) {
  if (!featuredUris.length || !people.length) return null;

  const featured = featuredUris
    .map((uri) => people.find((p) => (p.href ?? '').includes(`/${uri}/`) || p.key.includes(uri)))
    .filter((p): p is Under30PersonCard => Boolean(p));

  if (!featured.length) return null;

  return (
    <section className={styles.section}>
      <Container>
        <SectionHeader title="Featured Honorees" subtitle="Highlights from this year’s list" />
        <div className={styles.grid}>
          {featured.map((p) => (
            <PersonCard key={`featured-${p.key}`} person={p} />
          ))}
        </div>
      </Container>
    </section>
  );
}
