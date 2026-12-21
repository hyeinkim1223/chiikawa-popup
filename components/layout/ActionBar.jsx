// P/ActionBar · M/ActionBar · 지점 상세 저장 · 구매 인증 버튼 줄
import Choice from "../ui/Choice";
import SaveButton from "../ui/SaveButton";
import styles from "./ActionBar.module.css";

// saveState: 저장 버튼 상태 "off" | "on" | "pending" | "failed"
// onSave: 저장을 누를 때, onVerify: 구매 인증을 누를 때
export default function ActionBar({ saveState, onSave, onVerify }) {
  return (
    <div className={styles.action_bar}>
      <SaveButton state={saveState} onClick={onSave} className={styles.save} />
      <Choice onClick={onVerify} className={styles.verify}>구매 인증</Choice>
    </div>
  );
}
