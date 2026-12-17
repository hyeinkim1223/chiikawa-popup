// v3/Choice · 필터와 입장 방식. Default / Selected / Focus / Disabled
import styles from "./Choice.module.css";

// className: 쓰는 곳에서 크기를 바꿀 때 덧붙인다 (예: Week 날짜 선택)
export default function Choice({ children, selected = false, disabled = false, onClick, className = "" }) {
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
      className={`${styles.choice} ${look} ${className}`}
    >
      {label}
    </button>
  );
}
