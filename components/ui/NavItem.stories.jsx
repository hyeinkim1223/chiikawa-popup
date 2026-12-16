import NavItem from "./NavItem";

const meta = {
  title: "v3/NavItem",
  component: NavItem,
  args: {
    href: "/me/records",
    children: "내 기록",
  },
};
export default meta;

// Focus 는 Default 에서 Tab 키로 본다
export const Default = {};

export const Current = {
  args: { current: true },
};
