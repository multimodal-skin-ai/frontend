import { useEffect, useRef, useState } from "react";
import SymptomsPage from "./pages/SymptomsPage";
import BodyPartsPage from "./pages/BodyPartsPage";
import AdditionalInfoPage from "./pages/AdditionalInfoPage";
import LoadingPage from "./pages/LoadingPage";
import ResultPage from "./pages/ResultPage";
import { analyzeSkin } from "./api";
import "./App.css";

function App() {
  const [step, setStep] = useState(1);
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);
  const requestRef = useRef(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [selectedBodyParts, setSelectedBodyParts] = useState([]);
  const [selectedTextures, setSelectedTextures] = useState([]);
  const [duration, setDuration] = useState("");
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!image) {
      setImagePreview(null);
      return;
    }
    const url = URL.createObjectURL(image);
    setImagePreview(url);
    return () => URL.revokeObjectURL(url);
  }, [image]);

  useEffect(() => () => requestRef.current?.abort(), []);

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

  const handleStartAnalysis = async () => {
    if (!image || !duration || !selectedSymptoms.length || !selectedBodyParts.length) {
      alert("필수 정보를 모두 입력해 주세요.");
      return;
    }
    if (requestRef.current) return;
    const controller = new AbortController();
    requestRef.current = controller;
    setResult(null);
    setStep(5);
    const timeout = setTimeout(() => controller.abort(), 600000);
    try {
      const response = await analyzeSkin({
        image, symptoms: selectedSymptoms, bodyParts: selectedBodyParts,
        textures: selectedTextures, duration,
      }, controller.signal);
      if (requestRef.current !== controller) return;
      setResult(response);
      setStep(6);
    } catch (error) {
      if (requestRef.current !== controller) return;
      alert(error.name === "AbortError" ? "분석 시간이 초과되었어요. 다시 시도해 주세요." :
        error instanceof TypeError ? "백엔드 서버에 연결할 수 없어요. 서버가 실행 중인지 확인해 주세요." : error.message);
      setStep(4);
    } finally {
      clearTimeout(timeout);
      if (requestRef.current === controller) requestRef.current = null;
    }
  };

  const handleRestart = () => {
    requestRef.current?.abort();
    requestRef.current = null;
    setStep(1);
    setImage(null);
    setResult(null);
    setSelectedSymptoms([]);
    setSelectedBodyParts([]);
    setSelectedTextures([]);
    setDuration("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="app">
      <main className="phone">
        {step === 1 && (
          <>
            <header className="header">
              <img className="brand-logo" src={`${import.meta.env.BASE_URL}reskue-logo.svg`} alt="RESKUE" draggable={false} />
            </header>
            <section className="content">
              <h1>피부 상태를<br /><span>확인해</span> 보세요.</h1>
              <p className="description">사진과 간단한 정보를 입력하면<br />연구용 AI가 피부 질환 후보를 예측해 드려요.</p>
              <p className="description">사진과 선택 정보가 분석을 위해 서버로 전송돼요. 연구용이며 실제 의료 진단은 아니에요.</p>
              <input ref={fileInputRef} type="file" accept="image/jpeg,image/png" onChange={handleImageChange} hidden />
              <button type="button" className="upload-box" onClick={() => fileInputRef.current?.click()}>
                {imagePreview ? <img src={imagePreview} alt="업로드한 피부 사진" className="preview" /> :
                  <><div className="upload-icon">＋</div><strong>피부 사진 업로드</strong><small>JPG, PNG</small><small>최대 10MB</small></>}
              </button>
              <div className="tip"><span className="tip-icon">✦</span><div>
                <strong>이런 사진이 좋아요</strong>
                <p>✓ 병변이 잘 보이도록 촬영</p><p>✓ 밝고 선명한 사진</p><p>✓ 한 부위만 촬영</p>
              </div></div>
            </section>
            <footer className="footer"><button type="button" className="next-button" disabled={!image} onClick={() => setStep(2)}>다음으로</button></footer>
          </>
        )}
        {step === 2 && <SymptomsPage selected={selectedSymptoms} onChange={setSelectedSymptoms} onNext={() => setStep(3)} onBack={() => setStep(1)} />}
        {step === 3 && <BodyPartsPage selected={selectedBodyParts} onChange={setSelectedBodyParts} onNext={() => setStep(4)} onBack={() => setStep(2)} />}
        {step === 4 && <AdditionalInfoPage selectedTextures={selectedTextures} onTexturesChange={setSelectedTextures} duration={duration} onDurationChange={setDuration} onNext={handleStartAnalysis} onBack={() => setStep(3)} />}
        {step === 5 && <LoadingPage />}
        {step === 6 && result && <ResultPage image={image} result={result} onRestart={handleRestart} />}
      </main>
    </div>
  );
}

export default App;
