// S01 · 메인 · 하루 일정과 검색. 지금은 기본 화면(12월 15일 선택)을 고정 값으로 조립만 한다
"use client";

import { useRouter } from "next/navigation";
import Filters from "../components/layout/Filters";
import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import Hero from "../components/layout/Hero";
import Listing from "../components/layout/Listing";
import TabBar from "../components/layout/TabBar";
import Week from "../components/layout/Week";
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

// 고른 날(15일)에 운영하는 지점 목록
const BRANCHES = [
  {
    id: "seoul-forest",
    state: "open",
    name: "별빛 마켓  서울숲점",
    area: "서울 성동구",
    hours: "11:00–19:00",
    entry: "현장 대기",
    insight: "/popups/star-market/insights",
  },
];

export default function Home() {
  const router = useRouter();

  // 날짜 칸을 누르면 주소에 그 날짜를 적는다: "/?date=2026-12-16"
  function handleSelect(date) {
    router.push(`/?date=${date}`);
  }

  return (
    <>
      <Header />
      <main>
        <Hero title="12월 팝업 일정" />
        <Week days={DAYS} today="2026-12-15" selected="2026-12-15" onSelect={handleSelect} />

        <div className={styles.content}>
          <Filters region="전체 지역" entry="전체 방식" />
          <Listing title="12월 15일 화요일" isToday list={BRANCHES} />
        </div>
      </main>
      <Footer />
      <TabBar />
    </>
  );
}
