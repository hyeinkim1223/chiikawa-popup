// 지점 데이터와 조회 함수. 지금은 손으로 쓴 목록이고, 나중에 SQLite 에서 읽어 오게 바꾼다

// 오늘. 기획서 예시 날짜로 고정해 둔다
export const TODAY = "2026-12-15";

// place: 건물 안 자리, start: 여는 첫날, end: 마지막 날, closedDates: 쉬는 날들
// guide: 입장 안내 글, organizer: 기획사, notice: 공지 원문 주소
// wait: 지난 방문 대기시간(분은 중앙값). 아직 기록이 없는 지점에는 없다. slots: 시간대별 기록
const POPUPS = [
  {
    id: "seoul-forest",
    name: "별빛 마켓  서울숲점",
    area: "서울 성동구",
    place: "1층 중앙홀",
    hours: "11:00–19:00",
    entry: "현장 대기",
    insight: "/popups/seoul-forest/insights",
    start: "2026-12-12",
    end: "2026-12-20",
    closedDates: ["2026-12-16"],
    guide: "1층 중앙홀에서 번호표를 받고\n안내된 순서에 맞춰 입장하세요.",
    organizer: "별빛 기획",
    notice: "https://example.com/notice",
    wait: {
      weekday: 10,
      weekend: 27.5,
      period: "12.12–15",
      longPeriod: "12월 12일–15일",
      weekdayCount: 9,
      weekendCount: 6,
      slots: [
        { name: "오전", weekday: { median: 15, count: 4 }, weekend: { median: 0, count: 0 } },
        { name: "낮", weekday: { median: 0, count: 3 }, weekend: { median: 25, count: 3 } },
        { name: "저녁", weekday: { median: 12, count: 2 }, weekend: { median: 30, count: 3 } },
      ],
    },
  },
  {
    id: "busan",
    name: "별빛 마켓  부산점",
    area: "부산 해운대구",
    place: "1층 로비",
    hours: "12:00–18:00",
    entry: "자유 입장",
    insight: "/popups/busan/insights",
    start: "2026-12-19",
    end: "2026-12-27",
    closedDates: [],
    guide: "1층 로비에서 줄 서지 않고\n바로 입장하세요.",
    organizer: "별빛 기획",
    notice: "https://example.com/notice",
  },
];

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

// 쉬는 날(date) 다음에 문 여는 날을 글자로 만든다
function getReopen(item, date) {
  // 하루씩 넘기다가 쉬는 날이 아니면 멈춘다. toISOString 앞 10글자가 "2026-12-17"
  const next = new Date(date);
  do {
    next.setUTCDate(next.getUTCDate() + 1);
  } while (item.closedDates.includes(next.toISOString().slice(0, 10)));

  const day = next.getUTCDate();
  // "11:00–19:00" 에서 맨 앞 숫자 11 만
  const hour = parseInt(item.hours);

  return {
    reopenDay: `${day}일`, // "17일"
    reopenDate: `${next.getUTCMonth() + 1}월 ${day}일`, // "12월 17일"
    reopenTime: `${day}일 ${WEEKDAYS[next.getUTCDay()]}요일 ${hour}시`, // "17일 목요일 11시"
  };
}

// 다음에 문 여는 날: { date: "2026-12-17", label: "12.17 목", note: "16일 휴점" }
// shortcut: 지금을 12월 15일 19:30(문 닫은 뒤)로 고정해서 내일부터 찾는다. 진짜 시각을 쓰면 오늘 마감 전인지도 본다
export function getNextOpen(branch) {
  const next = new Date(TODAY);
  let date;
  let closedDay;
  do {
    next.setUTCDate(next.getUTCDate() + 1);
    date = next.toISOString().slice(0, 10);
    if (branch.closedDates.includes(date)) closedDay ??= next.getUTCDate();
  } while (getState(branch, date) !== "open");

  const day = next.getUTCDate();
  const label = `${next.getUTCMonth() + 1}.${day} ${WEEKDAYS[next.getUTCDay()]}`;
  if (date === branch.start) return { date, label, note: `${day}일 시작` };
  return { date, label, note: closedDay ? `${closedDay}일 휴점` : "" };
}

// 고른 날짜(date: "2026-12-19") · 검색어(q: "부산") · 지역(region: "서울") · 입장 방식(entry: "현장 대기")에 모두 맞는 지점 목록
export function getBranches(date, q, region, entry) {
  // 문을 열었고 아직 끝나지 않은 지점만 남긴다
  const opened = POPUPS.filter((item) => item.start <= date && date <= item.end);

  // 이름에 검색어가 들어 있는 지점만 남긴다
  const found = opened.filter((item) => item.name.includes(q));

  // "전체"면 모두, 아니면 주소가 그 지역으로 시작하는 지점만 ("서울 성동구" 는 "서울")
  const inRegion = found.filter((item) => region === "전체" || item.area.startsWith(region));

  // 안 골랐으면("") 모두, 골랐으면 입장 방식이 같은 지점만
  const matched = inRegion.filter((item) => entry === "" || item.entry === entry);

  return matched.map((item) => {
    // 고른 날짜가 쉬는 날 목록에 들어 있으면 true
    const isClosed = item.closedDates.includes(date);

    // 쉬는 지점에는 다시 여는 날(reopenDay · reopenDate · reopenTime)도 같이 넣는다
    return isClosed ? { ...item, ...getReopen(item, date), state: "closed" } : { ...item, state: "open" };
  });
}

// 주소에 적힌 이름(slug: "busan")에 맞는 지점 하나. 없으면 undefined
export function getBranch(slug) {
  return POPUPS.find((item) => item.id === slug);
}

// 모든 지점 주소: [{ slug: "seoul-forest" }, { slug: "busan" }]
export function getSlugs() {
  return POPUPS.map((item) => ({ slug: item.id }));
}

// 주소에 적힌 날짜를 확인한다. 없거나 이상한 글자(abc)면 오늘
export function checkDate(date) {
  const isDate = /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(date));
  return isDate ? date : TODAY;
}

// 그날 지점 상태: 여는 날 전이면 "upcoming", 끝난 뒤면 "ended", 쉬는 날이면 "closed", 아니면 "open"
export function getState(branch, date) {
  if (date < branch.start) return "upcoming";
  if (date > branch.end) return "ended";
  if (branch.closedDates.includes(date)) return "closed";
  return "open";
}

// "2026-12-15" → "12월 15일"
export function formatShortDate(date) {
  const [, month, day] = date.split("-").map(Number);
  return `${month}월 ${day}일`;
}

// "2026-12-15" → "12월 15일 화요일"
export function formatDate(date) {
  return `${formatShortDate(date)} ${WEEKDAYS[new Date(date).getUTCDay()]}요일`;
}

// 여는 기간: "2026. 12. 12 – 12. 20"
export function getPeriod(branch) {
  const [year, month, day] = branch.start.split("-");
  const [, endMonth, endDay] = branch.end.split("-");
  return `${year}. ${month}. ${day} – ${endMonth}. ${endDay}`;
}

// 쉬는 날: "12월 16일 수요일". 없으면 "없음"
export function getClosedDays(branch) {
  return branch.closedDates.map(formatDate).join(", ") || "없음";
}

// 시작일부터 종료일까지 하루씩: [{ date: "2026-12-21", label: "21 월", dateLabel: "12. 21 월", isWeekend: false }, ...]
// 덜 골랐거나 종료일이 더 빠르면 빈 목록
// shortcut: 100일까지만 만든다(연도를 치는 도중에 몇십만 칸을 그리지 않게). 더 긴 행사가 생기면 늘린다
export function getDays(start, end) {
  const days = [];
  const length = (Date.parse(end) - Date.parse(start)) / 86400000 + 1;
  if (!(length >= 1 && length <= 100)) return days;

  for (let i = 0; i < length; i++) {
    const next = new Date(Date.parse(start) + i * 86400000);
    const weekday = next.getUTCDay(); // 0 이 일요일, 6 이 토요일
    const label = `${next.getUTCDate()} ${WEEKDAYS[weekday]}`;
    days.push({
      date: next.toISOString().slice(0, 10),
      label,
      dateLabel: `${next.getUTCMonth() + 1}. ${label}`,
      isWeekend: weekday === 0 || weekday === 6,
    });
  }
  return days;
}
