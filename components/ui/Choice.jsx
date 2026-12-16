// v3/Choice · 필터와 입장 방식. Default / Selected / Focus / Disabled
import styles from "./Choice.module.css";

export default function Choice({ children, selected = false, disabled = false, onClick }) {
  // 상태에 맞는 CSS 클래스 고르기. disabled 를 먼저 본다
  const look = disabled? styles.disabled : selected ? styles.selected : styles.default;

  // 선택되면 앞에 "선택 · " 을 붙여 색 말고 글자로도 알 수 있게
  const label = selected? "선택 · " + children : children;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={selected}
      className={`${styles.choice} ${look}`}
    >
      {label}
    </button>
  );
}
