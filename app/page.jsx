// S01 · 메인 · 하루 일정과 검색. 고른 날짜와 검색어는 주소(?date=&q=)에 적어 둔다
"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import FilterPanel from "../components/layout/FilterPanel";
import Filters from "../components/layout/Filters";
import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import Hero from "../components/layout/Hero";
import Listing from "../components/layout/Listing";
import Scrim from "../components/layout/Scrim";
import TabBar from "../components/layout/TabBar";
import Week from "../components/layout/Week";
import Notice from "../components/ui/Notice";
import { getBranches, TODAY } from "../lib/popups";
import styles from "./page.module.css";

// 이번 주 7칸. count: 그날 운영하는 지점 수
const DAYS = [
  { date: "2026-12-14", day: 14, weekday: "월", count: 1 },
  { date: "2026-12-15", day: 15, weekday: "화", count: 1 },
  { date: "2026-12-16", day: 16, weekday: "수", count: 0 },
  { date: "2026-12-17", day: 17, weekday: "목", count: 1 },
  { date: "2026-12-18", day: 18, weekday: "금", count: 1 },
  { date: "2026-12-19", day: 19, weekday: "토", count: 2 },
  { date: "2026-12-20", day: 20, weekday: "일", count: 2 },
];

export default function Home() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // 주소에 적힌 날짜. 없으면 오늘
  const selected = searchParams.get("date") ?? TODAY;

  // 고른 날짜의 칸. 이상한 주소라 못 찾으면 오늘 칸
  const day = DAYS.find((item) => item.date === selected) ?? DAYS[1];

  // 주소에 적힌 검색어. 없으면 빈 글자
  const q = searchParams.get("q") ?? "";

  // 주소에 적힌 지역. 없으면 "전체"
  const savedRegion = searchParams.get("region") ?? "전체";

  // 주소에 적힌 입장 방식. 없으면 빈 글자
  const savedEntry = searchParams.get("entry") ?? "";

  // 왼쪽 지역 버튼에 보여줄 글자. 적용된 지역이 "전체"면 "전체 지역", 아니면 그 지역 이름
  const regionLabel = savedRegion === "전체" ? "전체 지역" : savedRegion;

  // 왼쪽 입장 방식 버튼에 보여줄 글자. 적용된 게 없으면 "전체 방식", 있으면 그 입장 방식
  const entryLabel = savedEntry === "" ? "전체 방식" : savedEntry;

  // 고른 날짜 · 검색어 · 지역 · 입장 방식에 모두 맞는 지점들
  const list = getBranches(day.date, q, savedRegion, savedEntry);

  // list 에서 쉬는 지점(state 가 "closed") 하나. 없으면 undefined
  const closed = list.find((item) => item.state === "closed");

  // 검색칸에 쓰고 있는 글자. [조건 적용]을 눌러야 주소에 적힌다
  const [keyword, setKeyword] = useState(q);

  // 필터 창이 열렸는지 기억하는 상태. 열림 true / 닫힘 false, 처음에는 닫혀 있다
  const [isOpen, setIsOpen] = useState(false);

  // 창에서 고른 지역. 처음에는 "전체"
  const [region, setRegion] = useState("전체");

  // 창에서 고른 입장 방식 entry. 처음에는 아무것도 안 골라서 빈 글자
  const [entry, setEntry] = useState("");

  // 지금 주소의 조건은 그대로 두고, 받은 것만 바꿔서 주소에 적는다. moveTo({ q: "부산" }) 이면 검색어만 바뀐다
  function moveTo(changes) {
    const next = new URLSearchParams(searchParams);
    Object.entries(changes).forEach(([name, value]) => next.set(name, value));
    router.push(`/?${next}`);
  }

  // 날짜를 누르면 날짜만 바꾼다
  function handleSelect(date) {
    moveTo({ date });
  }

  // [조건 적용]을 누르면 검색어만 바꾼다. trim: 앞뒤 빈칸 지우기
  function handleApply() {
    moveTo({ q: keyword.trim() });
  }

  // [초기화]를 누르면 검색칸을 비우고, 주소의 검색어 · 지역 · 입장 방식을 처음으로 되돌린다. 날짜는 그대로 둔다
  function handleReset() {
    setKeyword("");
    moveTo({ q: "", region: "전체", entry: "" });
  }

  // 전체 지역 · 전체 방식 · (모바일) 필터 버튼을 누를 때
  function handleOpen() {
    // 창에서 고른 지역을, 주소에 적힌 지역으로 맞춘다
    setRegion(savedRegion);
    // 창에서 고른 입장 방식을, 주소에 적힌 입장 방식으로 맞춘다
    setEntry(savedEntry);
    // 필터 창을 연다
    setIsOpen(true);
  }

  // [닫기]나 창 바깥 어두운 곳을 누를 때
  function handleClose() {
    // 필터 창을 닫는다
    setIsOpen(false);
  }

  // 창 안의 [초기화]를 누를 때. 창은 그대로 열려 있고, 고른 것만 처음으로 돌아간다
  function handleFilterReset() {
    // 고른 지역을 처음 값으로 되돌린다
    setRegion("전체");
    // 고른 입장 방식을 처음 값으로 되돌린다
    setEntry("");
  }

  // 창 안의 [조건 적용]을 누를 때
  function handleFilterApply() {
    // 창에서 고른 지역과 입장 방식을 주소에 적는다
    moveTo({ region: region, entry: entry });
    // 창을 닫는다
    setIsOpen(false);
  }

  return (
    <>
      <Header />
      <main>
        <Hero title="12월 팝업 일정" />
        <Week days={DAYS} today={TODAY} selected={day.date} onSelect={handleSelect} />

        <div className={styles.content}>
          <Filters
            region={regionLabel}
            entry={entryLabel}
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onOpenFilters={handleOpen}
            onRegion={handleOpen}
            onEntry={handleOpen}
            onApply={handleApply}
            onReset={handleReset}
          />
          <Listing
            title={`12월 ${day.day}일 ${day.weekday}요일`}
            date={day.date}
            isToday={TODAY === day.date}
            list={list}
          />

          {/* 쉬는 지점이 있을 때만 노란 상자를 보여준다 */}
          {closed && (
            <Notice
              state="empty"
              // "16일은 정기 휴점이에요" (숫자는 고른 날짜에 따라 바뀐다)
              title={`${day.day}일은 정기 휴점이에요`}
              // "17일 목요일 11시에 다시 열어요." ("17일 목요일 11시" 는 쉬는 지점의 reopenTime 에 들어 있다)
              message={`${closed.reopenTime}에 다시 열어요.`}
              className={styles.notice}
            />
          )}

          {/* 조건에 맞는 지점이 하나도 없을 때만 안내를 보여준다 */}
          {list.length === 0 && (
            <Notice
              state="empty"
              title="검색 결과 없음"
              message="날짜를 바꾸거나 조건을 해제하세요"
              className={styles.notice}
            />
          )}
        </div>
      </main>
      <Footer />
      <TabBar />

      {/* 필터 창이 열려 있을 때만 보여준다 */}
      {isOpen && (
        <div className={styles.modal} role="dialog" aria-modal="true" aria-label="지역과 입장 방식">
          <Scrim onClose={handleClose} />
          <div className={styles.panel}>
            <FilterPanel
              // 지금 고른 지역. 이 버튼이 분홍색이 된다
              region={region}
              // 지역을 누르면 부르는 함수. FilterPanel 이 누른 글자("서울")를 넣어서 부른다
              onRegion={setRegion}
              // 지금 고른 입장 방식
              entry={entry}
              // 입장 방식을 누르면 부르는 함수
              onEntry={setEntry}
              onClose={handleClose}
              // [초기화]를 누르면 부르는 함수
              onReset={handleFilterReset}
              // [조건 적용]을 누르면 부르는 함수
              onApply={handleFilterApply}
            />
          </div>
        </div>
      )}
    </>
  );
}
