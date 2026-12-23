// P/Listing · M/Listing · 고른 날짜의 지점 목록
import BranchRow from "../ui/BranchRow";
import styles from "./Listing.module.css";

// list 한 칸 모양: { id, state, name, area, hours, entry, insight }
// 쉬는 지점(state: "closed")은 reopenDate: "12월 17일", reopenDay: "17일" 도 갖고 있다
// date: 고른 날짜 "2026-12-19". 지점을 누르면 이 날짜를 상세 주소에 붙여 보낸다
// isToday: 고른 날짜가 오늘이면 앞에 "오늘 ·", 아니면 "운영" 을 붙인다
export default function Listing({ date, isToday, list, title }) {
  // 운영 중인 지점만 센다. 휴점·개장 전 줄은 목록에 보이지만 수에서 빠진다
  const count = list.filter((item) => item.state === "open").length;

  // '오늘 ·' 글자 덩어리
  const todayMark = (
    <>
      오늘<span className={styles.sep}>·</span>
    </>
  );

  return (
    <section className={styles.listing} aria-label="지점 목록">
      <div className={styles.head}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.count}>
          {isToday ? todayMark : "운영 "}
          {count}곳
        </p>
      </div>

      <ul className={styles.list}>
        {list.map((item) => (
          <li key={item.id} className={styles.item}>
            {/* row: 목록 안에서는 꽉 차고 바탕 없이 */}
            <BranchRow
              state={item.state}
              name={item.name}
              // "/popups/busan?date=2026-12-19" 같은 주소. 지점과 날짜는 바뀐다
              href={`/popups/${item.id}?date=${date}`}
              insight={item.insight}
              className={styles.row}
              info={
                item.state === "closed" ? (
                  <>
                    {/* PC: "정기 휴점 · 다음 운영일 12월 17일", 모바일: "휴점 · 17일 재개" */}
                    <span className={styles.pc_only}>정기 </span>
                    휴점
                    <span className={styles.sep}>·</span>
                    <span className={styles.pc_only}>다음 운영일 {item.reopenDate}</span>
                    <span className={styles.mobile_only}>{item.reopenDay} 재개</span>
                  </>
                ) : (
                  <>
                    {/* 모바일에서는 지역을 빼고 시간 · 입장 방식만 */}
                    <span className={styles.pc_only}>
                      {item.area}
                      <span className={styles.sep}>·</span>
                    </span>
                    {item.hours}
                    <span className={styles.sep}>·</span>
                    {item.entry}
                  </>
                )
              }
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
