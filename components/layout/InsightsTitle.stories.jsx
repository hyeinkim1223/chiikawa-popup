import { fn } from "storybook/test";
import InsightsTitle from "./InsightsTitle";

const meta = {
  title: "layout/InsightsTitle",
  component: InsightsTitle,
  parameters: { layout: "fullscreen" },
  args: {
    name: "별빛 마켓  서울숲점",
    date: "12월 15일",
    branch: "/popups/star-market",
    onCopy: fn(),
  },
};
export default meta;

// 모바일 모양은 Storybook 위쪽 화면 크기 버튼에서 좁게 바꿔 본다
export const Default = {};
