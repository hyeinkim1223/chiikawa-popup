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
// type: 폼을 보낼 때는 "submit"
// className: 쓰는 곳에서 크기를 바꿀 때 덧붙인다 (예: ActionBar 저장)
export default function SaveButton({ state = "off", type = "button", onClick, className = "" }) {
  // 저장 중이면 못 누르게 막는다
  const isPending = state === "pending";

  // 지금 state 에 맞는 글자를 꺼낸다 (LABEL["on"] → "저장 해제")
  const label = LABEL[state];

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isPending}
      aria-busy={isPending}
      aria-pressed={state === "on"}
      className={`${styles.save_button} ${styles[state]} ${className}`}
    >
      {label}
    </button>
  );
}
