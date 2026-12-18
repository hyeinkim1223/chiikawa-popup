// Scrim · 패널 뒤를 어둡게 덮는 막. 누르면 패널을 닫는다
import styles from "./Scrim.module.css";

export default function Scrim({ onClose }) {
  return (
    // 닫기 버튼이 따로 있어서 화면 읽기 프로그램에는 숨긴다
    <div className={styles.scrim} aria-hidden="true" onClick={onClose} />
  );
}
