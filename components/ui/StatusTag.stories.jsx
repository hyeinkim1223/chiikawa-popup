import StatusTag from "./StatusTag";

const meta = {
  title: "v3/StatusTag",
  component: StatusTag,
  argTypes: {
    state: { control: "radio", options: ["draft", "pending", "approved", "rejected"] },
  },
};
export default meta;

export const Draft = {
  args: { state: "draft" },
};

export const Pending = {
  args: { state: "pending" },
};

export const Approved = {
  args: { state: "approved" },
};

export const Rejected = {
  args: { state: "rejected" },
};
