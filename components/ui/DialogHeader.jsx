// v3/DialogHeader · 패널 제목과 닫기. Insight / Conflict / Review / Filter
import styles from "./DialogHeader.module.css";

// Insight·Review·Filter 는 제목만 다르고 모양이 같아서, 노랑 모양만 conflict 로 켠다
export default function DialogHeader({ conflict = false, title, onClose }) {
  const look = conflict ? styles.conflict : styles.default;

  return (
    <div className={`${styles.dialog_header} ${look}`}>
      <h2 className={styles.title}>{title}</h2>
      <button type="button" className={styles.close} onClick={onClose}>
        닫기
      </button>
    </div>
  );
}
