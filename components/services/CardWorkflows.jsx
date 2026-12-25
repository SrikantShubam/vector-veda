import styles from "../ServicesSection.module.css";
import CardShell from "./CardShell";
import { WorkflowIcon } from "./icons";
import {
  FaDatabase,
  FaFileLines,
  FaRobot
} from "react-icons/fa6";

const outcomes = [
  { title: "Built with Flutter", icon: FaDatabase },
  { title: "Two languages", icon: FaFileLines },
  { title: "Streaks and reminders", icon: FaRobot }
];

function ChevronRight() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="rgb(153,153,153)"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={styles.outcomeArrow}
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

export default function CardWorkflows({ content }) {
  const title = content?.title || "Mobile Product Development";
  const description =
    content?.description || "Flutter apps made for daily use, in more than one language when needed.";
  const dynamicOutcomes =
    Array.isArray(content?.bullets) && content.bullets.length
      ? content.bullets.map((bullet, index) => ({
          title: bullet,
          icon: outcomes[index % outcomes.length].icon
        }))
      : outcomes;
  const loopedOutcomes = [...dynamicOutcomes, ...dynamicOutcomes];

  return (
    <CardShell
      icon={WorkflowIcon}
      title={title}
      description={description}
      className={styles.cardWorkflows}
      markers={["active", "active", "active", "muted"]}
    >
      <div className={`${styles.featureUI} ${styles.outcomeList}`}>
        <div className={styles.outcomeTicker} aria-label="What we build into apps">
          <div className={styles.outcomeTrack}>
            {loopedOutcomes.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={`${item.title}-${index}`} className={styles.outcomeItem}>
                  <div className={styles.outcomeItemInner}>
                    <div className={styles.outcomeRow}>
                      <div className={styles.outcomeLogoBox} aria-hidden="true">
                        <Icon className={styles.outcomeLogoIcon} />
                      </div>
                      <div className={styles.outcomeHeading}>
                        <h4>{item.title}</h4>
                      </div>
                    </div>
                    <ChevronRight />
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
