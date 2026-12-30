// 팝업 등록에서 서버가 하는 일. 이 파일의 함수는 브라우저가 아니라 서버에서 움직인다
"use server";

import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import { getDraft, getProblems, saveDraft, submitDraft, updateDraft } from "../../lib/drafts";

// 1단계 폼에 쓴 값을 한 상자에 모은다. 새로 만들 때와 고칠 때 같이 쓴다
// formData: 폼에 쓴 값이 이름표(name)별로 들어 있는 상자
function readSource(formData) {
  return {
    notice: formData.get("notice"),
    title: formData.get("title"),
    organizer: formData.get("organizer"),
    intro: formData.get("intro"),
    publisher: formData.get("publisher"),
    source: formData.get("source"),
    alt: formData.get("alt"),
  };
}

// Create: 새로 등록할 때 [다음]을 누르면 불린다
export async function createPopup(formData) {
  // 데이터베이스에 저장하고, 돌려받은 번호를 id 에 담는다
  const id = saveDraft(readSource(formData));

  // 내 기록 목록에 새로 생겼으니 그 화면을 새로 그리게 한다
  revalidatePath("/me/records");

  // 2단계 화면으로 보낸다. 주소는 "/submit/schedule?draft=번호" (번호는 바뀐다)
  redirect(`/submit/schedule?draft=${id}`);
}

// Update: 전에 적은 1단계 자료를 고치고 [다음]을 누르면 불린다
export async function updatePopup(formData) {
  // 숨은 칸에 넣어 보낸 초안 번호
  const id = formData.get("id");

  // 그 번호의 초안을 고친 값으로 바꾼다. 없는 번호면 '페이지를 찾을 수 없어요' 화면
  if (!updateDraft(id, readSource(formData))) {
    notFound();
  }

  // 값이 바뀌었으니 아래 화면들을 새로 그리게 한다
  revalidatePath("/submit");
  revalidatePath("/submit/schedule");
  revalidatePath("/submit/review");
  revalidatePath("/me/records");

  redirect(`/submit/schedule?draft=${id}`);
}

// 2단계에서 [공개 전 검토]를 누르면 불린다
export async function saveSchedule(formData) {
  const id = formData.get("id");

  const schedule = {
    start: formData.get("start"),
    end: formData.get("end"),
    region: formData.get("region"),
    // 지점명, 층과 위치
    store: formData.get("store"),
    place: formData.get("place"),
    weekday: formData.get("weekday"),
    weekend: formData.get("weekend"),
    closedDates: formData.get("closedDates"),
    entry: formData.get("entry"),
    link: formData.get("link"),
    interval: formData.get("interval"),
    queue: formData.get("queue"),
    guide: formData.get("guide"),
  };

  // 그 번호의 초안에 이어서 저장한다. 없는 번호면 '페이지를 찾을 수 없어요' 화면
  if (!updateDraft(id, schedule)) {
    notFound();
  }

  // Next 는 한 번 본 화면을 기억해 뒀다가 다시 보여준다. 값이 바뀌었으니 아래 화면들을 새로 그리게 한다
  revalidatePath("/submit/schedule");
  revalidatePath("/submit/review");
  revalidatePath("/me/records");

  // 3단계 화면으로 보낸다. 주소는 "/submit/review?draft=번호"
  redirect(`/submit/review?draft=${id}`);
}

// 3단계에서 [등록 요청]을 누르면 불린다
export async function submitPopup(formData) {
  const id = formData.get("id");
  const info = getDraft(id);

  if (!info) {
    notFound();
  }

  // 화면에서 버튼을 잠갔어도 서버에서 한 번 더 확인한다. 브라우저에서 온 값은 바꿔치기할 수 있기 때문이다
  // 공지와 같은지 체크했고, 빠진 칸이 없을 때만 등록한다
  if (formData.get("confirmed") === "yes" && getProblems(info).length === 0) {
    submitDraft(id);
    revalidatePath("/submit/schedule");
    revalidatePath("/submit/review");
    revalidatePath("/me/records");
  }

  // 3단계 화면으로 보낸다. 등록됐으면 그 화면이 '등록 요청 완료' 로 바뀐다
  redirect(`/submit/review?draft=${id}`);
}
