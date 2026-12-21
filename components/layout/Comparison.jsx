// P/Comparison · M/Comparison · 방문 인사이트 대기시간 비교. 왼쪽 평일 · 주말 막대, 오른쪽 시간대별 표
import styles from "./Comparison.module.css";

// 막대 끝 = 30분
const MAX_MINUTES = 30;

// 분을 막대 너비 글자로: 30분이면 "100%", 15분이면 "50%"
function barWidth(minutes) {
  return `${(minutes / MAX_MINUTES) * 100}%`;
}

// 표 한 칸 글자. 위에서부터 걸러서 0건 → 기록 없음, 3건 미만 → 표본 부족, 나머지 → 중앙값
function cellText({ median, count }) {
  if (count === 0) return "기록 없음";
  if (count < 3) return `표본 부족 · ${count}건`;
  return `${median}분 · ${count}건`;
}

// period: "12월 12일–15일", weekday · weekend: { median: 10, count: 9 } (median: 중앙값 분, count: 기록 건수)
// slots: [{ name: "오전", weekday: { median, count }, weekend: { median, count } }, ...]
export default function Comparison({ period, weekday, weekend, slots }) {
  return (
    <section className={styles.comparison}>
      <div>
        <h2 className={styles.title}>대기시간 중앙값</h2>
        <p className={styles.sub}>
          {period}<span className={styles.sep}>·</span>승인된 방문 기록
        </p>

        <div className={styles.group}>
          <p className={styles.head}>
            <span>평일</span>
            <span className={`${styles.value} ${styles.weekday}`}>
              {weekday.median}분<span className={styles.sep}>·</span>{weekday.count}건
            </span>
          </p>
          <div className={styles.track} aria-hidden="true">
            <div className={`${styles.bar} ${styles.weekday_bar}`} style={{ width: barWidth(weekday.median) }} />
          </div>
        </div>

        <div className={styles.group}>
          <p className={styles.head}>
            <span>주말</span>
            <span className={`${styles.value} ${styles.weekend}`}>
              {weekend.median}분<span className={styles.sep}>·</span>{weekend.count}건
            </span>
          </p>
          <div className={styles.track} aria-hidden="true">
            <div className={`${styles.bar} ${styles.weekend_bar}`} style={{ width: barWidth(weekend.median) }} />
          </div>
        </div>

        <div className={styles.axis} aria-hidden="true">
          <span>0분</span>
          <span>15분</span>
          <span>30분</span>
        </div>

        <div className={styles.note}>
          <p className={styles.note_title}>실시간 대기시간이 아니에요.</p>
          <p className={styles.note_text}>방문 전에 지난 기록을 참고해 주세요.</p>
        </div>
      </div>

      <div>
        <h2 className={styles.title}>시간대별 대기 기록</h2>
        <table className={styles.table}>
          <colgroup>
            <col className={styles.name_col} />
            <col />
            <col />
          </colgroup>
          <thead>
            <tr>
              <th scope="col">시간대</th>
              <th scope="col">평일</th>
              <th scope="col">주말</th>
            </tr>
          </thead>
          <tbody>
            {slots.map((slot) => (
              <tr key={slot.name}>
                <th scope="row">{slot.name}</th>
                <td>{cellText(slot.weekday)}</td>
                <td>{cellText(slot.weekend)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className={styles.legend}>
          오전 ~11:59<span className={styles.sep_wide}>·</span>낮 12–16시
          <span className={styles.sep_wide}>·</span>저녁 16시부터
        </p>
        <p className={styles.legend}>3건 미만은 중앙값을 표시하지 않아요.</p>
      </div>
    </section>
  );
}
