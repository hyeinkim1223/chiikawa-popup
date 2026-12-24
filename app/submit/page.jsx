// S11 · 팝업 등록 1단계 · 자료. 공식 공지에 적힌 내용을 옮겨 적는다
import Footer from "../../components/layout/Footer";
import Header from "../../components/layout/Header";
import TabBar from "../../components/layout/TabBar";
import Button from "../../components/ui/Button";
import Choice from "../../components/ui/Choice";
import DraftStatus from "../../components/ui/DraftStatus";
import Evidence from "../../components/ui/Evidence";
import Field from "../../components/ui/Field";
import StepStop from "../../components/ui/StepStop";
import { createPopup } from "./actions";
import styles from "./page.module.css";

// 브라우저 탭 제목 "팝업 등록 | 팝업수첩". 항상 같은 글자다
export const metadata = {
  title: "팝업 등록 | 팝업수첩",
};

export default function SubmitPage() {
  return (
    <>
      <Header />
      {/* action: [다음]을 누르면 서버에서 실행할 함수. name: 서버로 보낼 때 칸마다 붙는 이름표. 서버는 이 이름으로 값을 꺼낸다 */}
      <main>
        <form className={styles.submit} action={createPopup}>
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

              <Field className={styles.field} label="공식 공지 URL" name="notice" type="url" placeholder="https://" />
              {/* 행사명 칸. 이름표는 title, 흐린 글자는 "예시 겨울 산책" */}
              <Field className={styles.field} label="행사명" name="title" placeholder="예시 겨울 산책"/>
              {/* 주최사 칸. 이름표는 organizer, 흐린 글자는 "공식 공지에 적힌 주최사" */}
              <Field className={styles.field} label="주최사" name="organizer" placeholder="공식 공지에 적힌 주최사" />
              <Field
                className={styles.field}
                label="소개  (선택)"
                name="intro"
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
              <Field className={styles.field} label="게시자" name="publisher" placeholder="포스터를 게시한 곳" />
              <Field className={styles.field} label="원문 URL" name="source" type="url" placeholder="https://" />
              <Field className={styles.field} label="대체 문구" name="alt" placeholder="그림의 핵심 내용을 적어 주세요" />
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
