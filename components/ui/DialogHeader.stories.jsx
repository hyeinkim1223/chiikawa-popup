import { fn } from "storybook/test";
import DialogHeader from "./DialogHeader";

const meta = {
  title: "v3/DialogHeader",
  component: DialogHeader,
  args: {
    onClose: fn(),
  },
};
export default meta;

export const Insight = {
  args: { title: "방문 인사이트" },
};

export const Conflict = {
  args: { conflict: true, title: "저장본 비교" },
};

export const Review = {
  args: { title: "심사 결정 확인" },
};

export const Filter = {
  args: { title: "지역과 입장 방식" },
};
