// S11 · 팝업 등록 1단계 · 자료. 공식 공지에 적힌 내용을 옮겨 적는다
// /submit 이면 새로 등록, /submit?draft=번호 면 전에 적은 자료를 고친다
import { notFound, redirect } from "next/navigation";
import Footer from "../../components/layout/Footer";
import Header from "../../components/layout/Header";
import TabBar from "../../components/layout/TabBar";
import Button from "../../components/ui/Button";
import Choice from "../../components/ui/Choice";
import DraftStatus from "../../components/ui/DraftStatus";
import Evidence from "../../components/ui/Evidence";
import Field from "../../components/ui/Field";
import StepStop from "../../components/ui/StepStop";
import { getDraft } from "../../lib/drafts";
import { createPopup, updatePopup } from "./actions";
import styles from "./page.module.css";

// 브라우저 탭 제목 "팝업 등록 | 팝업수첩"
export const metadata = {
  title: "팝업 등록 | 팝업수첩",
};

export default async function SubmitPage({ searchParams }) {
  // 주소의 ?draft= 뒤에 적힌 번호를 꺼낸다. 새로 등록할 때는 없다
  const { draft } = await searchParams;

  // 번호가 있으면 그 초안을 찾는다. 새로 등록할 때는 undefined
  const info = typeof draft === "string" ? getDraft(draft) : undefined;

  // 번호는 적혀 있는데 그런 초안이 없으면 '페이지를 찾을 수 없어요' 화면
  if (draft && !info) {
    notFound();
  }

  // 이미 등록 요청한 자료는 고칠 수 없으니 3단계 화면으로 보낸다
  if (info?.status === "pending") {
    redirect(`/submit/review?draft=${draft}`);
  }

  return (
    <>
      <Header />
      {/* action: [다음]을 누르면 서버에서 실행할 함수. name: 서버로 보낼 때 칸마다 붙는 이름표. 서버는 이 이름으로 값을 꺼낸다 */}
      <main>
        {/* 고치는 중(info 가 있음)이면 updatePopup, 새로 등록하면 createPopup */}
        {/* key: 다른 초안으로 바뀌거나 저장하면 칸들이 새 값으로 다시 그려진다 */}
        <form key={info ? info.id + info.savedAt : "new"} className={styles.submit} action={info ? updatePopup : createPopup}>
          {/* 숨은 칸: 고칠 때만 초안 번호를 같이 보낸다 */}
          {info && <input type="hidden" name="id" value={info.id} />}

          <div className={styles.progress}>
            <div className={styles.steps}>
              <StepStop state="current" step={1} label="자료" className={styles.step} />
              <span className={styles.line} aria-hidden="true" />
              <StepStop state="next" step={2} label="운영 정보" className={styles.step} />
              <span className={styles.line} aria-hidden="true" />
              <StepStop state="next" step={3} label="공개 전 검토" className={styles.step} />
            </div>
            {/* 임시 저장은 나중에 연결한다 */}
            <div className={styles.draft}>
              <DraftStatus state="dirty" />
              <Choice className={styles.save}>임시 저장</Choice>
            </div>
          </div>

          <div className={styles.body}>
            {/* 왼쪽: 어떤 팝업인지 */}
            <section className={styles.info}>
              <div>
                <h1 className={styles.title}>어떤 팝업인가요?</h1>
                <p className={styles.guide}>공식 공지에 적힌 내용을 그대로 옮겨 주세요.</p>
              </div>

              {/* defaultValue: 칸에 처음 채워 둘 값. info?.notice 는 info 가 있을 때만 notice 를 꺼낸다 */}
              <Field className={styles.field} label="공식 공지 URL" name="notice" defaultValue={info?.notice} type="url" pattern="https://.+" title="https:// 로 시작하는 주소를 적어 주세요" required placeholder="https://" />
              <Field className={styles.field} label="행사명" name="title" defaultValue={info?.title} required placeholder="예시 겨울 산책"/>
              <Field className={styles.field} label="주최사" name="organizer" defaultValue={info?.organizer} required placeholder="공식 공지에 적힌 주최사" />
              <Field
                className={styles.field}
                label="소개  (선택)"
                name="intro"
                defaultValue={info?.intro}
                placeholder="어떤 행사인지 알려 주세요"
                maxLength={200}
                help="최대 200자"
              />

              <p className={styles.notice}>작성 중인 자료는 나만 볼 수 있어요. 심사를 거친 뒤 일정에 공개돼요.</p>
            </section>

            {/* 오른쪽: 포스터와 출처. 포스터 고르기는 나중에 연결한다 */}
            <section className={styles.poster}>
              <h2 className={styles.poster_title}>포스터와 출처</h2>
              <Evidence state="empty" label="포스터 샘플" className={styles.evidence} />
              <p className={styles.meta}>연습용 샘플만 선택할 수 있어요.</p>
              <Field className={styles.field} label="게시자" name="publisher" defaultValue={info?.publisher} required placeholder="포스터를 게시한 곳" />
              <Field className={styles.field} label="원문 URL" name="source" defaultValue={info?.source} type="url" pattern="https://.+" title="https:// 로 시작하는 주소를 적어 주세요" required placeholder="https://" />
              <Field className={styles.field} label="대체 문구" name="alt" defaultValue={info?.alt} required placeholder="그림의 핵심 내용을 적어 주세요" />
            </section>
          </div>

          <div className={styles.actions}>
            <p className={styles.meta}>자료를 모두 채우기 전에 임시 저장할 수 있어요.</p>
            <Button type="submit" className={styles.next}>다음 · 운영 정보</Button>
          </div>
        </form>
      </main>
      <Footer />
      <TabBar />
    </>
  );
}
