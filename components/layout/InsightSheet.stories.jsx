import { fn } from "storybook/test";
import InsightSheet from "./InsightSheet";

const meta = {
  title: "layout/InsightSheet",
  component: InsightSheet,
  args: {
    name: "별빛 마켓  서울숲점",
    date: "12월 15일",
    onClose: fn(),
    onCopy: fn(),
  },
};
export default meta;

// 모바일 모양은 Storybook 위쪽 화면 크기 버튼에서 좁게 바꿔 본다
export const Default = {};
