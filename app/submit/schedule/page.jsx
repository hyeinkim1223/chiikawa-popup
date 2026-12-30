// S12 · 팝업 등록 2단계 · 운영 정보. 언제, 어디서 하는지 적는다
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import Footer from "../../../components/layout/Footer";
import Header from "../../../components/layout/Header";
import TabBar from "../../../components/layout/TabBar";
import Button from "../../../components/ui/Button";
import Choice from "../../../components/ui/Choice";
import DraftStatus from "../../../components/ui/DraftStatus";
import StepStop from "../../../components/ui/StepStop";
import TrainScene from "../../../components/ui/TrainScene";
import { getDraft } from "../../../lib/drafts";
import { saveSchedule } from "../actions";
import styles from "../page.module.css";
import EntryFields from "./EntryFields";
import ScheduleFields from "./ScheduleFields";

export const metadata = {
  title: "운영 정보 | 팝업수첩",
};

export default async function SchedulePage({ searchParams }) {
  // 주소의 ?draft= 뒤에 적힌 번호를 꺼낸다
  const { draft } = await searchParams;

  // 그 번호로 저장해 둔 자료를 데이터베이스에서 찾는다. 번호가 없으면 undefined
  const info = typeof draft === "string" ? getDraft(draft) : undefined;

  // 없는 번호면 '페이지를 찾을 수 없어요' 화면
  if (!info) {
    notFound();
  }

  // 이미 등록 요청한 자료는 고칠 수 없으니 3단계 화면으로 보낸다
  if (info.status === "pending") {
    redirect(`/submit/review?draft=${draft}`);
  }

  return (
    <>
      <Header />
      <main>
        {/* action: [공개 전 검토]를 누르면 서버에서 실행할 함수 */}
        {/* key: 저장할 때마다 savedAt 이 바뀌어서, 칸들이 새로 저장된 값으로 다시 그려진다 */}
        <form key={info.savedAt} className={styles.submit} action={saveSchedule}>
          {/* 숨은 칸: 화면에는 안 보이고, 초안 번호를 id 라는 이름표로 같이 보낸다 */}
          <input type="hidden" name="id" value={draft} />

          <div className={styles.progress}>
            <div className={styles.steps}>
              <StepStop state="done" step={1} label="자료 완료" className={styles.step} />
              <span className={styles.line} aria-hidden="true" />
              <StepStop state="current" step={2} label="운영 정보" className={styles.step} />
              <span className={styles.line} aria-hidden="true" />
              <StepStop state="next" step={3} label="공개 전 검토" className={styles.step} />
            </div>
            <div className={styles.draft}>
              <DraftStatus state="dirty" />
              <Choice className={styles.save}>임시 저장</Choice>
            </div>
          </div>

          <div className={styles.body}>
            {/* 왼쪽: 1단계에서 적은 자료를 보여준다 */}
            <section className={styles.source}>
              <h1 className={styles.title}>운영 정보</h1>
              <div className={styles.board}>
                <p className={styles.board_name}>{info.title}</p>
                <TrainScene />
              </div>
              <p className={styles.source_name}>
                {info.title} / {info.organizer}
              </p>
              {/* 소개는 안 적어도 되는 칸이라, 적었을 때만 보여준다 */}
              {info.intro && <p className={styles.meta}>{info.intro}</p>}
              <p className={styles.source_link}>{info.notice}</p>
              <p className={styles.source_credit}>포스터 제공 {info.publisher}</p>
              {/* 1단계로 돌아갈 주소. 번호(draft)를 같이 보내야 어떤 초안인지 안다 */}
              <Link href={`/submit?draft=${draft}`} className={`${styles.edit_link} ${styles.edit}`}>자료 수정</Link>
            </section>

            {/* 오른쪽: 여기서 새로 적는 칸 */}
            <section className={styles.schedule}>
              {/* 적거나 누르면 바뀌는 부분은 브라우저 파일로 따로 뺐다 */}
              {/* info: 전에 적은 값. 이전 단계로 돌아왔을 때 칸이 비지 않게 넘겨준다 */}
              <ScheduleFields info={info} />
              <EntryFields info={info} />
            </section>
          </div>

          <div className={styles.actions}>
            <Link href={`/submit?draft=${draft}`} className={`${styles.edit_link} ${styles.prev}`}>이전 · 자료</Link>
            <Button type="submit" className={styles.next}>공개 전 검토</Button>
          </div>
        </form>
      </main>
      <Footer />
      <TabBar />
    </>
  );
}
