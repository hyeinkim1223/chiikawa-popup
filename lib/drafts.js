// 등록하다 만 자료(초안)를 저장하고 꺼내는 함수. 진짜 데이터베이스(SQLite) 파일 data/popups.db 에 적는다
import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

let db;

// 처음 쓸 때 한 번만 파일을 열고, 표가 없으면 만든다
function openDb() {
  if (!db) {
    mkdirSync("data", { recursive: true });
    db = new DatabaseSync("data/popups.db", { timeout: 5000 });
    db.exec(`CREATE TABLE IF NOT EXISTS drafts (
      id TEXT PRIMARY KEY,
      notice TEXT NOT NULL,
      title TEXT NOT NULL,
      organizer TEXT NOT NULL,
      intro TEXT NOT NULL,
      publisher TEXT NOT NULL,
      source TEXT NOT NULL,
      alt TEXT NOT NULL,
      savedAt TEXT NOT NULL
    )`);
  }
  return db;
}

// Create: 초안 하나를 새로 저장하고, 새로 붙인 번호(id)를 돌려준다
// shortcut: 로그인이 없어서 주인을 안 적는다. 로그인(F04)을 만들면 ownerId 를 넣고 본인 것만 꺼낸다
export function saveDraft(draft) {
  const id = randomUUID();
  // ? 자리에 값이 차례로 들어간다. 글자를 직접 이어 붙이면 위험해서 이렇게 쓴다
  openDb()
    .prepare(
      `INSERT INTO drafts (id, notice, title, organizer, intro, publisher, source, alt, savedAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      id,
      draft.notice,
      draft.title,
      draft.organizer,
      draft.intro,
      draft.publisher,
      draft.source,
      draft.alt,
      new Date().toISOString(),
    );
  return id;
}

// Read: 번호(id)에 맞는 초안 하나. 없으면 undefined
export function getDraft(id) {
  return openDb().prepare("SELECT * FROM drafts WHERE id = ?").get(id);
}
