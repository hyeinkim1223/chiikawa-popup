// S02 · 지점 상세. 폴더 이름이 [slug] 라서 /popups/seoul-forest 와 /popups/busan 이 모두 이 파일로 온다
import { notFound } from "next/navigation";
import ActionBar from "../../../components/layout/ActionBar";
import BranchTitle from "../../../components/layout/BranchTitle";
import Entry from "../../../components/layout/Entry";
import Footer from "../../../components/layout/Footer";
import Header from "../../../components/layout/Header";
import Hours from "../../../components/layout/Hours";
import Poster from "../../../components/layout/Poster";
import Summary from "../../../components/layout/Summary";
import {
  TODAY,
  checkDate,
  formatDate,
  getBranch,
  getClosedDays,
  getPeriod,
  getSlugs,
  getState,
} from "../../../lib/popups";
import { isSavedBranch } from "../../../lib/saved";
import { savePlace, unsavePlace } from "../../me/saved/actions";
import styles from "./page.module.css";

// Next 에게 어떤 지점 주소가 있는지 미리 알려준다. 그러면 빌드할 때 페이지를 미리 만들어 둔다
export function generateStaticParams() {
  return getSlugs();
}

// 지점마다 다른 탭 제목. 이름이 generateMetadata 라서 Next 가 알아서 부른다
export async function generateMetadata({ params }) {
  // 주소에 적힌 지점 이름표 "busan" 을 꺼낸다
  const { slug } = await params;
  // 그 이름표를 가진 지점 하나를 찾는다
  const branch = getBranch(slug);

  // 없는 지점이면 탭 제목을 따로 정하지 않는다. layout.jsx 의 "팝업수첩" 이 그대로 나온다
  if (!branch) {
    return {};
  }

  // "별빛 마켓 부산점 | 팝업수첩" (앞의 지점 이름은 바뀐다)
  return { title: `${branch.name} | 팝업수첩` };
}

export default async function BranchPage({ params, searchParams }) {
  // 주소에 적힌 지점: /popups/busan 이면 slug 는 "busan"
  const { slug } = await params;
  const branch = getBranch(slug);

  // 없는 지점이면 '페이지를 찾을 수 없어요' 화면(not-found.jsx)을 띄운다
  if (!branch) {
    notFound();
  }

  // 주소의 ? 뒤에 적힌 값들이 담긴 상자. ?date=2026-12-19 면 date 는 "2026-12-19"
  const { date } = await searchParams;

  // 날짜가 없거나 이상하면 오늘로 바꾼다
  const day = checkDate(date);

  // 이미 저장한 지점이면 true
  const isSaved = isSavedBranch(slug);

  return (
    <>
      <Header />
      <main>
        <BranchTitle
          // 지점 이름
          name={branch.name}
          area={branch.area}
          place={branch.place}
          // "12월 19일 토요일". formatDate 에 고른 날짜를 넣으면 이 글자로 바꿔 준다
          date={formatDate(day)}
          state={getState(branch, day)}
          // 영업시간 "12:00–18:00"
          hours={branch.hours}
          entry={branch.entry}
        />

        <div className={styles.content}>
          {/* 왼쪽 칸 */}
          <div className={styles.column}>
            <Hours
              // 여는 기간 "2026. 12. 12 – 12. 20"
              period={getPeriod(branch)}
              hours={`매일 ${branch.hours}`}
              // 쉬는 날 "12월 16일 수요일"
              closedDay={getClosedDays(branch)}
            />
            <Poster
              name="별빛 마켓"
              // 기획사 "별빛 기획"
              organizer={branch.organizer}
              notice={branch.notice}
            />
          </div>

          {/* 오른쪽 칸 */}
          <div className={styles.column}>
            <Entry
              entry={branch.entry}
              // 입장 안내 글
              guide={branch.guide}
            />

            {/* 대기시간 기록이 있는 지점에서만 보여준다 */}
            {branch.wait && (
              <Summary
                // 평일 대기시간 10
                weekday={branch.wait.weekday}
                weekend={branch.wait.weekend}
                period={branch.wait.period}
                weekdayCount={branch.wait.weekdayCount}
                weekendCount={branch.wait.weekendCount}
                // 이 지점의 방문 인사이트 주소. 고른 날짜도 ?date= 로 같이 보낸다
                compare={`/popups/${slug}/insights?date=${day}`}
              />
            )}

            {/* 저장한 지점이면 해제하는 함수, 아니면 저장하는 함수 */}
            <form action={isSaved ? unsavePlace : savePlace} className={styles.save_bar}>
              {/* 숨은 칸: 어떤 지점인지 이름표를 같이 보낸다 */}
              <input type="hidden" name="slug" value={slug} />
              <ActionBar
                // 저장한 지점이면 "on", 아니면 "off"
                saveState={isSaved ? "on" : "off"}
                // 오늘 아직 문을 안 연 지점이면 구매 인증을 숨긴다
                canVerify={getState(branch, TODAY) !== "upcoming"}
              />
            </form>
          </div>
        </div>
      </main>
      <Footer />
      {/* 모바일에서 아래에 붙어 있는 저장 줄만큼 빈 자리 */}
      <div className={styles.bar_space} />
    </>
  );
}
