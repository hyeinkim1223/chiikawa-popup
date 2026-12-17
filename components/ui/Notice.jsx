// v3/Notice · 결과와 복구. Loading / Empty / Error / Success
import styles from "./Notice.module.css";

// state: "loading" | "empty" | "error" | "success". 글자는 화면마다 달라서 title·message 로 받는다
export default function Notice({ state, title, message }) {
  return (
    <div className={`${styles.notice} ${styles[state]}`}>
      <p className={styles.title}>{title}</p>
      <p className={styles.message}>{message}</p>
    </div>
  );
}
