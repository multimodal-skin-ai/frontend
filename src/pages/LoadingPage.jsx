import { useEffect, useState } from "react";
import "./LoadingPage.css";

function LoadingPage({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // 임시 데모용 로딩
    // 실제 AI 분석은 아직 연결되지 않음
    const startedAt = Date.now();
    const duration = 3500;

    const timer = setInterval(() => {
      const elapsed = Date.now() - startedAt;
      const nextProgress = Math.min(
        Math.floor((elapsed / duration) * 100),
        100
      );

      setProgress(nextProgress);

      if (nextProgress === 100) {
        clearInterval(timer);
        onComplete?.();
      }
    }, 80);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="loading-page">
      <header className="loading-header">
        <img
          className="loading-brand-logo"
          src={`${import.meta.env.BASE_URL}reskue-logo.svg`}
          alt="RESKUE"
          draggable={false}
        />
      </header>

      <div className="loading-content">
        <div className="loading-spinner">
          <div className="loading-spinner-inner">
            <span>{progress}%</span>
          </div>
        </div>

        <h1>피부 상태를 분석하고 있어요</h1>

        <p>
          입력한 사진과 증상 정보를 바탕으로
          <br />
          분석 화면을 준비하고 있어요.
        </p>

        <div className="loading-status">
          <div className="loading-status-item">
            <span className="loading-check">✓</span>
            <span>이미지 입력 확인 완료</span>
          </div>

          <div className="loading-status-item">
            <span className="loading-check">✓</span>
            <span>증상 정보 확인 완료</span>
          </div>

          <div className="loading-status-item active">
            <span className="loading-dot" />
            <span>분석 결과 화면 준비 중</span>
          </div>
        </div>
      </div>

      <div className="loading-bottom-wave" />
    </div>
  );
}

export default LoadingPage;