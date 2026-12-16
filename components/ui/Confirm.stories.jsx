import { fn } from "storybook/test";
import Confirm from "./Confirm";

const meta = {
  title: "v3/Confirm",
  component: Confirm,
  args: {
    label: "개인정보를 가렸어요",
    // 눌렀을 때 Actions 탭에 기록만 남긴다 (체크 모양은 checked 값으로만 바뀜)
    onChange: fn(),
  },
};
export default meta;

// Focus 는 Unchecked 에서 Tab 키로 본다
export const Locked = {
  args: { disabled: true, label: "증빙 두 장 선택 후 확인" },
};

export const Unchecked = {};

export const Checked = {
  args: { checked: true },
};
