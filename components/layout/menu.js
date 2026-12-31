// 주요 목적지 메뉴. Header(PC)와 TabBar(모바일)가 같이 쓴다. 주소는 기능 명세서 화면 주소
export const MENU = [
  { href: "/", label: "일정" },
  { href: "/me/saved", label: "저장" },
  { href: "/me/records", label: "내 기록" },
  { href: "/submit", label: "팝업 등록" },
];

// 지금 주소가 이 메뉴에 속하면 true. 지점 화면(/popups/...)은 일정 메뉴에 속한다
export function isCurrentMenu(href, pathname) {
  return href === pathname || (href === "/" && pathname.startsWith("/popups/"));
}
