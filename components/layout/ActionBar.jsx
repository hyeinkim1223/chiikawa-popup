// P/ActionBar · M/ActionBar · 지점 상세 저장 · 구매 인증 버튼 줄
import Choice from "../ui/Choice";
import SaveButton from "../ui/SaveButton";
import styles from "./ActionBar.module.css";

// saveState: 저장 버튼 상태 "off" | "on" | "pending" | "failed"
// 저장은 submit 버튼이라 <form> 안에 넣어서 쓴다
// canVerify: 구매 인증을 보여줄지 (개장 전이면 false), onVerify: 구매 인증을 누를 때
export default function ActionBar({ saveState, canVerify = true, onVerify }) {
  return (
    <div className={styles.action_bar}>
      <SaveButton type="submit" state={saveState} className={styles.save} />
      {canVerify && <Choice onClick={onVerify} className={styles.verify}>구매 인증</Choice>}
    </div>
  );
}
