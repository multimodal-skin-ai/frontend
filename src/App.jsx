import { useCallback, useEffect, useRef, useState } from "react";

import SymptomsPage from "./pages/SymptomsPage";
import BodyPartsPage from "./pages/BodyPartsPage";
import AdditionalInfoPage from "./pages/AdditionalInfoPage";
import LoadingPage from "./pages/LoadingPage";
import ResultPage from "./pages/ResultPage";

import "./App.css";

function App() {
  const [step, setStep] = useState(1);

  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [selectedBodyParts, setSelectedBodyParts] = useState([]);
  const [selectedTextures, setSelectedTextures] = useState([]);
  const [duration, setDuration] = useState("");

  /* 이미지 미리보기 */

  useEffect(() => {
    if (!image) {
      setImagePreview(null);
      return;
    }

    const url = URL.createObjectURL(image);
    setImagePreview(url);

    return () => URL.revokeObjectURL(url);
  }, [image]);

  /* 이미지 업로드 */

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      alert("JPG 또는 PNG 이미지만 업로드할 수 있어요.");
      event.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert("10MB 이하의 이미지를 선택해 주세요.");
      event.target.value = "";
      return;
    }

    setImage(file);
  };

  /* 분석 시작 */

  const handleStartAnalysis = () => {
    if (
      !image ||
      !duration ||
      selectedSymptoms.length === 0 ||
      selectedBodyParts.length === 0
    ) {
      alert("필수 정보를 모두 입력해 주세요.");
      return;
    }

    console.log("분석 입력 정보:", {
      image,
      symptoms: selectedSymptoms,
      bodyParts: selectedBodyParts,
      textures: selectedTextures,
      duration,
    });

    setStep(5);
  };

  /* 로딩 완료 */

  const handleLoadingComplete = useCallback(() => {
    setStep(6);
  }, []);

  /* 처음부터 다시 시작 */

  const handleRestart = () => {
    setStep(1);
    setImage(null);
    setSelectedSymptoms([]);
    setSelectedBodyParts([]);
    setSelectedTextures([]);
    setDuration("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="app">
      <main className="phone">

        {/* STEP 1 - 사진 업로드 */}

        {step === 1 && (
          <>
            <header className="header">
              <img
                className="brand-logo"
                src={`${import.meta.env.BASE_URL}reskue-logo.svg`}
                alt="RESKUE"
                draggable={false}
                style={{
                  width: "100px",
                  height: "28px",
                  maxWidth: "100px",
                  maxHeight: "28px",
                  objectFit: "contain",
                  objectPosition: "left center",
                  display: "block",
                  flexShrink: 0,
                  margin: 0,
                  padding: 0,
                }}
              />
            </header>

            <section className="content">
              <h1>
                피부 상태를
                <br />
                <span>확인해</span> 보세요.
              </h1>

              <p className="description">
                사진과 간단한 정보를 입력하면
                <br />
                AI가 가능한 피부 질환을 예측해 드려요.
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png"
                onChange={handleImageChange}
                hidden
              />

              <button
                type="button"
                className="upload-box"
                onClick={() => fileInputRef.current?.click()}
              >
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="업로드한 피부 사진"
                    className="preview"
                  />
                ) : (
                  <>
                    <div className="upload-icon">＋</div>

                    <strong>피부 사진 업로드</strong>

                    <small>JPG, PNG</small>
                    <small>최대 10MB</small>
                  </>
                )}
              </button>

              <div className="tip">
                <span className="tip-icon">✦</span>

                <div>
                  <strong>이런 사진이 좋아요</strong>
                  <p>✓ 병변이 잘 보이도록 촬영</p>
                  <p>✓ 밝고 선명한 사진</p>
                  <p>✓ 한 부위만 촬영</p>
                </div>
              </div>
            </section>

            <footer className="footer">
              <button
                type="button"
                className="next-button"
                disabled={!image}
                onClick={() => setStep(2)}
              >
                다음으로
              </button>
            </footer>
          </>
        )}

        {/* STEP 2 - 증상 선택 */}

        {step === 2 && (
          <SymptomsPage
            selected={selectedSymptoms}
            onChange={setSelectedSymptoms}
            onNext={() => setStep(3)}
            onBack={() => setStep(1)}
          />
        )}

        {/* STEP 3 - 발생 부위 선택 */}

        {step === 3 && (
          <BodyPartsPage
            selected={selectedBodyParts}
            onChange={setSelectedBodyParts}
            onNext={() => setStep(4)}
            onBack={() => setStep(2)}
          />
        )}

        {/* STEP 4 - 추가 정보 선택 */}

        {step === 4 && (
          <AdditionalInfoPage
            selectedTextures={selectedTextures}
            onTexturesChange={setSelectedTextures}
            duration={duration}
            onDurationChange={setDuration}
            onNext={handleStartAnalysis}
            onBack={() => setStep(3)}
          />
        )}

        {/* STEP 5 - 분석 로딩 */}

        {step === 5 && (
          <LoadingPage
            onComplete={handleLoadingComplete}
          />
        )}

        {/* STEP 6 - 분석 결과 */}

        {step === 6 && (
          <ResultPage
            image={image}
            onRestart={handleRestart}
          />
        )}

      </main>
    </div>
  );
}

export default App;