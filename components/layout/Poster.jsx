// P/Poster · M/Poster · 지점 상세 공지와 포스터. 하늘색 판 + 그림 출처 + 공지 원문 링크
import NavItem from "../ui/NavItem";
import TrainScene from "../ui/TrainScene";
import styles from "./Poster.module.css";

// name: 판에 쓸 이름 "별빛 마켓", organizer: 기획사 "별빛 기획", notice: 공지 원문 주소
export default function Poster({ name, organizer, notice }) {
  return (
    <section className={styles.poster}>
      <h2 className={styles.title}>공지와 포스터</h2>

      <figure className={styles.figure}>
        <div className={styles.board}>
          <p className={styles.name}>{name}</p>
          <TrainScene className={styles.train} />
        </div>
        <figcaption className={styles.credit}>
          팝업수첩 제작<span className={styles.sep}>·</span>연습용 포스터
        </figcaption>
      </figure>

      <NavItem href={notice} className={styles.notice}>
        {organizer}<span className={styles.sep}>·</span>공지 원문
      </NavItem>
    </section>
  );
}
