// 등록 2단계 · 기간 · 장소 · 영업시간. 적는 대로 아래 하늘색 운영표가 바뀐다
"use client";

import { useState } from "react";
import Choice from "../../../components/ui/Choice";
import Field from "../../../components/ui/Field";
import { getDays } from "../../../lib/popups";
import styles from "../page.module.css";

export default function ScheduleFields({ info }) {
  // 운영표를 그릴 때 필요한 값만 기억한다. 처음 값은 전에 저장한 값(info)
  const [start, setStart] = useState(info.start);
  const [end, setEnd] = useState(info.end);
  const [weekday, setWeekday] = useState(info.weekday);
  const [weekend, setWeekend] = useState(info.weekend);
  // 쉬는 날들. ["2026-12-23", "2026-12-25"] 처럼 여러 개가 들어간다. 저장된 "날짜,날짜" 글자를 쉼표로 잘라 목록으로 만든다
  const [closedDates, setClosedDates] = useState(info.closedDates.split(","));

  // 시작일부터 종료일까지 하루씩 담은 목록. 위의 값으로 계산하면 되니까 useState 를 안 쓴다
  // 한 칸: { date: "2026-12-26", label: "26 토", dateLabel: "12. 26 토", isWeekend: true }
  const days = getDays(start, end);

  // days 중에서 쉬는 날만 골라낸 목록. 기간을 바꿔서 빠진 날은 저절로 빠진다
  const closedDays = days.filter((day) => closedDates.includes(day.date));

  // 날짜를 누를 때: 목록에 있으면 빼고, 없으면 넣는다
  function toggleDay(date) {
    if (closedDates.includes(date)) {
      // 빼기: 이 날짜가 아닌 것만 남긴다
      setClosedDates(closedDates.filter((item) => item !== date));
    } else {
      // 넣기: 원래 있던 것들(...) 뒤에 이 날짜를 붙인 새 목록
      setClosedDates([...closedDates, date]);
    }
  }

  return (
    <>
      <div className={styles.row}>
        <Field className={styles.field} label="시작일" name="start" required type="date" value={start} onChange={(e) => setStart(e.target.value)} />
        <Field className={styles.field} label="종료일" name="end" required type="date" value={end} onChange={(e) => setEnd(e.target.value)} />
      </div>

      <div className={styles.row}>
        <Field className={styles.region} label="지역" name="region" defaultValue={info.region} required placeholder="대전" />
        <Field className={styles.store} label="지점명" name="store" defaultValue={info.store} required placeholder="대전점" />
        <Field className={styles.field} label="층과 위치" name="place" defaultValue={info.place} required placeholder="대전역 중앙홀 2층" />
      </div>

      <div className={styles.row}>
        <Field className={styles.field} label="월 – 금 영업시간" name="weekday" required placeholder="11:00 – 19:00" value={weekday} onChange={(e) => setWeekday(e.target.value)} />
        <Field className={styles.field} label="토 · 일 영업시간" name="weekend" required placeholder="10:00 – 20:00" value={weekend} onChange={(e) => setWeekend(e.target.value)} />
      </div>

      {/* 휴점일과 하늘색 운영표. 기간을 다 고르기 전에는 목록이 비어 있어서 안 보인다 */}
      {days.length > 0 && (
        <>
          <div className={styles.closed}>
            <p className={styles.closed_text}>
              휴점일{" "}
              {closedDays.length === 0 ? "없음 (아래에서 쉬는 날을 누르세요)" : closedDays.map((day) => day.dateLabel).join(", ")}
            </p>
            {/* 누르면 쉬는 날 목록을 비운다 */}
            <Choice className={styles.closed_reset} onClick={() => setClosedDates([])}>
              모두 해제
            </Choice>
          </div>

          <div className={styles.table}>
            <div className={styles.table_head}>
              <p className={styles.table_title}>
                {days.length}일 중 {days.length - closedDays.length}일 운영
              </p>
              <p className={styles.table_month}>
                {start.slice(0, 4)}년 {Number(start.slice(5, 7))}월
              </p>
            </div>
            <ul className={styles.days}>
              {days.map((day) => {
                // 이 날이 쉬는 날 목록에 들어 있으면 true
                const isClosed = closedDates.includes(day.date);
                // 주말이면 주말 영업시간, 아니면 평일 영업시간
                const hours = day.isWeekend ? weekend : weekday;

                return (
                  <li key={day.date}>
                    {/* 누르면 이 날을 휴점으로, 다시 누르면 운영으로 */}
                    <button type="button" className={styles.day} aria-pressed={isClosed} onClick={() => toggleDay(day.date)}>
                      <span className={styles.day_label}>{day.label}</span>
                      {/* 쉬는 날이면 "휴점", 아니면 영업시간 */}
                      <span className={isClosed ? styles.day_closed : styles.day_hours}>{isClosed ? "휴점" : hours}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </>
      )}

      {/* 숨은 칸: 쉬는 날을 "2026-12-23,2026-12-25" 처럼 한 줄로 이어서 보낸다 */}
      <input type="hidden" name="closedDates" value={closedDays.map((day) => day.date).join(",")} />
    </>
  );
}
