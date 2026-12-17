// P/Header · M/Header · 맨 위 머리말. 모바일에서는 메뉴를 숨긴다
"use client";

import { usePathname } from "next/navigation";
import NavItem from "../ui/NavItem";
import styles from "./Header.module.css";

// 메뉴 목록. 주소는 기능 명세서 화면 주소
const MENU = [
  { href: "/", label: "일정" },
  { href: "/me/saved", label: "저장" },
  { href: "/me/records", label: "내 기록" },
  { href: "/submit", label: "팝업 등록" },
];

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
            // 지금 주소가 이 메뉴 주소와 같으면 현재 위치 모양
            current={item.href === pathname}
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
