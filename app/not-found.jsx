// 없는 주소일 때 보이는 화면. 파일 이름이 not-found 라서 Next 가 알아서 이 화면을 띄운다
import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import Problem from "../components/layout/Problem";
import TabBar from "../components/layout/TabBar";
import styles from "./page.module.css";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className={styles.not_found}>
        <Problem />
      </main>
      <Footer />
      <TabBar />
    </>
  );
}
