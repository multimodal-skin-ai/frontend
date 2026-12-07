import "./LoadingPage.css";

export default function LoadingPage() {
  return (
    <div className="loading-page">
      <header className="loading-header">
        <img className="loading-brand-logo" style={{width:112,height:32,objectFit:"contain",objectPosition:"left center"}} src={`${import.meta.env.BASE_URL}reskue-logo.svg`} alt="RESKUE" />
      </header>
      <div className="loading-content" role="status" aria-live="polite">
        <div className="loading-spinner" aria-hidden="true">
          <div className="loading-spinner-inner"><span>AI</span></div>
        </div>
        <h1>피부 상태를 분석하고 있어요</h1>
        <p>서버에서 모델 분석을 실행하고 있어요.<br />분석이 끝나면 결과 화면으로 이동해요.</p>
        <div className="loading-status">
          <div className="loading-status-item"><span className="loading-check">✓</span><span>입력 정보 준비 완료</span></div>
          <div className="loading-status-item active"><span className="loading-dot" /><span>서버 분석 중</span></div>
        </div>
      </div>
      <div className="loading-bottom-wave" />
    </div>
  );
}
