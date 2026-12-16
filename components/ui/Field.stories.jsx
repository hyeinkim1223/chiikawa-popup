import Field from "./Field";

const meta = {
  title: "v3/Field",
  component: Field,
  args: {
    label: "공식 공지 URL",
    help: "공식 게시자의 주소를 입력하세요",
    type: "url",
    placeholder: "https://",
  },
};
export default meta;

// Focus 는 입력칸을 누르거나 Tab 키로 본다
export const Empty = {};

export const Filled = {
  args: { defaultValue: "https://example.org" },
};

// 이름을 Error 로 하면 JS 기본 Error 를 가려서 ErrorState 로 짓고, 화면에는 Error 로 보이게
export const ErrorState = {
  name: "Error",
  args: {
    defaultValue: "http://example.org",
    error: "https로 시작하는 주소를 입력하세요",
  },
};
