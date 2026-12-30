// 등록 3단계 · 공지 확인 체크와 [등록 요청] 버튼
// 브라우저에서 움직이는 파일이라고 알리는 한 줄
"use client";

import { useState } from "react";
import Button from "../../../components/ui/Button";
import Confirm from "../../../components/ui/Confirm";
import { submitPopup } from "../actions";
import styles from "../page.module.css";

// id: 초안 번호, isLocked: 덜 적은 칸이 있으면 true
export default function ReviewForm({ id, isLocked }) {
  // 공지와 같은지 체크했으면 true
  const [checked, setChecked] = useState(false);

  return (
    // 버튼을 누르면 서버에서 실행할 함수
    <form className={styles.review_form} action={submitPopup}>
      {/* 숨은 칸: 초안 번호와 체크했는지를 같이 보낸다 */}
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="confirmed" value={checked ? "yes" : ""} />

      <Confirm
        label="공식 공지와 같은지 확인했어요"
        checked={checked}
        disabled={isLocked}
        onChange={(e) => setChecked(e.target.checked)}
      />
      {/* 체크하기 전에는 못 누른다 */}
      <Button type="submit" className={styles.next} disabled={!checked}>등록 요청</Button>
    </form>
  );
}
