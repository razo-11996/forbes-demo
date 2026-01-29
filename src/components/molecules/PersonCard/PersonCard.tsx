import { cn } from '../../../utils/cn';
import { Link } from '../../atoms/Link/Link';
import styles from './PersonCard.module.scss';
import { Under30PersonCard } from '../../../features/under30Category/model';

export function PersonCard({
  person,
  variant = 'grid',
}: {
  person: Under30PersonCard;
  variant?: 'grid' | 'featured';
}) {
  const roleOrg = [person.role, person.organization].filter(Boolean).join(', ').toUpperCase();

  const metaParts = [
    person.ageText ?? (person.position ? String(person.position) : undefined),
    roleOrg || undefined,
  ].filter(Boolean);
  const meta = metaParts.join(' | ');

  const content = (
    <div className={cn(styles.card, styles[variant])}>
      <div className={styles.media}>
        {person.imageUrl ? (
          <img className={styles.image} src={person.imageUrl} alt={person.primaryName} />
        ) : (
          <div className={styles.imageFallback} aria-hidden="true" />
        )}
      </div>
      <div className={styles.body}>
        {meta ? <div className={styles.meta}>{meta}</div> : null}
        <div className={styles.name}>{person.primaryName}</div>
        <div className={styles.cta}>VIEW PROFILE&nbsp;&gt;</div>
      </div>
    </div>
  );

  return person.href ? (
    <Link className={styles.link} href={person.href} target="_blank">
      {content}
    </Link>
  ) : (
    content
  );
}
