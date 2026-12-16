// v3/Confirm · 가림 및 원문 대조. Locked / Unchecked / Checked
import styles from "./Confirm.module.css";

// disabled 가 Locked 상태. 잠겼을 때 글자(예: 증빙 두 장 선택 후 확인)도 쓰는 곳에서 label 로 넣는다
export default function Confirm({ checked = false, disabled = false, onChange, label}) {
  const look = disabled ? styles.locked : checked ? styles.checked : styles.default;

  return (
    // label 로 감싸서 글자를 눌러도 체크된다
    <label className={`${styles.confirm} ${look}`}>
      <input
        type="checkbox"
        className={styles.input}
        checked={checked}
        disabled={disabled}
        onChange={onChange}
      />
      <span className={styles.box} aria-hidden="true">
        {checked && (
          <svg className={styles.check} width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M5 12L10 17L19 7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      <span>{label}</span>
    </label>
  );
}
