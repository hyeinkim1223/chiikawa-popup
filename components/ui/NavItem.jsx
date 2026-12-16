// v3/NavItem · 목적지와 현재 위치. Default / Current / Focus
import Link from "next/link";
import styles from "./NavItem.module.css";

export default function NavItem({ href, children, current = false }) {
  // 지금 있는 페이지면 current 모양, 아니면 default
  const look = current? styles.current : styles.default;

  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={`${styles.nav_item} ${look}`}
    >
      {children}
      {/* 지금 있는 페이지일 때만 아래 막대를 보여 준다 */}
      {current && <span className={styles.bar} aria-hidden="true" />}
    </Link>
  );
}
