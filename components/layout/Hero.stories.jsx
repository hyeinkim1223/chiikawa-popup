import Hero from "./Hero";

const meta = {
  title: "layout/Hero",
  component: Hero,
  parameters: { layout: "fullscreen" },
  args: { title: "12월 팝업 일정" },
};
export default meta;

// 모바일 모양은 Storybook 위쪽 화면 크기 버튼에서 좁게 바꿔 본다
export const Default = {};
