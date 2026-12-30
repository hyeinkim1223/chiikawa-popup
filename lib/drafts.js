// 등록하다 만 자료(초안)를 저장하고 꺼내는 함수. 진짜 데이터베이스(SQLite) 파일 data/popups.db 에 적는다
import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { getDays } from "./popups";

let db;

// 2단계(운영 정보)에서 적는 칸들. 폼의 이름표(name)와 똑같다
const SCHEDULE_COLUMNS = [
  "start",
  "end",
  "region",
  "store",
  "place",
  "weekday",
  "weekend",
  "closedDates",
  "entry",
  "link",
  "interval",
  "queue",
  "guide",
];

// 처음 쓸 때 한 번만 파일을 열고, 표가 없으면 만든다
export function openDb() {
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

    // 1단계만 있던 때 만든 표에는 2단계 칸이 없다. 없는 칸만 뒤에 붙인다
    const columns = db.prepare("PRAGMA table_info(drafts)").all().map((column) => column.name);
    for (const name of SCHEDULE_COLUMNS) {
      if (!columns.includes(name)) {
        db.exec(`ALTER TABLE drafts ADD COLUMN "${name}" TEXT NOT NULL DEFAULT ''`);
      }
    }
    // status: 쓰는 중이면 "draft", 등록 요청을 했으면 "pending"(검토 대기)
    if (!columns.includes("status")) {
      db.exec("ALTER TABLE drafts ADD COLUMN status TEXT NOT NULL DEFAULT 'draft'");
    }

    // 저장한 곳. slug 가 PRIMARY KEY 라서 같은 지점은 한 번만 들어간다
    db.exec("CREATE TABLE IF NOT EXISTS saved (slug TEXT PRIMARY KEY, savedAt TEXT NOT NULL)");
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

// Update: 번호(id)에 맞는 초안에서 values 에 담긴 칸만 바꿔 적는다. 적었으면 true, 없는 번호거나 이미 등록 요청했으면 false
export function updateDraft(id, values) {
  // 칸 이름들. actions.js 에서 직접 적은 이름이라 폼에서 이상한 이름이 들어올 수 없다
  const names = Object.keys(values);
  const sets = names.map((name) => `"${name}" = ?`).join(", ");
  const result = openDb()
    .prepare(`UPDATE drafts SET ${sets}, savedAt = ? WHERE id = ? AND status = 'draft'`)
    // 안 고른 입장 방식의 칸은 폼에 없어서 빈 글자로 적는다
    .run(...names.map((name) => values[name] ?? ""), new Date().toISOString(), id);
  return result.changes > 0;
}

// Read: 번호(id)에 맞는 초안 하나. 없으면 undefined
export function getDraft(id) {
  const row = openDb().prepare("SELECT * FROM drafts WHERE id = ?").get(id);
  // { ...row }: 브라우저 파일에 props 로 넘길 수 있게 평범한 객체로 옮겨 담는다
  return row && { ...row };
}

// Read: 내 기록에 보여줄 초안과 등록 요청 전부. 마지막에 바꾼 것이 맨 위로 온다
export function getRecords() {
  return openDb().prepare("SELECT id, title, store, status, savedAt FROM drafts ORDER BY savedAt DESC").all();
}

// 등록 요청: 초안을 검토 대기로 바꾼다. 이미 바뀐 번호면 아무 일도 안 일어난다
export function submitDraft(id) {
  openDb().prepare("UPDATE drafts SET status = 'pending', savedAt = ? WHERE id = ? AND status = 'draft'").run(new Date().toISOString(), id);
}

// 덜 적었거나 잘못 적은 칸 이름들. 다 괜찮으면 빈 목록
export function getProblems(info) {
  const isLink = (value) => value.startsWith("https://");
  const days = getDays(info.start, info.end);
  const closedDates = info.closedDates.split(",");

  // [칸 이름, 잘 적었으면 true]
  const checks = [
    ["공식 공지 URL", isLink(info.notice)],
    ["행사명", info.title.trim()],
    ["주최사", info.organizer.trim()],
    ["게시자", info.publisher.trim()],
    ["원문 URL", isLink(info.source)],
    ["대체 문구", info.alt.trim()],
    ["기간", days.length > 0],
    ["운영일", days.some((day) => !closedDates.includes(day.date))],
    ["지역", info.region.trim()],
    ["지점명", info.store.trim()],
    ["층과 위치", info.place.trim()],
    ["평일 영업시간", info.weekday.trim()],
    ["주말 영업시간", info.weekend.trim()],
    ["입장 방식", ["예약", "현장 대기", "자유 입장"].includes(info.entry)],
    // 아래는 그 입장 방식을 골랐을 때만 필요하다
    ["예약 URL", info.entry !== "예약" || isLink(info.link)],
    ["회차 간격", info.entry !== "예약" || /^[1-9]\d*$/.test(info.interval)],
    ["접수 방법", info.entry !== "현장 대기" || info.queue.trim()],
    ["현장 안내", info.entry !== "자유 입장" || info.guide.trim()],
  ];

  return checks.filter(([, isOk]) => !isOk).map(([label]) => label);
}
