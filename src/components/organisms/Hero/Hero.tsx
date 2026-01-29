import styles from './Hero.module.scss';
import { Link } from '../../atoms/Link/Link';
import { Container } from '../../atoms/Container/Container';
import { Heading, Text } from '../../atoms/Typography/Typography';
import { Under30Hero } from '../../../features/under30Category/model';

type CreditLine = { label: string; credits: string };

function pickHeroCredits(all: CreditLine[]) {
  const byLabel = new Map(all.map((c) => [c.label.toLowerCase(), c]));
  const wanted = ['editors', 'photography', 'judges'];
  return wanted.map((k) => byLabel.get(k)).filter((v): v is CreditLine => Boolean(v));
}

export function Hero({ hero, credits = [] }: { hero: Under30Hero; credits?: CreditLine[] }) {
  const heroCredits = pickHeroCredits(credits);

  return (
    <section className={styles.hero}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.copy}>
            <Text className={styles.kicker}>Forbes 30 Under 30 2025</Text>
            <Heading as="h1" className={styles.title}>
              {hero.title}
            </Heading>
            <Text as="p" className={styles.subtitle}>
              {hero.subtitle}
            </Text>

            {heroCredits.length ? (
              <div className={styles.meta} aria-label="Hero credits">
                {heroCredits.map((c) => (
                  <div key={c.label} className={styles.metaRow}>
                    <Text className={styles.metaLabel}>{c.label}:</Text>{' '}
                    <Text className={styles.metaValue}>{c.credits}</Text>
                  </div>
                ))}

                <div className={styles.social} aria-label="Share">
                  <Link className={styles.socialLink} href="#" aria-label="Share on Facebook">
                    <svg
                      className="fs-icon fs-icon--Facebook"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      style={{ transform: 'scale(0.9)' }}
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M22 12c0-5.5-4.5-10-10-10S2 6.5 2 12c0 5 3.7 9.1 8.4 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7C18.3 21.1 22 17 22 12z"
                      />
                    </svg>
                  </Link>
                  <Link className={styles.socialLink} href="#" aria-label="Share on X">
                    <svg
                      className="fs-icon fs-icon--xCorp"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M16.6 5h2.454l-5.36 6.126L20 19.462h-4.937l-3.867-5.055-4.425 5.055H4.316l5.733-6.552L4 5h5.063l3.495 4.621L16.601 5zm-.86 12.994h1.36L8.323 6.391H6.865l8.875 11.603z" />
                    </svg>
                  </Link>
                  <Link className={styles.socialLink} href="#" aria-label="Share on LinkedIn">
                    <svg
                      className="fs-icon fs-icon--linkedin"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M7.6 20H4.4V9.4h3.4V20h-.2zM6 8c-1 0-2-.8-2-2s.8-2 2-2c1 0 2 .8 2 2S7 8 6 8zm14 12h-3.2v-5.6c0-1.6-.602-2.4-1.801-2.4-1.4 0-2 .8-2 2.4V20h-3.2V9.4h3.2v1.4s1-1.8 3.2-1.8 3.8 1.4 3.8 4.2V20z" />
                    </svg>
                  </Link>
                  <Link className={styles.socialLink} href="#" aria-label="Share via email">
                    <svg
                      className="fs-icon fs-icon--email"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      clipRule="evenodd"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M17.021 15.139H2.98V6.574L10 10.856l7.021-4.282v8.565zm0-10.277L10 9.144 2.979 4.862H17.02zm1.756 0c0-.943-.79-1.713-1.756-1.713H2.98c-.966 0-1.756.77-1.756 1.713v10.277c0 .942.79 1.712 1.756 1.712h14.04c.966 0 1.756-.77 1.756-1.712V4.862z" />
                    </svg>
                  </Link>
                </div>
              </div>
            ) : null}
          </div>
          <figure className={styles.figure}>
            {hero.imageUrl ? (
              <img className={styles.image} src={hero.imageUrl} alt="" />
            ) : (
              <div className={styles.imageFallback} aria-hidden="true" />
            )}
            {hero.imageCaption ? (
              <figcaption className={styles.caption}>
                <Text>{hero.imageCaption}</Text>
              </figcaption>
            ) : null}
          </figure>
        </div>
      </Container>
    </section>
  );
}
