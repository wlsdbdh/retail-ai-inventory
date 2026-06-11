export default function HomePage() {
  return (
    <>
      <section className="page-heading">
        <p className="eyebrow">MVP setup</p>
        <h1>이미지 업로드 기반 부족 재고 관리</h1>
        <p>
          현재 단계는 프로젝트 뼈대를 만드는 단계입니다. 실제 상품 데이터와 실제
          Google Vision API 연결 없이, mock products와 fake AI 매칭으로 흐름을
          먼저 확인합니다.
        </p>
      </section>
      <section className="panel">
        <h2>이번 단계에서 확인할 것</h2>
        <p>
          상품 목록, 이미지 업로드, AI 후보 검토, 부족 재고 목록 페이지가 각각
          열리는지 확인합니다. 실제 저장과 분석 기능은 다음 작은 작업에서
          하나씩 붙입니다.
        </p>
      </section>
    </>
  );
}
