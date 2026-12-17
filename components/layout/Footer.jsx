// P/Footer · M/Footer · 맨 아래 꼬리말
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>
          {/* 모바일에서는 앞부분 '팝업수첩 / 치이카와' 를 숨긴다 */}
          <span className={styles.pc_only}>
            팝업수첩<span className={styles.sep}>/</span>치이카와{" "}
          </span>
          비공식 연습 서비스<span className={styles.sep}>·</span>연습용 데이터
        </p>
        <p className={styles.copyright}>©ナガノ/ちいかわ製作委員会</p>
        {/* 다른 사이트라 Link 대신 a, 새 탭으로 연다 */}
        <a href="https://www.anime-chiikawa.jp/" target="_blank" rel="noreferrer" className={styles.link}>
          www.anime-chiikawa.jp
        </a>
      </div>
    </footer>
  );
}
