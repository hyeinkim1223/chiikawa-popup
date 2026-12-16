// v3/WaitValue · 대기시간 중앙값. Measured / Zero / Sparse / None
import styles from "./WaitValue.module.css";

// 기록이 이보다 적으면 '표본 부족' (피그마: 2건은 부족, 3건은 표시)
const MIN_COUNT = 3;
// 막대 전체 길이가 뜻하는 시간(분)
const AXIS_MINUTES = 30;

// minutes: 대기 시간 중앙값(분), count: 기록 수. 상태는 이 둘로 계산한다
export default function WaitValue({ label, minutes, count }) {
  const isNone = count === 0;

  // 0건도 여기서 true 라서, 아래에서 isNone 을 먼저 본다
  const isSparse = count < MIN_COUNT;

  const look = isNone ? styles.none : isSparse ? styles.sparse : styles.default;

  const value = isNone ? "기록 없음" : isSparse ? `표본 부족 · ${count}건` : `${minutes}분 · ${count}건`;

  return (
    <div className={`${styles.wait_value} ${look}`}>
      <p className={styles.label}>{label}</p>
      <p className={styles.value}>{value}</p>
      {/* 막대는 0분보다 크고 표본이 충분할 때만 (isSparse 가 기록 없음도 막는다) */}
      {minutes > 0 && !isSparse && (
        <div className={styles.track} aria-hidden="true">
          {/* 30분이면 100%, 15분이면 50% */}
          <span className={styles.bar} style={{ width: `${minutes / AXIS_MINUTES * 100}%` }} />
        </div>
      )}
    </div>
  );
}
