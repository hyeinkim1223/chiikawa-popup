// v3/SaveButton · 지점 저장과 취소. Off / On / Pending / Failed
import styles from "./SaveButton.module.css";

// 상태별 버튼 글자
const LABEL = {
  off: "저장",
  on: "저장 해제",
  pending: "저장 중",
  failed: "저장 다시 시도",
};

// state: "off" | "on" | "pending" | "failed"
export default function SaveButton({ state = "off", onClick }) {
  // 빈칸 1: state 가 "pending" 이면 true, 아니면 false
  const isPending = state === "pending";

  // 빈칸 2: LABEL 에서 지금 state 에 맞는 글자 꺼내기 (아래 className 의 styles[state] 참고)
  const label = LABEL[state];

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isPending}
      aria-busy={isPending}
      aria-pressed={state === "on"}
      className={`${styles.save_button} ${styles[state]}`}
    >
      {label}
    </button>
  );
}
