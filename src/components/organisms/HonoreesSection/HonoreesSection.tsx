import { useMemo } from 'react';
import { AdSlot } from '../../atoms/AdSlot/AdSlot';
import styles from './HonoreesSection.module.scss';
import { Container } from '../../atoms/Container/Container';
import { PersonCard } from '../../molecules/PersonCard/PersonCard';
import { Under30PersonCard } from '../../../features/under30Category/model';

export function HonoreesSection({
  people,
  featuredUris,
  title = 'AI',
}: {
  people: Under30PersonCard[];
  featuredUris: string[];
  title?: string;
}) {
  void title;

  const featuredPeople = useMemo(() => {
    if (!featuredUris.length) return [];

    return featuredUris
      .map((uri) => people.find((p) => (p.href ?? '').includes(`/${uri}/`) || p.key.includes(uri)))
      .filter((p): p is Under30PersonCard => Boolean(p));
  }, [featuredUris, people]);

  const featuredPairs = useMemo(() => {
    const pairs: Array<[Under30PersonCard, Under30PersonCard]> = [];

    for (let i = 0; i < featuredPeople.length; i += 2) {
      const a = featuredPeople[i];
      const b = featuredPeople[i + 1];
      if (a && b) pairs.push([a, b]);
    }

    return pairs;
  }, [featuredPeople]);

  const featuredKeys = useMemo(() => new Set(featuredPeople.map((p) => p.key)), [featuredPeople]);

  const regularPeople = useMemo(
    () =>
      people.filter((p) => {
        if (featuredKeys.has(p.key)) return false;

        const href = p.href ?? '';
        return !featuredPeople.some((f) => f.href && href && f.href === href);
      }),
    [people, featuredKeys, featuredPeople],
  );

  const blocks = useMemo(() => {
    const out: Array<{
      key: string;
      featured?: [Under30PersonCard, Under30PersonCard];
      regular: Under30PersonCard[];
    }> = [];

    let regularIdx = 0;
    const maxBlocks = Math.max(featuredPairs.length, Math.ceil(regularPeople.length / 8));

    for (let i = 0; i < maxBlocks; i++) {
      const featured = featuredPairs[i];
      const take = featured ? 8 : 10;
      const regular = regularPeople.slice(regularIdx, regularIdx + take);

      if (!featured && regular.length === 0) break;

      regularIdx += take;
      out.push({ key: `block-${i}`, featured, regular });
    }

    return out;
  }, [featuredPairs, regularPeople]);

  return (
    <section className={styles.section}>
      <Container>
        {blocks.map((b, idx) => (
          <div key={b.key} className={styles.block}>
            {b.featured ? (
              <div className={styles.featuredRow}>
                {b.featured.map((p) => (
                  <PersonCard key={`featured-${b.key}-${p.key}`} person={p} variant="featured" />
                ))}
              </div>
            ) : null}

            <div className={styles.grid}>
              {b.regular.map((p) => (
                <PersonCard key={`${b.key}-${p.key}`} person={p} variant="grid" />
              ))}
            </div>

            {idx < blocks.length - 1 ? (
              <div className={styles.blockAd} aria-label="Advertisement">
                <AdSlot />
              </div>
            ) : null}
          </div>
        ))}
      </Container>
    </section>
  );
}
