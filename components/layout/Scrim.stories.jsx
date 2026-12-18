import { fn } from "storybook/test";
import Scrim from "./Scrim";

const meta = {
  title: "layout/Scrim",
  component: Scrim,
  parameters: { layout: "fullscreen" },
  args: { onClose: fn() },
};
export default meta;

export const Default = {};
