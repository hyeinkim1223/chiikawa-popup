// v3/Notice · 결과와 복구. Loading / Empty / Error / Success
import styles from "./Notice.module.css";

// state: "loading" | "empty" | "error" | "success". 글자는 화면마다 달라서 title·message 로 받는다
// className: 쓰는 곳에서 크기를 바꿀 때 덧붙인다 (예: 메인 휴점 안내)
export default function Notice({ state, title, message, className = "" }) {
  return (
    <div className={`${styles.notice} ${styles[state]} ${className}`}>
      <p className={styles.title}>{title}</p>
      <p className={styles.message}>{message}</p>
    </div>
  );
}
