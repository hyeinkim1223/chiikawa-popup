import { Jua, Noto_Sans_KR } from "next/font/google";

// layout.jsx 와 Storybook 이 같이 쓴다
export const jua = Jua({
  variable: "--font-jua",
  weight: "400",
  subsets: ["latin"],
});

export const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  weight: ["400", "700"],
  subsets: ["latin"],
});
