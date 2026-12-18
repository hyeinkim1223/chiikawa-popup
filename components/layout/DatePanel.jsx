// P/DatePanel · M/DatePanel · 방문 날짜 고르기 (Week 의 '날짜 선택'으로 연다)
import Button from "../ui/Button";
import Choice from "../ui/Choice";
import DialogHeader from "../ui/DialogHeader";
import Field from "../ui/Field";
import styles from "./DatePanel.module.css";

// date: "2026-12-19" 모양. 바꾸면 새 날짜 글자를 부모에게 보내고, 이 날짜 보기를 눌러야 적용된다
export default function DatePanel({ onClose, onCancel, onConfirm, onChangeDate, date }) {
  return (
    <section className={styles.date_panel}>
      {/* header: 패널 넓이에 맞게 */}
      <DialogHeader title="방문 날짜 선택" onClose={onClose} className={styles.header} />

      {/* type="date" 라 누르면 브라우저 달력이 뜬다. e.target.value 로 고른 날짜 글자만 꺼낸다 */}
      <Field
        className={styles.date}
        label={
          <>
            방문일<span className={styles.sep}>·</span>한국 시간
          </>
        }
        type="date"
        value={date}
        onChange={(e) => onChangeDate(e.target.value)}
      />

      <div className={styles.actions}>
        <Choice className={styles.cancel} onClick={onCancel}>
          취소
        </Choice>
        <Button className={styles.confirm} onClick={onConfirm}>
          이 날짜 보기
        </Button>
      </div>
    </section>
  );
}
