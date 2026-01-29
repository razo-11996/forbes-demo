import { Link } from '../../atoms/Link/Link';
import styles from './ArticleCard.module.scss';
import { Under30ArticleCard } from '../../../features/under30Category/model';

export function ArticleCard({ article }: { article: Under30ArticleCard }) {
  return (
    <Link className={styles.link} href={article.href} target="_blank">
      <div className={styles.card}>
        <div className={styles.media}>
          {article.imageUrl ? (
            <img className={styles.image} src={article.imageUrl} alt="" />
          ) : (
            <div className={styles.imageFallback} aria-hidden="true" />
          )}
        </div>
        <div className={styles.headline}>{article.headline}</div>
        {article.author ? <div className={styles.author}>{article.author}</div> : null}
      </div>
    </Link>
  );
}
