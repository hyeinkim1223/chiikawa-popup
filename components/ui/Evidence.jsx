// v3/Evidence · 샘플 증빙 한 칸. Empty / Checking / Ready / Error
import styles from "./Evidence.module.css";

// 상태별 안내 글자. error 는 이유가 그때그때 달라서 props 로 받는다
const MESSAGE = {
    empty: "샘플 선택",
    checking: "확인 중",
    ready: "확인 완료 · 교체 · 삭제"
};

// state: "empty" | "checking" | "ready" | "error", label: 증빙 이름, error: 에러 이유
// className: 쓰는 곳에서 크기를 바꿀 때 덧붙인다 (예: 팝업 등록)
export default function Evidence({ state, label, error, className = "" }) {
  const message = error ? `${error} · 다시 선택` : MESSAGE[state];

  return (
    <div className={`${styles.evidence} ${styles[state]} ${className}`}>
      <p className={styles.label}>{label}</p>
      <p className={styles.message}>{message}</p>
    </div>
  );
}
