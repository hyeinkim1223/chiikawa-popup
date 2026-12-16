import DraftStatus from "./DraftStatus";

const meta = {
  title: "v3/DraftStatus",
  component: DraftStatus,
  argTypes: {
    state: { control: "radio", options: ["dirty", "saving", "saved", "failed", "conflict"] },
  },
};
export default meta;

export const Dirty = {
  args: { state: "dirty" },
};

export const Saving = {
  args: { state: "saving" },
};

export const Saved = {
  args: { state: "saved", savedAt: "12:10" },
};

export const Failed = {
  args: { state: "failed" },
};

export const Conflict = {
  args: { state: "conflict" },
};
