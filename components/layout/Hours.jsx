// P/Hours · M/Hours · 지점 상세 운영 일정표. 기간 · 영업시간 · 휴점일
import styles from "./Hours.module.css";

// period: "2026. 12. 12 – 12. 20", hours: "매일 11:00–19:00", closedDay: "12월 16일 수요일"
export default function Hours({ period, hours, closedDay }) {
  // 세 줄 모양이 같아서 [이름, 값] 묶음 목록으로 만든 뒤 한 번에 그린다
  const rows = [
    { label: "기간", value: period },
    { label: "영업시간", value: hours },
    { label: "휴점일", value: closedDay },
  ];

  return (
    <section className={styles.hours}>
      <h2 className={styles.title}>운영 일정</h2>

      <dl className={styles.list}>
        {rows.map((row) => (
          <div key={row.label} className={styles.row}>
            <dt className={styles.label}>{row.label}</dt>
            <dd className={styles.value}>{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
