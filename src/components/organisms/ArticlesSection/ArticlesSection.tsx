import styles from './ArticlesSection.module.scss';
import { Container } from '../../atoms/Container/Container';
import { ArticleCard } from '../../molecules/ArticleCard/ArticleCard';
import { SectionFrame } from '../../molecules/SectionFrame/SectionFrame';
import { Under30ArticleCard } from '../../../features/under30Category/model';

export function ArticlesSection({
  title,
  articles,
}: {
  title: string;
  articles: Under30ArticleCard[];
}) {
  if (!articles.length) return null;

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
          href: 'https://www.forbes.com/30-under-30/2025/ai/',
          className: styles.viewAll,
        }}
      >
        <div className={styles.grid}>
          {articles.map((a) => (
            <ArticleCard key={a.key} article={a} />
          ))}
        </div>
      </SectionFrame>
    </Container>
  );
}
