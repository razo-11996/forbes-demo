import { Link } from '../../atoms/Link/Link';
import styles from './MethodologySection.module.scss';
import { Container } from '../../atoms/Container/Container';
import { Heading, Text } from '../../atoms/Typography/Typography';

export function MethodologySection() {
  return (
    <section className={styles.section}>
      <Container>
        <Heading as="h2" className={styles.title}>
          METHODOLOGY
        </Heading>
        <div className={styles.content}>
          <Text as="p" className={styles.text}>
            To source candidates for the list, <Text as="em">Forbes</Text> writers and editors comb
            through thousands of online submissions, as well as tap industry sources and list alumni
            for recommendations. Candidates are evaluated by <Text as="em">Forbes</Text> staff and a
            panel of independent, expert judges on a variety of factors, including (but not limited
            to) funding, revenue, social impact, scale, innovativeness and potential. All final
            listers must be 29 or younger as of December 31, 2024. For a complete explanation of our
            methodology,{' '}
            <Link
              className={styles.link}
              href="https://www.forbes.com/30-under-30/methodology/"
              target="_blank"
            >
              click here.
            </Link>
          </Text>
        </div>
      </Container>
    </section>
  );
}
