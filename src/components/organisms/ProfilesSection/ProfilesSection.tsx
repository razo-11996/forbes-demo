import styles from './ProfilesSection.module.scss';
import { Container } from '../../atoms/Container/Container';
import { ProfileCard } from '../../molecules/ProfileCard/ProfileCard';
import { SectionHeader } from '../../molecules/SectionHeader/SectionHeader';
import { Under30ProfileCard } from '../../../features/under30Category/model';

export function ProfilesSection({
  title,
  subtitle,
  profiles,
}: {
  title: string;
  subtitle?: string;
  profiles: Under30ProfileCard[];
}) {
  if (!profiles.length) return null;

  return (
    <section className={styles.section}>
      <Container>
        <SectionHeader title={title} subtitle={subtitle} />
        <div className={styles.grid}>
          {profiles.map((p) => (
            <ProfileCard key={p.key} profile={p} />
          ))}
        </div>
      </Container>
    </section>
  );
}
