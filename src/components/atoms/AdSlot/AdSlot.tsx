import styles from './AdSlot.module.scss';

export function AdSlot({
  label = 'ADVERTISEMENT',
  height = 90,
}: {
  label?: string;
  height?: number;
}) {
  return (
    <div className={styles.wrap} style={{ ['--ad-height' as never]: `${height}px` }}>
      <div className={styles.label}>{label}</div>
      <div className={styles.slot} aria-hidden="true">
        <div className={styles.mockCreative}>
          <div className={styles.mockLeft}>
            <div className={styles.mockHeadline}>3000+</div>
            <div className={styles.mockSub}>Your brand here</div>
          </div>
          <div className={styles.mockRight} />
        </div>
      </div>
    </div>
  );
}
