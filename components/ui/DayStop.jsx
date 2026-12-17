// v3/DayStop · 주간 날짜와 운영 지점 수. Available / Selected / Empty / Today / Focus
import styles from "./DayStop.module.css";

// day: "14 월" 같은 날짜 글자, count: 그날 운영하는 지점 수
// className: 쓰는 곳에서 크기를 바꿀 때 덧붙인다 (예: Week)
export default function DayStop({ day, count = 0, selected = false, today = false, onClick, className = "" }) {
  // 상태에 맞는 CSS 클래스 고르기. 오늘을 선택하면 둘 다 true 라서 selected 를 먼저 본다
  const look = selected ? styles.selected : today ? styles.today : styles.default;

  // 오늘이면 날짜 대신 "오늘"
  const label = today ? "오늘" : day;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      aria-current={today ? "date" : undefined}
      className={`${styles.day_stop} ${look} ${className}`}
    >
      <span className={styles.day}>{label}</span>
      <span className={styles.dot} aria-hidden="true" />
      {/* 지점 수 뒤에 "곳" (count 가 0이면 Empty 상태) */}
      <span className={styles.count}>{`${count}곳`}</span>
    </button>
  );
}
