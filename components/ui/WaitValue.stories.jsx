import WaitValue from "./WaitValue";

const meta = {
  title: "v3/WaitValue",
  component: WaitValue,
};
export default meta;

export const Measured = {
  args: { label: "평일 오전", minutes: 15, count: 4 },
};

export const Zero = {
  args: { label: "평일 낮", minutes: 0, count: 3 },
};

export const Sparse = {
  args: { label: "주말 오전", minutes: 20, count: 2 },
};

export const None = {
  args: { label: "주말 낮", count: 0 },
};
