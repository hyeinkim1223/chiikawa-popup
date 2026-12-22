// 지점 데이터와 조회 함수. 지금은 손으로 쓴 목록이고, 나중에 SQLite 에서 읽어 오게 바꾼다

// start: 여는 첫날, closedDates: 쉬는 날들
const POPUPS = [
  {
    id: "seoul-forest",
    name: "별빛 마켓  서울숲점",
    area: "서울 성동구",
    hours: "11:00–19:00",
    entry: "현장 대기",
    insight: "/popups/seoul-forest/insights",
    start: "2026-12-12",
    closedDates: ["2026-12-16"],
  },
  {
    id: "busan",
    name: "별빛 마켓  부산점",
    area: "부산 해운대구",
    hours: "12:00–18:00",
    entry: "자유 입장",
    insight: "/popups/busan/insights",
    start: "2026-12-19",
    closedDates: [],
  },
];

// 고른 날짜(date: "2026-12-19")와 검색어(q: "부산")에 맞는 지점 목록
export function getBranches(date, q) {
  // 이미 문을 연 지점만 남긴다
  const opened = POPUPS.filter((item) => item.start <= date);

  // 이름에 검색어가 들어 있는 지점만 남긴다
  const found = opened.filter((item) => item.name.includes(q));

  return found.map((item) => {
    // 고른 날짜가 쉬는 날 목록에 들어 있으면 true
    const isClosed = item.closedDates.includes(date);

    return {
      ...item,
      state: isClosed ? "closed" : "open",
      hours: isClosed ? "휴점" : item.hours,
    };
  });
}
