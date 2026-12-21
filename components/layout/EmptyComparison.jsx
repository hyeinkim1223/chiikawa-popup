// P/EmptyComparison · M/EmptyComparison · 방문 인사이트 기록이 하나도 없을 때
// 그림 ©ナガノ/ちいかわ製作委員会 · https://www.anime-chiikawa.jp/
import Image from "next/image";
import NavItem from "../ui/NavItem";
import styles from "./EmptyComparison.module.css";

// branch: 지점 상세 주소
export default function EmptyComparison({ branch }) {
  return (
    <section className={styles.empty_comparison}>
      <Image src="/illustrations/station-clock.png" alt="" width={528} height={640} className={styles.clock} />
      <h2 className={styles.title}>기록이 없어요</h2>
      <p className={styles.text}>승인된 방문 기록을 기다리고 있어요.</p>
      <NavItem href={branch} className={styles.back}>지점 보기</NavItem>
    </section>
  );
}
