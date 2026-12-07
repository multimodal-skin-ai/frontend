import "./BodyPartsPage.css";

const bodyParts = [
  {
    id: "head_or_neck",
    icon: "face.svg",
    label: "얼굴 / 두피 / 목",
  },
  {
    id: "torso_front",
    icon: "chest.svg",
    label: "가슴 / 배",
  },
  {
    id: "torso_back",
    icon: "back.svg",
    label: "등",
  },
  {
    id: "arm",
    icon: "arm.svg",
    label: "팔",
  },
  {
    id: "palm",
    icon: "hand.svg",
    label: "손바닥",
  },
  {
    id: "back_of_hand",
    icon: "hand_back.svg",
    label: "손등",
  },
  {
    id: "leg",
    icon: "leg.svg",
    label: "다리",
  },
  {
    id: "foot_top_or_side",
    icon: "foot.svg",
    label: "발등 / 발 옆면",
  },
  {
    id: "foot_sole",
    icon: "sole.svg",
    label: "발바닥",
  },
  {
    id: "buttocks",
    icon: "buttocks.svg",
    label: "엉덩이",
  },
  {
    id: "genitalia_or_groin",
    icon: "groin.svg",
    label: "생식기 / 사타구니",
  },
  {
    id: "other",
    icon: "other.svg",
    label: "기타 부위",
  },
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

            const iconFolder = isSelected
              ? "svg_selected"
              : "svg_default";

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
                <img
                  className="bodypart-icon"
                  src={`${import.meta.env.BASE_URL}icons/${iconFolder}/${part.icon}`}
                  alt=""
                  draggable={false}
                />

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