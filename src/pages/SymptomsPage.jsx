import "./SymptomsPage.css";

const symptoms = [
  { id: "bleeding", icon: "bleeding.svg", label: "출혈" },
  { id: "increasing_size", icon: "growing.svg", label: "크기 커짐 (확대)" },
  { id: "darkening", icon: "darkening.svg", label: "색이 어두워짐" },
  { id: "itching", icon: "itching.svg", label: "가려움" },
  { id: "burning", icon: "burning.svg", label: "화끈거림" },
  { id: "pain", icon: "pain.svg", label: "통증" },
  { id: "no_relevant_experience", icon: null, label: "해당 증상 없음" },
];

function SymptomsPage({
  selected = [],
  onChange,
  onNext,
  onBack,
}) {
  const toggleSymptom = (id) => {
    if (id === "no_relevant_experience") {
      onChange(selected.includes(id) ? [] : [id]);
      return;
    }

    const withoutNone = selected.filter(
      (item) => item !== "no_relevant_experience"
    );

    if (withoutNone.includes(id)) {
      onChange(withoutNone.filter((item) => item !== id));
    } else {
      onChange([...withoutNone, id]);
    }
  };

  return (
    <div className="symptoms-page">
      <div className="symptoms-top">
        <div className="symptoms-navigation">
          <button
            type="button"
            className="symptoms-back"
            onClick={onBack}
            aria-label="뒤로 가기"
          >
            ‹
          </button>

          <span className="symptoms-step">2/5</span>
        </div>

        <div className="symptoms-progress">
          <div className="symptoms-progress-fill" />
        </div>
      </div>

      <div className="symptoms-body">
        <h1>어떤 증상이 있나요?</h1>
        <p>해당하는 증상을 모두 선택해 주세요.</p>

        <div className="symptoms-grid">
          {symptoms.map((symptom) => {
            const isSelected = selected.includes(symptom.id);

            const iconFolder = isSelected
              ? "svg_selected"
              : "svg_default";

            return (
              <button
                key={symptom.id}
                type="button"
                className={`symptom-card ${
                  isSelected ? "selected" : ""
                }`}
                onClick={() => toggleSymptom(symptom.id)}
                aria-pressed={isSelected}
              >
                {symptom.icon ? (
                  <img
                    className="symptom-icon"
                    src={`${import.meta.env.BASE_URL}icons/${iconFolder}/${symptom.icon}`}
                    alt=""
                    draggable={false}
                  />
                ) : (
                  <span className="symptom-none-icon">
                    ○
                  </span>
                )}

                <span className="symptom-label">
                  {symptom.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="symptoms-footer">
        <button
          type="button"
          className="symptoms-next"
          disabled={selected.length === 0}
          onClick={onNext}
        >
          다음으로
        </button>
      </div>
    </div>
  );
}

export default SymptomsPage;