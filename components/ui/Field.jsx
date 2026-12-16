// v3/Field · 검색과 편집. Empty / Filled / Focus / Error
import { useId } from "react";
import styles from "./Field.module.css";

export default function Field({ label, help, error, ...inputProps }) {
  // label 과 input 을 잇는 고유 id
  const id = useId();

  // 빈칸 1: error 가 있으면 error, 없으면 help
  const message = error ? error : help;

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? `${id}-message` : undefined}
        className={`${styles.control} ${error ? styles.control_error : ""}`}
        {...inputProps}
      />
      {message && (
        // 빈칸 2: error 면 styles.error_text, 아니면 styles.help
        <p id={`${id}-message`} className={error?styles.error_text : styles.help}>
          {message}
        </p>
      )}
    </div>
  );
}
