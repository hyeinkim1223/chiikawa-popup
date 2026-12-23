// v3/BranchRow · 지점 운영표. Open / Closed / Upcoming / Ended
import Link from "next/link";
import styles from "./BranchRow.module.css";

// state: "open" | "closed" | "upcoming" | "ended", href: 지점 상세 주소, insight: 인사이트 페이지 주소
// className: 쓰는 곳에서 크기를 바꿀 때 덧붙인다 (예: Listing 목록)
export default function BranchRow({ state = "open", name, info, href, insight, className = "" }) {
  return (
    // 클래스 이름을 상태 이름과 같게 지어서 styles[state] 로 바로 꺼낸다
    <div className={`${styles.branch_row} ${styles[state]} ${className}`}>
      <span className={styles.marker} aria-hidden="true" />
      <p className={styles.name}>
        {/* 누르면 지점 상세로 간다 */}
        <Link href={href} className={styles.link}>
          {name}
        </Link>
      </p>
      <p className={styles.info}>{info}</p>
      <Link href={insight} className={styles.insight}>
        인사이트
      </Link>
    </div>
  );
}
