// S01 · 메인 · 하루 일정과 검색. 고른 날짜와 검색어는 주소(?date=&q=)에 적어 둔다
"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Filters from "../components/layout/Filters";
import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import Hero from "../components/layout/Hero";
import Listing from "../components/layout/Listing";
import TabBar from "../components/layout/TabBar";
import Week from "../components/layout/Week";
import { getBranches } from "../lib/popups";
import styles from "./page.module.css";

// 오늘. 기획서 예시 날짜로 고정해 둔다
const TODAY = "2026-12-15";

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

  // 검색칸에 쓰고 있는 글자. [조건 적용]을 눌러야 주소에 적힌다
  const [keyword, setKeyword] = useState(q);

  // 주소에 날짜와 검색어를 적는다: "/?date=2026-12-19&q=부산"
  // encodeURIComponent: 검색어에 & 같은 글자가 있어도 주소가 안 깨지게 바꿔 준다
  function moveTo(date, word) {
    router.push(`/?date=${date}&q=${encodeURIComponent(word)}`);
  }

  // 날짜를 누르면 날짜만 바꾸고 검색어는 그대로 둔다
  function handleSelect(date) {
    moveTo(date, q);
  }

  // [조건 적용]을 누르면 날짜는 그대로 두고 검색어만 바꾼다. trim: 앞뒤 빈칸 지우기
  function handleApply() {
    moveTo(day.date, keyword.trim());
  }

  // [초기화]를 누르면 검색칸과 주소의 검색어를 둘 다 비운다. 날짜는 그대로 둔다
  function handleReset() {
    setKeyword("");
    moveTo(day.date, "");
  }

  return (
    <>
      <Header />
      <main>
        <Hero title="12월 팝업 일정" />
        <Week days={DAYS} today={TODAY} selected={day.date} onSelect={handleSelect} />

        <div className={styles.content}>
          <Filters
            region="전체 지역"
            entry="전체 방식"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onApply={handleApply}
            onReset={handleReset}
          />
          <Listing
            title={`12월 ${day.day}일 ${day.weekday}요일`}
            isToday={TODAY === day.date}
            list={getBranches(day.date, q)}
          />
        </div>
      </main>
      <Footer />
      <TabBar />
    </>
  );
}
