import { Link } from '../../atoms/Link/Link';
import styles from './ProfileCard.module.scss';
import { Heading, Text } from '../../atoms/Typography/Typography';
import { Under30ProfileCard } from '../../../features/under30Category/model';

export function ProfileCard({ profile }: { profile: Under30ProfileCard }) {
  const metaLine = (profile.byline ?? '').toUpperCase();
  const content = (
    <div className={styles.tileCard}>
      <div className={styles.tileMedia}>
        {profile.imageUrl ? (
          <img className={styles.tileImage} src={profile.imageUrl} alt={profile.name} />
        ) : (
          <div className={styles.tileImageFallback} aria-hidden="true" />
        )}
      </div>
      <div className={styles.tileBody}>
        {metaLine ? <Text className={styles.tileMeta}>{metaLine}</Text> : null}
        <Heading as="h3" className={styles.tileName}>
          {profile.name}
        </Heading>
        {profile.subheader ? (
          <Text className={styles.tileSubheader}>{profile.subheader}</Text>
        ) : null}
        <Text className={styles.tileCta}>
          VIEW PROFILE <span className={styles.alumniArrow}>&gt;</span>
        </Text>
      </div>
    </div>
  );

  return profile.href ? (
    <Link className={styles.tileLink} href={profile.href} target="_blank">
      {content}
    </Link>
  ) : (
    <div className={styles.tileLink}>{content}</div>
  );
}
