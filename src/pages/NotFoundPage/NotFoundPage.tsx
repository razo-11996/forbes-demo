import styles from './NotFoundPage.module.scss';
import { Link } from '../../components/atoms/Link/Link';
import { TopNav } from '../../components/organisms/TopNav/TopNav';
import { Container } from '../../components/atoms/Container/Container';
import { Heading, Text } from '../../components/atoms/Typography/Typography';

export function NotFoundPage() {
  return (
    <div className={styles.page}>
      <TopNav />
      <main className={styles.main}>
        <Container>
          <Heading as="h1" className={styles.title}>
            Page not found
          </Heading>
          <Text as="p" className={styles.text}>
            Try going back to the Under 30 AI page.
          </Text>
          <Link className={styles.link} to="/30-under-30/2025/ai">
            Go to AI list
          </Link>
        </Container>
      </main>
    </div>
  );
}
