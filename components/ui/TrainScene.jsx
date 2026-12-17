// v3/TrainScene · 열차와 세 승객. Wide / Compact
// 그림 ©ナガノ/ちいかわ製作委員会 · https://www.anime-chiikawa.jp/
import Image from "next/image";
import styles from "./TrainScene.module.css";

// wide 를 켜면 840 크기, 끄면 336 크기(Compact). 다른 크기는 쓰는 곳에서 className 으로 너비를 준다
export default function TrainScene({ wide = false, className = "" }) {
  return (
    // 그림 4장을 한 장면으로 읽히게: 낱장 alt 는 비우고 묶음에 이름을 붙인다
    <div className={`${styles.train_scene} ${wide ? styles.wide : styles.compact} ${className}`} role="img" aria-label="열차에 탄 하치와레, 치이카와, 우사기">
      <Image src="/illustrations/local-train.png" alt="" width={1680} height={680} className={styles.train} />
      <Image src="/illustrations/hachiware.png" alt="" width={174} height={193} className={`${styles.passenger} ${styles.hachiware}`} />
      <Image src="/illustrations/chiikawa.png" alt="" width={174} height={186} className={`${styles.passenger} ${styles.chiikawa}`} />
      <Image src="/illustrations/usagi.png" alt="" width={174} height={239} className={`${styles.passenger} ${styles.usagi}`} />
    </div>
  );
}
