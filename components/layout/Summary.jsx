// P/Summary · M/Summary · 지점 상세 지난 방문 대기시간 요약 + 방문 시간 비교 버튼
import Button from "../ui/Button";
import styles from "./Summary.module.css";

// weekday: 평일 평균 대기 10 (분), weekend: 주말 평균 대기 27.5 (분), period: 모은 기간 "12.12–15"
// weekdayCount: 평일 기록 9 (건), weekendCount: 주말 기록 6 (건), onCompare: 방문 시간 비교를 누를 때
export default function Summary({ weekday, weekend, period, weekdayCount, weekendCount, onCompare }) {
  return (
    <section className={styles.summary}>
      <h2 className={styles.title}>지난 방문 대기시간</h2>

      <p className={styles.wait}>
        평일 {weekday}분<span className={styles.sep}>·</span>주말 {weekend}분
      </p>

      <p className={styles.count}>
        {period}<span className={styles.sep}>·</span>평일 {weekdayCount}건, 주말 {weekendCount}건
      </p>

      <Button className={styles.compare} onClick={onCompare}>방문 시간 비교</Button>
    </section>
  );
}
