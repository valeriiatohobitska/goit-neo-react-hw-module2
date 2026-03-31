import styles from "./Notification.module.css";

const Notification = () => {
  return (
    <div className={styles.card}>
      <p className={styles.text}>No feedback yet</p>
    </div>
  );
};

export default Notification;
