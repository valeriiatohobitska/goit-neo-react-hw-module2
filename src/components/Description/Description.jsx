import styles from "./Description.module.css";

const Description = () => {
  return (
    <header className={styles.wrapper}>
      <h1 className={styles.title}>Sip Happens Cafe</h1>
      <p className={styles.text}>
        Please leave your feedback about our service by selecting one of the
        options below.
      </p>
    </header>
  );
};

export default Description;
