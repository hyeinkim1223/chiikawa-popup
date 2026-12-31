// P/Header · M/Header · 맨 위 머리말. 모바일에서는 메뉴를 숨긴다
"use client";

import { usePathname } from "next/navigation";
import NavItem from "../ui/NavItem";
import { MENU, isCurrentMenu } from "./menu";
import styles from "./Header.module.css";

export default function Header() {
  // 지금 주소 (예: "/me/saved")
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <p className={styles.title}>팝업수첩</p>
      <p className={styles.meta}>치이카와 · 연습용 데이터</p>
      <nav className={styles.nav} aria-label="주요 목적지">
        {MENU.map((item) => (
          <NavItem
            key={item.href}
            href={item.href}
            // 지금 주소가 이 메뉴에 속하면 현재 위치 모양
            current={isCurrentMenu(item.href, pathname)}
            className={styles.item}
          >
            {item.label}
          </NavItem>
        ))}
      </nav>
      <NavItem href="/login" className={`${styles.item} ${styles.account}`}>
        로그인
      </NavItem>
    </header>
  );
}
