import styles from "./Feedback.module.css";

const Feedback = ({ feedback, totalFeedback, positiveFeedback }) => {
  const stats = [
    { label: "Good", value: feedback.good, tone: "good" },
    { label: "Neutral", value: feedback.neutral, tone: "neutral" },
    { label: "Bad", value: feedback.bad, tone: "bad" },
    { label: "Total", value: totalFeedback, tone: "total" },
    { label: "Positive", value: `${positiveFeedback}%`, tone: "positive" },
  ];

  return (
    <section className={styles.wrapper}>
      {stats.map(stat => (
        <article
          key={stat.label}
          className={`${styles.card} ${styles[stat.tone]}`}
        >
          <p className={styles.label}>{stat.label}</p>
          <p className={styles.value}>{stat.value}</p>
        </article>
      ))}
    </section>
  );
};

export default Feedback;
