import styles from "./Options.module.css";

const formatLabel = value => value.charAt(0).toUpperCase() + value.slice(1);

const Options = ({
  options,
  onUpdateFeedback,
  onResetFeedback,
  totalFeedback,
}) => {
  return (
    <div className={styles.wrapper}>
      {options.map(option => (
        <button
          key={option}
          className={`${styles.button} ${styles[option]}`}
          onClick={() => onUpdateFeedback(option)}
          type="button"
        >
          {formatLabel(option)}
        </button>
      ))}
      {totalFeedback > 0 && (
        <button
          className={`${styles.button} ${styles.reset}`}
          onClick={onResetFeedback}
          type="button"
        >
          Reset
        </button>
      )}
    </div>
  );
};

export default Options;
