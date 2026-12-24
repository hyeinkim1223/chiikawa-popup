// 팝업 등록에서 서버가 하는 일. 이 파일의 함수는 브라우저가 아니라 서버에서 움직인다
// 서버에서 움직이는 파일이라고 알리는 한 줄
"use server";

import { redirect } from "next/navigation";
import { saveDraft } from "../../lib/drafts";

// [다음]을 누르면 불린다. formData: 폼에 쓴 값이 이름표(name)별로 들어 있는 상자
export async function createPopup(formData) {
  // 폼에 쓴 값을 한 상자에 모은다
  const draft = {
    notice: formData.get("notice"),
    title: formData.get("title"),
    organizer: formData.get("organizer"),
    intro: formData.get("intro"),
    publisher: formData.get("publisher"),
    source: formData.get("source"),
    alt: formData.get("alt"),
  };

  // 데이터베이스에 저장하고, 돌려받은 번호를 id 에 담는다
  const id = saveDraft(draft);

  // 2단계 화면으로 보낸다. 주소는 "/submit/schedule?draft=번호" (번호는 바뀐다)
  redirect(`/submit/schedule?draft=${id}`);
}
