// v3/Field · 검색과 편집. Empty / Filled / Focus / Error
import { useId } from "react";
import styles from "./Field.module.css";

// className: 쓰는 곳에서 크기를 바꿀 때 바깥 div 에 덧붙인다. ...inputProps 보다 앞에 받아야 input 으로 안 넘어간다
export default function Field({ label, help, error, className = "", ...inputProps }) {
  // label 과 input 을 잇는 고유 id
  const id = useId();

  // 아래 안내 문구: 에러가 있으면 에러, 없으면 도움말
  const message = error ? error : help;

  return (
    <div className={`${styles.field} ${className}`}>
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
        // 에러면 빨간 글자, 아니면 회색 도움말
        <p id={`${id}-message`} className={error?styles.error_text : styles.help}>
          {message}
        </p>
      )}
    </div>
  );
}
