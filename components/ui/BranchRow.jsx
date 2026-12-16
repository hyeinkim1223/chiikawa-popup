// v3/BranchRow · 지점 운영표. Open / Closed / Upcoming / Ended
import Link from "next/link";
import styles from "./BranchRow.module.css";

// state: "open" | "closed" | "upcoming" | "ended", insight: 인사이트 페이지 주소
export default function BranchRow({ state = "open", name, info, insight}) {
  return (
    // 클래스 이름을 상태 이름과 같게 지어서 styles[state] 로 바로 꺼낸다
    <div className={`${styles.branch_row} ${styles[state]}`}>
      <span className={styles.marker} aria-hidden="true" />
      <p className={styles.name}>{name}</p>
      <p className={styles.info}>{info}</p>
      <Link href={insight} className={styles.insight}>
        인사이트
      </Link>
    </div>
  );
}
