// P/InsightsTitle · M/InsightsTitle · 방문 인사이트 맨 위 제목. 지점 보기 · 주소 복사 + 고른 지점과 날짜
// 그림 ©ナガノ/ちいかわ製作委員会 · https://www.anime-chiikawa.jp/
import Image from "next/image";
import NavItem from "../ui/NavItem";
import styles from "./InsightsTitle.module.css";

// name: 지점 이름 "별빛 마켓  서울숲점", date: 고른 날짜 "12월 15일"
// branch: 지점 상세 주소, onCopy: 주소 복사를 누를 때
export default function InsightsTitle({ name, date, branch, onCopy }) {
  return (
    <section className={styles.insights_title}>
      <div className={styles.inner}>
        <div className={styles.nav}>
          <NavItem href={branch} className={styles.back}>지점 보기</NavItem>
          {/* 페이지 이동이 아니라 버튼. 실제 복사는 부모가 onCopy 에서 한다 */}
          <button type="button" className={styles.copy} onClick={onCopy}>
            주소 복사
          </button>
        </div>

        <h1 className={styles.title}>방문 인사이트</h1>
        <p className={styles.picked}>
          {name}<span className={styles.sep}>·</span>{date} 선택
        </p>

        <Image src="/illustrations/station-clock.png" alt="" width={528} height={640} className={styles.clock} />
      </div>
    </section>
  );
}
