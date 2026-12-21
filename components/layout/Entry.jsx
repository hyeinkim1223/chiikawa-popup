// P/Entry · M/Entry · 지점 상세 입장 방법 안내 노랑 상자
import styles from "./Entry.module.css";

// entry: 입장 방식 "현장 대기", guide: 안내 글. 줄을 바꿀 곳에 \n 을 넣는다
export default function Entry({ entry, guide }) {
  return (
    <section className={styles.entry}>
      <h2 className={styles.title}>{entry}</h2>
      <p className={styles.guide}>{guide}</p>
    </section>
  );
}
