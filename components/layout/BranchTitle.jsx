// P/BranchTitle · M/BranchTitle · 지점 상세 맨 위 제목. 일정 보기 · 주소 복사 + 지점 이름 · 위치 · 오늘 운영
// 그림 ©ナガノ/ちいかわ製作委員会 · https://www.anime-chiikawa.jp/
import Image from "next/image";
import NavItem from "../ui/NavItem";
import styles from "./BranchTitle.module.css";

// 상태별 글자. 색은 CSS 에서 상태 이름과 같은 클래스로 정한다
const LABEL = {
  open: "영업 중",
  closed: "휴점",
  upcoming: "개장 전",
  ended: "운영 종료",
};

// name: "별빛 마켓  서울숲점", area: "서울 성동구", place: "1층 중앙홀", date: "12월 15일 화요일"
// state: "open" | "closed" | "upcoming" | "ended", hours: "11:00–19:00", entry: "현장 대기", onCopy: 주소 복사를 누를 때
export default function BranchTitle({ name, area, place, date, state, hours, entry, onCopy }) {
  return (
    <section className={styles.branch_title}>
      <div className={styles.inner}>
        <div className={styles.nav}>
          <NavItem href="/" className={styles.back}>일정 보기</NavItem>
          {/* 페이지 이동이 아니라 버튼. 실제 복사는 부모가 onCopy 에서 한다 */}
          <button type="button" className={styles.copy} onClick={onCopy}>
            주소 복사
          </button>
        </div>

        <h1 className={styles.name}>{name}</h1>
        <p className={styles.address}>
          {area}<span className={styles.sep}>·</span>{place}
        </p>

        <p className={styles.today}>
          <span className={styles.date}>{date}</span>
          <span className={`${styles.state} ${styles[state]}`}>{LABEL[state]}</span>
          <span className={styles.hours}>
            {hours}<span className={styles.sep}>·</span>{entry}
          </span>
        </p>

        <Image src="/illustrations/station-clock.png" alt="" width={528} height={640} className={styles.clock} />
      </div>
    </section>
  );
}
