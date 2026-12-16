// v3/StepStop · 등록 진행 단계. Done / Current / Next
import styles from "./StepStop.module.css";

// state: "done" | "current" | "next", step: 단계 번호, label: 단계 이름
export default function StepStop({ state, step, label }) {
  return (
    <div
      className={`${styles.step_stop} ${styles[state]}`}
      // 화면 낭독기에 지금 단계를 알려 준다
      aria-current={state === "current" ? "step" : undefined}
    >
      <span className={styles.marker} aria-hidden="true" />
      <span>{step}</span>
      <span>{label}</span>
    </div>
  );
}
