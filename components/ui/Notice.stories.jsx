import Notice from "./Notice";

const meta = {
  title: "v3/Notice",
  component: Notice,
  argTypes: {
    state: { control: "radio", options: ["loading", "empty", "error", "success"] },
  },
};
export default meta;

export const Loading = {
  args: { state: "loading", title: "일정 불러오는 중", message: "선택한 날짜를 확인하고 있어요" },
};

export const Empty = {
  args: { state: "empty", title: "검색 결과 없음", message: "날짜를 바꾸거나 조건을 해제하세요" },
};

export const ErrorState = {
  name: "Error",
  args: { state: "error", title: "일정 조회 실패", message: "다시 시도해 주세요" },
};

export const Success = {
  args: { state: "success", title: "접수 완료", message: "내 기록에서 결과를 확인하세요" },
};
