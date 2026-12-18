import { fn } from "storybook/test";
import Filters from "./Filters";

const meta = {
  title: "layout/Filters",
  component: Filters,
  parameters: { layout: "fullscreen" },
  args: {
    value: "",
    region: "전체 지역",
    entry: "전체 방식",
    onChange: fn(),
    onOpenFilters: fn(),
    onRegion: fn(),
    onEntry: fn(),
    onApply: fn(),
    onReset: fn(),
  },
};
export default meta;

// 모바일 모양은 Storybook 위쪽 화면 크기 버튼에서 좁게 바꿔 본다
export const Default = {};
