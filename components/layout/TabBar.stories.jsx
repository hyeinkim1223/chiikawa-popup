import TabBar from "./TabBar";

const meta = {
  title: "layout/TabBar",
  component: TabBar,
  parameters: {
    layout: "fullscreen",
    nextjs: { appDirectory: true, navigation: { pathname: "/" } },
  },
};
export default meta;

// 모바일 전용이라 PC 너비에서는 안 보인다. Storybook 위쪽 화면 크기 버튼에서 좁게 바꿔 본다
export const Schedule = {};

export const Saved = {
  parameters: { nextjs: { navigation: { pathname: "/me/saved" } } },
};
