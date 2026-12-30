// 등록 2단계 · 입장 방식. 고른 방식에 맞는 칸만 보여준다
// 브라우저에서 움직이는 파일이라고 알리는 한 줄
"use client";

import { useState } from "react";
import Choice from "../../../components/ui/Choice";
import Field from "../../../components/ui/Field";
import styles from "../page.module.css";

const ENTRIES = ["예약", "현장 대기", "자유 입장"];

export default function EntryFields({ info }) {
  // 고른 입장 방식. 처음 값은 전에 저장한 방식이고, 없으면 빈 글자
  const [entry, setEntry] = useState(info.entry);

  return (
    <>
      <h2 className={styles.entry_title}>입장 방식</h2>

      <div className={styles.entries} role="group" aria-label="입장 방식">
        {/* selected: 이 버튼이 지금 고른 방식이면 true. onClick: 누르면 이 버튼의 방식으로 바꾼다 */}
        {ENTRIES.map((item) => (
          <Choice key={item} className={styles.entry} selected={entry === item} onClick={() => setEntry(item)}>
            {item}
          </Choice>
        ))}
      </div>

      {/* 숨은 칸: 버튼은 값을 안 보내서, 고른 방식을 여기에 담아 보낸다 */}
      <input type="hidden" name="entry" value={entry} />

      {entry === "" && <p className={styles.meta}>입장 방식을 고르면 필요한 항목이 열려요.</p>}

      {entry === "예약" && (
        <div className={styles.row}>
          <Field className={styles.field} label="예약 URL" name="link" defaultValue={info.link} required type="url" pattern="https://.+" title="https:// 로 시작하는 주소를 적어 주세요" placeholder="https://" />
          <Field className={styles.interval} label="회차 간격 (분)" name="interval" defaultValue={info.interval} required type="number" min={1} placeholder="30" />
        </div>
      )}

      {entry === "현장 대기" && (
        <Field className={styles.field} label="접수 방법" name="queue" defaultValue={info.queue} required placeholder="입구에서 번호표를 받아 주세요" />
      )}

      {entry === "자유 입장" && (
        <Field className={styles.field} label="현장 안내" name="guide" defaultValue={info.guide} required placeholder="기다리지 않고 바로 들어갈 수 있어요" />
      )}
    </>
  );
}
