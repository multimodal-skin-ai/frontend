const API_URL = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000").replace(/\/$/, "");

export async function analyzeSkin({ image, symptoms, bodyParts, textures, duration }, signal) {
  const form = new FormData();
  form.append("image", image);
  form.append("symptoms", JSON.stringify(symptoms));
  form.append("bodyParts", JSON.stringify(bodyParts));
  form.append("textures", JSON.stringify(textures));
  form.append("duration", duration);
  const response = await fetch(`${API_URL}/predict`, {
    method: "POST", body: form, signal, cache: "no-store",
  });
  const result = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(typeof result?.detail === "string" ? result.detail : "서버 분석 요청에 실패했습니다.");
  }
  if (!result || !Array.isArray(result.predictions) || typeof result.isUncertain !== "boolean" ||
      typeof result.metadataUsed !== "boolean" ||
      result.predictions.some(p => typeof p.label !== "string" || !Number.isFinite(p.score) || p.score < 0 || p.score > 1)) {
    throw new Error("서버 응답 형식을 확인해 주세요.");
  }
  return result;
}
