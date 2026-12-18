import { fn } from "storybook/test";
import FilterPanel from "./FilterPanel";

const meta = {
  title: "layout/FilterPanel",
  component: FilterPanel,
  parameters: { layout: "fullscreen" },
  args: {
    region: "서울",
    entry: "현장 대기",
    onRegion: fn(),
    onEntry: fn(),
    onClose: fn(),
    onReset: fn(),
    onApply: fn(),
  },
};
export default meta;

// 모바일 모양은 Storybook 위쪽 화면 크기 버튼에서 좁게 바꿔 본다
export const Default = {};
