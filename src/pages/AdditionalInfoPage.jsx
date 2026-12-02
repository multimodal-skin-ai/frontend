import "./AdditionalInfoPage.css";

const textureOptions = [
  {
    id: "textures_flat",
    label: "평평함",
    icon: "flat.svg",
  },
  {
    id: "textures_fluid_filled",
    label: "고름 / 물집",
    icon: "pus.svg",
  },
  {
    id: "textures_raised_or_bumpy",
    label: "솟아오름, 울퉁불퉁함",
    icon: "bumpy.svg",
  },
  {
    id: "textures_rough_or_flaky",
    label: "거칠거칠, 각질",
    icon: "rough.svg",
  },
];

const durationOptions = [
  { value: "ONE_DAY", label: "하루 정도" },
  { value: "LESS_THAN_ONE_WEEK", label: "1주일 미만" },
  { value: "ONE_TO_FOUR_WEEKS", label: "1~4주" },
  { value: "ONE_TO_THREE_MONTHS", label: "1~3개월" },
  { value: "THREE_TO_TWELVE_MONTHS", label: "3~12개월" },
  { value: "MORE_THAN_ONE_YEAR", label: "1년 이상" },
  { value: "MORE_THAN_FIVE_YEARS", label: "5년 이상" },
  { value: "SINCE_CHILDHOOD", label: "어린 시절부터" },
  { value: "UNKNOWN", label: "잘 모르겠어요" },
];

export default function AdditionalInfoPage({
  selectedTextures = [],
  onTexturesChange,
  duration = "",
  onDurationChange,
  onNext,
  onBack,
}) {
  const toggleTexture = (id) => {
    const updated = selectedTextures.includes(id)
      ? selectedTextures.filter((item) => item !== id)
      : [...selectedTextures, id];

    onTexturesChange(updated);
  };

  return (
    <div className="additional-page">
      <div className="additional-top">
        <div className="additional-navigation">
          <button
            type="button"
            className="additional-back"
            onClick={onBack}
            aria-label="이전 단계"
          >
            ‹
          </button>

          <span className="additional-step">4/5</span>
        </div>

        <div className="additional-progress">
          <div className="additional-progress-fill" />
        </div>
      </div>

      <div className="additional-content">
        <h1>추가 정보를 선택해 주세요.</h1>

        <p className="additional-description">
          피부 표면의 특징과 증상이 지속된 기간을
          선택해 주세요.
        </p>

        <section className="additional-section">
          <h2>
            피부 표면 특징 <span>(선택)</span>
          </h2>

          <div className="texture-grid">
            {textureOptions.map((option) => {
              const isSelected =
                selectedTextures.includes(option.id);

              const iconFolder = isSelected
                ? "svg_selected"
                : "svg_default";

              return (
                <button
                  type="button"
                  key={option.id}
                  className={`texture-card ${
                    isSelected ? "selected" : ""
                  }`}
                  onClick={() => toggleTexture(option.id)}
                  aria-pressed={isSelected}
                >
                  <img
                    className="texture-icon"
                    src={`${import.meta.env.BASE_URL}icons/${iconFolder}/${option.icon}`}
                    alt=""
                    draggable={false}
                  />

                  <span className="texture-label">
                    {option.label}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="additional-section duration-section">
          <h2 id="duration-heading">
            증상이 얼마나 지속됐나요?
          </h2>

          <select
            className="duration-select"
            value={duration}
            aria-labelledby="duration-heading"
            onChange={(event) =>
              onDurationChange(event.target.value)
            }
          >
            <option value="" disabled>
              지속 기간을 선택해 주세요
            </option>

            {durationOptions.map((option) => (
              <option
                key={option.value}
                value={option.value}
              >
                {option.label}
              </option>
            ))}
          </select>
        </section>
      </div>

      <div className="additional-footer">
        <button
          type="button"
          className="additional-next"
          disabled={!duration}
          onClick={onNext}
        >
          분석하기
        </button>
      </div>
    </div>
  );
}