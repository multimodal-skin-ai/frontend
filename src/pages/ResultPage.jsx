import { useEffect, useState } from "react";
import "./ResultPage.css";

const demoPredictions = [
  { label: "Eczema", score: 0.58 },
  { label: "Allergic Contact Dermatitis", score: 0.23 },
  { label: "Urticaria", score: 0.11 },
];

function ResultPage({
  image,
  predictions = demoPredictions,
  gradCamUrl = null,
  isUncertain = false,
  onRestart,
}) {
  const [imageUrl, setImageUrl] = useState(null);

  useEffect(() => {
    if (!image) return;

    const url = URL.createObjectURL(image);
    setImageUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [image]);

  const visiblePredictions = predictions
    .filter((item) => item.score >= 0.05)
    .slice(0, 3);

  return (
    <div className="result-page">
      <header className="result-header">
        <img
          className="result-brand-logo"
          src={`${import.meta.env.BASE_URL}reskue-logo.svg`}
          alt="RESKUE"
          draggable={false}
        />

        <span className="result-header-label">
          분석 결과
        </span>
      </header>

      <div className="result-content">
        <h1>피부 분석 결과</h1>

        <p className="result-subtitle">
          입력하신 정보를 바탕으로 분석한 결과예요.
        </p>

        <div className="result-image-section">
          <h2>분석한 피부 이미지</h2>

          <div className="result-image-grid">
            <div className="result-image-box">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt="업로드한 피부 사진"
                />
              ) : (
                <span>이미지 없음</span>
              )}

              <small>원본 이미지</small>
            </div>

            <div className="result-image-box">
              {gradCamUrl ? (
                <img
                  src={gradCamUrl}
                  alt="Grad-CAM 시각화"
                />
              ) : (
                <span>모델 연결 후 표시</span>
              )}

              <small>Grad-CAM</small>
            </div>
          </div>
        </div>

        <div className="result-predictions">
          <div className="result-section-title">
            <h2>예측된 피부 질환 TOP 3</h2>
            <span className="result-demo-badge">
              데모 데이터
            </span>
          </div>

          {isUncertain ? (
            <div className="result-uncertain">
              <strong>예측 결과를 보류했어요.</strong>

              <p>
                현재 입력 정보만으로는 신뢰할 만한 결과를
                제시하기 어려워요. 피부과 전문의와 상담해 주세요.
              </p>
            </div>
          ) : (
            visiblePredictions.map((item, index) => (
              <div
                className="result-prediction-card"
                key={item.label}
              >
                <div className="result-prediction-row">
                  <div>
                    <span className="result-rank">
                      {index + 1}위
                    </span>

                    <strong>{item.label}</strong>
                  </div>

                  <strong>
                    {(item.score * 100).toFixed(1)}%
                  </strong>
                </div>

                <div className="result-score-track">
                  <div
                    className="result-score-fill"
                    style={{
                      width: `${item.score * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))
          )}
        </div>

        <div className="result-notice">
          <strong>안내사항</strong>

          <p>
            현재 화면의 결과와 점수는 테스트용 예시입니다.
            실제 의료 진단이나 진단 확률이 아닙니다.
            피부 상태가 악화되거나 증상이 지속되면
            의료 전문가와 상담해 주세요.
          </p>
        </div>
      </div>

      <footer className="result-footer">
        <button type="button" onClick={onRestart}>
          처음부터 다시하기
        </button>
      </footer>
    </div>
  );
}

export default ResultPage;