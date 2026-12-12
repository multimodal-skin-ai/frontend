import { useEffect, useState } from "react";
import "./ResultPage.css";

export default function ResultPage({ image, result, onRestart }) {
  const [imageUrl, setImageUrl] = useState(null);
  useEffect(() => {
    if (!image) return;
    const url = URL.createObjectURL(image);
    setImageUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [image]);
  const visiblePredictions = result.predictions.slice(0, 3);
  const uncertain = result.isUncertain || !visiblePredictions.length;
  return (
    <div className="result-page">
      <header className="result-header">
        <img className="result-brand-logo" style={{width:112,height:32,objectFit:"contain",objectPosition:"left center"}} src={`${import.meta.env.BASE_URL}reskue-logo.svg`} alt="RESKUE" />
        <span className="result-header-label">분석 결과</span>
      </header>
      <div className="result-content">
        <h1>피부 분석 결과</h1>
        <p className="result-subtitle">
          {result.metadataUsed ? "입력한 이미지와 증상 정보를 기반으로 분석했어요." : "현재 모델은 피부 사진만 사용해 분석했어요. 선택한 증상 정보는 예측에 반영되지 않았어요."}
        </p>
        <div className="result-image-section">
          <h2>분석한 피부 이미지</h2>
          <div className="result-image-grid">
            <div className="result-image-box">
              {imageUrl ? <img src={imageUrl} alt="업로드한 피부 사진" /> : <span>이미지 없음</span>}
              <small>원본 이미지</small>
            </div>
            <div className="result-image-box">
              {result.heatmapUrl ? <img src={result.heatmapUrl} alt="모델 예측에 기여한 이미지 영역" /> :
                <span>{result.explanationStatus === "failed" ? "시각화 생성 실패" : "시각화 미생성"}</span>}
              <small>
                {result.heatmapUrl && result.explanationModel === "derm_top10"
                  ? `이미지 단독 모델 기준 · 시각화 대상: ${result.explanationTarget}`
                  : "모델 설명 시각화"}
              </small>
            </div>
          </div>
        </div>
        <div className="result-predictions">
          <div className="result-section-title">
            <h2>피부 질환 예측 TOP 3</h2>
            <span className="result-demo-badge">연구용 모델</span>
          </div>
          {uncertain ? (
            <div className="result-uncertain"><strong>예측 결과를 보류했어요.</strong>
              <p>현재 모델이 특정 질환을 제시하기 어려워요. 피부과 전문의와 상담해 주세요.</p></div>
          ) : visiblePredictions.map((item, index) => (
            <div className="result-prediction-card" key={item.label}>
              <div className="result-prediction-row">
                <div><span className="result-rank">{index + 1}위</span><strong>{item.label}</strong></div>
                <strong>{(item.score * 100).toFixed(1)}%</strong>
              </div>
              <div className="result-score-track"><div className="result-score-fill" style={{width: `${item.score * 100}%`}} /></div>
            </div>
          ))}
        </div>
        <div className="result-notice">
          <strong>안내사항 · {result.numClasses}개 클래스 연구용 모델</strong>
          <p>이 결과는 연구용 AI 모델의 예측 점수이며, 실제 의료 진단이나 질환 발생 확률이 아닙니다. 분류 대상 이외의 질환도 있을 수 있습니다. 증상이 지속되거나 악화되면 의료 전문가와 상담해 주세요.</p>
          {result.heatmapUrl && <p>시각화는 이미지 단독 모델이 대상 질환을 평가할 때 영향을 받은 영역을 보여줘요. 실제 병변의 위치를 확정하지 않아요.</p>}
        </div>
      </div>
      <footer className="result-footer"><button type="button" onClick={onRestart}>처음부터 다시하기</button></footer>
    </div>
  );
}
