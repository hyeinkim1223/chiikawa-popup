// v3/StatusTag · 내 기록과 심사 상태. Draft / Pending / Approved / Rejected
import styles from "./StatusTag.module.css";

// 상태별 꼬리표 글자
const LABEL = {
  draft: "초안",
  pending: "심사 중",
  approved: "승인",
  rejected: "반려"
};

// state: "draft" | "pending" | "approved" | "rejected". 글자는 state 로 정해져서 따로 받지 않는다
// className: 쓰는 곳에서 크기를 바꿀 때 덧붙인다 (예: 내 기록)
export default function StatusTag({ state, className = "" }) {
  const label = LABEL[state];

  return (
    <span className={`${styles.status_tag} ${styles[state]} ${className}`}>{label}</span>
  );
}
