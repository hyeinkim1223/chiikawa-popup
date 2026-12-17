// P/Hero · M/Hero · 메인 맨 위 제목 그림
// 그림 ©ナガノ/ちいかわ製作委員会 · https://www.anime-chiikawa.jp/
import Image from "next/image";
import TrainScene from "../ui/TrainScene";
import styles from "./Hero.module.css";

// title: 맨 위 큰 제목 (예: 12월 팝업 일정)
export default function Hero({ title }) {
  return (
    <section className={styles.hero}>
      <Image src="/illustrations/snow-line.png" alt="" width={2880} height={920} className={styles.snow_line} />
      <h1 className={styles.title}>{title}</h1>
      <TrainScene wide className={styles.train} />
      <Image src="/illustrations/station-clock.png" alt="" width={528} height={640} className={styles.clock} />
    </section>
  );
}
