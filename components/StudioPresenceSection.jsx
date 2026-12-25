import Button from "./Button";
import cardStyles from "./MetrixSection.module.css";
import textStyles from "./ProcessSection.module.css";
import styles from "./ServicesSection.module.css";

export default function StudioPresenceSection({ section }) {
  if (!section) return null;
  const points = Array.isArray(section.points) ? section.points : [];

  return (
    <section className={styles.section} id="studio-presence" aria-label="Studio Presence">
      <div className={styles.inner}>
        <header className={styles.headingRow}>
          <div className={styles.headingLeft}>
            <div className={styles.headingLabel}>
              <span className={styles.headingSlash}>//</span>
              <span className={styles.headingText}>{section.label}</span>
            </div>
            <h2 className={styles.headingTitle}>{section.title}</h2>
          </div>
          <p className={styles.headingDescription}>{section.description}</p>
        </header>

        <div className={`${cardStyles.cards} ${styles.threeUp}`}>
          {points.map((point, index) => (
            <article key={point} className={cardStyles.card}>
              <div className={cardStyles.cardContent}>
                <p className={cardStyles.cardNumber}>{`//0${index + 1}`}</p>
                <div className={cardStyles.cardSpacer} />
                <p className={textStyles.description}>{point}</p>
              </div>
            </article>
          ))}
        </div>

        <div>
          <Button href={section.ctaHref}>{section.ctaLabel}</Button>
        </div>
      </div>
    </section>
  );
}
