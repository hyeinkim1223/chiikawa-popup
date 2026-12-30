// S06 · 저장한 곳. 저장한 지점과 다음에 문 여는 날을 보여준다
import Link from "next/link";
import { connection } from "next/server";
import Footer from "../../../components/layout/Footer";
import Header from "../../../components/layout/Header";
import TabBar from "../../../components/layout/TabBar";
import SaveButton from "../../../components/ui/SaveButton";
import { getNextOpen } from "../../../lib/popups";
import { getSaved } from "../../../lib/saved";
import Station from "../records/Station";
import { unsavePlace } from "./actions";
import styles from "./page.module.css";

export const metadata = {
  title: "저장한 곳 | 팝업수첩",
};

export default async function SavedPage() {
  // 화면을 미리 만들어 두지 말고, 누가 들어올 때마다 새로 만들라고 Next 에게 알린다
  await connection();

  // 데이터베이스에서 저장한 지점 목록을 꺼내 온다
  // 한 칸: { id: "busan", name: "별빛 마켓  부산점", hours: "12:00–18:00", entry: "자유 입장", ... }
  const places = getSaved();

  return (
    <>
      <Header />
      <main>
        <Station title="저장한 곳" />
        <section className={styles.saved}>
          <div className={styles.head}>
            <h2 className={styles.count}>저장한 지점 {places.length}곳</h2>
            {/* 기획서 예시 시각으로 고정해 둔다 */}
            <p className={styles.meta}>12.15 화 19:30 KST</p>
          </div>

          {places.length === 0 && (
            <p className={styles.empty}>
              아직 저장한 곳이 없어요. <Link href="/" className={styles.empty_link}>일정 보러 가기</Link>
            </p>
          )}

          <ul>
            {places.map((place) => {
              // 다음에 문 여는 날: { date: "2026-12-19", label: "12.19 토", note: "19일 시작" }
              const next = getNextOpen(place);

              return (
                <li key={place.id} className={styles.place}>
                  <Link href={`/popups/${place.id}?date=${next.date}`} className={styles.name}>
                    {place.name}
                  </Link>
                  <div>
                    <p className={styles.open}>{next.label} · {place.hours}</p>
                    <p className={styles.meta}>{next.note && `${next.note} · `}{place.entry}</p>
                  </div>
                  {/* 버튼을 누르면 서버에서 실행할 함수 */}
                  <form action={unsavePlace}>
                    {/* 숨은 칸: 이 지점 하나의 이름표를 같이 보낸다 */}
                    <input type="hidden" name="slug" value={place.id} />
                    <SaveButton type="submit" state="on" className={styles.unsave} />
                  </form>
                </li>
              );
            })}
          </ul>
        </section>
      </main>
      <Footer />
      <TabBar />
    </>
  );
}
