import { FaEnvelope, FaFileLines, FaPenNib } from "react-icons/fa6";
import styles from "../ServicesSection.module.css";
import CardShell from "./CardShell";
import { StrategyIcon } from "./icons";

const points = ["Clear pages","Plain words","An easy way to contact you"];
const icons = [FaFileLines, FaPenNib, FaEnvelope];

export default function CardStrategy({ content }) {
  const title = content?.title || "Websites";
  const description =
    content?.description || "Websites with clear pages and plain words, so people can understand you and get in touch.";
  const items = Array.isArray(content?.bullets) && content.bullets.length ? content.bullets : points;

  return (
    <CardShell
      icon={StrategyIcon}
      title={title}
      description={description}
      className={styles.cardStrategy}
      markers={["active", "active", "active", "active"]}
    >
      <div className={`${styles.featureUI} ${styles.outcomeList}`}>
        <div className={styles.outcomeTicker}>
          <div className={styles.outcomeTrack}>
            {[...items, ...items].map((item, index) => {
              const Icon = icons[index % icons.length];
              return (
                <div key={`${item}-${index}`} className={styles.outcomeItem} aria-hidden={index >= items.length}>
                  <div className={styles.outcomeItemInner}>
                    <div className={styles.outcomeRow}>
                      <div className={styles.outcomeLogoBox} aria-hidden="true">
                        <Icon className={styles.outcomeLogoIcon} />
                      </div>
                      <div className={styles.outcomeHeading}>
                        <h4>{item}</h4>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </CardShell>
  );
}
