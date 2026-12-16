import DayStop from "./DayStop";

const meta = {
  title: "v3/DayStop",
  component: DayStop,
  args: {
    day: "14 월",
    count: 1,
  },
};
export default meta;

// Focus 는 Available 에서 Tab 키로 본다
export const Available = {};

export const Selected = {
  args: { day: "15 화", selected: true },
};

export const Empty = {
  args: { day: "16 수", count: 0 },
};

export const Today = {
  args: { day: "17 목", today: true },
};
