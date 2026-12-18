import { fn } from "storybook/test";
import Week from "./Week";

const meta = {
  title: "layout/Week",
  component: Week,
  parameters: { layout: "fullscreen" },
  args: {
    days: [
      { date: "2026-12-14", day: 14, weekday: "월", count: 1 },
      { date: "2026-12-15", day: 15, weekday: "화", count: 1 },
      { date: "2026-12-16", day: 16, weekday: "수", count: 0 },
      { date: "2026-12-17", day: 17, weekday: "목", count: 1 },
      { date: "2026-12-18", day: 18, weekday: "금", count: 1 },
      { date: "2026-12-19", day: 19, weekday: "토", count: 2 },
      { date: "2026-12-20", day: 20, weekday: "일", count: 2 },
    ],
    selected: "2026-12-15",
    today: "2026-12-15",
    onSelect: fn(),
    onPrev: fn(),
    onNext: fn(),
    onPickDate: fn(),
  },
};
export default meta;

// 모바일 모양은 Storybook 위쪽 화면 크기 버튼에서 좁게 바꿔 본다
export const Default = {};

// 오늘(15일)이 아닌 날을 고르면 오늘 칸은 노랑, 고른 칸은 분홍 (피그마 Week16)
export const Week16 = {
  args: { selected: "2026-12-16" },
};
