// v3/Choice · 필터와 입장 방식. Default / Selected / Focus / Disabled
import styles from "./Choice.module.css";

// className: 쓰는 곳에서 크기를 바꿀 때 덧붙인다 (예: Week 날짜 선택)
export default function Choice({ children, selected = false, disabled = false, onClick, className = "" }) {
  // 상태에 맞는 CSS 클래스 고르기. disabled 를 먼저 본다
  const look = disabled? styles.disabled : selected ? styles.selected : styles.default;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      // 고른 상태는 글자를 붙이지 않고 aria-pressed 로 화면 읽기 프로그램에 알린다
      aria-pressed={selected}
      className={`${styles.choice} ${look} ${className}`}
    >
      {children}
    </button>
  );
}
