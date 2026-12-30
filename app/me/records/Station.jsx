// 맨 위 겨울 승강장 그림. 내 기록과 저장한 곳이 같이 쓴다. title: 가운데 큰 제목
// 그림 ©ナガノ/ちいかわ製作委員会 · https://www.anime-chiikawa.jp/
import Image from "next/image";
import TrainScene from "../../../components/ui/TrainScene";
import styles from "./page.module.css";

export default function Station({ title }) {
  return (
    <section className={styles.station}>
      <h1 className={styles.title}>{title}</h1>
      <Image src="/illustrations/station-clock.png" alt="" width={528} height={640} className={styles.clock} />
      <TrainScene className={styles.train} />
      {/* 장바구니를 든 두 승객 */}
      <div className={styles.shoppers} aria-hidden="true">
        <Image src="/illustrations/hachiware.png" alt="" width={174} height={193} className={styles.hachiware} />
        <Image src="/illustrations/market-bag.png" alt="" width={720} height={680} className={styles.bag} />
        <Image src="/illustrations/chiikawa.png" alt="" width={174} height={186} className={styles.chiikawa} />
      </div>
    </section>
  );
}
