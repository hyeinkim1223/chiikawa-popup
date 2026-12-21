import { fn } from "storybook/test";
import Summary from "./Summary";

const meta = {
  title: "layout/Summary",
  component: Summary,
  args: {
    weekday: 10,
    weekend: 27.5,
    period: "12.12–15",
    weekdayCount: 9,
    weekendCount: 6,
    onCompare: fn(),
  },
};
export default meta;

// 모바일 모양은 Storybook 위쪽 화면 크기 버튼에서 좁게 바꿔 본다
export const Default = {};
