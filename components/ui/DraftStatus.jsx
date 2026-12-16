// v3/DraftStatus · 초안과 접수 구분. Dirty / Saving / Saved / Failed / Conflict
import styles from "./DraftStatus.module.css";

// 상태별 글자. saved 는 저장한 시각이 그때그때 달라서 아래에서 만든다
const LABEL = {
  dirty: "변경 있음",
  saving: "저장 중",
  failed: "저장 실패 · 재시도",
  conflict: "충돌 · 저장본 비교"
};

// state: "dirty" | "saving" | "saved" | "failed" | "conflict", savedAt: 저장한 시각 (예: "12:10")
export default function DraftStatus({ savedAt, state }) {
  // savedAt 은 저장 뒤에도 남아 있어서, 시각 유무가 아니라 state 로 확인한다
  const label = state === "saved" ? `${savedAt} KST 저장됨` : LABEL[state];

  return (
    // role="status": 글자가 바뀌면 화면 낭독기가 읽어 준다
    <p role="status" className={`${styles.draft_status} ${styles[state]}`}>
      {label}
    </p>
  );
}
