// v3/NavItem · 목적지와 현재 위치. Default / Current / Focus
import Link from "next/link";
import styles from "./NavItem.module.css";

export default function NavItem({ href, children, current = false }) {
  // 빈칸 1: current 면 styles.current, 아니면 styles.default
  const look = current? styles.current : styles.default;

  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={`${styles.nav_item} ${look}`}
    >
      {children}
      {/* 빈칸 2: current 일 때만 <span className={styles.bar} aria-hidden="true" /> 를 보여 준다 */}
      {current && <span className={styles.bar} aria-hidden="true" />}
    </Link>
  );
}
