// S07 · 내 기록. 내가 등록한 팝업을 데이터베이스에서 꺼내 목록으로 보여준다
import Link from "next/link";
import { connection } from "next/server";
import Footer from "../../../components/layout/Footer";
import Header from "../../../components/layout/Header";
import TabBar from "../../../components/layout/TabBar";
import StatusTag from "../../../components/ui/StatusTag";
import { getRecords } from "../../../lib/drafts";
import styles from "./page.module.css";
import Station from "./Station";

export const metadata = {
  title: "내 기록 | 팝업수첩",
};

// "2026-12-30T02:12:13.328Z" → "12.30  11:12" (한국 시간)
function formatTime(savedAt) {
  // 세계 표준시에 9시간을 더하면 한국 시간이다
  const korea = new Date(Date.parse(savedAt) + 9 * 60 * 60 * 1000).toISOString();
  return `${korea.slice(5, 10).replace("-", ".")}  ${korea.slice(11, 16)}`;
}

export default async function RecordsPage() {
  // 화면을 미리 만들어 두지 말고, 누가 들어올 때마다 새로 만들라고 Next 에게 알린다
  await connection();

  // 데이터베이스에서 기록 목록을 꺼내 온다
  // 한 칸: { id: "b1ad...", title: "안녕하세요", store: "대구점", status: "pending", savedAt: "2026-..." }
  const records = getRecords();

  return (
    <>
      <Header />
      <main>
        <Station title="내 기록" />
        <section className={styles.records}>
          <p className={styles.meta}>최근 변경순 · {records.length}건 · 한국 시간</p>

          {/* 기록이 하나도 없을 때 */}
          {records.length === 0 && (
            <p className={styles.empty}>
              아직 기록이 없어요. <Link href="/submit" className={styles.empty_link}>팝업 등록하기</Link>
            </p>
          )}

          <ul>
            {/* 기록 하나에 한 줄씩 그린다 */}
            {records.map((record) => (
              <li key={record.id} className={styles.record}>
                <StatusTag state={record.status} className={styles.status} />
                <p className={styles.kind}>팝업 등록</p>
                <p className={styles.time}>{formatTime(record.savedAt)}</p>
                <p className={styles.name}>
                  {record.title}
                  {/* 지점명은 2단계에서 적어서, 아직 없을 수 있다 */}
                  {record.store && ` · ${record.store}`}
                </p>
                {/* 초안이면 이어 쓰러 2단계로, 등록 요청했으면 결과를 보러 3단계로 간다 */}
                {record.status === "draft" ? (
                  <Link href={`/submit/schedule?draft=${record.id}`} className={styles.go}>이어 쓰기</Link>
                ) : (
                  <Link href={`/submit/review?draft=${record.id}`} className={styles.go}>결과 보기</Link>
                )}
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
      <TabBar />
    </>
  );
}
