// 저장한 지점을 데이터베이스에 넣고 · 꺼내고 · 지우는 함수
// shortcut: 로그인이 없어서 모두가 같은 목록을 본다. 로그인(F04)을 만들면 회원 번호를 같이 적는다
import { openDb } from "./drafts";
import { getBranch } from "./popups";

// Create: 지점을 저장한다. 이미 저장한 지점이면 그대로 둔다
export function addSaved(slug) {
  openDb().prepare("INSERT OR IGNORE INTO saved (slug, savedAt) VALUES (?, ?)").run(slug, new Date().toISOString());
}

// Read: 저장한 지점 목록. 마지막에 저장한 것이 맨 위로 온다
export function getSaved() {
  const rows = openDb().prepare("SELECT slug FROM saved ORDER BY savedAt DESC").all();
  // 이름표(slug)로 지점을 찾는다. 이제 없는 지점은 뺀다
  return rows.map((row) => getBranch(row.slug)).filter(Boolean);
}

// Read: 저장한 지점이면 true
export function isSavedBranch(slug) {
  return openDb().prepare("SELECT slug FROM saved WHERE slug = ?").get(slug) !== undefined;
}

// Delete: 저장한 지점 하나를 지운다. WHERE 가 없으면 전부 지워지니 꼭 적는다
export function removeSaved(slug) {
  openDb().prepare("DELETE FROM saved WHERE slug = ?").run(slug);
}
