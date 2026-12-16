// v3/Button · 주요 행동. Default / Hover / Pressed / Focus / Disabled / Pending
import styles from "./Button.module.css";

export default function Button({ children, pending = false, disabled = false, onClick }) {
  // 빈칸 1: pending 이거나 disabled 면 true 가 되게
  const isBlocked = pending || disabled;

  // 빈칸 2: pending 이면 styles.pending, disabled 면 styles.disabled, 둘 다 아니면 styles.default
  const look = pending? styles.pending : disabled ? styles.disabled : styles.default;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isBlocked}
      aria-busy={pending}
      className={`${styles.button} ${look}`}
    >
      {/* 빈칸 3: pending 이면 "확인 중", 아니면 children */}
      {pending?"확인 중": children}
    </button>
  );
}
