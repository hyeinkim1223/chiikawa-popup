import { jua, notoSansKr } from "./fonts";
import "./globals.css";

export const metadata = {
  title: "팝업수첩",
  description: "치이카와 팝업 일정과 방문 인사이트",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="ko"
      className={`${jua.variable} ${notoSansKr.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
