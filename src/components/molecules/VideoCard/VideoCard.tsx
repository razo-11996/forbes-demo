import { Link } from '../../atoms/Link/Link';
import styles from './VideoCard.module.scss';
import { Under30VideoCard } from '../../../features/under30Category/model';

export function VideoCard({ video }: { video: Under30VideoCard }) {
  return (
    <Link className={styles.link} href={video.href} target="_blank">
      <div className={styles.card}>
        <div className={styles.media}>
          {video.imageUrl ? (
            <img className={styles.image} src={video.imageUrl} alt="" />
          ) : (
            <div className={styles.imageFallback} aria-hidden="true" />
          )}
          <div className={styles.watch} aria-hidden="true">
            <span className={styles.watchText}>WATCH</span>
            <span className={styles.play}>
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path
                  fill="currentColor"
                  d="M10 8.5v7l6-3.5-6-3.5zm2 13.5C6.5 22 2 17.5 2 12S6.5 2 12 2s10 4.5 10 10-4.5 10-10 10zm0-2c4.4 0 8-3.6 8-8s-3.6-8-8-8-8 3.6-8 8 3.6 8 8 8z"
                />
              </svg>
            </span>
          </div>
        </div>
        <div className={styles.headline}>{video.headline}</div>
      </div>
    </Link>
  );
}
