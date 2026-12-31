// S03 · 방문 인사이트를 불러오는 동안 보이는 화면
import Footer from "../../../../components/layout/Footer";
import Header from "../../../../components/layout/Header";
import Skeleton from "../../../../components/layout/Skeleton";
import TabBar from "../../../../components/layout/TabBar";
import styles from "../../../page.module.css";

export default function Loading() {
  return (
    <>
      <Header />
      <main className={styles.loading}>
        <Skeleton />
      </main>
      <Footer />
      <TabBar />
    </>
  );
}
