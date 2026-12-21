// Study · 이 화면에서 배우는 Next.js 단원 안내 노랑 카드
import styles from "./Study.module.css";

// lessons: 단원 번호 목록 ["L01", "L04"], text: 한 줄 설명 "검색 조건과 날짜 선택을 URL에서 읽습니다."
export default function Study({ lessons, text }) {
  return (
    <aside className={styles.study}>
      <p className={styles.title}>이 화면에서 배우는 Next.js</p>
      <p className={styles.lessons}>{lessons.join(" · ")}</p>
      <p className={styles.text}>{text}</p>
    </aside>
  );
}
