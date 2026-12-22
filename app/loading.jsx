// S01 · 불러오는 동안 보이는 화면. 머리말과 제목은 그대로 두고 나머지는 회색 자리로 채운다
import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import Hero from "../components/layout/Hero";
import Skeleton from "../components/layout/Skeleton";
import TabBar from "../components/layout/TabBar";
import styles from "./page.module.css";

export default function Loading() {
  return (
    <>
      <Header />
      <main>
        <Hero title="12월 팝업 일정" />
        <div className={styles.loading}>
          <Skeleton />
        </div>
      </main>
      <Footer />
      <TabBar />
    </>
  );
}
