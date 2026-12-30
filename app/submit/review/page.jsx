// S13 · 팝업 등록 3단계 · 공개 전 검토. 적은 내용을 공식 공지와 비교하고 등록을 요청한다
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "../../../components/layout/Footer";
import Header from "../../../components/layout/Header";
import TabBar from "../../../components/layout/TabBar";
import Notice from "../../../components/ui/Notice";
import StepStop from "../../../components/ui/StepStop";
import TrainScene from "../../../components/ui/TrainScene";
import { getDraft, getProblems } from "../../../lib/drafts";
import { getDays } from "../../../lib/popups";
import styles from "../page.module.css";
import ReviewForm from "./ReviewForm";

export const metadata = {
  title: "공개 전 검토 | 팝업수첩",
};

export default async function ReviewPage({ searchParams }) {
  // 주소의 ?draft= 뒤에 적힌 번호를 꺼낸다
  const { draft } = await searchParams;

  // 그 번호의 초안을 찾는다
  const info = typeof draft === "string" ? getDraft(draft) : undefined;

  if (!info) {
    notFound();
  }

  // 등록 요청까지 마쳤으면 true
  const isPending = info.status === "pending";

  // 덜 적은 칸 이름들. 다 적었으면 빈 목록
  const problems = getProblems(info);

  // 쉬는 날만 골라서 "12. 23 수, 12. 25 금" 처럼 잇는다
  const closedText = getDays(info.start, info.end)
    .filter((day) => info.closedDates.split(",").includes(day.date))
    .map((day) => day.dateLabel)
    .join(", ");

  // 화면에 한 줄씩 보여줄 [이름, 값]
  const rows = [
    ["기간", `${info.start} ~ ${info.end}`],
    ["휴점일", closedText || "없음"],
    ["장소", `${info.region} ${info.store} ${info.place}`],
    ["월 – 금", info.weekday],
    ["토 · 일", info.weekend],
    ["입장 방식", info.entry],
    // 고른 입장 방식의 안내만 값이 있고, 나머지는 빈 글자다
    ["입장 안내", info.link ? `${info.link} (${info.interval}분 간격)` : info.queue || info.guide],
    ["포스터 제공", info.publisher],
    ["포스터 원문", info.source],
    ["대체 문구", info.alt],
  ];

  return (
    <>
      <Header />
      <main className={styles.submit}>
        <div className={styles.progress}>
          <div className={styles.steps}>
            <StepStop state="done" step={1} label="자료 완료" className={styles.step} />
            <span className={styles.line} aria-hidden="true" />
            <StepStop state="done" step={2} label="운영 정보" className={styles.step} />
            <span className={styles.line} aria-hidden="true" />
            <StepStop state={isPending ? "done" : "current"} step={3} label="공개 전 검토" className={styles.step} />
          </div>
        </div>

        {/* 등록 요청을 마쳤을 때 */}
        {isPending && (
          <Notice
            state="success"
            className={styles.result}
            title="등록 요청을 보냈어요"
            message={`접수번호 ${info.id.slice(0, 8)} · 검토 대기 중이에요. 확인이 끝나면 일정에 공개돼요.`}
          />
        )}

        {/* 아직 요청 전인데 덜 적은 칸이 있을 때 */}
        {!isPending && problems.length > 0 && (
          <Notice
            state="error"
            className={styles.result}
            title="다시 확인할 칸이 있어요"
            message={problems.join(", ")}
          />
        )}

        <div className={styles.body}>
          <section className={styles.source}>
            <h1 className={styles.title}>공개 전 검토</h1>
            <div className={styles.board}>
              <p className={styles.board_name}>{info.title}</p>
              <TrainScene />
            </div>
            <p className={styles.source_name}>
              {info.title} / {info.organizer}
            </p>
            {info.intro && <p className={styles.meta}>{info.intro}</p>}
            {/* 공지를 새 탭으로 열어서 오른쪽 내용과 비교한다 */}
            {info.notice.startsWith("https://") && (
              <a className={styles.source_link} href={info.notice} target="_blank" rel="noreferrer">
                공식 공지 열기
              </a>
            )}
          </section>

          <section className={styles.schedule}>
            <h2 className={styles.entry_title}>이렇게 공개돼요</h2>
            <dl>
              {rows.map(([name, value]) => (
                <div key={name} className={styles.review_row}>
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <div className={styles.actions}>
          {isPending ? (
            <Link className={styles.edit_link} href="/">일정 보러 가기</Link>
          ) : (
            <>
              <Link className={styles.edit_link} href={`/submit/schedule?draft=${draft}`}>이전 · 운영 정보</Link>
              {/* key: 내용을 고쳐서 다시 저장하면 체크가 풀린다. 바뀐 내용을 다시 비교해야 해서 */}
              <ReviewForm key={info.savedAt} id={draft} isLocked={problems.length > 0} />
            </>
          )}
        </div>
      </main>
      <Footer />
      <TabBar />
    </>
  );
}
