// M/TabBar · 모바일 아래 탭. 메뉴는 Header 와 같은 MENU 를 쓴다
"use client";

import { usePathname } from "next/navigation";
import NavItem from "../ui/NavItem";
import { MENU, isCurrentMenu } from "./menu";
import styles from "./TabBar.module.css";

// 메뉴 주소별 아이콘 선 모양(svg path). 색은 글자색(currentColor)을 따라간다
const ICON = {
  "/": "M3 10H21M8 3V7M16 3V7M8 15H12M5 5H19C20.3333 5 21 5.66667 21 7V19C21 20.3333 20.3333 21 19 21H5C3.66667 21 3 20.3333 3 19V7C3 5.66667 3.66667 5 5 5Z",
  "/me/saved": "M6 3H18C19.3333 3 20 3.66667 20 5V21L12 16L4 21V5C4 3.66667 4.66667 3 6 3Z",
  "/me/records": "M9 8H15M9 12H15M5 3H19V21L15 19L12 21L9 19L5 21V3Z",
  "/submit": "M5 14V21H19V14M12 15V19M10 17H14M3 11L5 4H19L21 11C19.6667 13.6667 17.6667 13.6667 15 11C13 13.6667 11 13.6667 9 11C6.33333 13.6667 4.33333 13.6667 3 11Z",
};

export default function TabBar() {
  const pathname = usePathname();

  return (
    <nav className={styles.tab_bar} aria-label="주요 목적지">
      {MENU.map((item) => (
        <NavItem
          key={item.href}
          href={item.href}
          // 지금 주소가 이 메뉴에 속하면 현재 탭 모양
          current={isCurrentMenu(item.href, pathname)}
          className={styles.item}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d={ICON[item.href]} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {item.label}
        </NavItem>
      ))}
    </nav>
  );
}
