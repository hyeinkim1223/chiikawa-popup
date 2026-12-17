import Header from "./Header";

const meta = {
  title: "layout/Header",
  component: Header,
  parameters: {
    layout: "fullscreen",
    nextjs: { appDirectory: true, navigation: { pathname: "/" } },
  },
};
export default meta;

// 모바일 모양은 Storybook 위쪽 화면 크기 버튼에서 좁게 바꿔 본다
export const Schedule = {};

export const Saved = {
  parameters: { nextjs: { navigation: { pathname: "/me/saved" } } },
};
