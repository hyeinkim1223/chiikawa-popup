import Comparison from "./Comparison";

const meta = {
  title: "layout/Comparison",
  component: Comparison,
  args: {
    period: "12월 12일–15일",
    weekday: { median: 10, count: 9 },
    weekend: { median: 27.5, count: 6 },
    // 오전 주말은 0건, 저녁 평일은 2건이라 '기록 없음' · '표본 부족' 칸이 같이 보인다
    slots: [
      { name: "오전", weekday: { median: 15, count: 4 }, weekend: { median: 0, count: 0 } },
      { name: "낮", weekday: { median: 0, count: 3 }, weekend: { median: 25, count: 3 } },
      { name: "저녁", weekday: { median: 12, count: 2 }, weekend: { median: 30, count: 3 } },
    ],
  },
};
export default meta;

// 모바일 모양은 Storybook 위쪽 화면 크기 버튼에서 좁게 바꿔 본다
export const Default = {};
