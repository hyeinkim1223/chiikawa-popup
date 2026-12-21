// P/InsightSheet · M/InsightSheet · 방문 인사이트 옆 시트. 머리 + 지점 줄 + 아래에 넣을 내용(children)
import DialogHeader from "../ui/DialogHeader";
import styles from "./InsightSheet.module.css";

// name: 지점 이름 "별빛 마켓  서울숲점", date: 고른 날짜 "12월 15일"
// onClose: 닫기를 누를 때, onCopy: 주소 복사를 누를 때, children: 지점 줄 아래에 넣을 내용
export default function InsightSheet({ name, date, onClose, onCopy, children }) {
  return (
    <section className={styles.insight_sheet}>
      <DialogHeader title="방문 인사이트" onClose={onClose} className={styles.header} />

      <div className={styles.body}>
        <div className={styles.branch}>
          <div>
            <p className={styles.name}>{name}</p>
            <p className={styles.date}>{date} 선택</p>
          </div>
          <button type="button" className={styles.copy} onClick={onCopy}>
            주소 복사
          </button>
        </div>

        {children}
      </div>
    </section>
  );
}
