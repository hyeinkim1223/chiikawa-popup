import { fn } from "storybook/test";
import BranchTitle from "./BranchTitle";

const meta = {
  title: "layout/BranchTitle",
  component: BranchTitle,
  parameters: { layout: "fullscreen" },
  args: {
    name: "별빛 마켓  서울숲점",
    area: "서울 성동구",
    place: "1층 중앙홀",
    date: "12월 15일 화요일",
    state: "open",
    hours: "11:00–19:00",
    entry: "현장 대기",
    onCopy: fn(),
  },
};
export default meta;

// 모바일 모양은 Storybook 위쪽 화면 크기 버튼에서 좁게 바꿔 본다
export const Default = {};

// 개장 전이면 상태 글자가 파랑
export const Upcoming = {
  args: { state: "upcoming" },
};
