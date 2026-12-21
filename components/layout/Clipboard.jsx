// P/Clipboard · M/Clipboard · 주소 복사에 실패했을 때 주소를 직접 고르게 보여 주는 노랑 띠
import styles from "./Clipboard.module.css";

// address: 복사하려던 주소 "/popups/star-seoul/insights?date=2026-12-15"
export default function Clipboard({ address }) {
  return (
    // 실패를 알리는 띠라서, 나타나면 화면 읽기 프로그램이 바로 읽게 alert
    <div className={styles.clipboard} role="alert">
      <p className={styles.title}>
        주소 복사 실패<span className={styles.sep}>·</span>직접 선택하세요
      </p>
      <p className={styles.address}>{address}</p>
    </div>
  );
}
