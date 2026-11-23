
import "./BodyPartsPage.css";

const bodyParts = [
  { id: "head_or_neck", icon: "♙", label: "얼굴 / 두피 / 목" },
  { id: "torso_front", icon: "♧", label: "가슴 / 배" },
  { id: "torso_back", icon: "♧", label: "등" },
  { id: "arm", icon: "↗", label: "팔" },
  { id: "palm", icon: "✋", label: "손바닥" },
  { id: "back_of_hand", icon: "✋", label: "손등" },
  { id: "leg", icon: "♧", label: "다리" },
  { id: "foot_top_or_side", icon: "♧", label: "발등 / 발 옆면" },
  { id: "foot_sole", icon: "♧", label: "발바닥" },
  { id: "buttocks", icon: "○", label: "엉덩이" },
  { id: "genitalia_or_groin", icon: "○", label: "생식기 / 사타구니" },
  { id: "other", icon: "⋯", label: "기타 부위" },
];

function BodyPartsPage({
  selected = [],
  onChange,
  onNext,
  onBack,
}) {
  const togglePart = (id) => {
    if (selected.includes(id)) {
      onChange(selected.filter((item) => item !== id));
    } else {
      onChange([...selected, id]);
    }
  };

  return (
    <div className="bodyparts-page">
      <div className="bodyparts-top">
        <div className="bodyparts-navigation">
          <button
            type="button"
            className="bodyparts-back"
            onClick={onBack}
            aria-label="뒤로 가기"
          >
            ‹
          </button>

          <span className="bodyparts-step">3/5</span>
        </div>

        <div className="bodyparts-progress">
          <div className="bodyparts-progress-fill" />
        </div>
      </div>

      <div className="bodyparts-body">
        <h1>어느 부위에 발생했나요?</h1>
        <p>발생한 부위를 모두 선택해 주세요.</p>

        <div className="bodyparts-grid">
          {bodyParts.map((part) => {
            const isSelected = selected.includes(part.id);

            return (
              <button
                key={part.id}
                type="button"
                className={`bodypart-card ${
                  isSelected ? "selected" : ""
                }`}
                onClick={() => togglePart(part.id)}
                aria-pressed={isSelected}
              >
                <span className="bodypart-icon">
                  {part.icon}
                </span>
                <span className="bodypart-label">
                  {part.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="bodyparts-footer">
        <button
          type="button"
          className="bodyparts-next"
          disabled={selected.length === 0}
          onClick={onNext}
        >
          다음으로
        </button>
      </div>
    </div>
  );
}

export default BodyPartsPage;
