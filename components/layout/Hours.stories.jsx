import Hours from "./Hours";

const meta = {
  title: "layout/Hours",
  component: Hours,
  args: {
    period: "2026. 12. 12 – 12. 20",
    hours: "매일 11:00–19:00",
    closedDay: "12월 16일 수요일",
  },
};
export default meta;

// 모바일 모양은 Storybook 위쪽 화면 크기 버튼에서 좁게 바꿔 본다
export const Default = {};
