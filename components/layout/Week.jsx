// P/Week · M/Week · 주간 날짜 줄. 이전 주 · 날짜 선택 · 다음 주 + 날짜 7칸
import Choice from "../ui/Choice";
import DayStop from "../ui/DayStop";
import styles from "./Week.module.css";

// days: [{ date: "2026-12-14", day: 14, weekday: "월", count: 1 }, ...] 7칸, selected: 고른 날짜 "2026-12-15"
// today: 오늘 날짜 "2026-12-15". 다른 날을 고르면 그 칸은 노랑 + "오늘 15"
export default function Week({ days, selected, onPrev, onSelect, onNext, onPickDate, today }) {
  // "2026-12-15" → 2026, 12, 15 숫자 세 개로 나눈다
  const [year, month, date] = selected.split("-").map(Number);

  return (
    <section className={styles.week} aria-label="주간 날짜">
      <button type="button" className={`${styles.move} ${styles.prev}`} onClick={onPrev}>
        이전 주
      </button>

      <Choice className={styles.picker} onClick={onPickDate}>
        <span className={styles.pc_only}>{`${year}년 ${month}월 ${date}일`}</span>
        <span className={styles.mobile_only}>{`${year}. ${month}. ${date}`}</span>
        <span className={styles.sep}>·</span>날짜 선택
      </Choice>

      <button type="button" className={`${styles.move} ${styles.next}`} onClick={onNext}>
        다음 주
      </button>

      <div className={styles.days}>
        {days.map((item) => (
          <DayStop
            key={item.date}
            // span 두 개로 나눠야 모바일에서 요일을 위로 올릴 수 있다
            day={<><span>{item.day}</span> <span>{item.date === today && item.date !== selected ? "오늘" : item.weekday}</span></>}
            count={item.count}
            selected={item.date === selected}
            today={item.date === today}
            // 누를 때 어떤 날짜인지 실어 보내려고 화살표 함수로 감싼다
            onClick={() => onSelect(item.date)}
            className={styles.stop}
          />
        ))}
      </div>
    </section>
  );
}
