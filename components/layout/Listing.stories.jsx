import Listing from "./Listing";

const seoulForest = {
  id: "seoul-forest",
  state: "open",
  name: "별빛 마켓  서울숲점",
  area: "서울 성동구",
  hours: "11:00–19:00",
  entry: "현장 대기",
  insight: "/popups/star-market/insights",
};

// 15일에는 아직 개장 전이라 줄은 보이지만 '1곳' 에 안 들어간다
const busan = {
  ...seoulForest,
  state: "upcoming",
  id: "busan",
  name: "별빛 마켓  부산점",
  area: "부산 해운대구",
  hours: "12:00–18:00",
  entry: "자유 입장",
};

const meta = {
  title: "layout/Listing",
  component: Listing,
  parameters: { layout: "fullscreen" },
  args: {
    title: "12월 15일 화요일",
    date: "2026-12-15",
    isToday: true,
    list: [seoulForest, busan],
  },
};
export default meta;

// 모바일 모양은 Storybook 위쪽 화면 크기 버튼에서 좁게 바꿔 본다
export const Default = {};

// 하나만 있을 때는 아래 선이 없다
export const One = {
  args: { list: [seoulForest] },
};

// 오늘이 아닌 날, 상태가 다른 지점 여러 곳
export const Several = {
  args: {
    title: "12월 19일 토요일",
    date: "2026-12-19",
    isToday: false,
    list: [
      seoulForest,
      { ...busan, hours: "11:00–19:00" },
      { ...seoulForest, id: "daegu", state: "closed", name: "별빛 마켓  대구점", area: "대구 중구", reopenDate: "12월 20일", reopenDay: "20일" },
    ],
  },
};
