// v3/NavItem · 목적지와 현재 위치. Default / Current / Focus
import Link from "next/link";
import styles from "./NavItem.module.css";

// className: 쓰는 곳에서 크기·배경을 바꿀 때 덧붙인다 (예: Header 메뉴)
export default function NavItem({ href, children, current = false, className = "" }) {
  // 지금 있는 페이지면 current 모양, 아니면 default
  const look = current? styles.current : styles.default;

  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={`${styles.nav_item} ${look} ${className}`}
    >
      {children}
      {/* 지금 있는 페이지일 때만 아래 막대를 보여 준다 */}
      {current && <span className={styles.bar} aria-hidden="true" />}
    </Link>
  );
}
