// Problem · 페이지를 못 찾았거나 문제가 났을 때 가운데 안내
// 그림 ©ナガノ/ちいかわ製作委員会 · https://www.anime-chiikawa.jp/
import Image from "next/image";
import styles from "./Problem.module.css";

// title: 큰 제목, text: 아래 안내 글. 안 주면 '페이지를 찾을 수 없어요' 안내
export default function Problem({ title = "페이지를 찾을 수 없어요", text = "주소를 확인해 주세요." }) {
  return (
    <section className={styles.problem}>
      <Image src="/illustrations/station-clock.png" alt="" width={528} height={640} className={styles.clock} />
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.text}>{text}</p>
    </section>
  );
}
