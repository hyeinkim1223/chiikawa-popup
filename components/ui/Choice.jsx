// v3/Choice · 필터와 입장 방식. Default / Selected / Focus / Disabled
import styles from "./Choice.module.css";

export default function Choice({ children, selected = false, disabled = false, onClick }) {
  // 빈칸 1: disabled 면 styles.disabled, selected 면 styles.selected, 둘 다 아니면 styles.default
  const look = disabled? styles.disabled : selected ? styles.selected : styles.default;

  // 빈칸 2: selected 면 "선택 · " 뒤에 children 을 붙인 글자, 아니면 children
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
