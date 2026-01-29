import { useCallback } from 'react';
import { credits } from '../../mocks/credits';
import styles from './Under30CategoryPage.module.scss';
import { useRemoteData } from '../../hooks/useRemoteData';
import { Hero } from '../../components/organisms/Hero/Hero';
import { AdSlot } from '../../components/atoms/AdSlot/AdSlot';
import { TopNav } from '../../components/organisms/TopNav/TopNav';
import { Skeleton } from '../../components/atoms/Skeleton/Skeleton';
import { Container } from '../../components/atoms/Container/Container';
import { Heading, Text } from '../../components/atoms/Typography/Typography';
import { loadUnder30CategoryPage } from '../../features/under30Category/api';
import { PageFooter } from '../../components/organisms/PageFooter/PageFooter';
import { VideosSection } from '../../components/organisms/VideosSection/VideosSection';
import { CreditsSection } from '../../components/organisms/CreditsSection/CreditsSection';
import { HonoreesSection } from '../../components/organisms/HonoreesSection/HonoreesSection';
import { ProfilesSection } from '../../components/organisms/ProfilesSection/ProfilesSection';
import { ArticlesSection } from '../../components/organisms/ArticlesSection/ArticlesSection';
import { MethodologySection } from '../../components/organisms/MethodologySection/MethodologySection';

export function Under30CategoryPage() {
  const loader = useCallback((signal: AbortSignal) => loadUnder30CategoryPage(signal), []);
  const remote = useRemoteData(loader);

  if (remote.status === 'loading' || remote.status === 'idle') {
    return (
      <div className={styles.page}>
        <TopNav />
        <main className={styles.main}>
          <section className={styles.skeletonHero} aria-label="Loading">
            <Container>
              <div className={styles.skeletonHeroGrid} role="status" aria-live="polite">
                <span className="visuallyHidden">Loading Forbes data…</span>
                <div className={styles.skeletonCopy}>
                  <Skeleton className={styles.skeletonTitle} />
                  <Skeleton className={styles.skeletonSubtitleLine} />
                  <Skeleton
                    className={styles.skeletonSubtitleLine}
                    style={{ width: 'min(440px, 88%)' }}
                  />
                  <Skeleton className={styles.skeletonMetaLine} />
                  <Skeleton
                    className={styles.skeletonMetaLine}
                    style={{ width: 'min(310px, 75%)' }}
                  />
                  <div className={styles.skeletonIcons} aria-hidden="true">
                    <Skeleton className={styles.skeletonIcon} />
                    <Skeleton className={styles.skeletonIcon} />
                    <Skeleton className={styles.skeletonIcon} />
                    <Skeleton className={styles.skeletonIcon} />
                  </div>
                </div>
                <Skeleton className={styles.skeletonFigure} />
              </div>
            </Container>
          </section>

          <section className={styles.skeletonSection} aria-label="Loading content">
            <Container>
              <Skeleton className={styles.skeletonSectionTitle} />
              <div className={styles.skeletonCards} aria-hidden="true">
                {Array.from({ length: 8 }).map((_, i) => (
                  <Skeleton key={i} className={styles.skeletonCard} />
                ))}
              </div>
            </Container>
          </section>
        </main>
        <PageFooter />
      </div>
    );
  }

  if (remote.status === 'error') {
    return (
      <div className={styles.page}>
        <TopNav />
        <main className={styles.main}>
          <Container>
            <div className={styles.error}>
              <Heading as="h1" className={styles.errorTitle}>
                Couldn’t load the page
              </Heading>
              <Text as="p" className={styles.errorText}>
                {remote.error.message}
              </Text>
              <Text as="p" className={styles.errorHint}>
                If you’re behind a VPN / CORS-restricted network, this can fail locally. Try again,
                or run the app with a proxy.
              </Text>
            </div>
          </Container>
        </main>
        <PageFooter />
      </div>
    );
  }

  const { data } = remote;
  return (
    <div className={styles.page}>
      <TopNav />
      <main className={styles.main}>
        <Hero hero={data.hero} credits={data.credits} />
        <section className={styles.adSection} aria-label="Advertisement">
          <Container>
            <AdSlot />
          </Container>
        </section>
        <HonoreesSection
          people={data.people}
          featuredUris={data.featuredHonoreeUris}
          title={data.hero.title}
        />
        <section className={styles.adSection} aria-label="Advertisement">
          <Container>
            <AdSlot />
          </Container>
        </section>
        <ProfilesSection title="ALL-STAR ALUMNI" profiles={data.allstars} />
        <section className={styles.adSection} aria-label="Advertisement">
          <Container>
            <AdSlot />
          </Container>
        </section>
        <ProfilesSection title="JUDGES" profiles={data.judges} />
        <section className={styles.adSection} aria-label="Advertisement">
          <Container>
            <AdSlot />
          </Container>
        </section>
        <ArticlesSection title="UNDER 30 FEATURED ARTICLES" articles={data.featuredArticles} />
        <VideosSection title="UNDER 30 VIDEO COLLECTION" videos={data.videoCollection} />
        <MethodologySection />
        <CreditsSection credits={credits} />
      </main>
      <PageFooter />
    </div>
  );
}
