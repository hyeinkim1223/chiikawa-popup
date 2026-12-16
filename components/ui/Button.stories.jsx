import Button from "./Button";

const meta = {
  title: "v3/Button",
  component: Button,
  args: {
    children: "지점 보기",
  },
};
export default meta;

// Hover · Pressed · Focus 는 Default 에서 마우스를 올리거나 누르거나 Tab 키로 본다
export const Default = {};

export const Disabled = {
  args: { disabled: true },
};

export const Pending = {
  args: { pending: true },
};
