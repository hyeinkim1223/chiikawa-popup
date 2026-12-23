// 주소 복사 버튼. 누르는 일은 브라우저에서 일어나서, 페이지에서 이 버튼만 클라이언트 컴포넌트로 뺐다
// 이 파일은 브라우저에서 움직인다고 Next 에게 알리는 한 줄
"use client";

// className: 쓰는 곳에서 크기·색을 정한다
export default function CopyButton({ className = "" }) {
  // 지금 보고 있는 페이지의 주소를 복사한다
  function handleCopy() {
    // 지금 페이지의 전체 주소 "http://localhost:3000/popups/busan?date=2026-12-19"
    navigator.clipboard.writeText(window.location.href);
  }

  return (
    // 버튼을 누르면 위의 함수가 실행되게
    <button type="button" className={className} onClick={handleCopy}>
      주소 복사
    </button>
  );
}
