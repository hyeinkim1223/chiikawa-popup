// Skeleton · 불러오는 동안 목록 자리를 채우는 회색 줄
import styles from "./Skeleton.module.css";

export default function Skeleton() {
  return (
    <div className={styles.skeleton} role="status">
      <span className={styles.sr_only}>불러오는 중</span>
      <span className={`${styles.bar} ${styles.short}`} aria-hidden="true" />
      <span className={`${styles.bar} ${styles.long}`} aria-hidden="true" />
      <span className={`${styles.bar} ${styles.middle}`} aria-hidden="true" />
    </div>
  );
}
