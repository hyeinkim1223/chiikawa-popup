// S12 · 팝업 등록 2단계 · 운영 정보. 지금은 1단계에서 저장한 값이 잘 넘어왔는지만 보여준다
import { notFound } from "next/navigation";
import Footer from "../../../components/layout/Footer";
import Header from "../../../components/layout/Header";
import TabBar from "../../../components/layout/TabBar";
import { getDraft } from "../../../lib/drafts";
import styles from "../page.module.css";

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

  return (
    <>
      <Header />
      <main className={styles.submit}>
        <h1 className={styles.title}>운영 정보</h1>
        <p>행사명: {info.title}</p>
        <p>주최사: {info.organizer}</p>
      </main>
      <Footer />
      <TabBar />
    </>
  );
}
