import Evidence from "./Evidence";

const meta = {
  title: "v3/Evidence",
  component: Evidence,
  argTypes: {
    state: { control: "radio", options: ["empty", "checking", "ready", "error"] },
  },
  args: {
    label: "영수증",
  },
};
export default meta;

export const Empty = {
  args: { state: "empty" },
};

export const Checking = {
  args: { state: "checking" },
};

export const Ready = {
  args: { state: "ready" },
};

export const ErrorState = {
  name: "Error",
  args: { state: "error", error: "10 MiB 초과" },
};
