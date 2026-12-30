// 팝업 등록 1·2·3단계를 불러오는 동안 보이는 화면. 파일 이름이 loading 이라서 Next 가 알아서 띄운다
import Footer from "../../components/layout/Footer";
import Header from "../../components/layout/Header";
import TabBar from "../../components/layout/TabBar";
import styles from "./page.module.css";

export default function Loading() {
  return (
    <>
      <Header />
      <main className={styles.submit}>
        <p role="status">자료를 불러오고 있어요.</p>
      </main>
      <Footer />
      <TabBar />
    </>
  );
}
