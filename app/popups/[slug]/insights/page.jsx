// S03 · 방문 인사이트. [slug] 폴더 안의 insights 폴더라서 주소가 /popups/busan/insights 가 된다
import { notFound } from "next/navigation";
import AsOf from "../../../../components/layout/AsOf";
import Comparison from "../../../../components/layout/Comparison";
import EmptyComparison from "../../../../components/layout/EmptyComparison";
import Footer from "../../../../components/layout/Footer";
import Header from "../../../../components/layout/Header";
import InsightsTitle from "../../../../components/layout/InsightsTitle";
import TabBar from "../../../../components/layout/TabBar";
import { checkDate, formatShortDate, getBranch, getSlugs } from "../../../../lib/popups";
import styles from "./page.module.css";

// 어떤 지점 주소가 있는지 Next 에게 미리 알려준다
export function generateStaticParams() {
  return getSlugs();
}

export const metadata = {
  title: "방문 인사이트 | 팝업수첩",
};

export default async function InsightsPage({ params, searchParams }) {
  // 바깥 폴더 [slug] 의 값도 여기서 똑같이 꺼낼 수 있다
  const { slug } = await params;

  // 이름표(slug)로 지점 하나를 찾는다
  const branch = getBranch(slug);

  if (!branch) {
    // '페이지를 찾을 수 없어요' 화면을 띄운다
    notFound();
  }

  const { date } = await searchParams;

  // 날짜가 없거나 이상하면 오늘로 바꾼다
  const day = checkDate(date);

  // 지점 상세 주소. 고른 날짜를 ?date= 로 같이 보낸다
  const branchHref = `/popups/${slug}?date=${day}`;

  return (
    <>
      <Header />
      <main>
        <InsightsTitle name={branch.name} date={formatShortDate(day)} branch={branchHref} />

        <div className={styles.content}>
          {/* 대기시간 기록이 있으면 비교 화면, 없으면 '기록이 없어요' */}
          {branch.wait ? (
            <>
              <Comparison
                period={branch.wait.longPeriod}
                // 중앙값과 건수를 한 묶음(객체)으로 보낸다
                weekday={{ median: branch.wait.weekday, count: branch.wait.weekdayCount }}
                weekend={{ median: branch.wait.weekend, count: branch.wait.weekendCount }}
                // 시간대별 기록 목록
                slots={branch.wait.slots}
              />
              {/* 기획서 예시 시각으로 고정해 둔다 */}
              <AsOf time="2026. 12. 15. 14:00 KST" />
            </>
          ) : (
            <EmptyComparison branch={branchHref} />
          )}
        </div>
      </main>
      <Footer />
      <TabBar />
    </>
  );
}
