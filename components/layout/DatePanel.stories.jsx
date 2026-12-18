import { fn } from "storybook/test";
import DatePanel from "./DatePanel";

const meta = {
  title: "layout/DatePanel",
  component: DatePanel,
  parameters: { layout: "fullscreen" },
  args: {
    date: "2026-12-19",
    onChangeDate: fn(),
    onClose: fn(),
    onCancel: fn(),
    onConfirm: fn(),
  },
};
export default meta;

// 모바일 모양은 Storybook 위쪽 화면 크기 버튼에서 좁게 바꿔 본다
export const Default = {};
