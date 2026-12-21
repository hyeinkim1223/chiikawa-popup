import Problem from "./Problem";

const meta = {
  title: "layout/Problem",
  component: Problem,
};
export default meta;

// 값을 안 주면 '페이지를 찾을 수 없어요' 기본 안내
export const Default = {};

// 다른 문제일 때는 제목 · 글을 바꿔 넣는다
export const Custom = {
  args: { title: "잠시 문제가 생겼어요", text: "조금 뒤에 다시 열어 주세요." },
};
