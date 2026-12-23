import BranchRow from "./BranchRow";

const meta = {
  title: "v3/BranchRow",
  component: BranchRow,
  argTypes: {
    state: { control: "radio", options: ["open", "closed", "upcoming", "ended"] },
  },
  args: {
    name: "별빛 마켓  서울숲점",
    href: "/popups/star-market",
    insight: "/popups/star-market/insights",
  },
};
export default meta;

export const Open = {
  args: { state: "open", info: "12월 15일   ·   11:00–19:00   ·   현장 대기" },
};

export const Closed = {
  args: { state: "closed", info: "12월 16일   ·   휴점   ·   다음 운영일 17일" },
};

export const Upcoming = {
  args: { state: "upcoming", name: "별빛 마켓  부산점", info: "12월 19일 시작   ·   자유 입장" },
};

export const Ended = {
  args: { state: "ended", name: "별빛 마켓  부산점", info: "12월 20일 종료   ·   남은 운영일 없음" },
};
