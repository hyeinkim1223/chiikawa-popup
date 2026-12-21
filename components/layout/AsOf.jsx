// P/AsOf · M/AsOf · 방문 인사이트 집계 시각 안내 띠. PC · 모바일 안내 문구가 달라서 둘 다 두고 하나씩 숨긴다
import styles from "./AsOf.module.css";

// time: 집계한 시각 "2026. 12. 15. 14:00 KST"
export default function AsOf({ time }) {
  return (
    <div className={styles.as_of}>
      <p className={styles.time}>
        <span className={styles.label}>집계</span>{time}
      </p>
      <p className={styles.pc_only}>최근 28일 중 행사 기간에 해당하는 승인 기록만 반영합니다.</p>
      <p className={styles.mobile_only}>지난 방문 기록이며 실시간 수치가 아니에요.</p>
    </div>
  );
}
