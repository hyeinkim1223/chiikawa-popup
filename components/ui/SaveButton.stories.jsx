import SaveButton from "./SaveButton";

const meta = {
  title: "v3/SaveButton",
  component: SaveButton,
  argTypes: {
    state: { control: "radio", options: ["off", "on", "pending", "failed"] },
  },
};
export default meta;

export const Off = {
  args: { state: "off" },
};

export const On = {
  args: { state: "on" },
};

export const Pending = {
  args: { state: "pending" },
};

export const Failed = {
  args: { state: "failed" },
};
