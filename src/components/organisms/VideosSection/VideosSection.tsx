import styles from './VideosSection.module.scss';
import { Container } from '../../atoms/Container/Container';
import { VideoCard } from '../../molecules/VideoCard/VideoCard';
import { SectionFrame } from '../../molecules/SectionFrame/SectionFrame';
import { Under30VideoCard } from '../../../features/under30Category/model';

export function VideosSection({ title, videos }: { title: string; videos: Under30VideoCard[] }) {
  if (!videos.length) return null;

  return (
    <Container>
      <SectionFrame
        className={styles.section}
        dividerClassName={styles.sectionRule}
        headerClassName={styles.headRow}
        titleClassName={styles.title}
        title={title}
        action={{
          label: 'View All',
          href: 'https://www.forbes.com/video/',
          className: styles.viewAll,
        }}
      >
        <div className={styles.grid}>
          {videos.map((v) => (
            <VideoCard key={v.key} video={v} />
          ))}
        </div>
      </SectionFrame>
    </Container>
  );
}
