import StepStop from "./StepStop";

const meta = {
  title: "v3/StepStop",
  component: StepStop,
  argTypes: {
    state: { control: "radio", options: ["done", "current", "next"] },
  },
};
export default meta;

export const Done = {
  args: { state: "done", step: 1, label: "자료 확인 완료" },
};

export const Current = {
  args: { state: "current", step: 2, label: "운영 정보" },
};

export const Next = {
  args: { state: "next", step: 3, label: "공개 전 검토" },
};
