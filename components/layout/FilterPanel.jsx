// P/FilterPanel · M/FilterPanel · 지역과 입장 방식 고르기 (모바일 '필터' 버튼으로 연다)
import Button from "../ui/Button";
import Choice from "../ui/Choice";
import DialogHeader from "../ui/DialogHeader";
import styles from "./FilterPanel.module.css";

const REGIONS = ["전체", "서울", "부산"];
const ENTRIES = ["예약", "현장 대기", "자유 입장"];

// 고른 지역·입장 방식은 부모가 갖고, 누르면 고른 글자를 부모에게 보낸다
export default function FilterPanel({ region, entry, onRegion, onEntry, onClose, onReset, onApply }) {
  return (
    <section className={styles.filter_panel}>
      {/* header: 패널 넓이에 맞게 */}
      <DialogHeader title="지역과 입장 방식" onClose={onClose} className={styles.header} />

      <p className={styles.label}>지역</p>
      <div className={styles.options} role="group" aria-label="지역">
        {/* 지금 고른 지역이면 선택 모양 */}
        {REGIONS.map((item) => (
          <Choice key={item} className={styles.region} selected={item === region} onClick={()=> onRegion(item)}>
            {item}
          </Choice>
        ))}
      </div>

      <p className={styles.label}>입장 방식</p>
      <div className={styles.options} role="group" aria-label="입장 방식">
        {ENTRIES.map((item) => (
          <Choice key={item} className={styles.entry} selected={item === entry} onClick={() => onEntry(item)}>
            {item}
          </Choice>
        ))}
      </div>

      <div className={styles.actions}>
        <Choice className={styles.reset} onClick={onReset}>
          초기화
        </Choice>
        <Button className={styles.apply} onClick={onApply}>
          조건 적용
        </Button>
      </div>
    </section>
  );
}
