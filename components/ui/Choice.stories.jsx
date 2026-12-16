import Choice from "./Choice";

const meta = {
  title: "v3/Choice",
  component: Choice,
  args: {
    children: "현장 대기",
  },
};
export default meta;

// Focus 는 Default 에서 Tab 키로 본다
export const Default = {};

export const Selected = {
  args: { selected: true },
};

export const Disabled = {
  args: { disabled: true },
};
