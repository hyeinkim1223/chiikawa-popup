// 내 기록을 불러오는 동안 보이는 화면. 파일 이름이 loading 이라서 Next 가 알아서 띄운다
import Footer from "../../../components/layout/Footer";
import Header from "../../../components/layout/Header";
import TabBar from "../../../components/layout/TabBar";
import styles from "./page.module.css";
import Station from "./Station";

export default function Loading() {
  return (
    <>
      <Header />
      <main>
        <Station title="내 기록" />
        <p className={styles.records} role="status">기록을 불러오고 있어요.</p>
      </main>
      <Footer />
      <TabBar />
    </>
  );
}
