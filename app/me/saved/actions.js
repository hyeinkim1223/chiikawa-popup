// 지점을 저장하고 해제할 때 서버가 하는 일
"use server";

import { revalidatePath } from "next/cache";
import { notFound } from "next/navigation";
import { getBranch } from "../../../lib/popups";
import { addSaved, removeSaved } from "../../../lib/saved";

// [저장]을 누르면 불린다
export async function savePlace(formData) {
  // 숨은 칸에 넣어 보낸 지점 이름표 "busan"
  const slug = formData.get("slug");

  // 없는 지점은 저장하지 않는다
  if (!getBranch(slug)) {
    notFound();
  }

  addSaved(slug);

  // 저장한 곳 목록과 그 지점 상세 화면을 새로 그리게 한다
  revalidatePath("/me/saved");
  revalidatePath(`/popups/${slug}`);
}

// Delete: [저장 해제]를 누르면 불린다
export async function unsavePlace(formData) {
  // 숨은 칸에 넣어 보낸 지점 이름표를 꺼낸다
  const slug = formData.get("slug");

  // 데이터베이스에서 이 지점을 지운다
  removeSaved(slug);

  // 저장한 곳 목록과 그 지점 상세 화면을 새로 그리게 한다
  revalidatePath("/me/saved");
  revalidatePath(`/popups/${slug}`);
}
