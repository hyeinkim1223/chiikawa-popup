// v3/Button · 주요 행동. Default / Hover / Pressed / Focus / Disabled / Pending
import styles from "./Button.module.css";

// type: 폼을 보내는 버튼이면 "submit"
// className: 쓰는 곳에서 크기를 바꿀 때 덧붙인다 (예: Filters 조건 적용)
export default function Button({ children, type = "button", pending = false, disabled = false, onClick, className=""}) {
  // 확인 중(pending)이거나 비활성(disabled)이면 못 누르게 막는다
  const isBlocked = pending || disabled;

  // 상태에 맞는 CSS 클래스 고르기. pending 을 먼저 봐서 둘 다 true 여도 '확인 중' 모양
  const look = pending? styles.pending : disabled ? styles.disabled : styles.default;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isBlocked}
      aria-busy={pending}
      className={`${styles.button} ${look} ${className}`}
    >
      {/* 확인 중이면 글자를 바꾸고, 아니면 받은 글자(children) 그대로 */}
      {pending? "확인 중": children}
    </button>
  );
}
