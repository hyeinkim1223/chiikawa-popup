import { fn } from "storybook/test";
import ActionBar from "./ActionBar";

const meta = {
  title: "layout/ActionBar",
  component: ActionBar,
  args: { saveState: "off", onVerify: fn() },
};
export default meta;

// 모바일 모양은 Storybook 위쪽 화면 크기 버튼에서 좁게 바꿔 본다
export const Default = {};

// 저장한 뒤: 버튼 글자가 '저장 해제'
export const Saved = {
  args: { saveState: "on" },
};

// 개장 전: 구매 인증을 숨긴다
export const Upcoming = {
  args: { canVerify: false },
};
